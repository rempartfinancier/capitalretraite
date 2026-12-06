// Chiffres de l'espace « Salariés » — UN BLOC PAR SESSION.
//
// Règle : aucun chiffre en dur dans un composant. Chaque session de rédaction n'écrit
// QUE dans son bloc SAL_Snn (n° de session de docs/plan-salaries.md), ce qui évite tout
// conflit de fusion. Un chiffre déjà présent dans hypotheses.js (PASS, plafonds PER,
// fiscalité, AGIRC_ARRCO…), dans hypotheses-pl.js ou dans hypotheses-ind.js (quand il est
// commun : ex. barème de rachat, règles du cumul) s'importe, il ne se recopie pas ici.
//
// Pour chaque valeur : une unité en commentaire, la source officielle, sa date de
// consultation. Un chiffre non sourcé ne se publie pas : il va dans docs/a-verifier-sal-<n>.md
// (jamais de « À VÉRIFIER » dans une donnée rendue : le test de conformité l'interdit).
//
// Exemple de bloc rempli :
//   export const SAL_S01 = {
//     source: "Agirc-Arrco, barème 2026 (consulté en <mois> 2026)",
//     valeurPoint: 0, // € — à remplacer par la valeur sourcée
//   };
//
// Convention de modification : n'éditer QUE son propre bloc. Les blocs sont volontairement
// vides au départ ; ne pas les supprimer, ne pas les réordonner.

export const SAL_S01 = {
  anneeReference: 2026, // année des paramètres Agirc-Arrco et du PASS utilisés (voir AGIRC_ARRCO dans hypotheses.js)
  salairesIllustration: [45000, 80000, 120000], // salaires bruts annuels d'illustration (€) — composites pédagogiques, sans lien avec un cas réel
  dureeCarriereAnnees: 43, // années de cotisation de l'illustration (172 trimestres), reprise de AGIRC_ARRCO_EXEMPLES.dureeCarriereAnnees
  source: "Agirc-Arrco, circulaire 2025-16-SG-DRJ et communiqué du 14 octobre 2026 ; service-public.gouv.fr, fiches F15396 et F21552 (consultées en décembre 2026) ; hypothèses d'illustration pédagogique",
};
export const SAL_S02 = {
  // Exemples purement illustratifs (composites pédagogiques, sans lien avec un cas réel) :
  // salaires bruts annuels constants, en euros de 2026, paramètres de 2026 figés sur toute la carrière.
  salaireExemple: 30000, // € brut annuel du salarié non-cadre de l'exemple (inférieur au PASS)
  salairesGrille: [24000, 30000, 36000], // € bruts annuels comparés (tous inférieurs au PASS)
  primeExempleAnnuelle: 3000, // € de prime annuelle soumise à cotisations, ajoutée au salaire de l'exemple
  anneesCarriereExemple: 43, // années de carrière à salaire constant (172 trimestres, durée requise)
  maj: "décembre 2026",
  source:
    "Hypothèses d'illustration pédagogique (décembre 2026). Paramètres : AGIRC_ARRCO et REGIME_GENERAL de hypotheses.js (Agirc-Arrco, circulaire 2025-16-SG-DRJ et communiqué du 14 octobre 2026 ; Code de la sécurité sociale ; Assurance retraite)",
};
export const SAL_S03 = {};
export const SAL_S04 = {};
export const SAL_S05 = {};
export const SAL_S06 = {};
export const SAL_S07 = {};
export const SAL_S08 = {
  // Sources : Service-public.gouv.fr (fiches F14043, F15396, F21552), Assurance retraite (lassuranceretraite.fr),
  // Agirc-Arrco (agirc-arrco.fr), Code de la sécurité sociale (art. L351-1, R351-29). Consultées en décembre 2026.
  nombreMeilleuresAnnees: 25, // années de salaire retenues pour le salaire annuel moyen (régime général)
  nombreMaxTrimestresParAn: 4, // trimestres validables au plus sur une année civile
  heuresSmicParTrimestre: 150, // heures de Smic brut à rémunérer pour valider un trimestre (sur la base de 2026, Smic horaire en vigueur)
  dureeAssuranceTrimestres: 172, // durée d'assurance requise pour le taux plein, générations les plus récentes (trimestres)
  dureeCarriereAnnees: 43, // 172 trimestres ÷ 4 (années)
  fusionAgircArrco: 2019, // année de la fusion de l'Agirc et de l'Arrco (1er janvier)
  anneeTrancheCAvant: 2016, // les points de tranche C acquis avant 2016 relèvent de règles propres
  coefficientSolidariteMinoration: 10, // minoration temporaire de la pension complémentaire (%)
  coefficientSolidariteDureeAnnees: 3, // durée de la minoration, sauf exonération (années)
  coefficientMajorant: [10, 20, 30], // majoration pour 1, 2 ou 3 ans de report après la date du taux plein (%)
  // Exemple purement illustratif (composite pédagogique, sans lien avec un cas réel) :
  exempleSalaireAnnuelMoyen: 30000, // salaire annuel moyen brut, inférieur au PASS (€)
  exempleSalaireComplementaire: 30000, // salaire brut annuel, entièrement en tranche 1, constant en euros de 2026 (€)
  exempleTrimestresValides: 150, // trimestres validés dans l'exemple de proratisation
  consultees: "décembre 2026",
  source:
    "Service-public.gouv.fr (fiches F14043, F15396, F21552) ; Assurance retraite (lassuranceretraite.fr) ; Agirc-Arrco (agirc-arrco.fr) ; Code de la sécurité sociale (art. L351-1 et R351-29) ; exemples = hypothèses d'illustration pédagogique (décembre 2026)",
};
export const SAL_S09 = {
  // Session 9 — PER individuel du salarié. Exemples purement illustratifs (hypothèses affichées
  // dans la page ; pas une projection). Plafonds, frais de transfert et fourchettes de frais :
  // lus dans hypotheses.js (PER_PLAFOND, V3_PER_TRANSFERT, FRAIS_TYPES).
  maj: "décembre 2026",
  versementExemple: 5000, // € versés dans l'année (exemple de déduction)
  tmiExemple: 30, // % tranche marginale d'imposition de l'exemple
  encoursExemple: 40000, // € d'encours du PER pour l'exemple de frais annuels
  source:
    "CGI art. 163 quatervicies ; CMF art. L. 224-1 et s. ; service-public.gouv.fr, fiches F34982 et F14709 (consultées en décembre 2026)",
};
export const SAL_S10 = {
  // Plafonds d'abondement de l'employeur, en % du PASS de l'année (code du travail, art. L. 3332-11 et
  // R. 3332-8 pour le PEE ; art. L. 3334-... pour le PER collectif) — economie.gouv.fr « Salariés : tout ce
  // que vous devez savoir sur l'épargne salariale » et fiche Service-public F2885, consultés en décembre 2026.
  abondementPeePctPass: 8, // % du PASS par bénéficiaire et par an (PEE)
  abondementPerCollectifPctPass: 16, // % du PASS par bénéficiaire et par an (PER collectif)
  abondementMultipleMaxPct: 300, // l'abondement ne peut dépasser 300 % du versement du salarié
  // Plafonds de la participation et de l'intéressement distribués à un salarié (code du travail,
  // art. L. 3314-8 et L. 3324-12) — economie.gouv.fr, consulté en décembre 2026.
  plafondIndividuelParticipationPctPass: 75, // % du PASS par salarié et par an
  plafondIndividuelInteressementPctPass: 75, // % du PASS par salarié et par an
  plafondGlobalInteressementPctSalaires: 20, // % des salaires bruts versés (enveloppe de l'entreprise)
  // Versements volontaires du salarié sur le PEE (code du travail, art. L. 3332-10).
  versementVolontairePctRemuneration: 25, // % de la rémunération annuelle brute
  // Exemple illustratif (hypothèses affichées dans le guide, composite sans lien avec un cas réel).
  exemple: { versementAnnuel: 1500, abondementTauxPct: 100 },
  maj: "décembre 2026",
  source: "economie.gouv.fr (épargne salariale), service-public.gouv.fr (F2885, F10260, F31622, F34982), code du travail ; PASS 2026 : arrêté du 22 décembre 2025",
};
export const SAL_S11 = {};
export const SAL_S12 = {};
export const SAL_S13 = {};
export const SAL_S14 = {};
export const SAL_S15 = {};
export const SAL_S16 = {};
export const SAL_S17 = {};
export const SAL_S18 = {};
export const SAL_S19 = {};
export const SAL_S20 = {};
export const SAL_S21 = {};
export const SAL_S22 = {};
export const SAL_S23 = {};
export const SAL_S24 = {};
