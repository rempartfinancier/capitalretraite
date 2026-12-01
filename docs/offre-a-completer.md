# Informations à fournir par le propriétaire du site (pages : accompagnement, méthode, pour qui)

Aucun tarif, honoraire, délai, avis, chiffre de clientèle ou certification n'est affiché. Chaque emplacement montre un texte neutre en attendant les éléments ci-dessous. Les emplacements portent un commentaire `À COMPLÉTER` dans le JSX.

| Élément à compléter | Où | Texte neutre actuellement affiché |
|---|---|---|
| Liste exacte des livrables, format, nombre de rendez-vous, fréquence du suivi | `src/pages/AccompagnementCapitalisation.jsx`, section « Ce que vous recevez » | « Le contenu exact des livrables et la fréquence du suivi sont précisés par écrit avant tout engagement. » |
| Durée type de l'accompagnement | `AccompagnementCapitalisation.jsx`, FAQ « Combien de temps dure l'accompagnement ? » | « Le calendrier est précisé par écrit avant tout engagement. » |
| Mode de rémunération et coût | `AccompagnementCapitalisation.jsx`, FAQ « Combien cela coûte-t-il ? » | « Les modalités de rémunération sont décrites par écrit avant tout engagement. » |
| Engagement, conditions de fin de mission | `AccompagnementCapitalisation.jsx`, FAQ et paragraphe sous la FAQ | « Les modalités de rémunération, la durée et les conditions de fin de mission sont précisées par écrit avant tout engagement. » |
| Existence éventuelle d'une gestion sous mandat | `AccompagnementCapitalisation.jsx`, tableau inclus / non inclus | « Gestion sous mandat, sauf mention contraire écrite » |
| Mode(s) de rémunération réellement appliqué(s) (honoraires, commissions, rétrocessions, mixte), barème ou méthode | `src/pages/CommentNousTravaillons.jsx`, section « Rémunération et conflits d'intérêts » | « Le ou les modes de rémunération applicables à votre dossier, ainsi que leur calendrier, sont décrits par écrit avant tout engagement. » |
| Statuts exacts (CIF, courtage en assurance, etc.), association professionnelle agréée, assurance de responsabilité civile professionnelle, médiateur | `CommentNousTravaillons.jsx`, section « Cadre réglementaire » | « Les statuts exacts, l'association professionnelle, l'assurance de responsabilité civile professionnelle et les coordonnées du médiateur sont précisés dans les documents remis avant toute mission. » |
| Catégories d'immatriculation ORIAS (CIF, courtage, etc.) à préciser si vous souhaitez les afficher | `CommentNousTravaillons.jsx`, section « Cadre réglementaire » | Numéro ORIAS seul, renvoi au registre (aucune catégorie affirmée) |
| Date de révision des hypothèses (actuellement `HYPOTHESES_MAJ`) et vérification des valeurs | `src/components/hypotheses.js`, affichée dans `CommentNousTravaillons.jsx` | Valeur de `HYPOTHESES_MAJ` |
| Critères d'accompagnement (épargne minimale, profils non pris en charge) | `src/pages/PourQuiCapitalisation.jsx`, avant « Guides pour aller plus loin » | « Les critères d'accompagnement, le cas échéant, sont précisés par écrit avant tout engagement. » |

## Pages créées par la refonte hors offre (rappel)

- Accueil, hub `/retraite-par-capitalisation`, `/bilan-retraite` : aucun élément à compléter. Texte « rémunération précisée par écrit avant tout engagement » (`Parcours.jsx`, pages d'offre) : à confirmer par le propriétaire (engagement réel ?).
- Lien vers le pilier vague 5 `/guide/retraite-par-capitalisation-guide-complet` : valide seulement après fusion de la vague 5 ; avant, il renvoie vers l'accueil (route `*`). Ne pas déployer la refonte sans la vague 5.
