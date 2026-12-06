// FAQ de la page « Ratio cotisants/retraités » (série « la capitalisation est devenue vitale »).
// Chiffres lus dans hypotheses.js (V5_COR, V5_COR_RATIO_COTISANTS) ; mêmes données que la page.
import { V5_COR, V5_COR_RATIO_COTISANTS, V8_RATIO_HYPOTHESES } from "../../components/hypotheses.js";

const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const R = V5_COR.ratio20_64sur65plus;
const C = V5_COR_RATIO_COTISANTS;
const P = V5_COR.pensionRelativeRevenuActivitePct;

export const FAQ = [
  {
    q: "Quel est le ratio cotisants/retraités en France ?",
    a: `Selon le COR (rapport de juin 2026), le ratio entre cotisants et retraités de droit direct est d'environ ${dec(C[2025])} en 2025, contre ${dec(C[2002])} en 2002. Le rapport démographique entre les 20-64 ans et les 65 ans et plus est un autre indicateur : ${dec(R[2025])} en 2025.`,
  },
  {
    q: "Combien d'actifs pour un retraité en 2070 selon le COR ?",
    a: `Dans le scénario de référence du COR (rapport de juin 2026), le ratio cotisants/retraités de droit direct serait d'environ ${dec(C[2070])} en 2070, et le rapport entre les 20-64 ans et les 65 ans et plus d'environ ${dec(R[2070], 2)}. Ce sont des projections sous hypothèses, pas des prévisions certaines.`,
  },
  {
    q: "Pourquoi le ratio cotisants/retraités baisse-t-il ?",
    a: `Deux mouvements se combinent : l'arrivée à la retraite de générations nombreuses et l'allongement de la vie, qui accroissent le nombre de retraités, tandis que la fécondité retenue par le COR (${dec(V8_RATIO_HYPOTHESES.fecondite, 2)} enfant par femme dès ${V8_RATIO_HYPOTHESES.anneeFecondite}) ne renouvelle pas les générations à l'identique.`,
  },
  {
    q: "Le ratio cotisants/retraités suffit-il à juger la santé du système ?",
    a: `Non. Il ignore le niveau des salaires, le taux de cotisation, l'âge de départ, le montant des pensions et les autres ressources. Le COR suit aussi le solde du système et la part des dépenses dans le PIB : ${dec(V5_COR.depensesPibPct[2025])} % en 2025, ${dec(V5_COR.depensesPibPct[2070])} % en 2070 dans son scénario de référence.`,
  },
  {
    q: "Quelle différence entre le ratio 20-64/65+ et le ratio cotisants/retraités ?",
    a: `Le premier est purement démographique : il compare des tranches d'âge (${dec(R[2025])} en 2025). Le second compte des personnes réellement en emploi et des retraités de droit direct (environ ${dec(C[2025])} en 2025). Le chômage, l'emploi des seniors et les carrières incomplètes expliquent l'écart.`,
  },
  {
    q: "Que peut-on faire si le ratio baisse ?",
    a: "Le système peut s'ajuster par plusieurs leviers : les cotisations, l'âge ou la durée de départ, le niveau ou l'indexation des pensions, les ressources affectées. Ce choix relève du débat collectif. À l'échelle individuelle, on peut compléter sa pension par une épargne, en connaissant ses risques.",
  },
  {
    q: "La baisse du ratio veut-elle dire que ma pension disparaîtra ?",
    a: `Non. Le COR projette une pension moyenne qui représente ${dec(P[2070])} % du revenu d'activité moyen en 2070, contre ${dec(P[2025])} % en 2025 : un niveau relatif plus bas, pas une disparition. Ces résultats dépendent d'hypothèses et de règles qui peuvent évoluer.`,
  },
  {
    q: "Pourquoi épargner en plus si le ratio se dégrade ?",
    a: "Une épargne personnelle ajoute une source de revenu qui ne dépend pas du ratio démographique, mais qui expose à d'autres risques : marché, inflation, frais, longévité. Elle ne remplace pas la pension. Le bon montant dépend de votre situation ; un bilan permet de le chiffrer.",
  },
];
