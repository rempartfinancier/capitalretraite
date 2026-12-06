import { SAL_S05 as C } from "../../components/hypotheses-sal.js";
import { ESTIMATION_PENSION_NOV2026 as EP } from "../../components/hypotheses.js";

export default {
  path: "/salaries/cdd-interim-multi-employeurs-retraite",
  type: "guide",
  title: "Retraite en CDD, intérim ou multi-employeurs : vos droits",
  description:
    "CDD, intérim, CDI intérimaire ou plusieurs employeurs : trimestres validés, points Agirc-Arrco, chômage, relevé de carrière et épargne possible. Exemples.",
  h1: "Retraite en CDD, intérim ou multi-employeurs : vos droits",
  label: "Retraite CDD, intérim, multi-employeurs",
  resume:
    "Comment sont validés les trimestres et les points Agirc-Arrco en CDD, en intérim ou avec plusieurs employeurs, ce que change le chômage et quelle épargne reste possible malgré l'instabilité.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "Les missions d'intérim comptent-elles pour la retraite ?",
      a: "Oui. Le salaire d'une mission d'intérim est soumis aux cotisations de retraite de base et complémentaire, comme celui d'un CDI. Les trimestres se valident selon le total des rémunérations de l'année, quel que soit le nombre de missions ou d'agences d'intérim concernées.",
    },
    {
      q: "Combien de trimestres valide-t-on avec un CDD court ?",
      a: `Un trimestre est validé par tranche de salaire soumis à cotisations équivalant à ${EP.heuresSmicParTrimestre} heures de Smic, dans la limite de ${EP.trimestresMaxParAn} trimestres par an. Un CDD de quelques semaines peut donc valider zéro, un ou plusieurs trimestres selon sa rémunération, et celles des autres contrats de l'année s'y ajoutent.`,
    },
    {
      q: "Que se passe-t-il avec plusieurs employeurs la même année ?",
      a: "Les rémunérations soumises à cotisations versées par tous les employeurs de l'année sont additionnées pour valider les trimestres de la retraite de base. Chaque employeur déclare ses propres cotisations ; les points Agirc-Arrco s'ajoutent sur un même compte. Le relevé de carrière permet de contrôler l'ensemble.",
    },
    {
      q: "Les périodes de chômage entre deux contrats comptent-elles ?",
      a: `Le chômage indemnisé valide un trimestre par période de ${C.joursChomageParTrimestre} jours indemnisés, dans la limite de ${EP.trimestresMaxParAn} trimestres par an. Le chômage non indemnisé peut être pris en compte dans des limites fixées par les textes. France Travail transmet les périodes indemnisées à l'Assurance retraite.`,
    },
    {
      q: "Un CDI intérimaire change-t-il quelque chose pour la retraite ?",
      a: "Le CDI intérimaire est un contrat à durée indéterminée conclu avec une entreprise de travail temporaire. Les salaires, y compris ceux des périodes sans mission lorsqu'ils sont rémunérés, sont soumis aux cotisations et ouvrent donc des droits comme ceux d'un CDI classique.",
    },
    {
      q: "Peut-on avoir un PEE en CDD ou en intérim ?",
      a: `Oui, sous conditions. Lorsque le plan est ouvert à tous les salariés, l'entreprise ne peut pas exiger plus de ${C.ancienneteMaxMoisPee} mois d'ancienneté, et l'ancienneté additionne les contrats exécutés sur la période de calcul et les douze mois précédents. L'accès dépend de l'accord de l'entreprise ; pour l'intérim, se renseigner auprès de l'agence.`,
    },
    {
      q: "Le PER individuel convient-il à une carrière instable ?",
      a: "Le PER individuel n'exige aucun contrat particulier : les versements sont libres, en montant et en date. Il comporte néanmoins un blocage jusqu'à la retraite, sauf cas de déblocage prévus par la loi, des frais et un risque de perte en capital. L'épargne de précaution se constitue en priorité.",
    },
    {
      q: "Comment vérifier que tous mes contrats ont été pris en compte ?",
      a: "Le relevé de carrière, disponible sur info-retraite.fr, liste les années et les trimestres validés. Conserver les bulletins de paie et les contrats de chaque mission permet de demander une correction à l'Assurance retraite ou à l'Agirc-Arrco si une période ou un employeur est absent.",
    },
  ],
};
