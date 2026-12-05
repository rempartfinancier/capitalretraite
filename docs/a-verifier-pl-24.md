# À vérifier — session 24 (comparatif PER, assurance-vie, SCPI, LMNP)

Aucun chiffre nouveau : tout est importé de `hypotheses.js` ou `PL_S11`. Points à relire avant publication.

## Valeurs importées portant un marqueur « À VÉRIFIER » dans hypotheses.js
- `FISCALITE.prelevementsSociaux` (PER 18,6 %, assurance-vie 17,2 %, immobilier 17,2 %) : source LFSS 2026 art. 12 marquée à confirmer. Le texte de la page les affiche.
- `TRANSMISSION` (abattements AV 152 500 € / 30 500 €) et son champ source : marqués à vérifier ; références CGI 990 I et 757 B (source dans `V3_AVB_70`).
- `IMMO.scpiMarche.fraisSouscriptionAmfMin/Max` (5 % à 12 %) : guide AMF 2023 possiblement antérieur à la version en vigueur. À confirmer ; `FRAIS_TYPES.scpiEntree` donne 8 à 12 % : écart entre les deux fourchettes (la page cite celle de l'AMF).
- `IMMO.lmnp.psMeuble` (18,6 %) et `dateReintegrationAmortissements` (15 ou 16 février 2025) : jour précis à confirmer ; la page dit seulement « depuis février 2025 ».

## Affirmations juridiques sans chiffre à sourcer plus précisément
- Rachat d'une assurance-vie « possible à tout moment » : ajouter la référence (Code des assurances, art. L. 132-21) ou la fiche F22414.
- Transmission du PER (dépend du type, assurantiel ou compte-titres, et de la date du décès) : formulation volontairement prudente ; référence légale à ajouter avec un notaire.
- Madelin « historiquement conçu pour une sortie en rente » : repris tel quel de PL_S11 (session 11).
- Liens de sources ASPIM et AMF : pointent vers la racine du site faute d'URL de page stable vérifiée ; à remplacer par les URL exactes.

## Incohérences relevées
- Aucune entre PL_S11, PL_S12, PL_S16 et hypotheses.js sur la date de fermeture du Madelin (1er octobre 2020) ni sur l'âge de fin de déduction (70 ans).
- Doublon de constantes : fermeture du Madelin existe dans PL_S11, PL_S16 et V5_ANCIENS_PRODUITS (même valeur).

## Hub / menu
Rien à modifier : type `comparatif` pris en charge par le plan (session 24).
