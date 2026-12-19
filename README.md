# Kaamelott Répliques

> Retrouvez les répliques de Kaamelott par personnage ou par livre, sur mobile, tablette et ordinateur.

[Ouvrir l’application en ligne sur Vercel](https://kaamelott-repliques.vercel.app/)

## Présentation et fiche de cadrage

Kaamelott Répliques est un projet individuel réalisé par Anthony Laveau dans le cadre du module Responsive Web Design. Il s’adresse aux amateurs de la série qui se souviennent d’un personnage ou d’un livre et souhaitent retrouver une citation et son épisode lorsque celui-ci est renseigné.

Depuis l’accueil, le visiteur choisit **Par personnage** ou **Par livre**, sélectionne une carte, puis parcourt la fiche correspondante. Sur une fiche personnage, les citations sont regroupées par livre. Sur une fiche livre, elles sont regroupées par personnage. Les longues répliques peuvent être dépliées et la suite de la liste se charge par lots.

L’application utilise l’API publique Kaamelott. Les trois sources de répliques sont `GET /all`, `GET /all/personnage/:personnage` et `GET /all/livre/:livre`. Les portraits proviennent de `GET /personnage/:personnage/pic`. [Documentation de l’API Kaamelott](https://github.com/sin0light/api-kaamelott#utilisation)

## Stack technique

- **Next.js 16.5**, avec l’App Router et le starter officiel TypeScript, pour les routes, le rendu côté serveur et la mise en cache des données.
- **React 19 et TypeScript en mode strict** pour les composants, leurs propriétés et les modèles de données.
- **Tailwind CSS v4** pour appliquer une approche mobile-first et centraliser les couleurs et les polices dans le thème. Les variantes responsive définissent le nombre de cartes par ligne et la disposition de la navigation. Flexbox permet aux cartes de revenir à la ligne entre les seuils.
- **`fetch()` et Cache Components** pour interroger l’API côté serveur et réutiliser les réponses validées.

## Lancement du projet

Le projet utilise npm et a été testé avec Node.js 24. L’API publique est accessible sans authentification. Aucune clé API ni variable d’environnement n’est nécessaire, donc aucun fichier `.env.local` ou `.env.example` n’est requis.

```bash
git clone https://github.com/AnthonyLaveau/Kaamelott-Repliques.git
cd Kaamelott-Repliques
npm ci
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

Pour compiler et lancer la version de production en local, arrêtez le serveur de développement, puis exécutez les commandes suivantes.

```bash
npm run build
npm run start
```

`npm run lint` lance les vérifications ESLint.

## Architecture

| Route               | Contenu                                                                                           |
| ------------------- | ------------------------------------------------------------------------------------------------- |
| `/`                 | Accueil avec une sélection de répliques, un aperçu des personnages et les six livres.             |
| `/personnage`       | Liste alphabétique des personnages, avec portrait et nombre de répliques.                         |
| `/personnage/[nom]` | Fiche du personnage, par exemple `/personnage/Perceval`, avec ses répliques regroupées par livre. |
| `/livre`            | Catalogue des livres I à VI et nombre de répliques par livre.                                     |
| `/livre/[numero]`   | Fiche du livre, par exemple `/livre/1`, avec ses répliques regroupées par personnage.             |
| `/api/lots`         | Route interne qui fournit les lots suivants des listes de personnages et de répliques.            |

- [`app/`](app/) contient les routes, la structure commune dans `layout.tsx` et le thème dans `globals.css`.
- [`components/`](components/) regroupe notamment `Navbar` pour la navigation, `PersonnageCard` et `LivreCard` pour les listes, et `CarteReplique` pour les citations sur les deux types de fiches. Le menu mobile et le chargement progressif utilisent des composants client pour gérer les interactions.
- [`lib/repliques.ts`](lib/repliques.ts) centralise les appels serveur et la validation des réponses. Le JSON est traité comme `unknown`, puis transformé en objets `Replique` après validation. Les données validées sont mises en cache avec le profil `hours`.
- [`lib/personnages.ts`](lib/personnages.ts) construit l’index des personnages et leurs compteurs. [`lib/livres.ts`](lib/livres.ts) définit le catalogue des livres. [`lib/lots.ts`](lib/lots.ts) regroupe les répliques, et [`lib/pagination.ts`](lib/pagination.ts) définit les types `PersonnageResume` et `Lot<T>` utilisés par les listes.
- [`public/`](public/) contient les illustrations locales. Les portraits de l’API sont servis via `next/image` avec un visuel de remplacement si nécessaire.

## API

Les chemins ci-dessous sont relatifs à la base `https://kaamelott.chaudie.re/api`.

| Endpoint                          | Usage dans l’application                                                                   | Documentation                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------- |
| `GET /all`                        | Construire la liste des personnages et calculer les compteurs par personnage et par livre. | [Citations](https://github.com/sin0light/api-kaamelott#citations)                               |
| `GET /all/personnage/:personnage` | Charger les répliques du personnage sélectionné pour sa fiche.                             | [Personnage](https://github.com/sin0light/api-kaamelott#personnage)                             |
| `GET /all/livre/:livre`           | Charger les répliques du livre sélectionné. Le numéro va de 1 à 6.                         | [Livre](https://github.com/sin0light/api-kaamelott#livre)                                       |
| `GET /personnage/:personnage/pic` | Afficher les portraits sur l’accueil, le listing et les fiches.                            | [Portrait des personnages](https://github.com/sin0light/api-kaamelott#portrait-des-personnages) |

### Conditions d’utilisation et quotas

L’API est publique et accessible sans clé. La documentation du fournisseur ne précise ni quota de requêtes ni conditions d’utilisation détaillées pour le service hébergé. Le projet met en cache les réponses des endpoints de citations côté serveur pour limiter les appels à l’API. [Documentation officielle de l’API Kaamelott](https://github.com/sin0light/api-kaamelott#introduction)

## Responsive

La mise en page de base cible les petits écrans. Les seuils de Tailwind `md` et `lg` changent la disposition quand la largeur permet de placer davantage de contenu côte à côte.

| Largeur                             | Changement de mise en page                                                                                                                                                                                                                                        | Justification                                                                                                                                            |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Mobile, sous 768 px**             | Menu burger, bandeau empilé, deux cartes par ligne dans les listes et une citation par ligne sur les fiches.                                                                                                                                                      | Les cartes de navigation restent compactes, tandis que les citations occupent toute la largeur pour limiter les retours à la ligne.                      |
| **Tablette, dès 768 px (`md`)**     | Le texte du bandeau passe avant l’image. Les listes passent à trois cartes par ligne, et les fiches à deux citations par ligne. Le menu reste repliable.                                                                                                          | La largeur supplémentaire permet une troisième carte et deux blocs de lecture, tout en laissant la place aux titres et aux liens de navigation.          |
| **Ordinateur, dès 1 024 px (`lg`)** | Les liens de navigation restent visibles. Le bandeau passe à deux colonnes. Le listing personnages affiche cinq cartes par ligne, le catalogue des livres et les aperçus de l’accueil en affichent six. Les trois extraits de l’accueil s’alignent sur une ligne. | La largeur permet de parcourir davantage de cartes d’un coup. Le listing réserve plus de place aux noms longs en limitant ses lignes à cinq personnages. |

## Captures d’écran

Page d’accueil de la version compilée, capturée dans Chrome.

| Mobile · 320 px                                                                              | Tablette · 768 px                                                                                         | Ordinateur · 1 280 px                                                                                       |
| -------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| ![Accueil mobile avec menu burger et image avant le titre](docs/captures/accueil-mobile.png) | ![Accueil tablette avec le titre et les boutons au-dessus de l’image](docs/captures/accueil-tablette.png) | ![Accueil ordinateur avec navigation visible et bandeau à deux colonnes](docs/captures/accueil-desktop.png) |

## Vérifications et audits

### Essais manuels

L’auteur du projet a testé les différentes pages en local et sur le déploiement Vercel. Sur ordinateur portable, les essais ont été réalisés dans Chrome en redimensionnant la fenêtre et en utilisant le mode responsive des outils de développement pour les formats mobile et tablette. Un iPhone 13 a servi aux essais sur téléphone réel.

### Audit du 19 décembre 2026

`npm run lint` et `npm run build` ont réussi. Les cinq écrans ont été contrôlés dans Chrome entre 320 et 1 920 px, avec des essais de part et d’autre des seuils de 768 et 1 024 px. Aucun défilement horizontal n’a été observé aux largeurs testées. Le menu s’ouvre avec `Entrée` et se ferme avec `Échap` en restituant le focus au bouton. En émulation tactile, le parcours est allé de l’accueil à la fiche du Livre I, puis est revenu au catalogue. Le défilement a chargé les 25 cartes de personnages après les 30 premières.

| Page | Lighthouse mobile · Performance | Accessibilité | Bonnes pratiques | SEO | EcoIndex initial |
| --- | ---: | ---: | ---: | ---: | ---: |
| `/` | 98 | 100 | 100 | 100 | 80 · A |
| `/personnage` | 99 | 100 | 100 | 100 | 72 · B |
| `/livre` | 96 | 100 | 100 | 100 | 89 · A |
| `/personnage/Perceval` | 94 | 100 | 100 | 91 | 77 · B |
| `/livre/1` | 92 | 100 | 100 | 91 | 78 · B |

Mesures réalisées localement avec l’API réelle, après `npm run build` et `npm run start`. Les scores Lighthouse 13.9.1 sont sur 100. L’EcoIndex est estimé au chargement initial, avant défilement, à partir du nombre d’éléments du DOM, des requêtes HTTP et du poids transféré. [Calculateur EcoIndex](https://github.com/cnumr/ecoindex_js)

Lighthouse signale la méta-description sur les deux fiches. Le contrôle du HTML a montré qu’elle est envoyée dans le `body` lors de la réponse à Chrome et dans le `head` pour le robot testé.

### Contrôles et mesures du 16 décembre 2026

Le 16 décembre 2026, la version compilée en local a été contrôlée dans Chrome aux largeurs de 320, 375, 640, 767, 768, 1 023, 1 024, 1 280 et 1 920 px. Aucun défilement horizontal n’a été observé sur les cinq pages testées, y compris au zoom de 200 %. Le menu a été testé au clavier avec `Tab`, `Entrée` et `Échap`, ainsi qu’en émulation tactile.

| Page                   | Lighthouse mobile · Performance | Accessibilité | Bonnes pratiques | SEO | EcoIndex local |
| ---------------------- | ------------------------------: | ------------: | ---------------: | --: | -------------: |
| `/`                    |                              98 |           100 |              100 | 100 |         83 · A |
| `/personnage`          |                              99 |           100 |              100 | 100 |         57 · C |
| `/livre`               |                              97 |           100 |              100 | 100 |         89 · A |
| `/personnage/Perceval` |                              90 |           100 |              100 |  91 |         72 · B |
| `/livre/1`             |                              90 |           100 |              100 |  91 |         73 · B |

Mesures réalisées après `npm run build` et `npm run start`. Les scores Lighthouse 13.8 sont sur 100. L’EcoIndex local est calculé d’après le nombre d’éléments de la page, les requêtes HTTP et le poids transféré. [Méthode EcoIndex](https://www.ecoindex.fr/comment-ca-marche/)

## Documentation du projet

- [Cahier des charges, maquettes et charte graphique](docs/cahier-des-charges.md#maquettes-de-référence)
- [Journal de développement et d’usage de l’IA](AI_LOG.md)
