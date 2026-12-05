# Plan de l'espace « Professions libérales »

Version machine : `src/lib/pl-plan.js` (source de vérité ; ce document en est généré). Étude de mots-clés : `docs/seo-professions-liberales.md`. Gabarit et règles : `docs/guide-redaction-professions-liberales.md`.

Hub : `/professions-liberales`. 24 contenus, une session de rédaction par contenu (1..24). Les liens vers un contenu non encore livré sont rendus en texte simple (`<LienPL>`), puis deviennent des liens dès que la cible existe.

## Ajouter une page (2 fichiers, rien d'autre)

1. `src/pages/pl/<Composant>.jsx` (export default) ;
2. `src/pages/pl/<Composant>.meta.js` (export default { path, title, description, type, datePublished, faq, … }).

Routes, prérendu SSG, JSON-LD, sitemap, llms.txt, Guides, hub et menu sont alimentés automatiquement (`src/lib/pl-registry.js`).

## Votre profession, votre caisse

| Session | Type | URL | Titre de travail | Mot-clé principal | Composant | Menu |
|---|---|---|---|---|---|---|
| 1 | guide | `/professions-liberales/medecins-retraite-carmf` | Retraite d'un médecin libéral : CARMF, ASV et épargne | retraite médecin libéral | `GuideMedecins.jsx` | oui |
| 2 | guide | `/professions-liberales/avocats-retraite-cnbf` | Retraite d'un avocat : CNBF, cotisations et épargne | retraite avocat CNBF | `GuideAvocats.jsx` | oui |
| 3 | guide | `/professions-liberales/architectes-retraite-cipav` | Retraite d'un architecte libéral : CIPAV et compléments | retraite architecte libéral CIPAV | `GuideArchitectes.jsx` | oui |
| 4 | guide | `/professions-liberales/experts-comptables-retraite-cavec` | Retraite d'un expert-comptable : CAVEC et épargne | retraite expert-comptable CAVEC | `GuideExpertsComptables.jsx` |  |
| 5 | guide | `/professions-liberales/infirmiers-kines-retraite-carpimko` | Retraite d'un infirmier ou kiné libéral : la CARPIMKO | retraite infirmier libéral CARPIMKO | `GuideInfirmiersKines.jsx` | oui |
| 6 | guide | `/professions-liberales/pharmaciens-retraite-cavp` | Retraite d'un pharmacien d'officine : CAVP et épargne | retraite pharmacien CAVP | `GuidePharmaciens.jsx` |  |
| 7 | guide | `/professions-liberales/veterinaires-retraite-carpv` | Retraite d'un vétérinaire libéral : CARPV et épargne | retraite vétérinaire CARPV | `GuideVeterinaires.jsx` |  |
| 8 | guide | `/professions-liberales/notaires-officiers-ministeriels-retraite` | Retraite d'un notaire ou officier ministériel | retraite notaire officier ministériel | `GuideNotairesOfficiers.jsx` |  |
| 9 | guide | `/professions-liberales/consultants-freelances-retraite-cipav` | Retraite d'un consultant ou freelance : CIPAV et épargne | retraite consultant freelance CIPAV | `GuideConsultantsFreelances.jsx` | oui |
| 10 | guide | `/professions-liberales/dentistes-sages-femmes-retraite-carcdsf` | Retraite d'un chirurgien-dentiste ou sage-femme : CARCDSF | retraite chirurgien-dentiste CARCDSF | `GuideDentistesSagesFemmes.jsx` |  |

## Les sujets communs à toutes les professions libérales

| Session | Type | URL | Titre de travail | Mot-clé principal | Composant | Menu |
|---|---|---|---|---|---|---|
| 11 | guide | `/professions-liberales/per-madelin-liberaux` | PER ou Madelin pour un libéral : lequel choisir en 2026 ? | PER indépendant Madelin profession libérale | `GuidePerMadelinLiberaux.jsx` | oui |
| 12 | guide | `/professions-liberales/deduction-fiscale-retraite-liberaux` | Déduire ses versements retraite quand on est libéral | déduction fiscale PER indépendant | `GuideDeductionFiscaleLiberaux.jsx` |  |
| 13 | guide | `/professions-liberales/cotisations-retraite-liberaux-regimes` | Cotisations retraite d'un libéral : base, complémentaire, ASV | cotisation retraite profession libérale | `GuideCotisationsRegimes.jsx` | oui |
| 14 | guide | `/professions-liberales/pension-moyenne-taux-remplacement-liberaux` | Pension de retraite d'un libéral : montant et taux de remplacement | pension retraite profession libérale montant | `GuidePensionTauxRemplacement.jsx` |  |
| 15 | guide | `/professions-liberales/cumul-emploi-retraite-liberal` | Cumul emploi-retraite pour un libéral : règles et caisses | cumul emploi retraite profession libérale | `GuideCumulLiberal.jsx` |  |
| 16 | guide | `/professions-liberales/societe-exercice-selarl-sasu-retraite` | SELARL, SASU, EURL : rémunération, dividendes et retraite | SELARL SASU rémunération dividendes retraite | `GuideSocieteExercice.jsx` | oui |
| 17 | guide | `/professions-liberales/rachat-trimestres-points-liberaux` | Racheter des trimestres ou des points quand on est libéral | rachat de trimestres profession libérale | `GuideRachatTrimestresPoints.jsx` |  |
| 18 | guide | `/professions-liberales/transmission-cabinet-patientele-retraite` | Céder son cabinet ou sa patientèle pour financer sa retraite | transmission cabinet libéral retraite | `GuideTransmissionCabinet.jsx` | oui |
| 19 | guide | `/professions-liberales/assurance-vie-scpi-lmnp-liberaux` | Assurance-vie, SCPI, LMNP : compléter sa retraite de libéral | épargne retraite libéral assurance-vie SCPI LMNP | `GuideAssuranceVieScpiLmnp.jsx` |  |

## Comparer

| Session | Type | URL | Titre de travail | Mot-clé principal | Composant | Menu |
|---|---|---|---|---|---|---|
| 23 | comparatif | `/professions-liberales/comparatif-caisses-retraite-liberaux` | Caisses de retraite des libéraux : comparatif CIPAV, CARMF, CNBF… | caisses de retraite professions libérales comparatif | `ComparatifCaisses.jsx` | oui |
| 24 | comparatif | `/professions-liberales/comparatif-per-assurance-vie-scpi-liberaux` | PER, Madelin, assurance-vie, SCPI : comparatif pour un libéral | PER ou assurance-vie profession libérale | `ComparatifEnveloppes.jsx` |  |

## Se faire accompagner

| Session | Type | URL | Titre de travail | Mot-clé principal | Composant | Menu |
|---|---|---|---|---|---|---|
| 20 | offre | `/professions-liberales/offre-bilan-retraite-professions-liberales` | Bilan retraite pour professions libérales : cadrage en 5 étapes | conseiller retraite profession libérale | `OffreBilanRetraiteLiberaux.jsx` | oui |
| 21 | offre | `/professions-liberales/offre-audit-contrats-madelin-per-liberaux` | Audit de vos contrats Madelin, PER et assurance-vie de libéral | audit contrat Madelin PER libéral | `OffreAuditContratsLiberaux.jsx` |  |
| 22 | offre | `/professions-liberales/offre-preparation-cession-cabinet` | Préparer la cession de son cabinet et sa retraite : l'accompagnement | préparer cession cabinet retraite accompagnement | `OffrePreparationCession.jsx` |  |

## Maillage obligatoire

| Session | Slug | Doit relier |
|---|---|---|
| 1 | medecins-retraite-carmf | pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, deduction-fiscale-retraite-liberaux, comparatif-caisses-retraite-liberaux, cumul-emploi-retraite-liberal, societe-exercice-selarl-sasu-retraite |
| 2 | avocats-retraite-cnbf | pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, societe-exercice-selarl-sasu-retraite, transmission-cabinet-patientele-retraite, comparatif-caisses-retraite-liberaux, assurance-vie-scpi-lmnp-liberaux |
| 3 | architectes-retraite-cipav | cotisations-retraite-liberaux-regimes, pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, rachat-trimestres-points-liberaux, comparatif-caisses-retraite-liberaux, consultants-freelances-retraite-cipav |
| 4 | experts-comptables-retraite-cavec | pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, societe-exercice-selarl-sasu-retraite, transmission-cabinet-patientele-retraite, comparatif-caisses-retraite-liberaux, deduction-fiscale-retraite-liberaux |
| 5 | infirmiers-kines-retraite-carpimko | cotisations-retraite-liberaux-regimes, pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, cumul-emploi-retraite-liberal, comparatif-caisses-retraite-liberaux, transmission-cabinet-patientele-retraite |
| 6 | pharmaciens-retraite-cavp | pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, transmission-cabinet-patientele-retraite, societe-exercice-selarl-sasu-retraite, comparatif-caisses-retraite-liberaux, assurance-vie-scpi-lmnp-liberaux |
| 7 | veterinaires-retraite-carpv | pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, transmission-cabinet-patientele-retraite, societe-exercice-selarl-sasu-retraite, comparatif-caisses-retraite-liberaux, deduction-fiscale-retraite-liberaux |
| 8 | notaires-officiers-ministeriels-retraite | pension-moyenne-taux-remplacement-liberaux, transmission-cabinet-patientele-retraite, societe-exercice-selarl-sasu-retraite, per-madelin-liberaux, comparatif-caisses-retraite-liberaux, assurance-vie-scpi-lmnp-liberaux |
| 9 | consultants-freelances-retraite-cipav | cotisations-retraite-liberaux-regimes, per-madelin-liberaux, societe-exercice-selarl-sasu-retraite, rachat-trimestres-points-liberaux, deduction-fiscale-retraite-liberaux, architectes-retraite-cipav |
| 10 | dentistes-sages-femmes-retraite-carcdsf | pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, transmission-cabinet-patientele-retraite, cumul-emploi-retraite-liberal, comparatif-caisses-retraite-liberaux, medecins-retraite-carmf |
| 11 | per-madelin-liberaux | deduction-fiscale-retraite-liberaux, comparatif-per-assurance-vie-scpi-liberaux, cotisations-retraite-liberaux-regimes, offre-audit-contrats-madelin-per-liberaux, medecins-retraite-carmf, consultants-freelances-retraite-cipav |
| 12 | deduction-fiscale-retraite-liberaux | per-madelin-liberaux, cotisations-retraite-liberaux-regimes, societe-exercice-selarl-sasu-retraite, comparatif-per-assurance-vie-scpi-liberaux, offre-bilan-retraite-professions-liberales, medecins-retraite-carmf |
| 13 | cotisations-retraite-liberaux-regimes | pension-moyenne-taux-remplacement-liberaux, comparatif-caisses-retraite-liberaux, deduction-fiscale-retraite-liberaux, rachat-trimestres-points-liberaux, architectes-retraite-cipav, infirmiers-kines-retraite-carpimko |
| 14 | pension-moyenne-taux-remplacement-liberaux | cotisations-retraite-liberaux-regimes, comparatif-caisses-retraite-liberaux, per-madelin-liberaux, comparatif-per-assurance-vie-scpi-liberaux, offre-bilan-retraite-professions-liberales, cumul-emploi-retraite-liberal |
| 15 | cumul-emploi-retraite-liberal | pension-moyenne-taux-remplacement-liberaux, transmission-cabinet-patientele-retraite, comparatif-caisses-retraite-liberaux, rachat-trimestres-points-liberaux, medecins-retraite-carmf, infirmiers-kines-retraite-carpimko |
| 16 | societe-exercice-selarl-sasu-retraite | deduction-fiscale-retraite-liberaux, per-madelin-liberaux, pension-moyenne-taux-remplacement-liberaux, transmission-cabinet-patientele-retraite, consultants-freelances-retraite-cipav, avocats-retraite-cnbf |
| 17 | rachat-trimestres-points-liberaux | cotisations-retraite-liberaux-regimes, pension-moyenne-taux-remplacement-liberaux, comparatif-per-assurance-vie-scpi-liberaux, per-madelin-liberaux, cumul-emploi-retraite-liberal, architectes-retraite-cipav |
| 18 | transmission-cabinet-patientele-retraite | societe-exercice-selarl-sasu-retraite, cumul-emploi-retraite-liberal, assurance-vie-scpi-lmnp-liberaux, offre-preparation-cession-cabinet, pharmaciens-retraite-cavp, veterinaires-retraite-carpv |
| 19 | assurance-vie-scpi-lmnp-liberaux | comparatif-per-assurance-vie-scpi-liberaux, per-madelin-liberaux, transmission-cabinet-patientele-retraite, pension-moyenne-taux-remplacement-liberaux, offre-bilan-retraite-professions-liberales, societe-exercice-selarl-sasu-retraite |
| 20 | offre-bilan-retraite-professions-liberales | pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, cotisations-retraite-liberaux-regimes, comparatif-per-assurance-vie-scpi-liberaux, offre-audit-contrats-madelin-per-liberaux, comparatif-caisses-retraite-liberaux |
| 21 | offre-audit-contrats-madelin-per-liberaux | per-madelin-liberaux, deduction-fiscale-retraite-liberaux, comparatif-per-assurance-vie-scpi-liberaux, assurance-vie-scpi-lmnp-liberaux, offre-bilan-retraite-professions-liberales, cotisations-retraite-liberaux-regimes |
| 22 | offre-preparation-cession-cabinet | transmission-cabinet-patientele-retraite, societe-exercice-selarl-sasu-retraite, assurance-vie-scpi-lmnp-liberaux, cumul-emploi-retraite-liberal, offre-bilan-retraite-professions-liberales, pension-moyenne-taux-remplacement-liberaux |
| 23 | comparatif-caisses-retraite-liberaux | medecins-retraite-carmf, avocats-retraite-cnbf, architectes-retraite-cipav, experts-comptables-retraite-cavec, infirmiers-kines-retraite-carpimko, pharmaciens-retraite-cavp, veterinaires-retraite-carpv, notaires-officiers-ministeriels-retraite, dentistes-sages-femmes-retraite-carcdsf, cotisations-retraite-liberaux-regimes |
| 24 | comparatif-per-assurance-vie-scpi-liberaux | per-madelin-liberaux, deduction-fiscale-retraite-liberaux, assurance-vie-scpi-lmnp-liberaux, societe-exercice-selarl-sasu-retraite, offre-bilan-retraite-professions-liberales, pension-moyenne-taux-remplacement-liberaux |

## Briefs prêts à coller (un par session)

### Session 1 — Retraite d'un médecin libéral : CARMF, ASV et épargne

```text
Tu es la session de rédaction n°1 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s01-medecins-retraite-carmf depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un médecin libéral : CARMF, ASV et épargne » — URL /professions-liberales/medecins-retraite-carmf — mot-clé principal : « retraite médecin libéral » — composant src/pages/pl/GuideMedecins.jsx + src/pages/pl/GuideMedecins.meta.js.
PÉRIMÈTRE : Médecins libéraux et secteur 1/2 : régime de base CNAVPL, complémentaire et ASV de la CARMF, invalidité-décès, effet du secteur conventionnel et du taux de prise en charge ; âge de départ, pension, cumul. Leviers d'épargne (PER, assurance-vie, immobilier) et exercice en société. Ne pas traiter en détail la déduction (session 12) ni la cession (session 18).
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, deduction-fiscale-retraite-liberaux, comparatif-caisses-retraite-liberaux, cumul-emploi-retraite-liberal, societe-exercice-selarl-sasu-retraite ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S01 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-1.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 2 — Retraite d'un avocat : CNBF, cotisations et épargne

```text
Tu es la session de rédaction n°2 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s02-avocats-retraite-cnbf depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un avocat : CNBF, cotisations et épargne » — URL /professions-liberales/avocats-retraite-cnbf — mot-clé principal : « retraite avocat CNBF » — composant src/pages/pl/GuideAvocats.jsx + src/pages/pl/GuideAvocats.meta.js.
PÉRIMÈTRE : Avocats (CNBF) : régime de base, complémentaire, invalidité-décès, spécificités (collaborateur libéral, associé, SELARL/SELAS/AARPI) ; leviers d'épargne et lien avec la transmission du cabinet. Vérifier le périmètre exact des cotisations CNBF à la source (cnbf.fr).
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, societe-exercice-selarl-sasu-retraite, transmission-cabinet-patientele-retraite, comparatif-caisses-retraite-liberaux, assurance-vie-scpi-lmnp-liberaux ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S02 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-2.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 3 — Retraite d'un architecte libéral : CIPAV et compléments

```text
Tu es la session de rédaction n°3 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s03-architectes-retraite-cipav depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un architecte libéral : CIPAV et compléments » — URL /professions-liberales/architectes-retraite-cipav — mot-clé principal : « retraite architecte libéral CIPAV » — composant src/pages/pl/GuideArchitectes.jsx + src/pages/pl/GuideArchitectes.meta.js.
PÉRIMÈTRE : Architectes libéraux (CIPAV) : régimes de base et complémentaire CIPAV, classes de cotisation, rachat, pension typique (sourcée), compléments. Renvoyer aux freelances pour le cas micro-entrepreneur.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : cotisations-retraite-liberaux-regimes, pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, rachat-trimestres-points-liberaux, comparatif-caisses-retraite-liberaux, consultants-freelances-retraite-cipav ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S03 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-3.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 4 — Retraite d'un expert-comptable : CAVEC et épargne

```text
Tu es la session de rédaction n°4 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s04-experts-comptables-retraite- depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un expert-comptable : CAVEC et épargne » — URL /professions-liberales/experts-comptables-retraite-cavec — mot-clé principal : « retraite expert-comptable CAVEC » — composant src/pages/pl/GuideExpertsComptables.jsx + src/pages/pl/GuideExpertsComptables.meta.js.
PÉRIMÈTRE : Experts-comptables et commissaires aux comptes (CAVEC) : régime complémentaire spécifique, cotisations, âge de départ, société d'expertise comptable, cession de cabinet, épargne complémentaire.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, societe-exercice-selarl-sasu-retraite, transmission-cabinet-patientele-retraite, comparatif-caisses-retraite-liberaux, deduction-fiscale-retraite-liberaux ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S04 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-4.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 5 — Retraite d'un infirmier ou kiné libéral : la CARPIMKO

```text
Tu es la session de rédaction n°5 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s05-infirmiers-kines-retraite-ca depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un infirmier ou kiné libéral : la CARPIMKO » — URL /professions-liberales/infirmiers-kines-retraite-carpimko — mot-clé principal : « retraite infirmier libéral CARPIMKO » — composant src/pages/pl/GuideInfirmiersKines.jsx + src/pages/pl/GuideInfirmiersKines.meta.js.
PÉRIMÈTRE : Auxiliaires médicaux libéraux (infirmiers, kinésithérapeutes, orthophonistes, pédicures…) : CARPIMKO, régimes, ASV, pension, remplaçants et cumul ; revenus conventionnés et besoin de complément.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : cotisations-retraite-liberaux-regimes, pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, cumul-emploi-retraite-liberal, comparatif-caisses-retraite-liberaux, transmission-cabinet-patientele-retraite ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S05 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-5.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 6 — Retraite d'un pharmacien d'officine : CAVP et épargne

```text
Tu es la session de rédaction n°6 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s06-pharmaciens-retraite-cavp depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un pharmacien d'officine : CAVP et épargne » — URL /professions-liberales/pharmaciens-retraite-cavp — mot-clé principal : « retraite pharmacien CAVP » — composant src/pages/pl/GuidePharmaciens.jsx + src/pages/pl/GuidePharmaciens.meta.js.
PÉRIMÈTRE : Pharmaciens titulaires d'officine (CAVP) : régime, cotisations, pension, cession d'officine et retraite, SEL ; épargne complémentaire. Vérifier chaque donnée CAVP à la source (peu de couverture web).
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, transmission-cabinet-patientele-retraite, societe-exercice-selarl-sasu-retraite, comparatif-caisses-retraite-liberaux, assurance-vie-scpi-lmnp-liberaux ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S06 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-6.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 7 — Retraite d'un vétérinaire libéral : CARPV et épargne

```text
Tu es la session de rédaction n°7 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s07-veterinaires-retraite-carpv depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un vétérinaire libéral : CARPV et épargne » — URL /professions-liberales/veterinaires-retraite-carpv — mot-clé principal : « retraite vétérinaire CARPV » — composant src/pages/pl/GuideVeterinaires.jsx + src/pages/pl/GuideVeterinaires.meta.js.
PÉRIMÈTRE : Vétérinaires libéraux (CARPV) : régime, cotisations, pension, cession de clinique, SEL ; épargne complémentaire. Vérifier chaque donnée CARPV à la source.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, transmission-cabinet-patientele-retraite, societe-exercice-selarl-sasu-retraite, comparatif-caisses-retraite-liberaux, deduction-fiscale-retraite-liberaux ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S07 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-7.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 8 — Retraite d'un notaire ou officier ministériel

```text
Tu es la session de rédaction n°8 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s08-notaires-officiers-ministeri depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un notaire ou officier ministériel » — URL /professions-liberales/notaires-officiers-ministeriels-retraite — mot-clé principal : « retraite notaire officier ministériel » — composant src/pages/pl/GuideNotairesOfficiers.jsx + src/pages/pl/GuideNotairesOfficiers.meta.js.
PÉRIMÈTRE : Notaires, huissiers/commissaires de justice, commissaires-priseurs, greffiers : caisses applicables (CRPCEN, CAVOM, CPRN… à établir précisément à la source), régime, particularités de l'office, cession de l'office et retraite. Ne rien affirmer sans source officielle.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, transmission-cabinet-patientele-retraite, societe-exercice-selarl-sasu-retraite, per-madelin-liberaux, comparatif-caisses-retraite-liberaux, assurance-vie-scpi-lmnp-liberaux ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S08 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-8.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 9 — Retraite d'un consultant ou freelance : CIPAV et épargne

```text
Tu es la session de rédaction n°9 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s09-consultants-freelances-retra depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un consultant ou freelance : CIPAV et épargne » — URL /professions-liberales/consultants-freelances-retraite-cipav — mot-clé principal : « retraite consultant freelance CIPAV » — composant src/pages/pl/GuideConsultantsFreelances.jsx + src/pages/pl/GuideConsultantsFreelances.meta.js.
PÉRIMÈTRE : Consultants, freelances, formateurs, psychologues libéraux, micro-entrepreneurs libéraux relevant de la CIPAV : cotisations et droits, régime micro vs réel, point de vigilance sur le faible niveau de droits, solutions d'épargne. Distinguer micro-BNC et société (SASU/EURL).
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : cotisations-retraite-liberaux-regimes, per-madelin-liberaux, societe-exercice-selarl-sasu-retraite, rachat-trimestres-points-liberaux, deduction-fiscale-retraite-liberaux, architectes-retraite-cipav ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S09 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-9.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 10 — Retraite d'un chirurgien-dentiste ou sage-femme : CARCDSF

```text
Tu es la session de rédaction n°10 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s10-dentistes-sages-femmes-retra depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Retraite d'un chirurgien-dentiste ou sage-femme : CARCDSF » — URL /professions-liberales/dentistes-sages-femmes-retraite-carcdsf — mot-clé principal : « retraite chirurgien-dentiste CARCDSF » — composant src/pages/pl/GuideDentistesSagesFemmes.jsx + src/pages/pl/GuideDentistesSagesFemmes.meta.js.
PÉRIMÈTRE : Chirurgiens-dentistes et sages-femmes (CARCDSF) : régimes, ASV, pension, cumul, cession de cabinet ; épargne complémentaire. Vérifier le périmètre CARCDSF/CAPSSA à la source.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, transmission-cabinet-patientele-retraite, cumul-emploi-retraite-liberal, comparatif-caisses-retraite-liberaux, medecins-retraite-carmf ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S10 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-10.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 11 — PER ou Madelin pour un libéral : lequel choisir en 2026 ?

```text
Tu es la session de rédaction n°11 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s11-per-madelin-liberaux depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « PER ou Madelin pour un libéral : lequel choisir en 2026 ? » — URL /professions-liberales/per-madelin-liberaux — mot-clé principal : « PER indépendant Madelin profession libérale » — composant src/pages/pl/GuidePerMadelinLiberaux.jsx + src/pages/pl/GuidePerMadelinLiberaux.meta.js.
PÉRIMÈTRE : Madelin (fermé aux nouvelles souscriptions depuis le 1er oct. 2020) et PER individuel pour un libéral : différences, conserver ou transférer, frais, sortie capital/rente. Ne pas dupliquer /guide/retraite-independants-per-ou-madelin : l'angle est libéral et renvoie vers lui.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : deduction-fiscale-retraite-liberaux, comparatif-per-assurance-vie-scpi-liberaux, cotisations-retraite-liberaux-regimes, offre-audit-contrats-madelin-per-liberaux, medecins-retraite-carmf, consultants-freelances-retraite-cipav ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S11 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-11.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 12 — Déduire ses versements retraite quand on est libéral

```text
Tu es la session de rédaction n°12 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s12-deduction-fiscale-retraite-l depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Déduire ses versements retraite quand on est libéral » — URL /professions-liberales/deduction-fiscale-retraite-liberaux — mot-clé principal : « déduction fiscale PER indépendant » — composant src/pages/pl/GuideDeductionFiscaleLiberaux.jsx + src/pages/pl/GuideDeductionFiscaleLiberaux.meta.js.
PÉRIMÈTRE : Déduction des versements PER et des cotisations obligatoires pour un libéral : plafond (assiette BNC, PASS), report des plafonds non utilisés, TMI, fiscalité à la sortie. Chiffres PASS/plafonds : importer depuis hypotheses.js (PER_PLAFOND).
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : per-madelin-liberaux, cotisations-retraite-liberaux-regimes, societe-exercice-selarl-sasu-retraite, comparatif-per-assurance-vie-scpi-liberaux, offre-bilan-retraite-professions-liberales, medecins-retraite-carmf ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S12 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-12.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 13 — Cotisations retraite d'un libéral : base, complémentaire, ASV

```text
Tu es la session de rédaction n°13 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s13-cotisations-retraite-liberau depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Cotisations retraite d'un libéral : base, complémentaire, ASV » — URL /professions-liberales/cotisations-retraite-liberaux-regimes — mot-clé principal : « cotisation retraite profession libérale » — composant src/pages/pl/GuideCotisationsRegimes.jsx + src/pages/pl/GuideCotisationsRegimes.meta.js.
PÉRIMÈTRE : Architecture des régimes des libéraux : régime de base CNAVPL (2 tranches), complémentaire par caisse, invalidité-décès, ASV (médecins, auxiliaires, dentistes) ; comment se calculent les cotisations et les droits, rôle des sections professionnelles.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, comparatif-caisses-retraite-liberaux, deduction-fiscale-retraite-liberaux, rachat-trimestres-points-liberaux, architectes-retraite-cipav, infirmiers-kines-retraite-carpimko ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S13 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-13.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 14 — Pension de retraite d'un libéral : montant et taux de remplacement

```text
Tu es la session de rédaction n°14 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s14-pension-moyenne-taux-remplac depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Pension de retraite d'un libéral : montant et taux de remplacement » — URL /professions-liberales/pension-moyenne-taux-remplacement-liberaux — mot-clé principal : « pension retraite profession libérale montant » — composant src/pages/pl/GuidePensionTauxRemplacement.jsx + src/pages/pl/GuidePensionTauxRemplacement.meta.js.
PÉRIMÈTRE : Niveau de pension et taux de remplacement des libéraux : méthode d'estimation (relevé de points), ordres de grandeur sourcés par caisse (DREES/COR/caisses, avec date), écart à combler. Aucune projection de rendement.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : cotisations-retraite-liberaux-regimes, comparatif-caisses-retraite-liberaux, per-madelin-liberaux, comparatif-per-assurance-vie-scpi-liberaux, offre-bilan-retraite-professions-liberales, cumul-emploi-retraite-liberal ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S14 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-14.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 15 — Cumul emploi-retraite pour un libéral : règles et caisses

```text
Tu es la session de rédaction n°15 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s15-cumul-emploi-retraite-libera depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Cumul emploi-retraite pour un libéral : règles et caisses » — URL /professions-liberales/cumul-emploi-retraite-liberal — mot-clé principal : « cumul emploi retraite profession libérale » — composant src/pages/pl/GuideCumulLiberal.jsx + src/pages/pl/GuideCumulLiberal.meta.js.
PÉRIMÈTRE : Cumul emploi-retraite d'un libéral : conditions, plafonds éventuels, cotisations sans droits nouveaux ou avec droits selon la caisse, remplacement, retraite progressive. Renvoyer vers les guides cumul généraux du site.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, transmission-cabinet-patientele-retraite, comparatif-caisses-retraite-liberaux, rachat-trimestres-points-liberaux, medecins-retraite-carmf, infirmiers-kines-retraite-carpimko ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S15 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-15.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 16 — SELARL, SASU, EURL : rémunération, dividendes et retraite

```text
Tu es la session de rédaction n°16 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s16-societe-exercice-selarl-sasu depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « SELARL, SASU, EURL : rémunération, dividendes et retraite » — URL /professions-liberales/societe-exercice-selarl-sasu-retraite — mot-clé principal : « SELARL SASU rémunération dividendes retraite » — composant src/pages/pl/GuideSocieteExercice.jsx + src/pages/pl/GuideSocieteExercice.meta.js.
PÉRIMÈTRE : Exercer en société (SELARL, SELAS, SASU, EURL) : rémunération vs dividendes, effet sur les cotisations et les droits à la retraite, Madelin/PER dirigeant, art. 83 ; pas de recommandation de structure individualisée.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : deduction-fiscale-retraite-liberaux, per-madelin-liberaux, pension-moyenne-taux-remplacement-liberaux, transmission-cabinet-patientele-retraite, consultants-freelances-retraite-cipav, avocats-retraite-cnbf ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S16 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-16.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 17 — Racheter des trimestres ou des points quand on est libéral

```text
Tu es la session de rédaction n°17 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s17-rachat-trimestres-points-lib depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Racheter des trimestres ou des points quand on est libéral » — URL /professions-liberales/rachat-trimestres-points-liberaux — mot-clé principal : « rachat de trimestres profession libérale » — composant src/pages/pl/GuideRachatTrimestresPoints.jsx + src/pages/pl/GuideRachatTrimestresPoints.meta.js.
PÉRIMÈTRE : Rachat de trimestres (régime de base) et de points ou régularisation de cotisations dans les caisses libérales : conditions, coût, déductibilité, comparaison pédagogique avec le PER. Renvoyer vers /guide/combien-coute-rachat-trimestres-retraite.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : cotisations-retraite-liberaux-regimes, pension-moyenne-taux-remplacement-liberaux, comparatif-per-assurance-vie-scpi-liberaux, per-madelin-liberaux, cumul-emploi-retraite-liberal, architectes-retraite-cipav ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S17 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-17.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 18 — Céder son cabinet ou sa patientèle pour financer sa retraite

```text
Tu es la session de rédaction n°18 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s18-transmission-cabinet-patient depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Céder son cabinet ou sa patientèle pour financer sa retraite » — URL /professions-liberales/transmission-cabinet-patientele-retraite — mot-clé principal : « transmission cabinet libéral retraite » — composant src/pages/pl/GuideTransmissionCabinet.jsx + src/pages/pl/GuideTransmissionCabinet.meta.js.
PÉRIMÈTRE : Céder ou transmettre son cabinet/patientèle/clientèle : valorisation (principes), fiscalité de la plus-value (dispositifs de départ à la retraite à sourcer), préparation, calendrier, placement du produit de cession, limites : la cession ne remplace pas une épargne retraite.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : societe-exercice-selarl-sasu-retraite, cumul-emploi-retraite-liberal, assurance-vie-scpi-lmnp-liberaux, offre-preparation-cession-cabinet, pharmaciens-retraite-cavp, veterinaires-retraite-carpv ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S18 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-18.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 19 — Assurance-vie, SCPI, LMNP : compléter sa retraite de libéral

```text
Tu es la session de rédaction n°19 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s19-assurance-vie-scpi-lmnp-libe depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : guide « Assurance-vie, SCPI, LMNP : compléter sa retraite de libéral » — URL /professions-liberales/assurance-vie-scpi-lmnp-liberaux — mot-clé principal : « épargne retraite libéral assurance-vie SCPI LMNP » — composant src/pages/pl/GuideAssuranceVieScpiLmnp.jsx + src/pages/pl/GuideAssuranceVieScpiLmnp.meta.js.
PÉRIMÈTRE : Épargne hors enveloppe retraite pour un libéral : assurance-vie, SCPI, LMNP, rôle de chacune (liquidité, transmission, revenus), risques énoncés. Renvoyer vers les guides existants du site, sans promesse de rendement.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : comparatif-per-assurance-vie-scpi-liberaux, per-madelin-liberaux, transmission-cabinet-patientele-retraite, pension-moyenne-taux-remplacement-liberaux, offre-bilan-retraite-professions-liberales, societe-exercice-selarl-sasu-retraite ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S19 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-19.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 20 — Bilan retraite pour professions libérales : cadrage en 5 étapes

```text
Tu es la session de rédaction n°20 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s20-offre-bilan-retraite-profess depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : offre « Bilan retraite pour professions libérales : cadrage en 5 étapes » — URL /professions-liberales/offre-bilan-retraite-professions-liberales — mot-clé principal : « conseiller retraite profession libérale » — composant src/pages/pl/OffreBilanRetraiteLiberaux.jsx + src/pages/pl/OffreBilanRetraiteLiberaux.meta.js.
PÉRIMÈTRE : Page d'offre calquée sur /accompagnement-retraite-capitalisation, adaptée aux libéraux : à qui, étapes, livrables, ce que nous ne faisons pas, tarification/rémunération à décrire seulement si validée par le propriétaire (sinon renvoyer à docs/offre-a-completer.md).
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : pension-moyenne-taux-remplacement-liberaux, per-madelin-liberaux, cotisations-retraite-liberaux-regimes, comparatif-per-assurance-vie-scpi-liberaux, offre-audit-contrats-madelin-per-liberaux, comparatif-caisses-retraite-liberaux ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S20 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-20.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 21 — Audit de vos contrats Madelin, PER et assurance-vie de libéral

```text
Tu es la session de rédaction n°21 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s21-offre-audit-contrats-madelin depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : offre « Audit de vos contrats Madelin, PER et assurance-vie de libéral » — URL /professions-liberales/offre-audit-contrats-madelin-per-liberaux — mot-clé principal : « audit contrat Madelin PER libéral » — composant src/pages/pl/OffreAuditContratsLiberaux.jsx + src/pages/pl/OffreAuditContratsLiberaux.meta.js.
PÉRIMÈTRE : Page d'offre : audit de contrats existants (Madelin, PER, assurance-vie) d'un libéral : check-list, livrables, déroulé, limites. Lien partenaire/commissions : signaler selon les règles du site.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : per-madelin-liberaux, deduction-fiscale-retraite-liberaux, comparatif-per-assurance-vie-scpi-liberaux, assurance-vie-scpi-lmnp-liberaux, offre-bilan-retraite-professions-liberales, cotisations-retraite-liberaux-regimes ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S21 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-21.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 22 — Préparer la cession de son cabinet et sa retraite : l'accompagnement

```text
Tu es la session de rédaction n°22 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s22-offre-preparation-cession-ca depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : offre « Préparer la cession de son cabinet et sa retraite : l'accompagnement » — URL /professions-liberales/offre-preparation-cession-cabinet — mot-clé principal : « préparer cession cabinet retraite accompagnement » — composant src/pages/pl/OffrePreparationCession.jsx + src/pages/pl/OffrePreparationCession.meta.js.
PÉRIMÈTRE : Page d'offre : accompagnement de la préparation financière de la cession du cabinet et de la retraite (patrimoine, placement du produit, revenus de remplacement). Pas de mission de valorisation ni de conseil juridique : l'écrire clairement.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : transmission-cabinet-patientele-retraite, societe-exercice-selarl-sasu-retraite, assurance-vie-scpi-lmnp-liberaux, cumul-emploi-retraite-liberal, offre-bilan-retraite-professions-liberales, pension-moyenne-taux-remplacement-liberaux ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S22 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-22.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 23 — Caisses de retraite des libéraux : comparatif CIPAV, CARMF, CNBF…

```text
Tu es la session de rédaction n°23 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s23-comparatif-caisses-retraite- depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : comparatif « Caisses de retraite des libéraux : comparatif CIPAV, CARMF, CNBF… » — URL /professions-liberales/comparatif-caisses-retraite-liberaux — mot-clé principal : « caisses de retraite professions libérales comparatif » — composant src/pages/pl/ComparatifCaisses.jsx + src/pages/pl/ComparatifCaisses.meta.js.
PÉRIMÈTRE : Comparatif en tableaux des caisses (CIPAV, CARMF, CARPIMKO, CNBF, CAVEC, CAVP, CARPV, CARCDSF, CAVOM/CRPCEN…) : professions, régimes, cotisations, ASV, âge, contacts. Chaque cellule sourcée et datée (hypotheses-pl.js). Lien vers chaque guide profession.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : medecins-retraite-carmf, avocats-retraite-cnbf, architectes-retraite-cipav, experts-comptables-retraite-cavec, infirmiers-kines-retraite-carpimko, pharmaciens-retraite-cavp, veterinaires-retraite-carpv, notaires-officiers-ministeriels-retraite, dentistes-sages-femmes-retraite-carcdsf, cotisations-retraite-liberaux-regimes ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S23 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-23.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```

### Session 24 — PER, Madelin, assurance-vie, SCPI : comparatif pour un libéral

```text
Tu es la session de rédaction n°24 de l'espace « Professions libérales » de capitalretraite.com (checkout partagé /Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite). Branche de base : pl-fondations (ou main une fois fusionnée). Crée ta propre branche pl-s24-comparatif-per-assurance-vie depuis pl-fondations ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**'.
LIS D'ABORD : docs/guide-redaction-professions-liberales.md (gabarit, conformité, interdits), docs/plan-professions-liberales.md, docs/seo-professions-liberales.md.
CONTENU : comparatif « PER, Madelin, assurance-vie, SCPI : comparatif pour un libéral » — URL /professions-liberales/comparatif-per-assurance-vie-scpi-liberaux — mot-clé principal : « PER ou assurance-vie profession libérale » — composant src/pages/pl/ComparatifEnveloppes.jsx + src/pages/pl/ComparatifEnveloppes.meta.js.
PÉRIMÈTRE : Comparatif PER / Madelin existant / assurance-vie / SCPI / LMNP pour un libéral : critères (déduction, liquidité, fiscalité de sortie, transmission, risque, frais), tableau + « pour qui / pas pour qui », sans classement unique.
LIENS INTERNES OBLIGATOIRES (via <LienPL>/<LiensPL>, jamais de lien en dur) : per-madelin-liberaux, deduction-fiscale-retraite-liberaux, assurance-vie-scpi-lmnp-liberaux, societe-exercice-selarl-sasu-retraite, offre-bilan-retraite-professions-liberales, pension-moyenne-taux-remplacement-liberaux ; plus le hub /professions-liberales et ≥ 2 pages existantes du site.
RÈGLES : tu n'édites AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, sitemap, llms.txt, pl-plan.js, hypotheses.js, Layout.jsx). Tu crées uniquement tes 2 fichiers, ton bloc PL_S24 dans src/components/hypotheses-pl.js et, si besoin, docs/a-verifier-pl-24.md. Chiffres sourcés/datés uniquement ; aucun « À VÉRIFIER » visible. Supprime les pages témoins uniquement si tu es la session qui le décide (sinon laisse-les).
DONE : npm run build vert (+ node scripts/audit-dist.mjs sans problème), npx vitest run --exclude '.claude/**' vert, commit conventionnel en français sur ta branche, pas de push ni PR sauf demande, rapport avec fichiers et points à relire.
```
