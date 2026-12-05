// Chiffres de l'espace « Indépendants » — UN BLOC PAR SESSION.
//
// Règle : aucun chiffre en dur dans un composant. Chaque session de rédaction n'écrit
// QUE dans son bloc IND_Snn (n° de session de docs/plan-independants.md), ce qui
// évite tout conflit de fusion. Un chiffre déjà présent dans hypotheses.js (PASS, plafonds
// PER, fiscalité…) ou dans hypotheses-pl.js (PL_Snn, quand il est commun aux libéraux et aux
// indépendants : ex. fermeture du Madelin dans PL_S11) s'importe, il ne se recopie pas ici.
//
// Pour chaque valeur : une unité en commentaire, la source officielle, sa date de
// consultation. Un chiffre non sourcé ne se publie pas : il va dans docs/a-verifier-ind-<n>.md
// (jamais de « À VÉRIFIER » dans une donnée rendue : le test de conformité l'interdit).
//
// Exemple de bloc rempli :
//   export const IND_S01 = {
//     source: "Urssaf / Sécurité sociale des indépendants, barème 2026 (consulté en <mois> 2026)",
//     tauxCotisationBase: 0, // % — à remplacer par la valeur sourcée
//   };
//
// Convention de modification : n'éditer QUE son propre bloc. Les blocs sont volontairement
// vides au départ ; ne pas les supprimer, ne pas les réordonner.

export const IND_S01 = {};
export const IND_S02 = {};
export const IND_S03 = {};
export const IND_S04 = {};
export const IND_S05 = {};
export const IND_S06 = {};
export const IND_S07 = {};
export const IND_S08 = {};
export const IND_S09 = {};
export const IND_S10 = {};
export const IND_S11 = {};
export const IND_S12 = {};
export const IND_S13 = {};
export const IND_S14 = {};
export const IND_S15 = {};
export const IND_S16 = {};
export const IND_S17 = {};
export const IND_S18 = {};
export const IND_S19 = {};
export const IND_S20 = {};
export const IND_S21 = {};
export const IND_S22 = {};
export const IND_S23 = {};
export const IND_S24 = {};
