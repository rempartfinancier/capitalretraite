import { V7_PROTEGER as V, euros, pct } from "../../components/hypotheses.js";

const { capital, annees } = V.exempleInflation;
const pouvoirAchat = (infl) => capital / Math.pow(1 + infl / 100, annees);

export const FAQ = [
  {
    q: "Comment protéger son épargne de l'inflation ?",
    a: "Aucun placement ne protège à coup sûr contre l'inflation. On peut comparer le rendement réel, c'est-à-dire le rendement moins l'inflation, de chaque support et en comprendre les limites : livrets au taux réglementé, fonds en euros, actions ou immobilier réagissent différemment, sans garantie. Une partie de l'épargne reste souvent en liquidités pour les besoins à court terme.",
  },
  {
    q: "Qu'est-ce que le rendement réel ?",
    a: "Le rendement réel est le rendement nominal d'un placement diminué de l'inflation. Si un placement rapporte 3 % alors que les prix augmentent de 2 %, le gain en pouvoir d'achat est d'environ 1 %. Si l'inflation dépasse le rendement, le rendement réel est négatif : l'épargne peut progresser en euros tout en perdant en pouvoir d'achat.",
  },
  {
    q: "Le Livret A suit-il l'inflation ?",
    a: `Le taux du Livret A est révisé selon une règle de calcul qui tient compte de l'inflation, mais il ne la compense pas toujours. Il est de ${pct(V.livretATaux)} du 1er août 2026 au 31 janvier 2027, selon Service-Public, alors que l'inflation d'octobre 2026 était de ${pct(V.inflation.octobre2026)} sur un an. Le plafond est de ${euros(V.livretAPlafond)}.`,
  },
  {
    q: "Où en est l'inflation en France en 2026 ?",
    a: `Selon l'INSEE, l'inflation sur un an était de ${pct(V.inflation.octobre2026)} en octobre 2026 et, d'après le résultat provisoire, de ${pct(V.inflation.novembre2026Provisoire)} en novembre 2026, le résultat définitif étant attendu le 11 décembre 2026. La moyenne annuelle était de ${pct(V.inflation[2025])} en 2025 et de ${pct(V.inflation[2024])} en 2024. Ces chiffres passés ne disent rien de l'avenir.`,
  },
  {
    q: "Un fonds en euros bat-il l'inflation ?",
    a: `Cela dépend de l'année. Le rendement moyen de ${pct(V.fondsEurosRendement2025)} en 2025, net de frais de gestion et avant impôts, dépassait l'inflation moyenne de ${pct(V.inflation[2025])} de cette année-là. Face à une inflation sur un an de ${pct(V.inflation.novembre2026Provisoire)} en novembre 2026 (résultat provisoire), un rendement du même ordre serait inférieur. Les taux futurs ne sont pas connus.`,
  },
  {
    q: `Quel est l'effet de l'inflation sur ${euros(capital)} en ${annees} ans ?`,
    a: `À inflation constante, ${euros(capital)} ne conservent après ${annees} ans qu'un pouvoir d'achat d'environ ${euros(pouvoirAchat(V.exempleInflation.inflationsPct[1]))} d'aujourd'hui à ${pct(V.exempleInflation.inflationsPct[1])} par an, ${euros(pouvoirAchat(V.exempleInflation.inflationsPct[0]))} à ${pct(V.exempleInflation.inflationsPct[0])} et ${euros(pouvoirAchat(V.exempleInflation.inflationsPct[2]))} à ${pct(V.exempleInflation.inflationsPct[2])}. Illustration sans rendement du capital, pas une prévision.`,
  },
  {
    q: "Où mettre son argent en cas de crise ou de krach ?",
    a: "Aucun support n'est sans risque en toutes circonstances. Les livrets restent disponibles, avec la garantie de la banque et de l'État dans leurs limites, les fonds en euros sont garantis par l'assureur, tandis que les actions peuvent baisser. Le choix dépend de l'horizon et de la capacité à supporter une perte : aucune réponse générale n'existe.",
  },
];
