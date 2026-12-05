# À vérifier — espace « Protéger son épargne » (vague 7 B, 5 décembre 2026)

Aucun de ces points n'apparaît comme « À VÉRIFIER » dans le texte rendu : ils sont formulés prudemment dans les pages et repérables dans le code par `grep -rn "À VÉRIFIER" src/pages/Guide* src/pages/ProtegerEpargne.jsx src/lib/proteger-faq src/components/hypotheses.js`.

## Montants et règles de garantie

| Point | Ce que dit la page | Source / limite | À faire (Fabienne) |
|---|---|---|---|
| Date d'entrée en vigueur des plafonds FGDR/FGAP | « selon les sites du FGDR / du FGAP consultés en décembre 2026 » | les sites officiels n'affichent pas de date de mise à jour | confirmer qu'aucun relèvement n'est annoncé |
| Plafond FGDR titres 70 000 € et espèces | 70 000 € titres ; espèces 70 000 € chez une entreprise d'investissement, comprises dans les 100 000 € chez une banque | FGDR (primaire) ; le « 90 000 € » du brief initial est introuvable et n'est pas utilisé | confirmer |
| FGAP 90 000 € | limité à certaines rentes (incapacité/invalidité, certains contrats décès) | FGAP FAQ (primaire) | confirmer le périmètre exact (R. 423-7 C. assur.) sur Légifrance |
| FGAP et PER assurantiel | non affirmé (« contrat par contrat ») | FAQ FGAP muette | confirmer |
| Cantonnement des actifs / privilège des assurés / rôle de l'ACPR | décrits à grands traits | Légifrance 403 aux robots, non lu | relire C. assur. L. 327-2 s. et L. 326-1 s. |
| Assureur luxembourgeois | mécanisme de dépositaire sous contrôle du superviseur local, renvoi vers le guide dédié ; pas de FGAP | sources commerciales seulement | source officielle luxembourgeoise (CAA) si on souhaite détailler |
| Courtier étranger, PEA-PME, PER compte-titres | garantie du pays du siège / même logique que le PEA, sans affirmation | pas de texte officiel lu | vérifier |
| Banques d'un même groupe | un plafond par entité agréée (formulé prudemment) | non confirmé en source primaire | vérifier auprès du FGDR |
| Néobanques de l'EEE | garantie du pays d'origine | fiche FGDR 2018 non relue intégralement | vérifier |

## Blocage de l'assurance-vie (loi Sapin 2)

- Durée exacte des mesures : volontairement non chiffrée (« durée limitée, renouvelable, recours possible devant le Conseil d'État »). Sources web divergentes ; à trancher sur Légifrance (CMF L. 631-2-1).
- Numéro d'article : la relecture situe la disposition à l'article 49 de la loi n° 2016-1691 (CMF L. 631-2-1, 5° ter) ; le texte rendu dit seulement « loi Sapin 2 du 9 décembre 2016 ». Deux sources juridiques secondaires donnent « 3 mois maximum, renouvelables, limitation des rachats plafonnée à 6 mois consécutifs » : à confirmer sur Légifrance avant d'afficher des durées.
- Pouvoir propre de l'ACPR de restreindre les rachats d'un assureur en difficulté (L. 612-33 CMF, à confirmer) : non mentionné ; à décider.
- « À notre connaissance, aucune décision de ce type depuis 2016 » : source secondaire uniquement ; aucune source officielle HCSF/Banque de France lue.

## Fiscalité et textes en discussion

- Prélèvements sociaux : 17,2 % sur les gains d'assurance-vie, 18,6 % sur la plupart des autres revenus du capital (`FISCALITE`). Les fiches officielles lues divergent selon les pages ; périmètre exact pour le PER à confirmer sur impots.gouv.fr.
- PLF 2027 : texte limité à `V7_PROTEGER.plf2027Statut`. Statut au 5 décembre 2026 : volet recettes rejeté à l'Assemblée le 4 novembre 2026 ; selon la presse spécialisée, le Sénat a adopté l'article 6 modifié (25 novembre) puis la partie recettes (29 novembre) ; vote solennel prévu le 9 décembre. Le texte rendu dit « pas définitivement adopté ». À mettre à jour après le 9 décembre (source : presse spécialisée, aucune page AN/Sénat de détail lue).
- Antériorité fiscale : seule la date du 27 septembre 2017 est citée ; les dates 1983, 1990, 1997 sont renvoyées à Service-Public (non revérifiées en primaire).
- Protections juridiques (contrôle du Conseil constitutionnel, régimes transitoires) : formulées en termes généraux, aucune décision citée.

## Marché, inflation, taux

- Inflation novembre 2026 : résultat provisoire (2,9 %) ; définitif attendu le 11 décembre 2026 → mettre à jour `V7_PROTEGER.inflation.novembre2026Provisoire`.
- Taux du Livret A (1,7 %) valable jusqu'au 31 janvier 2027 → à mettre à jour au 1er février 2027. Taux des fonds euros 2026 : publication à partir de janvier 2027.
- Plafonds LDDS (12 000 €) et LEP (10 000 €) non confirmés en primaire : non cités.
- Rendements réels « euros 0,5 % / actions 4 % » de l'exemple de sécurisation : hypothèses d'illustration, sans source de marché.
- Règles du cumul emploi-retraite à partir du 1er janvier 2027 : aucun chiffre cité.

## Liens externes
Toutes les URL de `V7_PROTEGER.sources` ont répondu HTTP 200 au curl le 5 décembre 2026, sauf Légifrance (racine, 403 aux robots : normal). Les pages ACPR et Banque de France (403 au curl) ne sont pas citées en lien.

## À trancher par Fabienne (conformité), issu de la relecture
1. Conflits d'intérêts : aucune des 10 pages n'a de mention dédiée (comme le modèle `GuideRisquesCapitalisation`), alors que certains passages renvoient vers le bilan gratuit. Faut-il un renvoi vers « Comment nous travaillons » ? Cette page porte encore un « À COMPLÉTER » sur la rémunération et les rétrocessions (`CommentNousTravaillons.jsx`).
2. Libellés « Exposition faible / intermédiaire / élevée » du tableau des trois répartitions (ou suppression du tableau si toute ventilation chiffrée paraît trop proche d'une allocation).
3. Check-list : verbes à l'impératif (autodiagnostic), laissés en l'état.
4. Garantie plancher décès optionnelle sur certains supports en UC : la phrase « la baisse des UC n'est jamais garantie » est à nuancer ou à valider.
5. Fiche FGDR (plaquette 2025) citant explicitement les titres du PEA : https://www.garantiedesdepots.fr/sites/default/files/2026-01/06-FGDR-Plaquette_Explicative-2025_FR_WEB.pdf (non reprise dans les liens ; à citer si validée).
6. Suggestion hors périmètre : ajouter un lien depuis `GuideKrachAvantRetraite` vers le guide « Sécuriser son capital avant la retraite ».
