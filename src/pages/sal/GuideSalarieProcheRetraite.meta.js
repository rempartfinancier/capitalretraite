import { RETRAITE_PROGRESSIVE_CUMUL as RP, V4_EPARGNE_SALARIALE as ES, V4_RACHAT_TRIMESTRES as RT, REGIME_GENERAL as RG } from "../../components/hypotheses.js";

export default {
  path: "/salaries/salarie-proche-retraite-que-faire",
  type: "guide",
  title: "Salarié proche de la retraite : démarches et choix à faire",
  description:
    "Salarié à moins de cinq ans de la retraite : relevé de carrière, estimation, date de départ, rachat, indemnité, PEE, PER, cumul ou retraite progressive.",
  h1: "Salarié proche de la retraite : les démarches et choix à faire",
  label: "Salarié proche de la retraite",
  resume:
    "Les démarches et les choix d'un salarié à moins de cinq ans du départ : relevé de carrière, estimation, date de départ, rachat, indemnité, épargne salariale et activité après la retraite.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "À partir de quand faut-il préparer son départ à la retraite ?",
      a: "Il n'y a pas de date légale de début, mais plusieurs démarches demandent du temps : corriger le relevé de carrière, éventuellement racheter des trimestres, informer l'employeur. Commencer environ cinq ans avant la date envisagée laisse la marge de corriger une anomalie ou de comparer plusieurs dates de départ.",
    },
    {
      q: "Comment vérifier son relevé de carrière avant de partir ?",
      a: "Le relevé de carrière se consulte sur l'espace personnel Info-retraite ou sur lassuranceretraite.fr. Il liste les trimestres et les salaires portés au compte, ainsi que les points Agirc-Arrco. En cas d'oubli (période d'emploi, d'études, de maladie), une demande de reconstitution de carrière avec justificatifs permet de faire rectifier le compte.",
    },
    {
      q: "Peut-on racheter des trimestres juste avant la retraite ?",
      a: `Oui, sous conditions : le rachat est possible avant ${RT.ageMaxRachat} ans, tant qu'aucune pension n'est demandée, dans la limite de ${RG.rachatTrimestresPlafond} trimestres pour les années d'études et incomplètes. Le coût est calculé par la caisse selon l'âge et le revenu. Il se compare à d'autres usages de la même somme, sans résultat garanti.`,
    },
    {
      q: "L'indemnité de départ à la retraite est-elle imposable ?",
      a: "Oui. L'indemnité de départ à la retraite versée par l'employeur est en principe soumise à l'impôt sur le revenu et aux cotisations sociales, selon sa nature et le régime applicable. Son montant minimal dépend de la convention collective ou du code du travail. Un guide dédié détaille l'imposition et les usages possibles.",
    },
    {
      q: "Que devient mon épargne salariale à mon départ à la retraite ?",
      a: `Le PEE est en principe indisponible ${ES.delaiBlocagePeeAnnees} ans après chaque versement, mais la rupture du contrat de travail est un cas de déblocage anticipé, avec une demande à tout moment selon Service-public. Le PER collectif est conçu pour la retraite : sortie en capital ou en rente selon le règlement. Les gains restent soumis aux prélèvements sociaux.`,
    },
    {
      q: "Peut-on continuer à travailler après avoir demandé sa retraite ?",
      a: `Oui, de deux façons. La retraite progressive permet de travailler entre ${RP.quotiteMin} % et ${RP.quotiteMax} % d'un temps complet en percevant une fraction de la pension, sous conditions d'âge et de trimestres. Le cumul emploi-retraite suppose d'avoir liquidé toutes ses pensions, avec des règles de plafonnement qui évoluent en 2027.`,
    },
    {
      q: "Un simulateur donne-t-il le montant exact de ma pension ?",
      a: "Non. Un simulateur donne une estimation indicative fondée sur les données du compte et sur des hypothèses de carrière. Le montant définitif est fixé par les caisses à l'étude du dossier de retraite. Les estimations officielles de l'Assurance retraite et de l'Agirc-Arrco restent la référence, un simulateur privé servant à comparer des scénarios.",
    },
  ],
};
