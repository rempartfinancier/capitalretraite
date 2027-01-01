// ============================================================
// Chiffres des trois articles du 26 décembre 2026 : divorce après 55 ans,
// licenciement avant la retraite, versement PER en fin de carrière.
// Source, date de vérification de la fiche et usage sont indiqués bloc par bloc.
// Les cas chiffrés sont fictifs. Points à relire : docs/a-verifier-articles-dec-2026.md
// ============================================================

// ---- Divorce ----
export const DIVORCE = {
  // service-public.gouv.fr, F903 (vérifiée le 5 août 2025)
  droitPartage: 1.1, // droit d'enregistrement sur le partage des biens (%)
  // F1760 (vérifiée le 23 décembre 2026)
  delaiMaxAnnees: 8, // versement échelonné du capital, durée maximale (années)
  // F446 (vérifiée le 20 février 2026)
  reductionTaux: 25, // réduction d'impôt, capital versé dans les 12 mois (%)
  reductionBase: 30500, // montant maximal retenu pour la réduction (€)
  // F3170 (vérifiée le 15 avril 2026)
  abattementPension: 10, // abattement sur les pensions reçues (%)
  // F13104 (vérifiée le 1er janvier 2026)
  reversionTaux: 54, // % de la retraite de base du défunt
  reversionAge: 55,
  reversionPlafondSeul: 25001.6, // ressources annuelles brutes, personne seule, 2026 (€)
  reversionPlafondCouple: 40002.56, // idem, en couple, 2026 (€)
};

// Cas fictifs de l'article « divorce »
export const DIVORCE_EXEMPLE = {
  epargneUn: 90000, // épargne constituée pendant le mariage, comptes de l'un (€)
  epargneDeux: 30000, // idem, comptes de l'autre (€)
  prestation: 48000, // prestation compensatoire en capital (€)
  tmiPayeur: 30, // %
  tmiReceveur: 11, // %
  pensionBaseDefunt: 1200, // retraite de base mensuelle du défunt (€)
  dureeMariage1: 24, // années
  dureeMariage2: 12, // années
};

// ---- Perte d'emploi avant la retraite ----
export const CHOMAGE = {
  // F38881 (vérifiée le 23 juillet 2026) : fin de contrat depuis le 1er avril 2025, 57 ans ou plus
  dureeMaxJours: 822,
  partFixe: 13.18, // € par jour
  partVariable: 40.4, // % du salaire journalier de référence (SJR)
  plancherSjr: 57, // %
  plafondSjr: 70, // %
  retenueSjr: 3, // prélèvement sur le montant brut (% du SJR)
  joursParMois: 30,
  attenteJours: 7,
  differeDiviseur: 109.6, // indemnités au-delà du minimum légal ÷ ce nombre = jours de différé
  differeMax: 150, // jours
  differeMaxEco: 75, // jours, licenciement économique
  // Actualité A18945 (mise à jour le 2 septembre 2026), loi n° 2026-470 du 11 juin 2026
  dureeMaxMoisLicenciement57: 27,
  dureeMaxMoisRupture55: 20.5, // rupture conventionnelle individuelle depuis le 1er septembre 2026
  // F31249 (vérifiée le 28 août 2025)
  joursParTrimestre: 50,
  trimestresParAn: 4,
  ageApresIndemnisation: 55,
  anneesCotiseesApresIndemnisation: 20,
  prolongationAnnees: 5,
  // F12484 (vérifiée le 1er avril 2026)
  assMensuel: 584.4,
  assPlafondSeul: 1363.6,
  assPlafondCouple: 2142.8,
  // F408 (vérifiée le 15 avril 2026)
  exonerationMax2026: 288360, // indemnités de licenciement versées en 2026 (€)
};

// Cas fictif : née en mars 1967, contrat rompu le 31 décembre 2026 à 59 ans.
export const CHOMAGE_EXEMPLE = {
  sjr: 130, // salaire journalier de référence (€)
  supraLegal: 22000, // indemnité au-delà du minimum légal (€)
};

// ---- Versement PER en fin de carrière ----
// F1419 (vérifiée le 12 novembre 2026) : barème 2026, applicable aux revenus de 2025
export const BAREME_IR_2026 = [
  { jusqua: 11600, taux: 0 },
  { jusqua: 29579, taux: 11 },
  { jusqua: 84577, taux: 30 },
  { jusqua: 181917, taux: 41 },
  { jusqua: Infinity, taux: 45 },
];

// Impôt brut d'une personne seule (une part), avant décote, réductions et crédits.
export function impotUnePart(revenu) {
  let bas = 0;
  let total = 0;
  for (const { jusqua, taux } of BAREME_IR_2026) {
    if (revenu > bas) total += ((Math.min(revenu, jusqua) - bas) * taux) / 100;
    bas = jusqua;
  }
  return total;
}

// Cas fictif : personne seule, revenus nets imposables, barème supposé inchangé.
export const PER_FIN_EXEMPLE = {
  revenuActif: 52000,
  revenuActifModeste: 35000,
  versement: 10000,
  revenuRetraite: 26000,
  anneesEtalement: 3,
};

// Montant au centime (584,40 €), pour les barèmes publiés avec leurs décimales.
export const eurosCts = (n) =>
  new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(n);

// ============================================================
// Articles tirés des vidéos (26 décembre 2026). Hypothèses de calcul reprises des légendes des vidéos
// et recalculées ici : aucune n'est une prévision ni une statistique.
// ============================================================
export const VIDEO_REPARTITION = {
  recuPourUn: 2, // € reçus pour 1 € cotisé, en euros courants (hypothèse de la vidéo, sans source officielle lue)
  ecartAnnees: 30, // années entre la cotisation et la pension
  inflationsPct: [2, 2.3], // % par an
  versementMensuel: 500, // €
  dureeAnnees: 43,
  rendementsPct: [8, 6], // % bruts par an
  fraisPct: 1, // point de frais annuels (hypothèse de l'article)
  inflationPct: 2, // % (hypothèse de l'article)
};

export const VIDEO_BOURSE = {
  capital: 10000, // €
  annees: 20,
  brutPct: 8,
  fraisPct: 1,
  inflationPct: 2,
  baissePct: 40,
  alternancePct: [30, -14], // moyenne simple de 8 % par an, pour montrer l'effet des secousses
};

export const VIDEO_BITCOIN = {
  capital: 200000, // €
  partsPct: [2, 20],
  baissePct: 50,
  impotPct: 12.8, // BOI-RPPM-PVBMC-30-30, publié le 23 avril 2024 (CGI art. 200 C)
  prelevementsSociauxPct: 18.6, // F2329, cas général, vérifiée le 30 juin 2026
  seuilCessions: 305, // € de cessions par an, même BOFiP
};

// ============================================================
// Articles de janvier 2027. Cas chiffrés fictifs. Points à relire : docs/a-verifier-articles-janv-2027.md
// ============================================================

// ---- Valeurs en vigueur au 1er janvier 2027 ----
export const AN_2027 = {
  // service-public.gouv.fr, actualité A15386 (mise à jour le 2 décembre 2026), arrêté du 18 novembre 2026
  pass: 48900,
  passMensuel: 4075,
  // A17008 (26 novembre 2026), décret n° 2026-1082 : montants en vigueur depuis le 1er décembre 2026
  smicMensuelBrut: 1897.35,
  // lassuranceretraite.fr, « Votre retraite en 2027 » (extrait lu par moteur de recherche, page non ouverte)
  revalorisationBase: 1.8, // %
  // A17790 (15 octobre 2026)
  revalorisationAgircArrco: 1.4, // % au 1er novembre 2026
  // loi n° 2026-1330 du 30 décembre 2026 et décision n° 2026-919 DC (extraits lus par moteur de recherche)
  abattementPensionsMax: 1000, // € par foyer fiscal, pensions de retraite
  abattementPensionsMaxAvant: 4439, // € par foyer fiscal, revenus 2025 (F415)
  // lassuranceretraite.fr et boss.gouv.fr (extraits) : revenu fiscal de référence 2025, une part, métropole
  csgSeuils: [13165, 17212, 26710], // € : début du taux de 3,8 %, de 6,6 %, de 8,3 %
};

// economie.gouv.fr, « Particuliers : ce qui change au 1er janvier 2027 » (extrait) : revenus de 2026
export const BAREME_IR_2027 = [
  { jusqua: 11855, taux: 0 },
  { jusqua: 30230, taux: 11 },
  { jusqua: 86438, taux: 30 },
  { jusqua: 185919, taux: 41 },
  { jusqua: Infinity, taux: 45 },
];

export const AN_2027_EXEMPLE = {
  salaireCumul: 15000, // revenus d'activité bruts sur l'année (€)
  pensionsSeul: 24000, // pensions annuelles imposables, personne seule (€)
  pensionsCouple: 50000, // idem, couple (€)
};

// ---- Livrets : F2365, F2368 et F2367, vérifiées le 1er août 2026 (arrêté du 28 juillet 2026) ----
export const LIVRETS = {
  livretAPlafond: 22950,
  lddsPlafond: 12000,
  tauxPct: 1.7, // livret A et LDDS
};

// ---- Héritage à 55-60 ans ----
export const HERITAGE = {
  abattementEnfant: 100000, // F35794 (19 août 2026), par parent et par enfant
  baremeLigneDirecte: [
    { jusqua: 8072, taux: 5 },
    { jusqua: 12109, taux: 10 },
    { jusqua: 15932, taux: 15 },
    { jusqua: 552324, taux: 20 },
    { jusqua: 902838, taux: 30 },
    { jusqua: 1805677, taux: 40 },
    { jusqua: Infinity, taux: 45 },
  ],
  delaiDeclarationMois: 6, // F80 (14 septembre 2026), décès en France
  fractionnement: { versements: 3, annees: 1, versementsIlliquide: 7, anneesIlliquide: 3 }, // F36432 (24 juillet 2025)
};

export function droitsLigneDirecte(part) {
  let bas = 0;
  let total = 0;
  const taxable = Math.max(0, part - HERITAGE.abattementEnfant);
  for (const { jusqua, taux } of HERITAGE.baremeLigneDirecte) {
    if (taxable > bas) total += ((Math.min(taxable, jusqua) - bas) * taux) / 100;
    bas = jusqua;
  }
  return total;
}

export const HERITAGE_EXEMPLE = {
  part: 180000, // € reçus d'un parent, sans donation dans les quinze années précédentes
  credit: 25000, // solde d'un crédit à rembourser (€)
  reserve: 20000, // épargne de précaution (€)
  salaireNetFrais: 45000, // revenus d'activité retenus pour le plafond du PER (€)
  rendementReelPct: 1.5, // % par an après frais et inflation, hypothèse
  annees: 25,
};

// ---- Décès du conjoint ----
export const VEUVAGE = {
  capitalDeces: 4009, // F3005 (1er avril 2026)
  delaiPrioriteMois: 1,
  delaiCapitalAnnees: 2,
  allocationVeuvage: 719.58, // F744 (5 janvier 2026), net par mois
  allocationPlafond: 899.48, // ressources mensuelles
  partRevenusActivite: 70, // % des revenus d'activité comptés dans les ressources (F13104)
  acteNotorieteSeuil: 5965, // € (F16507, 1er octobre 2026)
  delaiRetroactiviteMois: 12,
};

// Cas fictif : survivante de 58 ans, seule, encore salariée.
export const VEUVAGE_EXEMPLE = {
  pensionBaseDefunt: 1300, // € par mois
  complementaireDefunt: 500, // € par mois
  salaireBrut: 2400, // € par mois
};

// ---- Invalidité, longue maladie (fiches service-public : F672 du 1er avril 2026, F3053 du 1er janvier 2027, F15973 du 1er janvier 2026) ----
export const INVALIDITE = {
  reductionCapacite: "deux tiers",
  ijMaxJour: 43.67, // € bruts par jour
  ijMoisMax: 12, // mois d'indemnités par période de 3 ans, hors affection de longue durée
  ijAldAnnees: 3,
  joursParTrimestre: 60, // jours indemnisés pour un trimestre (F1761)
  taux: [30, 50, 50], // % du salaire annuel moyen, catégories 1, 2 et 3
  min: 338.31, // € par mois
  max: [1201.5, 2002.5], // € par mois, catégorie 1 puis 2
  minTiercePersonne: 1636.76,
  maxTiercePersonne: 3300.95,
  ageInaptitude: 62, // F16337 (21 août 2025)
  ageMaxCumul: 67,
  tauxInaptitude: 50, // incapacité permanente, %
  moisChomage: 6,
};
// Cas fictif : personne née en 1969, 172 trimestres exigés.
export const INVALIDITE_EXEMPLE = {
  salaireMoyen: 28000, // € par an, moyenne des 25 meilleures années
  trimestres62: 140,
  requis: 172,
  ageLegal: 64,
  trimestresManquants64: 12, // nombre de trimestres entre 64 et 67 ans, plus favorable que 24
  brutMensuelArret: 3500, // € par mois, exemple d'indemnités journalières
};

// ---- Aider un parent dépendant ----
export const AIDANT = {
  ajpaJour: 69.31, // F16920 (1er janvier 2027)
  ajpaDemiJournee: 34.66,
  ajpaJours: 66, // par personne aidée
  ajpaJoursMois: 22,
  congeMois: 3, // durée maximale sans accord collectif
  congeCarriereAnnees: 1,
  avaJours: 264, // A19097 (20 octobre 2026), sur l'ensemble de la carrière
  incapacite: 80, // %
  moisParTrimestre: 30, // F1761 (1er janvier 2026)
  trimestresMax: 8,
  apaAge: 60,
  apaMaxGir1: 2080.33, // € par mois à domicile (F10009, 1er décembre 2026)
  apaMaxGir4: 811.52,
  forfaitHebergement: 4165, // € déductibles (F444, 1er janvier 2027)
  trimestre2026: 1803, // € de salaire brut pour un trimestre en 2026 (F1761)
};
// Cas fictif : mi-temps pendant deux ans.
export const AIDANT_EXEMPLE = { salaire: 30000, annees: 2, partTravaillee: 50, anneesMoyenne: 25 };

// ---- Rembourser son crédit avant la retraite (F1669, 16 septembre 2026) ----
export const CREDIT = { iraMoisInterets: 6, iraPctCapital: 3, minimumPctPret: 10 };
export const CREDIT_EXEMPLE = {
  capital: 60000, // € restant dus
  annees: 7,
  taux: [1.2, 2.5, 3.8], // % hors assurance
  salaireNet: 2900, // € par mois
  retraiteNette: 2000, // € par mois
};
export const mensualiteCredit = (capital, tauxPct, annees) => {
  const i = tauxPct / 1200;
  return (capital * i) / (1 - Math.pow(1 + i, -annees * 12));
};
export const indemniteRemboursement = (capital, tauxPct) =>
  Math.min((capital * tauxPct * CREDIT.iraMoisInterets) / 1200, (capital * CREDIT.iraPctCapital) / 100);
// Avance (ou retard) en fin de prêt de celui qui rembourse tout aujourd'hui puis épargne
// la mensualité, sur celui qui laisse la même somme placée et continue de payer.
export function ecartRemboursement(capital, tauxPct, annees, tauxPlacementPct) {
  const j = tauxPlacementPct / 1200;
  const n = annees * 12;
  const croissance = Math.pow(1 + j, n);
  const m = mensualiteCredit(capital, tauxPct, annees);
  return (m * (croissance - 1)) / j - (capital + indemniteRemboursement(capital, tauxPct)) * croissance;
}

// ---- Trop d'argent sur les livrets à 60 ans ----
export const LEP = {
  plafond: 10000, // F2367 et F34393 (1er août 2026)
  tauxPct: 2.5,
  rfrSeul: 23028, // revenu fiscal de référence, une part, métropole, ouverture en 2026
  rfrCouple: 35326, // deux parts
};
export const LIVRETS_EXEMPLE = {
  total: 92000, // € d'épargne sur livrets
  depenses: 2200, // € par mois
  moisReserve: 6,
  travaux: 12000, // € prévus dans les deux ans
  tauxLivretBanque: 0.8, // % brut, hypothèse
  annees: 10,
};

// ---- Vivre ensemble sans être mariés ----
export const NON_MARIES = {
  abattementTiers: 1594, // F35794 (19 août 2026), personne sans lien de parenté
  tauxTiers: 60, // %
  tauxAv: 20, // % entre 152 500 € et 700 000 € par bénéficiaire (F22414, 15 avril 2026)
  logementPacsMois: 12, // F1621 (16 juin 2026)
};
export const NON_MARIES_EXEMPLE = {
  pensionBase: 1200, // € par mois, défunt
  complementaire: 400, // € par mois
  legs: 200000, // € légués par testament
  assuranceVie: 150000, // € versés avant 70 ans
};

// ---- Aider ses enfants ----
export const ENFANTS = {
  donFamilial: 31865, // F36656 (1er janvier 2026), donateur de moins de 80 ans, tous les 15 ans
  ageDonateur: 80,
  pensionMajeur: 7006, // € déductibles par enfant majeur, revenus 2026 (F2, 1er janvier 2027)
  forfaitHebergement: 4165, // € par enfant hébergé (F2)
  pretDeclaration: 5000, // € par an (F1059, 1er janvier 2027)
  pretEcrit: 1500, // € (F2975)
};
export const ENFANTS_EXEMPLE = {
  don: 50000, // €
  aideMensuelle: 300, // € par mois
  anneesAide: 5,
  rendementReelPct: 1.5, // % par an après frais et inflation, hypothèse
  annees: 25, // durée de retraite retenue
};

// ---- Garder la mutuelle de l'entreprise (F20744, 26 novembre 2025) ----
export const MUTUELLE = {
  delaiMois: 6,
  propositionMois: 2,
  plafonds: [0, 25, 50], // % de hausse maximale par rapport au tarif des actifs, années 1 à 3
  partEmployeurMin: 50, // % (F20739, 15 mai 2024)
  c2sSeul: [10421, 14069], // € par an, gratuite puis payante (F10027, 1er janvier 2027)
  c2sCouple: [15632, 21103],
};
export const MUTUELLE_EXEMPLE = { cotisationTotale: 110, partSalarie: 50 }; // € par mois ; %
