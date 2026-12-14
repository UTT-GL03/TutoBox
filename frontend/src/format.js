// Formatage des nombres pour l'affichage : la virgule décimale française est
// une convention de rédaction, pas une donnée, et `toFixed` produit un point.
export function decimal(value) {
  return Number(value).toLocaleString('fr-FR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  })
}
