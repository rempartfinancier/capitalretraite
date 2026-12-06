# À vérifier — session 24 (simulateur salarié)

- Âge de départ par défaut (64 ans) : simple hypothèse de saisie modifiable, non présentée comme âge légal ; réforme 2023 suspendue (LFSS 2026), générations concernées à confirmer sur Service-public / Légifrance avant toute affirmation.
- Smic horaire 2026 (12,02 €, décret n° 2025-1228) et seuil de 1 803 € par trimestre : repris des blocs IND, à reconfirmer sur Service-public.
- Modèle simplifié : salaire constant, taux plein, sans décote/surcote, sans coefficient de solidarité, points tranche C d'avant 2016 non distingués.
- Valeur de service du point 1,4587 € (au 01/11/2026) et valeur d'achat 20,1877 € : lues dans AGIRC_ARRCO (hypotheses.js), non revérifiées ici.
- Pas de src/lib/sal-simulateur.js ni test dédié (consigne : seuls page, meta, bloc SAL_S24) ; le calcul est local à la page. À extraire si l'on veut un test unitaire.
