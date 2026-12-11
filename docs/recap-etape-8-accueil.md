# Récapitulatif de l’étape 8 — Page d’accueil

La page `/` présente le bandeau illustré, la réplique du moment, six personnages, les extraits de la semaine et les six livres. La composition est définie dans [app/page.tsx](../app/page.tsx). Les références de mise en page sont les maquettes [mobile](maquette/home-mobile.html), [tablette](maquette/home-tablette.html) et [ordinateur](maquette/home-desktop.html).

## Sections et contenus

| Section | Mise en œuvre |
| --- | --- |
| Bandeau | Visuel [header-home-kaamelott-replique.webp](../public/header-home-kaamelott-replique.webp) chargé avec `next/image`. Les boutons illustrés « Par personnage » et « Par livre » rejoignent les sections de la page. [AccueilBandeau.tsx](../components/AccueilBandeau.tsx) |
| Réplique du moment | Citation de Perceval, « C’est pas faux. », dans un cadre parchemin. La réplique est définie dans la sélection de l’accueil. [AccueilRepliqueDuMoment.tsx](../components/AccueilRepliqueDuMoment.tsx) |
| Personnages | Arthur, Perceval, Karadoc, Léodagan, Bohort et Merlin dans l’ordre des maquettes. Les portraits et compteurs utilisent l’API. Chaque carte ouvre la fiche du personnage. [AccueilPersonnages.tsx](../components/AccueilPersonnages.tsx) |
| Extraits de la semaine | Extraits d’Arthur dans « Couteaux et fourchettes », de Karadoc dans « Le Pain » et de Perceval dans « Ambidextrie ». Chaque carte présente le portrait, la réplique et ses références. [AccueilExtraits.tsx](../components/AccueilExtraits.tsx) |
| Les Six Livres | Icône de livre, titre et nombre d’épisodes pour chaque carte. La carte ouvre la fiche correspondante. [AccueilLivres.tsx](../components/AccueilLivres.tsx) |

Les personnages, la réplique du moment, les extraits et les nombres d’épisodes se modifient dans [lib/accueil.ts](../lib/accueil.ts). Le Livre IV affiche 99 épisodes selon le décompte de diffusion, contre 100 sur les maquettes. [Timepilot, liste des saisons](https://timepilot.co/serie/kaamelott) · [TheTVDB, ordre de diffusion](https://thetvdb.com/series/kaamelott)

## Disposition responsive

| Format | Bandeau | Personnages et livres | Extraits |
| --- | --- | --- | --- |
| Mobile, moins de 768 px | Image, titre et boutons empilés, puis citation. | Deux cartes par ligne. | Arthur et Karadoc, une carte par ligne. |
| Tablette, de 768 à 1 023 px | Présentation et boutons avant l’image et la citation. | Trois cartes par ligne. | Trois extraits, une carte par ligne. |
| Ordinateur, à partir de 1 024 px | Présentation à gauche, image et citation à droite. | Six cartes par ligne. | Trois extraits côte à côte. |

## Vérifications et limites

- Le build de la copie de travail a réussi. Le lint a signalé un avertissement existant sur l’image de la page 404.
- Dans Chrome, les dispositions ont été contrôlées à 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px. Le chargement du WebP, les ancres et les liens vers une fiche personnage et une fiche livre ont été vérifiés.
- Les compteurs et les portraits de remplacement ont été testés avec des réponses simulées. Les compteurs de l’API réelle, le zoom natif à 200 % et le parcours sur téléphone physique restent à vérifier.
