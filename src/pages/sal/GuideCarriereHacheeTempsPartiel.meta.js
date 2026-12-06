import { REGIME_GENERAL, RETRAITE_PROGRESSIVE_CUMUL as RP } from "../../components/hypotheses.js";

export default {
  path: "/salaries/carriere-hachee-temps-partiel-retraite-salarie",
  type: "guide",
  title: "Retraite avec carrière hachée, temps partiel ou multi-régimes",
  description:
    "Temps partiel, interruptions, plusieurs régimes : trimestres validés, calcul de la pension et leviers (rachat, surcotisation, retraite progressive).",
  h1: "Retraite et carrière hachée : temps partiel, interruptions, plusieurs régimes",
  label: "Carrière hachée, temps partiel, multi-régimes",
  resume:
    "Validation des trimestres à temps partiel, effet des interruptions de carrière, pension calculée sur plusieurs régimes, surcotisation, rachat et retraite progressive, avec des exemples chiffrés illustratifs.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "Le temps partiel fait-il perdre des trimestres de retraite ?",
      a: "Pas forcément. La validation d'un trimestre dépend de la rémunération soumise à cotisations de l'année, non du nombre d'heures travaillées. À partir de 600 heures de Smic sur l'année, quatre trimestres sont validés, ce qu'un temps partiel de 50 % atteint généralement. Le montant de la pension peut en revanche être plus faible.",
    },
    {
      q: "Combien de trimestres valide-t-on avec un temps partiel ?",
      a: "Chaque tranche de 150 heures de Smic de rémunération brute annuelle valide un trimestre, dans la limite de quatre par an. Pour un temps partiel payé au Smic, une quotité élevée ou moyenne suffit en général à obtenir les quatre trimestres ; une quotité faible peut en laisser manquer.",
    },
    {
      q: "Une carrière hachée réduit-elle toujours la pension ?",
      a: `Non, pas dans les mêmes proportions. La pension de base est calculée sur les 25 meilleures années : des années faibles ou vides peuvent ne pas peser si la carrière compte assez de bonnes années. En revanche, des trimestres manquants entraînent un prorata et, avant ${REGIME_GENERAL.ageTauxPleinAutomatique} ans, une décote de ${REGIME_GENERAL.decoteParTrimestre.toLocaleString("fr-FR")} point par trimestre manquant, dans la limite de ${REGIME_GENERAL.decotePlafondTrimestres} trimestres.`,
    },
    {
      q: "Comment est calculée la pension quand on a cotisé dans plusieurs régimes ?",
      a: "Pour les régimes alignés (régime général, salariés agricoles, artisans et commerçants), la pension est calculée comme pour une carrière unique et versée par un seul régime. Pour les autres régimes, dont la fonction publique, chaque régime calcule sa propre pension selon ses règles ; les durées sont toutefois additionnées pour apprécier le taux plein.",
    },
    {
      q: "Peut-on cotiser sur la base d'un temps plein en travaillant à temps partiel ?",
      a: "C'est possible dans le cadre d'un dispositif de surcotisation, qui suppose l'accord de l'employeur. Les cotisations sont alors calculées sur le salaire à temps plein, ce qui améliore les droits à retraite ; le surcoût est en général supporté en partie ou en totalité par le salarié. Les conditions sont à vérifier auprès de l'employeur et de l'Assurance retraite.",
    },
    {
      q: "Le rachat de trimestres est-il utile en cas de carrière incomplète ?",
      a: "Le rachat vise les années d'études et les années incomplètes. Il peut améliorer le taux et la durée d'assurance, mais son coût dépend de l'âge et du revenu, et il ne rend pas toujours un départ plus précoce possible. Il se compare à d'autres options, comme un versement sur un PER, avant toute décision.",
    },
    {
      q: "La retraite progressive convient-elle à un salarié à carrière hachée ?",
      a: `Elle suppose d'avoir atteint l'âge d'ouverture (${RP.ageRetraiteProgressive} ans pour les pensions prenant effet depuis le 1er septembre 2025), de justifier de ${RP.trimestresRetraiteProgressive} trimestres, tous régimes confondus, et de travailler entre ${RP.quotiteMin} et ${RP.quotiteMax} % d'un temps complet, avec l'accord de l'employeur. Une carrière hachée peut ne pas atteindre cette durée.`,
    },
    {
      q: "Comment faire corriger une carrière incomplète sur son relevé ?",
      a: "Le relevé de carrière se consulte sur info-retraite.fr ou sur l'espace personnel de l'Assurance retraite. Une période manquante se complète avec des justificatifs (bulletins de salaire, attestations d'employeur ou de France Travail, contrats). Plus la demande est faite tôt avant le départ, plus il reste de temps pour instruire le dossier.",
    },
  ],
};
