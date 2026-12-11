# Kaamelott Répliques — Bilan des étapes 1 à 4

Le [cahier des charges](./cahier-des-charges.md) a été revu selon les règles du module. Il réunit les 12 maquettes responsive, la charte graphique et la maquette de la carte personnage. Le [journal IA](./AI_LOG.md) y renvoie dès l’introduction et documente les quatre étapes ci-dessous. Les résultats d’essai du 11 décembre 2026 concernent la copie de travail `webdesign`. L’état du projet EPSI est établi par lecture du code et des documents actuels.

## Étapes 1 à 4

| Étape | Réalisation |
| --- | --- |
| 1. Structure commune | Document en français, en-tête, zone principale et pied de page. Le contenu court laisse le pied de page en bas de l’écran. Fond parchemin, titres Uncial Antiqua et texte courant Lora. |
| 2. Navigation | Le titre ramène à l’accueil. Les liens « Personnage » (`/personnage`) et « Livre » (`/livre`) sont visibles dès 1 024 px. Sur mobile et tablette, le burger ouvre le panneau à droite et pivote pour devenir une croix. Un second clic le referme. `Échap` ferme aussi le panneau et rend le focus au bouton. Le mouvement réduit est pris en compte. |
| 3. Carte personnage | La carte entière ouvre la fiche à partir du nom encodé dans l’URL. Le portrait carré provient de l’API et garde son cadre en cas d’image indisponible. Le nom reste lisible sur plusieurs lignes, suivi du compteur au singulier ou au pluriel. La liste mesure les noms pour aligner les compteurs entre les rangées. |
| 4. Liste des personnages | Le serveur valide la réponse de `GET /all`, compte les occurrences de chaque nom dans `infos.personnage`, trie en français et met le résultat en cache avec le profil `hours`. La page prévoit le chargement, la liste vide et une reprise après erreur. |

La recherche, les filtres par groupe, la page dédiée `/aleatoire` et son lien de navigation, ainsi que l’audio, sont prévus en V2.

## Disposition responsive dans le projet EPSI

| Écran | Mobile < 768 px | Tablette de 768 à 1 023 px | Ordinateur ≥ 1 024 px |
| --- | ---: | ---: | ---: |
| Listing complet `/personnage` | 2 | 3 | 5 |
| Aperçu de l’accueil `/` | 2 | 3 | 6 |

Les valeurs viennent du tableau responsive actuel du cahier des charges. Le texte de justification du seuil tablette et le tableau de spécification de l’entrée 4 du journal mentionnent encore l’ancienne disposition du listing, à 2, 4 et 6 cartes. L’analyse de l’entrée 4 mentionne déjà 2, 3 et 5 cartes.

Dans `PersonnageList`, le listing utilise des largeurs prévues pour 3 cartes sur tablette et 5 sur ordinateur. Avec un espacement de 1 rem, les formules peuvent remplir la ligne en retirant 2 rem pour 3 cartes et 4 rem pour 5 cartes. Sur l’accueil, l’aperçu utilise la même largeur que le listing sur ordinateur. Il reste à lui donner une largeur prévue pour 6 cartes et à vérifier le rendu sur les deux pages.

## Vérifications et limites

- Sur le listing compilé de la copie de travail `webdesign`, Chrome a affiché l’ancienne disposition. Il y avait 2 cartes à 320 et 767 px, 4 à 768 et 1 023 px, puis 6 à 1 024, 1 280 et 1 920 px. Les hauteurs concordaient à 1 px près. À 160 px de largeur utile, une variation de hauteur a été observée.
- Avec des données simulées, les contrôles ont couvert les compteurs, le tri, la navigation au clavier vers un nom accentué avec apostrophe, le chargement lent, la liste vide, la reprise après erreur et la réutilisation du cache.
- Le dernier build de la copie de travail a réussi. Le lint a signalé 0 erreur et 3 avertissements hors listing.
- Sur le projet EPSI, vérifier le nombre de cartes par ligne sur le listing et l’accueil, les portraits réels, le zoom natif à 200 %, la navigation sur téléphone physique et les scores Lighthouse mobile et EcoIndex. Reporter les résultats dans les entrées correspondantes du journal IA.

## Références du projet

[Cahier des charges](./cahier-des-charges.md) · [Consignes de contribution](../AGENTS.md) · [Journal d’intégration](./AI_LOG.md) · [Composant PersonnageList](../components/PersonnageList.tsx) · [Maquette de la carte](./maquette/card%20personnage.html)
