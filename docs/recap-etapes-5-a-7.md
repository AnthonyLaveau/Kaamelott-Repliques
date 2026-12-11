# Récapitulatif des étapes 5 à 7 — Personnages et livres

Ces trois étapes relient le listing des personnages à leurs fiches et le catalogue des livres aux répliques de chaque livre. Les maquettes et les critères détaillés figurent dans [AI_LOG.md](AI_LOG.md).

## Fonctionnalités intégrées

| Étape | Route | Ce que la page affiche | Navigation |
| --- | --- | --- | --- |
| 5 — Fiche personnage | `/personnage/[nom]` | Portrait, nombre de livres représentés et nombre de répliques. Les citations sont regroupées par livre, du Livre I au Livre VI. Celles dont le livre est inconnu figurent dans un groupe final. | Depuis une carte du listing. Le lien « Tous les personnages » ramène à `/personnage`. |
| 6 — Liste des livres | `/livre` | Six cartes, du Livre I au Livre VI, avec médaillon et compteur de répliques tiré de l’API. Les six cartes restent visibles pendant le chargement ou si les compteurs sont indisponibles. | Depuis le lien « Livre » du menu. Chaque carte ouvre la fiche numérique correspondante. |
| 7 — Fiche livre | `/livre/[numero]` | Titre du livre, compteurs, portraits en médaillon et répliques regroupées par personnage dans l’ordre alphabétique français. Le groupe « Personnage non renseigné » se trouve après les personnages identifiés. | Depuis une carte du catalogue ou une URL de `/livre/1` à `/livre/6`. Le lien « Tous les livres » ramène à `/livre`. |

## Disposition responsive

| Écran | Mobile, moins de 768 px | Tablette, de 768 à 1 023 px | Ordinateur, dès 1 024 px |
| --- | ---: | ---: | ---: |
| Fiche personnage · Cartes de réplique par livre | 1 | 2 | 2 |
| Liste des livres · Cartes de livre | 2 | 3 | 6 |
| Fiche livre · Cartes de réplique par personnage | 1 | 2 | 2 |

## Composants et données

- [CarteReplique.tsx](../components/CarteReplique.tsx) est partagé par les deux fiches. Il affiche la citation, le personnage, le livre et l’épisode lorsque les données sont renseignées. Les textes longs se déplient avec « Voir plus ».
- [PersonnagePortrait.tsx](../components/PersonnagePortrait.tsx) affiche le portrait et son visuel de remplacement. La fiche livre utilise la variante ronde, avec des médaillons de 48, 56 et 64 px selon le format.
- [LivreList.tsx](../components/LivreList.tsx) et [LivreCard.tsx](../components/LivreCard.tsx) construisent le catalogue à partir de [lib/livres.ts](../lib/livres.ts), qui centralise les numéros et titres des six livres.
- [lib/repliques.ts](../lib/repliques.ts) valide les réponses côté serveur et applique le profil de cache `hours`. Le catalogue calcule les compteurs via `GET /all`. La fiche personnage utilise `GET /all/personnage/:personnage` et la fiche livre, `GET /all/livre/:livre`.
- Les deux fiches distinguent le chargement, l’absence de répliques, la fiche introuvable et l’erreur de chargement. Le bouton « Réessayer » relance la récupération après une erreur.

## Vérifications et limites

- Le build de la copie de travail a réussi. Le lint a signalé un avertissement existant sur l’image de la page 404 globale.
- Dans Chrome, les dispositions ont été contrôlées à 320, 767, 768, 1 023, 1 024, 1 280 et 1 920 px. Les essais ont couvert le parcours depuis les listes, le retour, le focus au clavier et le dépliage des répliques longues.
- Des réponses simulées ont servi à vérifier le tri, les compteurs, les données manquantes, les portraits de remplacement, les états vides et introuvables, le cache et le bouton de reprise.
- La résolution DNS de l’API distante a échoué depuis l’environnement de test. Les données réelles, le zoom natif à 200 %, les essais sur un téléphone physique et les mesures Lighthouse mobile et EcoIndex restent à vérifier.
