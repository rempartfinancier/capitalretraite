// FAQ de la page pilier « Pourquoi la retraite par capitalisation est-elle devenue vitale ? ».
// Calculs partagés avec la page (export CALCULS_POURQUOI) : tout vient de hypotheses.js
// et de capitalisation-calculs.js, aucun montant en dur.
import {
  CAPITAL_COMPLEMENT,
  V5_COR,
  V5_COR_RATIO_COTISANTS,
  V5_PAYS,
  V5_PLAN_EXEMPLE,
  V5_RISQUES,
  V5_SCENARIOS,
  euros,
  pct,
} from "../../components/hypotheses.js";
import { capitalPourRente, valeurReelle, versementPourCapital } from "../capitalisation-calculs.js";

const { defavorable: D, median: M, favorable: F, dureeRetraiteAnnees: DUREE, inflationPct: INFL } = V5_SCENARIOS;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d, minimumFractionDigits: d });

const PENSION = CAPITAL_COMPLEMENT.pensionMensuelleNette;
const CIBLE = CAPITAL_COMPLEMENT.revenuCibleMensuelNet;
const ECART = CIBLE - PENSION;
const H_ARRIVEE = V5_PLAN_EXEMPLE.horizonAnnees;
const H_TOT = V5_PLAN_EXEMPLE.departTotAnnees;
const H_TARD = V5_PLAN_EXEMPLE.decouvertTardAnnees;

const { 2025: rel2025, 2070: rel2070 } = V5_COR.pensionRelativeRevenuActivitePct;
const facteurBaisse = rel2070 / rel2025;
const pensionBaissee = PENSION * facteurBaisse;
const ecartBaisse = CIBLE - pensionBaissee;

const scenarios = [D, M, F].map((s) => {
  const capital = capitalPourRente(ECART, s.rendementReelPct, DUREE);
  return {
    libelle: s.libelle,
    taux: s.rendementReelPct,
    capital,
    versement: versementPourCapital(capital, s.rendementReelPct, H_ARRIVEE),
  };
});
const capMedian = scenarios[1].capital;
const capBaisse = capitalPourRente(ecartBaisse, M.rendementReelPct, DUREE);
const horizons = [H_TARD, H_ARRIVEE, H_TOT].map((h) => ({
  annees: h,
  versement: versementPourCapital(capMedian, M.rendementReelPct, h),
}));

export const CALCULS_POURQUOI = {
  PENSION,
  CIBLE,
  ECART,
  H_ARRIVEE,
  H_TOT,
  H_TARD,
  rel2025,
  rel2070,
  facteurBaisse,
  baisseRelativePct: (1 - facteurBaisse) * 100,
  pensionBaissee,
  ecartBaisse,
  scenarios,
  capMedian,
  capBaisse,
  horizons,
  valeur1000: valeurReelle(1000, INFL, DUREE),
  dec,
};

const ratio = V5_COR_RATIO_COTISANTS;
const ratioDem = V5_COR.ratio20_64sur65plus;
const fr = V5_PAYS.lignes.find((l) => l.pays === "France");
const infl = V5_RISQUES.inflationAnnuelleFrancePct;
const sol = V5_COR.soldeProjete2070Variantes;

export const FAQ = [
  {
    q: "Pourquoi faut-il compléter sa retraite par capitalisation ?",
    a: `Ce n'est pas une obligation, mais la pension de répartition pourrait représenter une part moindre du revenu d'activité : selon le COR (rapport de juin 2026), la pension moyenne passerait de ${pct(rel2025)} à ${pct(rel2070)} du revenu d'activité moyen entre 2025 et 2070. Une épargne personnelle peut compléter, sans garantie de résultat.`,
  },
  {
    q: "La retraite par répartition va-t-elle disparaître ?",
    a: `Le COR ne projette pas sa disparition : ses scénarios la maintiennent jusqu'en 2070, avec un besoin de financement de ${dec(Math.abs(V5_COR.soldeProjetePtPib[2070]))} points de PIB en référence (de ${dec(Math.abs(sol.productivite10))} à ${dec(Math.abs(sol.productivite04))} selon la productivité). Les règles peuvent évoluer par plusieurs leviers : cotisations, âge, indexation, ressources.`,
  },
  {
    q: "Combien y a-t-il de cotisants pour un retraité en France ?",
    a: `Selon le COR (rapport de juin 2026), on compte environ ${dec(ratio[2025])} cotisant par retraité de droit direct en 2025, contre ${dec(ratio[2002])} en 2002, et environ ${dec(ratio[2070])} projeté en 2070 (scénario de référence). Le rapport entre les 20-64 ans et les 65 ans et plus passe de ${dec(ratioDem[2009])} en 2009 à ${dec(ratioDem[2025])} en 2025.`,
  },
  {
    q: "Quel est le taux de remplacement de la retraite en France ?",
    a: `Selon l'OCDE (Pensions at a Glance 2025), il est de ${pct(fr.remplacementNetPct)} net pour un salarié au salaire moyen en carrière complète, contre ${pct(V5_PAYS.moyenneOcdeRemplacementNetPct)} en moyenne OCDE. C'est un cas type, pas une pension réelle : une carrière incomplète ou un salaire plus élevé donnent d'autres résultats.`,
  },
  {
    q: "Combien faut-il épargner pour compléter sa pension ?",
    a: `Pour ${euros(ECART)} de plus par mois pendant ${DUREE} ans, il faut environ ${euros(capMedian)} à 65 ans dans le scénario médian (rendement réel de ${pct(M.rendementReelPct)}), soit environ ${euros(scenarios[1].versement)} par mois pendant ${H_ARRIVEE} ans. Exemple illustratif en euros constants, hors impôts, sans garantie.`,
  },
  {
    q: "L'inflation peut-elle réduire ma retraite ?",
    a: `Oui, si le revenu n'est pas revalorisé : à ${pct(INFL)} par an, ${euros(1000)} ne valent plus que ${euros(valeurReelle(1000, INFL, DUREE))} d'aujourd'hui après ${DUREE} ans. Selon l'INSEE, l'inflation moyenne a été de ${pct(infl[2022])} en 2022 puis de ${pct(infl[2025])} en 2025 : elle varie beaucoup.`,
  },
  {
    q: "À quel âge commencer à épargner pour la retraite ?",
    a: `À rendement égal, plus la durée d'épargne est longue, plus l'effort mensuel est faible. Pour viser le même capital de ${euros(capMedian)} (scénario médian, euros constants), il faut environ ${euros(horizons[2].versement)} par mois sur ${H_TOT} ans, ${euros(horizons[1].versement)} sur ${H_ARRIVEE} ans, ${euros(horizons[0].versement)} sur ${H_TARD} ans. Illustration, sans garantie.`,
  },
];
