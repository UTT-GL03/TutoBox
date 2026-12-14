import { useEffect, useState } from 'react'
import { measurePage, onImpactRefresh } from './impact'
import { decimal } from './format'

// Pastille « Indicateur d'impact » de l'en-tête et du bandeau de résultats.
// Le libellé annonce une estimation : les réponses de la base, servies depuis
// un autre domaine, n'exposent pas leur taille au navigateur.
function ImpactBadge() {
  const [impact, setImpact] = useState(null)

  useEffect(() => {
    const update = () => setImpact(measurePage())
    update()
    return onImpactRefresh(update)
  }, [])

  if (!impact) return null

  return (
    <p
      className="impact-badge"
      title="Estimation calculée dans le navigateur à partir du nombre d'éléments de la page, du nombre de requêtes et du poids des ressources mesurables (API Performance)."
    >
      Impact de la page : <strong>{impact.score}</strong> ({impact.grade}) ·{' '}
      {decimal(impact.ges)} gCO₂e
    </p>
  )
}

export default ImpactBadge
