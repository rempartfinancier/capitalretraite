import { SAL_S18 as C } from "../../components/hypotheses-sal.js";

const nf = (n) => n.toLocaleString("fr-FR");

export default {
  path: "/salaries/pension-moyenne-taux-remplacement-salaries",
  type: "guide",
  title: "Pension moyenne et taux de remplacement d'un salarié",
  description:
    "Pension moyenne et taux de remplacement d'un salarié du privé : chiffres DREES et COR datés, cadre et non-cadre, écart femmes-hommes, limites des moyennes.",
  h1: "Pension d'un salarié : montant moyen et taux de remplacement",
  label: "Pension moyenne et taux de remplacement",
  resume:
    "Les pensions moyennes (DREES) et les taux de remplacement (COR) du salarié du privé, cadre et non-cadre, hommes et femmes, avec la définition de chaque chiffre et les limites des moyennes.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "Quelle est la pension moyenne d'un retraité du privé ?",
      a: `Selon la DREES, la pension brute moyenne de droit direct des retraités du régime général à titre principal s'élevait à ${nf(C.pensionRegimeGeneral)} € par mois fin ${C.anneeDonnees}, contre ${nf(C.pensionTousRetraites)} € pour l'ensemble des retraités, tous régimes. Ce sont des montants bruts de carrières très diverses.`,
    },
    {
      q: "Quelle est la pension moyenne d'un salarié à carrière complète ?",
      a: `La DREES indique ${nf(C.pensionRegimeGeneralCarriereComplete)} € bruts par mois fin ${C.anneeDonnees} pour les retraités du régime général à titre principal ayant une carrière complète, et ${nf(C.pensionTousCarriereComplete)} € pour l'ensemble des retraités à carrière complète. Une carrière complète relève le niveau moyen.`,
    },
    {
      q: "Qu'est-ce que le taux de remplacement ?",
      a: "Le taux de remplacement rapporte le niveau de la pension de retraite à celui du revenu d'activité. Il peut être calculé en brut ou en net, au départ ou en cours de retraite. Avant de comparer deux chiffres, il faut vérifier leur définition, leur année et le profil de carrière retenu.",
    },
    {
      q: "Quel est le taux de remplacement d'un cadre et d'un non-cadre ?",
      a: `Dans le rapport du COR de juin 2026, le cas type d'un non-cadre du privé de la génération ${C.corGeneration}, parti à l'âge d'ouverture des droits, affiche un taux de remplacement net de ${C.corNonCadre.toLocaleString("fr-FR")} %, et celui d'un cadre ${C.corCadre.toLocaleString("fr-FR")} %. Ce sont des cas types, pas des moyennes observées.`,
    },
    {
      q: "Pourquoi le taux de remplacement d'un cadre est-il plus faible ?",
      a: "La pension de base et une partie de la complémentaire sont calculées dans la limite du plafond de la sécurité sociale, alors que le salaire d'un cadre peut le dépasser. La part du salaire située au-dessus du plafond ouvre moins de droits, ce qui abaisse le taux rapporté au dernier salaire.",
    },
    {
      q: "Pourquoi la pension des femmes est-elle plus basse que celle des hommes ?",
      a: `Selon la DREES, la pension moyenne du régime général est de ${nf(C.pensionRegimeGeneralFemmes)} € bruts par mois pour les femmes et de ${nf(C.pensionRegimeGeneralHommes)} € pour les hommes (fin ${C.anneeDonnees}). L'écart reflète des carrières plus courtes, plus de temps partiel et des salaires plus faibles.`,
    },
    {
      q: "Peut-on comparer sa pension à la pension moyenne ?",
      a: "La comparaison a peu de valeur individuelle : les moyennes mélangent des carrières, des générations et des régimes différents. Votre estimation personnelle se lit sur le relevé de carrière et l'estimation indicative globale d'info-retraite.fr, qui tiennent compte de votre parcours réel.",
    },
    {
      q: "Les pensions moyennes sont-elles brutes ou nettes ?",
      a: "Les pensions moyennes de la DREES citées ici sont brutes, c'est-à-dire avant CSG, CRDS, cotisation d'assurance maladie et impôt sur le revenu. Le montant versé est inférieur. Les taux de remplacement du COR utilisés ici sont, eux, calculés en net.",
    },
  ],
};
