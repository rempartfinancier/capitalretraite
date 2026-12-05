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
    a: `En partie seulement. Sa formule de révision intègre l'inflation, mais le taux obtenu peut rester en dessous : ${pct(V.livretATaux)} du 1er août 2026 au 31 janvier 2027 selon Service-Public, pour des prix en hausse de ${pct(V.inflation.octobre2026)} sur un an en octobre 2026. Les versements sont en outre limités à ${euros(V.livretAPlafond)}.`,
  },
  {
    q: "Où en est l'inflation en France en 2026 ?",
    a: `Après une année 2025 d'inflation faible (${pct(V.inflation[2025])} en moyenne, contre ${pct(V.inflation[2024])} en 2024), les prix ont accéléré. L'INSEE mesure une hausse des prix sur un an de ${pct(V.inflation.octobre2026)} en octobre 2026, puis de ${pct(V.inflation.novembre2026Provisoire)} en novembre selon son estimation provisoire, à confirmer le 11 décembre 2026. Ces relevés ne permettent pas de prévoir la suite.`,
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
    q: "Quel placement privilégier quand crise et inflation se combinent ?",
    a: "Il n'existe pas de refuge universel. Une méthode simple consiste à séparer l'argent nécessaire à court terme, logé sur des supports disponibles et garantis dans leurs limites (livrets, fonds en euros), de celui qui peut attendre et supporter des baisses. Pour chaque somme, il reste à savoir qui garantit quoi et jusqu'où.",
  },
];
