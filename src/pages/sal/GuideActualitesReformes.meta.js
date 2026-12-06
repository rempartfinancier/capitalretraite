import { AGIRC_ARRCO as AA } from "../../components/hypotheses.js";

export default {
  path: "/salaries/actualites-reformes-retraite-salaries",
  type: "guide",
  title: "Réforme retraite salariés : ce qui est voté et à suivre",
  description:
    "Réforme des retraites 2023 suspendue, revalorisation Agirc-Arrco, épargne retraite, travaux du COR : ce qui est voté, daté et sourcé pour un salarié du privé.",
  h1: "Retraite des salariés : réformes et actualités à suivre",
  label: "Réformes et actualités",
  resume:
    "Suspension de la réforme de 2023, revalorisation Agirc-Arrco, épargne retraite et épargne salariale, travaux du COR : les faits datés et sourcés, et comment distinguer le voté du débattu.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "La réforme des retraites de 2023 est-elle abrogée ?",
      a: "Non. La loi du 14 avril 2023 n'est pas abrogée : sa montée en charge est suspendue temporairement par l'article 105 de la loi de financement de la sécurité sociale pour 2026 (loi n° 2025-1403 du 30 décembre 2025). Le texte et la fiche Service-public F14043 précisent les générations concernées.",
    },
    {
      q: "Jusqu'à quand l'âge légal est-il figé ?",
      a: `Pour les assurés qui atteignent l'âge d'ouverture des droits entre le 1er septembre 2026 et le 1er janvier 2028, l'âge légal est figé à 62 ans et 9 mois. Au-delà de cette période, les règles dépendent de textes qui ne sont pas encore publiés : seul le Journal officiel fait foi.`,
    },
    {
      q: "De combien la retraite complémentaire Agirc-Arrco est-elle revalorisée en novembre 2026 ?",
      a: `Les partenaires sociaux ont décidé le 14 octobre 2026 une revalorisation de ${AA.tauxRevalorisationNovembre2026} % de la valeur de service du point, portée à ${String(AA.valeurServicePoint).replace(".", ",")} € à compter du 1er novembre 2026. Elle s'applique aux points acquis, chaque année sur décision des partenaires sociaux.`,
    },
    {
      q: "Un projet de réforme annoncé dans la presse change-t-il mes droits ?",
      a: "Non. Un projet, une proposition ou une annonce ne modifie aucun droit tant qu'un texte n'est pas voté, promulgué et publié au Journal officiel. Les règles applicables sont celles de Légifrance et des fiches Service-public, Assurance retraite et Agirc-Arrco à la date du départ.",
    },
    {
      q: "Le COR fixe-t-il les règles de la retraite ?",
      a: "Non. Le Conseil d'orientation des retraites est une instance d'expertise : il publie un rapport annuel, des projections et des analyses. Ses scénarios ne sont pas des prévisions et n'ont aucune valeur normative ; c'est le législateur et les partenaires sociaux qui décident.",
    },
    {
      q: "L'épargne retraite et l'épargne salariale ont-elles changé récemment ?",
      a: "Le PER a remplacé les anciens produits depuis le 1er octobre 2019 (loi PACTE), et la loi du 29 novembre 2023 a élargi les dispositifs de partage de la valeur. Plafonds et fiscalité sont fixés chaque année : les valeurs de l'année sont à lire sur Service-public ou le BOFiP.",
    },
    {
      q: "Comment suivre l'actualité retraite sans se tromper de source ?",
      a: "Les sources fiables sont Légifrance pour les textes, Service-public et l'Assurance retraite pour les règles du régime de base, agirc-arrco.fr pour la complémentaire et cor-retraites.fr pour les analyses. Vérifier la date de la page, car une règle peut avoir été modifiée depuis.",
    },
  ],
};
