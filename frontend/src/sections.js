// Rubriques proposées dans les pastilles du point d'entrée et des filtres.
//
// La liste reprend les valeurs du champ `section` de `sample_data.hbs` : le
// prototype n'expose pas d'endpoint de nomenclature, et charger les rubriques
// depuis la base coûterait une requête supplémentaire sur chaque page.
// Un service en production les publierait dans un document de référence.
export const SECTIONS = [
  'Cuisine',
  'Bricolage',
  'Réparation',
  'Jardinage',
  'Informatique',
  'Couture',
  'Low-tech',
  'Énergie'
]
