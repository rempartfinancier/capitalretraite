import { REGIME_GENERAL as RG, V4_RACHAT_TRIMESTRES as R } from "../../components/hypotheses.js";

export default {
  path: "/salaries/rachat-trimestres-annees-etudes-salaries",
  type: "guide",
  title: "Rachat de trimestres et d'années d'études : salariés",
  description:
    "Racheter ses années d'études ou années incomplètes en tant que salarié : conditions, barème selon l'âge, options, déduction fiscale et intérêt selon la situation.",
  h1: "Rachat de trimestres et d'années d'études : le point pour un salarié",
  label: "Rachat de trimestres et d'années d'études",
  resume:
    "Conditions, barème selon l'âge, choix entre taux seul et taux et durée, déduction fiscale du versement et situations où le rachat a un intérêt pour un salarié du privé.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "Quelles années peut-on racheter quand on est salarié ?",
      a: `Deux catégories : les années d'études supérieures ayant donné lieu à un diplôme, et les années incomplètes, c'est-à-dire celles où moins de quatre trimestres ont été validés. Le total est plafonné à ${RG.rachatTrimestresPlafond} trimestres, et à ${R.trimestresMaxParAnneeCivile} trimestres par année civile. Les conditions précises se vérifient sur la fiche officielle F32743 de Service-public.`,
    },
    {
      q: "À quel âge peut-on demander un rachat ?",
      a: `La demande se fait à partir de ${R.ageMinEtudesEtIncompletes} ans et avant ${R.ageMaxRachat} ans, tant qu'aucune pension n'a été demandée, selon Service-public (fiche F32743). Le prix dépend de l'âge à la date de la demande : il tend à augmenter avec l'âge, ce qui peut inciter à comparer plusieurs dates avant de se décider.`,
    },
    {
      q: "Quelle est la différence entre l'option taux seul et l'option taux et durée ?",
      a: "L'option « taux seul » ajoute les trimestres rachetés pour déterminer le taux de la pension, ce qui peut réduire une décote. L'option « taux et durée d'assurance » les compte aussi dans la durée d'assurance utilisée pour le prorata. Cette seconde option coûte davantage. Aucune ne crée de points Agirc-Arrco.",
    },
    {
      q: "Combien coûte un rachat de trimestres ?",
      a: "Le prix n'est pas fixe : il dépend de l'âge à la date de la demande, des revenus des dernières années, de l'option choisie et d'un barème publié par arrêté. Seul le simulateur de l'Assurance retraite donne un montant réel pour une situation donnée. Un devis est établi sur demande, sans engagement.",
    },
    {
      q: "Le rachat de trimestres est-il déductible des impôts ?",
      a: "Pour un salarié, le versement est déductible de la rémunération brute de l'année du rachat selon l'administration fiscale (BOFiP BOI-IR-BASE-20-60-10), puis, à défaut de revenu suffisant, d'autres revenus. L'économie dépend de la tranche marginale d'imposition. La pension future sera ensuite imposée comme toute pension.",
    },
    {
      q: "Les trimestres rachetés comptent-ils pour une retraite anticipée carrière longue ?",
      a: `Non. Les versements pour études ou années incomplètes demandés depuis le ${R.dateExclusionCarriereLongue} ne sont pas retenus comme trimestres cotisés pour l'ouverture d'une retraite anticipée pour carrière longue, selon les fiches officielles. Ils peuvent en revanche compter pour le taux ou la durée d'assurance, selon l'option retenue.`,
    },
    {
      q: "Peut-on étaler le paiement d'un rachat ?",
      a: `Oui, le versement peut être échelonné sur une durée de plusieurs années, selon le nombre de trimestres rachetés, avec une majoration liée à l'évolution des prix (Service-public, fiche F32743). Les durées possibles sont de ${R.echelonnement2a8Trimestres.join(" ou ")} ans pour 2 à 8 trimestres, et de ${R.echelonnement9aPlusTrimestres.join(", ")} ans pour 9 trimestres et plus.`,
    },
    {
      q: "Le rachat est-il toujours rentable ?",
      a: "Non. L'intérêt dépend de l'âge, de la décote évitée ou non, de la durée de perception de la pension, de la tranche d'imposition et du prix réel. Pour un salarié déjà au taux plein, le rachat n'augmente pas toujours la pension. Un devis et une simulation personnalisée permettent de comparer avant tout versement.",
    },
  ],
};
