// FAQ de la page « Inflation et retraite : pension, capital et pouvoir d'achat » (série « capitalisation vitale »).
// Calculs partagés avec la page (export CALCULS_INFLATION) : tout vient de hypotheses.js et de capitalisation-calculs.js.
import {
  AGIRC_ARRCO,
  V5_RISQUES,
  V5_SCENARIOS,
  V6_BIG5,
  V7_PROTEGER,
  V8_INFLATION_INDEXATION,
  euros,
  pct,
} from "../../components/hypotheses.js";
import { capitalPourRente, valeurReelle } from "../capitalisation-calculs.js";

const INFL = V5_SCENARIOS.inflationPct; // 2 %
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees; // 25 ans
const GRAND = V5_SCENARIOS.complementsMensuelsVisesEur[1]; // 1 000 €
const INFLATIONS = V7_PROTEGER.exempleInflation.inflationsPct; // [1, 2, 3]
const NOMINAL = V6_BIG5.rendementBrutIllustratif; // 4 % (hypothèse d'école)

// Rendement réel déduit d'un rendement nominal et d'une inflation (%).
export const reelDepuis = (nominalPct, inflationPct) => ((1 + nominalPct / 100) / (1 + inflationPct / 100) - 1) * 100;

const valeurFinale = valeurReelle(GRAND, INFL, DUREE);
const pertePct = (1 - valeurFinale / GRAND) * 100;
const valeurPlus1 = valeurReelle(GRAND, INFL + 1, DUREE);
const cumulIpc =
  (Object.values(V5_RISQUES.inflationAnnuelleFrancePct).reduce((a, x) => a * (1 + x / 100), 1) - 1) * 100;

export const CALCULS_INFLATION = {
  INFL,
  DUREE,
  GRAND,
  INFLATIONS,
  NOMINAL,
  valeurFinale,
  pertePct,
  valeurPlus1,
  cumulIpc,
  nominalPourGarder: (annees) => GRAND * Math.pow(1 + INFL / 100, annees),
  capitalIndexe: (inflationPct) => capitalPourRente(GRAND, reelDepuis(NOMINAL, inflationPct), DUREE),
};

export const FAQ = [
  {
    q: "Quelle est l'inflation en France en 2026 ?",
    a: `Selon l'INSEE, les prix ont augmenté de ${pct(V7_PROTEGER.inflation.octobre2026)} sur un an en octobre 2026 et de ${pct(V7_PROTEGER.inflation.novembre2026Provisoire)} en novembre (résultat provisoire). En moyenne annuelle, l'inflation était de ${pct(V5_RISQUES.inflationAnnuelleFrancePct[2025])} en 2025 : elle varie nettement d'une année à l'autre.`,
  },
  {
    q: `Combien valent ${euros(GRAND)} dans ${DUREE} ans avec ${pct(INFL)} d'inflation ?`,
    a: `Avec une inflation constante de ${pct(INFL)} par an, ${euros(GRAND)} versés dans ${DUREE} ans n'achètent que ce que ${euros(valeurFinale)} achètent aujourd'hui, soit une perte d'environ ${pct(Math.round(pertePct))} de pouvoir d'achat. Ce calcul est une illustration arithmétique, pas une prévision d'inflation.`,
  },
  {
    q: "Les pensions de retraite suivent-elles l'inflation ?",
    a: `Elles sont revalorisées chaque année selon des règles que la loi peut modifier, sans garantie de suivre les prix à l'euro près. Les pensions de base ont été revalorisées de ${pct(V8_INFLATION_INDEXATION.revalorisationBase1erJanvier2026Pct)} au 1er janvier 2026 (COR) ; le point Agirc-Arrco de ${pct(AGIRC_ARRCO.tauxRevalorisationNovembre2026)} au 1er novembre 2026.`,
  },
  {
    q: "Une rente viagère est-elle indexée sur l'inflation ?",
    a: "En général non : une rente viagère est le plus souvent fixe, et son pouvoir d'achat diminue donc d'année en année. Des rentes revalorisées existent, mais elles démarrent à un niveau plus bas. Les conditions se lisent dans chaque contrat, avant la souscription.",
  },
  {
    q: "Le fonds en euros protège-t-il de l'inflation ?",
    a: `Il garantit le capital en euros, pas son pouvoir d'achat. En 2025, le rendement moyen des fonds en euros, net de frais de gestion et avant impôts, était de ${pct(V7_PROTEGER.fondsEurosRendement2025)} selon l'ACPR, contre ${pct(V5_RISQUES.inflationAnnuelleFrancePct[2025])} d'inflation moyenne. Cet écart n'est pas garanti d'une année à l'autre.`,
  },
  {
    q: "Que change un point d'inflation de plus sur 25 ans ?",
    a: `Beaucoup : à ${pct(INFL + 1)} d'inflation au lieu de ${pct(INFL)}, ${euros(GRAND)} dans ${DUREE} ans n'achètent plus que ${euros(valeurPlus1)} d'aujourd'hui, contre ${euros(valeurFinale)}. Pour un même rendement nominal, le capital nécessaire à un revenu constant en pouvoir d'achat augmente donc nettement.`,
  },
  {
    q: "Comment limiter l'effet de l'inflation sur sa retraite ?",
    a: "Aucune méthode n'élimine l'effet de l'inflation. On peut diversifier vers des actifs dont la valeur ou les revenus suivent les prix à long terme, prévoir des retraits revalorisés, envisager une rente indexée pour une partie du capital, et épargner davantage. Chaque réponse a un coût et des limites.",
  },
];
