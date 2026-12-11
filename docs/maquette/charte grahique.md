---
name: "Kaamelott Réplique"
description: "Système de design éditorial médiéval sur parchemin chaud (#E8DCC4), encre brune (#2C221E), rouge royal (#6E1E1E) et or patiné (#C5A059), associant Uncial Antiqua et Lora."
---

## Overview

**Kaamelott Réplique** est une archive vivante et interactive dédiée aux répliques cultes de la série Kaamelott. L'interface s'inspire des manuscrits enluminés et des chroniques arthuriennes, tout en offrant une lecture éditoriale fluide, responsive et moderne.

- **Personnalité :** Chaleureuse, théâtrale, authentique et structurée comme un codex de la Table Ronde.
- **Style :** Éditorial médiéval tactile — surfaces parcheminées, cadres de citations ornementés en or patiné et rouge royal, illustrations peintes à l'huile et portraits médaillons.
- **Mode :** Clair uniquement (parchemin `#E8DCC4`).

## Colors

La palette préserve strictement les quatre couleurs de la charte d'origine, enrichies de nuances tonales pour les cartes surélevées, les états de survol et les métadonnées tout en garantissant un contraste WCAG AA.

- **Primary (`#6E1E1E`) :** Rouge royal pour les titres majeurs, boutons principaux, icônes de lecture audio et filets d'enluminure.
- **Secondary (`#C5A059`) :** Or patiné pour les cadres de citations, bordures de portraits et accents héraldiques.
- **Surface (`#E8DCC4`) :** Parchemin chaud principal, accompagné de `surface-container-low` (`#FCEFD7`) pour les cartes de répliques et `surface-container` (`#EDE1C9`) pour les zones secondaires.
- **On-Surface (`#2C221E`) :** Encre brun foncé pour le corps de texte et les citations.

```yaml
colors:
  primary: "#6E1E1E"
  on-primary: "#FCEFD7"
  primary-hover: "#601315"
  secondary: "#C5A059"
  on-secondary: "#2C221E"
  gold-dark: "#775A19"
  gold-light: "#FFEFD7"
  surface: "#E8DCC4"
  on-surface: "#2C221E"
  surface-container: "#EDE1C9"
  on-surface-container: "#2C221E"
  surface-container-low: "#FCEFD7"
  on-surface-container-low: "#2C221E"
  surface-container-high: "#D1C5AE"
  on-surface-container-high: "#2C221E"
  on-surface-variant: "#4D4634"
  outline: "#9A907B"
```

## Typography

Les titres utilisent **Uncial Antiqua** (graisse 400 native) pour évoquer la calligraphie celtique et arthurienne. Tout le texte courant, les citations, la navigation et les métadonnées utilisent **Lora** pour une lisibilité irréprochable sur desktop comme sur mobile.

```yaml
typography:
  display-lg:
    fontFamily: "Uncial Antiqua"
    fontSize: 48px
    fontWeight: 400
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Uncial Antiqua"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Uncial Antiqua"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Uncial Antiqua"
    fontSize: 26px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Uncial Antiqua"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Uncial Antiqua"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Lora"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lora"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lora"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lora"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lora"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Lora"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Lora"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

La mise en page repose sur une grille fluide centrée (`max-w-7xl`, 12 colonnes sur desktop, 2 colonnes sur mobile pour les portraits et livres, 1 colonne pour les citations) avec une échelle stricte de multiples de `4px` et `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

La hiérarchie visuelle repose sur des couches tonales de parchemin (`surface` -> `surface-container` -> `surface-container-low`) soulignées par de fins filets or patiné (`secondary`) ou rouge royal (`primary`), sans ombres portées lourdes ni flou de verre. Les cartes de citations utilisent un double encadrement inspiré des enluminures pour mettre en valeur le texte.

## Shapes

Les formes combinent des coins légèrement adoucis (`4px` et `8px`) pour les boutons et cartes de parchemin afin de garder un aspect manuscrit structuré, et des médaillons circulaires (`full`) pour certains portraits ou badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Les transitions sont sobres et immédiates : un léger changement de teinte ou d'échelle au survol (`150ms`) sur les boutons et cartes de personnages, sans animation continue ni boucle décorative.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Ton :** Éditorial, complice avec les fans de Kaamelott, sans jargon technique.
- **Libellés d'action :** Verbes ou intentions claires en français (*Tirer une réplique*, *Explorer par personnage*, *Écouter l'extrait*, *Voir la suite*).
- **Citations :** Toujours encadrées de guillemets français (`« ... »`), accompagnées du nom du personnage, du Livre et du titre de l'épisode.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Avatar** → `@components/avatar.html` — `avatar-image`, `avatar-editable`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
