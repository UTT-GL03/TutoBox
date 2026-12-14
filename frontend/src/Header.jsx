import { Link } from 'react-router'
import ImpactBadge from './ImpactBadge'

// Composant « Header » de la maquette : logo, indicateur d'impact, compte.
// L'authentification n'est pas implémentée dans le prototype : la troisième
// zone rappelle l'offre d'essai plutôt que d'afficher un lien mort.
function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="logo">
        TutoBox
        <span>tutoriels vidéo sobres</span>
      </Link>
      <ImpactBadge />
      <p className="account">Essai gratuit : 7 jours</p>
    </header>
  )
}

export default Header
