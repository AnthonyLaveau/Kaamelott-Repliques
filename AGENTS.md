# Guide de contribution au dépôt

## Structure du projet

Kaamelott Répliques est un site responsive en français pour consulter les répliques de la série. Il utilise l’App Router de Next.js, TypeScript et Tailwind CSS v4.

- `app/` contient les routes. `app/page.tsx` correspond à l’accueil, `app/layout.tsx` définit la structure commune et `app/globals.css` rassemble les styles globaux et les variables du thème.
- `components/` accueille les composants réutilisables, comme `Navbar.tsx`. Place les ressources statiques dans `public/` et les services de données, les types et l’adaptateur de l’API dans `lib/`.
- Consulte `docs/cahier-des-charges.md` pour les choix fonctionnels et techniques et `docs/Projet Responsive Web Design règles.md` pour les exigences du module.

## Commandes de développement

- `npm ci` installe les dépendances à partir de `package-lock.json`. La version de Next.js installée requiert Node.js 20.9 ou une version ultérieure.
- `npm run dev` lance le serveur de développement à l’adresse `http://localhost:3000`.
- `npm run lint` applique les règles ESLint de Next.js et de TypeScript.
- `npm run build` vérifie les types et compile le site pour la production. Lance ensuite `npm run start` pour tester le site compilé en local.

## Conventions de code

Utilise TypeScript en mode strict, deux espaces d’indentation et le PascalCase pour les composants réutilisables. Respecte les noms de fichiers de l’App Router, comme `page.tsx`. Centralise la validation et la conversion des réponses de l’API dans `lib/` et utilise les modèles internes dans les composants. Conserve les éventuelles clés d’API côté serveur dans `.env.local`. Conçois l’interface en français et applique les utilitaires Tailwind selon une approche mobile-first.

## Vérifications et revue

Exécute le lint et la compilation. Vérifie les routes modifiées sur mobile, tablette et ordinateur, puis teste la navigation au clavier et le zoom à 200 %. Lance les audits Lighthouse en mode mobile et EcoIndex sur la version compilée.

Rédige des intitulés de commit courts et descriptifs. Dans les demandes de fusion, résume les changements et les vérifications, indique les tickets associés s’il y en a et joins des captures aux tailles d’écran concernées pour les changements visuels.

## Consignes Next.js

Avant toute modification du code, consulte la documentation fournie avec la version installée dans `node_modules/next/dist/docs/`. Tiens compte des avis de dépréciation et des rappels de mise à niveau, selon les consignes de l’utilisateur. À chaque démarrage, `next dev` peut rétablir les deux blocs suivants en anglais.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
