// ============================================================
// HYPOTHÈSES CHIFFRÉES CENTRALISÉES — source de vérité unique
// ------------------------------------------------------------
// Règle du site : aucun taux, rendement, barème ou frais n'est
// écrit en dur dans un composant ou une page. Tout chiffre
// affiché ou utilisé par un simulateur vient de ce fichier.
// Chaque bloc est daté et sourcé. TOUTES les valeurs doivent
// être vérifiées par Alexandre avant publication, puis révisées
// à chaque millésime (rendements fonds euros, taux SCPI,
// barèmes fiscaux, plafonds).
// ============================================================

// Date de dernière révision — affichée à l'écran partout où une
// hypothèse par défaut est utilisée.
export const HYPOTHESES_MAJ = "juillet 2026";

// ---- Fourchettes de rendement indicatives (jamais des promesses) ----
// « source » = référence à afficher ou à vérifier ; « periode » = millésime.
export const RENDEMENTS = {
  fondsEuros: {
    min: 1.5,
    moyen: 2.6,
    max: 4.0,
    periode: "2024",
    source: "moyenne de marché France Assureurs / ACPR, rendement 2024 net de frais de gestion, avant prélèvements sociaux", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  fondsObligataires: {
    min: 2.0,
    moyen: 3.0,
    max: 4.5,
    periode: "2024-2025",
    source: "rendements à l'échéance des fonds obligataires investment grade euro — ordre de grandeur", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  ucActionsLongTerme: {
    min: 5.0,
    moyen: 6.5,
    max: 8.0,
    periode: "moyennes annualisées sur 20-30 ans",
    source: "performance historique long terme des indices actions mondiaux (type MSCI World, dividendes réinvestis, en euros, avant frais et fiscalité) ; fortes variations annuelles, années négatives incluses", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  scpi: {
    min: 4.0,
    moyen: 4.7,
    max: 6.0,
    periode: "2024",
    source: "taux de distribution moyen des SCPI publié par l'ASPIM/IEIF pour 2024 ; ni le revenu ni le capital ne sont garantis", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  lmnp: {
    min: 3.0,
    moyen: 4.5,
    max: 6.0,
    periode: "2024-2025",
    source: "rendement locatif brut constaté selon les villes (observatoires des loyers) — ordre de grandeur ; hors vacance, travaux et fiscalité", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  locatifDirect: {
    min: 2.5,
    moyen: 4.0,
    max: 6.5,
    periode: "2024-2025",
    source: "rendement locatif brut nu selon les villes — ordre de grandeur ; hors vacance, travaux et fiscalité", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  inflationLongTerme: {
    min: 1.5,
    moyen: 2.0,
    max: 2.5,
    periode: "cible BCE",
    source: "objectif d'inflation de la Banque centrale européenne",
  },
};

// ---- Frais constatés selon le type de contrat (ordres de grandeur) ----
export const FRAIS_TYPES = {
  contratBancaireTraditionnel: {
    entree: { min: 1.0, max: 3.0 },
    gestionAnnuelle: { min: 0.6, max: 1.0 },
    fraisSupports: { min: 1.5, max: 2.2 },
    arbitrage: { min: 0.5, max: 1.0 },
    source: "grilles tarifaires publiques des grands réseaux bancaires — ordres de grandeur", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  contratInternet: {
    entree: { min: 0, max: 0 },
    gestionAnnuelle: { min: 0.5, max: 0.6 },
    fraisSupports: { min: 0.2, max: 0.4 },
    arbitrage: { min: 0, max: 0 },
    source: "grilles tarifaires des contrats en ligne de référence (supports ETF)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  gestionPiloteeSurcout: {
    min: 0.2,
    max: 1.0,
    source: "surcoût annuel de mandat constaté, auquel s'ajoutent les frais des fonds sous-jacents", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  scpiEntree: {
    min: 8.0,
    max: 12.0,
    source: "fourchette historique des frais de souscription des SCPI classiques ; certaines SCPI récentes affichent 0 % à l'entrée avec des frais de gestion plus élevés", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  etf: {
    fraisCourants: { min: 0.2, max: 0.4 },
    source: "TER (frais courants) usuels des ETF actions UCITS de grande taille", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  fondsActionsClassiques: {
    fraisCourants: { min: 1.5, max: 2.2 },
    source: "frais courants des fonds actions de gestion active distribués en France (données AMF/ESMA)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  immobilierLocatif: {
    fraisNotaireAncien: { min: 7.0, max: 8.0 },
    fraisGestionLocative: { min: 6.0, max: 8.0 },
    source: "ordres de grandeur usuels du marché (frais de notaire dans l'ancien, frais d'une gestion locative déléguée en % des loyers)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
};

// ---- Valeurs purement illustratives des exemples pédagogiques ----
// Choisies à l'intérieur des fourchettes ci-dessus ; révisées avec le
// même millésime. Jamais présentées comme des projections.
export const ILLUSTRATIF = {
  tauxDynamique: 5.0, // « portefeuille dynamique » type dans les illustrations chiffrées (%/an)
  fraisSupportMaison: 2.0, // frais courants d'un fonds « maison » type (%/an)
  fraisSupportEtf: 0.3, // frais courants d'un ETF type (%/an)
  fraisFondsEpargneSalariale: 3.0, // ordre de grandeur corpus des frais des fonds d'épargne salariale (%/an) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  pensionMensuelleIllustrative: 1800, // pension mensuelle type utilisée dans les exemples de calcul de surcote/décote (€) — purement pédagogique, sans lien avec un cas réel
  source: "hypothèses d'illustration pédagogique, à réviser avec les autres", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Garanties en cas de défaillance d'un établissement ----
export const GARANTIES = {
  fgapPlafondParAssureParAssureur: 70000, // FGAP, plafond par assuré et par assureur (€)
  source: "Fonds de garantie des assurances de personnes (FGAP), Code des assurances art. L423-1 et R423-1 — plafond en vigueur en vérification", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Transmission (donation et abattements successoraux) ----
export const TRANSMISSION = {
  abattementDonationParEnfant: 100000, // abattement donation en ligne directe, par parent et par enfant (€)
  renouvellementDonationAnnees: 15, // délai de renouvellement de l'abattement de donation (années)
  abattementSuccessionAvParBeneficiaire: 152500, // abattement assurance-vie, versements avant 70 ans, par bénéficiaire (€)
  abattementSuccessionAvApres70Collectif: 30500, // abattement assurance-vie, versements après 70 ans, pour l'ensemble des bénéficiaires (€)
  source: "Code général des impôts, art. 779 (donations) et 990 I (assurance-vie) — barèmes en vigueur à la date de révision", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Fiscalité (barèmes en vigueur à la date de révision) ----
export const FISCALITE = {
  pfuIR: 12.8, // prélèvement forfaitaire unique, part impôt sur le revenu (%)
  // Prélèvements sociaux (CSG, CRDS et contributions annexes) : la LFSS 2026
  // relève le taux de 17,2 % à 18,6 % pour le PER, le PEA, le compte-titres
  // ordinaire et les revenus du capital en général (art. 12 LFSS 2026), mais
  // EXCLUT explicitement l'assurance-vie et les revenus fonciers/immobiliers,
  // qui restent à 17,2 %. Taux différenciés par enveloppe — À VÉRIFIER avant
  // publication (source à confirmer par Alexandre).
  prelevementsSociaux: {
    per: 18.6,
    pea: 18.6,
    cto: 18.6,
    assuranceVie: 17.2,
    immobilier: 17.2,
    source: "LFSS 2026, art. 12 — hausse de 17,2 % à 18,6 % au 1er janvier 2026, à l'exclusion de l'assurance-vie et des revenus fonciers/immobiliers (maintenus à 17,2 %)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  avTauxReduitApres8Ans: 7.5, // taux IR réduit sur gains, contrats > 8 ans, versements < 150 000 € (%)
  avAbattementAnnuelSeul: 4600, // abattement annuel sur gains après 8 ans, personne seule (€)
  avAbattementAnnuelCouple: 9200, // idem, couple soumis à imposition commune (€)
  peaExonerationIRApres: 5, // années avant exonération d'IR des plus-values du PEA
  tmiOptions: [0, 11, 30, 41, 45], // tranches marginales du barème IR (%)
  // Plafond de déduction propre à un enfant majeur rattaché ouvrant son propre PER
  // (10 % de 8 fois le PASS de l'année précédente, plafond spécifique bas du barème
  // PER individuel) — À VÉRIFIER, ce plafond est révisé chaque année.
  perPlafondEnfantRattache: 4710,
  source: "barèmes en vigueur à la date de révision des hypothèses", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Plafond de déduction des versements volontaires sur un PER (salariés) ----
// Vérifié le 14 novembre 2026. Règle : 10 % des revenus d'activité professionnelle
// de l'année précédente (nets de frais), retenus dans la limite de 8 PASS de cette
// même année, avec un plancher de 10 % du PASS (CGI, art. 163 quatervicies).
// Les montants plancher/plafond se calculent depuis ces paramètres, jamais en dur.
export const PER_PLAFOND = {
  tauxRevenusActivite: 10, // % des revenus d'activité nets de frais de l'année précédente
  multiplePassMaximum: 8, // revenus retenus dans la limite de 8 fois le PASS
  tauxPlancherPass: 10, // plancher : 10 % du PASS de l'année précédente
  pass2025: 47100, // PASS 2025 → plafonds des versements effectués en 2026 (€)
  pass2026: 48060, // PASS 2026 (arrêté du 22 décembre 2025) → versements 2027, à législation constante (€)
  reportAnneesPlafondsJusqua2025: 3, // durée de report des plafonds non utilisés de 2023, 2024 et 2025 (années)
  reportAnneesPlafondsDepuis2026: 5, // durée de report des plafonds non utilisés à partir de celui de 2026 (années)
  ageFinDeduction: 70, // âge à partir duquel les versements ne sont plus déductibles (depuis le 1er janvier 2026)
  tauxAbattementFraisProfessionnels: 10, // abattement forfaitaire pour frais professionnels sur les salaires (%)
  maj: "14 novembre 2026",
  source:
    "CGI, art. 163 quatervicies (version en vigueur depuis le 21 février 2026, loi n° 2026-103 du 19 février 2026 de finances pour 2026, art. 10) ; service-public.gouv.fr, fiches F34982 (vérifiée le 12 octobre 2026) et F14709 (vérifiée le 15 avril 2026) ; arrêté du 22 décembre 2025 fixant le plafond de la sécurité sociale pour 2026",
};

// Profils purement illustratifs du guide « plafond PER 2026 » (composites
// pédagogiques, sans lien avec un cas réel). Salaires = nets imposables 2025.
export const PER_PLAFOND_EXEMPLES = {
  profilA: { salaireNetImposable2025: 38000 },
  profilB: {
    salaireNetImposable2025: 72000,
    nonUtilise2023: 3000,
    nonUtilise2024: 4200,
    nonUtilise2025: 4600,
    versementIllustratif2026: 9000,
  },
  profilC: {
    salaireNetImposable2025: 130000,
    cotisationsRetraiteObligatoiresEntreprise: 3000,
    abondementEmployeurPereco: 1500,
  },
  versementUnitaire: 1000, // base de l'illustration « économie d'impôt pour 1 000 € versés »
  source: "hypothèses d'illustration pédagogique (14 novembre 2026)",
};

// ---- Rachat (partiel ou total) d'un contrat d'assurance-vie : impôt sur la part de gains ----
// Vérifié le 15 novembre 2026. Part de gains d'un rachat partiel = rachat − primes non
// remboursées × (rachat ÷ valeur de rachat du contrat) (BOI-RPPM-RCM-20-10-20-50, § 80).
// Les taux 12,8 % / 7,5 %, l'abattement et les prélèvements sociaux de l'assurance-vie
// restent lus dans FISCALITE ; ce bloc n'ajoute que les paramètres propres au rachat.
export const AV_RACHAT = {
  dureeTauxReduitAnnees: 8, // ancienneté du contrat (depuis la souscription) ouvrant le taux réduit et l'abattement
  seuilPrimesTauxReduit: 150000, // primes non remboursées, tous contrats, par personne, au 31/12 de l'année précédente (€)
  datePivotPrimes: "27 septembre 2017", // primes versées avant / à compter de cette date : deux régimes
  pflAvant2017Moins4Ans: 35, // prélèvement forfaitaire libératoire sur option, primes avant le 27/09/2017, contrat < 4 ans (%)
  pflAvant2017De4A8Ans: 15, // idem, contrat de 4 à 8 ans (%)
  rfrDispenseAcompteSeul: 25000, // revenu fiscal de référence N-2 sous lequel on peut demander la dispense d'acompte, personne seule (€)
  rfrDispenseAcompteCouple: 50000, // idem, couple soumis à imposition commune (€)
  dateLimiteDemandeDispense: "30 novembre", // de l'année précédant celle du rachat
  maj: "15 novembre 2026",
  source:
    "service-public.gouv.fr, fiche F22414 (vérifiée le 15 avril 2026) ; BOFiP, BOI-RPPM-RCM-20-10-20-50 (version du 30 juin 2022) et BOI-RPPM-RCM-20-15 (version du 21 juin 2021) ; impots.gouv.fr, « Les revenus mobiliers » (mise à jour du 8 avril 2026) ; taux de 35 % / 15 % : impots.gouv.fr, question « Comment sont imposés les produits des contrats d'assurance-vie depuis le 1er janvier 2018 ? » (modifiée le 20 mars 2026, consultée le 16 novembre 2026) ; prélèvements sociaux de 17,2 % : CSS art. L. 136-8, IV, 4° (version en vigueur depuis le 27 juin 2026, lue le 16 novembre 2026)",
};

// Cas purement illustratifs du guide « rachat partiel d'assurance-vie » (composites
// pédagogiques, sans lien avec un cas réel). Toutes les primes sont supposées versées
// à compter du 27 septembre 2017 ; les prélèvements sociaux sont supposés non encore prélevés.
export const AV_RACHAT_EXEMPLES = {
  cas1: { valeurContrat: 50000, primesNonRemboursees: 40000, rachat: 8000 },
  cas2: { valeurContrat: 200000, primesNonRemboursees: 120000, rachat: 30000 },
  cas3: { valeurContrat: 400000, primesNonRemboursees: 300000, rachat: 40000 },
  partsDeGainsGrille: [10, 20, 30, 50], // parts de gains dans le contrat, pour la grille de lecture (%)
  source: "hypothèses d'illustration pédagogique (15 novembre 2026)",
};

// ---- Retraite complémentaire Agirc-Arrco (salariés du privé, cadres et non-cadres) ----
// Vérifié le 14 novembre 2026. Points acquis = salaire de la tranche × taux de calcul
// des points ÷ valeur d'achat du point ; pension annuelle brute = points × valeur de
// service du point. Aucun de ces montants n'est écrit en dur dans les pages.
export const AGIRC_ARRCO = {
  pass2026: 48060, // plafond annuel de la sécurité sociale 2026 = limite supérieure de la tranche 1 (€)
  multiplePassTranche2: 8, // la tranche 2 va de 1 à 8 PASS
  tauxCalculPointsT1: 6.2, // taux de calcul des points, tranche 1 (%)
  tauxCalculPointsT2: 17, // taux de calcul des points, tranche 2 (%)
  tauxAppel: 127, // taux d'appel : cotisation prélevée = 127 % du taux de calcul des points
  tauxCotisationT1: { global: 7.87, patronale: 4.72, salariale: 3.15 }, // cotisation de retraite tranche 1 (%)
  tauxCotisationT2: { global: 21.59, patronale: 12.95, salariale: 8.64 }, // cotisation de retraite tranche 2 (%)
  cegT1: { global: 2.15, patronale: 1.29, salariale: 0.86 }, // contribution d'équilibre général, tranche 1 (%) — sans points
  cegT2: { global: 2.7, patronale: 1.62, salariale: 1.08 }, // contribution d'équilibre général, tranche 2 (%) — sans points
  cet: { global: 0.35, patronale: 0.21, salariale: 0.14 }, // contribution d'équilibre technique, tranches 1 + 2 si le salaire dépasse le PASS (%) — sans points
  apec: { global: 0.06, patronale: 0.036, salariale: 0.024, multiplePassAssiette: 4 }, // cotisation Apec des cadres, dans la limite de 4 PASS (%) — sans points
  valeurAchatPoint2026: 20.1877, // valeur d'achat du point (« salaire de référence ») à compter du 1er janvier 2026 (€)
  valeurServicePoint: 1.4587, // valeur de service du point à compter du 1er novembre 2026 (€)
  valeurServicePointPrecedente: 1.4386, // valeur de service du 1er novembre 2024 au 31 octobre 2026 (€)
  tauxRevalorisationNovembre2026: 1.4, // revalorisation décidée le 14 octobre 2026 (%)
  ageSansMinoration: 67, // âge auquel la retraite complémentaire est versée sans minoration quelle que soit la durée d'assurance
  ageMinimumAnticipation: 57, // âge le plus précoce de liquidation, avec minoration définitive
  // Coefficients d'anticipation « carrière courte » : retraite de base obtenue à taux minoré,
  // moins de 20 trimestres manquants (extrait du barème Agirc-Arrco, édition de septembre 2026).
  minorationTrimestresManquants: [
    { trimestres: 4, coefficient: 0.96 },
    { trimestres: 8, coefficient: 0.92 },
    { trimestres: 12, coefficient: 0.88 },
    { trimestres: 16, coefficient: 0.83 },
    { trimestres: 20, coefficient: 0.78 },
  ],
  coefficientAnticipation62Ans: 0.78, // coefficient d'anticipation pour âge à 62 ans, sans retraite de base à taux plein
  majorationTroisEnfants: 10, // majoration des points obtenus depuis 2012 pour 3 enfants ou plus (%)
  majorationEnfantACharge: 5, // majoration par enfant à charge au moment du départ (%)
  plafondMajorationTroisEnfantsNov2025: 2367.48, // plafond annuel brut de la majoration pour 3 enfants ou plus, au 1er novembre 2025 (€)
  seuilVersementUnique: 100, // jusqu'à 100 points : versement en une seule fois
  seuilVersementAnnuel: 200, // de 101 à 200 points : versement annuel
  tauxPleinRetraiteDeBase: 50, // taux plein de la retraite de base, appliqué au salaire annuel moyen plafonné au PASS (%)
  maj: "14 novembre 2026",
  source:
    "Agirc-Arrco, circulaire 2025-16-SG-DRJ du 30 octobre 2025 (paramètres 2026) et communiqué du 14 octobre 2026 ; barème des coefficients de minoration (édition de septembre 2026) ; service-public.gouv.fr, fiches F15396 (vérifiée le 1er novembre 2026) et F21552 (vérifiée le 1er septembre 2026)",
};

// Hypothèses purement illustratives du guide « retraite complémentaire des cadres »
// (composites pédagogiques, sans lien avec un cas réel). Salaires = bruts annuels 2026.
export const AGIRC_ARRCO_EXEMPLES = {
  salaireBrutPasAPas: 80000, // salaire de l'exemple pas à pas
  salairesComparaison: [40000, 60000, 80000, 120000], // grille « une année de travail »
  pointsCarriere: [5000, 8000, 12000, 15000], // grille « nombre de points → pension »
  dureeCarriereAnnees: 43, // 172 trimestres, durée d'assurance requise pour les générations nées à partir de 1966
  source: "hypothèses d'illustration pédagogique (14 novembre 2026)",
};

// ---- Retraite progressive et cumul emploi-retraite (comparaison) ----
// Vérifié le 18 novembre 2026. Retraite progressive : fraction de pension versée =
// 100 % − quotité de travail. Cumul emploi-retraite, pensions prenant effet à partir du
// 1er janvier 2027, entre l'âge légal et 67 ans : réduction = 50 % × (revenus − seuil).
// Aucun de ces paramètres n'est écrit en dur dans la page.
export const RETRAITE_PROGRESSIVE_CUMUL = {
  // Retraite progressive (salariés du privé)
  ageRetraiteProgressive: 60, // âge d'ouverture pour les pensions prenant effet depuis le 1er septembre 2025
  trimestresRetraiteProgressive: 150, // durée d'assurance et périodes reconnues équivalentes, tous régimes de base
  quotiteMin: 40, // durée de travail minimale, en % d'un temps complet
  quotiteMax: 80, // durée de travail maximale, en % d'un temps complet
  forfaitJoursMin: 87, // équivalent en jours pour un forfait de 218 jours (Assurance retraite)
  forfaitJoursMax: 174,
  forfaitJoursReference: 218,
  delaiReponseEmployeurMois: 2, // sans réponse écrite et motivée dans ce délai, l'accord est réputé acquis
  delaiDemandeCaisseMois: 5, // demande à la caisse : au plus tôt 5 mois avant la date souhaitée (F12842)
  // Retraite progressive (fonctionnaires)
  quotiteMinFonctionPublique: 50,
  quotiteMaxFonctionPublique: 90,
  // Cumul emploi-retraite, pensions prenant effet avant le 1er janvier 2027
  plafondCumulPlafonneMensuel: 2916.85, // 160 % du Smic, brut par mois (ou dernier salaire si plus élevé)
  tauxSmicCumulPlafonne: 160,
  delaiMemeEmployeurMois: 6, // reprise chez le dernier employeur
  tauxPassSecondePension: 5, // la seconde pension ne peut pas dépasser 5 % du PASS par an
  pass2026: 48060, // plafond annuel de la sécurité sociale 2026 (€)
  // Cumul emploi-retraite, pensions prenant effet à partir du 1er janvier 2027
  seuilCumul2027: 7000, // revenus d'activité et de remplacement par année civile, montant fixé pour 2027 (€)
  tauxReductionAuDela: 50, // la pension est réduite de 50 % du dépassement, entre l'âge légal et 67 ans
  ageCumulLibre: 67, // à partir de 67 ans : cumul sans réduction, avec nouveaux droits
  limiteRetenueMensuelle: "un tiers", // la retenue ne peut pas réduire une échéance de pension de plus d'un tiers
  // Âge légal de départ par génération (fiche F14043, vérifiée le 14 août 2026)
  ageLegalParGeneration: [
    { generation: "1964", age: "62 ans et 9 mois" },
    { generation: "1965 (janvier à mars)", age: "62 ans et 9 mois" },
    { generation: "1965 (avril à décembre)", age: "63 ans" },
    { generation: "1966", age: "63 ans et 3 mois" },
    { generation: "1967", age: "63 ans et 6 mois" },
    { generation: "1968", age: "63 ans et 9 mois" },
    { generation: "1969 et suivantes", age: "64 ans" },
  ],
  maj: "18 novembre 2026",
  source:
    "service-public.gouv.fr, fiches F12842 (retraite progressive du salarié, vérifiée le 17 novembre 2025), F37400 (agent public, vérifiée le 1er septembre 2025), F13243 (cumul emploi-retraite, vérifiée le 12 novembre 2026), F14043 (âge légal, vérifiée le 14 août 2026) et actualité A18914 (mise à jour le 10 novembre 2026) ; CSS art. L. 161-22-1-5 (version du 26 octobre 2025) et D. 161-2-24 (décret n° 2025-681 du 15 juillet 2025) ; code du travail art. L. 3123-4-1 ; décrets n° 2026-1016 et n° 2026-1017 du 2 novembre 2026 ; lassuranceretraite.fr",
};

// Hypothèses purement illustratives du guide « retraite progressive ou cumul emploi-retraite »
// (composite pédagogique, sans lien avec un cas réel). Montants bruts mensuels ou annuels.
export const RETRAITE_PROGRESSIVE_CUMUL_EXEMPLES = {
  salaireBrutMensuelTempsPlein: 4000, // salaire brut à temps complet avant la retraite progressive (€)
  pensionProvisoireMensuelle: 2200, // retraite provisoire entière (base + complémentaire) telle qu'estimée par les caisses : donnée posée, non calculée (€)
  quotiteExemple: 60, // quotité de travail de l'exemple pas à pas (%)
  quotitesGrille: [40, 50, 60, 70, 80], // grille « quotité de travail → salaire + fraction de pension »
  revenusAnnuelsCumul: [7000, 12000, 20000, 28800], // revenus d'activité annuels bruts pour la grille « écrêtement 2027 » (€)
  source: "hypothèses d'illustration pédagogique (18 novembre 2026)",
};

// ---- Enveloppes retraite : paramètres complémentaires (lot SEO « enveloppes ») ----
// Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.
export const ENVELOPPES_NOV2026 = {
  // PEA (CMF, art. L. 221-30 et suivants)
  peaPlafondVersements: 150000, // plafond de versements du PEA classique (€)
  peaPmePlafondCumule: 225000, // plafond cumulé PEA + PEA-PME (€)
  peaAgeMinimumOuverture: 18, // majeur, un seul PEA par personne
  peaFraisTransfertMax: { parLigne: 15, total: 150 }, // plafonds des frais de transfert de titres loi Pacte (€) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  // Assurance-vie : rente viagère à titre onéreux (CGI, art. 158, 6) — fraction imposable
  // de la rente selon l'âge du crédirentier à la date d'entrée en jouissance (%)
  avRenteFractionImposable: [
    { ages: "moins de 50 ans", pct: 70 },
    { ages: "50 à 59 ans", pct: 50 },
    { ages: "60 à 69 ans", pct: 40 },
    { ages: "70 ans et plus", pct: 30 },
  ],
  // Assurance-vie : transmission (rappel pour les articles ; valeurs détaillées dans TRANSMISSION)
  avPrimesAvant70Ans: true,
  // Âge de référence pour les simulations « selon l'âge »
  ageDepartReference: 64, // âge de départ de la génération 1969 et suivantes (cf. RETRAITE_PROGRESSIVE_CUMUL)
  maj: "novembre 2026",
  source:
    "Code monétaire et financier art. L. 221-30 et s. (PEA) ; CGI art. 158, 6 (rente viagère à titre onéreux) ; service-public.gouv.fr (fiches PEA, assurance-vie)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Hypothèses purement illustratives des guides « combien épargner » et « capital retraite »
// (composites pédagogiques, jamais des projections). Novembre 2026 — À VÉRIFIER.
export const EPARGNE_RETRAITE_EXEMPLES = {
  agesActuels: [30, 40, 50], // âges de départ de la grille d'épargne mensuelle
  ageDepart: 64, // âge de liquidation retenu dans les exemples
  complementsMensuelsCibles: [500, 1000, 1500], // complément de revenu visé en plus des pensions (€/mois, en euros d'aujourd'hui)
  dureeRetraiteAnnees: 25, // durée de décaissement retenue pour dimensionner le capital
  rendementsEpargneNets: [2, 4, 6], // rendements annuels nets de frais, scénarios illustratifs (%)
  rendementDecaissementNet: 3, // rendement net du capital pendant la phase de retraits (%)
  inflationAnnuelle: 2, // inflation retenue pour exprimer les montants en euros d'aujourd'hui (%)
  regleRetraitAnnuel: 4, // règle dite des 4 % : retrait annuel initial en % du capital — ordre de grandeur, non garanti
  capitauxCiblesGrille: [100000, 200000, 300000, 500000], // capitaux de la grille « capital → complément mensuel » (€)
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026), à réviser avec les autres", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Guide « PEA en ligne » : hypothèses de l'exemple de frais cumulés ----
// Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.
// Purement illustratif : deux grilles tarifaires fictives, jamais celles d'un établissement.
export const PEA_LIGNE_NOV2026 = {
  versementMensuel: 300, // versement mensuel de l'exemple (€)
  dureeAnnees: 20, // durée de l'exemple (années)
  ordresParAn: 12, // un ordre d'achat par mois (versement programmé)
  grilleHaute: { courtagePct: 0.5, droitsGardePct: 0.4 }, // proche des plafonds loi Pacte (% par ordre en ligne ; % annuel de la valeur du plan) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  grilleBasse: { courtagePct: 0.1, droitsGardePct: 0 }, // grille fictive d'un acteur à tarif réduit // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  maj: "novembre 2026",
  source: "plafonds de frais du décret d'application de la loi Pacte (PEA) et grilles publiques — hypothèses d'illustration", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Guide « capital retraite : objectif et construction » — paramètres de la trajectoire.
// Bloc daté novembre 2026 — À VÉRIFIER. Illustration pédagogique, jamais une projection.
export const CAPITAL_RETRAITE_NOV2026 = {
  horizonsTrajectoireAnnees: [15, 25], // durées de constitution comparées dans l'ordre de grandeur de la trajectoire (années)
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Assurance-vie après 8 ans : exemple rente viagère à titre onéreux vs rachats (novembre 2026) ----
// Cas purement illustratif (composite pédagogique, sans lien avec un cas réel). La fraction
// imposable est lue dans ENVELOPPES_NOV2026.avRenteFractionImposable (tranche d'âge ci-dessous),
// le taux de conversion dans DECUMULATION. Base et taux des prélèvements sociaux sur une rente
// viagère à titre onéreux : hypothèse retenue = fraction imposable × 17,2 % — À VÉRIFIER.
export const AV_8ANS_NOV2026 = {
  capitalConverti: 200000, // valeur du contrat converti en rente (€)
  primesNonRemboursees: 140000, // versements non remboursés du même contrat, pour l'exemple des rachats (€)
  ageEntreeRente: 65, // âge du crédirentier à l'entrée en jouissance (ans)
  trancheAge: "60 à 69 ans", // tranche correspondante de avRenteFractionImposable
  tmisExemple: [11, 30], // tranches marginales d'imposition illustrées (%) — doivent figurer dans FISCALITE.tmiOptions
  maj: "novembre 2026",
  source:
    "CGI, art. 158, 6 (rente viagère à titre onéreux) ; BOFiP, BOI-RPPM-RCM-20-10-20-50 ; hypothèse de base des prélèvements sociaux sur la rente", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Guide « PER ou assurance-vie selon l'âge et la TMI » (novembre 2026) ----
// Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.
// Hypothèses purement illustratives (composites pédagogiques, jamais des projections).
export const PER_AV_AGE_TMI = {
  agesProfils: [35, 45, 55, 60], // âges d'ouverture des profils illustratifs (ans)
  gainsIllustratifsPct: 50, // gains supposés à la sortie, en % du versement : hypothèse de calcul, non un rendement attendu
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Enrichissement guides « assurance-vie retraite » et « PER ou assurance-vie » ----
// Bloc daté novembre 2026 — paramètres purement illustratifs (composites pédagogiques,
// sans lien avec un cas réel, jamais des projections) — TOUT est À VÉRIFIER.
// Les TMI sont des hypothèses de profil, pas des calculs d'impôt réels.
export const ENRICH_AVPER_NOV2026 = {
  versementPerBrut: 10000, // versement brut sur le PER de l'illustration « selon la TMI et l'horizon » (€)
  // Couples (TMI à l'entrée, TMI à la sortie) comparés, en %
  couplesTmi: [
    { entree: 11, sortie: 11 },
    { entree: 30, sortie: 11 },
    { entree: 30, sortie: 30 },
    { entree: 41, sortie: 30 },
    { entree: 41, sortie: 41 },
  ],
  horizonsAnnees: [10, 20, 30], // horizons de la grille (années)
  horizonReference: 20, // horizon du tableau principal (années)
  indexRendement: 1, // indice dans EPARGNE_RETRAITE_EXEMPLES.rendementsEpargneNets (scénario médian)
  // TMI supposées des profils de salaire de PER_PLAFOND_EXEMPLES (hypothèse, célibataire sans autre revenu) — À VÉRIFIER
  tmiProfilsPlafond: { profilA: 30, profilB: 30, profilC: 41 },
  gainsRachatExemple: 10000, // gains inclus dans un rachat après 8 ans, exemple de taux effectif (€)
  // Profils illustratifs « qui choisit quoi » (âge, TMI actuelle, TMI de retraite supposée)
  profils: [
    { id: "jeune", age: 32, tmi: 11, tmiRetraite: 11 },
    { id: "cadre", age: 45, tmi: 30, tmiRetraite: 11 },
    { id: "cadreSup", age: 50, tmi: 41, tmiRetraite: 30 },
    { id: "procheRetraite", age: 60, tmi: 30, tmiRetraite: 30 },
  ],
  maj: "novembre 2026",
  source:
    "hypothèses d'illustration pédagogique (novembre 2026) ; calculs réalisés à partir de FISCALITE, PER_PLAFOND, AV_RACHAT et EPARGNE_RETRAITE_EXEMPLES", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Enrichissement pages « combien épargner » et « PEA banque ou courtier » ----
// Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.
export const ENRICH_EPPEA_EPARGNE = {
  revenuNetMensuelIllustratif: 3000, // revenu net mensuel type pour exprimer l'effort d'épargne en % du revenu (€) — purement pédagogique
  horizonFraisAnnees: 20, // horizon de l'illustration frais + inflation (années)
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};
export const ENRICH_EPPEA_PEA = {
  // Plafonds légaux des frais d'un PEA (décret d'application de la loi Pacte) — À VÉRIFIER auprès de l'établissement
  fraisOuvertureMax: 10, // frais d'ouverture, ordre de grandeur (€)
  fraisTenueCompteMaxPct: 0.4, // tenue de compte et droits de garde, % annuel de la valeur du plan
  fraisOrdreEnLignePct: 0.5, // courtage par ordre passé en ligne (% du montant)
  fraisOrdreAutreCanalPct: 1.2, // courtage par un autre canal (% du montant)
  versementsCumulesExemple: 120000, // versements cumulés d'un PEA type, doit rester < plafond de versements (€) — illustratif
  capitalExemple: 200000, // valeur du plan à la sortie dans l'exemple de fiscalité (€) — illustratif
  maj: "novembre 2026",
  source: "décret d'application de la loi Pacte (frais PEA) ; CMF art. L. 221-30 et s. ; hypothèses d'illustration", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Immobilier pour la retraite : SCPI, LMNP, démembrement (cluster « immobilier ») ----
// Vérifié le 22 novembre 2026. Tous les chiffres des guides SCPI / LMNP / démembrement
// viennent d'ici. Les points marqués À VÉRIFIER n'ont pas pu être confirmés sur le texte
// officiel lui-même (page consultée indirectement, sources divergentes) : à relire avant
// toute révision du millésime. Les taux de prélèvements sociaux des revenus fonciers et
// des plus-values immobilières restent lus dans FISCALITE.prelevementsSociaux.immobilier.
export const IMMO = {
  maj: "22 novembre 2026",

  // Marché des SCPI (ASPIM / IEIF, communiqués du 10 février 2026 et du 5 août 2026)
  scpiMarche: {
    tauxDistribution2025: 4.91, // taux de distribution moyen pondéré 2025 (%)
    tauxDistribution2024: 4.72, // déduit du communiqué 2025 (+0,19 point) (%) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    tauxDistributionStrategieMin: 4.2, // résidentiel (%), 2025
    tauxDistributionStrategieMax: 6.0, // diversifiée (%), 2025
    variationPrixPart2025: -3.45, // variation du prix de part moyen pondéré en 2025 (%)
    performanceGlobale2025: 1.46, // taux de rendement global 2025 (%)
    collecteNette2025Md: 4.6, // milliards d'euros
    capitalisation2025Md: 89, // milliards d'euros au 31/12/2025
    partsEnAttente2025Md: 2.8, // parts en attente de retrait au 31/12/2025 (milliards d'euros)
    partsEnAttente2025Pct: 3.1, // en % de la capitalisation
    capitalisationS12026Md: 86, // milliards d'euros au 30/06/2026
    partsEnAttenteS12026Md: 1.9, // au 30/06/2026 (milliards d'euros)
    partsEnAttenteS12026Pct: 2.2, // en % de la capitalisation
    variationPrixPartS12026: -2.4, // premier semestre 2026, prix de part moyen pondéré (%)
    fraisSouscriptionAmfMin: 5, // fourchette citée par l'AMF (%) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    fraisSouscriptionAmfMax: 12,
    dicIndicateurRisqueEchelle: 7, // indicateur de risque de 1 à 7 du document d'informations clés
    source:
      "ASPIM, communiqué du 4T 2025 (10 février 2026) et du 1S 2026 (5 août 2026) ; AMF, guide « Investir dans une SCPI » (2023) et « Comprendre le DIC » (2023): documents AMF possiblement antérieurs à la version en vigueur", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },

  // Fiscalité de la détention directe de parts de SCPI
  scpiFiscalite: {
    microFoncierPlafond: 15000, // recettes brutes (€) — CGI art. 32 ; les SCPI relèvent en pratique du réel (2044) si bien en direct en plus // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    microFoncierAbattement: 30, // %
    deficitFoncierPlafondRevenuGlobal: 10700, // € par an, charges hors intérêts d'emprunt
    deficitFoncierReportAnnees: 10, // report sur les revenus fonciers
    csgDeductibleFoncier: 6.8, // % de CSG déductible l'année suivante
    csgRevenusPatrimoineCasGeneral: 10.6, // % (LFSS 2026) — produits de placement hors foncier et assurance-vie
    psProduitsPlacement: 18.6, // % : PS sur produits de placement (trésorerie de la SCPI, par exemple)
    pfuTotal: 31.4, // 12,8 + 18,6 (%) pour la trésorerie de SCPI // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    pvIR: 19, // % impôt sur la plus-value immobilière des particuliers
    pvAnneesSansAbattement: 5, // aucun abattement avant la 6e année de détention
    pvSurtaxeTaux: "de 2 % à 6 %", // surtaxe progressive au-delà du seuil
    pvAbattementIRParAn: 6, // % par an de la 6e à la 21e année
    pvAbattementIR22e: 4, // % la 22e année
    pvExonerationIRAnnees: 22,
    pvAbattementPSParAn: 1.65, // % par an de la 6e à la 21e année
    pvAbattementPS22e: 1.6, // %
    pvAbattementPSParAn23a30: 9, // % par an de la 23e à la 30e année
    pvExonerationPSAnnees: 30,
    pvSurtaxeSeuil: 50000, // plus-value imposable au-delà de laquelle une surtaxe de 2 % à 6 % s'ajoute (€)
    pvExonerationPrixCession: 15000, // cession inférieure ou égale à ce montant exonérée (€)
    ifiSeuilAssujettissement: 1300000, // patrimoine immobilier net taxable au 1er janvier (€)
    ifiSeuilBareme: 800000, // le barème commence à 0,50 % au-delà de ce montant (€)
    ifiTauxPremiereTranche: 0.5, // % entre 800 000 et 1 300 000 €
    hcsfTauxEffortMax: 35, // % assurance comprise pour un crédit finançant des parts de SCPI // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    hcsfDureeMaxAnnees: 25, // (texte de la recommandation non lu) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    source:
      "BOFiP BOI-RFPI-DECLA-10 (06/03/2025) et BOI-RFPI-BASE-30-20 (16/09/2025) ; service-public.gouv.fr, fiches F2329 (prélèvements sociaux 2026) et F10864 (plus-values immobilières, vérifiée le 15 avril 2026) ; impots.gouv.fr, brochure IR 2026 (nouveautés ; IFI pp. 337-340) ; LFSS 2026 (loi n° 2025-1403 du 30 décembre 2025) — article exact non lu; HCSF : économie.gouv.fr/hcsf (sources secondaires pour le détail)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },

  // LMNP, location meublée, résidences gérées
  lmnp: {
    seuilRecettesLmp: 23000, // recettes annuelles (€) : LMP si > ce seuil ET > autres revenus d'activité du foyer
    microBicLongueDuree: 77700, // € de recettes, revenus 2025 (longue durée, tourisme classé)
    microBicLongueDureeAbattement: 50, // %
    microBicTourismeNonClasse: 15000, // €
    microBicTourismeNonClasseAbattement: 30, // %
    abattementMinimumMicroBic: 305, // €
    deficitReportAnnees: 10, // déficit LMNP imputable seulement sur les revenus meublés non professionnels
    psMeuble: 18.6, // % prélèvements sociaux sur revenus de location meublée (CSG 10,6 %) article de loi // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    dateReintegrationAmortissements: "15 ou 16 février 2025", // cessions à compter du lendemain de la promulgation — À VÉRIFIER le jour précis
    texteReintegration: "article 84 de la loi n° 2025-127 du 14 février 2025 de finances pour 2025 (CGI, art. 150 VB, III)",
    censiBouvardFin: "31 décembre 2022", // dernière année d'acquisition ouvrant droit à la réduction
    notaireNeufMin: 2, // % du prix, ordre de grandeur notaires.fr
    notaireNeufMax: 3,
    tvaServicesHoteliersMin: 3, // services para-hôteliers requis pour la TVA à 10 % en meublé
    plfAmortissementArticle: "article 7 du projet de loi de finances pour 2027 (projet n° 3210) : volet sur le plafonnement de l'amortissement supprimé par les députés fin octobre 2026 (legifiscal.fr, 31/10/2026), texte toujours en discussion et non adopté fin novembre 2026 sur assemblee-nationale.fr et senat.fr avant publication", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    source:
      "impots.gouv.fr, FAQ « régime des locations meublées » (mars 2026) et page « régimes d'imposition » ; BOFiP BOI-BIC-CHAMP-40-20 (19/08/2026) ; loi n° 2024-1039 du 19 novembre 2024 ; loi n° 2025-127 du 14 février 2025, art. 84 ; réponse ministérielle à la question écrite n° 10097 (JO du 24/03/2026) ; BOFiP BOI-IR-RICI-220 ; impots.gouv.fr « Je donne un bien en location, dois-je payer des prélèvements sociaux ? » ; seuil micro-BIC des revenus 2026 (83 600 €) : V3_REG_LOCATIFS.microBicLongueDureeRevenus2026, service-public F32744 (15/04/2026)",
  },

  // Démembrement, donation, transmission
  demembrement: {
    // Barème de l'article 669 I du CGI : valeur de l'usufruit selon l'âge de l'usufruitier (% de la pleine propriété)
    bareme669: [
      { age: "moins de 21 ans", usufruit: 90, nuePropriete: 10 },
      { age: "21 à 30 ans", usufruit: 80, nuePropriete: 20 },
      { age: "31 à 40 ans", usufruit: 70, nuePropriete: 30 },
      { age: "41 à 50 ans", usufruit: 60, nuePropriete: 40 },
      { age: "51 à 60 ans", usufruit: 50, nuePropriete: 50 },
      { age: "61 à 70 ans", usufruit: 40, nuePropriete: 60 },
      { age: "71 à 80 ans", usufruit: 30, nuePropriete: 70 },
      { age: "81 à 90 ans", usufruit: 20, nuePropriete: 80 },
      { age: "91 ans et plus", usufruit: 10, nuePropriete: 90 },
    ],
    usufruitTemporairePar10Ans: 23, // % de la pleine propriété par période de 10 ans, sans fraction (art. 669 II)
    usufruitPersonneMoraleMaxAnnees: 30, // art. 619 du code civil
    abattementEnfant: 100000, // € par parent et par enfant, renouvelable tous les 15 ans (art. 779)
    abattementPetitEnfant: 31865, // €
    abattementArrierePetitEnfant: 5310, // €
    don790G: 31865, // € don familial de sommes d'argent, donateur de moins de 80 ans, donataire majeur
    renouvellementAnnees: 15,
    baremeLigneDirecte: [
      { jusqua: 8072, taux: 5 },
      { jusqua: 12109, taux: 10 },
      { jusqua: 15932, taux: 15 },
      { jusqua: 552324, taux: 20 },
      { jusqua: 902838, taux: 30 },
      { jusqua: 1805677, taux: 40 },
      { jusqua: Infinity, taux: 45 },
    ],
    delaiPresomptionFictiviteMois: 3, // art. 751 CGI dans le texte // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    articleExtinctionUsufruit: "article 1133 du CGI",
    // Retraités : revenus du patrimoine et pensions
    csgPensionSeuilsRfr2026: { zero: 13048, reduit: 17057, median: 26472 }, // RFR 2024, 1 part (€) — fiche F2971
    csgPensionTauxMedian: 6.6, // %
    csgPensionTauxNormal: 8.3, // %
    plusValueRetraiteRfr1Part: 12793, // € (F10864, valeur non lue directement) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    plusValueRetraiteRfrDemiPart: 3428, // € // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
    lemoineMontantMax: 200000, // € par assuré, tous crédits cumulés
    lemoineAgeFinRemboursement: 60, // ans — pas de questionnaire de santé si le crédit s'achève avant cet âge
    // Dispositif Jeanbrun (location nue, amortissement) — LF 2026, art. 47
    jeanbrunPlafondAmortissement: 8000, // € par an et par foyer
    jeanbrunDureeEngagementAnnees: 9,
    jeanbrunDateLimite: "31 décembre 2028",
    jeanbrunTauxNeufIntermediaire: 3.5, // %
    source:
      "CGI art. 669 (Légifrance), 779, 784, 790 G, 968, 1133 ; BOFiP BOI-ENR-DMTG-10-40-10, BOI-PAT-IFI-20-20-30-10, BOI-RFPI-BASE-20-80 ; service-public.gouv.fr, fiches F14203, F14205, F36656, F2971, F2329, F10864, F2762 ; code des assurances art. L113-2-1 ; loi de finances pour 2026 (loi n° 2026-103 du 19 février 2026), art. 47 — seuil de travaux de la voie « ancien » non retenu (sources divergentes) ; plafond RFR de l'exonération de plus-value des retraités", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
};

// Hypothèses purement illustratives des guides du cluster immobilier (composites pédagogiques,
// sans lien avec un cas réel). Choisies à l'intérieur des fourchettes ci-dessus.
export const IMMO_EXEMPLES = {
  scpiCredit: {
    montant: 100000, // prix de souscription, frais inclus (€)
    tauxDistribution: 4.5, // taux de distribution brut supposé constant (%)
    tauxCredit: 3.5, // taux nominal du crédit, hors assurance (%) — hypothèse
    dureeAnnees: 15,
    tmi: 30, // tranche marginale d'imposition (%)
    fraisSouscriptionPct: 10, // part du prix de souscription absorbée par les frais (%)
    baissePrixPart: 15, // baisse du prix de part dans le scénario défavorable (%)
  },
  scpiAvDirect: {
    montant: 50000,
    tauxDistribution: 4.5, // %
    fraisGestionContratAnnuel: 0.6, // % — haut de la fourchette des contrats en ligne, FRAIS_TYPES.contratInternet
    tmi: 30,
  },
  scpiFiscalite: {
    revenuFoncierFrance: 4000, // loyers nets imposables en France (€)
    revenuFoncierEtranger: 1000, // revenus de source étrangère (€) — illustration du report en 2047
    plusValue: { prixAcquisition: 100000, prixCession: 120000, anneesDetention: 12 }, // simplifié, hors frais d'acquisition
    tmi: 30,
  },
  lmnpGere: {
    prixAcquisitionHT: 150000, // € hors taxes, résidence gérée neuve
    rendementBrutSuppose: 4.5, // % = RENDEMENTS.lmnp.moyen
    baisseLoyer: 20, // % imposé lors d'une renégociation, scénario défavorable
  },
  lmnpReforme: {
    prixAcquisition: 200000, // € (frais et travaux ignorés pour la lisibilité)
    partAmortissable: 80, // % du prix (hors terrain), hypothèse
    dureeAmortissementAnnees: 30, // hypothèse simplifiée d'un amortissement linéaire unique
    dureeDetentionAnnees: 15,
    prixCession: 240000,
  },
  demembrement: {
    valeurBien: 300000, // € pleine propriété
    ageDonateur: 66,
    nombreEnfants: 2,
    prixUsufruitTemporaire: 100000, // valeur en pleine propriété pour l'illustration de l'usufruit temporaire (€)
    dureeUsufruitTemporaire: 15, // ans
  },
  retraiteImmobilier: {
    pensionAnnuelleBrute: 24000, // €
    loyersFonciersAnnuels: 6000, // € loyers nets imposables
    rfrHorsLoyers: 22000, // € revenu fiscal de référence avant loyers, 1 part
  },
  source: "hypothèses d'illustration pédagogique (22 novembre 2026)",
};

// ---- Décumulation ----
export const DECUMULATION = {
  // Taux de conversion indicatif d'un capital en rente viagère à 65 ans,
  // sans option de réversion (rente annuelle = capital × taux / 100).
  tauxConversionRente65: {
    min: 4.0,
    defaut: 4.5,
    max: 5.5,
    source: "ordre de grandeur des barèmes de conversion des assureurs à 65 ans (tables de mortalité réglementaires) — varie selon contrat, âge et options", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
  rendementCapitalPendantRetraits: 3.0, // hypothèse par défaut, capital resté investi prudemment (%)
  esperanceVie65: {
    femmes: 23,
    hommes: 19,
    source: "espérance de vie à 65 ans, INSEE, données 2023-2024", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  },
};

// ---- Cluster décumulation : rente viagère, retraits, capital à constituer ----
// Vérifié le 22 novembre 2026 — TOUS ces blocs sont À VÉRIFIER avant publication.
// Fiscalité de la rente viagère à titre onéreux (RVTO) : seule une fraction de la rente
// est imposable à l'impôt sur le revenu, fixée une fois pour toutes selon l'âge du
// crédirentier au premier versement (CGI art. 158, 6 ; BOI-RSA-PENS-30-20).
export const RENTE_VIAGERE = {
  fractionImposableRvto: [
    { ageMin: 0, ageMax: 49, partImposable: 70, libelle: "moins de 50 ans" },
    { ageMin: 50, ageMax: 59, partImposable: 50, libelle: "de 50 à 59 ans" },
    { ageMin: 60, ageMax: 69, partImposable: 40, libelle: "de 60 à 69 ans" },
    { ageMin: 70, ageMax: 200, partImposable: 30, libelle: "70 ans et plus" },
  ],
  // Prélèvements sociaux sur la fraction imposable de la RVTO. Sources consultées en
  // novembre 2026 : 18,6 % depuis la LFSS 2026 — À VÉRIFIER (le taux de 17,2 % a pu
  // être maintenu pour certains revenus, texte à confirmer).
  prelevementsSociauxRvto: 18.6,
  rvtoDansRfr: true, // la rente entre dans le revenu fiscal de référence
  ageConversionIllustratif: 65,
  tauxInflationIllustratif: 2.0, // cible BCE, pour illustrer l'érosion d'une rente non indexée (%)
  horizonsErosion: [10, 20, 30], // années
  tauxMarginalIllustratif: 30, // TMI de l'exemple d'imposition de la rente (%)
  capitalIllustratif: 100000, // capital converti dans l'exemple (€)
  maj: "novembre 2026",
  source:
    "CGI art. 158, 6 ; BOFiP BOI-RSA-PENS-30-20 ; service-public.gouv.fr / justice.fr, « Impôt sur le revenu - Déclarer les rentes viagères » (mise à jour d'avril 2026) ; taux des prélèvements sociaux à confirmer (LFSS 2026, art. 12)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Retraits réguliers d'un capital : repères d'illustration (jamais des promesses).
export const RETRAIT_CAPITAL = {
  // « Règle des 4 % » : retrait initial de 4 % du capital la première année, puis
  // montant revalorisé de l'inflation. Issue d'études historiques américaines
  // (Bengen, 1994 ; étude dite « Trinity », 1998) sur des horizons de l'ordre de 30 ans.
  // Repère de discussion, non transposable tel quel à la France ni à l'avenir.
  tauxRegle4Pct: 4,
  horizonRegleAnnees: 30,
  tauxRetraitGrille: [3, 3.5, 4, 5], // taux de retrait initial testés (%)
  capitalIllustratif: 300000, // capital de départ de l'exemple (€)
  rendementIllustratif: 3.0, // lu dans DECUMULATION.rendementCapitalPendantRetraits (%)
  // Séquence de rendements annuels purement illustrative (10 ans), non historique :
  // mêmes rendements, ordre inversé. Moyenne arithmétique identique.
  sequenceDefavorable: [-20, -10, 5, 8, 10, 12, 8, 6, 10, 12],
  sequenceFavorable: [12, 10, 6, 8, 12, 10, 8, 5, -10, -20],
  retraitAnnuelSequence: 15000, // retrait annuel fixe de l'exemple de séquence (€)
  horizonsAnnees: [20, 25, 30], // durées de retraite testées
  maj: "novembre 2026",
  source:
    "W. Bengen, « Determining Withdrawal Rates Using Historical Data », Journal of Financial Planning, 1994 ; Cooley, Hubbard et Walz, étude « Trinity », 1998 ; hypothèses d'illustration pédagogique", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Capital à constituer pour compléter une pension (guide « retraite à 65 ans »).
export const CAPITAL_COMPLEMENT = {
  revenuCibleMensuelNet: 2500, // revenu mensuel visé (€), purement illustratif
  pensionMensuelleNette: 1800, // pension nette estimée (€), lue dans ILLUSTRATIF.pensionMensuelleIllustrative
  ageDepart: 65,
  dureeRetraiteAnnees: 25, // horizon de planification de l'exemple (années)
  revenusCiblesGrille: [2000, 2500, 3000, 3500], // revenus visés testés (€/mois)
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Rachats programmés d'assurance-vie.
export const RACHATS_PROGRAMMES = {
  montantMensuelIllustratif: 1000, // rachat programmé mensuel de l'exemple (€)
  valeurContratIllustrative: 250000, // valeur du contrat (€)
  primesNonRembourseesIllustratives: 180000, // primes non remboursées (€)
  frequencesCourantes: ["mensuelle", "trimestrielle", "semestrielle", "annuelle"],
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique ; modalités variables selon les contrats (conditions générales)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Mécanique du régime général : surcote, décote, rachat de trimestres ----
// Paramètres légaux du Code de la sécurité sociale — plus stables dans le temps
// que les rendements de marché ci-dessus, mais à revérifier tout de même selon
// la génération et le régime d'affiliation avant publication.
export const REGIME_GENERAL = {
  surcoteParTrimestre: 1.25, // majoration du taux plein par trimestre cotisé au-delà de la durée requise et de l'âge légal (%)
  decoteParTrimestre: 1.25, // minoration par trimestre manquant par rapport à la durée requise, régime général (%)
  decotePlafondTrimestres: 20, // nombre maximal de trimestres de décote pris en compte
  ageTauxPleinAutomatique: 67, // âge d'annulation automatique de la décote, régime général
  rachatTrimestresPlafond: 12, // nombre maximal de trimestres rachetables (versement pour la retraite, ex « rachat Fillon »)
  source: "Code de la sécurité sociale, régime général — service-public.fr / info-retraite.fr", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Valeurs par défaut des simulateurs (modifiables à l'écran) ----
export const SIMU_DEFAUTS = {
  versementMensuel: 300,
  dureeAnnees: 15,
  rendementAnnuel: 4.0, // hypothèse médiane d'un portefeuille diversifié, avant frais
  fraisAnnuels: 0.8,
  tmiActuelle: 30,
  tmiRetraite: 11,
  capitalDecumulation: 200000,
  ageDepart: 65,
};

// ---- Rémunération du conseil en gestion de patrimoine ----
export const CONSEIL = {
  retrocessionAnnuelleTypique: { min: 0.5, max: 1.0 },
  honorairesBilanPatrimonial: { min: 500, max: 3000 },
  source: "ordres de grandeur usuels constatés sur le marché du conseil en gestion de patrimoine en France", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Format € sans décimales, style français.
export const euros = (n) =>
  new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(Math.round(n));

// Format pourcentage à la française (2.6 → « 2,6 % »).
export const pct = (n) => n.toLocaleString("fr-FR") + " %";

// ---- Estimation de pension et âge de départ (vague 2 SEO, pages « estimer sa pension » et « âge de départ / trimestres ») ----
// Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.
export const ESTIMATION_PENSION_NOV2026 = {
  nombreMeilleuresAnnees: 25, // années de salaire retenues pour le salaire annuel moyen (régime général) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  dureeReferenceTrimestres: 172, // durée d'assurance requise, générations nées à partir de 1966 (cohérent avec AGIRC_ARRCO_EXEMPLES.dureeCarriereAnnees) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  trimestresMaxParAn: 4, // un an d'activité valide au plus 4 trimestres // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  heuresSmicParTrimestre: 150, // rémunération équivalente à 150 heures de Smic pour valider un trimestre // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  majorationEnfantTrimestres: { maternite: 4, education: 4 }, // majorations de durée d'assurance par enfant (selon la situation et le partage) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  // Exemples purement illustratifs (composites pédagogiques) : salaire brut annuel constant, en euros de 2026
  exempleSalaireNonCadre: 30000,
  exempleSalaireCadre: 80000,
  exempleTrimestresCarriereIncomplete: 150, // carrière incomplète de l'exemple de proratisation
  maj: "novembre 2026",
  source:
    "Code de la sécurité sociale (calcul de la pension de base, durée d'assurance) ; service-public.gouv.fr, fiche F14043 (âge légal) ; info-retraite.fr ; lassuranceretraite.fr; exemples = hypothèses d'illustration pédagogique (novembre 2026)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Guide « épargne retraite en couple et transmission » ----
// Bloc daté novembre 2026 — paramètres purement illustratifs (composites pédagogiques,
// sans lien avec un cas réel, jamais des projections) — TOUT est À VÉRIFIER.
// Les abattements, taux et plafonds légaux sont lus dans FISCALITE, TRANSMISSION et PER_PLAFOND.
export const COUPLE_TRANSMISSION = {
  versementPerExemple: 5000, // versement annuel sur un PER dans l'exemple de répartition entre conjoints (€)
  tmiConjointHaut: 41, // TMI du conjoint le mieux rémunéré dans l'exemple (%) — hypothèse de profil
  tmiConjointBas: 11, // TMI du conjoint le moins bien rémunéré dans l'exemple (%) — hypothèse de profil
  gainsAnnuelsAvExemple: 12000, // gains annuels réalisés par rachats sur des contrats de plus de 8 ans (€)
  nombreEnfantsExemple: 2, // nombre d'enfants bénéficiaires dans l'exemple de clause et de donation
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026) ; CGI, art. 125-0 A, 779, 990 I et 796-0 bis pour les règles citées", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Guide « retraite de cadre ou de fonctionnaire : comparaison » ----
// Bloc daté novembre 2026 — TOUT est À VÉRIFIER. Les paramètres Agirc-Arrco et le taux plein
// du régime de base sont lus dans AGIRC_ARRCO ; le seuil de 4 % dans RETRAIT_CAPITAL.
// Fonctionnaire : pension civile = taux de liquidation × traitement indiciaire brut détenu
// depuis au moins 6 mois (code des pensions civiles et militaires de retraite), au taux
// maximal lorsque la durée de services et bonifications est atteinte. Primes hors assiette
// (hors RAFP, dont les paramètres ne sont volontairement pas chiffrés).
export const CADRE_FONCTIONNAIRE = {
  tauxLiquidationMaxFonctionnaire: 75, // taux de liquidation maximal de la pension civile (%)
  moisReferenceFonctionnaire: 6, // durée de détention du dernier traitement indiciaire retenu (mois)
  remunerationTotaleAnnuelleExemple: 60000, // rémunération brute annuelle totale de l'exemple, cadre comme fonctionnaire (€)
  partPrimesExemple: 25, // primes en % du traitement indiciaire dans l'exemple fonctionnaire
  partPrimesGrille: [0, 10, 20, 30], // parts de primes testées (% du traitement indiciaire)
  tauxRemplacementCible: 70, // taux de remplacement visé dans l'exemple d'écart (% de la rémunération totale) — repère d'illustration
  maj: "novembre 2026",
  source: "code des pensions civiles et militaires de retraite ; service-public.gouv.fr ; hypothèses d'illustration pédagogique (novembre 2026)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Guide « assurance-vie : fonds euros ou unités de compte à 55 ans » (vague 2) ----
// Bloc daté novembre 2026 — À VÉRIFIER. Hypothèses purement illustratives (composites
// pédagogiques, jamais des projections ni des recommandations d'allocation).
// L'âge de départ et la durée de décaissement sont lus dans EPARGNE_RETRAITE_EXEMPLES ;
// les rendements dans RENDEMENTS ; l'inflation dans RENDEMENTS.inflationLongTerme.
export const AV55_FONDS_EUROS_UC = {
  ageActuel: 55, // âge du profil composite de l'article (ans)
  capitalIllustratif: 100000, // capital de l'illustration « fonds euros face à l'inflation » (€)
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Guide « compléter sa retraite sans PER » (vague 2) ----
// Bloc daté novembre 2026 — À VÉRIFIER. Illustrations pédagogiques (composites),
// jamais des projections. Les taux sont lus dans FISCALITE, la surcote dans REGIME_GENERAL,
// la pension de l'exemple dans ILLUSTRATIF.pensionMensuelleIllustrative.
export const COMPLETER_SANS_PER_NOV2026 = {
  gainRetireIllustratif: 20000, // part de gains comprise dans un retrait, pour comparer la fiscalité AV (> 8 ans) / PEA (> 5 ans) / CTO (€)
  trimestresSurcoteExemple: 4, // trimestres cotisés au-delà de l'âge légal et de la durée requise, exemple de report de départ
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026) ; taux lus dans FISCALITE", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Exemple illustratif « âge de départ et trimestres » (vague 2 SEO) — novembre 2026, À VÉRIFIER ----
// Composite pédagogique sans lien avec un cas réel : décompte de trimestres d'une carrière type.
export const AGE_DEPART_TRIMESTRES_EXEMPLE_NOV2026 = {
  anneesCotisees: 38, // années d'activité à 4 trimestres cotisés
  trimestresAssimiles: 6, // périodes assimilées (chômage indemnisé, maladie…) de l'exemple
  nombreEnfants: 1, // pour l'application des majorations de durée d'assurance de ESTIMATION_PENSION_NOV2026
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026) ; règles : service-public.gouv.fr, lassuranceretraite.fr, info-retraite.fr", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Guide « Préparer sa retraite à 50 ans » (novembre 2026) ----
// Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.
// Scénarios purement illustratifs (composites pédagogiques, jamais des projections).
// Les décotes et efforts d'épargne se calculent depuis REGIME_GENERAL, PER_PLAFOND,
// PER_PLAFOND_EXEMPLES et EPARGNE_RETRAITE_EXEMPLES : rien n'est écrit en dur dans la page.
export const PREPARER_RETRAITE_50_ANS = {
  ageDepartScenarios: [64, 65, 67], // âges de départ comparés pour l'effort d'épargne (64 = âge légal génération 1969+, 67 = âge du taux plein automatique)
  trimestresManquantsGrille: [4, 8, 12, 20], // trimestres manquants à l'âge légal, pour la grille de décote potentielle
  trimestresManquantsRachat: 8, // trimestres manquants de l'exemple de rattrapage
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026) ; CSS (décote, durée d'assurance) via REGIME_GENERAL", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 3 : guides d'action assurance-vie (ouvrir, transférer, clause, garantie) ----
// Bloc daté novembre 2026 — TOUT est À VÉRIFIER (par Fabienne) avant publication.
export const V3_AVA_OUVRIR = {
  delaiRenonciationJours: 30, // délai de renonciation à un contrat d'assurance-vie (jours calendaires) — Code des assurances, art. L132-5-1 // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  versementInitialOrdreGrandeur: { min: 100, max: 1000 }, // versement initial minimum usuel des contrats grand public (€) — ordre de grandeur // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  versementExemple: 20000, // versement initial de l'exemple de comparaison de frais (€) — illustratif
  dureeExempleAnnees: 15, // durée de l'exemple de comparaison de frais (années) — illustratif
  maj: "novembre 2026",
  source: "Code des assurances, art. L132-5-1 (renonciation) ; service-public.gouv.fr, fiche F15274 ; frais lus dans FRAIS_TYPES", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V3_AVA_TRANSFERT = {
  valeurContrat: 60000, // valeur de rachat du contrat de l'exemple (€) — illustratif
  primesNonRemboursees: 40000, // versements non remboursés du contrat de l'exemple (€) — illustratif
  ancienneteAvantAnnees: 6, // ancienneté du contrat dans le cas « avant 8 ans » (années) — illustratif
  ancienneteApresAnnees: 10, // ancienneté du contrat dans le cas « après 8 ans » (années) — illustratif
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique ; CGI, art. 125-0 A (rachat, transfert Fourgous et transfert « Pacte ») ; taux lus dans FISCALITE", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V3_AVA_CLAUSE = {
  prelevement990ITaux1: 20, // prélèvement sur la part taxable des capitaux décès (primes avant 70 ans) jusqu'au seuil (%) — CGI art. 990 I // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  prelevement990ISeuil: 700000, // seuil de la part taxable par bénéficiaire au-delà duquel s'applique le second taux (€) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  prelevement990ITaux2: 31.25, // taux au-delà du seuil (%) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  capitalExempleAvant70: 400000, // capital décès de l'exemple, primes versées avant 70 ans (€) — illustratif
  nombreBeneficiairesExemple: 2, // bénéficiaires à parts égales dans l'exemple — illustratif
  primesApres70Exemple: 80000, // primes versées après 70 ans dans l'exemple 757 B (€) — illustratif
  maj: "novembre 2026",
  source: "CGI, art. 990 I (prélèvement, abattement de 152 500 € lu dans TRANSMISSION) et 757 B (primes après 70 ans, abattement de 30 500 € lu dans TRANSMISSION) ; art. 796-0 bis (exonération conjoint/partenaire de Pacs)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V3_AVA_GARANTIE = {
  montantAPlacer: 100000, // somme de l'exemple « 100 000 € à placer » (€) — illustratif
  nombreAssureursExemple: 3, // nombre d'assureurs dans l'exemple de répartition — illustratif
  maj: "novembre 2026",
  source: "FGAP (fgap.fr) ; Code des assurances, art. L423-1 et R423-1 ; plafond lu dans GARANTIES (70 000 € par assuré et par assureur, tous contrats confondus ; 90 000 € pour certaines rentes de prévoyance selon des sources secondaires, non chiffré dans la page) ; la garantie des dépôts bancaires de 100 000 € relève d'un autre mécanisme (Code monétaire et financier)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 3 « intention d'action » : guides PER (ouvrir, transférer, déclarer, liquider) ----
// Blocs datés novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.
// Exemples purement illustratifs (composites pédagogiques, sans lien avec un cas réel).
export const V3_PER_OUVERTURE = {
  versementInitial: 5000, // versement initial de l'exemple (€)
  fraisEntreeHautePct: 3, // frais sur versement de l'exemple « grille haute », dans la fourchette FRAIS_TYPES.contratBancaireTraditionnel.entree (%)
  renonciationJoursMin: 14, // PER compte-titres souscrit par démarchage (CMF L. 341-16) (jours calendaires) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  renonciationJoursMax: 30, // PER assurantiel (Code des assurances, L. 132-5-1) (jours calendaires) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  maj: "novembre 2026",
  source: "CMF art. L. 224-1 et s. ; service-public.gouv.fr, fiche F34982 ; délais de renonciation à confirmer contrat par contrat", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V3_PER_TRANSFERT = {
  encoursExemple: 40000, // encours du PER transféré dans l'exemple (€)
  fraisMaxPctAvantAnnees: 1, // plafond légal des frais de transfert PER → PER, en % des droits acquis (CMF L. 224-6) ; 1 % aussi pour PERP/Madelin depuis le 24/10/2024 // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  anneesFraisNuls: 5, // frais nuls 5 ans après le premier versement dans le plan, ou à l'âge légal de départ (CMF L. 224-6) ; 10 ans pour PERP/Madelin // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  delaiLegalMois: 2, // délai maximal PER individuel → PER une fois la demande complète reçue (F34982) ; 3 mois PER d'entreprise, 4 mois anciens contrats
  maj: "novembre 2026",
  source: "CMF art. L. 224-6 (frais) et L. 224-40 (anciens produits, transfert tous les 3 ans en entreprise) ; délais : service-public.gouv.fr, fiche F34982 (consultée en novembre 2026) — article réglementaire des délais non identifié; F34982 cite encore 5 % pour PERP/Madelin avant 10 ans", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V3_PER_DECLARATION = {
  versementExemple: 6000, // versement de l'année dans l'exemple (€)
  revenuActiviteExemple: 48000, // revenu d'activité net de frais de l'année précédente (€) — illustratif
  plafondReportExemple: 1500, // plafond non utilisé des années antérieures encore reportable (€) — illustratif
  maj: "novembre 2026",
  source: "CGI art. 163 quatervicies ; service-public.gouv.fr, fiche F14709 ; notice de la déclaration 2042 sur impots.gouv.fr — numérotation des cases chaque année", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V3_PER_LIQUIDATION = {
  versementsExemple: 40000, // versements du PER dans l'exemple de sortie en capital (€)
  gainsExemple: 10000, // gains du PER dans l'exemple (€)
  anneesFractionnement: 4, // nombre d'années du scénario de capital fractionné
  maj: "novembre 2026",
  source: "CGI art. 163 quatervicies et 158, 5-b bis ; BOFiP BOI-RSA-PERS ; service-public.gouv.fr, fiche F34982", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 3 « intention d'action » : guides assurance-vie à 60 ans, après 70 ans, déclaration, 100 000 € ----
// Blocs datés novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. Hypothèses
// purement illustratives (composites pédagogiques, jamais des projections ni des rendements attendus).
// Les taux, abattements, plafonds et barèmes sont lus dans FISCALITE, TRANSMISSION, AV_RACHAT,
// PER_PLAFOND, FRAIS_TYPES, GARANTIES et IMMO.demembrement.baremeLigneDirecte.

// Guide « assurance-vie à 60 ans ou à la retraite : ouvrir, garder, racheter, alimenter »
export const V3_AVB_60 = {
  ageOuverture: 60, // âge d'ouverture du contrat de l'exemple (ans)
  versementInitial: 100000, // versement initial (€)
  gainsPctDuVersement: 30, // gains supposés au moment du rachat, en % du versement : hypothèse de calcul, non un rendement attendu
  rachatExemple: 15000, // montant du rachat de l'exemple (€)
  ageRachatAvant8Ans: 63, // âge de l'assuré lors d'un rachat avant les 8 ans du contrat (ans)
  ageLimitePrimesAvantage: 70, // âge au-delà duquel les primes quittent l'abattement par bénéficiaire de l'art. 990 I
  horizonsAnnees: [5, 10], // seuils d'horizon de la grille « sécurité / équilibre / croissance » (années)
  maj: "novembre 2026",
  source:
    "hypothèses d'illustration pédagogique (novembre 2026) ; règles : service-public.gouv.fr, fiche F22414 ; BOFiP BOI-RPPM-RCM-20-10-20-50 ; CGI art. 990 I", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Guide « assurance-vie après 70 ans : fiscalité et succession » (CGI art. 757 B et 990 I)
export const V3_AVB_70 = {
  agePivot: 70, // âge du souscripteur au versement qui sépare l'art. 990 I (avant) de l'art. 757 B (après)
  primesApres70: 80000, // primes versées après 70 ans dans l'exemple (€)
  valeurAuDeces: 100000, // valeur du contrat au décès dans l'exemple : l'écart avec les primes = intérêts et gains (€)
  nombreEnfants: 2, // bénéficiaires à parts égales dans l'exemple
  hypotheseAbattementEnfantEpuise: true, // l'abattement de 100 000 € de chaque enfant est supposé déjà consommé par le reste de la succession
  maj: "novembre 2026",
  source:
    "CGI art. 757 B (primes versées après 70 ans) et 990 I (primes avant 70 ans) ; CGI art. 779 et barème de l'art. 777 (ligne directe) lu dans IMMO.demembrement ; hypothèses d'illustration pédagogique", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Guide « déclarer un rachat d'assurance-vie ou une sortie de PER »
export const V3_AVB_DECL = {
  avGainsRachat: 6000, // part de gains d'un rachat sur contrat de plus de 8 ans, personne seule (€)
  perVersementsDeduits: 40000, // part du capital PER correspondant à des versements déduits (€)
  perGains: 10000, // part du capital PER correspondant aux gains (€)
  tmiExemple: 30, // TMI supposée du foyer à la sortie du PER (%) : simplification, le barème est progressif
  maj: "novembre 2026",
  source:
    "service-public.gouv.fr, fiches F22414 et F34982 ; impots.gouv.fr, « Les revenus mobiliers » ; numéros de cases volontairement non chiffrés (à lire sur la notice annuelle) ; hypothèses d'illustration pédagogique", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Guide « investir 100 000 € pour la retraite » : trois profils composites, sans rendement
export const V3_AVB_100K = {
  capital: 100000, // capital à placer (€)
  depenseMensuelleReference: 2500, // dépenses courantes mensuelles du foyer, pour dimensionner le fonds de sécurité (€)
  moisFondsSecurite: 6, // mois de dépenses conservés en liquidités
  ageDepart: 64, // âge de départ retenu (cf. ENVELOPPES_NOV2026.ageDepartReference)
  profils: [
    // revenuNetImposable = salaire net imposable 2025, avant l'abattement de 10 % pour frais (appliqué dans la page)
    { id: "construction", age: 45, tmi: 30, revenuNetImposable: 60000, per: 25000, av: 20000, pea: 30000, immo: 10000 },
    { id: "approche", age: 55, tmi: 30, revenuNetImposable: 72000, per: 20000, av: 35000, pea: 20000, immo: 10000 },
    { id: "decaissement", age: 62, tmi: 11, revenuNetImposable: 32000, per: 0, av: 50000, pea: 20000, immo: 10000 },
  ], // répartitions en € du solde après fonds de sécurité (le fonds de sécurité est calculé) — illustratives, non des recommandations
  maj: "novembre 2026",
  source:
    "hypothèses d'illustration pédagogique (novembre 2026) ; plafond de versement PER lu dans PER_PLAFOND ; fiscalité lue dans FISCALITE; aucune projection de rendement", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 3 — guide « transférer son PEA » (novembre 2026) ----
// Cas purement illustratif (composite pédagogique, grilles fictives lues dans PEA_LIGNE_NOV2026).
// Plafonds de frais de transfert : ENVELOPPES_NOV2026.peaFraisTransfertMax (15 € par ligne de titres
// cotés, 150 € au total) — confirmés le 23 novembre 2026 sur la fiche AMF « Plafonnement des frais pour
// le PEA » (décret n° 2020-95 du 5 février 2020) ; les mêmes plafonds valent pour les frais de clôture.
export const V3_PEA_TRANSFERT = {
  valeurPlan: 60000, // valeur du PEA transféré (€)
  nombreLignes: 8, // nombre de lignes de titres transférées
  versementMensuel: 300, // versement mensuel poursuivi après le transfert (€), lu dans PEA_LIGNE_NOV2026.versementMensuel
  fraisTransfertParLigneNonCote: 50, // plafond des frais de transfert/clôture par ligne de titres non cotés (€) — AMF, décret 2020-95
  droitsGardeMajorationParLigneCote: 5, // majoration annuelle possible des droits de garde par ligne de titres cotés, en plus de 0,4 % (€) — AMF
  delaiIndicatifSemaines: "2 à 6", // ordre de grandeur courant, aucun délai légal identifié, variable selon les établissements — À VÉRIFIER
  maj: "novembre 2026",
  source:
    "décret n° 2020-95 du 5 février 2020 (plafonnement des frais du PEA) ; AMF, « Plafonnement des frais pour le PEA : que faut-il retenir ? » (10 juillet 2020, consultée le 23 novembre 2026) ; CMF art. L. 221-30 et s. ; service-public.gouv.fr, fiche F2385 (vérifiée le 22 mai 2026) ; hypothèses d'illustration — délai indicatif", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 3 — guide « sortir du PEA à la retraite » (novembre 2026) ----
// Cas purement illustratifs (composites pédagogiques). Prélèvements sociaux : FISCALITE.prelevementsSociaux.pea
// (18,6 %, taux applicable selon la date d'acquisition des gains — À VÉRIFIER). Taux IR avant 5 ans : FISCALITE.pfuIR.
export const V3_PEA_RETRAITE = {
  planApres5Ans: { valeur: 180000, versements: 120000, retraitAnnuel: 12000 }, // € (versements < plafond de 150 000 €)
  planAvant5Ans: { valeur: 40000, versements: 30000 }, // € — clôture totale avant 5 ans
  maj: "novembre 2026",
  source:
    "service-public.gouv.fr, fiches F2385 (PEA, vérifiée le 22 mai 2026) et F22449 (imposition du PEA, vérifiée le 15 avril 2026) ; CGI art. 150-0 A, 157 ; BOI-RPPM-RCM-40-50 ; hypothèses d'illustration (taux de prélèvements sociaux selon la date d'acquisition des gains, régime social de la rente viagère)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 3 — guide « SCPI ou LMNP pour compléter sa retraite » (novembre 2026) ----
// Cas composite purement illustratif, SANS promesse de rendement. Fiscalité : FISCALITE, IMMO.lmnp, IMMO_EXEMPLES.
export const V3_IMM_COMPARATIF = {
  capitalEngage: 150000, // € engagés dans chaque solution, frais d'acquisition compris (simplification)
  scpi: { tauxDistribution: 4.5, fraisSouscriptionPct: 10, baissePrixPartPct: 15 }, // %, scénario défavorable = baisse du prix de part
  lmnp: { rendementBrut: 4.5, chargesNonRecuperablesPct: 15, baisseLoyerPct: 20 }, // % des loyers ; micro-BIC supposé applicable
  tmi: 30, // tranche marginale d'imposition supposée (%)
  maj: "novembre 2026",
  source:
    "hypothèses d'illustration pédagogique (novembre 2026), dans les fourchettes de RENDEMENTS et IMMO_EXEMPLES ; micro-BIC et prélèvements sociaux : IMMO.lmnp ; foncier : FISCALITE (statut micro-BIC d'une résidence gérée, charges réelles) ; PLF 2027, art. 7 (plafonnement de l'amortissement LMNP) : volet supprimé par les députés fin octobre 2026 (legifiscal.fr, 31/10/2026), texte toujours en discussion et non adopté au 23 novembre 2026", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 3 — guide « comment choisir une SCPI » (novembre 2026) ----
// Exemples purement illustratifs d'une part fictive. Chiffres de marché : IMMO.scpiMarche (ASPIM).
export const V3_IMM_CHOISIR_SCPI = {
  prixPart: 200, // € prix de souscription d'une part fictive
  distributionParPart: 9, // € distribués par part sur l'année (taux de distribution = 4,5 %)
  fraisSouscriptionPct: 10, // % du prix de souscription // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  partIssueDuReportANouveauPct: 15, // % de la distribution prélevée sur des réserves, hypothèse d'école
  dureePlacementRecommandee: "huit à dix ans", // mention usuelle des DIC — À VÉRIFIER SCPI par SCPI
  maj: "novembre 2026",
  source:
    "AMF, guide « Investir dans une SCPI » (2023) et « Comprendre le DIC » ; ASPIM, communiqués du 10 février et du 5 août 2026 ; hypothèses d'illustration", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Guide d'achat SCPI (décembre 2026) : coût cumulé selon le mode de détention.
// Hypothèses d'école, sans lien avec un contrat ou une SCPI réels ; valeur de part supposée constante.
export const V3_IMM_SCPI_COUT_DETENTION = {
  montant: 10000, // € investis
  dureeAns: 10, // durée de détention de l'exemple
  fraisGestionContratPct: 0.85, // % par an, frais de gestion du contrat sur les unités de compte (hypothèse)
  partLoyersConserveeAssureurPct: 10, // % des loyers conservés par l'assureur (hypothèse ; variable selon les contrats)
  maj: "décembre 2026",
};

// ---- Vague 3 « intention d'action » : guides retraite régime général (novembre 2026) ----
// Blocs préfixés V3_REG_. Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.
// Exemples = composites pédagogiques, jamais des projections ni des cas réels.

// Guide « demande de retraite : démarches et calendrier »
export const V3_REG_DEMANDE = {
  delaiDemandeMinMois: 4, // délai conseillé de dépôt de la demande, borne basse (mois avant la date de départ) — service-public F13941 : « en général entre 4 et 6 mois »auprès de la caisse // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  delaiDemandeMaxMois: 6, // borne haute (mois)
  delaiDemandeConseilleMois: 5, // service-public F13941 : faire la demande « au moins 5 mois avant la date de départ souhaitée » (vérifié en ligne le 23 novembre 2026)
  moisReleveEtSimulation: 24, // vérification du relevé de carrière et simulation : repère pédagogique, pas une règle (mois avant) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  dateDepartExemple: { annee: 2028, mois: 10 }, // départ au 1er octobre 2028 (mois 1 = janvier) — exemple composite
  depensesMensuellesExemple: 2400, // dépenses courantes mensuelles du ménage (€) — hypothèse
  moisSansRevenuExemple: 2, // mois à couvrir entre la fin du salaire et le premier versement, pensions payées à terme échu (hypothèse prudente)
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F13941 (demande de retraite du salarié, vérifiée le 1er septembre 2025) ; info-retraite.fr ; lassuranceretraite.fr ; agirc-arrco.fr", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Guide « retraite anticipée pour carrière longue »
export const V3_REG_CARRIERE_LONGUE = {
  seuilsDebutActivite: [16, 18, 20, 21], // âges avant lesquels le début d'activité ouvre droit au dispositif (service-public F13845, vérifiée le 1er septembre 2026 ; circulaire Cnav n° 2026-29 du 4 septembre 2026)
  agesDepartAnticipe: [58, 60, 62, 63], // âges de départ des assurés nés à compter de 1971, dans l'ordre des seuils (circulaire Cnav n° 2026-29, § 1.1.1)
  generationBaremeComplet: 1971, // première génération à laquelle s'appliquent les quatre âges ci-dessus
  // Barème par génération, départs à compter du 1er septembre 2026 (circulaire Cnav n° 2026-29, annexe 2, après la LFSS 2026 et le décret n° 2026-345).
  // ages : âge minimum de départ pour un début avant 16, 18, 20, 21 ans ; null = pas de borne propre à cette génération dans l'annexe.
  // trimestresCotises : durée d'assurance cotisée exigée (durée du taux plein de la génération).
  baremeParGeneration: [
    { generation: "1964", ages: [null, null, "60 ans et 6 mois", null], trimestresCotises: 170 },
    { generation: "1965 (janvier à mars)", ages: [null, null, "60 ans et 9 mois", null], trimestresCotises: 170 },
    { generation: "1965 (avril à novembre)", ages: [null, null, "60 ans et 9 mois", null], trimestresCotises: 171 },
    { generation: "1965 (décembre)", ages: [null, null, "60 ans et 8 mois", null], trimestresCotises: 171 },
    { generation: "1966", ages: [null, "60 ans", "60 ans et 9 mois", "63 ans"], trimestresCotises: 172 },
    { generation: "1967", ages: ["58 ans", "60 ans", "61 ans", "63 ans"], trimestresCotises: 172 },
    { generation: "1968", ages: ["58 ans", "60 ans", "61 ans et 3 mois", "63 ans"], trimestresCotises: 172 },
    { generation: "1969", ages: ["58 ans", "60 ans", "61 ans et 6 mois", "63 ans"], trimestresCotises: 172 },
    { generation: "1970", ages: ["58 ans", "60 ans", "61 ans et 9 mois", "63 ans"], trimestresCotises: 172 },
    { generation: "1971 et suivantes", ages: ["58 ans", "60 ans", "62 ans", "63 ans"], trimestresCotises: 172 },
  ],
  trimestresDebutActivite: 5, // trimestres à valider en tout début d'activité (service-public F13845)
  trimestresDebutActiviteNesT4: 4, // si né entre le 1er octobre et le 31 décembre
  complementMensuelExemple: 500, // complément mensuel recherché pendant les années gagnées (€) — hypothèse
  ageDepartExemple: 60, // âge de départ anticipé de l'exemple
  generationExemple: "1969 et suivantes", // génération de l'exemple (âge légal : voir RETRAITE_PROGRESSIVE_CUMUL.ageLegalParGeneration)
  ageActuelExemple: 45, // âge auquel commence l'effort d'épargne de l'exemple
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiches F13845 (carrière longue, vérifiée le 1er septembre 2026) et F14043 (âge légal) ; circulaire Cnav n° 2026-29 du 4 septembre 2026 (retraite anticipée pour carrière longue à compter du 1er septembre 2026 : âges, durée cotisée, rachats et versements pour la retraite) ; lassuranceretraite.fr ; info-retraite.fr",
};

// Guide « pension de réversion »
export const V3_REG_REVERSION = {
  tauxRegimeGeneral: 54, // % de la pension de retraite de base du conjoint décédé (régime général) — service-public F13104, vérifiée le 1er janvier 2026
  tauxAgircArrco: 60, // % des points de retraite complémentaire du conjoint décédé (Agirc-Arrco, décès depuis le 1er janvier 2019) — reglementation.agirc-arrco.fr
  ageMinimum: 55, // âge minimal du conjoint survivant, régime général (F13104) ; aussi 55 ans à l'Agirc-Arrco, sauf 2 enfants à charge ou invalidité
  plafondRessourcesSeul: 25001.6, // plafond annuel de ressources brutes, personne seule (€) — F13104, vérifiée le 1er janvier 2026 ; revalorisé chaque année
  plafondRessourcesCouple: 40002.56, // plafond annuel de ressources brutes, en couple (€) — F13104, vérifiée le 1er janvier 2026
  pensionBaseMensuelleDefuntExemple: 1400, // pension de base mensuelle du conjoint décédé (€) — exemple composite
  complementaireAnnuelleDefuntExemple: 6000, // retraite complémentaire annuelle du conjoint décédé (€) — exemple composite
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F13104 (pension de réversion de l'Assurance retraite, vérifiée le 1er janvier 2026) ; reglementation.agirc-arrco.fr, fiche « Réversion des conjoints » ; lassuranceretraite.fr — plafond de ressources revalorisé chaque 1er janvier (valeur 2027 à confirmer)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Guide « revenus locatifs et retraite : cumul, impôts, cotisations »
export const V3_REG_LOCATIFS = {
  loyersBrutsAnnuelsExemple: 9000, // loyers annuels bruts encaissés (€) — hypothèse
  tmiScenarios: [11, 30], // deux TMI comparées (%), voir FISCALITE.tmiOptions
  pensionAnnuelleExemple: 22000, // pensions de retraite annuelles imposables, avant loyers (€) — hypothèse
  microBicLongueDureeRevenus2026: 83600, // seuil micro-BIC meublé longue durée et tourisme classé, revenus 2026 (€) — service-public F32744 vérifiée le 15/04/2026 (77 700 € pour les revenus 2025 : IMMO.lmnp)
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiches F1991 (revenus locatifs, location non meublée), F32744 (location meublée, vérifiée le 15 avril 2026) et F2329 (prélèvements sociaux, vérifiée le 30 juin 2026 : 18,6 % sur la location meublée non professionnelle, 17,2 % sur les revenus fonciers) ; BOFiP BOI-BIC-CHAMP-40-10 § 150 (pensions comprises dans les revenus comparés aux recettes pour le statut LMP) ; taux et plafonds lus dans IMMO et FISCALITE ; cotisations d'un loueur meublé professionnel retraité : non chiffrées", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V3_AVA_GARANTIE_DEPOTS = {
  plafondDepotsParDeposantParEtablissement: 100000, // garantie des dépôts bancaires (FGDR), par déposant et par établissement (€) — distincte du FGAP // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  source: "FGDR (garantiedesdepots.fr) ; Code monétaire et financier, art. L312-4 et suivants", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 « intention d'action » (lot 1) : pension, CSG retraite, indemnité de départ, épargne salariale ----
// Blocs datés novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication.

// Guide « déclarer sa pension de retraite aux impôts »
export const V4_PENSION_DECLARATION = {
  abattementTauxPct: 10, // abattement de 10 % sur les pensions et retraites (%)
  abattementMin: 454, // minimum, par pensionné (€), revenus 2025 déclarés en 2026 — service-public F415, vérifiée le 15 avril 2026 (relu le 29 novembre 2026)
  abattementMax: 4439, // maximum, par foyer fiscal (€), revenus 2025 — idem
  seulPensionBase: 14400, // exemple 1 : pension de base annuelle (€) — illustratif
  seulPensionComplementaire: 7800, // exemple 1 : retraite complémentaire annuelle (€) — illustratif
  petitePension: 3000, // exemple « plancher » : pension annuelle faible (€) — illustratif
  couplePensionA: 31000, // exemple 2 : pensions annuelles du premier conjoint (€) — illustratif
  couplePensionB: 27000, // exemple 2 : pensions annuelles du second conjoint (€) — illustratif
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F415 (vérifiée le 15 avril 2026 : 454 € / 4 439 € pour les revenus 2025) ; notice de la déclaration n° 2042 sur impots.gouv.fr (cases 1AS, 1BS, 1CS, 1DS) — montants min/max révisés chaque année : à relire à chaque campagne",
};

// Guide « CSG sur les pensions de retraite : taux selon le revenu fiscal de référence »
export const V4_CSG_RETRAITE = {
  reduit: { csg: 3.8, csgDeductible: 3.8, crds: 0.5, casa: 0 }, // taux réduit (%) — F2971
  median: { csg: 6.6, csgDeductible: 4.2, crds: 0.5, casa: 0.3 }, // taux médian (%)
  normal: { csg: 8.3, csgDeductible: 5.9, crds: 0.5, casa: 0.3 }, // taux normal (%)
  pensionMensuelleExemple: 1800, // pension mensuelle brute de l'exemple (€) — illustratif
  rfrMedianExemple: 20000, // RFR de l'exemple, 1 part, dans la tranche du taux médian (€) — illustratif
  rfrAuDessusExemple: 27000, // RFR de l'exemple après franchissement du seuil médian (€) — illustratif
  anneesConsecutivesFranchissement: 2, // le passage du taux réduit au taux médian/normal exige 2 années consécutives au-dessus du plafond du taux réduit — F2971
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F2971 (vérifiée le 1er décembre 2026 : seuils sur RFR 2024, avis d'imposition 2025 ; relue le 29 novembre 2026 : 1 part 13 048 / 17 057 / 26 472 €, identiques à IMMO.demembrement.csgPensionSeuilsRfr2026, où les seuils 1 part sont lus) — seuils révisés chaque année",
};

// Guide « indemnité de départ à la retraite : impôt et que faire de la somme »
export const V4_INDEMNITE_DEPART = {
  indemniteExemple: 20000, // indemnité nette de cotisations perçue (€) — illustratif
  tmiExemple: 30, // tranche marginale d'imposition de l'année de versement (%) — illustratif
  indemniteLegaleMiseRetraiteExemple: 12000, // indemnité légale ou conventionnelle de l'exemple « mise à la retraite » (€) — illustratif
  salaireBrutAnneePrecedenteExemple: 36000, // rémunération brute de l'année civile précédente (€) — illustratif
  multipleSalaireExoneration: 2, // exonération : 2 fois la rémunération brute annuelle de l'année civile précédente — impots.gouv.fr « Indemnités de retraite » (relu le 29 novembre 2026)
  multiplePassPlafondExoneration: 5, // plafond : 5 fois le PASS (235 500 € en 2025 = 5 × 47 100 € selon impots.gouv.fr ; 2026 : 5 × PER_PLAFOND.pass2026 = 240 300 €, page officielle non encore mise à jour)
  revenuActiviteAnneePrecedenteExemple: 45000, // revenu d'activité net de l'année précédente pour le plafond PER (€) — illustratif
  reportPlafondExemple: 2000, // plafond PER non utilisé reportable (€) — illustratif
  versementPerExemple: 6000, // versement sur PER financé par l'indemnité (€) — illustratif
  maj: "novembre 2026",
  source: "impots.gouv.fr, rubrique « Indemnités de retraite » (relue le 29 novembre 2026 : quotient ouvert à la fraction imposable des indemnités de départ et de mise à la retraite, case 0XX, sans condition de montant) ; Code du travail art. L. 1237-7 et s. ; CGI art. 80 duodecies et 163-0 A — plafond 2026 en euros à confirmer quand impots.gouv.fr aura actualisé la page",
};

// Guide « débloquer son PEE / PERCO au départ en retraite »
export const V4_EPARGNE_SALARIALE = {
  encoursPeeExemple: 18000, // encours du PEE de l'exemple (€) — illustratif
  gainsPeeExemple: 4000, // dont gains (€) — illustratif
  psGainsPct: 18.6, // prélèvements sociaux sur les gains — taux 2026 de droit commun (F2329, vérifiée le 30 juin 2026 ; F10260 Perco, vérifiée le 1er juin 2026, cite 18,6 %) ; « taux historiques » pour les gains sur sommes placées avant 2018
  delaiBlocagePeeAnnees: 5, // indisponibilité du PEE à compter de chaque versement (années) — F31622
  delaiDemandeMois: 6, // délai de demande pour la plupart des cas de déblocage anticipé (mois) — F31622
  seuilRenteConvertibleMensuel: 110, // rente d'un montant mensuel ≤ 110 € convertible en capital d'un commun accord — F34982 (vérifiée le 12 octobre 2026)
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiches F31622 (vérifiée le 27 novembre 2026 : la rupture du contrat de travail est un cas de déblocage, demande à tout moment ; « admission à la retraite » citée comme justificatif), F2885 (vérifiée le 27 novembre 2026 : rupture « démission, licenciement, retraite, préretraite »), F34982 (vérifiée le 12 octobre 2026), F10260 et F2329 ; AMF « Épargne salariale : débloquer les fonds »",
};

// ---- Vague 4 · lot 2 : retraite progressive (démarche), versement pour la retraite, reconstitution de carrière ----
// Blocs datés novembre 2026. Valeurs légales tirées de service-public.gouv.fr (F12842, vérifiée le
// 17 novembre 2025 ; F32743, vérifiée le 1er janvier 2026) — À VÉRIFIER avant publication.
export const V4_PROGRESSIVE_DEMARCHE = {
  lettreEmployeurMoisAvant: 2, // lettre recommandée avec AR à l'employeur au moins 2 mois avant la date souhaitée (F12842, relue le 29 novembre 2026)
  dossierEnregistreJours: 90, // dossier en ligne enregistrable 90 jours au maximum avant transmission (F12842, relue le 29 novembre 2026)
  // Exemple composite de démarche (hypothèses, sans lien avec un cas réel)
  debutExemple: { annee: 2027, mois: 9 }, // début de la retraite progressive au 1er septembre 2027
  moisLettreAvantDebutExemple: 5, // lettre envoyée 5 mois avant le début (hypothèse)
  quotiteExemple: 50, // % d'un temps complet
  salaireBrutMensuelTempsPleinExemple: 3500, // € bruts mensuels à temps complet (hypothèse)
  pensionProvisoireMensuelleExemple: 1900, // retraite provisoire entière estimée (base + complémentaire), donnée posée (€)
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F12842 (vérifiée le 17 novembre 2025, relue le 29 novembre 2026 : âge, 150 trimestres, quotité 40-80 %, lettre 2 mois avant, réponse sous 2 mois, demande au plus tôt 5 mois avant, enregistrement 90 jours) ; lassuranceretraite.fr ; valeurs complémentaires dans RETRAITE_PROGRESSIVE_CUMUL",
};

export const V4_RACHAT_TRIMESTRES = {
  ageMinEtudesEtIncompletes: 20, // âge minimal pour racheter études / années incomplètes (F32743 : « au moins 20 ans et moins de 67 ans »)
  ageMaxRachat: 67, // rachat possible avant 67 ans, tant qu'aucune pension n'est demandée (F32743)
  trimestresMaxParAnneeCivile: 4, // plafond par année civile rachetée (F32743)
  plafondTrimestresStages: 2, // stages : 2 trimestres au plus, hors plafond de 12 (F32743)
  delaiReponseCaisseMois: 2, // l'absence de réponse dans les 2 mois suivant la réception de la demande vaut rejet (F32743)
  echelonnement2a8Trimestres: [1, 3], // durées d'étalement possibles, en années (F32743)
  echelonnement9aPlusTrimestres: [1, 3, 5], // idem pour 9 trimestres ou plus (F32743)
  dateExclusionCarriereLongue: "13 octobre 2008", // versements études / années incomplètes demandés depuis cette date : non retenus comme cotisés pour la carrière longue (circulaire Cnav n° 2026-29, cf. GuideRetraiteAnticipeeCarriereLongue)
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F32743 (vérifiée le 1er janvier 2026, relue le 29 novembre 2026 : âges, plafonds, rejet implicite à 2 mois, étalement 1-3 / 1-3-5 ans avec majoration selon l'indice prévisionnel des prix hors tabac, non prise en compte pour l'ouverture d'une retraite anticipée, rachat de points Agirc-Arrco distinct) ; BOFiP BOI-IR-BASE-20-60-10, § 150-160 (rachats déductibles de la rémunération brute de l'année du rachat, CGI art. 83, 1° ; à défaut des pensions, puis du revenu global) ; lassuranceretraite.fr, rubrique « Racheter des trimestres »",
};

// Exemple composite « rachat de trimestres ou PER » — hypothèses d'illustration, aucun tarif réel
export const V4_RACHAT_OU_PER = {
  ageExemple: 58,
  ageDepartExemple: 63,
  trimestresRachetesExemple: 4,
  devisHypothetiqueTotal: 20000, // montant FICTIF d'un devis de rachat pour 4 trimestres (€) : le prix réel vient du simulateur officiel
  tmiEntree: 30, // % : tranche marginale l'année du versement
  tmiRetraite: 11, // % : tranche marginale à la retraite
  rendementsScenarios: [0, 2, 4], // rendements annuels NETS de frais, scénarios d'illustration, ni prévision ni promesse (%)
  dureeDecaissementAns: 20, // durée sur laquelle le capital PER est converti en revenu mensuel dans l'exemple (années)
  // Le rachat d'un salarié se déduit de la rémunération brute (CGI art. 83, 1°), donc AVANT l'abattement
  // forfaitaire de 10 % (PER_PLAFOND.tauxAbattementFraisProfessionnels) : économie ≈ versement × 90 % × TMI
  // pour un salarié au forfait (hors plancher/plafond de l'abattement). Le versement PER se déduit du revenu
  // global : économie = versement × TMI, dans la limite du plafond disponible.
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026) ; décote : REGIME_GENERAL ; pension type : ILLUSTRATIF ; déduction : BOFiP BOI-IR-BASE-20-60-10 § 150 et CGI art. 83",
};

export const V4_RECONSTITUTION_CARRIERE = {
  trimestresAnneeManquanteExemple: 4, // une année entière non validée = jusqu'à 4 trimestres (illustration)
  dureeRetraiteExempleAns: 20, // durée de perception de la pension retenue pour l'exemple (années)
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique ; décote : REGIME_GENERAL ; pension type : ILLUSTRATIF ; procédure : lassuranceretraite.fr « Compléter ma carrière »", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 : guide « investir 50 000 € pour la retraite » (novembre 2026) ----
// Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. Composites pédagogiques,
// sans lien avec un cas réel, sans rendement supposé. Taux et plafonds lus dans FISCALITE, PER_PLAFOND,
// AV_RACHAT, FRAIS_TYPES, PEA_LIGNE_NOV2026 et ENVELOPPES_NOV2026.
export const V4_INV50 = {
  capital: 50000, // somme à placer (€)
  depenseMensuelle: 2000, // dépenses courantes mensuelles du foyer, pour dimensionner la réserve (€)
  ageDepart: 64, // âge de départ retenu (cf. ENVELOPPES_NOV2026.ageDepartReference)
  echelonnementMois: 6, // nombre de mois d'échelonnement de la poche PEA dans l'exemple
  gainsRetraitIllustratif: 3000, // part de gains d'un retrait, pour comparer la fiscalité AV / PEA / CTO (€) — hypothèse de calcul, non un rendement attendu
  tmiSortieHypothese: 11, // TMI supposée à la sortie du PER, comparée à la TMI d'entrée (%) — hypothèse de profil
  profils: [
    // revenuNetImposable = salaire net imposable avant l'abattement de 10 % (appliqué dans la page) ; le reliquat du capital est la réserve
    { id: "jeune", age: 38, tmi: 11, revenuNetImposable: 30000, per: 0, av: 10000, pea: 30000, scpi: 0 },
    { id: "milieu", age: 48, tmi: 30, revenuNetImposable: 55000, per: 10000, av: 10000, pea: 15000, scpi: 5000 },
    { id: "proche", age: 59, tmi: 30, revenuNetImposable: 60000, per: 10000, av: 15000, pea: 10000, scpi: 0 },
  ],
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026) ; plafond PER lu dans PER_PLAFOND ; fiscalité lue dans FISCALITE et AV_RACHAT; aucune projection de rendement", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 : guide « investir 200 000 € pour la retraite » (novembre 2026) ----
// Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER. Cas composite sans lien avec une personne réelle.
// Garanties lues dans GARANTIES (FGAP) et V3_AVA_GARANTIE_DEPOTS (dépôts) ; transmission dans TRANSMISSION.
export const V4_INV200 = {
  capital: 200000, // somme à placer (€)
  depenseMensuelle: 3000, // dépenses courantes mensuelles du foyer (€)
  age: 58, // âge du foyer composite
  tmi: 41, // TMI supposée du foyer (%) — hypothèse de revenus cumulés du couple (le seul salaire ci-dessous ne suffirait pas à 2 parts)
  revenuNetImposable: 90000, // salaire net imposable, avant abattement de 10 %, du conjoint qui verse sur le PER (plafond individuel) (€)
  nombreEnfants: 2, // pour l'illustration de la transmission
  nombreAssureursAv: 2, // assureurs entre lesquels la poche assurance-vie est répartie
  montantImmoComparaison: 60000, // somme comparée entre SCPI, locatif en direct et PEA (€)
  retraitIllustratif: 10000, // retrait servant à comparer la fiscalité de sortie (€)
  partGainsRetraitPct: 30, // part de gains du retrait (%) — hypothèse de calcul, non un rendement attendu
  tmiSortieHypothese: 30, // TMI supposée à la sortie (%)
  maj: "novembre 2026",
  source: "hypothèses d'illustration pédagogique (novembre 2026) ; FGAP : 70 000 € par assuré, tous contrats chez la même société (fgap.fr, FAQ, consultée le 29 novembre 2026 ; Code des assurances art. R423-7, cité par l'ACPR) ; garantie des dépôts : 100 000 € par déposant et par établissement (garantiedesdepots.fr ; economie.gouv.fr, fiche du 21 janvier 2026) ; PS de 18,6 % sur les gains du PER, y compris assurantiel : position DGFiP rapportée le 13 janvier 2026, sans instruction publiée", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 : guide « ouvrir un PEA à 60 ans ou plus » (novembre 2026) ----
// Bloc daté novembre 2026 — À VÉRIFIER. Cas composite. Aucun rendement attendu : les valeurs du plan sont des hypothèses de calcul.
// Taux : FISCALITE (prélèvements sociaux PEA, PFU) ; plafonds : ENVELOPPES_NOV2026.
export const V4_PEA60 = {
  ageOuverture: 62, // âge d'ouverture du PEA de l'exemple (ans)
  versements: 60000, // versements cumulés (€, < plafond de 150 000 €)
  valeurApres5Ans: 72000, // valeur du plan à 5 ans, hypothèse de calcul (€)
  retraitApres5Ans: 18000, // retrait partiel après 5 ans (€)
  valeurAvant5Ans: 66000, // valeur du plan à 4 ans, pour l'exemple de clôture avant 5 ans (€)
  agesOuvertureGrille: [60, 65, 70, 75], // âges d'ouverture comparés pour l'horizon de 5 ans
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiches F2385 (vérifiée le 22 mai 2026, consultée le 29 novembre 2026 : retraits après 5 ans sans clôture ni blocage des versements ; rente viagère réservée au PEA assurance, exonérée d'IR après 5 ans, prélèvements sociaux sur une fraction selon l'âge au premier versement) et F22449 ; CMF art. L. 221-30 et s. ; CGI art. 150-0 A, 157 ; hypothèses d'illustration",
};

// ---- Vague 4 : guide « ouvrir une assurance-vie luxembourgeoise : démarche » (novembre 2026) ----
// Bloc daté novembre 2026 — À VÉRIFIER. Grille de frais FICTIVE (jamais celle d'un assureur) pour comparer le coût d'un contrat
// luxembourgeois à un contrat en ligne français (FRAIS_TYPES.contratInternet). Les minimums d'entrée ne sont pas chiffrés :
// ils varient selon l'assureur, le distributeur et la formule.
export const V4_AVLUX = {
  capital: 200000, // valeur du contrat de l'exemple (€)
  grilleFictive: { entreePct: 1.0, gestionPct: 0.8 }, // frais sur versement et frais de gestion annuels de la grille fictive (%) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  dureeAnnees: 10, // durée de l'exemple de frais cumulés (années), encours supposé constant
  formulaireDeclaration: "n° 3916", // contrats d'assurance-vie souscrits hors de France : volet 3916, cadre 7 de l'imprimé unique (CGI art. 1649 AA) — le volet 3916-bis vise les comptes d'actifs numériques (CGI art. 1649 bis C)
  formulaireUnique: "n° 3916-3916 bis", // intitulé de l'imprimé unique (millésime 2026, mars 2026) et du parcours en ligne
  maj: "novembre 2026",
  source: "impots.gouv.fr, page « Comment déclarer mes comptes et mes contrats d'assurance vie détenus à l'étranger ? » (mise à jour du 10 mars 2026) ; imprimé n° 3916-3916 bis, millésime 2026 (cadre 7 : contrat de capitalisation ou placement de même nature, notamment assurance-vie ; CGI art. 1649 AA, 1766) ; formulaire n° 2778-SD (acompte sur produits de contrats de source étrangère) ; CGI art. 125-0 A, 125 D, 990 I ; hypothèses d'illustration (montant de l'amende CGI art. 1766, prise en charge de l'acompte par l'assureur)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 — lot 5 (novembre 2026) : modifier la clause, prêt viager, vendre la résidence principale, SCPI en nue-propriété ----
// Blocs préfixés V4_. Exemples = composites pédagogiques, jamais des projections ni des cas réels. Tout est À VÉRIFIER.
export const V4_AVA_CLAUSE_MODIF = {
  beneficiairesAvant: 2, // bénéficiaires de la clause d'origine dans l'exemple (illustratif)
  beneficiairesApres: 3, // après ajout d'un petit-enfant (illustratif)
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F2386 (vérifiée le 25 septembre 2026 : modification libre sauf acceptation, accord de l'assuré, testament) ; Code des assurances, art. L132-8 (bénéficiaire non nommé identifié à l'exigibilité) et L132-9 ; CGI art. 990 I ; capital et taux lus dans V3_AVA_CLAUSE et TRANSMISSION",
};

export const V4_VIAGER_PVH = {
  valeurBien: 400000, // valeur du logement dans l'exemple (€) — illustratif
  agePret: 75, // âge de l'emprunteur dans l'exemple — illustratif
  pretPctValeur: 30, // part de la valeur avancée par le prêteur dans l'exemple (%) — dans la fourchette citée par justice.fr
  fourchettePretPctMin: 15, // fourchette générale du prêt viager hypothécaire (% de la valeur du bien), justice.fr // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  fourchettePretPctMax: 75,
  tauxAnnuelCapitalise: 6, // taux annuel effectif supposé, intérêts capitalisés (%) — hypothèse, le taux réel dépend du prêteur et reste plafonné par l'usure (6,64 % pour les prêts > 6 000 € selon justice.fr, consulté le 29/11/2026)
  dureeAnnees: 12, // durée de vie du prêt dans l'exemple (années) — illustratif
  loyerMensuelAlternative: 1200, // loyer supposé dans l'alternative « vendre et louer » (€/mois) — illustratif
  delaiReflexionJours: 10, // délai minimal entre réception de l'offre et signature (jours calendaires) — justice.fr, vérifié le 29/11/2026
  renteAnnuelleViagerExemple: 12000, // rente annuelle de viager de l'exemple fiscal (€) — illustratif
  maj: "novembre 2026",
  source: "justice.fr, fiche « Prêt viager hypothécaire » (consultée le 29 novembre 2026 : fourchette 15-75 %, délai de 10 jours, dette des héritiers limitée à la valeur du bien) ; Code de la consommation, art. L315-1 et suivants ; service-public.gouv.fr, fiche F2762 (vente en viager) ; BOFiP BOI-RFPI-PVI-10-40-10, § 90 (cession de la nue-propriété de la résidence principale) ; hypothèses d'illustration",
};

export const V4_VENTE_RP = {
  prixVente: 450000, // prix de vente de la résidence principale de l'exemple (€) — illustratif
  prixRachat: 280000, // prix d'un logement plus petit, ancien (€) — illustratif
  fraisAgenceVentePct: 5, // honoraires d'agence à la charge du vendeur, hypothèse (%) — très variable // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  fraisNotaireAnciennePct: 7.5, // « frais de notaire » sur un logement ancien, ordre de grandeur (%) — milieu de la fourchette 7-8 % de FRAIS_TYPES.fraisNotaireAncien (droits départementaux relevés dans de nombreux départements depuis 2025) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  diagnosticsDemenagement: 6000, // diagnostics, déménagement, remise en état (€) — hypothèse
  loyerMensuel: 1400, // loyer d'un logement équivalent dans l'alternative « vendre et louer » (€/mois) — illustratif
  delaiNormalVenteRepereAns: 1, // délai de vente après départ « en principe maximal » dans un contexte économique normal — BOFiP BOI-RFPI-PVI-10-40-10, § 190
  delaiVenteEhpadAns: 2, // ancienne résidence principale d'une personne entrée en établissement pour personnes âgées : vente dans les 2 ans (CGI art. 150 U, II-1° ter, conditions de revenus et d'IFI) — F10864, vérifiée le 15 avril 2026
  maj: "novembre 2026",
  source: "CGI art. 150 U, II-1° et 1° ter (exonération de la plus-value de résidence principale) ; BOFiP BOI-RFPI-PVI-10-40-10 (§ 90, § 190, consulté le 29 novembre 2026) ; service-public.gouv.fr, fiche F10864 (vérifiée le 15 avril 2026) ; CGI art. 764 bis (abattement de succession sur la résidence principale) ; notaires.fr (frais d'acquisition dans l'ancien) ; hypothèses d'illustration",
};

export const V4_SCPI_NP = {
  valeurPleinePropriete: 100000, // valeur de référence en pleine propriété (€) — illustratif
  decotePct: 30, // décote d'entrée de la nue-propriété sur la pleine propriété, durée de 10 ans (%) — hypothèse d'école, dépend de l'offre // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  dureeAnnees: 10, // durée du démembrement dans l'exemple (années) — illustratif
  dureeMinAnnees: 5, // fourchette usuelle des offres : de 5 à 15 ans offre par offre // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  dureeMaxAnnees: 15,
  baissePrixPartPct: 15, // baisse du prix de part dans le scénario défavorable (%) — lu dans IMMO_EXEMPLES.scpiCredit.baissePrixPart
  tmiComparees: [11, 30, 41], // tranches marginales comparées (%), lues dans FISCALITE.tmiOptions
  ageExemple: 54, // âge de l'investisseuse de l'exemple (ans) — illustratif ; échéance = ageExemple + dureeAnnees
  maj: "novembre 2026",
  source: "CGI art. 669 (barème fiscal de l'usufruit temporaire) et 968 (IFI : usufruitier imposé en pleine propriété ; exceptions limitées aux cas a à c de l'article, étrangères à l'achat d'une nue-propriété de SCPI auprès d'une société de gestion) ; BOFiP BOI-PAT-IFI-20-20-30-10 ; CGI art. 1133 (réunion de l'usufruit sans impôt) ; AMF, guide « Investir dans une SCPI » (2023) ; taux de distribution, TMI et prélèvements sociaux lus dans IMMO_EXEMPLES et FISCALITE ; décote : hypothèse d'école offre par offre", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 — lot 3 : guide « majoration de pension pour enfants et trimestres » ----
// Bloc daté novembre 2026 — À VÉRIFIER avant publication (fiche F16336 vérifiée le 14 août 2026 ;
// F15396 pour l'Agirc-Arrco). Exemples purement illustratifs (composites).
export const V4_MAJORATION_ENFANTS = {
  majorationPensionPct: 10, // majoration de la pension pour 3 enfants ou plus, régime général, père et mère (%) — F16336
  enfantsMin: 3, // nombre minimal d'enfants nés ou élevés
  anneesEleveEnfant: 9, // durée pendant laquelle l'enfant (y compris du conjoint) doit avoir été élevé (années)
  ageLimiteEleve: 16, // ... avant son 16e anniversaire
  trimestresMaternite: 4, // majoration de durée d'assurance maternité ou adoption, par enfant (trimestres)
  trimestresEducation: 4, // majoration de durée d'assurance éducation, par enfant (trimestres)
  anneeBasculePartage: 2010, // enfants nés ou adoptés à partir de 2010 : partage des trimestres d'éducation entre parents
  trimestresEducationMereAuto: 2, // trimestres d'adoption/éducation attribués automatiquement à la mère (enfants nés à partir de 2010)
  trimestresEducationAChoisir: 2, // trimestres répartis au choix des parents
  delaiChoixPartageMois: 6, // délai de choix, à compter du 4e anniversaire de la naissance ou de l'adoption (mois)
  jourParTrimestreCongeParental: 90, // congé parental : 90 jours = 1 trimestre, arrondi au trimestre supérieur
  anneeTauxUniqueComplementaire: 2012, // Agirc-Arrco : majoration de 10 % sur les points acquis depuis 2012 ; avant, taux variables selon les caisses (fiche « Décrypter la majoration pour enfants », Agirc-Arrco, 02/2025)
  // Exemple composite (aucun lien avec un cas réel)
  nbEnfantsExemple: 3,
  pensionBaseMensuelleExemple: 1300, // pension de base mensuelle brute avant majoration (€)
  complementaireAnnuelleExemple: 6000, // retraite complémentaire annuelle brute avant majoration (€)
  enfantsPartageExemple: 2, // enfants nés après 2010 de l'exemple « trimestres »
  trimestresPereExemple: 2, // trimestres d'éducation cédés au père, par enfant, dans l'exemple
  congeParentalMoisExemple: 18, // congé parental total pris par un parent (mois, de 30 jours)
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F16336 (Comment les enfants sont-ils pris en compte pour la retraite du salarié ?, vérifiée le 14 août 2026) ; F15396 (Agirc-Arrco, majorations pour enfants) ; plafond Agirc-Arrco de la majoration : AGIRC_ARRCO.plafondMajorationTroisEnfantsNov2025, revalorisé chaque novembre", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 — lot 3 : guide « cumul emploi-retraite : démarches et déclarations » ----
// Bloc daté novembre 2026 — À VÉRIFIER (service-public F13243, vérifiée le 12 novembre 2026).
// Les seuils généraux (plafond 160 % du Smic, 6 mois, 7 000 €, 50 %) sont lus dans RETRAITE_PROGRESSIVE_CUMUL.
export const V4_CUMUL_DEMARCHES = {
  tauxRevenuRetenuPlafonne: 98.25, // part du revenu d'activité retenue pour le cumul plafonné, pensions avant le 1er janvier 2027 (%) — F13243
  delaiDeclarationReprise: "dans le mois suivant la reprise d'activité", // déclaration à la Carsat — F13243
  moisDernieresPaiesBulletins: 3, // bulletins de salaire des 3 derniers mois, cumul plafonné — F13243
  delaiOuvertureServiceNouvelleRetraiteMois: 2, // service « Demander ma retraite après un cumul emploi-retraite » ouvert 2 mois avant la date souhaitée
  // Exemple composite A — pension prenant effet avant 2027, cumul plafonné (montants bruts mensuels)
  pensionBaseMensuelleA: 1500,
  complementaireMensuelleA: 600,
  revenuActiviteMensuelA: 1400,
  dernierSalaireMensuelA: 2800, // inférieur à 160 % du Smic : c'est le plafond de 160 % qui s'applique
  // Exemple composite B — pension prenant effet à partir de 2027, entre l'âge légal et 67 ans
  pensionBaseMensuelleB: 1300,
  revenusAnnuelsB: 12000,
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F13243 (cumul emploi-retraite du salarié, vérifiée le 12 novembre 2026) ; lassuranceretraite.fr ; Info Retraite (règles distinctes selon la date d'effet de la pension)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 — lot 3 : guide « retraite à l'étranger » ----
// Bloc daté novembre 2026 — À VÉRIFIER (lassuranceretraite.fr, page « Démarches quand on vit à l'étranger »).
export const V4_RETRAITE_ETRANGER = {
  tauxCotisationMaladiePensionEtranger: 3.2, // cotisation d'assurance maladie sur la pension de base versée à l'étranger (%) — Assurance retraite (page « Démarches quand on vit à l'étranger ») et Cleiss, vérifié le 29 novembre 2026
  tauxCotisationMaladieComplementaireEtranger: 4.2, // idem sur la pension complémentaire, « en règle générale » (%) — Cleiss (partir à la retraite dans un autre pays), vérifié le 29 novembre 2026 ; CSS art. D. 242-8
  anneesAssuranceNationaliteEtrangere: 15, // assurés de nationalité étrangère : cotisation maladie si au moins 15 ans d'assurance vieillesse en France (Assurance retraite)
  delaiContactCaisseMois: 5, // contacter la caisse compétente environ 5 mois avant la date de retraite souhaitée (Assurance retraite, retraite à l'international)
  maj: "novembre 2026",
  source: "lassuranceretraite.fr (démarches quand on vit à l'étranger ; transmettre mon certificat de vie ; mes droits retraite en cas d'expatriation) ; impots.gouv.fr (rubrique international particulier)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 4 — lot 3 : guide « retraite du frontalier » ----
// Bloc daté novembre 2026 — À VÉRIFIER. Exemple de proratisation purement illustratif (composite).
export const V4_RETRAITE_FRONTALIER = {
  delaiContactCaisseMois: 5, // contacter la caisse compétente ~5 mois avant la date souhaitée (Assurance retraite)
  trimestresFranceExemple: 80, // trimestres validés en France (carrière composite)
  trimestresAutrePaysExemple: 60, // trimestres validés dans l'autre pays (carrière composite)
  pensionTheoriqueFranceExemple: 1800, // montant théorique mensuel « comme si toute la carrière avait été accomplie en France » (€) — hypothèse
  pensionTheoriqueAutrePaysExemple: 1500, // idem pour l'autre pays (€) — hypothèse
  maj: "novembre 2026",
  source: "Your Europe (europa.eu), pensions d'État à l'étranger ; lassuranceretraite.fr (mes droits retraite en cas d'expatriation) ; Cleiss (cleiss.fr) ; règlements (CE) 883/2004 et 987/2009, accord sur la libre circulation des personnes UE-Suisse", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Vague 4 — guide « investir 200 000 € » : répartition illustrative retenue. À VÉRIFIER.
export const V4_INV200_REPARTITION = { per: 40000, av: 80000, pea: 40000, immo: 20000 }; // €, le reliquat (20 000 €) est la réserve — illustratif, non une recommandation

// Guide « débloquer son PEE / PERCO au départ en retraite » — complément transfert PER collectif
export const V4_EPARGNE_SALARIALE_TRANSFERT = {
  delaiTransfertCollectifMois: 3, // délai maximal de transfert d'un PER d'entreprise collectif — service-public F34982 (vérifiée le 12 octobre 2026)
  dispenseRfrSeul: 25000, // dispense du prélèvement de 12,8 % sur les gains en capital : RFR de l'avant-dernière année inférieur à ce montant, célibataire (€) — F34982
  dispenseRfrCouple: 50000, // idem, couple soumis à imposition commune (€) — F34982
  maj: "novembre 2026",
  source: "service-public.gouv.fr, fiche F34982 « Plan d'épargne retraite (PER) », vérifiée le 12 octobre 2026 (relue le 29 novembre 2026)",
};

// Exemple composite du guide « retraite à l'étranger » (illustration, novembre 2026 — À VÉRIFIER)
export const V4_RETRAITE_ETRANGER_EXEMPLE = {
  pensionMensuelleBruteExemple: 1500, // pension française mensuelle brute (€) — hypothèse
  anneeVoyageCertificatVie: 1, // un certificat d'existence par an
  maj: "novembre 2026",
  source: "hypothèse d'illustration pédagogique ; taux lu dans V4_RETRAITE_ETRANGER", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ============================================================
// VAGUE 5 — cluster « retraite par capitalisation » (décembre 2026)
// Tous ces blocs sont À VÉRIFIER par Fabienne avant publication.
// Chiffres lus dans les documents primaires le 1er décembre 2026
// (notes de recherche : fiche de faits macro). Aucune projection du site.
// ============================================================
export const V5_MAJ = "1er décembre 2026";

// COR — rapport annuel de juin 2026 (publié le 11 juin 2026), scénario de référence :
// productivité horaire 0,7 %/an, fécondité 1,45 dès 2028, solde migratoire +150 000/an,
// chômage 7,0 %, loi de 2023 et suspension LFSS 2026 intégrées.
export const V5_COR = {
  millesime: "juin 2026",
  soldeSysteme2025MdEur: -5.1, // Md€, hors charges et produits financiers
  soldeSysteme2025PtPib: -0.2,
  soldeProjetePtPib: { 2030: -0.2, 2045: -0.9, 2070: -2.4 }, // scénario de référence (productivité 0,7 %)
  soldeProjete2070Variantes: { productivite04: -3.1, productivite07: -2.4, productivite10: -1.7 }, // points de PIB en 2070
  scenariosProductivite: [0.4, 0.7, 1.0], // % par an (le COR 2025 et 2026 ne présentent que ces trois)
  depensesPibPct: { 2025: 14.1, 2045: 14.2, 2070: 15.3 },
  depenses2025MdEur: 422,
  ressourcesPibPct: { 2025: 13.9, 2070: 12.9 },
  ageDepartMoyen: { 2025: 63.1, apres2040: 64.6 }, // âge conjoncturel moyen de départ (ans et dixièmes)
  ratio20_64sur65plus: { 2009: 3.6, 2025: 2.5, 2070: 1.62 }, // rapport démographique 20-64 ans / 65 ans et plus
  cotisants2025Millions: 30.6,
  retraitesDroitDirect2025Millions: 17.4,
  cotisants2070Millions: 28.9,
  retraitesDroitDirect2070Millions: 22.1,
  pensionRelativeRevenuActivitePct: { 2025: 54.6, 2070: 45.3 }, // pension moyenne / revenu d'activité moyen
  niveauDeVieRelatifRetraitesPct: { 2023: 100.2, 2070: 90.3 },
  coR2025Solde2070PtPib: -1.4, // rapport de juin 2025 (hypothèses démographiques INSEE 2021)
  maj: "décembre 2026",
  source:
    "COR, rapport annuel de juin 2026, synthèse et version complète (cor-retraites.fr) ; rapport de juin 2025 pour la comparaison. Le déficit 2070 passe de -1,4 à -2,4 points de PIB entre les deux rapports en raison de nouvelles hypothèses démographiques (fécondité 1,45 au lieu de 1,8), de la revalorisation Agirc-Arrco dès 2038 et de l'intégration de la suspension de 2023-2026 (selon le COR). Ratio 20-64/65+ : définition du COR ; le rapport cotisants/retraités de droit direct (≈ 1,8 en 2025 et ≈ 1,3 en 2070) est publié par le COR (rapport 2026, fig. 2.3)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Âge légal et durée : LFSS 2026 (loi n° 2025-1403 du 30 décembre 2025), art. 105.
export const V5_LOI = {
  lfss2026Article: 105,
  agelegalGele: "62 ans et 9 mois du 1er septembre 2026 au 1er janvier 2028 (assurés atteignant l'âge d'ouverture des droits sur cette période)",
  reformeReference: "loi du 14 avril 2023 (relèvement progressif de l'âge légal à 64 ans), dont la montée en charge est suspendue temporairement",
  ageEffectifFin2024: "62 ans et 11 mois", // âge conjoncturel de départ effectif, DREES éd. 2026
  maj: "décembre 2026",
  source: "Direction de la sécurité sociale (evaluation.securite-sociale.fr), L'Assurance retraite (actualité carrière longue 2026), DREES éd. 2026 — la durée d'assurance exacte par génération n'a pas été relue dans le texte de loi : ne pas la citer", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// France : poids de la capitalisation dans le système (DREES éd. 2026, données 2024).
export const V5_FRANCE = {
  retraitesDroitDirectMillions2024: 17.3,
  depensesMdEur2024: 395,
  depensesPibPct2024Drees: 13.5, // champ DREES (le COR retient 13,9 % en 2024 : champ différent)
  pensionMoyenneBrute: 1752, // € bruts/mois, droit direct, résidents en France, tous régimes
  pensionMoyenneNetteApresPS: 1626,
  cotisationsSupplementairesMdEur2024: 21.4,
  partCotisationsSupplementairesPct: 5, // ≈ 5 % de l'ensemble des cotisations retraite
  prestationsSupplementairesMdEur2024: 8.9,
  partPrestationsSupplementairesPct: 2, // ≈ 2 % de l'ensemble des prestations
  perEncoursMdEur: 150.4, // au 31/12/2025, tous PER (DG Trésor, 5 juin 2026)
  perTitulairesMillions: 12.9,
  perIndividuelMdEur: 88.5,
  perCollectifMdEur: 33.86,
  perObligatoireMdEur: 28.04,
  perDateCommercialisation: "1er octobre 2019 (loi PACTE)",
  frrActifNetMdEur: 20.7, // fin 2025
  rafpActifNetMdEur: 53.6, // valeur économique au 31/12/2025
  rafpCreation: 2005,
  rafpAgentsCotisantsMillions: 4.4,
  rafpRendementAnnualiseDepuisCreationPct: 4.7,
  assuranceVieEncoursMdEur: 2107, // fin 2025 (presse spécialisée relayant France Assureurs : confiance moyenne)
  agircArrcoReservesMdEur: 91.2, // 31/12/2025, extrait de communiqué non relu, ne pas citer sans contrôle // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  maj: "décembre 2026",
  source:
    "DREES, Les retraités et les retraites, éd. 2026 ; DG Trésor, 5 juin 2026 ; rapports annuels 2025 du FRR et de l'ERAFP ; assurance-vie : presse spécialisée relayant France Assureurs (source primaire non lue) ; Agirc-Arrco : extrait non confirmé", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Comparaison internationale : OCDE, Pensions at a Glance 2025 (tableaux 9.2 et 4.4).
// actifs = actifs des prestataires de retraite en % du PIB, fin 2024 ou dernière année disponible ;
// remplacement = taux de remplacement net, carrière complète au salaire moyen, régimes obligatoires.
export const V5_PAYS = {
  lignes: [
    { pays: "Danemark", actifsPibPct: 206.4, remplacementNetPct: 77.1, agePension: 74 },
    { pays: "Pays-Bas", actifsPibPct: 150.9, remplacementNetPct: 96.0, agePension: 70 },
    { pays: "Australie", actifsPibPct: 135.1, remplacementNetPct: 53.0, agePension: 67 },
    { pays: "Suède", actifsPibPct: 115.8, remplacementNetPct: 66.3, agePension: 70 },
    { pays: "Royaume-Uni", actifsPibPct: 78.4, remplacementNetPct: 54.2, agePension: 68 },
    { pays: "Chili", actifsPibPct: 59.3, remplacementNetPct: 61.3, agePension: 65 },
    { pays: "France", actifsPibPct: 12.9, remplacementNetPct: 70.0, agePension: 65 },
    { pays: "Allemagne", actifsPibPct: 6.4, remplacementNetPct: 53.3, agePension: 67 },
  ],
  moyenneOcdeActifsPibPct: 95.2, // agrégat OCDE pondéré par les PIB (tableau 9.2) — pas une moyenne simple des pays
  moyenneOcdeRemplacementNetPct: 63.2,
  reservesPubliquesFrancePibPct: 7.3,
  actifsOcde2025PibPct: 106, // Pensions Outlook 2026 : actifs de retraite OCDE fin 2025, y compris réserves publiques de retraite
  suedeCotisationTotalPct: 18.5, // dont 16 % compte notionnel (répartition) et 2,5 % comptes individuels capitalisés
  suedeCotisationNotionnellePct: 16,
  suedeCotisationPremiumPct: 2.5,
  royaumeUniAutoEnrolmentTotalPct: 8, // minimum, dont 3 % employeur et 5 % salarié
  royaumeUniAutoEnrolmentEmployeurPct: 3,
  australieSuperGuaranteePct: 12, // depuis le 1er juillet 2025
  chiliCotisationEmployeurNouvellePct: 7, // loi 21.735 (2025), montée en charge progressive
  chiliCotisationEmployeurTotalPct: 8.5, // 7 % + 1,5 % existant, à terme
  paysBasTransitionLimite: "1er janvier 2028 (loi sur l'avenir des pensions, en vigueur depuis le 1er juillet 2023)",
  maj: "décembre 2026",
  source:
    "OCDE, Pensions at a Glance 2025 (PDF lu), tableaux 9.2 et 4.4 — taux de remplacement non strictement comparables (périmètre, âge de pension, carrière type) ; Danemark et Pays-Bas : une part importante des actifs relève de fonds de pension professionnels collectifs obligatoires ou quasi obligatoires ; Pensionsmyndigheten ; GOV.UK ; note technique chilienne ; calendrier néerlandais : source secondaire", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Risques : repères d'inflation et de longévité (INSEE).
export const V5_RISQUES = {
  inflationAnnuelleFrancePct: { 2022: 5.2, 2023: 4.9, 2024: 2.0, 2025: 0.9 }, // IPC, moyenne annuelle
  esperanceVie60Femmes2025: 27.9, // années restant à vivre à 60 ans, 2025 provisoire
  esperanceVie60Hommes2025: 23.9,
  esperanceVieNaissanceFemmes2025: 85.9,
  esperanceVieNaissanceHommes2025: 80.3,
  maj: "décembre 2026",
  source: "INSEE, Informations rapides (IPC, janvier 2026) ; INSEE Première n° 2087, bilan démographique 2025 (13 janvier 2026) — l'espérance de vie à 65 ans n'est pas confirmée : utiliser l'espérance de vie à 60 ans", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Scénarios d'illustration (euros constants, rendement NET de frais et d'inflation, par an).
// Ce ne sont pas des prévisions : ils encadrent l'incertitude. Rendements nominaux de référence :
// voir RENDEMENTS ; inflation de référence : RENDEMENTS.inflationLongTerme.
export const V5_SCENARIOS = {
  defavorable: { libelle: "défavorable", rendementReelPct: 0 },
  median: { libelle: "médian", rendementReelPct: 2 },
  favorable: { libelle: "favorable", rendementReelPct: 4 },
  ageDepart: 65, // lu dans CAPITAL_COMPLEMENT.ageDepart
  dureeRetraiteAnnees: 25, // lu dans CAPITAL_COMPLEMENT.dureeRetraiteAnnees
  complementsMensuelsVisesEur: [500, 1000], // en euros constants (pouvoir d'achat d'aujourd'hui)
  ages: [30, 40, 50, 55],
  fraisAnnuelsComparaisonPct: { faibles: 0.5, moyens: 1.5, eleves: 2.5 }, // illustration de l'effet des frais (cf. FRAIS_TYPES)
  rendementBrutFraisPct: 5, // rendement brut annuel (hors inflation) pour l'illustration des frais, = ILLUSTRATIF.tauxDynamique
  inflationPct: 2, // = RENDEMENTS.inflationLongTerme.moyen
  versementMensuelRef: 300, // = SIMU_DEFAUTS.versementMensuel
  maj: "décembre 2026",
  source: "hypothèses d'illustration pédagogique (décembre 2026) ; jamais une projection ni une promesse", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Calendrier d'actualité (dates confirmées uniquement).
export const V5_CALENDRIER = {
  presidentiellePremierTour: "18 avril 2027",
  presidentielleSecondTour: "2 mai 2027",
  corRapportAnnuel: "juin de chaque année (2026 : 11 juin)",
  csrAvis: "juillet de chaque année (2026 : 9 juillet)",
  per: "statistiques PER du Trésor : début juin (2026 : 5 juin)",
  plfss: "dépôt début octobre, vote fin d'année, décision du Conseil constitutionnel fin décembre",
  maj: "décembre 2026",
  source: "Service-Public.gouv.fr (dates de l'élection) ; COR ; DG Trésor ; DSS", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ============================================================
// V5 danger : variantes COR 2070 (décembre 2026). Source : synthèse du rapport annuel du COR de juin 2026.
// ============================================================
export const V5_DANGER_COR_VARIANTES = {
  depenses2070PibPct: { productivite04: 16.1, productivite07: 15.3, productivite10: 14.5 }, // dépenses de retraite en % du PIB en 2070
  maj: "décembre 2026",
  source: "COR, rapport annuel de juin 2026, synthèse (sensibilité à la productivité horaire du travail)", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Pilier « retraite par capitalisation » (décembre 2026) : paramètres d'illustration
// propres au guide complet. Les rendements, frais et scénarios restent lus dans
// V5_SCENARIOS, FRAIS_TYPES et DECUMULATION.
export const V5_PILIER_ILLUSTRATION = {
  dureeFraisAnnees: 30, // horizon de l'illustration de l'effet des frais (années)
  ageExemple: 40, // âge du cas composite (doit figurer dans V5_SCENARIOS.ages)
  horizonErosionRenteAnnees: 20, // horizon de l'illustration d'une rente non revalorisée (années)
  maj: "décembre 2026",
  source: "hypothèses d'illustration pédagogique (décembre 2026) ; jamais une projection ni une promesse", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 5 · page « capitalisation en France » : décomposition des cotisations supplémentaires 2024 ----
// Décembre 2026. Source : DREES, Les retraités et les retraites, éd. 2026 (vue d'ensemble, tableau 2), lu dans la
// fiche de faits macro ; ordres de grandeur en milliards d'euros de cotisations 2024 — À VÉRIFIER.
export const V5_FRANCE_DETAIL = {
  cotisations2024MdEur: {
    perIndividuel: 10.1,
    perCollectifEtPerco: 4.2,
    perObligatoireEtArt82et83: 4.4,
    perp: 0.7,
    madelin: 0.6,
    art39: 1.3,
  },
  maj: "décembre 2026",
  source: "DREES, Les retraités et les retraites, éd. 2026, tableau 2 — décomposition relevée dans la fiche de faits macro (lecture du tableau), à relire avant toute reprise isolée", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 5 · page « plan pas à pas » : exemple d'un plan composite sur 20 ans (décembre 2026) ----
// Versements mensuels en euros constants (pouvoir d'achat d'aujourd'hui), répartis entre quatre enveloppes.
// Purement illustratif, ce n'est pas une répartition recommandée. Les rendements viennent de V5_SCENARIOS
// (réels, nets de frais) ; les frais courants affichés viennent de FRAIS_TYPES ; la TMI de SIMU_DEFAUTS.
export const V5_PLAN_EXEMPLE = {
  horizonAnnees: 20, // durée de versement de l'exemple (âge de départ de l'épargne = ageDepart - horizon)
  versementsMensuels: { per: 200, assuranceVie: 150, pea: 150, immobilier: 100 }, // €/mois, en euros constants
  precautionMois: { min: 3, max: 6 }, // mois de dépenses courantes en épargne disponible : usage courant des conseillers, pas une règle légale
  decouvertTardAnnees: 10, // horizon de l'illustration « on commence à 55 ans »
  departTotAnnees: 35, // horizon de l'illustration « on commence à 30 ans »
  maj: "décembre 2026",
  source: "hypothèses d'illustration pédagogique (décembre 2026) ; jamais une projection ni une recommandation de répartition", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// Ratio cotisants/retraités publié par le COR (RA 2026, partie 2, fig. 2.3), scénario de référence.
export const V5_COR_RATIO_COTISANTS = { 2002: 2.1, 2025: 1.8, 2070: 1.3 };

// ---- Vague 5 · relecture : LMNP (BIC) et fin de commercialisation des anciens produits (décembre 2026) ----
// Prélèvements sociaux sur les revenus de location meublée non professionnelle (BIC) : 18,6 % depuis 2026.
// Ne pas lire FISCALITE.prelevementsSociaux.immobilier (17,2 %) pour la LMNP : cette clé ne vaut que pour les
// revenus fonciers (SCPI, location nue) et les plus-values immobilières.
export const V5_LMNP_PS = {
  lmnpBicPct: 18.6,
  revenusFonciersPct: 17.2,
  source: "service-public.gouv.fr, fiche F2329 (prélèvements sociaux, vérifiée le 30 juin 2026) : 18,6 % sur la location meublée non professionnelle, 17,2 % sur les revenus fonciers", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  maj: "décembre 2026",
};

// PERP, contrats Madelin, Perco et contrats art. 83 : plus commercialisés depuis le 1er octobre 2020 (loi PACTE) ;
// contrats existants maintenus, transfert vers un PER possible.
export const V5_ANCIENS_PRODUITS = {
  finCommercialisation: "1er octobre 2020",
  source: "service-public.gouv.fr (actualité « Épargne retraite : PERP, contrat Madelin, Perco... ne sont plus commercialisés depuis le 1er octobre 2020 ») ; loi PACTE du 22 mai 2019", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  maj: "décembre 2026",
};

// RAFP : en dessous de ce nombre de points, les droits sont versés en capital et non en rente (RAFP, RA 2025).
export const V5_RAFP = { seuilPointsCapital: 5125 };

// Autres pays de l'OCDE dont les actifs de retraite dépassent 100 % du PIB (PAG 2025, tableau 9.2).
export const V5_PAYS_AUTRES = { islandeActifsPibPct: 191.3, suisseActifsPibPct: 166.9, canadaActifsPibPct: 157.9, etatsUnisActifsPibPct: 153.3, ocdeMedianeSousPct: 26 };

// ---- Vague 5 · relecture : date de fin de commercialisation des anciens produits (PERP, Madelin, art. 83, Perco) ----
// Service-Public F34982 (vérifiée le 12 octobre 2026) : fin de commercialisation des PERP et Madelin et fin de mise en place des Perco au 1er octobre 2020.
export const V5_FIN_ANCIENS_PRODUITS = {
  date: "1er octobre 2020",
  maj: "décembre 2026",
  source: "service-public.gouv.fr, fiche F34982 (vérifiée le 12 octobre 2026)",
};

// ---- Vague 6 « Big 5 » (coûts, problèmes, comparatifs, avis, meilleurs) — décembre 2026 ----
// Socle commun des exemples chiffrés. Hypothèses d'illustration pédagogique, jamais des projections :
// TOUTES les valeurs sont À VÉRIFIER (Fabienne) avant publication. Les blocs propres à chaque page
// sont ajoutés plus bas, préfixés V6_<SUJET>.
export const V6_BIG5 = {
  publie: { iso: "2026-12-01", affiche: "1er décembre 2026" }, // date de publication des pages Big 5
  modifie: { iso: "2026-12-01", affiche: "1er décembre 2026" },
  maj: "décembre 2026",
  versementMensuel: 300, // versement mensuel type des exemples (€) — lu aussi dans SIMU_DEFAUTS.versementMensuel
  dureeAnnees: 20, // horizon type d'un plan de capitalisation (années)
  horizonsAnnees: [10, 20, 30], // horizons comparés dans les grilles (années)
  rendementBrutIllustratif: 4.0, // rendement annuel brut de frais, hypothèse d'école, NON une prévision (% ; = SIMU_DEFAUTS.rendementAnnuel)
  rendementsGrille: [2.0, 4.0, 6.0], // grille de sensibilité du rendement brut annuel (%)
  fraisAnnuelsGrille: [0.3, 0.8, 1.5, 2.5], // frais annuels totaux comparés (% de l'encours) : type ETF en ligne → contrat bancaire cher
  inflationIllustrative: 2.0, // % par an, cible BCE (lu dans RENDEMENTS.inflationLongTerme)
  renteCiblesGrille: [500, 1000, 1500, 2000], // rentes mensuelles complémentaires visées (€/mois), illustratif
  dureeRetraiteAnnees: 25, // durée de décaissement de l'exemple (années)
  source:
    "hypothèses d'illustration pédagogique (décembre 2026) ; fourchettes de frais et de rendement lues dans FRAIS_TYPES, RENDEMENTS et SIMU_DEFAUTS; aucune projection de rendement", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 « Big 5 » — pages « avis » (décembre 2026) : PER, assurance-vie, fonds en euros / ETF monde / SCPI ----
// Chiffres d'adoption du PER lus dans la publication de la DG Trésor du 5 juin 2026 (encours au 31 décembre 2025).
// Exemples = illustrations composites, jamais des projections ; TOUT est À VÉRIFIER (Fabienne) avant publication.
export const V6_AVIS_PER = {
  encoursMdEur: 150.4, // encours total des PER au 31 décembre 2025 (Md€)
  encoursPerIndividuelMdEur: 88.5, // dont PER individuel (Md€)
  titulairesMillions: 12.9, // nombre de titulaires de PER (millions)
  datePublication: "5 juin 2026", // date de la publication de la DG Trésor
  dateEncours: "31 décembre 2025",
  versementMensuel: 300, // € par mois, lu dans V6_BIG5.versementMensuel
  dureeAnnees: 20,
  rendementBrutPct: 4.0, // hypothèse d'école avant frais, non une prévision
  fraisAnnuelsPct: 0.8, // frais annuels totaux de l'exemple (lu dans SIMU_DEFAUTS.fraisAnnuels)
  tmiEntreePct: 30,
  tmiSortieBassePct: 11,
  tmiSortieHautePct: 30,
  maj: "décembre 2026",
  source:
    "DG Trésor, « Le PER franchit le cap des 150 milliards d'euros d'encours », 5 juin 2026 (encours 150,4 Md€ au 31 décembre 2025 ; 12,9 millions de titulaires) ; exemple chiffré : hypothèses d'illustration pédagogique", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V6_AVIS_AV = {
  versementMensuel: 300,
  dureeAnnees: 20,
  rendementBrutPct: 4.0,
  fraisAnnuelsPct: 0.8,
  partFondsEurosPct: 40, // part en fonds en euros du contrat composite de l'exemple (%)
  rendementFondsEurosPct: 2.6, // lu dans RENDEMENTS.fondsEuros.moyen (net de frais de gestion du contrat)
  rendementUcPct: 6.0, // hypothèse d'école, entre RENDEMENTS.ucActionsLongTerme.min et .max, avant frais
  maj: "décembre 2026",
  source: "hypothèses d'illustration pédagogique (décembre 2026) ; rendements lus dans RENDEMENTS, fiscalité lue dans FISCALITE et AV_RACHAT; aucune projection", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

export const V6_AVIS_CLASSES = {
  versementMensuel: 300,
  dureeAnnees: 20,
  repartition: { fondsEuros: 50, etfMonde: 30, scpi: 20 }, // répartition COMPOSITE NON RECOMMANDÉE, pour illustrer le calcul (%)
  fraisEtfPct: 0.3, // frais courants d'un ETF type (lu dans FRAIS_TYPES.etf.fraisCourants)
  maj: "décembre 2026",
  source: "hypothèses d'illustration pédagogique (décembre 2026) ; rendements lus dans RENDEMENTS (fondsEuros, ucActionsLongTerme, scpi) et frais dans FRAIS_TYPES — ordres de grandeur; non garanti", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 · lettre e : « meilleures façons de capitaliser selon son profil » — décembre 2026 ----
// Cinq profils COMPOSITES (sans lien avec une personne réelle). Hypothèses d'illustration pédagogique,
// jamais des recommandations d'allocation ni des projections — À VÉRIFIER (Fabienne).
// Revenus = nets imposables annuels (servent au seul calcul du plafond de déduction PER d'un salarié).
// « repartition » = part du versement mensuel total (%), somme = 100.
export const V6_MEILLEURES = {
  maj: "décembre 2026",
  fraisMoyenIllustratifPct: 0.8, // frais annuels totaux moyens retenus (= V6_BIG5.fraisAnnuelsGrille[1])
  profils: [
    { id: "cadre", libelle: "Cadre de 45 ans, TMI élevée", age: 45, tmi: 41, ageDepart: 65, revenuNetImposable: 90000, versementMensuel: 700, capitalInitial: 0, repartition: { per: 40, av: 30, pea: 30 } },
    { id: "fonctionnaire", libelle: "Fonctionnaire de 50 ans", age: 50, tmi: 30, ageDepart: 62, revenuNetImposable: 48000, versementMensuel: 500, capitalInitial: 0, repartition: { per: 40, av: 40, pea: 20 } },
    { id: "independant", libelle: "Indépendant de 42 ans", age: 42, tmi: 30, ageDepart: 65, revenuNetImposable: 0, versementMensuel: 600, capitalInitial: 0, repartition: { per: 50, av: 30, pea: 20 } },
    { id: "proche", libelle: "Salarié de 58 ans proche du départ", age: 58, tmi: 30, ageDepart: 64, revenuNetImposable: 70000, versementMensuel: 800, capitalInitial: 80000, repartition: { per: 30, av: 50, pea: 20 } },
    { id: "couple", libelle: "Couple de 52 ans avec résidence principale", age: 52, tmi: 30, ageDepart: 64, revenuNetImposable: 80000, versementMensuel: 700, capitalInitial: 60000, repartition: { per: 30, av: 40, pea: 30 } },
  ],
  partActionsProcheDepartPct: 40, // part du capital exposée aux marchés dans l'exemple de séquence défavorable du profil proche du départ (%)
  source: "hypothèses d'illustration pédagogique (décembre 2026) ; frais lus dans V6_BIG5 et FRAIS_TYPES, rendements dans V6_BIG5 et RENDEMENTS, plafond PER dans PER_PLAFOND; aucune projection de rendement", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 · lettre e : « grille de notation PER, assurance-vie, courtier PEA, SCPI » — décembre 2026 ----
// Notation de DEUX contrats FICTIFS d'assurance-vie (« contrat A », « contrat B »), construits
// à l'intérieur des fourchettes de FRAIS_TYPES : ils ne décrivent aucun contrat réel.
// Barème : vert = 100 % des points du critère, orange = 50 %, rouge = 0 — convention de la grille, À VÉRIFIER.
// Valeurs des frais en % ; « niveaux » = couleur retenue pour chaque critère (ordre = critères de la grille AV).
export const V6_GRILLE = {
  maj: "décembre 2026",
  pointsOrange: 50, // part des points accordée pour un critère orange (%)
  contratA: { entreePct: 2.0, gestionPct: 0.9, supportsPct: 1.8, niveauxQualitatifs: ["orange", "orange", "vert", "vert", "orange"] },
  contratB: { entreePct: 0, gestionPct: 0.5, supportsPct: 0.3, niveauxQualitatifs: ["orange", "vert", "vert", "orange", "vert"] },
  // ordre des critères qualitatifs : étendue des supports, clarté documentaire, solidité de l'assureur, options de sortie, absence de pièges
  versementMensuel: 300, // = V6_BIG5.versementMensuel
  dureeAnnees: 20, // = V6_BIG5.dureeAnnees
  source: "contrats fictifs construits dans les fourchettes de FRAIS_TYPES (grilles tarifaires publiques, ordres de grandeur) — hypothèses d'illustration pédagogique", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 · « Combien coûte une retraite par capitalisation » (décembre 2026) ----
// Paramètres propres à la page de coût global. Les frais des deux montages sont les MILIEUX des
// fourchettes de FRAIS_TYPES ; versement, durée et rendement brut viennent de V6_BIG5. Illustration
// pédagogique, jamais une projection — TOUTES les valeurs sont À VÉRIFIER.
export const V6_COUT_CAPI = {
  retrocessionHypothesePct: 0.75, // rétrocession annuelle retenue (milieu de CONSEIL.retrocessionAnnuelleTypique, % de l'encours)
  intervalleMiseAJourAns: 5, // honoraires : un bilan initial puis une mise à jour tous les 5 ans (hypothèse d'école)
  bilanMiseAJourEuros: 500, // coût d'une mise à jour = bas de CONSEIL.honorairesBilanPatrimonial (€)
  gainsAbattementUnAn: true, // rachat total en une seule année : un seul abattement annuel de l'assurance-vie utilisé
  maj: "décembre 2026",
  source:
    "milieux des fourchettes de FRAIS_TYPES et CONSEIL (ordres de grandeur ; fiscalité lue dans FISCALITE et AV_RACHAT ; hypothèses d'illustration pédagogique (décembre 2026), aucune projection de rendement", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 · « Frais de gestion : effet sur 20 ans » (décembre 2026) ----
export const V6_FRAIS20 = {
  baisseMarchePct: 20, // baisse de marché illustrative après laquelle un épargnant vend (%) — hypothèse, non un historique
  capitalVendu: 60000, // capital concerné par la vente de l'exemple (€)
  retrocessionConseilPct: 0.75, // coût annuel d'un conseil rémunéré à l'encours (milieu de CONSEIL.retrocessionAnnuelleTypique, %)
  maj: "décembre 2026",
  source: "hypothèses d'illustration pédagogique (décembre 2026) ; fourchettes de frais lues dans FRAIS_TYPES et CONSEIL; aucune projection de rendement", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 · « Les 7 erreurs d'un plan de capitalisation » (décembre 2026) ----
// Séquences et montants d'ILLUSTRATION (ni historiques, ni prévisions) — À VÉRIFIER.
export const V6_SEPT_ERREURS = {
  retardAnnees: 10, // années perdues en commençant plus tard (erreur 1)
  sequenceBaisseReprise: [-20, 6, 6, 6], // 1 baisse de 20 % puis 3 années à +6 % : séquence d'école (%)
  rendementLiquiditesVendeur: 1.5, // rendement annuel supposé de l'argent resté sur un support sans risque après la vente (%)
  capitalVendeur: 100000, // capital de départ de l'exemple de vente après baisse (€)
  concentration: { capital: 100000, partLignePct: 40, baisseLignePct: 50, nbLignesDiversifie: 10 }, // exemple de concentration (€, %)
  fiscaliteGainsRetrait: 40000, // gains d'un rachat d'assurance-vie, avant / après 8 ans (€)
  reserve: { besoinImprevu: 15000, baisseMarchePct: 20 }, // besoin de trésorerie imprévu pendant une baisse (€, %)
  maj: "décembre 2026",
  source: "hypothèses d'illustration pédagogique (décembre 2026) ; taux et seuils fiscaux lus dans FISCALITE, AV_RACHAT et TRANSMISSION ; rendements lus dans RENDEMENTS et SIMU_DEFAUTS; aucune projection de rendement", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 (lettre b) — « Inconvénients de la retraite par capitalisation » (décembre 2026) ----
// Hypothèses d'illustration pédagogique, jamais des projections. Taux/frais lus dans V6_BIG5,
// SIMU_DEFAUTS, DECUMULATION et RENDEMENTS. À VÉRIFIER (Fabienne).
export const V6_INCONVENIENTS = {
  maj: "décembre 2026",
  horizonsLongeviteAnnees: [25, 30, 35], // durées de retraite comparées (années)
  revenuNetMensuelExemple: 3000, // revenu net mensuel d'un foyer composite, pour exprimer l'effort d'épargne (€)
  perAgeMinimumOuvertureFlexible: "âge légal de départ (sorties anticipées limitées aux cas prévus par la loi)", // formule sans chiffre
  source:
    "hypothèses d'illustration pédagogique (décembre 2026) ; rendements et frais lus dans V6_BIG5, SIMU_DEFAUTS, DECUMULATION et FRAIS_TYPES — ordres de grandeur; aucune projection de rendement", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 (lettre b) — « Krach juste avant la retraite : que faire ? » (décembre 2026) ----
// Baisses d'actions HYPOTHÉTIQUES (scénarios de sensibilité), non historiques. Séquences de
// rendements du décaissement lues dans RETRAIT_CAPITAL. À VÉRIFIER (Fabienne).
export const V6_KRACH = {
  maj: "décembre 2026",
  dureePlanAnnees: 30, // durée de constitution de l'exemple (années)
  baissesPct: [20, 35, 50], // baisses hypothétiques du capital investi en actions (%), scénarios de sensibilité
  anneesDuKrach: [1, 15, 30], // année de constitution à la fin de laquelle la baisse survient (30 = dernière année)
  partsActionsDesensibilisation: [100, 60, 30], // part du capital en actions avant la retraite (%) : la poche restante est supposée stable (fonds en euros)
  anneesReserveGrille: [2, 3, 5], // réserve de liquidité exprimée en années de retraits
  retraitReduitPct: 20, // réduction temporaire des retraits dans l'exemple de retraits flexibles (%)
  anneesRetraitReduit: 3, // durée de cette réduction (années)
  source:
    "hypothèses d'illustration pédagogique (décembre 2026) ; rendements lus dans V6_BIG5 et SIMU_DEFAUTS ; séquences et capital de retrait lus dans RETRAIT_CAPITAL ; aucune baisse présentée comme historique ni comme prévision", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 (lettre b) — « Capitaliser : immobilier ou bourse ? » (décembre 2026) ----
// Cas composite à capital égal (100 000 € au départ, 20 ans). Taux de marché lus dans RENDEMENTS,
// FRAIS_TYPES, V3_IMM_COMPARATIF et IMMO ; fiscalité lue dans FISCALITE et IMMO.scpiFiscalite.
// Simplifications assumées : pas de frais de revente, pas de travaux lourds, TMI constante. À VÉRIFIER.
export const V6_IMMOBOURSE = {
  maj: "décembre 2026",
  capitalInitial: 100000, // € disponibles au départ, identiques dans les trois cas
  dureeAnnees: 20, // = V6_BIG5.dureeAnnees
  tmi: 30, // tranche marginale d'imposition supposée, constante (%) — lue aussi dans V3_IMM_COMPARATIF.tmi
  bourse: {
    rendementsBrutsGrille: [3.0, 5.0, 7.0], // défavorable / médian / favorable (%) ; médian = ILLUSTRATIF.tauxDynamique
    fraisEtfPct: 0.4, // haut de FRAIS_TYPES.etf.fraisCourants (%)
    fraisContratPct: 0.6, // haut de FRAIS_TYPES.contratInternet.gestionAnnuelle (%)
  },
  scpi: {
    tauxDistribution: 4.5, // % du prix de souscription (V3_IMM_COMPARATIF.scpi.tauxDistribution)
    fraisSouscriptionPct: 10, // % (V3_IMM_COMPARATIF.scpi.fraisSouscriptionPct)
    variationPrixPartGrille: [-15, 0, 5], // variation du prix de part sur la période : défavorable / médian / favorable (%)
  },
  direct: {
    rendementBrut: 4.0, // % du prix du bien (RENDEMENTS.locatifDirect.moyen)
    fraisNotairePct: 7.5, // % (milieu de FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien)
    moisVacanceParAn: 1, // mois de loyers perdus par an (vacance, impayés)
    chargesNonRecuperablesPct: 20, // % des loyers encaissés (taxe foncière, copropriété non récupérable, assurance, entretien)
    gestionDelegueePct: 7, // % des loyers (milieu de FRAIS_TYPES.immobilierLocatif.fraisGestionLocative)
    revalorisationGrillePct: [0, 2, 3], // évolution annuelle du prix du bien : défavorable / médian / favorable (%)
    credit: { montant: 100000, taux: 3.5, dureeAnnees: 20, baisseValeurPct: 10 }, // exemple de levier (hors assurance emprunteur)
  },
  tauxReinvestissementRevenus: 2.6, // % : revenus nets réinvestis en fonds en euros (RENDEMENTS.fondsEuros.moyen)
  source:
    "hypothèses d'illustration pédagogique (décembre 2026), dans les fourchettes de RENDEMENTS, FRAIS_TYPES, IMMO et V3_IMM_COMPARATIF ; plus-values immobilières : abattements de IMMO.scpiFiscalite (service-public.gouv.fr, fiche F10864) ; prélèvements sociaux : FISCALITE ; aucune projection", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 · lettre c · « matrice de décision PER / assurance-vie / PEA / SCPI » — décembre 2026 ----
// Bloc daté décembre 2026 — TOUT est À VÉRIFIER (par Fabienne). Quatre cas composites purement illustratifs
// (sans lien avec un cas réel), répartition illustrative NON recommandée. Les montants mensuels sont par enveloppe (€) ;
// le rendement brut et les frais sont ceux du socle V6_BIG5 (identiques pour toutes les enveloppes pour isoler l'effet fiscal).
export const V6_MATRICE = {
  tauxBrutPct: 4.0, // = V6_BIG5.rendementBrutIllustratif (hypothèse d'école, non une prévision)
  fraisPct: 0.8, // = V6_BIG5.fraisAnnuelsGrille[1], frais annuels totaux de l'exemple
  tmiSortiePerHypothese: 11, // = SIMU_DEFAUTS.tmiRetraite
  gainsBaseSortie: 5000, // gains de la comparaison de fiscalité de sortie, identique pour chaque enveloppe (€)
  tmiComparaisonSortie: 30, // TMI de la comparaison de sortie (%), lue dans FISCALITE.tmiOptions
  scpiFraisEntreePct: 10, // milieu de la fourchette FRAIS_TYPES.scpiEntree (8 à 12 %) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  scpiDistributionPct: 4.7, // = RENDEMENTS.scpi.moyen, taux de distribution non garanti // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  cas: [
    { id: "cadre", libelle: "Cadre du privé, 48 ans", age: 48, tmi: 41, revenuNetImposable: 95000, versements: { per: 350, av: 210, pea: 140 }, capitalInitial: { av: 0, scpi: 0 }, ageDepart: 64 },
    { id: "fonctionnaire", libelle: "Fonctionnaire, 52 ans", age: 52, tmi: 30, revenuNetImposable: 52000, versements: { per: 120, av: 160, pea: 120 }, capitalInitial: { av: 0, scpi: 0 }, ageDepart: 64 },
    { id: "couple", libelle: "Salarié en couple, 50 ans, souhait de transmission", age: 50, tmi: 30, revenuNetImposable: 60000, versements: { per: 100, av: 300, pea: 100 }, capitalInitial: { av: 0, scpi: 20000 }, ageDepart: 64 },
    { id: "proche", libelle: "Salarié de 58 ans à six ans du départ", age: 58, tmi: 30, revenuNetImposable: 55000, versements: { per: 100, av: 350, pea: 50 }, capitalInitial: { av: 80000, scpi: 0 }, ageDepart: 64 },
  ],
  maj: "décembre 2026",
  source:
    "hypothèses d'illustration pédagogique (décembre 2026) ; barèmes lus dans FISCALITE, AV_RACHAT, PER_PLAFOND ; frais lus dans FRAIS_TYPES ; taux SCPI : ordre de grandeur; aucune projection de rendement ni recommandation d'allocation", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 6 Big 5 · lettre c · « capitalisation individuelle, collective, fonds de pension » — décembre 2026 ----
// Bloc daté décembre 2026 — TOUT est À VÉRIFIER (par Fabienne).
export const V6_COLLECTIF = {
  // Règles du PER d'entreprise collectif lues dans la fiche service-public.gouv.fr F34982 (consultée le 1er décembre 2026)
  abondementMultipleMax: 3, // l'abondement ne peut dépasser 3 fois le versement du salarié // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  abondementPlafondAnnuel: 7690, // et ne peut dépasser ce montant annuel (€) (millésime à confirmer) // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  ancienneteMaxMois: 3, // ancienneté maximale exigible pour adhérer (mois)
  transfertEnPosteTousLesAns: 3, // transfert pendant la présence dans l'entreprise : une fois tous les 3 ans
  transfertObligatoireDelaiMois: 3, // PER obligatoire : transfert possible à la fin de l'obligation d'adhérer, délai max (mois)
  transfertIndividuelGratuitApresAns: 5, // PER individuel : transfert gratuit après 5 ans de détention
  transfertIndividuelFraisMaxPct: 1, // sinon frais plafonnés à 1 % de l'épargne accumulée (%)
  // Exemple d'abondement (composite, sans lien avec un cas réel)
  versementSalarieMensuel: 100, // versement volontaire du salarié (€/mois)
  abondementTauxPct: 100, // abondement hypothétique prévu par le règlement du plan (% du versement)
  dureeAnnees: 20, // durée de l'exemple principal (années)
  tauxBrutPct: 4.0, // rendement brut d'école (= V6_BIG5.rendementBrutIllustratif)
  fraisIndividuelPct: 0.8, // frais annuels totaux du PER individuel de l'exemple (%)
  fraisCollectifBasPct: 0.8, // frais annuels du plan collectif, hypothèse basse (%)
  fraisCollectifHautPct: 3.0, // frais annuels du plan collectif, hypothèse haute (= ILLUSTRATIF.fraisFondsEpargneSalariale) — ordre de grandeur // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
  grilleVersementMensuel: 150, // versement mensuel de la grille d'abondement (€)
  grilleTauxAbondementPct: [0, 50, 100, 200], // taux d'abondement comparés (%)
  grilleDureeAnnees: 15,
  // RAFP — ERAFP, rapport annuel 2025 (lu en décembre 2026)
  rafp: {
    actifsMdEur: 53.6, // actifs au 31 décembre 2025 (Md€)
    cotisantsMillions: 4.4, // agents cotisants (millions)
    employeurs: 43000, // employeurs publics cotisants
    tauxCotisationPct: 10, // taux global sur l'assiette, réparti à parts égales (5 % employeur, 5 % agent)
    plafondAssietteSurTraitementPct: 20, // assiette (primes et rémunérations accessoires) cotisée jusqu'à 20 % du traitement indiciaire brut
    valeurAcquisitionPoint2025: 1.4394, // € ; 143,94 € de cotisations = 100 points
    valeurServicePoint2025: 0.05593, // € de rente annuelle par point
    renteMoyenneLiquidee2025: 536, // rente annuelle moyenne liquidée en 2025 (€)
    seuilPointsCapital: 5125, // à partir de ce nombre de points : rente ; en dessous : capital
    tauxRendementInterne: 4.7, // % annualisé depuis la création (8,6 % en 2025)
    membresConseil: 19,
    traitementIndiciaireExemple: 36000, // traitement indiciaire brut annuel de l'exemple (€) — hypothèse d'école
    partPrimesExemplePct: 25, // = CADRE_FONCTIONNAIRE.partPrimesExemple
    anneesExemple: 30,
  },
  // OCDE — Pensions Outlook 2026 (lu en décembre 2026)
  ocde: {
    actifsBillionsUsd: 78, // actifs de retraite fin 2025 (milliers de milliards de dollars)
    reservesPublicRepartitionBillionsUsd: 7.3,
    partPibPct: 106,
    pays100pct: 8, // pays de l'OCDE au-dessus de 100 % du PIB
    pays20pct: 17, // pays de l'OCDE sous 20 % du PIB
    pays20a50: 9,
    nbPaysOcde: 38,
  },
  maj: "décembre 2026",
  source:
    "service-public.gouv.fr, fiche F34982 (types de PER, abondement, sorties, transferts) ; ERAFP, rapport annuel 2025 ; OCDE, Pensions Outlook 2026 ; FRPS : ordonnance n° 2017-484 du 6 avril 2017 et Code des assurances, titre VIII (L381-1 s.), Légifrance non testable par robot; exemples = hypothèses d'illustration pédagogique (décembre 2026), jamais des projections", // À VÉRIFIER (marqueur interne, voir docs/a-verifier-fabienne.md)
};

// ---- Vague 7 B « Protéger son épargne » (décembre 2026) ----
// Sources : FGDR (garantiedesdepots.fr), FGAP (fgap.fr), AMF, Service-Public, INSEE, ACPR (analyse du
// 30 juin 2026, lue hors curl : l'ACPR renvoie 403 aux robots). Consultation : 5 décembre 2026.
// Les montants de garantie n'affichent pas de date d'entrée en vigueur sur les sites officiels :
// toujours écrire « selon les sites du FGDR / du FGAP consultés en décembre 2026 ».
export const V7_PROTEGER = {
  maj: "5 décembre 2026",
  // Garantie des dépôts (FGDR)
  depotsPlafond: 100000, // par client et par établissement (€)
  depotsDelaiJoursOuvrables: 7, // à compter de l'indisponibilité des dépôts
  depotsTemporairesMois: 3, // dépôts reçus moins de 3 mois avant la défaillance (vente du logement, héritage…)
  depotsTemporairesMax: 500000, // relèvement jusqu'à ce montant, par événement (€)
  // Garantie des titres (FGDR)
  titresPlafond: 70000, // par client et par établissement (€)
  titresEspecesEntrepriseInvestissement: 70000, // espèces du compte-titres chez une entreprise d'investissement (€) ; chez une banque, elles comptent dans les 100 000 € des dépôts
  titresDelaiMois: 2, // à compter de l'établissement de l'éligibilité et du montant
  sgpPlafond: 20000, // sociétés de gestion de portefeuille, par client (€) — non utilisé dans les exemples
  // Garantie des assurances de personnes (FGAP)
  fgapPlafond: 70000, // par personne et par assureur défaillant, tous contrats confondus (€)
  fgapPlafondRentes: 90000, // rentes d'incapacité/invalidité et certaines rentes de contrats décès (€)
  fgapDelaiMois: 2, // versement au liquidateur après réception de sa demande
  // Marchés et taux
  fondsEurosRendement2025: 2.63, // rendement moyen des fonds en euros 2025, net de frais de gestion, avant impôts (%) — ACPR, 30 juin 2026
  fondsEurosTauxServi2025FA: 2.6, // taux servi 2025 selon France Assureurs (%)
  ucPartProvisions2025: 32, // part des UC dans les provisions mathématiques fin 2025 (%) — France Assureurs
  inflation: { 2024: 2.0, 2025: 0.9, octobre2026: 3.4, novembre2026Provisoire: 2.9 }, // IPC, glissement annuel (%) ; moyenne annuelle pour 2024 et 2025
  livretATaux: 1.7, // du 1er août 2026 au 31 janvier 2027 (%)
  livretAPlafond: 22950, // €
  lepTaux: 2.5, // % (inchangé depuis le 1er février 2026)
  celTaux: 1.25, // %
  // Fiscalité : valeurs reprises de FISCALITE (PS 18,6 % hors assurance-vie, 17,2 % assurance-vie) — voir FISCALITE.
  // Exemples chiffrés (illustrations pédagogiques, aucun lien avec un cas réel)
  exempleInflation: { capital: 100000, annees: 20, inflationsPct: [1, 2, 3], rendementsNominauxPct: [1.7, 2.63] },
  exempleDiversification: { patrimoine: 250000, banqueUnique: 250000, deuxBanques: [125000, 125000], troisEtablissements: [100000, 100000, 50000] },
  exempleRepartitions: [
    // Libellés neutres (exposition aux marchés) plutôt que « prudent / équilibré / dynamique », pour éviter toute lecture « profil d'investisseur ».
    { nom: "Exposition faible", liquidites: 30, fondsEuros: 50, ucDiversifiees: 15, autres: 5 },
    { nom: "Exposition intermédiaire", liquidites: 15, fondsEuros: 35, ucDiversifiees: 40, autres: 10 },
    { nom: "Exposition élevée", liquidites: 10, fondsEuros: 20, ucDiversifiees: 55, autres: 15 },
  ], // parts en % d'un patrimoine financier : scénarios d'illustration, pas une allocation recommandée
  exempleSecurisation: { capital: 300000, baissePct: 30, partsActionsPct: [70, 50, 30], rendementReelEuros: 0.5, rendementReelActions: 4 }, // %
  exempleBlocage: { encoursAv: 100000, rachatDemande: 20000 }, // €
  // PLF 2027 art. 6 (statut au 5 décembre 2026 : volet recettes rejeté à l'Assemblée le 4 novembre 2026 ; selon la presse spécialisée, art. 6 amendé puis première partie adoptés par le Sénat les 25 et 29 novembre 2026 ; vote sur l'ensemble prévu le 9 décembre 2026 ; rien d'adopté définitivement) — source presse spécialisée, À VÉRIFIER
  plf2027Statut: "au 5 décembre 2026, le volet recettes du projet de loi de finances pour 2027 n'est pas définitivement adopté",
  sources: {
    fgdrDepots: { label: "FGDR — Comptes et livrets bancaires : quelles sont mes garanties ?", url: "https://www.garantiedesdepots.fr/fr/connaitre-mes-garanties/je-detiens-des-comptes-et-des-livrets-bancaires-quelles-sont-mes-garanties" },
    fgdrTitres: { label: "FGDR — Je possède des titres : quelles sont mes garanties ?", url: "https://www.garantiedesdepots.fr/fr/connaitre-mes-garanties/je-possede-des-titres" },
    fgdrProcedure: { label: "FGDR — La procédure d'indemnisation", url: "https://www.garantiedesdepots.fr/fr/connaitre-la-procedure-dindemnisation" },
    fgdrTitresProcedure: { label: "FGDR — Procédure d'indemnisation des titres", url: "https://www.garantiedesdepots.fr/fr/connaitre-la-procedure-dindemnisation/je-possede-des-titres-procedure-dindemnisation" },
    fgdrAccueil: { label: "Fonds de garantie des dépôts et de résolution (FGDR)", url: "https://www.garantiedesdepots.fr" },
    fgapAccueil: { label: "Fonds de garantie des assurances de personnes (FGAP)", url: "https://www.fgap.fr/" },
    fgapFaq: { label: "FGAP — Questions fréquentes", url: "https://www.fgap.fr/?page_id=69" },
    amfTitres: { label: "AMF — Mes titres sont-ils protégés en cas de faillite de mon intermédiaire financier ?", url: "https://www.amf-france.org/fr/mes-titres-sont-ils-proteges-en-cas-de-faillite-de-mon-intermediaire-financier-0" },
    amfEpargnants: { label: "AMF — Espace épargnants", url: "https://www.amf-france.org/fr/espace-epargnants" },
    spAv: { label: "Service-Public.gouv.fr — Assurance-vie : fonctionnement, fiche F15274", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15274" },
    spAvRachat: { label: "Service-Public.gouv.fr — Assurance-vie : imposition des rachats, fiche F22414", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" },
    spLivretA: { label: "Service-Public.gouv.fr — Livret A : plafond et taux, fiche F2365", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2365" },
    spTauxRegl: { label: "Service-Public.gouv.fr — Taux des livrets réglementés au 1er août 2026", url: "https://www.service-public.gouv.fr/particuliers/actualites/A15818" },
    inseeIpc2025: { label: "INSEE — Indice des prix à la consommation, décembre 2025", url: "https://www.insee.fr/fr/statistiques/8726461" },
    inseeIpcOct2026: { label: "INSEE — Indice des prix à la consommation, octobre 2026", url: "https://www.insee.fr/fr/statistiques/9131332" },
    inseeIpcNov2026: { label: "INSEE — Indice des prix à la consommation, novembre 2026 (résultat provisoire)", url: "https://www.insee.fr/fr/statistiques/9161375" },
    inseeInflation: { label: "INSEE — L'essentiel sur l'inflation", url: "https://www.insee.fr/fr/statistiques/4268033" },
    franceAssureurs: { label: "France Assureurs — Étude statistique de l'assurance-vie 2025", url: "https://www.franceassureurs.fr/nos-chiffres-cles/assurance-vie/etude-statistique-assurance-vie-2025/" },
    impotsRevenusMobiliers: { label: "impots.gouv.fr — Les revenus mobiliers", url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers" },
    assembleePlf: { label: "Assemblée nationale — Dossier législatif du projet de loi de finances pour 2027", url: "https://www.assemblee-nationale.fr/dyn/17/dossiers/DLR5L17N52100" },
    legifrance: { label: "Légifrance — Codes et textes (Code monétaire et financier, Code des assurances)", url: "https://www.legifrance.gouv.fr/" },
  },
};

// ============================================================
// V8 « pourquoi la capitalisation est vitale » (6 décembre 2026) : repères législatifs de l'historique des réformes.
// Faits de droit stables ; la durée d'assurance exacte par génération n'est volontairement pas chiffrée (cf. V5_LOI).
// ============================================================
export const V8_REFORMES = {
  maj: "6 décembre 2026",
  jalons: [
    { annee: 1993, nom: "réforme dite Balladur (régime général du privé)", contenu: "durée d'assurance requise portée progressivement de 37,5 à 40 ans, salaire de référence calculé sur les 25 meilleures années au lieu de 10, revalorisation des pensions indexée sur les prix" },
    { annee: 2003, nom: "loi dite Fillon", contenu: "alignement de la durée d'assurance des fonctionnaires sur celle du privé (40 ans), principe d'un allongement lié à l'espérance de vie, création de la retraite anticipée pour carrières longues" },
    { annee: 2010, nom: "loi du 9 novembre 2010", contenu: "âge légal d'ouverture des droits relevé de 60 à 62 ans, âge d'annulation automatique de la décote relevé de 65 à 67 ans" },
    { annee: 2014, nom: "loi du 20 janvier 2014", contenu: "allongement progressif de la durée d'assurance requise, jusqu'à 43 ans pour les générations les plus récentes" },
    { annee: 2023, nom: "loi du 14 avril 2023", contenu: "âge légal relevé progressivement de 62 à 64 ans, accélération de l'allongement de la durée d'assurance" },
    { annee: 2026, nom: "loi n° 2025-1403 du 30 décembre 2025 de financement de la sécurité sociale pour 2026, art. 105", contenu: "suspension temporaire de la montée en charge du relèvement de l'âge légal et de la durée d'assurance" },
  ],
  source: "Code de la sécurité sociale ; Service-Public.gouv.fr (fiche F14043) ; L'Assurance retraite ; Direction de la sécurité sociale (LFSS 2026). Repères législatifs : les durées et âges exacts par génération se vérifient sur info-retraite.fr.",
};

// ---- Série « vital » · page taux de remplacement : cas types composites (6 décembre 2026) ----
// Revenus d'activité mensuels illustratifs (composites, sans lien avec un cas réel). La cible de 70 %
// reprend le taux de remplacement net OCDE de la France (V5_PAYS) comme simple repère d'illustration,
// non comme objectif recommandé. Horizons d'épargne en années.
export const V8_REMPLACEMENT_CAS = {
  revenusMensuelsEur: [2000, 3000, 4500],
  cibleRemplacementPct: 70,
  horizonsEpargneAnnees: [10, 20, 30],
  maj: "6 décembre 2026",
  source: "hypothèses d'illustration pédagogique (6 décembre 2026) ; ratio pension moyenne / revenu d'activité moyen : COR, rapport annuel de juin 2026 ; repère de 70 % : OCDE, Pensions at a Glance 2025",
};

// ============================================================
// V8 « réformes » (6 décembre 2026) : âges légaux repères, coût de la suspension 2026-2027, paramètres d'illustration.
// ============================================================
export const V8_REFORMES_REPERES = {
  ageLegal: { avant2010: 60, apres2010: 62, cibleLoi2023: 64 }, // âge légal d'ouverture des droits, en années
  coutSuspensionMdEur: { 2026: 0.3, 2027: 1.9 }, // coût annoncé de l'article 105 de la LFSS 2026, en Md€ (Direction de la sécurité sociale)
  exempleDecalageAnnees: 2, // illustration : un départ décalé de 2 ans (écart entre 62 et 64 ans)
  exempleHorizonEpargneAnnees: 20, // illustration : horizon d'épargne avant le départ
  maj: "6 décembre 2026",
  source: "Direction de la sécurité sociale (evaluation.securite-sociale.fr, suspension de la réforme, LFSS 2026) ; Service-Public.gouv.fr (âge légal de départ) ; paramètres d'illustration pédagogique, jamais une projection",
};

// ============================================================
// V8 « longévité » (6 décembre 2026) : paramètres d'illustration de la page espérance de vie et retraite longue.
// Durées de retraite financées et rentes visées : hypothèses pédagogiques, pas des prévisions de durée de vie.
// ============================================================
export const V8_LONGEVITE_DUREES = {
  dureesAnnees: [20, 25, 30, 35], // durées de retraite financées comparées (années)
  renteMensuelleCibleEur: 1000, // revenu mensuel visé, en euros constants
  rendementsReelsPct: [0, 2, 4], // = V5_SCENARIOS (défavorable, médian, favorable)
  horizonsErosionRenteAnnees: [10, 20, 30], // horizons d'érosion d'une rente non indexée
  maj: "6 décembre 2026",
  source: "hypothèses d'illustration pédagogique (6 décembre 2026) ; espérance de vie : INSEE, bilan démographique 2025 (données provisoires) ; âge de départ : COR, rapport de juin 2026 ; jamais une projection ni une promesse",
};

// ============================================================
// V8 « incertitude des droits futurs » (6 décembre 2026) : paramètres d'illustration (hypothèses, pas des prévisions).
// ============================================================
export const V8_INCERTITUDE_ILLUSTRATION = {
  ecartsPensionPct: [5, 10, 15], // écart hypothétique entre la pension attendue et la pension versée (% de la pension moyenne)
  horizonEpargneAnnees: 20, // durée d'épargne du cas composite (années)
  sousIndexationPtParAn: 1, // revalorisation hypothétique inférieure de 1 point à l'inflation, chaque année
  anneesSousIndexation: 20, // durée de cette sous-revalorisation (années)
  maj: "6 décembre 2026",
  source: "hypothèses d'illustration pédagogique (6 décembre 2026), jamais une projection ni une promesse ; pension moyenne brute : DREES, Les retraités et les retraites, éd. 2026 (V5_FRANCE) ; rendements réels : V5_SCENARIOS",
};

// ============================================================
// V8 « complémentarité répartition / capitalisation » (6 décembre 2026) : paramètres d'illustration d'un mix de revenus.
// Hypothèses pédagogiques, jamais une projection ni une promesse. L'objectif de 70 % reprend le taux de remplacement net
// de la France (OCDE, Pensions at a Glance 2025, carrière complète au salaire moyen) comme repère, pas comme norme.
// ============================================================
export const V8_COMPLEMENTARITE_MIX = {
  revenuNetMensuelEur: 3000, // revenu d'activité net mensuel du cas composite (euros constants)
  objectifPartRevenuPct: 70, // part du revenu d'activité que le ménage souhaite retrouver à la retraite
  partsCapitalisationPct: [5, 15, 30], // parts du revenu visé tirées de la capitalisation, dans trois mix illustratifs
  dureeEpargneAnnees: 25, // horizon d'épargne du cas composite (années)
  maj: "6 décembre 2026",
  source: "hypothèses d'illustration pédagogique (6 décembre 2026) ; objectif de 70 % repris de l'OCDE (Pensions at a Glance 2025) à titre de repère ; la pension moyenne rapportée au revenu d'activité moyen (COR, juin 2026) est appliquée au cas composite par simplification",
};

// ============================================================
// V8 « ratio cotisants/retraités » (6 décembre 2026) : hypothèses démographiques du scénario de référence du COR.
// ============================================================
export const V8_RATIO_HYPOTHESES = {
  fecondite: 1.45, // enfant par femme, atteinte dès 2028 (scénario de référence)
  soldeMigratoireAnnuel: 150000, // personnes par an
  anneeFecondite: 2028,
  maj: "6 décembre 2026",
  source: "COR, rapport annuel de juin 2026 (publié le 11 juin 2026), synthèse, hypothèses du scénario de référence",
};

// ============================================================
// V8 « inflation et retraite » (6 décembre 2026) : revalorisation des pensions et trajectoire réelle (COR, rapport de juin 2026).
// ============================================================
export const V8_INFLATION_INDEXATION = {
  revalorisationBase1erJanvier2026Pct: 0.9, // revalorisation des pensions de base au 1er janvier 2026 (%)
  pensionMoyenneReelAnnuelPct: 0.2, // évolution annuelle de la pension moyenne en euros constants, scénario de référence du COR (%)
  revenuActiviteReelAnnuelPct: 0.7, // évolution annuelle du revenu d'activité moyen en euros constants, même scénario (%)
  maj: "6 décembre 2026",
  source: "COR, rapport annuel de juin 2026 (synthèse et version complète, cor-retraites.fr) : revalorisation du 1er janvier 2026 ; projection de référence (pension moyenne +0,2 %/an en réel, revenu d'activité +0,7 %/an)",
};

// ---- Guide « RAFP : points, capital ou rente » (cycle SEO du 1er janvier 2027) ----
// Lu sur service-public.gouv.fr, fiche F12387, « Vérifié le 01 janvier 2027 » (page ouverte le 1er janvier 2027) ;
// imposition du capital : fiche F415 (ouverte le même jour). Les valeurs 2026 viennent d'un EXTRAIT de la
// délibération de l'ERAFP (BOAC, ECOY2632258X) : document non ouvert, accès réseau bloqué — À VÉRIFIER.
export const RAFP_2027 = {
  annee: 2027,
  publie: { iso: "2027-01-01", affiche: "1er janvier 2027" },
  creation: 2005,
  cotisationAgentPct: 5, // % de l'assiette
  cotisationEmployeurPct: 5, // % de l'assiette
  plafondAssiettePct: 20, // assiette limitée à 20 % du traitement indiciaire brut annuel
  valeurAchat: 1.2925, // € pour un point acquis en 2027
  valeurService: 0.05816, // € de rente annuelle par point, avant majoration d'âge
  valeurAchat2026: 1.4596, // À VÉRIFIER (extrait seulement)
  valeurService2026: 0.05671, // À VÉRIFIER (extrait seulement)
  seuilFractionnement: 4900, // capital versé en deux fois à partir de ce nombre de points
  seuilRente: 5125, // rente mensuelle à partir de ce nombre de points
  premierePartMois: 4, // première part du capital fractionné : 4 douzièmes de la rente annuelle
  soldeMoisMax: 16, // solde au plus tard le 16e mois suivant le départ
  // [âge, coefficient de majoration, coefficient de conversion en capital]
  bareme: [
    [62, 1, 27.11],
    [63, 1.04, 26.34],
    [64, 1.08, 25.57],
    [65, 1.13, 24.79],
    [66, 1.18, 24.02],
    [67, 1.24, 23.25],
    [70, 1.43, 20.92],
    [75, 1.88, 17.07],
  ],
  prelevementCapitalPct: 7.5, // option d'imposition du capital (fiche F415)
  abattementCapitalPct: 10, // appliqué avant le prélèvement
  // Exemples fictifs
  ageExemple: 64,
  traitementExemple: 45000, // traitement indiciaire brut annuel (€)
  primesExemple: 15000, // primes annuelles (€)
  grilleAgents: [[28000, 3000], [36000, 9000], [45000, 15000]], // [traitement, primes] (€ par an)
  pointsCapitalExemple: 4000,
  pointsRenteExemple: 6000,
  anneesExemple: 20,
  source: "service-public.gouv.fr, fiches F12387 et F415, consultées le 1er janvier 2027",
};
