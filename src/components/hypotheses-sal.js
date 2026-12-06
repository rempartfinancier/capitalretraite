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

export const SAL_S01 = {};
export const SAL_S02 = {};
export const SAL_S03 = {};
export const SAL_S04 = {};
export const SAL_S05 = {};
export const SAL_S06 = {};
export const SAL_S07 = {};
export const SAL_S08 = {};
export const SAL_S09 = {};
export const SAL_S10 = {};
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
