# Cahier des charges — Kaamelott Répliques

## Contexte et objectif

Dans le cadre du module Responsive Web Design, le projet consiste à réaliser un site web en français qui permet de retrouver et de découvrir les répliques de *Kaamelott*. Il s’adresse aux spectateurs qui se souviennent d’un personnage ou d’un livre de la série, ainsi qu’aux visiteurs qui souhaitent lire une citation au hasard. Les trois parcours doivent être utilisables sur téléphone, tablette et ordinateur.

Le projet est individuel et suit les [consignes techniques et critères d’évaluation du module](Projet%20Responsive%20Web%20Design%20r%C3%A8gles.md).

## Conditions de recevabilité

- Partir du starter officiel Next.js avec l’App Router et TypeScript. Utiliser Tailwind CSS v4 comme seul framework CSS et `fetch()` pour les données.
- Fournir au moins deux routes de navigation et un changement réel de disposition entre au moins deux formats d’écran.
- Appeler et exploiter au moins trois endpoints distincts d’une même API publique. Le module autorise les API publiques accessibles directement ou via une clé gratuite et exclut OAuth ainsi que les projets sur la météo, dont Open-Meteo. Vérifier que les conditions d’utilisation autorisent l’usage prévu et que les quotas conviennent au projet.
- Typer les réponses de l’API en TypeScript sans `any`. Garder les éventuelles clés côté serveur et publier uniquement les données utiles au site. Avant le premier envoi sur GitHub, vérifier que `.env.local`, `node_modules/` et `.next/` sont exclus du suivi Git. Si une clé est requise, fournir un `.env.example` avec des valeurs fictives et ajouter `!.env.example` au `.gitignore` si nécessaire. En cas de publication accidentelle d’une clé, la révoquer et la renouveler chez le fournisseur.
- Obtenir un `npm run build` sans erreur et rendre le site accessible publiquement sur Vercel.
- Fournir un `AI_LOG.md` à la racine du dépôt avec au moins trois entrées.

## Périmètre fonctionnel

| Parcours | Comportement attendu | Routes proposées |
| --- | --- | --- |
| Accueil | Présenter le site et donner accès aux trois parcours depuis la navigation principale. | `/` |
| Par personnage | Afficher une liste alphabétique des personnages pour lesquels l’API fournit des répliques. Chaque carte contient le portrait, le nom et un lien vers la fiche du personnage. La fiche affiche son nom, son portrait et toutes ses répliques, regroupées par livre dans l’ordre I à VI. | `/personnages`, `/personnages/[nom]` |
| Par livre | Afficher les livres I à VI dans l’ordre. Chaque carte contient l’image du livre, son nom et un lien vers sa fiche. La fiche affiche le nom du livre en titre et toutes ses répliques, regroupées par personnage dans l’ordre alphabétique. Chaque groupe est identifié par le nom et le portrait du personnage. | `/livres`, `/livres/[numero]` |
| Au hasard | Afficher une liste de répliques tirées au hasard. Chaque carte indique le nom et le portrait du personnage. Le bouton « Une autre réplique » déclenche un nouveau tirage et ajoute une carte à la liste. | `/aleatoire` |

Sur la page aléatoire et les fiches de détail, chaque carte de réplique affiche le texte, le nom de l’épisode et le livre d’origine lorsque l’API les renseigne. En cas de chargement, de liste vide ou d’échec de l’API, afficher un état adapté. En cas d’échec, proposer de réessayer.

### Évolution prévue en V2 — Extraits audio

La V2 permettra d’écouter l’extrait audio associé à une citation depuis sa carte, sur la page aléatoire et sur les fiches de détail. Les fichiers MP3 sont accessibles séparément via `GET /sounds/:filename`. Avant d’ajouter un lecteur à une carte, il faudra vérifier que le fichier correspond bien à la réplique affichée.

## Données et intégration de l’API

L’API de Kaamelott fournit les répliques au format JSON. Les quatre endpoints de répliques ci-dessous ont renvoyé un `status` de `1` lors de la vérification initiale, avec Perceval et le Livre I comme exemples pour les routes paramétrées. L’endpoint des portraits est indiqué d’après la [documentation de l’API Kaamelott](https://github.com/sin0light/api-kaamelott/blob/master/README.md).

| Endpoint relatif à `https://kaamelott.chaudie.re/api` | Utilisation dans le site |
| --- | --- |
| `GET /all` | Construire côté serveur l’index des personnages à partir des noms distincts dans `infos.personnage`. Transmettre à la page d’index les noms utiles à l’affichage. |
| `GET /all/personnage/:personnage` | Charger les répliques du personnage sélectionné, tous livres confondus. |
| `GET /all/livre/:livre` | Charger toutes les répliques d’un livre et les regrouper par personnage pour la fiche du livre. |
| `GET /random` | Charger une réplique par appel pour alimenter la liste aléatoire. |
| `GET /personnage/:personnage/pic` | Récupérer le portrait utilisé dans les cartes et les fiches. |

Les visuels des six livres seront fournis séparément et stockés dans `public/`.

### Typage et adaptation des réponses

- Centraliser dans un module d’adaptation dans `lib/` les interfaces qui décrivent le JSON de l’API, les appels `fetch()` côté serveur, la validation des réponses et leur conversion. Traiter le JSON reçu comme `unknown` jusqu’à validation. Distinguer une réplique d’une liste de répliques et traiter les erreurs HTTP, le `status: 0` et les réponses mal formées.
- Définir les modèles internes `Replique`, `Personnage` et `Livre`. Les pages et les composants utilisent ces modèles pour leurs données et leurs props. L’adaptateur encode les noms dans les URL et convertit les champs externes en données stables. Par exemple, il transforme `infos.saison` en numéro de livre de 1 à 6 et `infos.episode` en libellé d’épisode. Les champs qui peuvent manquer, comme l’épisode, sont représentés explicitement dans le modèle interne.
- Si l’API renomme un champ ou change la structure du JSON, modifier le contrat externe et la conversion dans le module d’adaptation. Par exemple, si `infos.saison` devient `infos.livre`, les pages continuent à lire le même numéro de livre dans `Replique`.

### Cache Next.js

Le projet utilise les Cache Components déjà activés par `cacheComponents: true`. Mettre en cache côté serveur les résultats validés de l’index des personnages et des listes de répliques par personnage ou par livre. Appliquer `"use cache"` aux fonctions concernées et choisir `cacheLife("hours")` comme profil initial. À partir d’une heure, une nouvelle consultation peut déclencher une revalidation en arrière-plan. Les paramètres du personnage ou du livre distinguent les entrées en cache. Ce délai sert de point de départ pour des données peu changeantes et pourra être ajusté selon les mesures. [Cache Next.js](https://nextjs.org/docs/app/getting-started/caching) · [Profils `cacheLife`](https://nextjs.org/docs/app/api-reference/functions/cacheLife)

Le tirage aléatoire reste dynamique. Le premier affichage et chaque clic sur « Une autre réplique » déclenchent une requête fraîche à `/random`. Prévoir un état de chargement pendant l’attente et vérifier en préproduction que le cache réduit les appels de listes et que chaque tirage déclenche bien un appel.

## Charte graphique

| Élément | Valeur |
| --- | --- |
| Fond général | `#E8DCC4` |
| Texte courant | `#2C221E` |
| Titres | `#6E1E1E` |
| Boutons et bordures | Bordeaux `#6E1E1E` et doré `#C5A059`. Les boutons principaux ont un fond bordeaux et un texte clair `#E8DCC4`. Le doré sert aux bordures décoratives. |
| Police des titres | Uncial Antiqua |
| Police du texte | Lora |

## Choix du framework CSS

Bootstrap et Tailwind CSS permettent tous deux une approche mobile-first. Bootstrap fournit une grille Flexbox à douze colonnes et des composants prêts à l’emploi, ce qui facilite la création d’une interface standard. Tailwind CSS v4 permet de définir directement les règles de disposition des cartes, notamment les variantes de deux, trois, quatre ou six cartes par ligne, et de réutiliser les couleurs et les polices de la charte via le thème. Le projet retient Tailwind CSS v4 pour construire des composants réutilisables adaptés à cette charte et à ces dispositions. [Grille Bootstrap](https://getbootstrap.com/docs/5.3/layout/grid/) · [Responsive Tailwind CSS](https://tailwindcss.com/docs/responsive-design)

La partie 5 du TD sert de référence pour la démarche d’intégration de Tailwind CSS. Appliquer cette démarche à l’interface de Kaamelott Répliques.

## Interface responsive

L’interface est conçue d’abord pour le mobile. Les listes de cartes utilisent Flexbox avec retour à la ligne (`flex flex-wrap`). Les dispositions utilisent les seuils standards de Tailwind CSS v4. [Documentation Tailwind CSS](https://tailwindcss.com/docs/responsive-design)

| Disposition | Largeur du viewport | Règles Tailwind |
| --- | --- | --- |
| Mobile | Moins de `48rem` (768 px) | Classes sans préfixe. `sm:` à `40rem` (640 px) conserve le nombre de cartes par ligne prévu sur mobile. |
| Tablette | De `48rem` à moins de `64rem` (768 à moins de 1 024 px) | `md:` augmente le nombre de cartes dans les listes de personnages et de livres. |
| Ordinateur | Dès `64rem` (1 024 px) | `lg:` affiche la navigation en permanence et augmente le nombre de cartes par ligne. `xl:` à `80rem` (1 280 px) et `2xl:` à `96rem` (1 536 px) conservent cette disposition. |

Le menu se replie en dessous de `lg`. Le `README.md` justifiera les seuils à partir de la largeur utile des cartes, de la lisibilité des citations et de la place nécessaire pour afficher les liens de navigation.

| Page | Cartes par ligne sur mobile | Sur tablette | Sur ordinateur |
| --- | ---: | ---: | ---: |
| Liste des personnages | 2 | 4 | 6 |
| Liste des livres | 2 | 3 | 6 |
| Répliques aléatoires | 1 | 1 | 2 |
| Fiche personnage | 1 | 1 | 2 |
| Fiche livre | 1 | 1 | 2 |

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

## Critères de recette

- [ ] Chaque carte de la liste des personnages et de la liste des livres affiche l’image et le nom attendus et ouvre la bonne fiche.
- [ ] La fiche personnage affiche toutes les répliques disponibles du personnage, regroupées par livre. La fiche livre affiche toutes les répliques disponibles du livre, regroupées par personnage avec son portrait.
- [ ] La page aléatoire présente plusieurs cartes avec le portrait et le nom du personnage. Le bouton « Une autre réplique » déclenche un nouvel appel à `/random` et ajoute le résultat. Un nouveau tirage peut donner la même réplique.
- [ ] Chaque carte de réplique affiche la citation, le nom de l’épisode et le livre d’origine lorsque ces informations sont disponibles.
- [ ] Au moins trois endpoints distincts de l’API alimentent effectivement les écrans. Les états de chargement, de liste vide et d’erreur sont vérifiés.
- [ ] Au moins deux routes fonctionnent depuis la navigation du site. La palette, les polices et le nombre de cartes par ligne correspondent à la charte et au tableau responsive.
- [ ] Une modification simulée du format de l’API est absorbée par l’adaptateur sans changement dans les pages ou les composants. Les pages affichent un état adapté si la réponse reste invalide.
- [ ] Une liste déjà mise en cache peut être consultée de nouveau avant revalidation sans nouvel appel à l’API. Deux livres distincts affichent chacun leurs propres répliques. Dans les journaux côté serveur, deux tirages successifs déclenchent deux appels à `/random`.

## Phases de tests et de déploiement

1. **Cadrage et données simulées** — Tester les endpoints dans le navigateur, contrôler leurs conditions d’utilisation et leurs quotas, puis rédiger la fiche de cadrage du `README.md`. Préparer des maquettes fonctionnelles mobile-first pour mobile et ordinateur. Définir les interfaces à partir de réponses réelles et tester l’adaptateur avec des exemples de réplique unique, de liste vide, de format modifié et d’erreur. Le module recommande de garder dans Git la trace du passage des données simulées à l’API réelle.
2. **Intégration et recette locale** — Brancher l’API réelle et vérifier les parcours, les états d’erreur et le cache. Compiler régulièrement, alimenter le journal et faire des commits décrivant chaque changement. Vérifier que le terminal de `npm run dev` ne signale aucune erreur pendant les parcours testés. Exécuter `npm run lint` et `npm run build`, puis tester la version compilée avec `npm run start`. Vérifier les dispositions à 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px, puis tester le clavier, les contrastes, le zoom à 200 % et le menu au toucher sur un appareil réel. Utiliser le mode responsive et la limitation du débit pour vérifier les états de chargement. Émuler `prefers-color-scheme` et `prefers-reduced-motion` pour vérifier leur prise en compte lorsque l’interface adapte ses couleurs ou ses animations.
3. **Préproduction Vercel** — Importer le dépôt GitHub dans Vercel, vérifier la détection de Next.js et renseigner les éventuelles variables d’environnement pour la préproduction et la production. Après une compilation locale réussie, déployer une prévisualisation depuis une branche. Vérifier les routes, les images et les métadonnées, puis réaliser les audits sur cette version compilée. Une note Lighthouse d’au moins 85 dans chaque catégorie en mode mobile est un objectif recommandé par le module. Corriger les défauts avant la mise en production.
4. **Production Vercel** — Déployer la version validée depuis `main`. Vérifier l’URL publique, les parcours principaux, le sitemap et les URL canoniques. Consulter les journaux Vercel en cas d’erreur et rétablir la dernière version validée si une régression bloque un parcours. [Environnements Vercel](https://vercel.com/docs/deployments/environments)

### Dépôt et documentation

- **Dépôt GitHub public** avec le code compilable, l’historique des commits et, si une clé est nécessaire, `.env.example`.
- **`README.md`** avec la fiche de cadrage en première section (nom, objectif, public, endpoints et parcours principal), la stack (Next.js App Router, TypeScript et Tailwind CSS) et la justification du choix de Tailwind. Documenter les commandes d’installation et de lancement et, si une clé est requise, son obtention et la configuration de `.env.local` à partir de `.env.example`. Présenter le plan des routes, les composants principaux, les services et les types, les endpoints appelés et leurs liens de documentation, les seuils responsive et leur justification, les captures mobile, tablette et ordinateur, les scores d’audit et l’URL Vercel.
- **`AI_LOG.md`** avec au moins trois entrées. Pour chaque usage significatif de l’IA, consigner dans l’ordre la spécification rédigée avant le prompt, le prompt, l’analyse des éléments conservés, corrigés ou écartés avec leur justification, puis le protocole de vérification effectué. Préciser dans la spécification l’objectif, les contraintes, les critères d’acceptation et, selon le cas, la disposition attendue sur chaque format d’écran et la justification des seuils. Les demandes ponctuelles de syntaxe sont facultatives. Pour un projet réalisé sans IA, indiquer ce choix et documenter au moins trois composants clés avec leur spécification, leur réalisation et leur vérification.

### Barème

| Critère | Points | Éléments évalués |
| --- | ---: | --- |
| Responsive et ergonomie | 6 | Approche mobile-first, changements de disposition, seuils justifiés par le contenu, navigation mobile, absence de débordement horizontal, cohérence visuelle et hiérarchie de l’information. |
| Intégration de l’API et logique Next.js | 5 | Au moins trois endpoints exploités, données utiles et lisibles, services dans `lib/`, choix des composants serveur et client, cache, états de chargement et d’erreur, routes. |
| Qualité du code et TypeScript | 3 | Réponses et props typées, code lisible, dossiers organisés, composants réutilisables, lint et compilation sans erreur. |
| Accessibilité, performance et écoconception | 3 | HTML sémantique, textes alternatifs, contrastes, clavier, images optimisées, volume de JavaScript maîtrisé, scores Lighthouse et EcoIndex. |
| Démarche, documentation et historique Git | 3 | Spécifications, analyse et vérifications dans `AI_LOG.md`, contenu du `README.md` et commits réguliers et descriptifs. |
| **Total** | **20** | |
