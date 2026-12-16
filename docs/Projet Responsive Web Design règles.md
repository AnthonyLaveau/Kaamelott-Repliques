# Responsive Web Design - Projet Evalué

## Partie 0 – Présentation

### Objectif

Concevoir, réaliser et **mettre en production** une application web responsive exploitant les données d’une **API publique**. Le projet est **individuel**.

Le projet mobilise l’ensemble du module :

| Compétence                                                              | Supports de référence |
| ----------------------------------------------------------------------- | --------------------- |
| Concevoir une interface responsive, mobile-first, fondée sur le contenu | Cours, Parties 2 à 6  |
| Intégrer une API publique dans une application Next.js typée            | TD, Parties 2 et 3    |
| Mettre en œuvre un framework CSS (Bootstrap ou Tailwind CSS)            | TD, Parties 4 et 5    |
| Recourir à l’IA générative de manière réfléchie et argumentée           | Cours, Partie 9       |

### Synthèse des livrables

| Livrable             | Description                                           |
| -------------------- | ----------------------------------------------------- |
| Dépôt GitHub         | Code source, `README.md`, `AI_LOG.md`, `.env.example` |
| Application en ligne | URL de déploiement Vercel                             |
| Soutenance           | Démonstration et échange individuel                   |

---

## Partie 1 – Sujet

### 1.1 Énoncé

Chaque étudiant choisit une **API publique** et conçoit une application qui en restitue les données de manière **lisible, utile et ergonomique**, sur mobile, tablette et desktop.

L’application doit répondre à un besoin identifiable : elle s’adresse à un public précis et lui permet d’accomplir une tâche (consulter, rechercher, comparer, suivre…). La présentation du projet dans le `README.md` explicite ce besoin (voir 7.2).

### 1.2 Choix de l’API

L’API est **librement choisie**, sous les conditions suivantes :

- elle est **publique** et ne requiert pas d’authentification complexe (une clé d’API gratuite est acceptée ; OAuth est exclu) ;
- ses conditions d’utilisation autorisent l’usage envisagé, et ses quotas sont compatibles avec le projet ;
- elle propose **au moins trois endpoints** exploitables (voir Partie 2).

**L’API Open-Meteo et toute application sur le thème de la météo sont exclues**, l’application de démonstration du TD reposant sur ce sujet.

Le TD (Partie 3) présente la démarche de lecture d’une documentation d’API et propose un catalogue d’API publiques.

### 1.3 Stack technique imposée

| Composant     | Exigence                                                                                        |
| ------------- | ----------------------------------------------------------------------------------------------- |
| Framework     | **Next.js** (App Router), créé à partir du **starter officiel TypeScript**                      |
| Langage       | **TypeScript**                                                                                  |
| Framework CSS | **Un seul** au choix : **Bootstrap** (CSS seul ou `react-bootstrap`) **ou** **Tailwind CSS v4** |
| Données       | `fetch()` (Axios toléré)                                                                        |
| Hébergement   | **Vercel**                                                                                      |

La partie du TD correspondant au framework retenu (Partie 4 pour Bootstrap, Partie 5 pour Tailwind CSS) sert de **référence méthodologique**. L’application de démonstration n’est pas à reproduire : seule la démarche est à transposer.

---

## Partie 2 – Exigences techniques

Les exigences suivantes conditionnent la recevabilité du projet.

- **Responsive conditionnel** pour au moins **deux types de supports** (SM / MD / LG) : la mise en page change effectivement de structure d’un support à l’autre.
- Au moins **trois endpoints** d’une même API publique appelés et **exploités** dans l’application (quel que soit le verbe HTTP ; trois appels `GET` sont acceptés).
- Au moins **deux routes** de navigation.
- Réponses de l’API **typées** (aucun `any`).
- **Aucune information sensible ou inutile** en ligne : clé d’API utilisée **côté serveur uniquement**, fichier `.env.local` et dossier `node_modules` non versionnés, fichier `.env.example` fourni lorsque l’API requiert une clé.
- `npm run build` s’exécute **sans erreur**.
- Application **déployée sur Vercel** et accessible publiquement.
- Fichier **`AI_LOG.md`** comportant au moins **trois entrées** (voir Partie 4).

### Recommandations

Les éléments suivants ne sont pas exigés, mais ils sont valorisés dans les critères d’évaluation (Partie 8) :

| Recommandation                                                               | Critère concerné                   |
| ---------------------------------------------------------------------------- | ---------------------------------- |
| Page de détail sur une route dynamique (`/element/[id]`)                     | Intégration API et logique Next.js |
| États de chargement et d’erreur (`loading.tsx`, `error.tsx`)                 | Intégration API et logique Next.js |
| Démarche « données simulées, puis API réelle » visible dans l’historique Git | Démarche                           |
| Points de rupture fondés sur le contenu et justifiés dans le `README.md`     | Responsive Design et ergonomie     |

---

## Partie 3 – Démarche

### Sprint 1 — Cadrage

- Choisir une API et **tester ses endpoints** dans le navigateur.
- Rédiger la **fiche de cadrage**, qui constitue la première section du `README.md` :
  - nom du projet, objectif, public visé ;
  - endpoints utilisés ;
  - parcours utilisateur principal.
- Réaliser des **maquettes fonctionnelles mobile-first** (papier ou outil de maquettage), a minima pour un petit et un grand écran.
- Choisir le framework CSS et justifier ce choix.

### Sprint 2 — Développement

- Créer le projet à partir du starter officiel (TD, 4.1 ou 5.1).
- Définir les **types** à partir de réponses réelles de l’API, puis la **couche de service** dans `lib/`.
- Construire les pages et les composants, de préférence à partir de **données simulées** (TD, 3.5).
- Brancher l’application sur l’API réelle.
- Alimenter `AI_LOG.md` au fur et à mesure.
- **Compiler régulièrement** (`npm run build`) et versionner par commits réguliers.

### Sprint 3 — Finalisation

- Vérifier le comportement responsive (Partie 5).
- Déployer sur Vercel (Partie 6).
- Finaliser le `README.md` et les captures d’écran.

---

## Partie 4 – Le journal `AI_LOG.md`

### 4.1 Principe

Le recours à l’IA générative est **autorisé**. Chaque usage **significatif** (génération d’un composant, d’une mise en page, d’une logique d’appel d’API, débogage non trivial) donne lieu à une entrée, structurée **selon l’ordre suivant** :

1. **Spécification**, rédigée **préalablement** au prompt (Cours, 9.2).
2. **Prompt** utilisé.
3. **Analyse du résultat** : éléments conservés, corrigés ou rejetés, avec leur justification.
4. **Vérification** : protocole de test mis en œuvre.

Le journal comporte **au moins trois entrées**. Les requêtes ponctuelles portant sur la syntaxe n’ont pas à y figurer.

En l’absence de recours à l’IA, ce choix est mentionné dans le fichier, accompagné d’au moins trois entrées décrivant la démarche suivie pour des composants clés (spécification, réalisation, vérification).

### 4.2 Modèle

```markdown
# AI_LOG

## Entrée 1 — [Nom du composant / de la fonctionnalité]

### 1. Spécification (rédigée avant le prompt)

- **Objectif** :
- **Comportement responsive** :
  - Petit écran :
  - Moyen écran :
  - Grand écran :
  - Justification des seuils :
- **Contraintes** (accessibilité, performance, sémantique, typage) :
- **Critères d’acceptation** :

### 2. Prompt

> (copier le prompt)

### 3. Analyse du résultat

| Élément proposé | Décision                    | Justification |
| --------------- | --------------------------- | ------------- |
|                 | Conservé / Corrigé / Rejeté |               |

### 4. Vérification

- [ ] Testé à 320px, 768px, 1280px
- [ ] Testé au clavier
- [ ] Testé avec agrandissement à 200 %
- [ ] `npm run build` sans erreur
- Autres :
```

### 4.3 Exemple d’analyse attendue

| Élément proposé                                    | Décision | Justification                                                                                                           |
| -------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------- |
| Menu en `<div onClick>`                            | Rejeté   | Inaccessible au clavier ; remplacé par un `<button>` doté de `aria-expanded`                                            |
| `fetch(url, { next: { revalidate: 600 } })`        | Corrigé  | Pratique antérieure au mode Cache Components activé dans le projet ; remplacé par `"use cache"` et `cacheLife("hours")` |
| Grille de 6 colonnes fixes                         | Corrigé  | Illisible sous 1024px ; remplacée par une grille de 1, 2 puis 3 colonnes                                                |
| `min-h-screen` sur le bandeau principal            | Corrigé  | Contenu masqué par la barre d’adresse mobile ; remplacé par `min-h-svh`                                                 |
| Réponse d’API typée `any`                          | Corrigé  | Typage perdu ; interface définie dans `lib/` à partir d’une réponse réelle                                              |
| Construction des paramètres avec `URLSearchParams` | Conservé | Lisible ; encodage correct des valeurs                                                                                  |

---

## Partie 5 – Tests et audit

### 5.1 Outils

| Outil                                                                      | Usage                                                                                                |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `npm run build`                                                            | Vérification du typage et des contraintes de rendu avant tout déploiement                            |
| Outils de développement – mode responsive (`Ctrl+Shift+M` / `Cmd+Shift+M`) | Simulation de largeurs et de terminaux, limitation du débit réseau                                   |
| Outils de développement – onglet _Rendering_                               | Émulation de `prefers-color-scheme` et `prefers-reduced-motion`                                      |
| **Lighthouse** (intégré aux outils de développement de Chrome)             | Évaluation de la performance, de l’accessibilité, des bonnes pratiques et du SEO, **en mode mobile** |
| **EcoIndex** (ecoindex.fr ou extension de navigateur)                      | Évaluation de l’éco-conception de chaque page                                                        |
| Terminaux physiques                                                        | Le test sur appareil réel demeure indispensable                                                      |

Les audits Lighthouse et EcoIndex se réalisent sur la **version compilée** (URL Vercel, ou `npm run build` puis `npm run start`), et non sur le serveur de développement, dont les performances ne sont pas représentatives.

### 5.2 Liste de contrôle

- `npm run build` s’exécute sans erreur, et le terminal du serveur de développement n’affiche aucune erreur.
- Aucun défilement horizontal de **320px** à **1920px**, sans recours à `overflow-x: hidden`.
- Agrandissement à **200 %** : contenu lisible et utilisable.
- Navigation complète **au clavier** (Tab, Entrée, Échap), avec un focus visible.
- Menu mobile utilisable au toucher (cibles d’au moins 44px).
- Images dimensionnées, attributs `alt` pertinents.
- Contrastes suffisants.
- États de chargement, d’erreur et « aucun résultat » pris en compte.
- Scores Lighthouse (mode mobile) et EcoIndex relevés.

---

## Partie 6 – Mise en ligne sur Vercel

Les principes communs aux plateformes d’hébergement et les spécificités de Vercel sont présentés dans le TD (2.10).

1. **Vérifier la compilation en local**

```bash
npm run build
```

1. **Pousser le projet sur GitHub** (le starter a déjà initialisé un dépôt Git local)

```bash
git add .
git commit -m "feat: version initiale"
git branch -M main
git remote add origin https://github.com/votre-pseudo/votre-projet.git
git push -u origin main
```

1. Sur **vercel.com**, s’authentifier avec GitHub, puis sélectionner **Add New → Project** et importer le dépôt.
2. Vérifier que le framework détecté est **Next.js** (aucun paramètre à modifier).
3. Renseigner, le cas échéant, les **variables d’environnement** figurant dans `.env.local` (rubrique _Environment Variables_).
4. Lancer le déploiement (**Deploy**) et relever l’URL attribuée.

Dès lors, tout `push` sur la branche `main` entraîne une **mise en production**, et toute autre branche donne lieu à une **URL de prévisualisation**.

**Attention.**

- Avant le premier `push`, vérifier que `node_modules/`, `.next/` et `.env.local` sont exclus du suivi Git (c’est le cas avec le `.gitignore` du starter).
- Le `.gitignore` du starter exclut également `.env.example` : ajouter la ligne `!.env.example` pour le versionner.
- Une clé d’API commitée par erreur doit être considérée comme **compromise** : la supprimer du code ne suffit pas, elle reste dans l’historique Git. Elle doit être **révoquée et régénérée** auprès du fournisseur de l’API.

---

## Partie 7 – Livrables

### 7.1 Contenu du dépôt

| Élément        | Exigence                                     |
| -------------- | -------------------------------------------- |
| Code source    | Projet Next.js complet, compilable           |
| `README.md`    | Contenu détaillé en 7.2                      |
| `AI_LOG.md`    | À la racine du dépôt, au moins trois entrées |
| `.env.example` | Lorsque l’API requiert une clé               |
| Historique Git | Commits réguliers et explicites              |

### 7.2 Contenu du `README.md`

| Section             | Contenu attendu                                                                                                                              |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| Présentation        | Objet, finalité et public visé du projet                                                                                                     |
| Stack technique     | Next.js, TypeScript, framework CSS retenu et **justification de ce choix**                                                                   |
| Lancement du projet | Obtention de la clé d’API le cas échéant, configuration de `.env.local` à partir de `.env.example`, commandes d’installation et de lancement |
| Architecture        | Plan des routes, composants principaux, services et types                                                                                    |
| API                 | Liste des endpoints appelés et liens vers leur documentation                                                                                 |
| Responsive          | Points de rupture retenus et leur justification                                                                                              |
| Captures d’écran    | Mobile, tablette et desktop                                                                                                                  |

### Modèle de `README.md`

```markdown
# Nom du projet

> Une phrase de présentation.

**Application en ligne :** https://votre-projet.vercel.app

## Présentation

- **Objet :**
- **Finalité :**
- **Public visé :**

## Stack technique

- Next.js (App Router), TypeScript
- Framework CSS : … — justification : …

## Lancement du projet

1. Obtenir une clé d’API : …
2. Copier `.env.example` en `.env.local` et renseigner la clé
3. `npm install`
4. `npm run dev`, puis ouvrir http://localhost:3000

## Architecture

| Route | Contenu |
| ----- | ------- |
| `/`   | …       |

- `components/` : …
- `lib/` : …

## API

| Endpoint | Usage | Documentation |
| -------- | ----- | ------------- |
|          |       |               |

## Responsive

| Point de rupture | Changement de mise en page | Justification |
| ---------------- | -------------------------- | ------------- |
|                  |                            |               |

## Captures d’écran

| Mobile               | Tablette               | Desktop               |
| -------------------- | ---------------------- | --------------------- |
| ![](docs/mobile.png) | ![](docs/tablette.png) | ![](docs/desktop.png) |
```

---

## Partie 8 – Évaluation

### 8.1 Barème

| Critère                                | Points | Éléments évalués                                                                                                                                                                                                                                                   |
| -------------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Responsive Design et ergonomie**     | 7      | Approche mobile-first ; changements de structure effectifs selon les supports ; points de rupture fondés sur le contenu et justifiés ; absence de défilement horizontal ; navigation adaptée aux petits écrans ; cohérence visuelle et hiérarchie de l’information |
| **Intégration API et logique Next.js** | 5      | Trois endpoints réellement exploités ; pertinence et lisibilité des données restituées ; couche de service dans `lib/` ; usage justifié des composants serveur et client ; mise en cache ; gestion des erreurs et des états de chargement ; routes                 |
| **Qualité du code et TypeScript**      | 4      | Typage des réponses et des props ; organisation des dossiers ; composants réutilisables ; lisibilité ; lint et compilation sans erreur                                                                                                                             |
| **Démarche**                           | 4      | Qualité du `AI_LOG.md` (spécifications préalables, analyse critique, vérifications) ; complétude du `README.md` ; régularité et clarté de l’historique Git                                                                                                         |
| **Total**                              | **20** |                                                                                                                                                                                                                                                                    |

### 8.2 Distinctions

Ces distinctions apportent jusqu’à **1,5 point supplémentaire** au total.

| Distinction          | Bonus | Description                                     |
| -------------------- | ----- | ----------------------------------------------- |
| **Best UI/UX**       | +1    | Interface la plus agréable et la plus cohérente |
| **Clean Code Award** | +0,5  | Code clair, bien organisé, commenté             |

---

## Partie 9 – Modalités de rendu

- **Date limite :** <u>Dimanche 20 Décembre 23h59 (corrections lundi matin)</u>
- **Destinataire :** julien.couraud@reseau-cd.net
- **Objet du mail :** **[B2DEV - RWD] NOM Prénom**
- **Contenu du mail :**
  - lien du dépôt GitHub ;
  - lien de l’application déployée sur Vercel.

Le dépôt doit être **public** à la date limite. Les commits postérieurs à cette date ne sont pas pris en compte.
