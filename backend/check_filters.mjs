// Vérifie la recherche et le filtrage par rubrique côté base, avec le même
// mécanisme de pagination que le catalogue (cf. README, v3.0.0).
//
// Critères :
//   1. rubrique      : un filtre `section` ne renvoie que la rubrique demandée ;
//   2. exhaustivité  : la pagination d'une rubrique ne perd aucun document de
//                      cette rubrique et n'en invente aucun ;
//   3. requête       : un filtre `heading` (`$regex`) n'applique que des titres
//                      contenant le texte saisi, sans tenir compte de la casse ;
//   4. combinaison   : rubrique et texte se composent (les deux critères
//                      s'appliquent en même temps) ;
//   5. littéral      : les caractères de regex saisis par l'usager sont traités
//                      comme du texte, pas comme un motif ;
//   6. sobriété      : la première page d'une recherche reste bornée à 24
//                      documents et à quelques kilo-octets.
//
// Usage : node backend/check_filters.mjs [url-de-la-base]
// L'URL ne doit pas contenir d'identifiants. Si la base exige une
// authentification, fournir COUCHDB_USER et COUCHDB_PASSWORD.

const database = process.argv[2] || process.env.COUCHDB_DATABASE_URL || 'http://localhost:5984/tutobox'
const PAGE_SIZE = 24
const SECTION = 'Cuisine'
const QUERY = 'accumsan'

const authorization = process.env.COUCHDB_USER && process.env.COUCHDB_PASSWORD
  ? `Basic ${Buffer.from(`${process.env.COUCHDB_USER}:${process.env.COUCHDB_PASSWORD}`).toString('base64')}`
  : null

const headers = {
  'Content-Type': 'application/json',
  ...(authorization && { Authorization: authorization })
}

const escapeRegExp = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

// Même sélecteur que `frontend/src/api.js`.
const selector = ({ section, query } = {}) => {
  const value = { issued: { $gt: null } }
  if (section) value.section = section
  if (query) value.heading = { $regex: `(?i)${escapeRegExp(query)}` }
  return value
}

const find = async ({ section, query, bookmark = null, limit = PAGE_SIZE } = {}) => {
  const response = await fetch(`${database}/_find`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      selector: selector({ section, query }),
      sort: [{ issued: 'desc' }],
      fields: ['_id', 'heading', 'section', 'issued'],
      bookmark,
      limit
    })
  })
  const text = await response.text()
  if (!response.ok) {
    throw new Error(`_find a répondu ${response.status} : ${text}`)
  }
  const data = JSON.parse(text)
  if (data.error) {
    throw new Error(`_find a répondu une erreur : ${data.reason || data.error}`)
  }
  return { docs: data.docs || [], bookmark: data.bookmark, bytes: Buffer.byteLength(text) }
}

const paged = async criteria => {
  const docs = []
  let bookmark = null
  let pages = 0
  do {
    const page = await find({ ...criteria, bookmark })
    docs.push(...page.docs)
    bookmark = page.docs.length === PAGE_SIZE ? page.bookmark : null
    pages += 1
  } while (bookmark)
  return { docs, pages }
}

const main = async () => {
  // 1. Filtre par rubrique.
  const firstSectionPage = await find({ section: SECTION })
  const wrongSection = firstSectionPage.docs.filter(doc => doc.section !== SECTION)

  // 2. Pagination complète de la rubrique, comparée à une requête unique sans
  //    pagination : c'est la même base interrogée, mais sans bookmark.
  const sectionPaged = await paged({ section: SECTION })
  const sectionIds = new Set(sectionPaged.docs.map(doc => doc._id))
  const sectionDuplicates = sectionPaged.docs.length - sectionIds.size
  const oneShot = await find({ section: SECTION, limit: 10000 })
  const oneShotIds = new Set(oneShot.docs.map(doc => doc._id))
  const missing = [...oneShotIds].filter(id => !sectionIds.has(id))
  const unexpected = [...sectionIds].filter(id => !oneShotIds.has(id))

  // 3. Recherche textuelle.
  const firstQueryPage = await find({ query: QUERY })
  const mismatched = firstQueryPage.docs.filter(
    doc => !doc.heading.toLowerCase().includes(QUERY.toLowerCase())
  )

  // 4. Combinaison des deux critères.
  const combined = await find({ section: SECTION, query: QUERY })
  const combinedWarnings = combined.docs.filter(
    doc => doc.section !== SECTION || !doc.heading.toLowerCase().includes(QUERY.toLowerCase())
  )

  // 5. Caractères de regex traités comme du texte.
  //    « a|b » est un motif valide : sans échappement il ramènerait presque
  //    tout le catalogue, avec échappement il ne correspond à aucun titre.
  //    La parenthèse, elle, ferait échouer la requête côté CouchDB (erreur
  //    attrapée par le catch global) : elle n'est donc jamais chercheable.
  const literal = await find({ query: 'a|b' })
  const parenthesis = await find({ query: '(' })

  // 6. Sobriété de la première page d'une recherche.
  const firstPageBytes = firstQueryPage.bytes
  const firstPageDocs = firstQueryPage.docs.length

  const criteria = [
    ['rubrique', wrongSection.length === 0 && firstSectionPage.docs.length > 0,
      `${wrongSection.length} document(s) hors rubrique sur ${firstSectionPage.docs.length}`],
    ['exhaustivité', sectionDuplicates === 0 && missing.length === 0 && unexpected.length === 0,
      `${sectionIds.size} / ${oneShotIds.size} documents, ${sectionDuplicates} doublon(s)`],
    ['requête', mismatched.length === 0 && firstQueryPage.docs.length > 0,
      `${firstQueryPage.docs.length} titres vérifiés, ${mismatched.length} non conforme(s)`],
    ['combinaison', combinedWarnings.length === 0,
      `${combined.docs.length} documents, ${combinedWarnings.length} non conforme(s)`],
    ['littéral', literal.docs.length === 0 && Array.isArray(parenthesis.docs),
      `« a|b » renvoie ${literal.docs.length} document(s), une parenthèse ${parenthesis.docs.length}`],
    ['sobriété', firstPageDocs <= PAGE_SIZE && firstPageBytes < 15 * 1024,
      `${firstPageDocs} documents, ${firstPageBytes} octets pour la première page`]
  ]

  const ok = criteria.every(([, passed]) => passed)
  for (const [name, passed, detail] of criteria) {
    console.log(`${passed ? 'OK  ' : 'ÉCHEC'} ${name.padEnd(12)} ${detail}`)
  }
  console.log(`\n${sectionPaged.pages} page(s) pour la rubrique ${SECTION}, ${PAGE_SIZE} documents par page au maximum.`)
  if (!ok) {
    console.error('\nLa recherche ou le filtrage ne se comporte pas comme attendu.')
    process.exit(1)
  }
  console.log('Le filtrage par rubrique et la recherche textuelle sont conformes.')
}

main().catch(error => {
  console.error(error.message)
  process.exit(1)
})
