# AI_LOG — Kaamelott Répliques

Le [cahier des charges](cahier-des-charges.md) présente le contexte du projet et sert de référence pour les exigences de chaque entrée.

## Entrée 1 — Structure commune de l’application

### 1. Spécification

Définir dans `app/layout.tsx` la structure commune des pages. L’en-tête accueille la navbar, le contenu de chaque route s’affiche dans une zone principale et le pied de page reprend le style des maquettes. Déclarer le français comme langue du document, appliquer le fond parchemin et partager les couleurs et les polices de la charte.

Sur mobile, prévoir des marges réduites et un pied de page lisible en largeur étroite. Sur tablette, augmenter les marges. Sur ordinateur, centrer le contenu dans une largeur maximale. La zone principale occupe l’espace disponible afin que le pied de page reste en bas lorsque le contenu est court. Chaque page dispose d’un seul repère `<main>`.

Références — [Mobile](maquette/home-mobile.html) · [Tablette](maquette/home-tablette.html) · [Ordinateur](maquette/home-desktop.html) · [Charte graphique](maquette/charte%20grahique.md)

### 2. Prompt prévu pour l’intégration

> Réalise le layout général de l’application à partir des maquettes mobile, tablette et ordinateur. Intègre la navbar, le contenu de la route et le pied de page. Applique les couleurs et les polices de la charte à l’ensemble du site.

### 3. Analyse du résultat

À renseigner après l’intégration. Comparer les espacements, la structure HTML et la typographie aux maquettes, puis justifier les adaptations retenues.

### 4. Vérification

- [ ] Vérifier l’en-tête, la zone principale et le pied de page à 320, 768 et 1 280 px, avec une page courte et une page longue.
- [ ] Vérifier les couleurs, les polices, la hiérarchie des titres et la lisibilité à 200 % de zoom.
- [ ] Exécuter `npm run lint` et `npm run build`.

## Entrée 2 — Navbar

### 1. Spécification

Proposer deux liens dans la navbar de la V1, **Personnage** vers `/personnage` et **Livre** vers `/livre`. Le titre du site permet de revenir à l’accueil. L’entrée de navigation « Aléatoire » est prévue pour la V2.

Sur ordinateur, à partir de 1 024 px, afficher les liens dans l’en-tête. Sur mobile et tablette, afficher un bouton burger à droite. Un premier clic ouvre un panneau latéral à droite avec les deux liens et transforme le burger en croix par une courte rotation. Un second clic referme le panneau et rétablit le burger.

Utiliser un bouton avec un libellé accessible et `aria-expanded`. Prévoir une cible tactile d’au moins 44 px, un focus visible, la fermeture à la touche `Échap` et une transition adaptée à la préférence de mouvement réduit.

### 2. Prompt prévu pour l’intégration

> Réalise la navbar à partir des maquettes. Affiche les liens Personnage (`/personnage`) et Livre (`/livre`) sur ordinateur. Sur mobile et tablette, ouvre le menu depuis le côté droit au clic sur le burger. Fais pivoter l’icône pour former une croix à l’ouverture, puis rétablis le burger à la fermeture. Réserve le lien Aléatoire à la V2.

### 3. Analyse du résultat

À renseigner après l’intégration. Comparer les liens visibles, le panneau latéral, les états du bouton et la transition aux critères ci-dessus.

### 4. Vérification

- [ ] Vérifier les deux liens à 320, 768 et 1 280 px, puis contrôler le passage du burger aux liens visibles à 1 024 px.
- [ ] Sur mobile et tablette, ouvrir le panneau, vérifier la croix, puis fermer le panneau et vérifier le retour du burger.
- [ ] Tester `Tab`, `Entrée` et `Échap`, le libellé du bouton, le focus visible et la préférence de mouvement réduit.

## Entrée 3 — Carte personnage

### 1. Spécification

Créer le composant réutilisable `PersonnageCard` d’après la [maquette de la carte personnage](maquette/card%20personnage.html). La carte affiche le portrait encadré fourni par l’API, le nom en dessous, puis le compteur de répliques. Le compteur provient des données API utilisées pour le listing. Afficher « 1 réplique » au singulier et « répliques » avec les autres nombres.

Toute la carte est un lien vers `/personnage/<slug>`. Elle s’adapte à la largeur attribuée par le listing selon le format d’écran. Le cadre garde ses dimensions lorsque le portrait charge ou doit être remplacé par un visuel neutre. Le nom reste lisible sur plusieurs lignes si nécessaire, avec un focus visible lorsque la carte est sélectionnée au clavier.

### 2. Prompt prévu pour l’intégration

> Crée la carte réutilisable du listing en reprenant `card personnage.html`. Affiche le portrait de l’API, le nom et le nombre de répliques du personnage dans cet ordre. Rends la carte entière cliquable vers `/personnage/<slug>`.

### 3. Analyse du résultat

À renseigner après l’intégration. Comparer l’encadrement et l’ordre des éléments à la maquette. Vérifier la provenance du portrait et du compteur, ainsi que l’association du slug à la bonne fiche.

### 4. Vérification

- [ ] Vérifier le portrait, le nom et le compteur sur les trois formats, y compris au singulier et avec un nom long.
- [ ] Vérifier le visuel de remplacement d’un portrait indisponible et le maintien de la mise en page.
- [ ] Ouvrir la fiche en cliquant sur la carte et en appuyant sur `Entrée` lorsqu’elle a le focus.

## Entrée 4 — Liste des personnages (V1)

### 1. Spécification

La spécification reprend le [cahier des charges](cahier-des-charges.md) et les maquettes du listing. Elle sert de référence pour l’intégration de la page.

**Objectif.** Permettre au visiteur de parcourir la liste des personnages pour lesquels l’API fournit des répliques et d’ouvrir leur fiche. La route `/personnage` affiche les noms dans l’ordre alphabétique français, avec une seule carte par personnage. Le composant `PersonnageList` réutilise la carte de l’entrée 3, avec son portrait, son nom, son compteur de répliques et son lien vers `/personnage/<slug>`.

**Comportement responsive**

| Format                           | Disposition                                 | Maquette                                                        |
| -------------------------------- | ------------------------------------------- | --------------------------------------------------------------- |
| Mobile, moins de 768 px          | Deux cartes par ligne et menu repliable.    | [Maquette mobile](maquette/listing-personnage-mobile.html)      |
| Tablette, de 768 à 1 023 px      | Quatre cartes par ligne et menu repliable.  | [Maquette tablette](maquette/listing-personnage-tablette.html)  |
| Ordinateur, à partir de 1 024 px | Six cartes par ligne et navigation visible. | [Maquette ordinateur](maquette/listing-personnage-desktop.html) |

À 768 px, vérifier que les cartes gardent assez de place pour les portraits et les noms sur quatre colonnes. À 1 024 px, vérifier que la navigation et les six cartes tiennent dans leur espace sans rendre les noms difficiles à lire.

**Contraintes**

- Reprendre l’en-tête « Personnages » et les cartes encadrées des maquettes. Appliquer le fond parchemin `#E8DCC4`, le texte `#2C221E`, les titres bordeaux `#6E1E1E` et les bordures dorées `#C5A059`. Utiliser Uncial Antiqua pour le titre de page et Lora pour les noms et le texte courant. [Charte graphique](maquette/charte%20grahique.md)
- Disposer les cartes avec Flexbox et retour à la ligne, selon une approche mobile-first avec Tailwind CSS v4. Garder la recherche et les filtres par groupe pour la V2.
- Construire l’index côté serveur à partir des noms distincts de `infos.personnage` dans `GET /all`. Compter les répliques associées à chaque personnage. Valider la réponse dans `lib/` avec TypeScript sans `any` et mettre en cache la liste validée selon le profil `hours` prévu par le cahier.
- Utiliser `GET /personnage/:personnage/pic` pour chaque portrait. Construire les URL à partir du nom de référence de l’API et conserver des dimensions stables pendant le chargement. Prévoir un visuel neutre si un portrait est indisponible.
- Utiliser un titre `h1`, une liste sémantique et un lien par carte. Le nom visible donne son libellé au lien. Lorsque le portrait répète cette information, utiliser un attribut `alt` vide. Garder le focus visible et limiter le poids des images en fonction de leur taille d’affichage.

**Critères d’acceptation**

- Tous les personnages qui ont des répliques apparaissent une fois, dans l’ordre alphabétique. Un portrait indisponible laisse le nom et le lien utilisables.
- Un clic ou la touche `Entrée` sur une carte ouvre la bonne fiche, y compris pour un nom contenant un accent, un espace ou une apostrophe.
- La disposition respecte les maquettes V1 sur les trois formats. Les cartes restent lisibles à 200 % de zoom et sans défilement horizontal de 320 à 1 920 px.
- La page présente un état adapté pendant le chargement et quand la liste est vide. En cas d’échec de l’API, elle affiche un message et permet de réessayer.

### 2. Prompt

Demande utilisée pour préparer cette entrée. Le prompt d’intégration de la page sera ajouté lorsqu’il aura été utilisé.

> ok commençont par la page personnages (celle qui liste tous les personnages). On reprend les maquettes. si tu as des questions tu n'hésite pas.

### 3. Analyse du résultat

La lecture du [listing actuel](../app/personnage/page.tsx) permet de relever les écarts à traiter pendant l’intégration des maquettes.

| Élément observé                                                                                       | Décision                                                                             | Justification                                                                                                          |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| La page construit les liens et les URL de portraits à partir du nom renvoyé par l’API.                | Conserver le principe.                                                               | La carte associe déjà le nom affiché au portrait et à la fiche du même personnage.                                     |
| Le prototype déclare la route `/personnage` et construit le lien de détail avec le nom du personnage. | Garder `/personnage` et utiliser la carte de l’entrée 3 pour le lien et le compteur. | La carte centralise l’affichage et la navigation vers `/personnage/<slug>`.                                            |
| Le prototype appelle `GET /personnage/all` et affiche les noms dans l’ordre reçu.                     | Adapter la récupération des données.                                                 | Le cahier prévoit un index trié construit à partir des répliques de `GET /all`, avec validation et cache côté serveur. |
| Le code et les maquettes emploient une grille CSS.                                                    | Reproduire les dispositions 2, 3 et 5 cartes par ligne avec Flexbox.                 | Le cahier prescrit Flexbox pour les listes de cartes.                                                                  |
| Les maquettes montrent des portraits illustrés, une recherche et des filtres.                         | Utiliser les portraits de l’API et réserver la recherche et les filtres à la V2.     | La V1 permet de parcourir directement la liste alphabétique.                                                           |

### 4. Vérification

La comparaison des trois fichiers HTML, du cahier des charges et du code du listing a été effectuée. Les vérifications suivantes portent sur la page après intégration.

- [ ] Comparer la page aux trois maquettes à 320, 768 et 1 280 px. Vérifier les changements de disposition autour de 768 et 1 024 px et l’absence de défilement horizontal jusqu’à 1 920 px.
- [ ] Vérifier l’ordre des noms, l’absence de doublons, la correspondance des portraits, l’exactitude des compteurs et les liens vers les fiches. Tester une image indisponible et un nom avec accent, espace ou apostrophe.
- [ ] Parcourir la page avec `Tab` et `Entrée`, vérifier le focus et la lisibilité à 200 % de zoom, puis tester le menu et l’ouverture d’une fiche sur un téléphone.
- [ ] Simuler une réponse lente, une liste vide et un échec de l’API. Vérifier le bouton de reprise ainsi que la réutilisation de la liste mise en cache.
- [ ] Exécuter `npm run lint` et `npm run build`, puis relever les scores Lighthouse mobile et EcoIndex sur la version compilée.

## Entrée 5 — Fiche personnage (V1)

### 1. Spécification

La spécification s’appuie sur le [cahier des charges](cahier-des-charges.md), les trois maquettes de la fiche et le [récapitulatif des étapes 1 à 4](recap-etapes-1-a-4.md). La fiche prolonge la navigation depuis `PersonnageList` et les cartes du listing.

**Objectif.** Sur `/personnage/[nom]`, afficher le portrait et le nom du personnage sélectionné, puis toutes ses répliques, regroupées par livre dans l’ordre I à VI. Le bandeau indique le nombre de livres représentés et le nombre total de répliques. Chaque section affiche le titre du livre et son nombre de répliques. Le lien « Tous les personnages » ramène à `/personnage` sur les trois formats.

**Comportement responsive**

| Format                           | Disposition                                                                                                                | Maquette                                                       |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Mobile, moins de 768 px          | Portrait encadré de 80 px à côté du nom et des compteurs. Lien de retour sous le bandeau. Une carte de réplique par ligne. | [Maquette mobile](maquette/personnage-detail-mobile.html)      |
| Tablette, de 768 à 1 023 px      | Portrait de 96 px à côté des informations, retour à droite du bandeau et deux cartes par ligne.                            | [Maquette tablette](maquette/personnage-detail-tablette.html)  |
| Ordinateur, à partir de 1 024 px | Bandeau et sections centrés dans une largeur maximale, portrait de 112 px, retour à droite et deux cartes par ligne.       | [Maquette ordinateur](maquette/personnage-detail-desktop.html) |

**Contraintes**

- Utiliser le layout commun et Tailwind CSS v4 en mobile-first. Reproduire les rangées de cartes avec Flexbox et retour à la ligne. Appliquer le fond parchemin, les titres bordeaux en Uncial Antiqua, le texte en Lora et le double encadrement doré et bordeaux des cartes. [Charte graphique](maquette/charte%20grahique.md)
- Charger côté serveur les répliques du personnage avec `GET /all/personnage/:personnage` et afficher son portrait via `GET /personnage/:personnage/pic`. Reprendre le nom de référence de l’API transmis par la carte du listing et l’encoder pour construire les requêtes. Préserver les espaces, accents et apostrophes. Dimensionner le portrait et réutiliser le principe du visuel neutre prévu dans `PersonnageCard` si l’image est indisponible. [Documentation de l’API Kaamelott, sin0light](https://github.com/sin0light/api-kaamelott/blob/master/README.md)
- Centraliser le `fetch()`, la validation du JSON reçu comme `unknown` et sa conversion vers le modèle interne `Replique` dans `lib/`. Convertir `infos.saison` en numéro de livre et représenter explicitement les métadonnées manquantes. Mettre en cache le résultat validé par personnage avec `"use cache"` et `cacheLife("hours")`.
- Calculer les compteurs à partir des répliques validées et afficher uniquement les sections contenant des répliques. Chaque carte affiche le texte intégral entre guillemets français, le nom du personnage, le titre de l’épisode et le livre d’origine lorsque ces informations sont disponibles. Les répliques dont le livre est absent ou non reconnu restent consultables après les livres numérotés.
- Utiliser un `h1` pour le nom, un `h2` par groupe et un `blockquote` pour chaque citation. Fournir un titre et une description propres à la fiche via `generateMetadata`. Garder les liens et les citations dans le HTML rendu côté serveur, avec un focus visible sur les éléments interactifs. L’écoute audio est prévue en V2 selon le cahier des charges.

**Critères d’acceptation**

- Depuis une carte du listing et par accès direct à l’URL, la fiche affiche le portrait et les répliques du bon personnage. Le lien de retour fonctionne sur les trois formats.
- Les répliques renvoyées par l’API sont toutes consultables, les livres suivent l’ordre I à VI et les compteurs correspondent au contenu affiché. Les citations longues et les noms longs restent lisibles.
- La fiche distingue le chargement, une réponse valide sans répliques, une fiche introuvable et un échec d’API. En cas d’échec, un message et une action « Réessayer » sont disponibles. Un portrait indisponible conserve son cadre avec le visuel de remplacement.
- Les cartes suivent la disposition 1, 2 et 2 aux formats mobile, tablette et ordinateur. Les contenus restent lisibles à 200 % de zoom et sans défilement horizontal de 320 à 1 920 px.

### 2. Prompt

Demande utilisée pour préparer cette entrée. Le prompt d’intégration sera ajouté après avoir été utilisé.

> récupère les .md dans docs (attention j'ai rajouté un recap)
>
> On va écrire l'étape 5 pour AI_LOG.md, toujours dans même structure et exigence.
>
> l'étape 5 concerne la page d'un personne en détail. sert toi des maquettes personnages détails dans les 3 formats et toujours connecté avec l'api

Demande de refactorisation.

> Extraire le composant `CarteReplique` dans `components/CarteReplique.tsx` pour rendre le code plus lisible, puis l’appeler depuis `app/personnage/[nom]/page.tsx`.

### 3. Analyse du résultat

La lecture du [prototype de fiche](../app/personnage/%5Bnom%5D/page.tsx) permet de préparer les décisions suivantes. L’analyse du rendu sera complétée après l’intégration.

| Élément observé                                                                                                       | Décision                                                                                                                          | Justification                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Le prototype utilise déjà la route dynamique, le retour vers `/personnage` et l’endpoint de répliques par personnage. | Conserver ce parcours et le nom transmis par la carte.                                                                            | La fiche s’ouvre depuis le listing et peut être consultée par son URL.                                                                                                                    |
| Le titre et le lien précèdent les citations. Le bandeau, le portrait et les compteurs des maquettes sont absents.     | Intégrer le bandeau et ses compteurs à partir des données. Utiliser le portrait distant et ajouter le retour dans le flux mobile. | Le nom, le portrait et le retour identifient la fiche et permettent de poursuivre la navigation. Les descriptifs et chiffres illustratifs de Perceval servent d’exemples de mise en page. |
| La page utilise une grille qui passe à deux cartes à 1 024 px.                                                        | Passer à deux cartes dès 768 px avec Flexbox.                                                                                     | Les maquettes tablette et ordinateur et le cahier des charges prévoient deux cartes par ligne.                                                                                            |
| Les livres suivent l’ordre d’arrivée des données et la réponse est typée directement dans la page.                    | Normaliser, valider, trier et mettre en cache dans la couche de données.                                                          | Le classement dépend du numéro de livre et la page reçoit des données validées.                                                                                                           |
| Le prototype appelle `notFound()` pour toute réponse JSON qui ne correspond pas à la forme attendue.                  | Distinguer une fiche introuvable d’une erreur de service ou de format.                                                            | Le visiteur peut réessayer lorsque la récupération échoue.                                                                                                                                |
| Les maquettes illustrent un bouton de lecture et un dépliage de citation longue.                                      | Appliquer le périmètre V1 et afficher le texte intégral dans la carte.                                                            | Le cahier des charges réserve le lecteur audio à la V2. Le texte complet reste accessible dans le flux de lecture.                                                                        |

Le rendu de la carte, le cadre décoratif et l’ouverture des répliques longues sont réunis dans [CarteReplique.tsx](../components/CarteReplique.tsx). La [fiche personnage](../app/personnage/%5Bnom%5D/page.tsx) importe le composant et lui transmet chaque réplique du livre en cours.

### 4. Vérification

Les trois maquettes HTML, le cahier des charges, le récapitulatif et le prototype ont été comparés. Les contrôles suivants portent sur la fiche après intégration.

- [ ] Comparer la fiche aux trois maquettes à 320, 768 et 1 280 px. Contrôler les seuils à 767, 768, 1 023 et 1 024 px, l’absence de défilement horizontal jusqu’à 1 920 px et la lisibilité à 200 % de zoom, notamment avec un nom long et une réplique longue.
- [ ] Vérifier sur l’API réelle la fiche de Perceval puis celle d’un personnage dont le nom contient un accent, un espace ou une apostrophe. Comparer les répliques, les compteurs, le portrait et l’ordre des livres aux données reçues. Tester aussi les métadonnées manquantes et l’indisponibilité du portrait.
- [ ] Simuler le chargement lent, la liste vide, un personnage introuvable, une erreur HTTP, un `status: 0` et un JSON mal formé. Vérifier la reprise après erreur et la réutilisation du cache par personnage.
- [ ] Tester le parcours carte → fiche → listing avec `Tab` et `Entrée`, le focus visible et le retour au toucher sur un téléphone. Vérifier la hiérarchie des titres, les contrastes et les métadonnées de la fiche.
- [ ] Exécuter `npm run lint` et `npm run build`, puis relever les scores Lighthouse mobile et EcoIndex sur la version compilée.

## Entrée 6 — Parcours par livre et accueil (V1)

### 6 — Liste des livres (V1)

#### 1. Spécification

La spécification s’appuie sur le [cahier des charges](cahier-des-charges.md), la [charte graphique](maquette/charte%20grahique.md) et les maquettes relevées ci-dessous.

**Objectif.** Depuis le lien « Livre » de la navigation, la page `/livre` présente les six livres de Kaamelott dans l’ordre I à VI. L’en-tête « Livres » indique que les répliques sont classées par livre et par personnage. Chaque carte présente le numéro en chiffres romains dans un médaillon, le titre du livre et le nombre de répliques disponibles dans l’API. Toute la carte ouvre la fiche correspondante, de `/livre/1` à `/livre/6`.

**Comportement responsive**

| Format                           | Disposition                                                                         | Maquette                                                                     |
| -------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Mobile, moins de 768 px          | Deux cartes par ligne et navigation repliable.                                      | [Maquette mobile](maquette/livre-mobile.html)                                |
| Tablette, de 768 à 1 023 px      | Trois cartes par ligne et navigation repliable, conformément au cahier des charges. | [Maquette tablette](maquette/livres-tablette.html), qui montre deux colonnes |
| Ordinateur, à partir de 1 024 px | Six cartes sur une ligne et liens visibles dans l’en-tête.                          | [Maquette ordinateur](maquette/livres-desktop.html)                          |

**Contraintes**

- Utiliser le layout commun et Tailwind CSS v4 en mobile-first, avec une liste Flexbox et retour à la ligne. Créer une carte de livre réutilisable dans la section « Les Six Livres » de l’accueil. Garder des cartes de hauteur cohérente au sein d’une rangée.
- Reprendre le double cadre doré et bordeaux, le fond parchemin et les médaillons des maquettes. Les titres utilisent Uncial Antiqua et les libellés, Lora. Le médaillon identifie le livre même si le visuel local prévu par le cahier des charges est indisponible. Intégrer les visuels de chaque livre quand ils sont fournis dans `public/`.
- Garder le catalogue typé des six livres dans `lib/`. Calculer les compteurs côté serveur à partir de `GET /all`, en regroupant les répliques validées d’après `infos.saison`. Réutiliser la conversion de saison en numéro de livre et mettre en cache les données validées avec le profil `hours`. Compter uniquement les répliques rattachées à un livre reconnu.
- Afficher « 0 répliques » si le résultat valide ne contient aucune réplique pour le livre. Si l’API est indisponible ou renvoie une réponse invalide, garder les six liens accessibles, signaler que les compteurs sont indisponibles et permettre un nouvel essai. Les années et totaux d’épisodes des maquettes sont à afficher seulement après vérification sur une source qui couvre l’ensemble des épisodes.
- Donner à la page un titre et une description propres. Utiliser un `h1`, une liste sémantique et un lien par carte. Le titre du livre donne son nom accessible au lien. Le médaillon répète le numéro du titre et peut être masqué aux technologies d’assistance. Garder un focus visible au clavier.

**Critères d’acceptation**

- La navigation « Livre » ouvre `/livre`. La liste affiche les six livres une seule fois, toujours dans l’ordre I à VI. Chaque carte porte l’URL numérique correcte et l’ouverture de la fiche se vérifie dès que la route de détail est disponible.
- La disposition tient à 320 px et passe de deux à trois, puis à six cartes par ligne aux seuils prévus. Titres, médaillons et compteurs restent lisibles à 200 % de zoom et sans défilement horizontal de 320 à 1 920 px.
- Les compteurs correspondent aux répliques validées par livre et leur libellé est au singulier pour une seule réplique. Un livre reste consultable depuis le listing quand ses données de comptage sont indisponibles.

#### 2. Prompt

Demande utilisée pour préparer cette entrée.

> A présent rédige dans AI_LOG.md l'étape 6 qui est la création de la page Livre contenant la liste des livres disponibles. Maquette : livre-desktop.html, livre-tablette.html, livre-mobile.html

> j'ai mis à jour la maquette livre-mobile.html

> a présent fait le code en suivant cette étape 6 présent dans AI_LOG.md

#### 3. Analyse du résultat

La liste a été intégrée dans la copie de travail.

| Élément observé                                                                                                                                         | Décision                                                                                         | Justification                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| La maquette mobile présente l’en-tête « Livres » et six cartes du Livre I au Livre VI sur deux colonnes.                                                | Reprendre cette disposition, les médaillons en chiffres romains et le double cadre.              | La maquette dédiée fournit la référence visuelle du catalogue à moins de 768 px.                    |
| La maquette tablette affiche deux colonnes. Le cahier des charges prévoit une disposition 2/3/6.                                                        | Afficher trois colonnes dès 768 px et six dès 1 024 px.                                          | Les seuils et le nombre de cartes suivent les exigences de la V1.                                   |
| Les cartes des maquettes pointent vers des ancres et présentent des chiffres d’exemple.                                                                 | Générer les liens numériques et calculer les compteurs à partir des répliques de l’API.          | Le numéro identifie la fiche et les compteurs reflètent les données consultables.                   |
| La navigation du projet EPSI contient déjà le lien « Livre » vers `/livre`. L’arborescence consultée ne contient pas encore la route.                   | Créer la page de listing à cette adresse. Préparer les liens des cartes vers les futures fiches. | Le parcours part de la navigation existante. Les répliques par livre relèvent de la page de détail. |
| Le cahier des charges prévoit des visuels fournis séparément. Le dossier `public/` du projet EPSI ne contient pas les six visuels lors de la relecture. | Reprendre les médaillons numérotés des maquettes pour garder les cartes identifiables.           | Les cartes disposent dès le départ d’un repère visuel stable par livre.                             |

#### 4. Vérification

La page réutilise le même composant de liste que la section « Les Six Livres » de l’accueil. Les six cartes sont visibles pendant le chargement et restent accessibles si la récupération des compteurs échoue. Le service calcule les compteurs d’après les données validées de `GET /all`, avec le convertisseur de saisons des fiches personnage.

Les contrôles suivants combinent les essais effectués et les vérifications encore à mener.

- [ ] Vérifier les dispositions à 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px, puis la lisibilité à 200 % de zoom et l’absence de défilement horizontal.
- [ ] Vérifier les six titres, leur ordre, les médaillons et les liens depuis la navigation et les cartes. Parcourir le listing avec `Tab` et `Entrée`, puis tester l’ouverture d’une fiche sur téléphone lorsque la route de détail est disponible.
- [ ] Comparer les compteurs au regroupement des répliques de `GET /all`. Tester le singulier, un livre sans répliques, une réponse invalide et une erreur réseau. Vérifier la reprise après erreur et la réutilisation du cache.
- [x] Exécuter `npm run lint` et `npm run build` sur la copie de travail.
- [ ] Relever les scores Lighthouse mobile et EcoIndex sur la version compilée.

**Résultats d’intégration.** En production locale, Chrome a affiché deux cartes à 320 et 767 px, trois à 768 et 1 023 px, puis six à 1 024, 1 280 et 1 920 px. Les rangées ont gardé une hauteur cohérente et la page n’a pas débordé horizontalement aux largeurs testées, y compris à 160 px de largeur utile.

Le service simulé a permis de vérifier les compteurs au singulier et au pluriel, les livres à zéro réplique, l’exclusion des saisons non reconnues, les erreurs HTTP et API, le nouvel essai et le cache. Les six adresses des fiches, le focus au clavier et la réutilisation des cartes sur l’accueil ont été contrôlés.

La résolution DNS de l’API distante a échoué depuis cet environnement. Les compteurs réels, la navigation jusqu’aux fiches de détail, le zoom natif à 200 %, le contrôle tactile et les audits restent à vérifier.

La vérification sur une copie du dépôt EPSI a aussi nécessité de corriger un conflit de noms dans un ancien composant de listing, de calculer en cache l’année du pied de page et d’échapper les apostrophes signalées par le lint. Ces corrections sont comprises dans le patch.

### 7 — Fiche livre (V1)

#### 1. Spécification

La fiche prolonge la liste des livres et applique le [cahier des charges](cahier-des-charges.md) et la [charte graphique](maquette/charte%20grahique.md).

**Objectif.** Sur `/livre/[numero]`, afficher le titre du livre sélectionné et toutes les répliques que l’API lui associe. Grouper les répliques par personnage et trier les groupes par ordre alphabétique français, en tenant compte des accents. À l’intérieur d’un groupe, conserver l’ordre renvoyé par l’API. Le bandeau affiche le nombre de personnages identifiés et le nombre total de répliques. Chaque groupe présente le portrait, le nom du personnage et son nombre de répliques. Le lien « Tous les livres » retourne à `/livre`.

**Comportement responsive**

| Format                           | Disposition                                                                                                                                         | Maquette                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Mobile, moins de 768 px          | Bandeau empilé, retour sous les compteurs, portraits ronds de 48 px et une carte de réplique par ligne.                                             | [Maquette mobile](maquette/livre-detail-mobile.html)      |
| Tablette, de 768 à 1 023 px      | Retour à droite du bandeau, portraits ronds de 56 px et deux cartes par ligne dans chaque groupe.                                                   | [Maquette tablette](maquette/livre-detail-tablette.html)  |
| Ordinateur, à partir de 1 024 px | Bandeau et groupes centrés dans la largeur du layout commun, portraits ronds de 64 px et deux cartes par ligne avec les espacements de la maquette. | [Maquette ordinateur](maquette/livre-detail-desktop.html) |

**Contraintes**

- Utiliser le catalogue typé existant pour accepter uniquement les numéros de 1 à 6 et produire le titre en chiffres romains. Charger les répliques côté serveur avec `GET /all/livre/:livre`. Réutiliser la validation dans `lib/repliques.ts` et mettre en cache le résultat validé par numéro de livre avec le profil `hours`. Conserver le regroupement et les compteurs à partir des données effectivement affichées. [Documentation de l’API Kaamelott](https://github.com/sin0light/api-kaamelott/blob/master/README.md)
- Réutiliser `PersonnagePortrait` avec un rendu en médaillon. Construire l’URL depuis le nom fourni par l’API en préservant les espaces, accents et apostrophes. Prévoir un visuel de remplacement dans le même cadre quand le portrait manque. Regrouper les répliques sans personnage identifié sous « Personnage non renseigné », après les groupes nommés. Ces répliques entrent dans le total, tandis que le compteur de personnages compte les personnages identifiés.
- Réutiliser `CarteReplique` pour le double cadre, le texte entre guillemets, l’épisode, le livre et le dépliage « Voir plus » des textes longs. Garder la citation intégrale accessible. Disposer les cartes avec Flexbox et retour à la ligne, en Tailwind CSS v4 et selon la charte du projet.
- Donner à la fiche un titre et une description propres via `generateMetadata`. Rendre le titre `h1`, les titres de groupe `h2`, les citations et le lien de retour côté serveur. Assurer un focus visible sur le lien, le dépliage et l’action de reprise.
- Prévoir quatre états : chargement, livre valide sans répliques, adresse de livre invalide ou introuvable, et erreur de récupération. En cas d’erreur HTTP ou de réponse API invalide, afficher une action « Réessayer » et conserver le retour vers la liste.

**Critères d’acceptation**

- Depuis une carte du catalogue et par accès direct à `/livre/1` jusqu’à `/livre/6`, la fiche affiche le livre attendu. Une adresse hors catalogue aboutit à l’état « Livre introuvable ».
- Chaque réplique validée du livre apparaît une fois dans son groupe. Les groupes sont triés alphabétiquement et les compteurs du bandeau et des groupes correspondent au contenu. Les répliques avec métadonnées manquantes restent lisibles.
- Les cartes suivent la disposition 1/2/2. Le parcours du catalogue à la fiche et le retour sont utilisables au clavier et au toucher. La page reste lisible à 200 % de zoom, sans débordement horizontal entre 320 et 1 920 px.

#### 2. Prompt

Demande utilisée pour préparer cette entrée.

> Bien a présent rédaction de l'étape 6 dans AI_LOG.md
>
> il s'agit de la page livre détail qui répertorie tous les répliques présent dans ce livre trié par personnage.
>
> reprend les maquette livre-detail-desktop.html, livre-detail-tablette.html, livre-detail-mobile.html

#### 3. Analyse du résultat

La fiche est spécifiée. Les choix ci-dessous seront vérifiés lors de l’intégration.

| Élément observé                                                                      | Décision                                                                                                                                           | Justification                                                                        |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Les trois maquettes décrivent le Livre I et illustrent trois groupes de personnages. | Construire le même écran pour les six livres et calculer les titres, les groupes et les compteurs à partir du livre sélectionné et de ses données. | Les chiffres des maquettes illustrent la mise en page.                               |
| Le lien de retour figure dans les maquettes tablette et ordinateur.                  | Garder le lien « Tous les livres » à droite à partir de 768 px et le placer sous le bandeau sur mobile.                                            | Le cahier des charges prévoit un retour vers le catalogue.                           |
| Les maquettes montrent des portraits ronds et des cartes à double cadre.             | Adapter le rendu de `PersonnagePortrait` et réutiliser `CarteReplique`.                                                                            | Les composants existants gèrent déjà les portraits indisponibles et le texte long.   |
| Le catalogue lie les cartes à des URL numériques.                                    | Faire correspondre la route dynamique au catalogue et réserver une entrée de cache à chaque numéro de livre.                                       | Les liens existants mènent à la fiche du bon livre, y compris après un accès direct. |

#### 4. Vérification

- [ ] Ouvrir les six fiches depuis le catalogue puis par URL directe. Vérifier le retour vers `/livre`, ainsi que les adresses invalides `/livre/0`, `/livre/7` et `/livre/abc`.
- [ ] Comparer les répliques et les compteurs aux réponses de l’API pour au moins deux livres. Vérifier les noms accentués, une apostrophe, un personnage non renseigné, un épisode manquant et un portrait indisponible.
- [ ] Comparer la fiche aux trois maquettes à 320, 768 et 1 280 px. Contrôler les ruptures à 767/768 et 1 023/1 024 px, l’absence de débordement jusqu’à 1 920 px et la lisibilité à 200 % de zoom.
- [ ] Simuler le chargement, une liste vide, une erreur HTTP, un `status: 0` et un JSON invalide. Vérifier la reprise et la séparation des données en cache entre deux livres.
- [ ] Tester le parcours clavier de la carte au retour, le focus et le dépliage des citations longues. Vérifier le titre et la description de la fiche, puis exécuter `npm run lint` et `npm run build`.

### 8 — Page d’accueil (V1)

#### 1. Spécification

**Objectif.** Transformer `/` en page d’accueil des Répliques de la Table Ronde. Dans l’ordre de lecture, la page présente le bandeau illustré et la « Réplique du moment », un aperçu des personnages, les « Extraits de la semaine » et les six livres. Les boutons « Par personnage » et « Par livre » rejoignent les sections correspondantes. Les cartes ouvrent les fiches existantes sous `/personnage/[nom]` et `/livre/[numero]`.

**Comportement responsive**

| Format                           | Bandeau                                                                                            | Personnages et livres   | Extraits                                | Maquette                                          |
| -------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------- | --------------------------------------- | ------------------------------------------------- |
| Mobile, moins de 768 px          | Image en premier, titre et texte ensuite, boutons pleine largeur empilés, puis réplique du moment. | Deux cartes par ligne.  | Arthur et Karadoc, une carte par ligne. | [Maquette mobile](maquette/home-mobile.html)      |
| Tablette, de 768 à 1 023 px      | Une colonne. Présentation et boutons avant l’image et le bloc de citation.                         | Trois cartes par ligne. | Trois extraits, une carte par ligne.    | [Maquette tablette](maquette/home-tablette.html)  |
| Ordinateur, à partir de 1 024 px | Deux colonnes. Présentation et boutons à gauche, image encadrée puis citation à droite.            | Six cartes par ligne.   | Trois extraits côte à côte.             | [Maquette ordinateur](maquette/home-desktop.html) |

**Composants et données**

- Utiliser l’image du projet `public/header-home-kaamelott-replique.webp` dans le bandeau. La servir via `next/image` en préservant son ratio, avec des dimensions réservées et un cadrage adapté à la maquette. Prévoir un texte alternatif décrivant la Table Ronde.
- Définir un fichier par composant dans `components/`. Prévoir `AccueilBandeau.tsx` pour le bandeau, `AccueilRepliqueDuMoment.tsx` pour la citation mise en avant, `AccueilPersonnages.tsx` pour l’aperçu, `AccueilExtraits.tsx` pour la sélection de citations et `AccueilLivres.tsx` pour la section des livres. Laisser `app/page.tsx` assembler les sections et définir les métadonnées de l’accueil.
- Créer `lib/accueil.ts` comme point de modification des contenus éditoriaux. Ce fichier exporte une liste ordonnée de noms de personnages, une réplique mise en avant et un tableau typé d’extraits. Chaque extrait renseigne son texte, son personnage, son numéro de livre et son épisode lorsque la maquette le précise. Le rendu utilise l’ordre de ces listes.
- Configurer les personnages dans l’ordre exact des maquettes : Arthur, Perceval, Karadoc, Léodagan, Bohort et Merlin. Utiliser `PersonnageList` et les cartes existantes. Retrouver les compteurs et les portraits d’après les noms de l’API sans substituer un autre personnage à celui sélectionné.
- Configurer la réplique mise en avant sur « C’est pas faux. », Perceval, Livre I. Pour « Extraits de la semaine », reprendre les textes exacts de la maquette et les associer à Arthur, « Couteaux et fourchettes », Karadoc, « Le Pain », et Perceval, « Ambidextrie ». Les trois extraits sont présentés comme des extraits du Livre I dans les maquettes. La sélection mobile utilise les deux premiers.
- Reprendre `PersonnagePortrait` pour les médaillons des extraits et `LivreList` pour le catalogue. Utiliser le layout et la charte du projet, un `h1`, un `h2` par section, des liens sémantiques et un focus visible. Garder les dispositions des listes en Flexbox avec Tailwind CSS v4.

**Critères d’acceptation**

- Le bandeau charge le WebP local. Les deux boutons ciblent la bonne section et les cartes de personnages et de livres ouvrent les fiches correspondantes.
- Les six personnages apparaissent dans le même ordre sur les trois formats. La réplique mise en avant et les extraits correspondent aux maquettes en vigueur. Modifier une entrée de `lib/accueil.ts` suffit pour changer la sélection.
- La disposition reste lisible de 320 à 1 920 px, sans défilement horizontal. Un portrait indisponible conserve son cadre et le lien reste utilisable.

#### 2. Prompt

Demande utilisée pour préparer cette entrée.

> Maintenant Etape 6
> écrit la sur le AI_LOG.md
>
> Il s'agit de la page d'accueil.
> Reprend les maquette home-desktop, home-tablette, home-mobile.
> Pour l'image du header, tu prendra l'image présente dans public qui s'appelle header-home-kaamelott-replique.webp
> Chaque composant aura son fichier composant dans components
>
> Pour les personnages et les citations, on aura les mêmes que sur la maquette mais on va avoir un fichier dans lib qui nous permet de les sélectionner facilement.

#### 3. Analyse du résultat

Les maquettes et l’accueil actuel ont été relus. La vérification du rendu est prévue après l’intégration.

| Élément observé                                                                                                                                   | Décision                                                                                                               | Justification                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| L’accueil actuel affiche les douze premiers personnages de l’index et la section des livres.                                                      | Passer une sélection ordonnée de six personnages au composant du listing et conserver la liste de livres réutilisable. | L’aperçu suit la maquette et les choix se modifient dans un seul fichier.    |
| Le visuel des maquettes est distant. Le WebP demandé est présent dans `public/` sur le projet EPSI.                                               | Utiliser le WebP local pour l’image du bandeau sur les trois formats.                                                  | Le fichier choisi par le projet sert de source commune.                      |
| La maquette mobile montre deux extraits, tandis que les deux autres en montrent trois.                                                            | Utiliser le même tableau de sélection avec des limites d’affichage adaptées à la largeur.                              | La série de cartes et son ordre suivent les trois maquettes.                 |
| Le cahier des charges prévoit un bouton de tirage aléatoire. Les trois maquettes EPSI mises à jour présentent le bloc de citation sans ce bouton. | Retenir une citation éditoriale configurable pour cette étape.                                                         | La demande porte sur les mêmes citations que dans les maquettes actualisées. |

#### 4. Vérification

- [ ] Comparer la page aux trois maquettes à 320, 768 et 1 280 px. Contrôler les seuils à 767/768 et 1 023/1 024 px, l’ordre des éléments du bandeau, l’absence de débordement horizontal et la lisibilité à 200 % de zoom.
- [ ] Vérifier que le bandeau affiche le fichier WebP local et que les deux boutons rejoignent leur section au clic et au clavier.
- [ ] Comparer les personnages, l’ordre, la réplique du moment et les extraits aux maquettes. Modifier temporairement une entrée dans `lib/accueil.ts` et constater que l’accueil se met à jour.
- [ ] Vérifier les liens vers une fiche personnage et une fiche livre, les compteurs et le visuel de remplacement d’un portrait indisponible. Exécuter `npm run lint` et `npm run build`.
