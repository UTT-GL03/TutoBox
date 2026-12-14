import { useState, useEffect } from 'react'
import { useParams } from 'react-router'
import dayjs from 'dayjs'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import 'dayjs/locale/fr'
import { fetchTutorial } from './api'
import { refreshImpact } from './impact'
import { decimal } from './format'
import Player from './Player'

dayjs.extend(localizedFormat)
dayjs.locale('fr')

// Consultation d'un tutoriel (maquette : Images/visionnage.svg).
// La page charge un seul document (1,1 Ko) au lieu du catalogue entier.
// La clé sur l'identifiant remet l'état à zéro quand on passe d'un tutoriel à
// l'autre : aucun effet de réinitialisation n'est nécessaire.
function Tutorial() {
  const { id } = useParams()
  return <TutorialDetail key={id} id={id} />
}

function TutorialDetail({ id }) {
  const [tutorial, setTutorial] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    fetchTutorial(id, controller.signal)
      .then(setTutorial)
      .catch(fetchError => {
        if (fetchError.name !== 'AbortError') setError(fetchError.message)
      })

    return () => controller.abort()
  }, [id])

  // Prévient l'en-tête que le contenu de la page est arrivé.
  useEffect(() => {
    if (tutorial) refreshImpact()
  }, [tutorial])

  if (error) {
    return (
      <main className="container">
        <p role="alert" className="notice">
          Tutoriel introuvable : {error}
        </p>
      </main>
    )
  }

  if (!tutorial) {
    return (
      <main className="container">
        <p className="notice">Chargement du tutoriel...</p>
      </main>
    )
  }

  const {
    heading,
    creator,
    issued,
    section,
    ratings,
    views_count,
    eco_metrics,
    written_guide
  } = tutorial

  // Un document incomplet (import partiel, document modifié à la main) ne doit
  // pas casser la page : les champs absents prennent une valeur neutre.
  const megabytes = decimal(eco_metrics?.data_transferred_mb ?? 0)
  const emissions = decimal(eco_metrics?.co2e_grams ?? 0)
  const resolution = eco_metrics?.default_resolution ?? '480p'

  return (
    <main className="container">
      <Player tutorial={tutorial} />

      <section className="block" aria-labelledby="metadata-title">
        <h2 id="metadata-title">Métadonnées &amp; impact</h2>
        <div className="columns">
          <article>
            <h1>{heading}</h1>
            <p>
              {creator?.name ?? 'Auteur inconnu'} ·{' '}
              {(creator?.subscribers ?? 0).toLocaleString('fr-FR')} abonnés
            </p>
            <p>
              Rubrique {section ?? 'non précisée'} · publié le{' '}
              {dayjs(issued).format('LL')}
            </p>
            <p>
              {ratings?.likes ?? 0} appréciations · {ratings?.dislikes ?? 0}{' '}
              rejets · {(views_count ?? 0).toLocaleString('fr-FR')} vues
            </p>
          </article>
          <article>
            <h3>Tableau de bord d'impact</h3>
            <dl className="stats">
              <div>
                <dt>Transfert estimé</dt>
                <dd>{megabytes} Mo</dd>
              </div>
              <div>
                <dt>Émissions estimées</dt>
                <dd>{emissions} gCO₂e</dd>
              </div>
              <div>
                <dt>Résolution par défaut</dt>
                <dd>{resolution}</dd>
              </div>
              <div>
                <dt>Codec</dt>
                <dd>{(eco_metrics?.codecs ?? []).join(', ') || 'non précisé'}</dd>
              </div>
            </dl>
          </article>
        </div>
      </section>

      <section className="block" aria-labelledby="guide-title">
        <h2 id="guide-title">Fiche pratique synthétique</h2>
        <p className="notice">
          Suivre la fiche évite de charger {megabytes} Mo, soit environ{' '}
          {emissions} gCO₂e.
        </p>
        {/* La fiche est une suite ordonnée : la balise porte le sens, et les
            libellés « Étape n » sont déjà dans les données. */}
        <ol className="steps">
          {(written_guide ?? []).map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      </section>

      <section className="block" aria-labelledby="community-title">
        <h2 id="community-title">Espace communautaire</h2>
        <form className="contribution">
          <label htmlFor="contribution">
            Une précision à apporter sur ce geste ?
          </label>
          <textarea id="contribution" name="contribution" rows="2" disabled />
          <button type="submit" disabled>
            Publier
          </button>
        </form>
        <p className="hint">
          Aucun commentaire n'est affiché : le prototype n'embarque pas de
          service de contribution et n'envoie rien.
        </p>
      </section>
    </main>
  )
}

export default Tutorial
