import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router'
import { Link } from 'react-router'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/fr'
import { PAGE_SIZE, fetchTutorials } from './api'
import { SECTIONS } from './sections'
import { refreshImpact } from './impact'
import { decimal } from './format'

dayjs.extend(relativeTime)
dayjs.locale('fr')

// Recherche et filtrage (maquette : Images/recherche.svg).
// Le module de recherche et les pastilles de rubrique ne font qu'écrire deux
// paramètres d'URL ; les résultats se rechargent depuis la base à chaque
// changement, sans filtrage côté client.
function Search() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const topic = params.get('topic') ?? ''

  // Champ non contrôlé : la valeur est lue à l'envoi. La clé `query` remet le
  // champ en phase avec l'URL (pastille du point d'entrée, bouton précédent).
  const submit = event => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('q').trim()
    const next = new URLSearchParams()
    if (value) next.set('q', value)
    if (topic) next.set('topic', topic)
    setParams(next)
  }

  // Une pastille active à nouveau retire le filtre (retour au catalogue complet).
  const toggleTopic = section => {
    const next = new URLSearchParams(params)
    if (section === topic) next.delete('topic')
    else next.set('topic', section)
    setParams(next)
  }

  return (
    <main className="container">
      <section className="block" aria-labelledby="search-title">
        <h1 id="search-title">Recherche et filtrage</h1>
        <form role="search" className="search-form" onSubmit={submit}>
          <label htmlFor="search-input" className="visually-hidden">
            Rechercher un tutoriel
          </label>
          <input
            key={query}
            id="search-input"
            name="q"
            type="search"
            defaultValue={query}
            placeholder="Rechercher un geste, une rubrique"
          />
          <button type="submit">Rechercher</button>
        </form>
        <div className="pills" role="group" aria-label="Filtrer par rubrique">
          {SECTIONS.map(section => (
            <button
              key={section}
              type="button"
              className="pill"
              aria-pressed={section === topic}
              onClick={() => toggleTopic(section)}
            >
              {section}
            </button>
          ))}
        </div>
      </section>

      {/* La clé remet les résultats à zéro à chaque changement de critère,
          sans effet de synchronisation ni rechargement manuel. */}
      <Results key={`${query}|${topic}`} query={query} topic={topic} />
    </main>
  )
}

function Results({ query, topic }) {
  const [items, setItems] = useState([])
  const [bookmark, setBookmark] = useState(null)
  const [requestedBookmark, setRequestedBookmark] = useState(null)
  const [requestNonce, setRequestNonce] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [bytes, setBytes] = useState(0)

  useEffect(() => {
    const firstPage = requestedBookmark === null
    let cancelled = false
    const controller = new AbortController()

    fetchTutorials({
      query,
      section: topic,
      bookmark: firstPage ? null : requestedBookmark,
      signal: controller.signal
    })
      .then(data => {
        if (cancelled) return
        const docs = data.docs || []
        setItems(previous => {
          const merged = firstPage ? docs : [...previous, ...docs]
          // Un document peut revenir deux fois si la base change entre deux
          // pages : on déduplique par identifiant.
          return [...new Map(merged.map(doc => [doc._id, doc])).values()]
        })
        setBookmark(data.bookmark ?? null)
        setHasMore(docs.length === PAGE_SIZE)
        setBytes(previous => (firstPage ? data.bytes : previous + data.bytes))
      })
      .catch(fetchError => {
        if (!cancelled && fetchError.name !== 'AbortError') {
          setError(fetchError.message)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [query, topic, requestedBookmark, requestNonce])

  // Prévient l'en-tête que la page a changé de taille.
  useEffect(() => {
    if (!loading) refreshImpact()
  }, [loading, items.length])

  const loadMore = () => {
    setError(null)
    setLoading(true)
    setRequestedBookmark(bookmark)
    // Permet de relancer la même page après une erreur réseau.
    setRequestNonce(nonce => nonce + 1)
  }

  // Une erreur sur la première page remplace la liste ; une erreur sur la
  // page suivante laisse en place les cartes déjà affichées, que l'usager
  // peut toujours lire, et relance le bouton « Charger la suite ».
  if (error && items.length === 0) {
    return (
      <>
        <ResultsMeta query={query} topic={topic} count={0} bytes={0} />
        <p role="alert" className="notice">
          Erreur de chargement : {error}
        </p>
      </>
    )
  }

  if (loading && items.length === 0) {
    return (
      <>
        <ResultsMeta query={query} topic={topic} count={0} bytes={0} />
        <p className="notice">Recherche en cours...</p>
      </>
    )
  }

  if (!loading && items.length === 0) {
    return (
      <>
        <ResultsMeta query={query} topic={topic} count={0} bytes={bytes} />
        <p className="notice">
          Aucun tutoriel ne correspond à cette recherche. Essayez un autre mot
          ou retirez la rubrique.
        </p>
      </>
    )
  }

  return (
    <>
      <ResultsMeta query={query} topic={topic} count={items.length} bytes={bytes} />
      {error && (
        <p role="alert" className="notice">
          Erreur de chargement : {error}. Les tutoriels déjà affichés restent
          consultables.
        </p>
      )}
      <div className="grid">
        {items.map(item => (
          <TutorialCard key={item._id} {...item} />
        ))}
      </div>
      <div className="load-more">
        <p role="status">
          {items.length} tutoriel{items.length > 1 ? 's' : ''} affiché
          {items.length > 1 ? 's' : ''}
          {hasMore
            ? ' · les suivants sont chargés à la demande.'
            : ' · catalogue entièrement parcouru.'}
        </p>
        {hasMore && (
          <button type="button" disabled={loading} onClick={loadMore}>
            {loading ? 'Chargement...' : 'Charger la suite'}
          </button>
        )}
      </div>
    </>
  )
}

// Bandeau de résultats (maquette : « Compteur de résultats » et « Indicateur
// d'impact de la page »). Le second chiffre est la seule mesure d'impact que
// cette page connaît sans requête supplémentaire : le volume de données reçu
// pour afficher les tutoriels demandés.
function ResultsMeta({ query, topic, count, bytes }) {
  const kilobytes = (bytes / 1024).toFixed(1).replace('.', ',')
  return (
    <div className="results-meta">
      <p>
        {query ? `Recherche : « ${query} »` : 'Catalogue complet'}
        {topic ? ` · rubrique ${topic}` : ''} · {count} tutoriel
        {count > 1 ? 's' : ''}
      </p>
      <p>Données reçues : {kilobytes} Ko</p>
    </div>
  )
}

function TutorialCard({ _id, heading, section, issued, creator, duration_seconds, eco_metrics }) {
  const minutes = Math.round(duration_seconds / 60)
  const resolution = eco_metrics?.default_resolution
  const co2e = eco_metrics?.co2e_grams

  return (
    <article className="card">
      {/* La maquette prévoit une vignette : elle est rendue en CSS, sans image,
          pour ne pas ajouter une requête par carte. */}
      <p className="thumb">{section}</p>
      <h2>
        <Link to={`/tutorials/${_id}`}>{heading}</Link>
      </h2>
      <p className="meta">
        {creator?.name} · {minutes} min · {dayjs(issued).fromNow()}
      </p>
      <p className="eco">
        {resolution} · {decimal(co2e)} gCO₂e
      </p>
    </article>
  )
}

export default Search
