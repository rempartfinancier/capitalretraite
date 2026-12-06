import { AGIRC_ARRCO, REGIME_GENERAL, V4_EPARGNE_SALARIALE } from "../../components/hypotheses.js";

export default {
  path: "/salaries/non-cadres-retraite-salaries-prive",
  type: "guide",
  title: "Retraite d'un salarié non-cadre : base et Agirc-Arrco",
  description:
    "Retraite d'un salarié non-cadre du privé : pension de base, points Agirc-Arrco, taux de remplacement, effet des primes et marges de manœuvre. Exemples chiffrés.",
  h1: "Retraite d'un salarié non-cadre : régime général et Agirc-Arrco",
  label: "Retraite d'un salarié non-cadre",
  resume:
    "Comment se composent la pension de base et la retraite complémentaire d'un salarié non-cadre du privé, avec des exemples chiffrés illustratifs et les marges de manœuvre avant le départ.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "Un non-cadre cotise-t-il à l'Agirc-Arrco ?",
      a: "Oui. Depuis la fusion de l'Agirc et de l'Arrco au 1er janvier 2019, tous les salariés du privé, cadres ou non, cotisent à l'Agirc-Arrco. Le non-cadre cotise surtout sur la tranche 1, jusqu'au plafond annuel de la sécurité sociale, et sur la tranche 2 au-delà de ce plafond.",
    },
    {
      q: "Combien de points Agirc-Arrco un non-cadre acquiert-il chaque année ?",
      a: `Le nombre de points dépend du salaire brut et de la valeur d'achat du point, fixée à ${AGIRC_ARRCO.valeurAchatPoint2026.toLocaleString("fr-FR")} € en 2026. Sur la tranche 1, le taux de calcul des points est de ${AGIRC_ARRCO.tauxCalculPointsT1.toLocaleString("fr-FR")} % du salaire : plus le salaire est élevé, plus les points sont nombreux.`,
    },
    {
      q: "Quelle part de la retraite vient de la complémentaire pour un non-cadre ?",
      a: "La part dépend de la carrière et du niveau de salaire. Pour un salaire inférieur au plafond de la sécurité sociale, la pension de base représente la plus grande part, la complémentaire Agirc-Arrco complétant l'ensemble. Les relevés de l'espace personnel Info-retraite donnent la répartition de chaque situation.",
    },
    {
      q: "Les primes comptent-elles pour la retraite d'un non-cadre ?",
      a: "Les primes soumises à cotisations entrent dans l'assiette de la retraite complémentaire et augmentent les points. Pour la retraite de base, seule la part du salaire située sous le plafond de la sécurité sociale compte. Les éléments non soumis à cotisations n'ouvrent pas de droits.",
    },
    {
      q: "Une carrière incomplète réduit-elle la pension de base d'un non-cadre ?",
      a: `Oui, de deux façons. La pension est proratisée selon le nombre de trimestres validés rapporté à la durée requise, et une décote de ${REGIME_GENERAL.decoteParTrimestre.toLocaleString("fr-FR")} point par trimestre manquant, dans la limite de ${REGIME_GENERAL.decotePlafondTrimestres} trimestres, peut s'appliquer. À ${REGIME_GENERAL.ageTauxPleinAutomatique} ans, le taux plein est acquis automatiquement.`,
    },
    {
      q: "Quel est le taux de remplacement d'un salarié non-cadre ?",
      a: "Le taux de remplacement rapporte la pension au dernier salaire. Il varie avec la carrière, le niveau de salaire et l'âge de départ. Les exemples de ce guide sont illustratifs et ne constituent pas une projection : seul le relevé officiel du régime donne une estimation personnelle.",
    },
    {
      q: "Peut-on compléter sa retraite de non-cadre avec l'épargne salariale ?",
      a: `Oui, si l'entreprise propose un plan d'épargne salariale. Les sommes d'un PEE sont en principe indisponibles pendant ${V4_EPARGNE_SALARIALE.delaiBlocagePeeAnnees} ans à compter de chaque versement, sauf cas de déblocage anticipé. Le PER collectif peut recevoir l'abondement de l'employeur. L'épargne comporte des risques de perte en capital.`,
    },
  ],
};
