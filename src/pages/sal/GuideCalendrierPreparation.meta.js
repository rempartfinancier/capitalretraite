import { PER_PLAFOND as PP, V4_RACHAT_TRIMESTRES as R } from "../../components/hypotheses.js";

export default {
  path: "/salaries/calendrier-preparation-retraite-salarie",
  type: "guide",
  title: "Préparer sa retraite de salarié : calendrier à 40, 50, 55 ans",
  description:
    "Feuille de route pour préparer sa retraite de salarié du privé, de 40 ans à la dernière année : relevé de carrière, rachat, épargne, date et demande.",
  h1: "Préparer sa retraite de salarié : le calendrier à 40, 50 et 55 ans",
  label: "Préparer sa retraite : le calendrier par âge",
  resume:
    "Feuille de route du salarié du privé par tranche d'âge (40, 45, 50, 55, 58-60 ans, dernière année) : relevé de carrière, rachat, épargne, choix de la date et demande de retraite.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "À quel âge faut-il commencer à préparer sa retraite quand on est salarié ?",
      a: "Aucun texte ne fixe d'âge. Vers 40 ans, une première revue est un bon repère : la carrière est assez longue pour contenir des erreurs, et il reste du temps pour étaler l'épargne. Rien n'empêche de regarder plus tôt, puisque le compte personnel d'info-retraite.fr est ouvert dès l'entrée dans la vie active.",
    },
    {
      q: "Où consulter son relevé de carrière et ses points Agirc-Arrco ?",
      a: "Sur le compte personnel d'Info-retraite (info-retraite.fr), qui regroupe les droits de tous les régimes, avec le relevé de carrière et le nombre de points de retraite complémentaire. Les espaces personnels de l'Assurance retraite et de l'Agirc-Arrco donnent le détail par régime. Une anomalie se signale à la caisse concernée.",
    },
    {
      q: "Peut-on racheter des trimestres quand on est salarié ?",
      a: `Oui, pour les années d'études supérieures ayant donné lieu à un diplôme et pour les années incomplètes, dans la limite de ${R.trimestresMaxParAnneeCivile} trimestres par année civile et de 12 trimestres au total. La demande se fait à partir de ${R.ageMinEtudesEtIncompletes} ans et avant ${R.ageMaxRachat} ans, tant qu'aucune pension n'est demandée (Service-public, fiche F32743).`,
    },
    {
      q: "Les versements sur un PER sont-ils déductibles pour un salarié ?",
      a: `Sur option, les versements volontaires sur un PER individuel sont déductibles du revenu imposable dans la limite d'un plafond : ${PP.tauxRevenusActivite} % des revenus d'activité de l'année précédente, dans la limite de ${PP.multiplePassMaximum} fois le PASS, avec un plancher. L'économie d'impôt dépend de la tranche marginale ; la somme est bloquée jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi.`,
    },
    {
      q: "Que faire de son épargne salariale en fin de carrière ?",
      a: "Selon le dispositif, elle peut être disponible à la retraite. Le PER collectif sort en rente ou en capital selon son règlement, le PEE selon ses échéances. Avant de choisir, demandez au teneur de compte de l'entreprise les options ouvertes par votre plan et regardez l'impôt sur les gains.",
    },
    {
      q: "Quand faire sa demande de retraite ?",
      a: "La demande se dépose en ligne auprès de l'Assurance retraite, plusieurs mois avant la date de départ souhaitée, et vaut aussi demande auprès de l'Agirc-Arrco pour les salariés du privé. Les délais exacts et les pièces sont indiqués sur lassuranceretraite.fr et Service-public. Contrôlez votre relevé avant cette dernière année, car une correction prend du temps.",
    },
    {
      q: "La préparation change-t-elle si la carrière est hachée ou à temps partiel ?",
      a: "Les étapes sont les mêmes, mais le relevé de carrière demande plus de soin. Avec des interruptions, du temps partiel ou plusieurs employeurs, vérifiez que chaque trimestre est validé et chaque salaire reporté. S'il en manque, un rachat ou une épargne complémentaire se décide mieux à 45 ans qu'à 60.",
    },
  ],
};
