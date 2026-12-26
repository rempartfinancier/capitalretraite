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
