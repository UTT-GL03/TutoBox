import { Link, useNavigate } from 'react-router'
import { SECTIONS } from './sections'

// Point d'entrée sobre (maquette : Images/pointEntrée.svg).
// Pas de flux vidéo, pas de vignette, pas de recommandation : un titre, un
// champ de recherche, les rubriques et le rappel des engagements.
function Home() {
  const navigate = useNavigate()

  // Champ non contrôlé : la valeur est lue à l'envoi, ce qui évite un rendu
  // React à chaque frappe.
  const submit = event => {
    event.preventDefault()
    const query = new FormData(event.currentTarget).get('q').trim()
    // Un envoi à vide ouvre le catalogue complet : c'est le même chemin que
    // « parcourir les tutoriels », sans ajouter de lien ni de bouton.
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : '/search')
  }

  return (
    <main className="container">
      <section className="block entry" aria-labelledby="service-title">
        <h1 id="service-title">Apprendre un geste, sans publicité ni traçage</h1>
        <p className="lead">
          Des tutoriels vidéo sobres, en 480p par défaut, avec une fiche écrite
          qui évite de charger la vidéo quand elle suffit.
        </p>
        <form role="search" className="search-form" onSubmit={submit}>
          <label htmlFor="home-search" className="visually-hidden">
            Rechercher un tutoriel
          </label>
          <input
            id="home-search"
            name="q"
            type="search"
            placeholder="Rechercher un geste, une rubrique"
          />
          <button type="submit">Rechercher</button>
        </form>
        <nav className="pills" aria-label="Rubriques thématiques">
          {SECTIONS.map(section => (
            <Link
              key={section}
              className="pill"
              to={`/search?topic=${encodeURIComponent(section)}`}
            >
              {section}
            </Link>
          ))}
        </nav>
      </section>

      <section className="block" aria-labelledby="commitments-title">
        <h2 id="commitments-title">Engagements de sobriété</h2>
        <div className="columns">
          <article>
            <h3>Zéro publicité</h3>
            <p>Aucune régie, aucun traqueur, aucun cookie publicitaire.</p>
          </article>
          <article>
            <h3>Diffusion sobre</h3>
            <p>480p par défaut, aucune lecture automatique, cache respecté.</p>
          </article>
          <article>
            <h3>Sobriété cognitive</h3>
            <p>Pas de défilement infini, pas de recommandation calculée.</p>
          </article>
        </div>
      </section>
    </main>
  )
}

export default Home
