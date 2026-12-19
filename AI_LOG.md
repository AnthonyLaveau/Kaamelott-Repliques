# AI_LOG — Kaamelott Répliques

Le [cahier des charges](docs/cahier-des-charges.md) présente le contexte et les maquettes du projet. Les [consignes du module](docs/Projet%20Responsive%20Web%20Design%20r%C3%A8gles.md) précisent les exigences du rendu.

Pour reproduire le projet, partir du starter officiel TypeScript, avec les dépendances du dépôt, les références de `docs/maquette/` et l’image `public/header-home-kaamelott-replique.webp`. Appliquer les neuf étapes dans l’ordre. À chaque étape, copier le bloc **Prompt de reproduction** dans une IA qui a accès au dépôt à l’issue de l’étape précédente. Si le dépôt contient un prototype, reprendre les éléments compatibles et remplacer progressivement les pages concernées.

Les blocs « Formulation préparée à l’époque » conservent les formulations consignées pendant le projet. Les blocs « Prompt de reproduction » ont été rédigés après les échanges d’intégration pour faciliter la reproduction. Certaines spécifications ont été harmonisées après l’intégration lorsque les premiers choix différaient du résultat retenu. Les dates des contrôles figurent dans les bilans de vérification.

## Entrée 1 — Structure commune de l’application

### 1. Spécification

Définir dans `app/layout.tsx` la structure commune des pages. L’en-tête accueille la navbar, le contenu de chaque route s’affiche dans une zone principale et le pied de page reprend le style des maquettes. Déclarer le français comme langue du document, appliquer le fond parchemin et partager les couleurs et les polices de la charte.

Sur mobile, prévoir des marges d’un rem et un pied de page empilé. Dès 768 px, la largeur disponible permet d’augmenter les marges à 1,5 rem et de répartir le contenu du pied de page sur une ligne. Sur ordinateur, centrer le contenu avec une largeur maximale de 80 rem. La zone principale occupe l’espace disponible afin que le pied de page reste en bas sur une page courte. Chaque page dispose d’un seul repère `<main>`. Le premier lien accessible au clavier permet d’aller directement au contenu.

**Critères d’acceptation.** Une page courte garde son pied de page en bas. Une page longue défile sans masquer le contenu. L’en-tête, le contenu et le pied de page suivent la même largeur et restent lisibles à 320 px.

Références — [Mobile](docs/maquette/home-mobile.html) · [Tablette](docs/maquette/home-tablette.html) · [Ordinateur](docs/maquette/home-desktop.html) · [Charte graphique](docs/maquette/charte%20grahique.md)

### 2. Prompt

**Prompt de reproduction**

```text
Étape 1 — Structure commune de l’application

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars du starter officiel Next.js du dépôt. Lis les trois maquettes docs/maquette/home-mobile.html, docs/maquette/home-tablette.html et docs/maquette/home-desktop.html pour le cadre commun, ainsi que docs/maquette/charte grahique.md.

Implémente le cadre commun dans app/layout.tsx et app/globals.css. Isole le pied de page dans components/PiedDePage.tsx. Si la Navbar existe, intègre-la dans l’en-tête. Sinon, affiche provisoirement le nom du site dans l’en-tête afin que le layout compile avant l’étape 2.

1. Déclare le français sur <html lang="fr"> et des métadonnées globales en français. Crée un en-tête, une seule zone <main id="contenu"> qui rend children, puis un pied de page avec le nom du site et le crédit du projet. Place un lien d’évitement « Aller au contenu » en premier dans l’ordre de tabulation, visible au focus, et rends sa cible accessible au clavier.

2. Centralise les couleurs dans le thème Tailwind v4. Fond #E8DCC4, texte #2C221E, titres et actions #6E1E1E, bordures #C5A059, surfaces #EDE1C9 et texte secondaire #4D4634. Utilise Lora pour le corps, Uncial Antiqua pour les titres et une police système de secours. Applique une indication de focus visible.

3. Utilise un body en colonne Flexbox sur au moins 100dvh et donne à main l’espace disponible. Adopte un conteneur commun centré de 80rem maximum, avec 1rem de marge intérieure de chaque côté sur mobile et 1,5rem dès 768 px. Empile les éléments du pied de page sur mobile et espace-les horizontalement dès la tablette si la place le permet. Laisse les titres propres à chaque page dans leurs routes.

Sur une page courte et une page longue, vérifie le pied de page, le contenu accessible via le lien d’évitement et l’absence de débordement à 320, 768 et 1 280 px. Contrôle le focus et la lisibilité à 200 %.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Formulation préparée à l’époque</summary>

> Réalise le layout général de l’application à partir des maquettes mobile, tablette et ordinateur. Intègre la navbar, le contenu de la route et le pied de page. Applique les couleurs et les polices de la charte à l’ensemble du site.

</details>

### 3. Analyse du résultat

Le [layout](app/layout.tsx) conserve la structure des maquettes avec un en-tête, une zone principale et un pied de page. Le lien d’évitement a été ajouté pour accéder au contenu au clavier. Le conteneur partagé et le thème de [la feuille globale](app/globals.css) évitent de redéfinir les marges, les polices et les couleurs à chaque route.

### 4. Vérification

- [ ] Vérifier l’en-tête, la zone principale et le pied de page à 320, 768 et 1 280 px, avec une page courte et une page longue.
- [ ] Vérifier les couleurs, les polices, la hiérarchie des titres et la lisibilité à 200 % de zoom.
- [x] Exécuter `npm run lint` et `npm run build`. Les deux commandes ont réussi lors de l’audit final.

## Entrée 2 — Navbar

### 1. Spécification

Proposer deux liens dans la navbar de la V1, **Personnage** vers `/personnage` et **Livre** vers `/livre`. Le titre du site permet de revenir à l’accueil. L’entrée de navigation « Aléatoire » est prévue pour la V2.

Sur ordinateur, à partir de 1 024 px, afficher les liens dans l’en-tête. Sur mobile et tablette, afficher un bouton burger à droite. Un premier clic ouvre un panneau latéral à droite avec les deux liens et transforme le burger en croix par une courte rotation. Un second clic referme le panneau et rétablit le burger.

Le seuil de 1 024 px laisse la place au nom du site et aux liens côte à côte. Utiliser un bouton avec un libellé accessible et `aria-expanded`. Prévoir une cible tactile d’au moins 44 px, un focus visible, la fermeture à la touche `Échap` avec retour du focus au bouton et une transition adaptée à la préférence de mouvement réduit.

**Critères d’acceptation.** Les deux liens sont accessibles au toucher et au clavier sous 1 024 px et restent visibles à partir de ce seuil. Le menu fermé ne contient aucun lien accessible au Tab et Échap restitue le focus.

### 2. Prompt

**Prompt de reproduction**

```text
Étape 2 — Navbar

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars du layout de l’étape 1. Prends pour référence l’en-tête des trois maquettes docs/maquette/home-mobile.html, docs/maquette/home-tablette.html et docs/maquette/home-desktop.html.

Crée components/Navbar.tsx et branche-le dans l’en-tête commun. Le lien du site revient à /. Le menu contient « Personnage » vers /personnage et « Livre » vers /livre. Utilise next/link. Si les deux pages n’existent pas encore, crée des points d’entrée provisoires avec un titre uniquement. Les étapes 4 et 6 implémenteront leur contenu.

1. Sous 1 024 px, mets le bouton Menu à droite. Au clic, affiche un panneau ancré sous le bouton et aligné à droite, dans la largeur de la fenêtre. Transforme les trois traits du burger en croix à l’ouverture. Ferme au second clic, à la sélection d’un lien, quand le focus quitte la navigation ou à Échap. À Échap, replace le focus sur le bouton.

2. À partir de 1 024 px, masque le bouton et affiche les deux liens directement à droite. Réinitialise l’état d’ouverture lors du passage en disposition ordinateur. Lors du retour à une largeur inférieure, le panneau est fermé.

3. Utilise un <nav> nommé, une liste de liens et un <button> natif avec aria-controls, aria-expanded et un libellé qui change selon l’état. Le panneau fermé est hors de l’ordre de tabulation. Prévois des cibles d’au moins 44 px, un focus visible et la désactivation de l’animation lorsque prefers-reduced-motion est actif. Réserve l’onglet actif à l’étape 9.

Contrôle à 320, 768, 1 023, 1 024 et 1 280 px. Teste Tab, Entrée et Échap, la fermeture sur un lien, le retour du focus, le changement de largeur après ouverture et les cibles au toucher.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Formulation préparée à l’époque</summary>

> Réalise la navbar à partir des maquettes. Affiche les liens Personnage (`/personnage`) et Livre (`/livre`) sur ordinateur. Sur mobile et tablette, ouvre le menu depuis le côté droit au clic sur le burger. Fais pivoter l’icône pour former une croix à l’ouverture, puis rétablis le burger à la fermeture. Réserve le lien Aléatoire à la V2.

</details>

### 3. Analyse du résultat

La [navbar](components/Navbar.tsx) conserve les deux liens et le panneau des maquettes. Le bouton natif, son libellé et `aria-expanded` rendent son état perceptible. La fermeture avec Échap restitue le focus au bouton. Le passage au format ordinateur réinitialise l’état du panneau pour éviter qu’il reste ouvert lors du retour au format mobile.

### 4. Vérification

- [ ] Vérifier les deux liens à 320, 768 et 1 280 px, puis contrôler le passage du burger aux liens visibles à 1 024 px.
- [ ] Sur mobile et tablette, ouvrir le panneau, vérifier la croix, puis fermer le panneau et vérifier le retour du burger.
- [x] Tester `Tab`, `Entrée` et `Échap`, le libellé du bouton, le focus visible et la préférence de mouvement réduit. Vérifié le 19 décembre dans Chrome.

## Entrée 3 — Carte personnage

### 1. Spécification

Créer le composant réutilisable `PersonnageCard` d’après la [maquette de la carte personnage](docs/maquette/card%20personnage.html). La carte affiche le portrait encadré fourni par l’API, le nom en dessous, puis le compteur de répliques. Le compteur provient des données API utilisées pour le listing. Afficher « 1 réplique » au singulier et « répliques » avec les autres nombres.

Toute la carte est un lien vers `/personnage/<nom encodé>`. Elle s’adapte à la largeur attribuée par le listing sur chacun des trois formats. Le parent définit le point de rupture et le nombre de cartes par ligne. Le portrait conserve un cadre carré lorsque le portrait charge ou est remplacé par une silhouette. Les noms longs restent lisibles sur plusieurs lignes et le focus du lien est visible.

**Critères d’acceptation.** La carte garde la même largeur avec ou sans image, les libellés de compteurs sont justes et le lien est activable au clavier même avec un nom long ou accentué.

### 2. Prompt

**Prompt de reproduction**

```text
Étape 3 — Carte personnage

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars du layout et de la navigation des étapes 1 et 2. Prends comme référence docs/maquette/card personnage.html et la charte du projet. Travaille sur la carte réutilisable. L’étape 4 fournira la liste et ses données.

Crée components/PersonnageCard.tsx et components/PersonnagePortrait.tsx. La carte reçoit un nom de référence et un compteur typés, avec une option pour l’employer comme aperçu sur l’accueil. Le parent détermine le nombre de cartes par ligne.

1. Affiche dans l’ordre un portrait carré encadré, le nom et le compteur. Garde des dimensions stables en attente de l’image, laisse les noms longs revenir à la ligne et utilise « 1 réplique », « 0 répliques » et « n répliques ». Si le total est indisponible, affiche un libellé distinct de zéro. Les couleurs, les cadres et le traitement des titres suivent la charte.

2. Transforme la carte entière en un lien Next.js vers /personnage/<nom encodé>. Utilise encodeURIComponent sur le nom de référence pour conserver accents, espaces et apostrophes. Le nom visible identifie le lien. Garde le focus visible et un niveau de titre adapté à l’emplacement de la carte.

3. Charge le portrait à partir de https://kaamelott.chaudie.re/api/personnage/<nom encodé>/pic avec next/image. Autorise uniquement ce chemin distant dans la configuration des images. Renseigne sizes, charge les images hors écran à la demande et montre une silhouette stable si le portrait échoue. Utilise alt="" quand l’image répète le nom visible.

Contrôle le rendu à 320, 768 et 1 280 px avec un nom long, un nom accentué, un nom contenant une apostrophe, zéro, un, plusieurs résultats et un portrait inaccessible. Vérifie le clic et l’activation du lien par Entrée. L’ouverture effective de la fiche sera vérifiée à l’étape 5 si la route de détail est encore absente.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Formulation préparée à l’époque</summary>

> Crée la carte réutilisable du listing en reprenant `card personnage.html`. Affiche le portrait de l’API, le nom et le nombre de répliques du personnage dans cet ordre. Rends la carte entière cliquable vers `/personnage/<slug>`.

</details>

### 3. Analyse du résultat

La [carte](components/PersonnageCard.tsx) reprend le portrait encadré, le nom et le compteur de la maquette. L’image et son remplacement sont gérés par [PersonnagePortrait](components/PersonnagePortrait.tsx), réutilisé sur les fiches. Le lien et le portrait sont construits à partir du même nom de référence encodé, ce qui conserve les caractères du nom transmis par l’API.

### 4. Vérification

- [ ] Vérifier le portrait, le nom et le compteur sur les trois formats, y compris au singulier et avec un nom long.
- [ ] Vérifier le visuel de remplacement d’un portrait indisponible et le maintien de la mise en page.
- [ ] Ouvrir la fiche en cliquant sur la carte et en appuyant sur `Entrée` lorsqu’elle a le focus.

## Entrée 4 — Liste des personnages (V1)

### 1. Spécification

La spécification reprend le [cahier des charges](docs/cahier-des-charges.md) et les maquettes du listing. Elle sert de référence pour l’intégration de la page.

**Objectif.** Permettre au visiteur de parcourir la liste des personnages pour lesquels l’API fournit des répliques et d’ouvrir leur fiche. La route `/personnage` affiche les noms dans l’ordre alphabétique français, avec une seule carte par personnage. Le listing réutilise la carte de l’entrée 3, avec son portrait, son nom, son compteur de répliques et son lien vers `/personnage/<nom encodé>`.

**Comportement responsive**

| Format                           | Disposition                                 | Maquette                                                        |
| -------------------------------- | ------------------------------------------- | --------------------------------------------------------------- |
| Mobile, moins de 768 px          | Deux cartes par ligne et menu repliable.    | [Maquette mobile](docs/maquette/listing-personnage-mobile.html)      |
| Tablette, de 768 à 1 023 px      | Trois cartes par ligne et menu repliable.   | [Maquette tablette](docs/maquette/listing-personnage-tablette.html)  |
| Ordinateur, à partir de 1 024 px | Cinq cartes par ligne et navigation visible. | [Maquette ordinateur](docs/maquette/listing-personnage-desktop.html) |

À 768 px, la largeur supplémentaire permet une troisième carte. À 1 024 px, cinq cartes tiennent dans le conteneur tout en préservant l’espace nécessaire aux portraits et aux noms longs.

**Contraintes**

- Reprendre l’en-tête « Personnages » et les cartes encadrées des maquettes. Appliquer le fond parchemin `#E8DCC4`, le texte `#2C221E`, les titres bordeaux `#6E1E1E` et les bordures dorées `#C5A059`. Utiliser Uncial Antiqua pour le titre de page et Lora pour les noms et le texte courant. [Charte graphique](docs/maquette/charte%20grahique.md)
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

**Prompt de reproduction**

```text
Étape 4 — Liste des personnages

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars du layout, du menu et de la carte des étapes 1 à 3. Lis les trois fichiers docs/maquette/listing-personnage-mobile.html, docs/maquette/listing-personnage-tablette.html et docs/maquette/listing-personnage-desktop.html. Reprends le cadre et la hiérarchie. Les nombres de cartes à appliquer sont précisés ci-dessous.

Implémente app/personnage/page.tsx, une liste de cartes réutilisable dans components/ et les services de données dans lib/repliques.ts et lib/personnages.ts. La route /personnage présente un h1 « Les personnages », un titre et une description de page, puis une liste sémantique.

1. Appelle GET https://kaamelott.chaudie.re/api/all côté serveur avec fetch(). Vérifie le succès HTTP puis le JSON reçu comme unknown. Exige status: 1 et un tableau citation dont chaque élément fournit un texte citation non vide. Normalise infos.personnage et infos.episode en chaînes ou null et infos.saison en numéro de livre I à VI ou null. Exporte le modèle interne Replique avec texte, personnage, episode et livre. Prévois un délai d’expiration de la requête et traite les réponses invalides comme des erreurs.

2. Construis un index des noms non vides de infos.personnage. Garde une carte par nom de référence, compte les répliques du personnage et trie en ordre alphabétique français. Active Cache Components selon la version installée et partage la réponse validée avec « use cache » et cacheLife("hours"). Utilise la carte de l’étape 3 pour le portrait et le lien /personnage/<nom encodé>.

3. Utilise Flexbox avec retour à la ligne. Affiche deux cartes par ligne sous 768 px, trois de 768 à 1 023 px et cinq à partir de 1 024 px. Ces seuils laissent la place aux noms et aux portraits. Garde la liste alphabétique de la V1 sans champs de recherche ou filtres de groupe.

4. Rends le titre immédiatement et place le chargement serveur sous une limite Suspense afin que la compilation puisse prérendre le cadre sans dépendre de l’API. Distingue l’attente, une liste valide vide et une erreur réseau ou de format. Pour l’erreur, propose « Réessayer ». Le chargement progressif des cartes sera introduit à l’étape 9.

Vérifie les compteurs d’après /all, l’ordre, les doublons, les portraits de remplacement et les adresses de fiches. Simule un délai, une liste vide, un HTTP en échec et du JSON invalide. Contrôle 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px, le clavier et le zoom à 200 %.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Demandes consignées pendant le projet</summary>

> ok commençont par la page personnages (celle qui liste tous les personnages). On reprend les maquettes. si tu as des questions tu n'hésite pas.

</details>

### 3. Analyse du résultat

La lecture du [listing actuel](app/personnage/page.tsx) permet de relever les écarts à traiter pendant l’intégration des maquettes.

| Élément observé                                                                                       | Décision                                                                             | Justification                                                                                                          |
| ----------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| La page construit les liens et les URL de portraits à partir du nom renvoyé par l’API.                | Conserver le principe.                                                               | La carte associe déjà le nom affiché au portrait et à la fiche du même personnage.                                     |
| Le prototype déclare la route `/personnage` et construit le lien de détail avec le nom du personnage. | Garder `/personnage` et utiliser la carte de l’entrée 3 pour le lien et le compteur. | La carte centralise l’affichage et la navigation vers `/personnage/<nom encodé>`.                                            |
| Le prototype appelle `GET /personnage/all` et affiche les noms dans l’ordre reçu.                     | Adapter la récupération des données.                                                 | Le cahier prévoit un index trié construit à partir des répliques de `GET /all`, avec validation et cache côté serveur. |
| Le code et les maquettes emploient une grille CSS.                                                    | Reproduire les dispositions 2, 3 et 5 cartes par ligne avec Flexbox.                 | Le cahier prescrit Flexbox pour les listes de cartes.                                                                  |
| Les maquettes montrent des portraits illustrés, une recherche et des filtres.                         | Utiliser les portraits de l’API et réserver la recherche et les filtres à la V2.     | La V1 permet de parcourir directement la liste alphabétique.                                                           |

### 4. Vérification

La comparaison des trois fichiers HTML, du cahier des charges et du code du listing a été effectuée. Les vérifications suivantes portent sur la page après intégration.

- [ ] Comparer la page aux trois maquettes à 320, 768 et 1 280 px. Vérifier les changements de disposition autour de 768 et 1 024 px et l’absence de défilement horizontal jusqu’à 1 920 px.
- [ ] Vérifier l’ordre des noms, l’absence de doublons, la correspondance des portraits, l’exactitude des compteurs et les liens vers les fiches. Tester une image indisponible et un nom avec accent, espace ou apostrophe.
- [ ] Parcourir la page avec `Tab` et `Entrée`, vérifier le focus et la lisibilité à 200 % de zoom, puis tester le menu et l’ouverture d’une fiche sur un téléphone.
- [ ] Simuler une réponse lente, une liste vide et un échec de l’API. Vérifier le bouton de reprise ainsi que la réutilisation de la liste mise en cache.
- [x] Exécuter `npm run lint` et `npm run build`, puis relever les scores Lighthouse mobile et EcoIndex sur la version compilée. [Mesures du 19 décembre](README.md#audit-du-19-décembre-2026)

## Entrée 5 — Fiche personnage (V1)

### 1. Spécification

La spécification s’appuie sur le [cahier des charges](docs/cahier-des-charges.md), les trois maquettes de la fiche et le [récapitulatif des étapes 1 à 4](docs/recap-etapes-1-a-4.md). La fiche prolonge la navigation depuis `PersonnageList` et les cartes du listing.

**Objectif.** Sur `/personnage/[nom]`, afficher le portrait et le nom du personnage sélectionné, puis toutes ses répliques, regroupées par livre dans l’ordre I à VI. Le bandeau indique le nombre de livres représentés et le nombre total de répliques. Chaque section affiche le titre du livre et son nombre de répliques. Le lien « Tous les personnages » ramène à `/personnage` sur les trois formats.

**Comportement responsive**

| Format                           | Disposition                                                                                                                | Maquette                                                       |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Mobile, moins de 768 px          | Portrait encadré de 80 px à côté du nom et des compteurs. Lien de retour sous le bandeau. Une carte de réplique par ligne. | [Maquette mobile](docs/maquette/personnage-detail-mobile.html)      |
| Tablette, de 768 à 1 023 px      | Portrait de 96 px à côté des informations, retour à droite du bandeau et deux cartes par ligne.                            | [Maquette tablette](docs/maquette/personnage-detail-tablette.html)  |
| Ordinateur, à partir de 1 024 px | Bandeau et sections centrés dans une largeur maximale, portrait de 112 px, retour à droite et deux cartes par ligne.       | [Maquette ordinateur](docs/maquette/personnage-detail-desktop.html) |

**Contraintes**

- Utiliser le layout commun et Tailwind CSS v4 en mobile-first. Reproduire les rangées de cartes avec Flexbox et retour à la ligne. Appliquer le fond parchemin, les titres bordeaux en Uncial Antiqua, le texte en Lora et le double encadrement doré et bordeaux des cartes. [Charte graphique](docs/maquette/charte%20grahique.md)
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

**Prompt de reproduction**

```text
Étape 5 — Fiche personnage

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars du listing de l’étape 4. Utilise les trois maquettes docs/maquette/personnage-detail-mobile.html, docs/maquette/personnage-detail-tablette.html et docs/maquette/personnage-detail-desktop.html et réutilise le portrait de l’étape 3.

Implémente app/personnage/[nom]/page.tsx et ses états d’erreur et de fiche introuvable. Laisse la route gérer les paramètres et generateMetadata, et place le bandeau, les groupes et CarteReplique dans components/. Réutilise les services de lib/.

1. Utilise le nom de référence transmis par le listing. Gère le paramètre de route selon la version installée de Next.js et encode le nom dans GET https://kaamelott.chaudie.re/api/all/personnage/<nom encodé>. Vérifie les noms avec espaces, accents et apostrophes. Réutilise la validation de Replique, distingue une preuve que le personnage est inconnu d’un échec API et mets en cache chaque personnage avec cacheLife("hours").

2. Affiche le portrait, le nom, les compteurs de livres distincts reconnus et de répliques, puis « Tous les personnages » vers /personnage. Groupe les citations par livre dans l’ordre I à VI, puis sous « Livre non renseigné » si nécessaire. Conserve l’ordre source au sein du groupe et calcule les compteurs sur toutes les répliques validées.

3. Crée CarteReplique avec le double cadre, le texte entre guillemets français et les métadonnées lisibles, avec un libellé si l’épisode manque. Utilise un blockquote et un contrôle natif « Voir plus » pour les textes longs afin de rendre la citation intégrale consultable au clavier. Structure la fiche avec un h1 et un h2 par groupe.

4. Sous 768 px, utilise un portrait de 80 px, le retour sous le bandeau et une carte par ligne. Dès 768 px, place le retour à droite et mets deux cartes par ligne avec Flexbox. Le portrait fait 96 px en tablette et 112 px dès 1 024 px, dans le conteneur commun. Réserve la place du portrait et du bandeau pendant la réponse. Distingue réponse vide, fiche introuvable et échec de récupération, avec une reprise lorsqu’elle peut aboutir.

Depuis le listing et l’URL directe, vérifie Perceval et un nom composé ou accentué. Compare les répliques et les totaux à l’API. Simule l’attente, une liste vide, un nom inconnu et une panne. Contrôle 320, 768 et 1 280 px, le retour, le dépliage au clavier et le zoom à 200 %.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Demandes consignées pendant le projet</summary>

> récupère les .md dans docs (attention j'ai rajouté un recap)
>
> On va écrire l'étape 5 pour AI_LOG.md, toujours dans même structure et exigence.
>
> l'étape 5 concerne la page d'un personne en détail. sert toi des maquettes personnages détails dans les 3 formats et toujours connecté avec l'api

Demande de refactorisation.

> Extraire le composant `CarteReplique` dans `components/CarteReplique.tsx` pour rendre le code plus lisible, puis l’appeler depuis `app/personnage/[nom]/page.tsx`.

</details>

### 3. Analyse du résultat

La lecture du [prototype de fiche](app/personnage/%5Bnom%5D/page.tsx) permet de préparer les décisions suivantes. L’analyse du rendu sera complétée après l’intégration.

| Élément observé                                                                                                       | Décision                                                                                                                          | Justification                                                                                                                                                                             |
| --------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Le prototype utilise déjà la route dynamique, le retour vers `/personnage` et l’endpoint de répliques par personnage. | Conserver ce parcours et le nom transmis par la carte.                                                                            | La fiche s’ouvre depuis le listing et peut être consultée par son URL.                                                                                                                    |
| Le titre et le lien précèdent les citations. Le bandeau, le portrait et les compteurs des maquettes sont absents.     | Intégrer le bandeau et ses compteurs à partir des données. Utiliser le portrait distant et ajouter le retour dans le flux mobile. | Le nom, le portrait et le retour identifient la fiche et permettent de poursuivre la navigation. Les descriptifs et chiffres illustratifs de Perceval servent d’exemples de mise en page. |
| La page utilise une grille qui passe à deux cartes à 1 024 px.                                                        | Passer à deux cartes dès 768 px avec Flexbox.                                                                                     | Les maquettes tablette et ordinateur et le cahier des charges prévoient deux cartes par ligne.                                                                                            |
| Les livres suivent l’ordre d’arrivée des données et la réponse est typée directement dans la page.                    | Normaliser, valider, trier et mettre en cache dans la couche de données.                                                          | Le classement dépend du numéro de livre et la page reçoit des données validées.                                                                                                           |
| Le prototype appelle `notFound()` pour toute réponse JSON qui ne correspond pas à la forme attendue.                  | Distinguer une fiche introuvable d’une erreur de service ou de format.                                                            | Le visiteur peut réessayer lorsque la récupération échoue.                                                                                                                                |
| Les maquettes illustrent un bouton de lecture et un dépliage de citation longue.                                      | Appliquer le périmètre V1 et afficher le texte intégral dans la carte.                                                            | Le cahier des charges réserve le lecteur audio à la V2. Le texte complet reste accessible dans le flux de lecture.                                                                        |

Le rendu de la carte, le cadre décoratif et l’ouverture des répliques longues sont réunis dans [CarteReplique.tsx](components/CarteReplique.tsx). La [fiche personnage](app/personnage/%5Bnom%5D/page.tsx) importe le composant et lui transmet chaque réplique du livre en cours.

### 4. Vérification

Les trois maquettes HTML, le cahier des charges, le récapitulatif et le prototype ont été comparés. Les contrôles suivants portent sur la fiche après intégration.

- [ ] Comparer la fiche aux trois maquettes à 320, 768 et 1 280 px. Contrôler les seuils à 767, 768, 1 023 et 1 024 px, l’absence de défilement horizontal jusqu’à 1 920 px et la lisibilité à 200 % de zoom, notamment avec un nom long et une réplique longue.
- [ ] Vérifier sur l’API réelle la fiche de Perceval puis celle d’un personnage dont le nom contient un accent, un espace ou une apostrophe. Comparer les répliques, les compteurs, le portrait et l’ordre des livres aux données reçues. Tester aussi les métadonnées manquantes et l’indisponibilité du portrait.
- [ ] Simuler le chargement lent, la liste vide, un personnage introuvable, une erreur HTTP, un `status: 0` et un JSON mal formé. Vérifier la reprise après erreur et la réutilisation du cache par personnage.
- [ ] Tester le parcours carte → fiche → listing avec `Tab` et `Entrée`, le focus visible et le retour au toucher sur un téléphone. Vérifier la hiérarchie des titres, les contrastes et les métadonnées de la fiche.
- [x] Exécuter `npm run lint` et `npm run build`, puis relever les scores Lighthouse mobile et EcoIndex sur la version compilée. [Mesures du 19 décembre](README.md#audit-du-19-décembre-2026)

## Entrée 6 — Liste des livres (V1)

### 1. Spécification

La spécification s’appuie sur le [cahier des charges](docs/cahier-des-charges.md), la [charte graphique](docs/maquette/charte%20grahique.md) et les maquettes relevées ci-dessous.

**Objectif.** Depuis le lien « Livre » de la navigation, la page `/livre` présente les six livres de Kaamelott dans l’ordre I à VI. L’en-tête « Livres » indique que les répliques sont classées par livre et par personnage. Chaque carte présente le numéro en chiffres romains dans un médaillon, le titre du livre et le nombre de répliques disponibles dans l’API. Toute la carte ouvre la fiche correspondante, de `/livre/1` à `/livre/6`.

**Comportement responsive**

| Format                           | Disposition                                                                         | Maquette                                                                     |
| -------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Mobile, moins de 768 px          | Deux cartes par ligne et navigation repliable.                                      | [Maquette mobile](docs/maquette/livre-mobile.html)                                |
| Tablette, de 768 à 1 023 px      | Trois cartes par ligne et navigation repliable, conformément au cahier des charges. | [Maquette tablette](docs/maquette/livres-tablette.html), qui montre deux colonnes |
| Ordinateur, à partir de 1 024 px | Six cartes sur une ligne et liens visibles dans l’en-tête.                          | [Maquette ordinateur](docs/maquette/livres-desktop.html)                          |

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

### 2. Prompt

**Prompt de reproduction**

```text
Étape 6 — Liste des livres

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars du layout, du menu, du type Replique et du service GET /all mis en place précédemment. Utilise docs/maquette/livre-mobile.html, docs/maquette/livres-tablette.html et docs/maquette/livres-desktop.html. Le nombre de cartes à appliquer est 2/3/6, même si la maquette tablette en illustre deux par ligne.

Implémente app/livre/page.tsx avec des métadonnées et le h1 « Livres ». Garde le catalogue typé des six livres dans lib/livres.ts. Crée une liste et une carte réutilisables dans components/ pour permettre leur réemploi sur l’accueil.

1. Affiche les six livres dans l’ordre I à VI avec leur médaillon en chiffres romains, leur titre et leur compteur de répliques. Reprends le double encadrement de la charte. Chaque carte est un lien Next.js vers /livre/<numéro de 1 à 6>. Les routes de détail sont traitées à l’étape 7.

2. Réutilise la réponse validée de GET https://kaamelott.chaudie.re/api/all pour compter côté serveur les citations rattachées à chaque livre via infos.saison. Partage le cache du service existant et écarte les numéros non reconnus du comptage. Le compteur affiche « 0 répliques » seulement lorsque la réponse valide établit ce total. Accorde « 1 réplique » au singulier.

3. Affiche immédiatement les six titres et liens pendant le chargement des compteurs. En cas d’échec de l’API, garde les cartes consultables, indique que les compteurs sont indisponibles et propose « Réessayer ». Reprends les médaillons plutôt que d’utiliser des illustrations distantes de démonstration.

4. Utilise une liste sémantique et Flexbox avec retour à la ligne. Garde deux cartes par ligne sous 768 px, trois dès 768 px et six dès 1 024 px. Réserve assez de largeur pour que le titre et le compteur restent lisibles. Le titre libelle le lien, le médaillon redondant est décoratif et le focus reste visible.

Vérifie les six titres et les liens numériques, les compteurs calculés à partir de /all, un livre vide et un échec réseau. Contrôle 320, 767, 768, 1 023, 1 024 et 1 920 px, le zoom à 200 % et l’activation d’une carte par Entrée.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Demandes consignées pendant le projet</summary>

> A présent rédige dans AI_LOG.md l'étape 6 qui est la création de la page Livre contenant la liste des livres disponibles. Maquette : livre-desktop.html, livre-tablette.html, livre-mobile.html

> j'ai mis à jour la maquette livre-mobile.html

> a présent fait le code en suivant cette étape 6 présent dans AI_LOG.md

</details>

### 3. Analyse du résultat

La liste a été intégrée dans la copie de travail.

| Élément observé                                                                                                                                         | Décision                                                                                         | Justification                                                                                       |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------- |
| La maquette mobile présente l’en-tête « Livres » et six cartes du Livre I au Livre VI sur deux colonnes.                                                | Reprendre cette disposition, les médaillons en chiffres romains et le double cadre.              | La maquette dédiée fournit la référence visuelle du catalogue à moins de 768 px.                    |
| La maquette tablette affiche deux colonnes. Le cahier des charges prévoit une disposition 2/3/6.                                                        | Afficher trois colonnes dès 768 px et six dès 1 024 px.                                          | Les seuils et le nombre de cartes suivent les exigences de la V1.                                   |
| Les cartes des maquettes pointent vers des ancres et présentent des chiffres d’exemple.                                                                 | Générer les liens numériques et calculer les compteurs à partir des répliques de l’API.          | Le numéro identifie la fiche et les compteurs reflètent les données consultables.                   |
| La navigation du projet EPSI contient déjà le lien « Livre » vers `/livre`. L’arborescence consultée ne contient pas encore la route.                   | Créer la page de listing à cette adresse. Préparer les liens des cartes vers les futures fiches. | Le parcours part de la navigation existante. Les répliques par livre relèvent de la page de détail. |
| Le cahier des charges prévoit des visuels fournis séparément. Le dossier `public/` du projet EPSI ne contient pas les six visuels lors de la relecture. | Reprendre les médaillons numérotés des maquettes pour garder les cartes identifiables.           | Les cartes disposent dès le départ d’un repère visuel stable par livre.                             |

### 4. Vérification

La page réutilise le même composant de liste que la section « Les Six Livres » de l’accueil. Les six cartes sont visibles pendant le chargement et restent accessibles si la récupération des compteurs échoue. Le service calcule les compteurs d’après les données validées de `GET /all`, avec le convertisseur de saisons des fiches personnage.

Les contrôles suivants combinent les essais effectués et les vérifications encore à mener.

- [ ] Vérifier les dispositions à 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px, puis la lisibilité à 200 % de zoom et l’absence de défilement horizontal.
- [ ] Vérifier les six titres, leur ordre, les médaillons et les liens depuis la navigation et les cartes. Parcourir le listing avec `Tab` et `Entrée`, puis tester l’ouverture d’une fiche sur téléphone lorsque la route de détail est disponible.
- [ ] Comparer les compteurs au regroupement des répliques de `GET /all`. Tester le singulier, un livre sans répliques, une réponse invalide et une erreur réseau. Vérifier la reprise après erreur et la réutilisation du cache.
- [x] Exécuter `npm run lint` et `npm run build` sur la copie de travail.
- [x] Relever les scores Lighthouse mobile et EcoIndex sur la version compilée. [Mesures du 19 décembre](README.md#audit-du-19-décembre-2026)

**Résultats d’intégration.** En production locale, Chrome a affiché deux cartes à 320 et 767 px, trois à 768 et 1 023 px, puis six à 1 024, 1 280 et 1 920 px. Les rangées ont gardé une hauteur cohérente et la page n’a pas débordé horizontalement aux largeurs testées, y compris à 160 px de largeur utile.

Le service simulé a permis de vérifier les compteurs au singulier et au pluriel, les livres à zéro réplique, l’exclusion des saisons non reconnues, les erreurs HTTP et API, le nouvel essai et le cache. Les six adresses des fiches, le focus au clavier et la réutilisation des cartes sur l’accueil ont été contrôlés.

Lors de cette première vérification, la résolution DNS de l’API distante a échoué. Les compteurs réels, la navigation jusqu’aux fiches de détail, le zoom natif à 200 %, le contrôle tactile et les audits ont été traités lors des vérifications ultérieures.

La vérification sur une copie du dépôt EPSI a aussi nécessité de corriger un conflit de noms dans un ancien composant de listing, de calculer en cache l’année du pied de page et d’échapper les apostrophes signalées par le lint. Ces corrections sont comprises dans le patch.

## Entrée 7 — Fiche livre (V1)

### 1. Spécification

La fiche prolonge la liste des livres et applique le [cahier des charges](docs/cahier-des-charges.md) et la [charte graphique](docs/maquette/charte%20grahique.md).

**Objectif.** Sur `/livre/[numero]`, afficher le titre du livre sélectionné et toutes les répliques que l’API lui associe. Grouper les répliques par personnage et trier les groupes par ordre alphabétique français, en tenant compte des accents. À l’intérieur d’un groupe, conserver l’ordre renvoyé par l’API. Le bandeau affiche le nombre de personnages identifiés et le nombre total de répliques. Chaque groupe présente le portrait, le nom du personnage et son nombre de répliques. Le lien « Tous les livres » retourne à `/livre`.

**Comportement responsive**

| Format                           | Disposition                                                                                                                                         | Maquette                                                  |
| -------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Mobile, moins de 768 px          | Bandeau empilé, retour sous les compteurs, portraits ronds de 48 px et une carte de réplique par ligne.                                             | [Maquette mobile](docs/maquette/livre-detail-mobile.html)      |
| Tablette, de 768 à 1 023 px      | Retour à droite du bandeau, portraits ronds de 56 px et deux cartes par ligne dans chaque groupe.                                                   | [Maquette tablette](docs/maquette/livre-detail-tablette.html)  |
| Ordinateur, à partir de 1 024 px | Bandeau et groupes centrés dans la largeur du layout commun, portraits ronds de 64 px et deux cartes par ligne avec les espacements de la maquette. | [Maquette ordinateur](docs/maquette/livre-detail-desktop.html) |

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

### 2. Prompt

**Prompt de reproduction**

```text
Étape 7 — Fiche livre

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars de /livre, du catalogue typé et des composants CarteReplique et PersonnagePortrait. Reprends docs/maquette/livre-detail-mobile.html, docs/maquette/livre-detail-tablette.html et docs/maquette/livre-detail-desktop.html.

Implémente app/livre/[numero]/page.tsx, ses métadonnées, son état introuvable et son état d’erreur. Accepte les segments exacts de 1 à 6 d’après le catalogue. Le bandeau affiche le titre, les nombres de personnages et de répliques, et « Tous les livres » vers /livre.

1. Appelle GET https://kaamelott.chaudie.re/api/all/livre/<numéro> côté serveur. Réutilise la validation des répliques dans lib/repliques.ts, mets en cache avec cacheLife("hours") par numéro, rattache au livre demandé une citation dont la saison manque et signale une réponse contradictoire qui indique un autre livre.

2. Trie les groupes par nom avec une collation française et conserve l’ordre renvoyé par l’API à l’intérieur de chaque groupe. Place « Personnage non renseigné » en dernier. Ces citations comptent dans le nombre de répliques, tandis que le compteur de personnages compte uniquement les noms identifiés. Calcule aussi le total de chaque groupe.

3. Utilise un h1, un h2 par groupe, PersonnagePortrait en médaillon et CarteReplique pour le texte et les métadonnées. Préserve le nom de référence dans les URL de portraits et le visuel de remplacement. En mobile, place le retour sous le bandeau, affiche des médaillons de 48 px et une carte par ligne. Dès 768 px, place le retour à droite et deux cartes par ligne avec Flexbox. Prévois des médaillons de 56 px en tablette et 64 px dès 1 024 px.

4. Garde le bandeau et le lien de retour accessibles pendant le chargement. Distingue un livre valide sans répliques, une adresse invalide et un échec API avec une reprise. Un livre valide vide garde son titre et affiche un message explicite.

Teste les six URL et le parcours depuis /livre. Contrôle /livre/0, /livre/7 et /livre/abc. Compare au moins deux livres et leurs compteurs avec l’API et simule un JSON invalide, un personnage manquant et un portrait indisponible. Vérifie le retour, le dépliage au clavier et la disposition à 320, 767, 768, 1 023, 1 024 et 1 280 px, puis au zoom à 200 %.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Demandes consignées pendant le projet</summary>

> Bien a présent rédaction de l'étape 6 dans AI_LOG.md
>
> il s'agit de la page livre détail qui répertorie tous les répliques présent dans ce livre trié par personnage.
>
> reprend les maquette livre-detail-desktop.html, livre-detail-tablette.html, livre-detail-mobile.html

</details>

### 3. Analyse du résultat

La fiche est spécifiée. Les choix ci-dessous seront vérifiés lors de l’intégration.

| Élément observé                                                                      | Décision                                                                                                                                           | Justification                                                                        |
| ------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Les trois maquettes décrivent le Livre I et illustrent trois groupes de personnages. | Construire le même écran pour les six livres et calculer les titres, les groupes et les compteurs à partir du livre sélectionné et de ses données. | Les chiffres des maquettes illustrent la mise en page.                               |
| Le lien de retour figure dans les maquettes tablette et ordinateur.                  | Garder le lien « Tous les livres » à droite à partir de 768 px et le placer sous le bandeau sur mobile.                                            | Le cahier des charges prévoit un retour vers le catalogue.                           |
| Les maquettes montrent des portraits ronds et des cartes à double cadre.             | Adapter le rendu de `PersonnagePortrait` et réutiliser `CarteReplique`.                                                                            | Les composants existants gèrent déjà les portraits indisponibles et le texte long.   |
| Le catalogue lie les cartes à des URL numériques.                                    | Faire correspondre la route dynamique au catalogue et réserver une entrée de cache à chaque numéro de livre.                                       | Les liens existants mènent à la fiche du bon livre, y compris après un accès direct. |

### 4. Vérification

- [ ] Ouvrir les six fiches depuis le catalogue puis par URL directe. Vérifier le retour vers `/livre`, ainsi que les adresses invalides `/livre/0`, `/livre/7` et `/livre/abc`.
- [ ] Comparer les répliques et les compteurs aux réponses de l’API pour au moins deux livres. Vérifier les noms accentués, une apostrophe, un personnage non renseigné, un épisode manquant et un portrait indisponible.
- [ ] Comparer la fiche aux trois maquettes à 320, 768 et 1 280 px. Contrôler les ruptures à 767/768 et 1 023/1 024 px, l’absence de débordement jusqu’à 1 920 px et la lisibilité à 200 % de zoom.
- [ ] Simuler le chargement, une liste vide, une erreur HTTP, un `status: 0` et un JSON invalide. Vérifier la reprise et la séparation des données en cache entre deux livres.
- [ ] Tester le parcours clavier de la carte au retour, le focus et le dépliage des citations longues. Vérifier le titre et la description de la fiche, puis exécuter `npm run lint` et `npm run build`.

## Entrée 8 — Page d’accueil (V1)

### 1. Spécification

**Objectif.** Transformer `/` en page d’accueil des Répliques de la Table Ronde. Dans l’ordre de lecture, la page présente le bandeau illustré et la « Réplique du moment », un aperçu des personnages, les « Extraits de la semaine » et les six livres. Les boutons « Par personnage » et « Par livre » ouvrent les catalogues `/personnage` et `/livre`. Les cartes ouvrent les fiches existantes sous `/personnage/[nom]` et `/livre/[numero]`.

**Comportement responsive**

| Format                           | Bandeau                                                                                            | Personnages et livres   | Extraits                                | Maquette                                          |
| -------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------- | --------------------------------------- | ------------------------------------------------- |
| Mobile, moins de 768 px          | Image en premier, titre et texte ensuite, boutons pleine largeur empilés, puis réplique du moment. | Deux cartes par ligne.  | Arthur et Karadoc, une carte par ligne. | [Maquette mobile](docs/maquette/home-mobile.html)      |
| Tablette, de 768 à 1 023 px      | Une colonne. Présentation et boutons avant l’image et le bloc de citation.                         | Trois cartes par ligne. | Trois extraits, une carte par ligne.    | [Maquette tablette](docs/maquette/home-tablette.html)  |
| Ordinateur, à partir de 1 024 px | Deux colonnes. Présentation et boutons à gauche, image encadrée puis citation à droite.            | Six cartes par ligne.   | Trois extraits côte à côte.             | [Maquette ordinateur](docs/maquette/home-desktop.html) |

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

### 2. Prompt

**Prompt de reproduction**

```text
Étape 8 — Page d’accueil

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars des cinq routes et des composants déjà livrés. Utilise docs/maquette/home-mobile.html, docs/maquette/home-tablette.html et docs/maquette/home-desktop.html et le visuel public/header-home-kaamelott-replique.webp.

Fais assembler dans app/page.tsx le bandeau, la réplique du moment, l’aperçu des personnages, les extraits et les six livres. Définis les métadonnées de l’accueil. Place chaque composant dans son fichier sous components/ et les sélections éditoriales typées dans lib/accueil.ts.

1. Dans AccueilBandeau, affiche « Les Répliques de la Table Ronde » avec le texte des maquettes et les boutons « Par personnage » et « Par livre ». Utilise next/link vers /personnage et /livre. Le WebP est servi avec next/image, un alt décrivant la Table Ronde, un cadre de taille stable et un sizes adapté. Sur mobile, montre l’image puis le titre, les boutons empilés et la citation. En tablette, mets le titre et les boutons avant l’image et la citation. Dès 1 024 px, place texte et boutons à gauche et image puis citation à droite.

2. Présente Arthur, Perceval, Karadoc, Léodagan, Bohort et Merlin dans cet ordre. Réutilise les cartes et leurs portraits, ainsi que les compteurs de GET /all. En cas de panne des compteurs, conserve les liens de cette sélection. Les cartes pointent vers le nom de référence encodé sur /personnage/[nom].

3. Affiche la réplique du moment « C’est pas faux. », Perceval, Livre I. Reprends les extraits des maquettes dans l’ordre Arthur (« Couteaux et fourchettes »), Karadoc (« Le Pain »), Perceval (« Ambidextrie »). Place leur texte et leurs métadonnées dans lib/accueil.ts. Affiche les deux premiers en mobile, les trois au-delà. Garde une réplique du moment éditoriale fixe, comme dans les maquettes retenues. Le tirage /random ne fait pas partie de cette implémentation.

4. Réutilise le catalogue I à VI pour les cartes de l’accueil. Pour les versions diffusées, affiche 100, 100, 100, 99, 50 et 9 épisodes, dans l’ordre des livres. Garde les liens vers /livre/1 à /livre/6. Affiche personnages et livres en 2/3/6 cartes par ligne et extraits en 1/1/3 avec Flexbox aux seuils 768 et 1 024 px. Conserve un seul h1, des h2 de section et le focus sur les liens.

Vérifie la sélection dans lib/accueil.ts et les liens du bandeau et des cartes au clic et au clavier. Contrôle le WebP et le rendu avec un portrait ou des compteurs indisponibles. Compare les trois maquettes à 320, 768 et 1 280 px et vérifie l’absence de débordement jusqu’à 1 920 px.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Demandes consignées pendant le projet</summary>

> Maintenant Etape 6
> écrit la sur le AI_LOG.md
>
> Il s'agit de la page d'accueil.
> Reprend les maquette home-desktop, home-tablette, home-mobile.
> Pour l'image du header, tu prendra l'image présente dans public qui s'appelle header-home-kaamelott-replique.webp
> Chaque composant aura son fichier composant dans components
>
> Pour les personnages et les citations, on aura les mêmes que sur la maquette mais on va avoir un fichier dans lib qui nous permet de les sélectionner facilement.

</details>

### 3. Analyse du résultat

Les maquettes et l’accueil actuel ont été relus. La vérification du rendu est prévue après l’intégration.

| Élément observé                                                                                                                                   | Décision                                                                                                               | Justification                                                                |
| ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| L’accueil actuel affiche les douze premiers personnages de l’index et la section des livres.                                                      | Passer une sélection ordonnée de six personnages au composant du listing et conserver la liste de livres réutilisable. | L’aperçu suit la maquette et les choix se modifient dans un seul fichier.    |
| Le visuel des maquettes est distant. Le WebP demandé est présent dans `public/` sur le projet EPSI.                                               | Utiliser le WebP local pour l’image du bandeau sur les trois formats.                                                  | Le fichier choisi par le projet sert de source commune.                      |
| La maquette mobile montre deux extraits, tandis que les deux autres en montrent trois.                                                            | Utiliser le même tableau de sélection avec des limites d’affichage adaptées à la largeur.                              | La série de cartes et son ordre suivent les trois maquettes.                 |
| Le cahier des charges prévoit un bouton de tirage aléatoire. Les trois maquettes EPSI mises à jour présentent le bloc de citation sans ce bouton. | Retenir une citation éditoriale configurable pour cette étape.                                                         | La demande porte sur les mêmes citations que dans les maquettes actualisées. |
| Les premiers essais utilisaient des ancres pour les boutons du bandeau. | Relier ensuite le bandeau aux routes `/personnage` et `/livre`. | Les boutons ouvrent les deux parcours complets. |

### 4. Vérification

- [ ] Comparer la page aux trois maquettes à 320, 768 et 1 280 px. Contrôler les seuils à 767/768 et 1 023/1 024 px, l’ordre des éléments du bandeau, l’absence de débordement horizontal et la lisibilité à 200 % de zoom.
- [ ] Vérifier que le bandeau affiche le fichier WebP local et que les deux boutons ouvrent les catalogues au clic et au clavier.
- [ ] Comparer les personnages, l’ordre, la réplique du moment et les extraits aux maquettes. Modifier temporairement une entrée dans `lib/accueil.ts` et constater que l’accueil se met à jour.
- [ ] Vérifier les liens vers une fiche personnage et une fiche livre, les compteurs et le visuel de remplacement d’un portrait indisponible. Exécuter `npm run lint` et `npm run build`.

## Entrée 9 — Optimisation

### 1. Spécification

**Objectif.** Afficher rapidement le premier contenu utile, charger la suite au fil de la consultation et réduire les appels redondants à l’API. Vérifier la structure des composants, supprimer les fichiers dont l’inutilité est établie et terminer par une recette complète. [Cahier des charges](docs/cahier-des-charges.md) · [Règles du module](docs/Projet%20Responsive%20Web%20Design%20r%C3%A8gles.md) · [Consignes du dépôt](AGENTS.md)

**Organisation des composants.** Recenser les composants React déclarés dans `app/` et `components/`, y compris les composants internes à un autre fichier. Donner à chacun son propre fichier TypeScript dans `components/`, puis mettre à jour ses imports et ses appels. Pour les fichiers spéciaux de Next.js (`page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, `not-found.tsx`), garder le point d’entrée dans `app/` et lui faire appeler le composant d’interface correspondant. Conserver les types des props et les frontières serveur/client. Les services de données, la validation et les types restent dans `lib/`.

**Mise en page Flexbox.** Recenser dans les pages, les composants et les styles de l’application les dispositions encore construites avec CSS Grid, y compris les classes Tailwind et leurs variantes responsive. Les convertir en Flexbox avec les classes adaptées à chaque écran, notamment `flex-col`, `flex-row`, `flex-wrap`, `gap` et les largeurs de cartes. Conserver l’ordre du contenu, les espacements, les alignements, la hauteur homogène des cartes et le nombre de cartes par ligne prévu pour chaque écran. Utiliser les maquettes comme références visuelles.

**Chargement progressif au défilement.** Remplacer l’attente globale des listes longues par un premier lot utile rendu côté serveur. Sur `/personnage`, `/personnage/[nom]` et `/livre/[numero]`, demander le lot suivant dès que le bas de la zone visible atteint environ **75 % de la hauteur de la liste déjà affichée**. Recalculer ce seuil après chaque ajout. Si le premier lot ne remplit pas l’écran, permettre le chargement du suivant sans attendre un défilement impossible. Charger et rendre les lots suivants à la demande, sans transférer l’intégralité de la liste au navigateur au premier affichage. Si l’API amont fournit une liste entière, la valider et la mettre en cache côté serveur, puis en servir des lots à partir de ce résultat.

- Conserver l’ordre, les compteurs totaux et les regroupements par livre ou par personnage. Éviter les requêtes simultanées pour le même lot, les doublons et les sauts de position. Arrêter les appels lorsque la liste est complète.
- Conserver les éléments déjà consultables pendant la récupération. Signaler l’attente et les erreurs au niveau du lot, proposer « Réessayer » et rendre la suite accessible via un contrôle « Charger la suite » utilisable au clavier. Vérifier aussi l’accès aux lots suivants via des liens rendus côté serveur pour respecter l’exigence de référencement du cahier des charges.
- Afficher les sections courtes de l’accueil et les six cartes de `/livre` dès que possible. Réserver la place des images, charger les portraits hors écran à la demande et garder le visuel principal de l’accueil disponible dès le premier affichage. Préserver les liens d’exploration de l’accueil, les états vides et les pages introuvables.

**Cache.** Recenser les accès aux données dans les pages, les composants et les services, y compris les compteurs et les lots suivants. Vérifier `cacheComponents: true` et l’usage de `"use cache"` avec `cacheLife("hours")` pour l’index des personnages, les totaux des livres et les listes de répliques validées. Utiliser des entrées distinctes pour chaque personnage ou livre et vérifier que les lots réutilisent les données mises en cache. Contrôler le cache des portraits séparément via les en-têtes et les requêtes d’images. La réplique du moment reste éditoriale, conformément à l’étape 8.

**Nettoyage.** Inventorier les fichiers candidats à la suppression, puis vérifier leurs usages dans les imports, les conventions de routage, la configuration, les URL de ressources et les liens des documents. Supprimer uniquement les fichiers dont l’inutilité est confirmée. Rejouer les parcours et contrôler le build après le nettoyage. Consigner ce qui a été supprimé et pourquoi.

**Critères d’acceptation.** Le premier lot reste consultable pendant le chargement du suivant. La suite apparaît au seuil prévu et la dernière réplique est accessible sur mobile, tablette et ordinateur. Les données réutilisables bénéficient du cache et chaque fiche conserve ses propres données. Les tests TypeScript, lint et build passent, le terminal de développement et la console du navigateur restent sans erreur sur les parcours vérifiés. La recette couvre les règles du module, le cahier des charges et les maquettes, avec les écarts documentés.

### 2. Prompt

**Prompt de reproduction**

```text
Étape 9 — Optimisation et recette finale

Applique cette étape au dépôt Kaamelott Répliques. Lis AGENTS.md, docs/Projet Responsive Web Design règles.md, docs/cahier-des-charges.md et la documentation locale de la version de Next.js sous node_modules/next/dist/docs/ avant de coder. Travaille avec Next.js App Router, TypeScript strict et Tailwind CSS v4. Réutilise les composants et les services déjà livrés. Les indications de cette étape précisent les choix retenus lorsque les documents de conception diffèrent.

Pars du site fonctionnel à la fin de l’étape 8. Applique les corrections suivantes dans une même intervention, après lecture du cahier des charges, du règlement et des maquettes. Garde les cinq écrans, leur navigation, la citation éditoriale et les sources de données définies précédemment.

Finalise l’organisation des composants, le rendu des premiers lots, le chargement progressif, le cache et la navigation. Consigne dans le compte rendu les contrôles réellement passés, les mesures et les écarts encore ouverts.

1. Garde les fichiers spéciaux et assemblages de routes dans app/. Extrais chaque composant d’interface dans son propre fichier de components/ et garde les services, modèles et la pagination dans lib/. Remplace les mises en page CSS Grid de l’application par Flexbox en préservant les dispositions 2/3/5 pour le listing personnages, 2/3/6 pour les aperçus et les livres, 1/1/3 pour les extraits et 1/2/2 pour les fiches. Les maquettes HTML restent des références.

2. Sur /personnage, /personnage/[nom] et /livre/[numero], rends côté serveur les 30 premières cartes personnages ou 12 premières répliques. Le titre ou le bandeau et le retour sont visibles pendant l’attente initiale. Garde en cache la liste complète validée côté serveur. Sers les lots suivants via /api/lots avec des paramètres validés (type, page, nom ou numero), un résultat typé avec elements et suivant, et des réponses d’erreur adaptées. Une URL ?page=2 doit aussi permettre un accès direct.

3. Déclenche automatiquement le prochain lot quand le bas de la fenêtre atteint 75 % de la hauteur de la liste déjà affichée, même si le premier lot tient entièrement dans la fenêtre. Recalcule après chaque ajout. Garde les éléments, les groupes, les compteurs globaux et la position de lecture. Évite les requêtes simultanées et les doublons, annule une requête au démontage et arrête au dernier lot. Propose un lien « Charger la suite » utilisable au clavier, annonce l’attente aux lecteurs d’écran et affiche « Réessayer » en cas d’échec. Après un chargement manuel, rends le premier nouvel élément accessible au focus.

4. Partage le résultat validé de /all entre l’accueil, les personnages et les compteurs des livres. Utilise « use cache » avec cacheLife("hours"), des clés distinctes pour chaque personnage et livre, et réemploie le résultat dans les lots. Mesure les appels réels à froid et à chaud. Autorise le préchargement complet ciblé des listes et fiches après 150 ms de survol souris ou au focus clavier. N’anticipe pas toutes les cartes visibles au simple chargement.

5. Mets en évidence l’onglet actif sur le listing et ses fiches, dans le menu mobile comme sur ordinateur, avec le bordeaux, le soulignement doré et aria-current="location". Ajoute sur les fiches longues un retour en haut en bas à droite, masqué sur les fiches courtes et compatible avec la préférence de mouvement réduit.

6. Pour le listing, réserve une hauteur utile dès l’arrivée pour limiter les déplacements du pied de page. Priorise seulement le premier portrait disponible et diffère les autres. Prévois la silhouette directement pour Breccan et Edern quand l’API renvoie du JSON. Garde un remplacement pour les autres portraits en échec. Contrôle le CLS, le LCP et les erreurs réseau ou d’hydratation dans Chrome. Si React #418 se reproduit, identifie d’abord le composant responsable.

7. Retire uniquement les fichiers dont l’inutilité est établie après vérification des imports, du routage, des ressources statiques et des liens de documentation. Garde les règles Next.js et le bon fonctionnement des pages d’erreur, des URL directes et des parcours de retour.

Exécute npx tsc --noEmit, npm run lint, npm run build, puis teste le terminal de npm run dev et la console et le réseau de Chrome. Sur la version compilée, rejoue les parcours et compare les résultats à l’API réelle quand elle répond. Utilise aussi des réponses simulées pour tester 70 % et 75 %, le dernier lot, l’erreur 503, la reprise et le cache. Vérifie les cinq écrans à 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px, le zoom à 200 %, le clavier, les cibles tactiles, les contrastes et les textes alternatifs. Relève Lighthouse mobile et EcoIndex sur la version compilée. Vérifie les exigences du règlement, le README et ses trois captures, et l’emplacement du journal pour le rendu. Note séparément les vérifications qui demandent un appareil physique ou un accès au déploiement.

Exécute npm run lint et npm run build. Indique les fichiers modifiés, les décisions prises et les résultats effectivement observés. Si un contrôle est impossible ou échoue, indique lequel et pourquoi.
```

<details>
<summary>Demandes consignées pendant le projet</summary>

> reprend les fichiers .md qui sont dans docs.
>
> Tu as le cahier des charges, les récaps, le AI_LOG et les maquettes.
>
> Pour AI_LOG.md, On va écrire l'étape 9 : Optimisation
>
> ce que je veux dedans :
>
> - vérifier que chaque composant à son propre fichier dans components. Si pas le cas, il faut l'extraire des fichiers pour en faire un et ensuite faire les appels
> - à la place du système de chargement, je veux un système de lazyloading qui se charge progressivement en fonction du scroll (quand on arrive au trois quart de la fin du scroll ça charge) afin que l'utilisateur puisse commencer à regarder le contenu sans attendre.
> - vérifier que le système de cache est bien en place partout
> - enlever les fichier inutiles et checker qu'il n'y ai pas d'impact
> - vérifier qu'il n'y ait pas d'erreur au npx tsc --noEmitt et npm run dev ainsi ainsi que l'open dev tool.
> - à la fin vérifié qu'on rempli bien les exigences du cahier des charges, maquettes et toutes règles du projet (Projet Responsive Web Design règles.md)

> Il y a encore des éléments en grid au lieu de flex. Il faut que ce soit homogène que flex.

</details>

### 3. Analyse du résultat

La relecture du code et des documents établit les points de départ ci-dessous. L’intégration et ses résultats restent à renseigner après exécution des vérifications.

| Élément observé                                                                                                                                                                                           | Décision prévue                                                                                                                                                                                         | Justification                                                                                                                                                       |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `TexteReplique` est déclaré dans `CarteReplique.tsx`, `CartesLivres` et `CartesAvecTotaux` dans `LivreList.tsx`, et `RetourLivres.tsx` se trouve dans `app/`.                                             | Extraire ou déplacer les composants concernés dans `components/`, puis vérifier les autres fichiers selon la même règle.                                                                                | Les pages assemblent l’interface et les composants disposent chacun d’un fichier identifiable.                                                                      |
| Le listing des personnages et les deux fiches possèdent un `loading.tsx`. L’aperçu des personnages utilise aussi `Suspense`.                                                                              | Introduire un premier lot puis des ajouts déclenchés au défilement sur les listes longues. Utiliser les états d’attente aux endroits où des données manquent encore.                                    | Le contenu disponible reste lisible et le chargement est visible au niveau concerné.                                                                                |
| `lib/personnages.ts` et `lib/repliques.ts` déclarent le profil `hours`. Les compteurs de livres et l’index des personnages appellent tous deux `GET /all`.                                                | Mesurer les appels amont sur les parcours et vérifier si un résultat validé commun peut alimenter les deux usages sans changer les compteurs.                                                           | La présence de directives de cache ne suffit pas à établir le nombre réel d’appels ni la réutilisation des données entre écrans.                                    |
| Lors de l’intégration, le tableau responsive fixait le listing à 2/3/5 cartes. Le texte de justification mentionnait quatre cartes sur tablette. | Retenir les nombres du tableau et du récapitulatif EPSI pour la recette. | Les contrôles reprennent les nombres retenus pour chaque écran. Le cahier des charges a ensuite été aligné à trois cartes sur tablette. [Récapitulatif des étapes 1 à 4](docs/recap-etapes-1-a-4.md) |
| Le cahier des charges initial demandait un tirage sur l’accueil et l’affichage direct de tous les personnages. L’étape 8 a retenu une réplique éditoriale fixe et l’étape 9 a introduit le chargement progressif. | Vérifier que tous les personnages restent accessibles avec le chargement par lots. Aligner le cahier des charges sur le périmètre retenu pour la V1. | La réplique fixe et le chargement progressif font partie de la V1. Le tirage reste prévu sur la page aléatoire en V2. [Récapitulatif de l’étape 8](docs/recap-etape-8-accueil.md) |

### 4. Vérification

- [ ] Exécuter `npx tsc --noEmit`, `npm run lint`, `npm run dev` et `npm run build`. Pendant les parcours en développement, contrôler le terminal et les onglets **Console** et **Réseau** des DevTools. Vérifier les erreurs JavaScript, l’hydratation et les requêtes en échec inattendu. Noter les résultats.
- [ ] Avec un débit ralenti dans les DevTools, vérifier l’affichage du premier lot, l’absence d’appel pour la suite avant le seuil, puis l’ajout au franchissement des 75 %. Répéter jusqu’au dernier lot. Tester un écran haut, les défilements rapides, la reprise après erreur et le bouton au clavier. Vérifier l’ordre, l’absence de doublons et la stabilité de la position de lecture.
- [ ] Sur la version compilée (`npm run build` puis `npm run start`), comparer les appels amont à froid et lors d’une seconde visite, y compris lors du chargement d’un lot supplémentaire. Observer les appels serveur ou les compteurs d’un service simulé, puis vérifier avec l’API réelle. Tester deux personnages et deux livres, les réponses invalides, une liste vide, un portrait indisponible et les routes introuvables. Contrôler que la réplique éditoriale reste affichée sur l’accueil.
- [ ] Après chaque suppression, vérifier les imports, les routes, les images, les liens des maquettes et de la documentation, puis rejouer les parcours accueil → liste → fiche → retour. Contrôler que les liens directs et les deux boutons du bandeau fonctionnent toujours. [Récapitulatif des étapes 5 à 7](docs/recap-etapes-5-a-7.md)
- [ ] Comparer les cinq écrans V1 aux maquettes mobile, tablette et ordinateur. Vérifier à 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px, puis à 200 % de zoom. Contrôler le listing personnages (2/3/5), les personnages et les livres à l’accueil ainsi que le catalogue de livres (2/3/6), les extraits de l’accueil (1/1/3) et les répliques des fiches (1/2/2). Vérifier la charte, l’absence de débordement horizontal, les contrastes, les textes alternatifs, le menu et le focus visible. Rejouer la navigation au toucher et au clavier, y compris `Tab`, `Entrée` et `Échap`. [Maquettes de référence](docs/cahier-des-charges.md#maquettes-de-référence) · [Charte graphique](docs/maquette/charte%20grahique.md)
- [ ] Vérifier dans le code et dans les styles calculés des DevTools que les mises en page de l’application utilisent Flexbox aux différents points de rupture. Comparer les alignements, les espacements et la hauteur des cartes avant et après conversion. Confirmer le nombre de cartes par ligne et contrôler les noms longs, les rangées incomplètes et le zoom à 200 %.
- [ ] Reprendre tous les critères de recette V1 du cahier des charges et toutes les exigences du module. Vérifier notamment les deux routes de navigation, les trois endpoints publics réellement exploités, le typage sans `any` et les métadonnées des pages. Relever Lighthouse mobile et EcoIndex sur la version compilée. Vérifier le `README.md`, les captures aux trois formats, le journal à la racine pour le rendu, le dépôt GitHub public et l’URL Vercel. Consigner les résultats et les écarts encore ouverts. [Recette V1](docs/cahier-des-charges.md#critères-de-recette-v1) · [Règles du module](docs/Projet%20Responsive%20Web%20Design%20r%C3%A8gles.md)

**Résultats de l’intégration.** Le listing rend 30 personnages au premier affichage et les fiches rendent 12 répliques. Le navigateur demande les lots suivants à partir de 75 % de la hauteur déjà affichée, avec un lien `?page=` pour l’accès direct. Les catalogues partagent le résultat validé de `GET /all`. Les fiches conservent leurs propres entrées de cache et leurs compteurs globaux. Les composants imbriqués ont été extraits et le bandeau utilise Flexbox. Les styles de l’ancien listing, les SVG du starter, deux GIF sans référence et le fichier audio JSON vide ont été retirés.

- `npx tsc --noEmit`, `npm run lint` et `npm run build` ont réussi. Les parcours ont été rejoués dans Chrome piloté via le protocole DevTools en développement et sur la version compilée.
- Avec des réponses simulées, le listing a affiché 30, puis 60, puis 67 personnages uniques. Aucun lot n’a été demandé à 70 %. Deux demandes ont chargé les 37 cartes restantes. Le deuxième lot a été accessible par URL. Sur une fiche personnage, Entrée a chargé le lot suivant et placé le focus sur le premier nouvel élément. Sur une fiche livre, un échec HTTP 503 injecté a laissé le premier lot visible et « Réessayer » a chargé la suite.
- Le test de production a relevé un seul appel à `GET /all` pour l’accueil et les deux catalogues, et un seul par fiche pendant les demandes de lots. Les détails de deux livres et les états introuvables ont été vérifiés. Les réponses HTML streamées des fiches invalides portent un statut HTTP 200 dans le test local, même si l’interface affiche la page introuvable.
- Le nombre de cartes sur l’accueil et le listing des personnages a été mesuré de 320 à 1 920 px, en incluant les deux côtés des seuils. Le catalogue des livres a été contrôlé à 320, 768 et 1 024 px. Les vérifications automatisées ont également couvert l’absence de débordement horizontal sur les deux premières pages, le menu mobile avec Échap et le regroupement des répliques. Le navigateur n’a signalé aucune exception JavaScript pendant ces parcours.
- Au moment de cette intégration, la résolution DNS de l’API distante a échoué et le journal se trouvait encore dans `docs/`. Les premiers contrôles ont donc été réalisés avec des données simulées. La réplique fixe de l’accueil suit le choix éditorial de l’étape 8. Les vérifications ultérieures sur l’API réelle et la version compilée figurent ci-dessous.

**Correction des écrans de chargement.** Les trois fichiers de chargement de route ont été supprimés. Le listing affiche son titre et les fiches affichent leur bandeau avec le lien de retour pendant la récupération initiale. La suite s’ajoute à la liste sans message visuel d’attente. La récupération en cours est annoncée aux lecteurs d’écran et le message d’erreur reste visible et actionnable.

Le build, le lint et le contrôle TypeScript ont réussi. En production locale, un délai simulé de 1,8 seconde a permis de vérifier le listing et les deux fiches dans Chrome. Le titre était visible avant le premier lot, aucun écran « Chargement » ne s’affichait et le défilement a ajouté le lot suivant. Les tests de la reprise après erreur et du cache partagé ont aussi été rejoués.

### 5. Complément — Onglet actif et retour en haut

**Demande.** Activer l’onglet « Personnage » sur le listing et ses fiches, et « Livre » sur le listing et ses fiches. Le lien actif utilise le rouge de la charte et un soulignement doré, dans la navigation de bureau comme dans le menu mobile. Sur les fiches qui nécessitent un défilement, ajouter en bas à droite un bouton circulaire à bordure rouge, avec une flèche rouge vers le haut.

**Implémentation.** La navbar détermine la section active à partir du premier segment de la route et ajoute `aria-current="location"` au lien correspondant. Le retour en haut est une ancre accessible au clavier. Une animation CSS liée au défilement de la page affiche le bouton dès que la fiche dépasse la hauteur de la fenêtre. La remontée utilise `scroll-behavior: smooth` et tient compte de la préférence de mouvement réduit.

**Vérification.** Le test Chrome a contrôlé l’onglet et ses deux couleurs sur les quatre routes, le menu mobile, la position fixe du bouton, son activation avec Entrée et son absence visuelle sur une fiche courte. Le build et le lint ont réussi.

### 6. Temps d’affichage du premier lot

Les trois routes attendent la réponse complète de l’API avant de préparer leur premier lot. Les requêtes directes vers `/all`, `/all/livre/1` et `/all/personnage/Perceval` ont pris environ quatre secondes lors d’un essai. Sur la version compilée en local, les premières cartes du listing sont apparues après 4,79 s au premier accès et 52 ms à la visite suivante.

Le lien principal vers le listing et les liens vers les fiches anticipent le premier lot après 150 ms de survol ou dès le focus clavier. Le site ne précharge pas toutes les cartes visibles. Sur les fiches, la lecture des paramètres de pagination et les données de l’API démarrent en parallèle. Le seuil des lots suivants reste à 75 %.

En Chrome sur le build de production, avec un délai API simulé de 900 ms, les appels vers une fiche livre et une fiche personnage ont été observés avant le clic. Le test a aussi confirmé qu’aucune fiche livre n’était demandée à la simple ouverture du catalogue. Le lint, TypeScript et le build ont réussi.

### 7. Corrections et vérifications PageSpeed sur le listing des personnages

**Demande.** Reprendre les quatre points relevés dans PageSpeed Insights pour `/personnage` sur mobile et sur ordinateur.

**Mesures avant correction.** Le rapport du 11 décembre 2026 à 19 h 33 indique 96/100 sur mobile, avec un LCP de 1,4 s et un CLS de 0,118. Sur ordinateur, le score est de 75/100, avec un LCP de 0,5 s et un CLS de 0,931. Lighthouse relève le déplacement du pied de page sur mobile et de la zone principale `main#contenu` sur ordinateur. Le relevé bureau identifie la zone déplacée. Le déclencheur du mouvement reste à confirmer. [Rapport mobile](https://pagespeed.web.dev/analysis/https-kaamelott-repliques-vercel-app-personnage/p6r0v1l5tfl8xdi4sqjdtm?hl=fr&form_factor=mobile) · [Rapport bureau](https://pagespeed.web.dev/analysis/https-kaamelott-repliques-vercel-app-personnage/p6r0v1l5tfl8xdi4sqjdtm?hl=fr&form_factor=desktop)

1. **Réserver la place du listing.** La page réserve au moins la hauteur de la fenêtre avant le rendu du premier lot avec `min-h-dvh`. L’objectif est de réduire le déplacement visible du pied de page. Après déploiement, mesurer le CLS dans les deux rapports et viser au plus 0,1. Si la zone principale se déplace toujours sur ordinateur, enregistrer une trace dans l’onglet Performance de Chrome et repérer le décalage. [Documentation sur le CLS](https://web.dev/articles/cls)
2. **Prioriser le premier portrait.** Le premier portrait du listing utilise `loading="eager"` et `fetchPriority="high"`. Les autres portraits disponibles gardent le chargement différé. Vérifier la priorité et l’élément LCP dans le nouvel audit. [Détection de la requête LCP](https://developer.chrome.com/docs/performance/insights/lcp-discovery)
3. **Afficher une silhouette pour les portraits indisponibles.** L’API renvoie du JSON pour les portraits de Breccan et d’Edern. Le composant affiche directement la silhouette et omet la requête d’image pour ces deux personnages. Vérifier que les deux erreurs HTTP 400 signalées par l’audit ont disparu.
4. **Identifier l’erreur d’hydratation React #418.** Les deux rapports ont enregistré une différence entre le HTML du serveur et le rendu initial côté navigateur. L’erreur ne s’est pas reproduite à l’ouverture manuelle de la page déployée. Rejouer l’audit après déploiement. Si l’erreur revient, la reproduire en développement pour obtenir le détail du composant concerné avant de modifier le rendu. Le lien avec le décalage sur ordinateur reste à établir. [Documentation React sur l’erreur #418](https://react.dev/errors/418)

**Vérification locale.** Le build et le lint ont réussi. Sur la version compilée avec l’API réelle, le HTML contient l’espace réservé au listing, un portrait prioritaire, 27 portraits différés et deux silhouettes sans requête d’image parmi les 30 premières cartes. Les nouveaux scores PageSpeed restent à mesurer après déploiement.

### Vérifications du 16 décembre 2026

Sur la version compilée du projet EPSI, les cinq écrans ont été contrôlés dans Chrome entre 320 et 1 920 px, aux abords des seuils de 768 et 1 024 px, ainsi qu’au zoom natif à 200 %. Aucun débordement horizontal n’a été observé aux largeurs testées. La navigation au clavier et le menu au toucher ont été vérifiés en émulation.

Les trois endpoints JSON ont répondu sur l’API réelle. La fiche de Perceval a affiché 83 répliques et celle du Livre I en a affiché 143. Le portrait de Perceval a répondu en JPEG. Quelques autres portraits ont encore déclenché des erreurs dans l’optimiseur d’images.

La compilation a réussi. Le lint de la branche locale a signalé deux liens internes du bandeau à convertir en liens Next.js. Les mesures Lighthouse mobile et EcoIndex de la version compilée sont reportées dans le [README](README.md#vérifications-et-audits).

## Audit final du 19 décembre 2026

L’audit a comparé le projet et les livrables au règlement. Il s’est appuyé sur le lint, la compilation, les parcours HTTP locaux et des essais dans Chrome sur la version compilée avec l’API réelle.

- [x] `npm run lint` et `npm run build` ont réussi. Les parcours vérifiés en développement ont répondu sans erreur relevée dans le terminal.
- [x] Les cinq écrans ont été testés dans Chrome à 320, 375, 640, 767, 768, 1 023, 1 024, 1 280 et 1 920 px sans débordement horizontal constaté. Le menu a été vérifié avec `Tab`, `Entrée` et `Échap`, avec focus visible et retour au bouton. Le bouton mesure 44 px de haut à 320 px. La transition du panneau est désactivée lorsque la réduction des mouvements est activée.
- [x] En émulation tactile, le menu a permis d’ouvrir le catalogue des livres, la fiche du Livre I et de revenir au catalogue. Le défilement sur le catalogue des personnages a fait passer l’affichage de 30 à 55 cartes. Une longue réplique de Perceval a été dépliée au clavier.
- [x] Les trois endpoints de citations ont répondu avec l’API réelle. La fiche de Perceval a affiché 83 répliques, le Livre I en a affiché 143 et le Livre II en a affiché 172. Une page de lots hors plage a affiché l’état de liste vide. La route `/livre/7` a affiché l’état introuvable.
- [x] Les trois captures du README sont présentes aux largeurs annoncées et les liens locaux du README, du cahier des charges et du journal ont été vérifiés. [Mesures Lighthouse mobile et EcoIndex](README.md#audit-du-19-décembre-2026)

Le 16 décembre reste la date du contrôle du zoom natif à 200 %. La simulation d’une panne et le bouton « Réessayer » font partie des essais antérieurs de l’étape 9 et n’ont pas été rejoués pendant cet audit.

### Essais manuels confirmés par l’auteur

- [x] Tester les différentes pages en local et sur Vercel. Sur ordinateur portable, l’auteur a utilisé Chrome à plusieurs tailles de fenêtre et a émulé les formats mobile et tablette dans les outils de développement. Il a également testé le site sur un iPhone 13. [Essais manuels dans le README](README.md#essais-manuels)
