# Réduction de l'impact écologique du service numérique d'une plateforme de tutoriels vidéo

## Choix du sujet

Personnellement, l'apprentissage de gestes pratiques (cuisine, réparation, jardinage) à partir de tutoriels vidéo représente environ deux heures par semaine de mon « temps d'écran ». Il m'a donc semblé pertinent de veiller à réduire l'impact écologique de ce service.

Au-delà de mon exemple personnel, le streaming vidéo représente [53,7 %](https://spacelift.io/blog/how-much-data-is-generated-every-day) du trafic Internet mondial, YouTube absorbant à lui seul [jusqu'à 14,6 %](https://spacelift.io/blog/how-much-data-is-generated-every-day) de la bande passante descendante du globe. Les progrès techniques ont réduit l'intensité énergétique unitaire (de l'ordre de [46 gCO₂e par heure de visionnage](https://www.iea.org/commentaries/the-carbon-footprint-of-streaming-video-fact-checking-the-headlines)), mais les émissions globales d'Alphabet ont bondi de [57 %](https://www.smartenergydecisions.com/wp-content/uploads/2025/04/google-2024-environmental-report.pdf) en cinq ans : l'effet rebond a absorbé les gains, alimenté par la course aux très hautes résolutions et par la multiplication des fonctionnalités.

L'empreinte du service ne réside pas seulement dans les serveurs, mais d'abord dans les terminaux des usagers ([50 à 70 %](https://computingwithinlimits.org/2022/papers/limits22-final-Makonin.pdf) de l'impact) et dans des interfaces surchargées. Le site de YouTube obtient ainsi un score EcoIndex désastreux ([classe G](https://www.ecoindex.fr/)) à cause de scripts invasifs, d'un arbre DOM pléthorique et de flux vidéo maintenus même hors champ.

## Utilité sociale

Les services qui ont le moins d'impact sont bien sûr ceux qui n'existent pas ou plus. Pourtant, la transmission des savoir-faire pratiques a une utilité sociale difficile à contester : elle permet de réparer plutôt que de jeter, de cuisiner plutôt que d'acheter des plats préparés, d'entretenir un logement ou un jardin sans dépendre d'un prestataire.

Cette utilité est d'autant plus grande que l'accès est large. Un tutoriel vidéo montre un geste qu'un texte décrit mal (plier une pâte, souder un composant, régler un dérailleur) et peut être suivi par des personnes peu à l'aise avec la lecture technique. Dans une période où les savoir-faire manuels se perdent et où la réparation est encouragée par la loi, un service public ou associatif de tutoriels sobre nous semble contribuer à l'autonomie des usagers.

## Effets de la numérisation

Le passage du cours présentiel ou du livre au tutoriel en ligne a permis une substitution partielle : on se déplace moins pour apprendre un geste, on imprime moins de fiches, on achète moins de manuels. Mais le bilan écologique n'est pas mécaniquement favorable.

La consultation d'une page Web pèse de l'ordre du gramme de CO₂e, alors qu'un déplacement en voiture vers un atelier pèse plusieurs centaines de grammes. Le gain est donc réel, à condition que le service ne pousse pas à consommer davantage de vidéos. Or trois risques symétriques à ceux observés sur les plateformes généralistes menacent ce gain :

- si le service encourage la consultation d'un nombre élevé de tutoriels (lecture automatique, défilement infini, recommandations),
- s'il encourage fortement le partage et la recirculation des contenus,
- si l'impact des pages est supérieur à la moyenne (haute résolution, publicités, traqueurs).

Nous serons donc particulièrement attentifs à ces trois risques dans la conception et le prototypage qui vont suivre.

## Scénarios d'usage et impacts

Nous faisons l'hypothèse que les tutoriels sont consultés plusieurs fois dans la semaine, lors de moments de quelques dizaines de minutes (dans les transports, après le repas de midi, avant de se coucher, ou au moment d'une réparation). Pour cette raison, nous prendrons en compte dans notre scénario la lecture de deux tutoriels l'un à la suite de l'autre, afin d'apprécier l'effet bénéfique du cache.

Par ailleurs, nous distinguerons la consultation du catalogue récent et celle des tutoriels d'un créateur donné, plus spécifiques mais possiblement plus anciens.

### Scénario : « Apprendre à faire des pâtes »

1. L'usager se rend sur TutoBox grâce à un favori (donc sans passer par un moteur de recherche). Si nécessaire, il donne son consentement. Puis il consulte le catalogue.
2. Il choisit un tutoriel, lit sa fiche pratique et regarde la vidéo jusqu'au bout.
3. Il revient au catalogue et le consulte à nouveau.
4. Il choisit un second tutoriel et le regarde jusqu'au bout.

### Scénario : « Retrouver les tutoriels d'un créateur donné »

1. L'usager se rend sur TutoBox grâce à un favori.
2. Il recherche un créateur connu, puis consulte la liste de ses tutoriels.
3. Il choisit un tutoriel et le regarde jusqu'au bout.
4. Il revient à la liste du créateur et la consulte.
5. Il choisit un second tutoriel et le regarde jusqu'au bout.

## Impact de l'exécution des scénarios auprès de différents services concurrents

L'EcoIndex d'une page (de A à G) est calculé (sources : [EcoIndex](https://www.ecoindex.fr/comment-ca-marche/), [Octo](https://blog.octo.com/sous-le-capot-de-la-mesure-ecoindex), [GreenIT](https://github.com/cnumr/GreenIT-Analysis/blob/acc0334c712ba68939466c42af1514b5f448e19f/script/ecoIndex.js#L19-L44)) en fonction du positionnement de cette page parmi les pages mondiales concernant :

- le nombre de requêtes lancées,
- le poids des téléchargements,
- le nombre d'éléments du document.

Nous avons choisi de comparer l'impact des scénarios sur des services de tutoriels et de vidéos de profils variés : YouTube, Dailymotion et Vimeo pour les plateformes généralistes, tuto.com pour le commerce de formations, et POD UTT pour une plateforme universitaire sobre.

| Service | Score (sur 100) | Classe | Détail des mesures |
| --- | --: | --: | --- |
| POD UTT | 61 | C 🟨 | [Plus de détails](Benchmark/POD_UTT/EcoIndex-environmental-statement.md) |
| Dailymotion | 24 | F 🟪 | [Plus de détails](Benchmark/DailyMotion/EcoIndex-environmental-statement.md) |
| Vimeo | 18 | F 🟪 | [Plus de détails](Benchmark/Vimeo/Ecoindex-environmental-statement.md) |
| tuto.com | 15 | F 🟪 | [Plus de détails](Benchmark/Tuto.com/EcoIndex-environmental-statement.md) |
| YouTube | 8 | G 🟥 | [Plus de détails](Benchmark/YouTube/EcoIndex-environmental-statement.md) |

**Tab.1 :** Mesure de l'EcoIndex moyen des services fournissant l'accès à des tutoriels.

Les mesures de l'impact moyen de ces services (cf. Tab.1) révèlent des classes EcoIndex très faibles pour la plupart (F ou G) et médiocres pour une plateforme publique (C). Dans le détail, les pages les plus mal classées sont celles qui incluent :

- une vidéo,
- des designs graphiques très lourds,
- des traqueurs en très grand nombre,
- des publicités en grand nombre.

À l'inverse, le classement correct (C) de POD UTT montre qu'il existe une marge de progression significative, à condition d'adopter des pratiques d'éco-conception et un modèle économique permettant de réduire, totalement ou partiellement, le recours aux services tiers de traqueurs et de publicité.

## Modèle économique

Comme nous l'avons vu dans la section précédente, parmi les choix de conception ayant le plus d'impact environnemental, la plupart sont directement liés au modèle économique du service. C'est pourquoi il est nécessaire d'analyser l'offre des plateformes existantes et de définir notre propre modèle, permettant une conception plus frugale.

| Plateforme | Modèle d'accès | Source de financement | Publicités et traqueurs |
| --- | --- | --- | --- |
| YouTube | Gratuit ou freemium (*YouTube Premium*) | Publicités ciblées (Google Ads), abonnements | Publicités omniprésentes, traçage massif |
| Dailymotion | Gratuit | Publicités vidéo (régies tierces) | Publicités pré-roll et mid-roll, traqueurs tiers |
| Vimeo | Freemium | Abonnements créateurs et entreprises | Aucune publicité tierce sur les vidéos |
| tuto.com | Payant (à l'acte ou abonnement) | Achat direct de formations, abonnements | Absence de traqueurs publicitaires tiers |
| POD UTT | Gratuit | Financement public ou institutionnel | Aucune publicité, aucun traqueur |

**Tab.2 :** Offre des services de diffusion vidéo et de tutoriels.

Les offres de service numérique (cf. Tab.2) se sont polarisées autour de deux modèles :

- un accès gratuit financé par la publicité et la captation de l'attention (YouTube, Dailymotion), qui génère une surcharge de requêtes, des traqueurs invasifs et une course aux clics écologiquement insoutenable ;
- un accès payant ou institutionnel (tuto.com, Vimeo, POD UTT), qui élimine les traqueurs publicitaires mais peut représenter une barrière d'entrée pour les apprenants.

Afin de concilier accessibilité, pérennité et sobriété, **TutoBox** exclut totalement la publicité et propose un modèle de type *freemium* avec période d'essai :

- **Période d'essai :** accès gratuit et limité pendant une semaine, avec 10 vidéos incluses ;
- **Abonnement standard :** au-delà, l'accès bascule sur un abonnement modéré à **7 € par mois** ;
- **Exonération des créateurs :** les créateurs publient sans limite ;
- **Gratification par paliers :** lorsqu'un créateur atteint certains jalons, il accède gratuitement à toute la plateforme.

| Source de revenus | Montant unitaire | Quantité nécessaire pour financer un salaire[^1] |
| --- | --: | --: |
| Abonnement standard | 7 €[^2] | 501 |

**Tab.3 :** Source de revenus retenue pour le service TutoBox.

L'étude de l'offre des plateformes existantes (cf. Tab.2) et l'évaluation des besoins financiers (cf. Tab.3) nous ont permis d'établir que :

1. le recours à la publicité est incompatible avec les objectifs de sobriété de TutoBox : il dégrade le score EcoIndex, alourdit les pages en scripts de traçage et incite structurellement au visionnage compulsif ;
2. un modèle sans publicité est viable : avec un abonnement à 7 €, 501 abonnements suffisent à financer le salaire médian chargé d'un employé (3 507 €) ;
3. l'exonération des créateurs et l'accès gratuit par paliers encouragent l'enrichissement du catalogue tout en maintenant un modèle équilibré.

Par conséquent, pour réduire l'impact écologique du service tout en garantissant sa viabilité, nous proposons de :

- renoncer totalement et définitivement à toute forme de publicité et de traqueur ;
- baser le financement exclusivement sur l'abonnement standard ;
- instaurer une période d'essai gratuite et sobre (une semaine, dix vidéos) ;
- exonérer les créateurs de limites et leur offrir la gratuité complète dès l'atteinte de jalons.

[^1]: Basé sur un salaire médian chargé estimé à 3 507 €.
[^2]: Montant unitaire de l'abonnement standard TutoBox (3 507 € / 7 € = 501 abonnements nécessaires).

## Maquette de l'interface et échantillon de données

Au vu des services comparés, des exigences environnementales exprimées plus haut et des scénarios retenus, nous avons défini pour notre prototype une maquette de l'interface et un échantillon de données réalistes.

Les ressources Web prévues par la maquette sont de trois types. Le prototype n'implémentait, jusqu'à la version `v2.0.1`, que le point d'entrée (qui tenait lieu de catalogue) et le tutoriel ; la recherche et le filtrage sont implémentés depuis la `v3.0.0` (cf. « Application de la maquette et recherche par rubrique »).

- le **point d'entrée** du service (chemin `/`) ;
- la **recherche et le filtrage** de tutoriels (chemin `/search?q={query}`), éventuellement filtrés par rubrique (`/search?topic={name}`) ou par créateur (`/search?creator={name}`) ;
- le **tutoriel** (chemin `/tutorials/{id}`), objet métier central, avec son lecteur éco-conçu, ses métadonnées techniques, son indicateur d'impact et sa fiche textuelle.

### Maquettes de l'interface

#### a. Point d'entrée sobre (`/`)

Le point d'entrée propose une interface épurée : un champ de recherche direct, des raccourcis vers les thématiques courantes et un rappel des engagements écologiques, sans flux vidéo en arrière-plan ni recommandations superflues.

![Maquette du point d'entrée TutoBox](Images/pointEntrée.svg)

#### b. Recherche et filtrage (`/search?q={query}`)

Les résultats sont présentés sous forme de cartes synthétiques, avec des filtres sobres (durée, format, qualité 480p ou 720p, présence d'une fiche écrite). Chaque aperçu affiche explicitement son coût estimé en transfert de données et en émissions de carbone.

![Maquette de la recherche de tutoriels TutoBox](Images/recherche.svg)

#### c. Consultation d'un tutoriel (`/tutorials/{id}`)

Le tutoriel intègre un lecteur sans lecture automatique, diffusant par défaut en 480p, avec bascule en flux audio seul et coupure lorsque l'onglet est inactif. Une fiche résumée étape par étape permet d'accéder à l'information sans charger l'intégralité du média.

![Maquette du visionnage de tutoriel TutoBox](Images/visionnage.svg)

**Fig.1 :** Maquette de l'interface du prototype : a. point d'entrée sobre, b. recherche et filtrage, c. consultation d'un tutoriel.

### Échantillon et modèle de données

Dans un objectif de sobriété, l'échantillon généré comporte 2 600 tutoriels, ce qui simule trois mois et demi de publications ; les premières mesures avaient été réalisées sur 20 à 30 tutoriels, avant le passage à l'échelle. Pour des raisons de respect des droits d'auteur, nous utilisons des données générées avec [`dummy-json`](https://github.com/webroo/dummy-json/blob/master/README.md). Bien que fictives, elles correspondent à la structure des services concurrents : chaque tutoriel comporte un titre (`heading`), une rubrique (`section`), une date de publication (`issued`), un auteur (`creator`), une durée (`duration_seconds`), des métriques d'impact (`eco_metrics` : résolution par défaut, volume transféré, émissions évitées, codecs, bascule audio seul), des évaluations (`ratings`) et une fiche pratique (`written_guide`) permettant l'apprentissage sans charger la vidéo (voir [modèle de données](sample_data.hbs)).

Le fichier généré (`sample_data.json`) n'est pas versionné : il est produit à chaque intégration continue à partir de `sample_data.hbs`, ce qui évite de stocker dans Git un fichier dont la taille augmente avec le catalogue (2,9 Mo pour 2 600 tutoriels). En local, il s'obtient avec `npx dummy-json sample_data.hbs > sample_data.json`, puis il est chargé dans la base (cf. [Effet de l'introduction d'une base de données](#effet-de-lintroduction-dune-base-de-données-v200)).

Le format de `issued` a été corrigé en v2.0.1 : il était généré avec `hh:mm` (horloge sur 12 heures), ce qui faussait le tri lexical après midi (`13:30` s'écrit `01:30` et se classe avant `12:30`, alors qu'il est plus tard). Il est désormais généré avec `HH:mm` (24 heures), condition nécessaire pour que le tri Mango sur `issued` corresponde à l'ordre chronologique.

## Implémentation du scénario prioritaire

### Étape de prototypage : données chargées de manière statique (v1.0.0)

Pour cette première version du prototype (`v1.0.0`) :

- l'échantillon de données est chargé dans le code de manière statique ;
- les fonctionnalités implémentées ne sont que celles nécessaires au scénario prioritaire « Apprendre à faire des pâtes ».

Ce scénario nécessite de naviguer entre deux types de page : le catalogue et la page d'un tutoriel.

### Point d'entrée sobre

Nous avons développé la page d'accueil (cf. Fig.2) pour qu'elle affiche l'échantillon sous une forme proche de la maquette.

![Page d'accueil du prototype](Images/page_accueil_prototype.png)

**Fig.2 :** Prototype de la page d'accueil.

Pour la mise en page, nous avons choisi *PicoCSS* (version 2.1.1), un framework minimaliste qui allège considérablement le poids des feuilles de style par rapport à des solutions plus denses. Dans une démarche d'éco-conception, nous avons également proscrit les illustrations et photographies, à l'inverse des standards du marché : ces visuels captent l'attention mais ne sont pas strictement requis pour consulter les titres. Leur ajout imposerait des requêtes supplémentaires et des techniques d'optimisation dont le rapport coût-bénéfice reste discutable.

L'analyse de notre configuration met en lumière une pile technique resserrée autour de React (v19.3.1) et de React Router (v8.4.0), secondés par DayJS (v1.11.23) pour les dates. Le bundler Vite (v8.3.4) et son moteur Rolldown assurent une minification rigoureuse et une concaténation optimale des modules.

| | EcoIndex | Score | GES (gCO₂e) | Taille du DOM | Requêtes | Taille de la page (Ko) |
| --- | --: | --: | --: | --: | --: | --: |
| Mode « développement » | 72/100 | B | 1,56 | 172 | 25 | 5 600 |
| Mode « pré-production » | 89/100 | A | 1,83 | 171 | 4 | 108 |

**Tab.4 :** Évaluation de l'impact du prototype de la page d'accueil (v1.0.0).

### Page de consultation d'un tutoriel

Les pages des tutoriels ont pour forme `http://localhost:5173/tutorials/{id}`. L'échantillon comportait déjà des identifiants : chaque tutoriel est donc directement accessible (par exemple `/tutorials/3`). La page permet d'accéder au détail d'un tutoriel : fiche pratique, métriques écologiques, informations sur l'auteur.

![Prototype de la page d'un tutoriel](Images/page_tutoriel_3.png)

**Fig.3 :** Prototype de la page de consultation d'un tutoriel.

| | EcoIndex | Score | GES (gCO₂e) | Taille du DOM | Requêtes | Taille de la page (Ko) |
| --- | --: | --: | --: | --: | --: | --: |
| Rechercher la vidéo souhaitée | 86 | B | 1,29 | 182 | 26 | 5 590 |
| Trouver le tutoriel | 93 | A | 1,13 | 30 | 28 | 5 590 |
| Ouvrir la vidéo et la visionner | 93 | A | 1,13 | 30 | 28 | 5 590 |

**Tab.5 :** Évaluation de l'impact du prototype de la page de consultation (v1.0.0).

### Étape de prototypage : données chargées de manière dynamique (v1.0.1)

Pour cette seconde version (`v1.0.1`), l'objectif est de passer d'un modèle statique intégré à la compilation à un chargement asynchrone, représentatif d'une architecture client-serveur :

- **découplage des données et du bundle** : `sample_data.json` est déplacé dans `public/` pour être servi comme ressource HTTP ;
- **récupération asynchrone** : les composants interrogent la ressource via `fetch('/sample_data.json')`, de façon non bloquante ;
- **cycle de vie et réactivité** : `useEffect` déclenche la requête au montage, `useState` stocke le résultat et provoque le rendu dès la résolution de la promesse.

| Version | Mode | EcoIndex | Score | GES (gCO₂e) | Eau (cl) | Taille du DOM | Requêtes | Taille totale (Ko) | Bundle JS (Ko) |
| --- | --- | --: | --: | --: | --: | --: | --: | --: | --: |
| **v1.0.0** (statique) | Pré-production | 89/100 | A | 1,83 | - | 171 | 4 | 108 | 292,8 |
| **v1.0.1** (dynamique) | Pré-production | 92/100 | A | 1,16 | 1,75 | 179 | 5 | 136 | 272,4 |

**Tab.6 :** Comparaison d'impact entre la version statique (v1.0.0) et la version dynamique (v1.0.1).

L'EcoIndex progresse à 92/100 (classe A), les émissions baissent à 1,16 gCO₂e et le bundle JavaScript principal passe de 292,8 Ko à 272,4 Ko, grâce à l'exclusion des données JSON du *bundling*. En contrepartie, le chargement dynamique introduit une requête HTTP supplémentaire, ce qui porte le volume total à environ 136 Ko.

## Mesures de la consommation énergétique lors du passage à l'échelle

Maintenant que notre prototype est réaliste en termes de requêtes, nous pouvons simuler le « passage à l'échelle ».

Dans le cas qui nous occupe, l'augmentation des données ne viendra ni du nombre de créateurs ni de celui des usagers. Par contre, il est d'usage de laisser accessible l'ensemble des tutoriels publiés, y compris les plus anciens, qui permettent encore de résoudre des problèmes actuels (recette, réparation, entretien). Cette exigence fonctionnelle, coûteuse du point de vue environnemental, contribue grandement à l'utilité sociale et éducative de la plateforme. Nous l'adoptons donc.

L'augmentation du volume est linéaire : à raison de 25 nouveaux tutoriels par jour, le catalogue atteint 2 600 tutoriels au bout de trois mois et demi, et environ 9 000 au bout d'un an.

### Données dont le volume augmente avec l'usage

| Donnée | Nature de la croissance | Ordre de grandeur | Effet sur l'impact |
| --- | --- | --- | --- |
| Catalogue (`tutorials`) | contenu qui ne disparaît jamais, alimenté par les créateurs | 25 publications par jour, 2 600 tutoriels en 3,5 mois | **déterminant** : une carte par tutoriel sur l'accueil, et le fichier entier est retéléchargé par chaque page |
| Compteurs d'audience (`views_count`, `ratings`, `creator.subscribers`) | proportionnels au trafic | quelques octets par tutoriel | négligeable en poids, mais croît indéfiniment |
| Fiche pratique (`written_guide`) | fixée une fois par le créateur | 3 à 6 étapes | négligeable |
| Journaux de consultation, historique (non implémentés) | linéaires au trafic | - | hors prototype, mais à anticiper |

**Tab.7 :** Familles de données dont le volume augmente avec l'usage.

La taille d'un tutoriel dans `sample_data.json` est d'environ 1,1 Ko : le fichier passe de 25 Ko (20 à 30 tutoriels) à 2,9 Mo pour 2 600 tutoriels, et à plus de 10 Mo au bout d'un an. C'est cet ordre de grandeur, proche de 100, que nous simulons en faisant passer la répétition de `sample_data.hbs` de `min=20 max=30` à `2600`.

### Évolution de l'EcoIndex lors du passage à l'échelle

Les mesures nécessaires à la production de l'EcoIndex sont produites automatiquement lors de l'intégration continue. Avant et après la simulation du passage à l'échelle, elles traduisent l'augmentation du poids des téléchargements et du nombre d'éléments de la page d'accueil (cf. Tab.8).

| Étape | EcoIndex | Score | GES (gCO₂e) | Eau (cl) | Taille du DOM | Requêtes | Taille de la page (Ko) |
| --- | --: | --: | --: | --: | --: | --: | --: |
| Chargement de la page | <del>81</del><br/>32 | <del>A</del><br/>E | <del>1,38</del><br/>2,36 | <del>2,07</del><br/>3,54 | <del>198</del><br/>16 481 | 6 | <del>397</del><br/>3 300 |
| Ouvrir le tutoriel | <del>91</del><br/>79 | A | <del>1,18</del><br/>1,42 | <del>1,77</del><br/>2,13 | 30 | 2 | <del>34</del><br/>2 937 |
| Revenir à l'accueil | <del>83</del><br/>33 | <del>A</del><br/>E | <del>1,34</del><br/>2,34 | <del>2,01</del><br/>3,51 | <del>198</del><br/>16 481 | 2 | <del>34</del><br/>2 937 |

**Tab.8 :** Effet du passage à l'échelle (2 600 tutoriels) sur l'impact du scénario « Apprendre à faire des pâtes » dans le prototype v1.0.1. Valeurs barrées : avant ; valeurs en clair : après.

Le scénario (chargement de l'accueil, ouverture du premier tutoriel, lecture de la fiche, retour à l'accueil) est décrit dans [`scenarios/learn_to_make_pasta.yml`](scenarios/learn_to_make_pasta.yml) et rejoué par [GreenIT Analysis CLI](https://github.com/cnumr/GreenIT-Analysis-cli). Chaque état a été mesuré deux fois de suite, avec des chiffres identiques, à condition que l'attente du scénario porte sur la dernière ligne de cartes (`main.container > div.grid:last-of-type` ; `:last-child` ne convient plus depuis l'ajout du pied de page en v2.0.1) : sans cela, la mesure peut être prise avant que React ait rendu les cartes.

| Scénario complet (3 étapes) | Avant | Après | Écart |
| --- | --: | --: | --: |
| Données transférées par visite | 464 Ko | 9 174 Ko | **× 19,8** |
| GES par visite | 3,90 gCO₂e | 6,12 gCO₂e | × 1,57 |
| Eau par visite | 5,85 cl | 9,18 cl | × 1,57 |

**Tab.9 :** Bilan du scénario avant et après passage à l'échelle.

On pourrait s'étonner que la baisse de l'EcoIndex soit plus forte pour la page d'accueil que pour la page d'un tutoriel, alors que le poids des téléchargements y augmente bien moins (× 8,3 contre × 87). Cela s'explique par le fait que l'EcoIndex évalue un impact global, incluant une part de la fabrication et de la fin de vie des terminaux, part qui augmente avec le nombre d'éléments de la page : le nombre de cartes multiplie le DOM par 83 (198 → 16 481 nœuds), ce qui fait passer la page de A à E, alors que son poids n'est multiplié que par 8,3.

La page d'un tutoriel illustre un second effet, indépendant du nombre d'éléments affichés : la fiche n'a pas changé (30 nœuds de DOM avant comme après), et pourtant l'EcoIndex passe de 91 à 79 et le poids transféré de 34 Ko à 2 937 Ko. La cause est architecturale : `Tutorial.jsx` télécharge `sample_data.json` et filtre ensuite le résultat en mémoire. Afficher une fiche de trois étapes coûte le téléchargement du catalogue entier, soit 2,9 Mo pour lire 1,1 Ko.

Ces résultats mettent en évidence quatre points pour la suite :

- **le nombre de requêtes ne varie pas** (6 puis 2) alors que le volume est multiplié par 87 : un budget de requêtes ne suffit pas à prémunir une application de ce type d'effet ;
- **les données croissent, les actifs non** : les 362 Ko d'actifs du build (JS 272 Ko, CSS 85 Ko, SVG 4 Ko, HTML 0,4 Ko) deviennent négligeables devant les 2,9 Mo de données de la page d'un tutoriel, alors qu'ils dominaient la version précédente ;
- **deux gains immédiats restent inexploités** : aucune ressource n'est compressée (contre 87,65 Ko gzippés pour le seul bundle JavaScript) et aucune ne porte d'en-tête `Cache-Control` ou `Expires` (0 % de ressources cacheables) ;
- **la piste la plus rentable** consiste à ne plus télécharger le catalogue entier pour afficher un tutoriel, c'est-à-dire à servir un seul tutoriel à la fois depuis une base de données.

### Mesure de la consommation énergétique liée à la consultation

Le logiciel GreenFrame estime, pour chaque composant de l'architecture, la consommation énergétique :

- du CPU (à partir du temps de calcul),
- de la mémoire vive (à partir de la taille des données mémorisées),
- du disque (à partir des données lues et écrites),
- du réseau (à partir des données reçues et envoyées),
- pour le navigateur uniquement, de l'écran (à partir du temps d'exécution du scénario).

Un scénario minimal par type de page est décrit dans [`scenarios/consult_catalog.js`](scenarios/consult_catalog.js) et [`scenarios/consult_tutorial.js`](scenarios/consult_tutorial.js). L'URI de l'application, les scénarios et les conteneurs à surveiller sont rassemblés dans [`.greenframe.yml`](.greenframe.yml) :

```yaml
baseURL: http://localhost
projectName: TutoBox
scenarios:
  - name: Consulter le catalogue
    path: ./scenarios/consult_catalog.js
  - name: Consulter un tutoriel
    path: ./scenarios/consult_tutorial.js
containers:
  - tutobox-static_hosting-1
  - tutobox-backend-1
```

GreenFrame étant installé dans le dossier parent du projet, l'analyse se lance localement, l'application démarrée (`docker compose up --detach`), avec `../greenframe-cli-post-app/bin/run analyze`. Sur l'intégration continue, le job `measure_energy_consumption` fait de même à chaque push, à partir des artéfacts produits par les jobs `build` et `build_samples`.

*Note : GreenFrame rejoue les scénarios dans le navigateur de son image d'analyse (Chromium 110). `Object.groupBy`, utilisé jusqu'ici pour regrouper les tutoriels par rangée, n'y est pas disponible : nous avons donc réécrit ce regroupement avec une fonction équivalente, sans quoi la page du catalogue ne s'affichait pas du tout et la mesure ne portait que sur une page vide.*

| (a) Consulter le catalogue | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
| --- | --: | --: | --: | --: | --: | --: |
| Navigateur | <mark>0,37</mark> | 0,00069 | 0,0 | 0,018 | <mark>0,35</mark> | 0,73 |
| Serveur Web | 0,000014 | 0,000016 | 0,0 | 0,018 | 0,0 | 0,018 |

| (b) Consulter un tutoriel | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
| --- | --: | --: | --: | --: | --: | --: |
| Navigateur | 0,0018 | 0,000056 | 0,0 | <mark>0,018</mark> | <mark>0,068</mark> | 0,088 |
| Serveur Web | 0,000012 | 0,0000033 | 0,0 | 0,018 | 0,0 | 0,018 |

**Tab.10 :** Estimation de la consommation énergétique de la consultation du catalogue (a) et d'un tutoriel (b) dans le prototype v1.0.1.

Les mesures (cf. Tab.10) précisent ce que laissait deviner le passage à l'échelle. Pour un tutoriel, l'écran pèse les trois quarts du total (0,068 Wh sur 0,088 Wh), contre 0,018 Wh pour le réseau et 0,0018 Wh pour le CPU du navigateur. Les 0,018 Wh de réseau viennent uniquement du fait que la page télécharge le catalogue entier pour n'afficher qu'une seule fiche ; le serveur, lui, ne consomme presque rien.

Pour le catalogue, le constat s'inverse : le CPU du navigateur (0,37 Wh) et l'écran (0,35 Wh) pèsent, alors que le réseau reste à 0,018 Wh. Comme le scénario fait défiler la page jusqu'en bas de ses 2 600 cartes, il dure une centaine de secondes, pendant lesquelles le navigateur recalcule sans cesse la mise en page d'un document de 16 481 éléments. L'affichage massif de données n'est donc pas gratuit, d'autant que GreenFrame mesure, contrairement à l'EcoIndex, le temps pendant lequel l'écran reste allumé.

Selon la page, l'impact se répartit donc entre le CPU du terminal, l'écran du client et le réseau. Côté serveur, seule la bande passante compte, et elle est proportionnelle au volume téléchargé. Les deux leviers identifiés restent valables : ne plus transmettre le catalogue entier pour afficher un tutoriel, et ne plus afficher l'intégralité du catalogue sur une seule page.

### Effet de l'introduction d'une base de données (v2.0.0)

Afin de réduire l'impact du réseau, nous stockons désormais les données (`v2.0.0`) dans une base *CouchDB*, lancée par `docker compose`. Les identifiants sont fournis par les variables `COUCHDB_USER` et `COUCHDB_PASSWORD` (fichier `.env` non versionné) ; le conteneur `accessible_backend` active le partage de ressources entre origines et crée la base `tutobox`, puis l'échantillon généré y est envoyé en une fois (`_bulk_docs`). Cette évolution permet, lors de l'affichage d'un tutoriel, de charger **un seul document** (`/tutobox/{id}`) plutôt que 2 600.

| | cpu (s) | screen (s) | mem (B) | disk (B) | network (B) |
| --- | --: | --: | --: | --: | --: |
| Navigateur | <del>0,141</del><br/>0,131 | 17,4 | <del>1,48e+8</del><br/>1,24e+8 | 0,00 | <del>3,54e+6</del><br/>3,98e+5 |
| Serveur Web | <del>0,000701</del><br/>0,000367 | 0,00 | <del>6,29e+6</del><br/>6,11e+6 | 0,00 | <del>3,54e+6</del><br/>3,96e+5 |
| Base de données | <del>0</del><br/>0,0726 | 0,00 | <del>0</del><br/>1,24e+8 | 0,00 | <del>0</del><br/>2,43e+3 |

**Tab.11 :** Effet sur l'utilisation des ressources de l'introduction d'une base de données, lors de la consultation d'un tutoriel.

Cette amélioration (cf. Tab.11) porte surtout sur le volume échangé :

- réduction de 89 % des données chargées par le client (3,54 Mo → 398 Ko) ;
- réduction de 7 % de la charge CPU du client (0,141 s → 0,131 s) ;
- réduction de 16 % de la mémoire vive du client (148 Mo → 124 Mo) ;
- côté base, une utilisation concentrée sur le CPU (0,073 s, un peu plus de la moitié de celui du navigateur) et une mémoire vive importante (124 Mo, 20 fois celle du serveur Web), pour un trafic de 2,4 Ko.

| (a) Consulter le catalogue | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
| --- | --: | --: | --: | --: | --: | --: |
| Navigateur | <del>0,37</del><br/>0,38 | <del>0,00069</del><br/>0,00051 | 0,0 | 0,018 | 0,35 | <del>0,73</del><br/>0,75 |
| Serveur Web | <del>0,000014</del><br/>0,0000098 | 0,000016 | 0,0 | <del><mark>0,018</mark></del><br/>0,0020 | 0,0 | <del>0,018</del><br/>0,0021 |
| Base de données | <del>0</del><br/>0,0088 | <del>0</del><br/>0,00033 | 0,0 | <del>0</del><br/><mark>0,016</mark> | 0,0 | <del>0</del><br/>0,025 |

| (b) Consulter un tutoriel | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
| --- | --: | --: | --: | --: | --: | --: |
| Navigateur | <del>0,0018</del><br/>0,0016 | <del>0,000056</del><br/>0,000047 | 0,0 | <del><mark>0,018</mark></del><br/>0,0020 | <mark>0,068</mark> | <del>0,088</del><br/>0,071 |
| Serveur Web | <del>0,000012</del><br/>0,0000064 | <del>0,0000033</del><br/>0,0000032 | 0,0 | <del>0,018</del><br/>0,0020 | 0,0 | <del>0,018</del><br/>0,0020 |
| Base de données | <del>0</del><br/>0,0013 | <del>0</del><br/>0,000065 | 0,0 | <del>0</del><br/>0,000012 | 0,0 | <del>0</del><br/>0,0013 |

**Tab.12 :** Effet sur la consommation énergétique de l'introduction d'une base de données, lors de la consultation du catalogue (a) et d'un tutoriel (b).

Pour un tutoriel, la baisse des ressources se retrouve dans la consommation estimée (cf. Tab.12b) : 0,074 Wh au lieu de 0,106 Wh pour l'ensemble des composants, soit une réduction de 30 % dont l'essentiel vient du réseau (0,018 → 0,0020 Wh). La consommation devient quasiment minimale, à peine supérieure à celle de l'écran ; en émissions estimées, on passe de 46,8 à 33,0 mg éq. CO₂ par consultation.

Concernant le catalogue (cf. Tab.12a), l'ajout de la base a eu pour seul effet notable de remplacer la consommation réseau du serveur Web par celle du CPU et du réseau de la base : le navigateur télécharge toujours l'intégralité du catalogue (`_all_docs`), et le total passe même de 0,748 à 0,777 Wh (+4 %), pour 332,5 → 345,3 mg éq. CO₂. Le surcoût du conteneur de base (0,025 Wh) reste négligeable devant les 0,75 Wh du terminal.

Pour réduire cette consommation, nous devons maintenant réduire la quantité de données chargées par la page du catalogue : c'est l'objet de l'étape suivante.

## Limitation du nombre d'éléments affichés (v2.0.1)

### Stratégie retenue

Dans sa version sur papier, un catalogue de tutoriels ne présente qu'un numéro à la fois. Cette stratégie ne peut pas être transposée directement au numérique, où les tutoriels sont publiés au fur et à mesure. Deux stratégies équivalentes permettent de retrouver un choix de même taille :

- donner accès aux tutoriels du « numéro » en cours (écrits la veille ou dans la nuit) et à ceux déjà prêts pour le lendemain ;
- donner accès aux `n` derniers tutoriels publiés, où `n` est le nombre habituel de tutoriels d'un numéro, par exemple 24.

Dans un cas comme dans l'autre, ce filtre exige d'indexer les tutoriels sur leur date et heure de publication. Nous choisissons la seconde stratégie, qui évite une disparité d'expérience selon le moment de la journée.

Par ailleurs, comme nous l'avons défini au départ, il est souhaitable de conserver l'accès aux anciens tutoriels. L'application charge donc les titres supplémentaires à la demande de l'usager, de manière progressive et explicite.

### Critères d'équivalence avec le chargement précédent

La page ne récupère plus que 24 documents au lieu de 2 600. Pour affirmer que l'application reste équivalente du point de vue de l'usager, nous nous sommes fixé six critères vérifiables :

1. **exhaustivité** : l'union des pages successives contient autant de documents que la base (`_all_docs`) ;
2. **unicité** : aucun identifiant n'apparaît sur deux pages ;
3. **complétude** : aucun document de `_all_docs` ne manque, et aucun document inattendu n'apparaît ;
4. **ordre** : la date de publication ne remonte jamais d'une page à l'autre, sans inversion aux frontières (les ex æquo d'une même minute sont possibles) ;
5. **format** : la date respecte le motif `YYYY-MM-DD HH:mm`, avec deux chiffres pour l'heure et la minute ;
6. **sobriété** : la première page reste de l'ordre de 24 documents et de quelques kilo-octets.

Ces critères sont vérifiés automatiquement par [`backend/check_pagination.mjs`](backend/check_pagination.mjs), exécuté à chaque intégration continue dans le job `serve` :

```console
$ node backend/check_pagination.mjs
OK   exhaustivité 2600 / 2600 documents
OK   unicité      0 doublon(s)
OK   complétude   0 manquant(s), 0 inattendu(s)
OK   ordre        0 inversion(s)
OK   format       0 date(s) hors format 24 h
OK   sobriété     8 documents sur la dernière page, première page de 1199 octets

109 pages de 24 maximum, 130217 octets au total, 1195 octets par page en moyenne.
La pagination restitue exactement le catalogue chargé auparavant.
```

Le parcours complet nécessite donc 109 pages, mais l'usager n'en charge qu'une seule au départ : 3,6 Ko au lieu de 2,9 Mo, soit un rapport de 1 à 800 pour le premier écran. Le catalogue reste intégralement accessible, sans défilement infini : c'est l'usager qui demande explicitement la suite.

### Index et requête Mango

Une requête `_find` avec un tri sur `issued` échoue tant qu'aucun index ne couvre ce tri :

```console
$ curl -s -X POST http://localhost:5984/tutobox/_find \
    -H "Content-Type: application/json" \
    -d '{"selector":{"issued":{"$gt":null}},"sort":[{"issued":"desc"}],"limit":24}'
{"error":"no_usable_index","reason":"No index exists for this sort, try indexing by the sort fields."}
```

Nous créons donc un index Mango nommé `by_date` sur le champ `issued` en ordre décroissant, décrit dans [`backend/by_date.json`](backend/by_date.json) :

```json
{
  "index": { "fields": [ { "issued": "desc" } ] },
  "name": "by_date",
  "type": "json"
}
```

L'index peut être créé à la main dans l'interface d'administration de CouchDB (*Fauxton*, `http://localhost:5984/_utils/`) :

1. se connecter avec le compte administrateur (les valeurs de `COUCHDB_USER` et `COUCHDB_PASSWORD`) ;
2. ouvrir la base `tutobox` dans le panneau de gauche, puis « Run A Query with Mango » (ou le `+` à côté de *All Documents*, puis *Mango Indexes*) ;
3. cliquer sur « manage indexes » : un éditeur JSON apparaît à gauche, et les index existants sont listés à droite ;
4. remplacer le contenu de l'éditeur par le JSON de `by_date` ci-dessus, puis cliquer sur « Create Index » ;
5. pour modifier un index, cliquer sur son nom dans « Your additional Indexes », changer le JSON, puis cliquer de nouveau sur « Create Index » (CouchDB crée une nouvelle révision du document de conception) ;
6. tester la requête avec « edit query » et « Run Query » : la réponse affiche le `bookmark` de la page suivante.

Mais cette manipulation manuelle n'est pas reproductible : comme pour la création de la base, nous automatisons la création de l'index dans [`docker-compose.yml`](docker-compose.yml). Le service `index` envoie `backend/by_date.json` à `_index` après la création de la base :

```yaml
  index:
    image: curlimages/curl
    entrypoint: ["/bin/sh","-c"]
    volumes:
      - ./backend/by_date.json:/by_date.json
    command:
      - |
        curl --fail --silent --show-error \
          --retry 5 --retry-connrefused --retry-delay 2 \
          -X POST http://backend:5984/tutobox/_index \
          -H "Content-Type: application/json" -d @/by_date.json \
          -u '${COUCHDB_USER}:${COUCHDB_PASSWORD}'
    depends_on:
      accessible_backend:
        condition: service_completed_successfully
```

La requête effectivement envoyée par le frontend est la suivante :

```json
{
  "selector": { "issued": { "$gt": null } },
  "sort": [ { "issued": "desc" } ],
  "fields": [ "_id", "heading", "section", "issued" ],
  "bookmark": null,
  "limit": 24
}
```

Trois choix méritent d'être explicités :

- le **tri** sur `issued` décroissant affiche les tutoriels les plus récents en premier et s'appuie sur l'index `by_date` ;
- la **projection** `fields` ne transporte que les quatre attributs affichés dans les cartes, au lieu du document complet (fiche pratique, métriques, auteur) ;
- la **limite** `24` borne la première page à un « numéro » de catalogue.

La commande `POST /tutobox/_explain`, avec la même requête, renvoie `"index": {"ddoc": "_design/0f4f…", "name": "by_date"}` : l'index est bien celui qui est retenu, et non l'index implicite `_all_docs`. La réponse `_find` ne contient plus l'avertissement `no_usable_index`.

### La notion de *bookmark*

La documentation des requêtes Mango définit le *bookmark* comme « a string that enables you to specify which page of results you require. Used for paging through result sets. Every query returns an opaque string under the `bookmark` key that can then be passed back in a query to get the next page of results. If any part of the selector query changes between requests, the results are undefined » ([documentation CouchDB](https://docs.couchdb.org/en/stable/api/database/find.html)).

Autrement dit, le *bookmark* est un curseur opaque, propre à une requête donnée : il n'a pas à être interprété, il doit être renvoyé tel quel, et il perd sa validité si le sélecteur, le tri ou l'index changent. La première page s'obtient avec `bookmark: null` ; chaque réponse fournit le *bookmark* de la page suivante ; la pagination s'arrête lorsque la page contient moins de `limit` documents. Contrairement à `skip`, le *bookmark* ne parcourt pas les documents déjà lus : le coût de la page suivante reste constant, ce qui est précisément l'objectif de sobriété.

### Implémentation dans le frontend

`Tutorials.jsx` a été réécrit autour de cette requête :

- un premier `useEffect` charge la première page au montage, avec `bookmark: null` ;
- la réponse est stockée dans `tutorials`, et le *bookmark* de la page suivante dans `bookmark` ;
- le bouton « Charger plus de tutoriels » place ce *bookmark* dans l'état `requestedBookmark`, ce qui déclenche l'effet et concatène la page suivante ;
- les documents sont dédupliqués par `_id`, au cas où la base changerait entre deux pages ;
- le bouton disparaît lorsque la dernière page contient moins de 24 documents, et le nombre de tutoriels affichés est indiqué à l'usager.

![Chargement progressif à la demande des tutoriels](Images/chargement_progressif.png)

**Fig.4 :** Chargement progressif, à la demande, des tutoriels du catalogue (copie d'écran après trois pages, soit 72 tutoriels).

Vérifié dans le navigateur : la page affiche 24 cartes au chargement, puis 48 et 72 après deux clics, avec une requête `_find` par clic. Le retour à l'accueil depuis un tutoriel réinitialise la pagination à la première page.

### Mesures de la version 2.0.1

| Étape | EcoIndex | Score | GES (gCO₂e) | Eau (cl) | Taille du DOM | Requêtes | Taille de la page (Ko) |
| --- | --: | --: | --: | --: | --: | --: | --: |
| Chargement de la page | 82 | A | 1,36 | 2,04 | 169 | 7 | 369 |
| Ouvrir le tutoriel | 91 | A | 1,18 | 1,77 | 29 | 2 | 2 |
| Revenir à l'accueil | 85 | A | 1,30 | 1,95 | 169 | 3 | 5 |

**Tab.13 :** Évaluation de l'impact du scénario « Apprendre à faire des pâtes » dans le prototype v2.0.1, mesuré par GreenIT Analysis CLI sur les 24 tutoriels de la première page.

La comparaison avec le passage à l'échelle (cf. Tab.8) est nette : la page d'accueil repasse de la classe E (32/100, 16 481 nœuds, 3 300 Ko, 2,36 gCO₂e) à la classe A (82/100, 169 nœuds, 369 Ko, 1,36 gCO₂e). Le nombre de requêtes passe de 6 à 7 et reste du même ordre : le téléchargement du catalogue est remplacé par la requête `_find`, plus légère d'un facteur 800. La page d'un tutoriel, qui téléchargeait encore le catalogue entier en v1.0.1 (2 937 Ko), ne pèse plus que 2 Ko : un document et sa requête de contrôle.

Le poids restant de la page d'accueil (369 Ko) est presque entièrement constitué des actifs du build (environ 273,9 Ko de JavaScript, 85,2 Ko de CSS, 4,1 Ko de SVG et 0,4 Ko de HTML), et non des données : la réponse `_find` pèse 3,6 Ko, soit 1 % de la page. Le levier « données » est donc épuisé ; le prochain levier est la compression et le cache des actifs, que GreenIT signale toujours en classe C (aucune ressource compressée, aucune ressource cacheable).

| (a) Consulter le catalogue | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
| --- | --: | --: | --: | --: | --: | --: |
| Navigateur | <mark>0,0051</mark> | 0,00023 | 0,0 | <mark>0,0021</mark> | <mark>0,069</mark> | 0,076 |
| Serveur Web | 0,0000083 | 0,000010 | 0,0 | 0,0020 | 0,0 | 0,0021 |
| Base de données | 0,0018 | 0,000079 | 0,0 | <mark>0,000032</mark> | 0,0 | 0,0019 |

| (b) Consulter un tutoriel | cpu (Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
| --- | --: | --: | --: | --: | --: | --: |
| Navigateur | 0,0019 | 0,00017 | 0,0 | 0,0020 | 0,069 | 0,073 |
| Serveur Web | 0,0000081 | 0,000010 | 0,0 | 0,0020 | 0,0 | 0,0021 |
| Base de données | 0,0017 | 0,000075 | 0,0 | 0,000012 | 0,0 | 0,0017 |

**Tab.14 :** Estimation de la consommation énergétique de la consultation du catalogue paginé (a) et d'un tutoriel (b) dans le prototype v2.0.1.

Pour le catalogue, la consommation totale passe de 0,777 Wh (v2.0.0) à 0,080 Wh, soit une réduction de 90 %, et les émissions estimées de 345,3 à 35,4 mg éq. CO₂. Le détail est instructif :

- le CPU du navigateur passe de 0,38 à 0,0051 Wh (÷ 75), parce que le document ne contient plus 16 481 nœuds à mettre en page ;
- le réseau du navigateur passe de 0,018 à 0,0021 Wh (÷ 8,6) et celui de la base de 0,016 à 0,000032 Wh (÷ 500), grâce à la projection des champs et à la limite de 24 documents ;
- l'écran passe de 0,35 à 0,069 Wh (÷ 5), parce que le scénario ne fait plus défiler 2 600 cartes pendant une centaine de secondes ;
- l'écran représente désormais 86 % du total (0,069 Wh sur 0,080 Wh), ce qui confirme que le coût de la consultation est devenu un coût de lecture, et non un coût de traitement ou de transport.

Pour un tutoriel, les valeurs sont inchangées à 3 % près (0,0766 Wh contre 0,0743 Wh), ce qui est l'ordre de grandeur du bruit de mesure : la page chargeait déjà un seul document en v2.0.0, et la pagination du catalogue ne la concerne pas.

Enfin, si l'usager chargeait les 109 pages, le scénario complet coûterait environ 109 × 0,080 = 8,7 Wh, soit davantage qu'un chargement unique du catalogue. Mais ce scénario suppose 108 clics délibérés, alors que le chargement automatique était auparavant imposé à chaque visite. Le chargement progressif déplace donc le coût vers l'usager qui demande explicitement la suite, au lieu de le faire payer à tous.


### Interprétation

Les mesures confirment l'hypothèse de départ : la sobriété d'une page de catalogue ne dépend pas du volume stocké, mais du volume effectivement transmis et affiché. En ne récupérant que 24 documents et quatre champs, la page d'accueil retrouve la classe A, avec un DOM de 169 nœuds et 369 Ko, dont 3,6 Ko de données. La consommation énergétique du catalogue redevient du même ordre que celle d'un tutoriel : environ 0,08 Wh, dont 86 % pour l'écran.

Deux réserves doivent être formulées. D'abord, le gain porte sur la première page : un usager qui parcourrait les 109 pages consommerait davantage qu'avec un chargement unique, même si ce parcours suppose un clic toutes les 24 cartes et n'a rien d'automatique. Ensuite, le poids des actifs (369 Ko) domine désormais celui des données (3,6 Ko) : la prochaine étape n'est plus la base de données, mais la compression et le cache des fichiers JavaScript et CSS.

La version `v2.0.1` est publiée sous forme de tag Git (`v2.0.1`). L'application se démontre avec `docker compose up --detach` : la page d'accueil affiche 24 tutoriels, le bouton « Charger plus de tutoriels » en ajoute 24 à chaque clic, et le compteur permet de vérifier que le catalogue complet reste accessible. La vérification automatisée `node backend/check_pagination.mjs` établit l'équivalence avec les 2 600 documents chargés auparavant.

## Validation de la contribution

La contribution « chargement progressif » est validée pour trois raisons :

- elle divise par plus de 800 le volume de la première page (3,6 Ko de données au lieu de 2,9 Mo), sans supprimer l'accès aux anciens tutoriels ;
- elle ne crée pas de mécanisme de captation : aucun chargement automatique, aucun défilement infini, un bouton explicite et un compteur visible ;
- elle rend le coût indépendant de la taille du catalogue : la première page reste bornée à 24 documents, quel que soit le nombre de documents stockés.

Le parcours complet du catalogue demanderait 108 clics, ce qui rend ce scénario peu probable, d'autant que les tutoriels les plus récents sont affichés en premier. Si l'usager souhaite réellement tout parcourir, le coût total serait supérieur à celui d'un chargement unique, mais ce comportement n'est pas celui d'une consultation ordinaire.

Le filtrage par rubrique, évoqué dans les scénarios, a été implémenté dans la `v3.0.0` avec ce même mécanisme : index `by_section_and_date` sur `section` puis `issued`, sélecteur `{ section, issued: { $gt: null } }` (cf. section suivante). Le filtrage par créateur reste à faire.

## Application de la maquette et recherche par rubrique (v3.0.0)

### Trois écrans conformes à la maquette

La version `v3.0.0` applique la maquette de la Fig.1 : chacun des trois écrans reprend la disposition du fichier SVG correspondant.

| Écran | Chemin | Composants de la maquette conservés |
| --- | --- | --- |
| Point d'entrée | `/` | En-tête (logo, indicateur d'impact, compte), recherche centrale (titre, champ, bouton, pastilles de rubrique), engagements de sobriété, pied de page |
| Recherche et filtrage | `/search?q={query}&topic={rubrique}` | En-tête, module de recherche et filtres, bandeau de résultats, grille d'aperçus, passage à la suite, pied de page |
| Consultation | `/tutorials/{id}` | En-tête, lecteur vidéo et contrôles, métadonnées et impact, fiche pratique synthétique, espace communautaire, pied de page |

![Point d'entrée de la version 3.0.0](Images/page_accueil_v3.png)

**Fig.5 :** Point d'entrée (`/`) : titre, champ de recherche, pastilles de rubrique, engagements de sobriété, pied de page.

![Recherche et filtrage de la version 3.0.0](Images/page_recherche_v3.png)

**Fig.6 :** Recherche et filtrage (`/search?q=accumsan`) : module de recherche, filtres de rubrique, bandeau de résultats et grille d'aperçus.

![Consultation d'un tutoriel dans la version 3.0.0](Images/page_tutoriel_v3.png)

**Fig.7 :** Consultation d'un tutoriel (`/tutorials/1`) : lecteur et contrôles, métadonnées et impact, fiche pratique, espace communautaire.

Trois écarts à la maquette sont assumés, chacun pour une raison de sobriété :

- **la vignette des aperçus** est dessinée en CSS (une teinte et le nom de la rubrique) au lieu d'être une image : une image par carte ajouterait 24 requêtes et plusieurs centaines de kilo-octets par page de résultats, ce qui est exactement le choix que le README reproche aux plateformes concurrentes ;
- **la pagination numérotée** (« Précédent 1 2 3 ... Suivant ») est remplacée par le bouton « Charger la suite » validé en `v2.0.1` : afficher un nombre total de pages demanderait une requête de comptage sur le résultat filtré, que `_find` ne fournit pas, et le compteur de documents affichés donne l'information utile ;
- **le compte et l'authentification** ne sont pas implémentés : la zone droite de l'en-tête rappelle l'offre d'essai (« Essai gratuit : 7 jours ») plutôt que d'afficher un lien mort.

Le point d'entrée ne porte plus le catalogue. La maquette n'y place aucune carte, et le formulaire de recherche mène naturellement à la page de résultats, où une requête vide affiche tout le catalogue. L'accueil passe ainsi de 169 à 48 nœuds (Fig.5), et le parcours de consultation gagne une page intermédiaire, très légère (Tab.16).

### Recherche et filtrage

#### Requêtes

Les deux fonctionnalités sont des sélecteurs Mango exécutés par la base ; le client ne filtre jamais en mémoire.

| Fonction | Sélecteur Mango | Index utilisé |
| --- | --- | --- |
| Catalogue | `{ issued: { $gt: null } }` | `by_date` |
| Rubrique | `{ issued: { $gt: null }, section: "Cuisine" }` | `by_section_and_date` (nouveau) |
| Texte | `{ issued: { $gt: null }, heading: { $regex: "(?i)accumsan" } }` | `by_date`, filtrage à la volée |
| Texte et rubrique | les deux conditions réunies | `by_section_and_date`, filtrage à la volée |

L'index `by_section_and_date` porte sur `section` puis `issued`, les deux en ordre décroissant, et il est créé par le service `index` de `docker-compose.yml` comme `by_date`. CouchDB n'accepte pas un tri mêlant deux directions (« Sorts currently only support a single direction for all fields ») : un index `section asc, issued desc` est refusé, alors qu'un index entièrement décroissant fournit à la fois la plage de la rubrique et l'ordre chronologique. Mesuré sur 2 600 documents, pour la même page de 24 documents : **9 ms avec l'index contre 34 ms sans**.

La saisie de l'usager est échappée (`escapeRegExp`) avant d'être insérée dans l'expression régulière : sans cela, une parenthèse ou un point saisi dans le champ ferait échouer la requête. L'option `(?i)` rend la comparaison insensible à la casse, mais pas aux accents : « pate » ne trouve pas « pâte ».

Le `bookmark` reste le mécanisme de pagination. Changer de rubrique ou de requête repart d'une première page : le composant de résultats est remonté grâce à une clé React, ce qui évite tout effet de synchronisation et tout état intermédiaire.

#### Coût côté client

Une première page de 24 aperçus transporte **6,4 Ko de données**, contre 2,9 Mo pour le catalogue entier, soit un rapport de 1 à 444. Les huit champs nécessaires à la carte sont projetés côté base (identifiant, titre, rubrique, date, auteur, durée, résolution, émissions) et la page en demande 24 au maximum, quel que soit le nombre de documents stockés. Aucun décompte total n'est affiché : il faudrait une seconde requête, ou un index de comptage, pour une information dont l'usager n'a pas besoin pour choisir.

Le bandeau de résultats affiche en revanche le volume effectivement reçu pour la page courante (« Données reçues : 6,7 Ko »), mesuré sur la réponse plutôt que déduit.

#### Indicateur d'impact dans l'interface

L'en-tête affiche une pastille « Impact de la page » sur les trois écrans. Elle est calculée dans le navigateur avec le modèle d'EcoIndex (mêmes tables de référence que GreenIT Analysis), à partir du nombre d'éléments du document, du nombre de requêtes et du poids des ressources mesurables par l'API Performance. Elle ne coûte ni requête ni minuteur : elle lit les compteurs une fois après le rendu, et se recalcule quand une page signale que son contenu est arrivé (un événement DOM, pas une scrutation). C'est une estimation : les réponses de CouchDB, servies depuis un autre domaine, n'exposent pas leur taille au navigateur, et la valeur affichée reste donc légèrement inférieure à celle de GreenIT.

### Fonctionnement vérifié

Sept points ont été vérifiés dans le navigateur :

1. la recherche depuis le point d'entrée mène à `/search?q=accumsan` et n'affiche que des titres contenant le texte saisi ;
2. une pastille de rubrique filtre la page (`/search?topic=Cuisine`, toutes les cartes en rubrique Cuisine) et un second clic la retire ;
3. texte et rubrique se combinent (`/search?q=accumsan&topic=Cuisine`, une vingtaine de résultats) ;
4. « Charger la suite » passe de 24 à 48 cartes, sans doublon ;
5. une recherche sans résultat affiche un message explicite ;
6. le bouton de retour du navigateur restitue l'état précédent ;
7. à 375 px de large, la grille passe en une colonne, sans débordement horizontal.

Le script `backend/check_filters.mjs`, exécuté à chaque intégration continue comme `check_pagination.mjs`, vérifie côté base les critères équivalents :

```
$ node backend/check_filters.mjs
OK   rubrique     0 document(s) hors rubrique sur 24
OK   exhaustivité 347 / 347 documents, 0 doublon(s)
OK   requête      24 titres vérifiés, 0 non conforme(s)
OK   combinaison  20 documents, 0 non conforme(s)
OK   littéral     « a|b » renvoie 0 document(s), une parenthèse 0
OK   sobriété     24 documents, 3924 octets pour la première page

15 page(s) pour la rubrique Cuisine, 24 documents par page au maximum.
Le filtrage par rubrique et la recherche textuelle sont conformes.
```

Les effectifs de ce relevé dépendent du tirage de `dummy-json` et changent d'un import à l'autre ; ce sont les critères, pas les nombres, qui sont vérifiés.

### Mesures

Trois états ont été mesurés sur la même machine avec GreenIT Analysis CLI, deux fois chacun, avec des valeurs identiques d'une exécution à l'autre. Le deuxième état applique la nouvelle configuration nginx au prototype précédent : il isole l'effet de la compression de celui de la refonte.

| État | Page | EcoIndex | Classe | DOM | Requêtes | Poids (Ko) |
| --- | --- | --: | :-: | --: | --: | --: |
| v2.0.1 | Accueil (catalogue, 24 cartes) | 82 | A | 169 | 7 | 369,3 |
| v2.0.1 | Tutoriel | 88 | A | 30 | 6 | 366,9 |
| v2.0.1 + compression et cache | Accueil (catalogue, 24 cartes) | 83 | A | 169 | 7 | 126,4 |
| v2.0.1 + compression et cache | Tutoriel | 90 | A | 30 | 6 | 124,0 |
| v3.0.0 | Point d'entrée | 89 | A | 48 | 4 | 130,0 |
| v3.0.0 | Recherche, catalogue complet | 83 | A | 186 | 6 | 136,9 |
| v3.0.0 | Recherche par rubrique | 83 | A | 186 | 6 | 136,8 |
| v3.0.0 | Recherche textuelle | 83 | A | 186 | 6 | 137,4 |
| v3.0.0 | Tutoriel | 87 | A | 68 | 5 | 131,3 |

**Tab.15 :** Impact des pages de la v3.0.0, comparé au prototype v2.0.1 avec et sans compression, pour 2 600 tutoriels. Chaque ligne est mesurée deux fois. Le nombre de nœuds de la page d'un tutoriel dépend de la longueur de sa fiche pratique : 68 pour trois étapes, 70 pour six (Tab.15 : tutoriel 1 du nouvel import).

| Étape du parcours « Apprendre à faire des pâtes » | v2.0.1 : EcoIndex, DOM, Ko | v3.0.0 : EcoIndex, DOM, Ko |
| --- | --- | --- |
| Première page | Accueil : 82, 169, 369 | Point d'entrée : 89, 48, 130 |
| Deuxième page | Ouvrir le tutoriel : 91, 29, 2 | Valider la recherche : 84, 186, 7,4 |
| Troisième page | Revenir à l'accueil : 85, 169, 5 | Ouvrir le tutoriel : 89, 70, 1,5 |
| Quatrième page | - | Revenir au point d'entrée : 92, 48, 0 |
| **Total transféré** | **376 Ko** | **139 Ko** |
| **Somme des estimations par page (gCO₂e)** | **3,84** | **4,92** |

**Tab.16 :** Parcours complet avant et après, avec la configuration nginx de la v3.0.0 dans les deux cas. Les deux scénarios (`learn_to_make_pasta.yml` et `search_by_topic.yml`) sont rejoués à chaque intégration continue et leurs rapports publiés dans l'artéfact `EcoIndex`.

### Interprétation

**La page du catalogue ne s'alourdit pas.** Elle passe de 82 à 83 points : le module de recherche, six pastilles et quatre lignes par carte coûtent 17 nœuds, compensés par la compression des actifs, qui ramène 369 à 137 Ko. Une première page de résultats est donc aussi sobre que l'ancienne page d'accueil, tout en offrant la recherche et le filtrage.

**Le point d'entrée s'allège nettement** : 48 nœuds au lieu de 169, 4 requêtes au lieu de 7, et 7 points d'EcoIndex gagnés. Le déplacement du catalogue vers `/search` est ce qui produit ce gain : la maquette ne prévoit pas de liste de cartes sur la page d'accueil, et la page qui ne fait qu'orienter ne doit pas transporter le catalogue.

**La page d'un tutoriel perd un point** (88 à 87) pour 38 nœuds de plus (68 contre 30) : c'est le prix de la maquette de consultation, qui ajoute le lecteur et ses contrôles, le tableau de bord d'impact, la fiche en grille et l'espace communautaire. Elle reste en classe A, et le document chargé reste unique (2 Ko).

**Le parcours transporte 63 % de moins** alors qu'il comporte une page de plus (376 à 139 Ko). La somme des estimations par page augmente en revanche (3,84 à 4,92 gCO₂e) : le modèle d'EcoIndex attribue 50 % du score au nombre d'éléments, et le contenu demandé par la maquette en ajoute sur chaque page. Les deux mesures ne se contredisent pas, elles ne portent pas sur la même chose. L'une compte les octets qui traversent le réseau, l'autre note l'empreinte d'une page à partir de son DOM, de ses requêtes et de son poids. C'est la raison pour laquelle la compression, qui divise les octets par trois, ne rapporte qu'un point d'EcoIndex : le poids ne pèse que 17 % du score.

**Le coût marginal reste borné.** Avec une rubrique filtrée, la première page vaut 84 et la deuxième page (48 cartes, 330 nœuds) vaut 79 : doubler le nombre d'aperçus reste dans la classe A, pour 6,8 Ko de données supplémentaires, et à la demande explicite de l'usager. Le coût d'une page ne dépend toujours pas de la taille du catalogue.

![Deuxième page de résultats dans une rubrique](Images/page_recherche_suite_v3.png)

**Fig.8 :** Le chargement de la suite ajoute 24 cartes (48 au total, 79/100) sans changer la nature de la page.

### Consommation énergétique de la nouvelle interface

GreenFrame a été exécuté sur les deux versions, sur la même machine et avec la même configuration nginx, un scénario par type de page.

| | v2.0.1 catalogue | v3.0.0 recherche | v2.0.1 tutoriel | v3.0.0 tutoriel |
| --- | --: | --: | --: | --: |
| Navigateur : CPU (Wh) | 0,0051 | 0,0022 | 0,0016 | 0,0017 |
| Navigateur : mémoire (Wh) | 0,000091 | 0,00014 | 0,000068 | 0,00015 |
| Navigateur : réseau (Wh) | 0,00073 | 0,00077 | 0,00071 | 0,00074 |
| Navigateur : écran (Wh) | 0,070 | 0,069 | 0,067 | 0,069 |
| Serveur Web (Wh) | 0,00073 | 0,00076 | 0,00074 | 0,00076 |
| Base de données (Wh) | 0,0017 | 0,0018 | 0,0016 | 0,0016 |
| **Total (mWh)** | **78,1** | **74,5** | **71,5** | **73,8** |
| **Émissions estimées (mg éq. CO₂)** | **34,5** | **32,9** | **31,6** | **32,6** |

**Tab.17 :** Consommation estimée par GreenFrame pour la page catalogue et pour la page d'un tutoriel, avant et après la refonte.

Sur les deux pages réunies, l'application de la maquette et l'ajout de la recherche ne déplacent pas l'empreinte énergétique : 148,3 mWh contre 149,7 mWh, soit **-0,9 %**, et 65,5 mg contre 66,1 mg d'équivalent CO₂. La décomposition explique cette stabilité : l'écran pèse 93 % du total dans les deux cas, parce que sa consommation suit la durée du scénario, fixée par le script d'analyse. Le seul poste qui augmente est le réseau de la base, de 6,2 à 9,7 Ko par page, parce que la carte d'aperçu demande huit champs au lieu de quatre ; son CPU reste à 0,09 s. La page de recherche, malgré 16 nœuds de plus, consomme même un peu moins que l'ancien catalogue, dont le rendu était plus coûteux en calcul.

### Limites et perspectives

- **La recherche textuelle est une expression régulière sur le titre.** Elle ignore les accents, ne classe pas par pertinence et n'utilise pas d'index dédié : CouchDB ne sait pas indexer une expression régulière, le serveur parcourt donc l'index `by_date` jusqu'à trouver 24 correspondances (0,3 s mesuré sur 2 600 documents, avec un avertissement du planificateur). Une vue CouchDB émettant les mots du titre, ou un moteur de recherche, serait plus économe à mesure que le catalogue grossit, au prix d'un service supplémentaire à administrer ; nous ne l'avons pas retenu pour un prototype.
- **Le filtre par créateur** du second scénario n'est pas implémenté : il réutiliserait le même mécanisme avec un index sur `creator.name`.
- **Le lecteur vidéo ne diffuse aucun média** : l'échantillon ne contient pas de fichier vidéo, et le prototype ne charge rien au montage. La zone, les contrôles (inactifs et signalés comme tels) et le coût estimé de la lecture sont en place ; le branchement d'un flux réel reste à faire, avec la bascule en audio seul et le choix de résolution qu'il suppose.
- **L'espace communautaire est présent mais inactif** : il respecte la maquette, mais aucun service de contribution n'existe, et un formulaire désactivé pèse moins qu'un service inutilisé.
- **L'indicateur d'impact de l'en-tête est une estimation** : il ne voit pas les tailles de réponse de la base, servies depuis un autre domaine.
- **La base de démonstration n'est pas protégée en écriture.** Le partage de ressources est restreint à `http://localhost` et `http://127.0.0.1`, mais CouchDB n'a pas de rôle en lecture seule : le port 5984 est publié et une page servie depuis la même origine pourrait écrire dans le catalogue. La base est locale, reconstruite à chaque démonstration et ne contient que des données générées ; un service réel activerait des rôles et un `validate_doc_update`, ne publierait pas le port de la base, et l'exposerait derrière le serveur Web en lecture seule.

### Ce que la version 3.0.0 coûte et rapporte

| | v2.0.1 | v3.0.0 |
| --- | --: | --: |
| JavaScript livré, gzip (Ko) | 88,4 | 94,6 |
| CSS livré, gzip (Ko) | 11,6 | 12,7 |
| Dépendances ajoutées | - | aucune |
| Transitions, animations, polices distantes | 0 | 0 |
| Vignettes d'image dans une page de 24 résultats | aucune | aucune |
| Requêtes pour afficher une page de catalogue | 7 | 6 |

**Tab.18 :** Coût de la refonte. Le JavaScript livré augmente de 6,2 Ko compressés (7 %) pour deux fonctionnalités et une mise en page complète, sans nouvelle dépendance ni ressource graphique. Les transitions de PicoCSS sont désactivées par `--pico-transition: none`, sans quoi ses survols de champs et de boutons dureraient 0,2 s.

La version est publiée sous le tag `v3.0.0`. L'application se démontre avec `docker compose up --detach`, puis l'échantillon s'importe une fois (cf. « Échantillon et modèle de données ») :

```
npx --yes dummy-json sample_data.hbs > sample_data.json
curl -X POST http://localhost:5984/tutobox/_bulk_docs \
  -H "Content-Type: application/json" -d @sample_data.json
```

Le point d'entrée propose alors la recherche et les rubriques, `/search` affiche 24 tutoriels et charge la suite à la demande, `/tutorials/{id}` présente le lecteur, les métadonnées, la fiche pratique et l'espace communautaire de la maquette.

## Bilan et perspectives

De ce projet et des estimations réalisées avec *GreenIT Analysis* et *GreenFrame*, nous retenons trois points principaux.

Le premier est la différence d'ordre de grandeur entre les émissions évaluées par *GreenFrame* pour la seule consultation et celles évaluées par *GreenIT Analysis* pour l'impact global, incluant le cycle de vie des équipements. Le fait de réaliser une application Web plutôt que native permet aux usagers de conserver des terminaux anciens. Dans l'hypothèse où les usagers ne pourraient plus mettre à jour leur navigateur depuis plus de deux ans et demi, il faudrait configurer différemment le processus de transpilation (source : [Vite](https://vite.dev/guide/#browser-support)).

Le second point, mis en évidence par toutes les mesures *GreenFrame*, est la part significative du réseau par rapport au CPU et, à plus forte raison, à la mémoire. Ce point est contre-intuitif pour des ingénieurs logiciels, habitués à optimiser les deux dernières ressources. Dans ce projet, le choix de conception le plus efficace pour réduire le nombre et la taille des requêtes a été de renoncer aux régies publicitaires et aux vignettes. Côté serveur, la sélection des documents pertinents, la projection des attributs nécessaires et la pagination ont ramené la taille des données échangées à un niveau faible et constant malgré la croissance du catalogue. Enfin, le choix des bibliothèques (PicoCSS plutôt que Bootstrap) a un effet non négligeable sur les téléchargements.

Le troisième point, également révélé par *GreenFrame*, porte sur la différence entre le client et le serveur, essentiellement due à l'écran. Dans notre application en rendu côté client, où les données sont indexées côté serveur par un algorithme Map/Reduce, la consommation du serveur est très inférieure à celle du client. Les bonnes performances de cette approche (React et CouchDB) montrent que la frugalité numérique peut être atteinte avec des environnements de développement récents. Il serait intéressant de vérifier si la consommation globale serait supérieure avec des choix plus traditionnels, comme le rendu côté serveur ou une base relationnelle.

La consommation de l'écran ne peut pas être réduite par une mesure technique, puisqu'elle dépend de la durée du scénario. Un certain nombre de choix de conception évitent pourtant d'augmenter le « temps d'écran » : les contenus ne nécessitent que quelques minutes de lecture, le chargement des pages suivantes n'est pas automatique, aucune notification n'incite à revenir. Au-delà de ces principes, l'objectif de réduction de la consommation de l'écran ouvre des perspectives aussi nouvelles que déstabilisantes pour le génie logiciel : du point de vue écologique, une bonne application serait soit une application sans affichage, soit une application dont le temps d'utilisation serait le plus faible possible.

Les perspectives techniques immédiates sont peu nombreuses mais rentables : la compression HTTP et les en-têtes de cache signalés par GreenIT (0 % de ressources cacheables en `v2.0.1`) sont activés depuis la `v3.0.0`, le filtrage par rubrique est en place, et restent le filtrage par créateur ainsi qu'un index de recherche plein texte. La version `v3.0.0` publiée ici constitue le socle de ces évolutions : elle conserve la sobriété acquise avec la base de données, applique la maquette du rapport, et maintient toutes ses pages en classe A malgré l'ajout de la recherche et du filtrage.
