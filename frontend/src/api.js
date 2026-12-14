// Accès à la base CouchDB et requêtes Mango du prototype.
//
// Deux principes hérités des versions précédentes :
//   - la pagination par `bookmark` (24 documents par page) ;
//   - une projection explicite des seuls champs affichés.
//
// La recherche et le filtrage restent côté serveur : le client ne reçoit
// jamais le catalogue, seulement la page demandée.

export const DATABASE_URL =
  import.meta.env.VITE_DATABASE_URL ?? 'http://localhost:5984/tutobox'

export const PAGE_SIZE = 24

// Champs projetés pour une carte d'aperçu (cf. maquette, composant « Aperçu »).
// CouchDB accepte les chemins imbriqués et ne renvoie que les sous-champs cités.
export const CARD_FIELDS = [
  '_id',
  'heading',
  'section',
  'issued',
  'duration_seconds',
  'creator.name',
  'eco_metrics.default_resolution',
  'eco_metrics.co2e_grams'
]

// Neutralise les caractères ayant un sens dans une expression régulière :
// une requête saisie dans le champ de recherche est du texte, pas un motif.
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

// Construit le sélecteur Mango commun au catalogue et à la recherche.
// `issued: { $gt: null }` écarte les documents sans date et permet d'utiliser
// l'index `by_date` pour le tri.
export function buildSelector({ query, section }) {
  const selector = { issued: { $gt: null } }
  if (section) selector.section = section
  if (query) selector.heading = { $regex: `(?i)${escapeRegExp(query)}` }
  return selector
}

const json = async response => {
  const data = await response.json()
  if (data.error) throw new Error(data.reason || data.error)
  return data
}

export async function fetchTutorials({ query, section, bookmark, signal }) {
  const body = {
    selector: buildSelector({ query, section }),
    sort: [{ issued: 'desc' }],
    fields: CARD_FIELDS,
    limit: PAGE_SIZE
  }
  if (bookmark) body.bookmark = bookmark

  const response = await fetch(`${DATABASE_URL}/_find`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    signal,
    body: JSON.stringify(body)
  })
  const text = await response.text()
  const data = JSON.parse(text)
  if (data.error) throw new Error(data.reason || data.error)
  // La taille reçue est mesurée plutôt que devinée : c'est le seul chiffre
  // d'impact que le client peut établir sans requête supplémentaire.
  return { ...data, bytes: new TextEncoder().encode(text).length }
}

export async function fetchTutorial(id, signal) {
  const response = await fetch(`${DATABASE_URL}/${encodeURIComponent(id)}`, { signal })
  return json(response)
}
