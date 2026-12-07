// Vérifie que la pagination Mango par `bookmark` restitue exactement le
// catalogue auparavant chargé en une fois avec `_all_docs?include_docs=true`.
//
// Critères (cf. README, "Limitation du nombre d'éléments affichés") :
//   1. exhaustivité   : l'union des pages = le nombre de documents de la base ;
//   2. unicité        : aucun identifiant ne revient sur deux pages ;
//   3. complétude     : aucun document de `_all_docs` ne manque ;
//   4. ordre          : `issued` ne remonte jamais d'une page à l'autre ;
//   5. format         : `issued` respecte le motif `YYYY-MM-DD HH:mm` ;
//   6. sobriété       : la première page contient 24 documents et reste < 5 Ko.
//
// Usage : node backend/check_pagination.mjs [url-de-la-base]
// L'URL ne doit pas contenir d'identifiants. Si la base exige une
// authentification, fournir COUCHDB_USER et COUCHDB_PASSWORD.

const database = process.argv[2] || process.env.COUCHDB_DATABASE_URL || 'http://localhost:5984/tutobox'
const PAGE_SIZE = 24
const FIELDS = ['_id', 'heading', 'section', 'issued']

const authorization = process.env.COUCHDB_USER && process.env.COUCHDB_PASSWORD
  ? `Basic ${Buffer.from(`${process.env.COUCHDB_USER}:${process.env.COUCHDB_PASSWORD}`).toString('base64')}`
  : null

const headers = {
  'Content-Type': 'application/json',
  ...(authorization && { Authorization: authorization })
}

const findPage = async bookmark => {
  const response = await fetch(`${database}/_find`, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      selector: { issued: { $gt: null } },
      sort: [{ issued: 'desc' }],
      fields: FIELDS,
      bookmark,
      limit: PAGE_SIZE
    })
  })
  const text = await response.text()
  if (!response.ok) {
    throw new Error(`_find a répondu ${response.status} : ${text}`)
  }
  return { data: JSON.parse(text), bytes: Buffer.byteLength(text) }
}

const allDocs = async () => {
  const response = await fetch(`${database}/_all_docs?limit=1000000`, { headers })
  if (!response.ok) {
    throw new Error(`_all_docs a répondu ${response.status}`)
  }
  const body = await response.json()
  if (body.total_rows !== body.rows.length) {
    throw new Error(`_all_docs est tronqué : ${body.rows.length} lignes pour ${body.total_rows} documents`)
  }
  return body.rows
    .map(row => row.id)
    // Les documents de conception (`_design/...`) ne sont pas des tutoriels.
    .filter(id => !id.startsWith('_'))
}

const main = async () => {
  const expectedIds = new Set(await allDocs())
  if (expectedIds.size === 0) {
    throw new Error("la base ne contient aucun tutoriel : l'import a échoué")
  }

  const ids = []
  const duplicates = []
  const orderErrors = []
  const formatErrors = []
  let bookmark = null
  let previousBookmark = null
  let pages = 0
  let firstPageBytes = 0
  let firstPageDocs = 0
  let totalBytes = 0
  let previousIssued = null
  let lastPageSize = 0

  do {
    const { data, bytes } = await findPage(bookmark)
    if (data.error) {
      throw new Error(`_find a répondu une erreur : ${data.reason || data.error}`)
    }
    const docs = data.docs || []
    if (pages === 0) {
      firstPageBytes = bytes
      firstPageDocs = docs.length
    }
    totalBytes += bytes
    pages += 1
    lastPageSize = docs.length

    for (const doc of docs) {
      ids.push(doc._id)
      if (previousIssued !== null && doc.issued > previousIssued) {
        orderErrors.push(`${doc._id} (${doc.issued}) après ${previousIssued}`)
      }
      if (!/^\d{4}-\d{2}-\d{2} ([01]\d|2[0-3]):[0-5]\d$/.test(doc.issued)) {
        formatErrors.push(doc._id)
      }
      previousIssued = doc.issued
    }

    bookmark = data.bookmark
    if (bookmark && bookmark === previousBookmark) {
      throw new Error('_find renvoie deux fois le même bookmark, la pagination boucle')
    }
    previousBookmark = bookmark
  } while (lastPageSize === PAGE_SIZE && bookmark)

  const seen = new Set()
  for (const id of ids) {
    if (seen.has(id)) duplicates.push(id)
    seen.add(id)
  }
  const missing = [...expectedIds].filter(id => !seen.has(id))
  const unexpected = [...seen].filter(id => !expectedIds.has(id))

  const expectedFirstPage = Math.min(PAGE_SIZE, expectedIds.size)
  const criteria = [
    ['exhaustivité', seen.size === expectedIds.size, `${seen.size} / ${expectedIds.size} documents`],
    ['unicité', duplicates.length === 0, `${duplicates.length} doublon(s)`],
    ['complétude', missing.length === 0 && unexpected.length === 0, `${missing.length} manquant(s), ${unexpected.length} inattendu(s)`],
    ['ordre', orderErrors.length === 0, `${orderErrors.length} inversion(s)`],
    ['format', formatErrors.length === 0, `${formatErrors.length} date(s) hors format 24 h`],
    ['sobriété', firstPageDocs === expectedFirstPage && firstPageBytes < 5 * 1024, `${firstPageDocs} documents sur la première page, ${firstPageBytes} octets`]
  ]

  const ok = criteria.every(([, passed]) => passed)
  for (const [name, passed, detail] of criteria) {
    console.log(`${passed ? 'OK  ' : 'ÉCHEC'} ${name.padEnd(12)} ${detail}`)
  }
  console.log(`\n${pages} pages de ${PAGE_SIZE} maximum, ${totalBytes} octets au total, ${Math.round(totalBytes / pages)} octets par page en moyenne.`)
  if (!ok) {
    console.error('\nLa pagination ne restitue pas le catalogue attendu.')
    process.exit(1)
  }
  console.log('La pagination restitue exactement le catalogue chargé auparavant.')
}

main().catch(error => {
  console.error(error.message)
  process.exit(1)
})
