// Chiffres de l'espace « Professions libérales » — UN BLOC PAR SESSION.
//
// Règle : aucun chiffre en dur dans un composant. Chaque session de rédaction n'écrit
// QUE dans son bloc PL_Snn (n° de session de docs/plan-professions-liberales.md), ce qui
// évite tout conflit de fusion. Un chiffre déjà présent dans hypotheses.js (PASS, plafonds
// PER, fiscalité…) s'importe depuis ce fichier-là, il ne se recopie pas ici.
//
// Pour chaque valeur : une unité en commentaire, la source officielle, sa date de
// consultation. Un chiffre non sourcé ne se publie pas : il va dans docs/a-verifier-pl-<n>.md
// (jamais de « À VÉRIFIER » dans une donnée rendue : le test de conformité l'interdit).
//
// Exemple de bloc rempli :
//   export const PL_S01 = {
//     source: "CARMF, barème des cotisations 2026 (consulté en décembre 2026)",
//     cotisationBaseTaux: 0, // % — à remplacer par la valeur sourcée
//   };

export const PL_S01 = {};
export const PL_S02 = {};
export const PL_S03 = {};
export const PL_S04 = {};
export const PL_S05 = {};
export const PL_S06 = {};
export const PL_S07 = {};
export const PL_S08 = {};
export const PL_S09 = {};
export const PL_S10 = {};
export const PL_S11 = {};
export const PL_S12 = {};
export const PL_S13 = {};
export const PL_S14 = {};
export const PL_S15 = {};
export const PL_S16 = {
  // Part des dividendes soumise à cotisations sociales pour le gérant majoritaire (SARL, SELARL) ou
  // l'associé unique d'EURL, travailleur indépendant : fraction supérieure à 10 % du capital social
  // (augmenté des primes d'émission et des sommes en compte courant d'associé), art. L. 131-6 CSS.
  seuilDividendesCotisationsPct: 10, // % du capital social
  // Madelin : fermé aux nouvelles souscriptions depuis le 1er octobre 2020 (loi PACTE).
  madelinFermetureDate: "1er octobre 2020",
  source: "Urssaf, notice déclaration de revenus des indépendants 2026 ; service-public.fr, fiches F38152 et F36240 (consultés en décembre 2026)",
};
export const PL_S17 = {};
export const PL_S18 = {};
export const PL_S19 = {};
export const PL_S20 = {};
export const PL_S21 = {};
export const PL_S22 = {};
export const PL_S23 = {};
export const PL_S24 = {};
