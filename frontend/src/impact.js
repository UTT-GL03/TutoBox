// Indicateur d'impact de la page, calculé dans le navigateur.
//
// Le modèle est celui d'EcoIndex (mêmes tables de référence que
// GreenIT-Analysis, cf. https://www.ecoindex.fr/comment-ca-marche/) :
//
//   score = 100 - 5 * (3*q_dom + 2*q_req + q_size) / 6
//
// Il ne s'agit pas d'une mesure d'énergie mais d'un modèle portant sur trois
// quantités observables sur la page affichée. Le calcul ne coûte aucune requête
// et aucun minuteur : il lit l'API Performance une fois, après le rendu.

const QUANTILES_DOM = [
  0, 47, 75, 159, 233, 298, 358, 417, 476, 537, 603, 674, 753, 843, 949, 1076,
  1237, 1459, 1801, 2479, 594601
]
const QUANTILES_REQUESTS = [
  0, 2, 15, 25, 34, 42, 49, 56, 63, 70, 78, 86, 95, 105, 117, 130, 147, 170,
  205, 281, 3920
]
const QUANTILES_SIZE = [
  0, 1.37, 144.7, 319.53, 479.46, 631.97, 783.38, 937.91, 1098.62, 1265.47,
  1448.32, 1648.27, 1876.08, 2142.06, 2465.37, 2866.31, 3401.59, 4155.73,
  5400.08, 8037.54, 223212.26
]

function quantile(table, value) {
  for (let i = 1; i < table.length; i++) {
    if (value < table[i]) {
      return i + (value - table[i - 1]) / (table[i] - table[i - 1])
    }
  }
  return table.length
}

export function grade(score) {
  if (score > 75) return 'A'
  if (score > 65) return 'B'
  if (score > 50) return 'C'
  if (score > 35) return 'D'
  if (score > 20) return 'E'
  if (score > 5) return 'F'
  return 'G'
}

// Les tailles sont exprimées en kilo-octets, comme dans le rapport GreenIT.
export function ecoIndex({ dom, requests, sizeKb }) {
  const score =
    100 -
    (5 *
      (3 * quantile(QUANTILES_DOM, dom) +
        2 * quantile(QUANTILES_REQUESTS, requests) +
        quantile(QUANTILES_SIZE, sizeKb))) /
      6
  const rounded = Math.round(score)
  return {
    score: rounded,
    grade: grade(rounded),
    ges: Math.round(100 * (2 + (2 * (50 - rounded)) / 100)) / 100
  }
}

// Mesure la page telle qu'elle est affichée à cet instant.
//
// Les actifs applicatifs (JavaScript, CSS) sont chargés une fois pour toutes :
// ils appartiennent au coût de chaque page. Les autres ressources ne sont
// comptées que si elles ont été demandées par la route courante, sinon une
// navigation dans l'application accumulerait les requêtes des pages
// précédentes et la pastille dériverait à la hausse.
export function measurePage() {
  const resources = performance.getEntriesByType('resource')
  const navigation = performance.getEntriesByType('navigation')[0]
  const counted = resources.filter(
    entry => entry.name.includes('/assets/') || entry.startTime >= routeStart
  )
  const bytes =
    counted.reduce(
      (total, entry) => total + (entry.transferSize || entry.encodedBodySize || 0),
      0
    ) + (navigation?.transferSize || 0)

  return ecoIndex({
    dom: document.getElementsByTagName('*').length,
    requests: counted.length + 1,
    sizeKb: bytes / 1024
  })
}

// Début de la route courante, fixé à chaque changement de page.
let routeStart = 0

export function markRouteStart() {
  routeStart = performance.now()
}

// Les pages signalent que leur contenu est arrivé ; les indicateurs affichés
// (en-tête et bandeau de résultats) se recalculent alors, sans scrutation.
const REFRESH_EVENT = 'tutobox:impact'

export function refreshImpact() {
  document.dispatchEvent(new Event(REFRESH_EVENT))
}

export function onImpactRefresh(callback) {
  document.addEventListener(REFRESH_EVENT, callback)
  return () => document.removeEventListener(REFRESH_EVENT, callback)
}
