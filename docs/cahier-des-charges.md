# Cahier des charges — Kaamelott Répliques

## Contexte et objectif

Dans le cadre du module Responsive Web Design, le projet consiste à réaliser un site web en français qui permet de retrouver et de découvrir les répliques de _Kaamelott_. Il s’adresse aux spectateurs qui souhaitent retrouver une citation par personnage ou par livre, ou découvrir une réplique depuis l’accueil. Ces parcours doivent être utilisables sur téléphone, tablette et ordinateur.

Le projet est individuel et suit les [consignes techniques et critères d’évaluation du module](Projet%20Responsive%20Web%20Design%20r%C3%A8gles.md).

## Conditions de recevabilité

- Partir du starter officiel Next.js avec l’App Router et TypeScript. Utiliser Tailwind CSS v4 comme seul framework CSS et `fetch()` pour les données.
- Fournir au moins deux routes de navigation et un changement réel de disposition entre au moins deux formats d’écran.
- Appeler et exploiter au moins trois endpoints distincts d’une même API publique. Le module autorise les API publiques accessibles directement ou via une clé gratuite et exclut OAuth ainsi que les projets sur la météo, dont Open-Meteo. Vérifier que les conditions d’utilisation autorisent l’usage prévu et que les quotas conviennent au projet.
- Typer les réponses de l’API en TypeScript sans `any`. Garder les éventuelles clés d’API et les autres informations sensibles côté serveur. Publier uniquement les données utiles au site. Avant le premier envoi sur GitHub, vérifier que `.env.local`, `node_modules/` et `.next/` sont exclus du suivi Git. Si une clé est requise, fournir un `.env.example` avec des valeurs fictives et ajouter `!.env.example` au `.gitignore` si nécessaire. En cas de publication accidentelle d’une clé, la révoquer et la renouveler chez le fournisseur.
- Obtenir un `npm run build` sans erreur et rendre le site accessible publiquement sur Vercel.
- Fournir un `AI_LOG.md` à la racine du dépôt avec au moins trois entrées.

## Périmètre fonctionnel

### Version initiale (V1)

| Écran                 | Comportement attendu                                                                                                                                                                                                                                                                                                                               | Route proposée       |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Accueil               | Présenter le site avec une illustration de la Table Ronde, le bloc « Réplique du moment », un aperçu des personnages, une sélection de répliques et un accès aux six livres. Le bouton « Citation aléatoire » remplace la citation du bloc directement sur l’accueil. Les cartes des personnages et des livres ouvrent les fiches correspondantes. | `/`                  |
| Liste des personnages | Afficher par ordre alphabétique les personnages pour lesquels l’API fournit des répliques. Chaque carte affiche le portrait, le nom puis le nombre de répliques. Toute la carte ouvre la fiche correspondante.                                                                                                                                     | `/personnage`        |
| Fiche personnage      | Afficher le nom, le portrait et toutes les répliques du personnage, regroupées par livre dans l’ordre I à VI. Prévoir un retour vers la liste des personnages.                                                                                                                                                                                     | `/personnage/{slug}` |
| Liste des livres      | Afficher les livres I à VI dans l’ordre. Chaque carte contient l’image du livre, son nom et un lien vers sa fiche.                                                                                                                                                                                                                                 | `/livre`             |
| Fiche livre           | Afficher le nom du livre et toutes ses répliques, regroupées par personnage dans l’ordre alphabétique. Chaque groupe est identifié par le nom et le portrait du personnage. Prévoir un retour vers les livres.                                                                                                                                     | `/livre/{numero}`    |

Chaque carte de réplique affiche le texte entre guillemets français, ainsi que le nom du personnage, le titre de l’épisode et le livre d’origine lorsque l’API les renseigne. Prévoir des états de chargement, de liste vide et d’erreur. En cas d’échec, proposer de réessayer.

### Évolutions prévues en V2

- **Recherche et filtres** — Ajouter au listing des personnages la recherche par nom et le filtre par groupe représentés dans les maquettes. Prévoir un état « Aucun résultat » et la réinitialisation des critères.
- **Page aléatoire** — Ajouter la route dédiée `/aleatoire` et son entrée de navigation. La page affiche plusieurs répliques avec le nom et le portrait de leur personnage, à raison d’une carte par ligne sur mobile et de deux sur tablette et ordinateur. Le bouton « Une autre réplique » appelle `GET /random` et ajoute la réplique reçue à la liste. Prévoir un état de chargement et une requête fraîche pour chaque tirage. Un tirage peut donner une réplique déjà affichée.
- **Extraits audio** — Permettre l’écoute depuis les cartes de réplique. Les fichiers MP3 sont accessibles via `GET /sounds/:filename`. Vérifier la correspondance entre le fichier et la réplique avant de proposer un lecteur.

## Données et intégration de l’API

L’API de Kaamelott fournit les répliques au format JSON. Les quatre endpoints de répliques ci-dessous ont renvoyé un `status` de `1` lors de la vérification initiale, avec Perceval et le Livre I comme exemples pour les routes paramétrées. [Documentation de l’API Kaamelott](https://github.com/sin0light/api-kaamelott/blob/master/README.md)

| Endpoint relatif à `https://kaamelott.chaudie.re/api` | Utilisation dans le site                                                                                                                                                                           |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /all`                                            | Construire côté serveur l’index des personnages à partir des noms distincts dans `infos.personnage` et compter les répliques de chacun. Transmettre uniquement les données nécessaires aux cartes. |
| `GET /all/personnage/:personnage`                     | Charger les répliques du personnage sélectionné, tous livres confondus.                                                                                                                            |
| `GET /all/livre/:livre`                               | Charger toutes les répliques d’un livre et les regrouper par personnage pour la fiche du livre.                                                                                                    |
| `GET /random`                                         | Charger une citation pour le bloc « Réplique du moment » en V1, puis alimenter aussi la page aléatoire en V2.                                                                                      |
| `GET /personnage/:personnage/pic`                     | Récupérer le portrait associé au nom du personnage fourni par l’API.                                                                                                                               |

À l’intégration des maquettes, remplacer les images de personnages par les portraits de l’API sur l’accueil, dans le listing, sur les fiches personnage et dans les groupes de répliques des fiches livre. Construire l’URL à partir du nom de référence fourni par l’API, encodé pour préserver les espaces, les accents et les apostrophes. Conserver les cadres et le traitement visuel des portraits prévus par les maquettes. Si l’image est indisponible, afficher un visuel de remplacement neutre et laisser le nom lisible.

Les visuels des six livres seront fournis séparément et stockés dans `public/`.

### Typage et adaptation des réponses

- Centraliser dans un module d’adaptation dans `lib/` les interfaces qui décrivent le JSON de l’API, les appels `fetch()` côté serveur, la validation des réponses et leur conversion. Traiter le JSON reçu comme `unknown` jusqu’à validation. Distinguer une réplique d’une liste de répliques et traiter les erreurs HTTP, le `status: 0` et les réponses mal formées.
- Définir les modèles internes `Replique`, `Personnage` et `Livre`. Les pages et les composants utilisent ces modèles pour leurs données et leurs props. L’adaptateur encode les noms dans les URL et convertit les champs externes en données stables. Par exemple, il transforme `infos.saison` en numéro de livre de 1 à 6 et `infos.episode` en libellé d’épisode. Les champs qui peuvent manquer, comme l’épisode, sont représentés explicitement dans le modèle interne.
- Si l’API renomme un champ ou change la structure du JSON, modifier le contrat externe et la conversion dans le module d’adaptation. Par exemple, si `infos.saison` devient `infos.livre`, les pages continuent à lire le même numéro de livre dans `Replique`.

### Cache Next.js

Le projet utilise les Cache Components déjà activés par `cacheComponents: true`. Mettre en cache côté serveur les résultats validés de l’index des personnages et des listes de répliques par personnage ou par livre. Appliquer `"use cache"` aux fonctions concernées et choisir `cacheLife("hours")` comme profil initial. À partir d’une heure, une nouvelle consultation peut déclencher une revalidation en arrière-plan. Les paramètres du personnage ou du livre distinguent les entrées en cache. Ce délai sert de point de départ pour des données peu changeantes et pourra être ajusté selon les mesures. [Cache Next.js](https://nextjs.org/docs/app/getting-started/caching) · [Profils `cacheLife`](https://nextjs.org/docs/app/api-reference/functions/cacheLife)

Sur l’accueil, le premier affichage de la réplique du moment et chaque clic sur « Citation aléatoire » déclenchent une requête fraîche à `/random`. Prévoir un état de chargement pendant l’attente et vérifier en préproduction que le cache réduit les appels de listes et que chaque tirage déclenche bien un appel.

## Maquettes de référence

Les douze maquettes HTML définissent la composition des écrans sur mobile, tablette et ordinateur.

| Écran                       | Mobile                                                  | Tablette                                                    | Ordinateur                                                   |
| --------------------------- | ------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------ |
| Accueil                     | [Accueil mobile](maquette/home-mobile.html)             | [Accueil tablette](maquette/home-tablette.html)             | [Accueil ordinateur](maquette/home-desktop.html)             |
| Liste des personnages       | [Liste mobile](maquette/listing-personnage-mobile.html) | [Liste tablette](maquette/listing-personnage-tablette.html) | [Liste ordinateur](maquette/listing-personnage-desktop.html) |
| Fiche personnage (Perceval) | [Fiche mobile](maquette/personnage-detail-mobile.html)  | [Fiche tablette](maquette/personnage-detail-tablette.html)  | [Fiche ordinateur](maquette/personnage-detail-desktop.html)  |
| Fiche livre (Livre I)       | [Fiche mobile](maquette/livre-detail-mobile.html)       | [Fiche tablette](maquette/livre-detail-tablette.html)       | [Fiche ordinateur](maquette/livre-detail-desktop.html)       |

Pour la V1, appliquer les maquettes selon le périmètre fonctionnel ci-dessus. La liste des livres reprend les cartes de la section « Les Six Livres » de l’accueil.

Le composant `PersonnageList` affiche la liste des personnages et l’aperçu sur l’accueil. Il utilise `PersonnageCard` pour chaque carte.

Le composant réutilisable `PersonnageCard` reprend l’encadrement et l’ordre des éléments de la [maquette de la carte personnage](maquette/card%20personnage.html).

## Charte graphique

L’interface utilise un thème clair inspiré des manuscrits enluminés, avec des fonds parchemin et des encadrements bordeaux et dorés. Appliquer les couleurs et les styles de texte de la charte au thème Tailwind. [Charte graphique détaillée](maquette/charte%20grahique.md)

| Élément                                | Valeur et usage                                                                                                                                                         |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fond général                           | Parchemin `#E8DCC4`.                                                                                                                                                    |
| Fonds des cartes et zones secondaires  | Parchemin clair `#FCEFD7` pour les cartes de réplique et `#EDE1C9` pour les zones secondaires.                                                                          |
| Texte                                  | Encre brune `#2C221E` pour le texte courant et les citations, `#4D4634` pour le texte secondaire et `#775A19` pour les libellés dorés foncés.                           |
| Titres et boutons principaux           | Bordeaux `#6E1E1E`. Les boutons principaux utilisent un texte clair `#FCEFD7` et un fond plus foncé au survol `#601315`.                                                |
| Encadrements                           | Doré `#C5A059` pour les cadres de citations, les bordures des portraits et les accents décoratifs.                                                                      |
| Titres et intertitres                  | Uncial Antiqua en graisse 400. Le titre principal passe de 32 px sur mobile à 48 px sur tablette et ordinateur. Les grands titres de section passent de 26 à 36 px.     |
| Corps de texte et éléments d’interface | Lora pour les citations, la navigation et les métadonnées. Graisse 400 pour le corps de texte et 600 pour les libellés et les styles de titre `title-lg` et `title-md`. |

Reprendre les cadres de citation à double bordure, les coins légèrement arrondis et les portraits en médaillon lorsqu’ils figurent dans les maquettes. Appliquer l’échelle d’espacement de la charte et limiter les transitions de survol à un changement discret d’environ 150 ms.

## Choix du framework CSS

Bootstrap et Tailwind CSS permettent tous deux une approche mobile-first. Bootstrap fournit une grille Flexbox à douze colonnes et des composants prêts à l’emploi, ce qui facilite la création d’une interface standard. Tailwind CSS v4 permet de définir directement les règles de disposition des cartes, notamment les variantes de deux, trois, quatre ou six cartes par ligne, et de réutiliser les couleurs et les polices de la charte via le thème. Le projet retient Tailwind CSS v4 pour construire des composants réutilisables adaptés à cette charte et à ces dispositions. [Grille Bootstrap](https://getbootstrap.com/docs/5.3/layout/grid/) · [Responsive Tailwind CSS](https://tailwindcss.com/docs/responsive-design)

La partie 5 du TD sert de référence pour la démarche d’intégration de Tailwind CSS. Appliquer cette démarche à l’interface de Kaamelott Répliques.

## Interface responsive

L’interface est conçue d’abord pour le mobile. Les listes de cartes utilisent Flexbox avec retour à la ligne (`flex flex-wrap`). Les dispositions utilisent les seuils standards de Tailwind CSS v4. [Documentation Tailwind CSS](https://tailwindcss.com/docs/responsive-design)

| Disposition | Largeur du viewport                                     | Règles Tailwind                                                                                                                                                              |
| ----------- | ------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mobile      | Moins de `48rem` (768 px)                               | Classes sans préfixe. `sm:` à `40rem` (640 px) conserve le nombre de cartes par ligne prévu sur mobile.                                                                      |
| Tablette    | De `48rem` à moins de `64rem` (768 à moins de 1 024 px) | `md:` augmente le nombre de cartes dans les listes de personnages et de livres, ainsi que le nombre de répliques par ligne sur les fiches.                                   |
| Ordinateur  | Dès `64rem` (1 024 px)                                  | `lg:` affiche la navigation en permanence et augmente le nombre de cartes par ligne. `xl:` à `80rem` (1 280 px) et `2xl:` à `96rem` (1 536 px) conservent cette disposition. |

Le layout commun regroupe l’en-tête, une zone principale pour le contenu de la route et le pied de page. Reprendre le fond, les polices et les marges des maquettes. La zone principale occupe l’espace disponible afin que le pied de page reste en bas sur les pages courtes.

Le titre du site renvoie à l’accueil. La navbar de la V1 propose les liens « Personnage » (`/personnage`) et « Livre » (`/livre`). En dessous de `lg`, le bouton burger ouvre un panneau latéral à droite avec ces deux liens. L’icône pivote pour devenir une croix. Un second clic referme le panneau et rétablit le burger. Le panneau se ferme aussi avec `Échap` et la transition tient compte de la préférence de mouvement réduit.

Dans le bandeau d’accueil, la présentation et le bloc illustré s’empilent sur mobile et tablette, puis occupent deux colonnes sur ordinateur.

Les seuils sont choisis selon la largeur disponible pour le contenu. Avant 768 px, les répliques occupent toute la largeur de leur liste pour garder le texte et les métadonnées lisibles. À partir de 768 px, vérifier que deux citations tiennent côte à côte sur les fiches et que les noms restent lisibles avec quatre portraits par ligne dans le listing. À partir de 1 024 px, vérifier que les liens tiennent dans l’en-tête et que le bandeau d’accueil et les listes bénéficient de la largeur supplémentaire. Consigner dans le `README.md` les seuils validés et leur justification à partir de ces observations.

| Section ou page                              | Cartes par ligne sur mobile | Sur tablette | Sur ordinateur |
| -------------------------------------------- | --------------------------: | -----------: | -------------: |
| Accueil · Aperçu des personnages             |                           2 |            3 |              6 |
| Accueil · Sélection de répliques             |                           1 |            1 |              3 |
| Accueil · Les Six Livres et liste des livres |                           2 |            3 |              6 |
| Liste des personnages                        |                           2 |            3 |              5 |
| Fiche personnage · Répliques par livre       |                           1 |            2 |              2 |
| Fiche livre · Répliques par personnage       |                           1 |            2 |              2 |

## Accessibilité

- Structurer chaque page en HTML sémantique, avec une hiérarchie de titres et des liens et boutons aux libellés explicites. Donner un texte alternatif aux images informatives et un attribut `alt` vide aux images décoratives.
- Rendre le menu, les liens et le tirage utilisables au clavier. Vérifier `Tab`, `Entrée` et `Échap` selon le contrôle, conserver un focus visible et prévoir des cibles tactiles d’au moins 44 px dans le menu. Garder la citation lisible sur la carte.
- Viser les contrastes WCAG AA, soit au moins 4,5:1 pour le texte courant et 3:1 pour les grands textes. Vérifier les états de survol et de focus ainsi que le contraste des libellés. [Critères de contraste du W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Vérifier la lisibilité à 200 % de zoom et l’absence de défilement horizontal de 320 à 1 920 px. Corriger les débordements à la source sans les masquer avec `overflow-x: hidden`.

## Référencement naturel (SEO)

- Donner à chaque page un titre et une description propres. Utiliser `metadata` pour les pages fixes et `generateMetadata` pour les fiches de personnage ou de livre. Rendre les listes, les répliques et les liens de navigation disponibles dans le HTML rendu côté serveur. [Métadonnées Next.js](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- Définir des URL lisibles et stables, des URL canoniques sur le domaine de production et un `sitemap.xml` limité aux pages publiques à indexer. Vérifier les directives de `robots.txt` et l’absence d’indexation des URL de préproduction.
- Contrôler les titres, descriptions, liens et réponses HTTP des pages publiques en préproduction, puis vérifier sur le domaine de production le sitemap et les URL canoniques.

## Écoconception (Green IT)

- Réduire les données envoyées aux pages. Pour l’index des personnages, transmettre seulement les informations nécessaires aux cartes. Réutiliser les résultats mis en cache et limiter les composants client aux fonctions interactives.
- Servir des images adaptées à la largeur des cartes, dimensionnées et compressées. Charger les images hors écran à la demande. Limiter la taille des fichiers de polices aux variantes utilisées.
- Mesurer sur les pages principales le poids transféré et le nombre de requêtes. Relever les scores Lighthouse en mode mobile (performance, accessibilité, bonnes pratiques et SEO) et le score EcoIndex de chaque page sur la version compilée, via Vercel ou après `npm run build` puis `npm run start`. Comparer les résultats après les corrections.

## Stack et organisation

Le code des routes ira dans `app/`, les composants réutilisables dans `components/` et les services de données et leurs types dans `lib/`. Typer aussi les props et réserver les composants client aux interactions qui en ont besoin pour limiter le JavaScript envoyé au navigateur. Les routes dynamiques des fiches et les fichiers `loading.tsx` et `error.tsx` font partie des recommandations du module.

## Critères de recette V1

- [ ] Chaque carte de la liste des personnages et de la liste des livres affiche l’image et le nom attendus et ouvre la bonne fiche.
- [ ] Le compteur de chaque carte personnage correspond au nombre de répliques du personnage dans les données de l’API.
- [ ] La fiche personnage affiche toutes les répliques disponibles du personnage, regroupées par livre. La fiche livre affiche toutes les répliques disponibles du livre, regroupées par personnage avec son portrait.
- [ ] Sur l’accueil, le bouton « Citation aléatoire » remplace la réplique du moment sans changer de page. Deux clics successifs déclenchent deux appels à `/random`.
- [ ] Sur chaque écran et à chaque format, les images de personnages proviennent de l’API et correspondent aux noms affichés. Vérifier les noms avec accents, espaces ou apostrophes, ainsi que le visuel de remplacement en cas d’image indisponible.
- [ ] Chaque carte de réplique affiche la citation, le nom de l’épisode et le livre d’origine lorsque ces informations sont disponibles.
- [ ] Au moins trois endpoints distincts de l’API alimentent effectivement les écrans. Les états de chargement, de liste vide et d’erreur sont vérifiés.
- [ ] Au moins deux routes fonctionnent depuis la navigation du site. Comparer les quatre écrans de référence aux maquettes sur les trois formats et vérifier la palette, les polices, le menu et le nombre de cartes par ligne.
- [ ] Le listing affiche directement tous les personnages dans l’ordre alphabétique. Sur mobile et tablette, vérifier que le burger ouvre le menu à droite, devient une croix et revient à son état initial lorsque le menu se ferme.
- [ ] Une modification simulée du format de l’API est absorbée par l’adaptateur sans changement dans les pages ou les composants. Les pages affichent un état adapté si la réponse reste invalide.
- [ ] Une liste déjà mise en cache peut être consultée de nouveau avant revalidation sans nouvel appel à l’API. Deux livres distincts affichent chacun leurs propres répliques.

## Phases de tests et de déploiement

1. **Cadrage** — Tester les endpoints dans le navigateur, contrôler leurs conditions d’utilisation et leurs quotas, puis rédiger la fiche de cadrage du `README.md`. Utiliser les maquettes fournies comme références mobile, tablette et ordinateur.
2. **Développement et recette locale** — Définir les interfaces et la couche de service dans `lib/` à partir de réponses réelles. Construire de préférence les pages et composants avec des données simulées, puis brancher l’API réelle. Le module recommande de garder la trace de cette transition dans Git. Tester l’adaptateur avec des exemples de réplique unique, de liste vide, de format modifié et d’erreur. Vérifier les parcours, les états de chargement, de liste vide et d’erreur, ainsi que le cache. Compiler régulièrement, alimenter le journal et faire des commits décrivant chaque changement. Vérifier que le terminal de `npm run dev` ne signale aucune erreur pendant les parcours testés. Exécuter `npm run lint` et `npm run build`, puis tester la version compilée avec `npm run start`. Vérifier les dispositions à 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px, ainsi que le clavier, les contrastes et le zoom à 200 %. Sur un appareil réel, vérifier la lisibilité, le menu au toucher et l’ouverture d’une fiche. Utiliser le mode responsive et la limitation du débit pour vérifier les états de chargement. Dans l’onglet de rendu des outils de développement, émuler `prefers-color-scheme` et `prefers-reduced-motion` pour vérifier leur prise en compte lorsque l’interface adapte ses couleurs ou ses animations.
3. **Préproduction Vercel** — Publier le code compilable sur GitHub, puis importer le dépôt dans Vercel. Vérifier la détection de Next.js et renseigner les éventuelles variables d’environnement pour la préproduction et la production. Après une compilation locale réussie, déployer une prévisualisation depuis une branche. Vérifier les routes, les images et les métadonnées, puis réaliser les audits sur cette version compilée. Une note Lighthouse d’au moins 85 dans chaque catégorie en mode mobile est un objectif recommandé par le module. Corriger les défauts avant la mise en production.
4. **Production Vercel** — Déployer la version validée depuis `main`. Vérifier l’URL publique, les parcours principaux, le sitemap et les URL canoniques. Consulter les journaux Vercel en cas d’erreur et rétablir la dernière version validée si une régression bloque un parcours. [Environnements Vercel](https://vercel.com/docs/deployments/environments)

### Dépôt et documentation

- **Dépôt GitHub public** avec le code compilable, l’historique des commits et, si une clé est nécessaire, `.env.example`.
- **`README.md`** avec la fiche de cadrage en première section (nom, objectif, public, endpoints et parcours principal), la stack (Next.js App Router, TypeScript et Tailwind CSS) et la justification du choix de Tailwind. Documenter les commandes d’installation et de lancement et, si une clé est requise, son obtention et la configuration de `.env.local` à partir de `.env.example`. Présenter le plan des routes, les composants principaux, les services et les types, les endpoints appelés et leurs liens de documentation, ainsi que les seuils responsive et leur justification. Ajouter les captures de l’application finalisée sur mobile, tablette et ordinateur, les scores Lighthouse mobile et EcoIndex obtenus par page et l’URL publique Vercel.
- **Journal `AI_LOG.md`** préparé dans `docs/AI_LOG.md` au fil des fonctionnalités, puis placé à la racine du dépôt pour le livrable demandé par le module. Prévoir au moins trois entrées et documenter chaque usage significatif de l’IA. Consigner dans l’ordre la spécification rédigée avant le prompt, le prompt utilisé, l’analyse des éléments conservés, corrigés ou écartés avec leur justification, puis le protocole de vérification et les résultats effectivement obtenus. Préciser dans la spécification l’objectif, les contraintes, les critères d’acceptation et, selon le cas, la disposition attendue sur chaque format d’écran et la justification des seuils. Les demandes ponctuelles de syntaxe sont facultatives. Pour un projet réalisé sans IA, indiquer ce choix et documenter au moins trois composants clés avec leur spécification, leur réalisation et leur vérification.

### Barème

| Critère                                     | Points | Éléments évalués                                                                                                                                                                             |
| ------------------------------------------- | -----: | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Responsive et ergonomie                     |      6 | Approche mobile-first, changements de disposition, seuils justifiés par le contenu, navigation mobile, absence de débordement horizontal, cohérence visuelle et hiérarchie de l’information. |
| Intégration de l’API et logique Next.js     |      5 | Au moins trois endpoints exploités, données utiles et lisibles, services dans `lib/`, choix des composants serveur et client, cache, états de chargement et d’erreur, routes.                |
| Qualité du code et TypeScript               |      3 | Réponses et props typées, code lisible, dossiers organisés, composants réutilisables, lint et compilation sans erreur.                                                                       |
| Accessibilité, performance et écoconception |      3 | HTML sémantique, textes alternatifs, contrastes, clavier, images optimisées, volume de JavaScript maîtrisé, scores Lighthouse et EcoIndex.                                                   |
| Démarche, documentation et historique Git   |      3 | Spécifications, analyse et vérifications dans `AI_LOG.md`, contenu du `README.md` et commits réguliers et descriptifs.                                                                       |
| **Total**                                   | **20** |                                                                                                                                                                                              |

Le document officiel donne les modalités d’évaluation, dont la soutenance et les distinctions facultatives, ainsi que celles du rendu. [Partie 8 — Évaluation](Projet%20Responsive%20Web%20Design%20r%C3%A8gles.md#partie-8--évaluation) · [Partie 9 — Modalités de rendu](Projet%20Responsive%20Web%20Design%20r%C3%A8gles.md#partie-9--modalités-de-rendu)
