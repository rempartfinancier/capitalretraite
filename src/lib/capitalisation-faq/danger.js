import { V5_COR, V5_COR_RATIO_COTISANTS } from "../../components/hypotheses.js";

const n1 = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
const n2 = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
const abs = Math.abs;

export const FAQ = [
  {
    q: "La retraite par répartition va-t-elle disparaître ?",
    a: `Aucun scénario du COR (rapport de ${V5_COR.millesime}) ne projette l'arrêt du système. Le COR projette un besoin de financement qui se creuse avec le temps (${n1(abs(V5_COR.soldeProjetePtPib[2070]))} points de PIB en 2070 dans le scénario de référence). Les paramètres (cotisations, âge, indexation, ressources) peuvent être modifiés par le législateur.`,
  },
  {
    q: "Que dit le COR sur l'avenir des retraites ?",
    a: `Selon le COR (${V5_COR.millesime}), le solde du système est de ${n1(V5_COR.soldeSysteme2025MdEur)} Md€ en 2025 (${n1(V5_COR.soldeSysteme2025PtPib)} point de PIB). Il est projeté à ${n1(V5_COR.soldeProjetePtPib[2045])} point de PIB en 2045 et ${n1(V5_COR.soldeProjetePtPib[2070])} points en 2070, selon le scénario de référence. Ce sont des projections, pas des prévisions.`,
  },
  {
    q: "Quel est le ratio cotisants/retraités ?",
    a: `Il dépend de la définition. Le COR publie un ratio démographique entre les 20-64 ans et les 65 ans et plus : ${n1(V5_COR.ratio20_64sur65plus[2025])} en 2025, environ ${n2(V5_COR.ratio20_64sur65plus[2070])} en 2070. Le rapport entre cotisants et retraités effectifs est plus bas : ${n1(V5_COR_RATIO_COTISANTS[2025])} en 2025 et ${n1(V5_COR_RATIO_COTISANTS[2070])} en 2070 dans le scénario de référence, selon le COR (rapport annuel 2026, fig. 2.3).`,
  },
  {
    q: "Quelle retraite en 2050 ?",
    a: `Personne ne peut la fixer aujourd'hui. Le COR projette que la pension moyenne rapportée au revenu d'activité moyen passe de ${n1(V5_COR.pensionRelativeRevenuActivitePct[2025])} % en 2025 à ${n1(V5_COR.pensionRelativeRevenuActivitePct[2070])} % en 2070, selon le scénario de référence. La trajectoire dépendra de la productivité, de la démographie et des décisions futures.`,
  },
  {
    q: "À quel âge partira-t-on à la retraite en 2040 ?",
    a: `La loi fixe l'âge légal de départ, et son calendrier a été suspendu par la LFSS 2026. Le COR projette un âge conjoncturel moyen de départ de ${n1(V5_COR.ageDepartMoyen[2025])} ans en 2025, puis ${n1(V5_COR.ageDepartMoyen.apres2040)} ans à partir des années 2040. L'âge réel de départ dépend de la carrière de chacun.`,
  },
  {
    q: "Peut-on compter sur sa retraite ?",
    a: "Les pensions sont versées aujourd'hui et le système est financé par des cotisations et d'autres ressources. Le niveau futur dépendra de choix collectifs et de votre carrière. Il est raisonnable de vérifier son relevé de carrière, d'obtenir une estimation sur info-retraite.fr et d'envisager, si besoin, une épargne complémentaire proportionnée.",
  },
  {
    q: "Le système de retraite est-il en déficit aujourd'hui ?",
    a: `Selon le COR (${V5_COR.millesime}), le système présente un solde de ${n1(V5_COR.soldeSysteme2025MdEur)} Md€ en 2025, soit ${n1(V5_COR.soldeSysteme2025PtPib)} point de PIB, pour des dépenses d'environ ${V5_COR.depenses2025MdEur} Md€. Le déficit est donc limité aujourd'hui, et les pensions sont payées. Les projections montrent un besoin de financement plus marqué à long terme.`,
  },
  {
    q: "Faut-il épargner en complément de sa retraite ?",
    a: "Ce n'est pas obligatoire, et cela dépend de votre taux de remplacement attendu, de votre âge et de votre capacité d'épargne. Une épargne régulière et modeste, estimée après avoir consulté ses droits, peut réduire l'incertitude. Elle comporte des risques de marché, des frais et une fiscalité à comparer avant de choisir.",
  },
];
