import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import 'dayjs/locale/fr'

dayjs.extend(relativeTime)
dayjs.locale('fr')

// Nombre de tutoriels récupérés par page, équivalent à un numéro "papier"
// du catalogue (cf. README, "Limitation du nombre d'éléments affichés").
const PAGE_SIZE = 24

const FIELDS = ['_id', 'heading', 'section', 'issued']

function groupByRow(tutorials) {
  const rows = []
  tutorials.forEach((tutorial, i) => {
    const row = Math.floor(i/3)
    if (!rows[row]) rows[row] = []
    rows[row].push(tutorial)
  })
  return rows
}

function Tutorials() {
  const [tutorials, setTutorials] = useState([])
  const [bookmark, setBookmark] = useState(null)
  const [requestedBookmark, setRequestedBookmark] = useState(null)
  const [requestNonce, setRequestNonce] = useState(0)
  const [hasMore, setHasMore] = useState(true)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const firstPage = requestedBookmark === null
    let cancelled = false
    const controller = new AbortController()

    // Requête Mango : tri sur la date de publication (index `by_date`),
    // projection des seuls champs affichés et pagination par `bookmark`.
    fetch('http://localhost:5984/tutobox/_find', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: controller.signal,
      body: JSON.stringify({
        selector: { issued: { $gt: null } },
        sort: [{ issued: 'desc' }],
        fields: FIELDS,
        bookmark: firstPage ? null : requestedBookmark,
        limit: PAGE_SIZE
      })
    })
      .then(response => response.json())
      .then(data => {
        if (cancelled) return
        if (data.error) throw new Error(data.reason || data.error)
        const docs = data.docs || []
        setTutorials(previous => {
          const merged = firstPage ? docs : [...previous, ...docs]
          // Un document peut être renvoyé deux fois si la base change entre
          // deux pages : on déduplique par identifiant.
          return [...new Map(merged.map(doc => [doc._id, doc])).values()]
        })
        setBookmark(data.bookmark ?? null)
        setHasMore(docs.length === PAGE_SIZE)
      })
      .catch(error => {
        if (!cancelled && error.name !== 'AbortError') {
          setError(error.message)
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [requestedBookmark, requestNonce])

  const tutorialsByRow = groupByRow(tutorials)

  return (
    <main className="container">
      {tutorialsByRow.map((x, i) =>
        <div key={i} className="grid">
          {x.map((y, j) =>
            <TutorialPreview {...y} key={y._id ?? j} />
          )}
        </div>
      )}

      {error && <p role="alert">Erreur de chargement : {error}</p>}

      <footer>
        {tutorials.length > 0 &&
          <small>{tutorials.length} tutoriel{tutorials.length > 1 ? 's' : ''} affiché{tutorials.length > 1 ? 's' : ''}</small>
        }
        {hasMore
          ? <button type="button" disabled={loading}
              onClick={() => {
                setError(null)
                setLoading(true)
                setRequestedBookmark(bookmark)
                // Permet de relancer la même page après une erreur réseau.
                setRequestNonce(nonce => nonce + 1)
              }}>
              {loading ? 'Chargement...' : 'Charger plus de tutoriels'}
            </button>
          : <p><small>Le catalogue est entièrement chargé.</small></p>
        }
      </footer>
    </main>
  )
}

function TutorialPreview({_id, heading, issued, section}) {
  return (
    <article>
      <header>
        <span className="tag"> {section} </span>
        <time> {dayjs(issued).fromNow()} </time>
      </header>
      <Link to={`/tutorials/${_id}`}>
        <h2>{heading}</h2>
      </Link>
    </article>
  )
}

export default Tutorials
