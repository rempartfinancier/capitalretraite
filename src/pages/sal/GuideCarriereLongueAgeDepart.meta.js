import { REGIME_GENERAL as RG } from "../../components/hypotheses.js";
import { SAL_S13 as C } from "../../components/hypotheses-sal.js";

export default {
  path: "/salaries/carriere-longue-age-depart-salaries",
  type: "guide",
  title: "Âge de départ, carrière longue, surcote et décote : salariés",
  description:
    "Salarié du privé : âge légal, suspension de la réforme de 2023, durée d'assurance par génération, carrière longue, décote, surcote, coefficients Agirc-Arrco.",
  h1: "Âge de départ, carrière longue, surcote et décote pour un salarié",
  label: "Âge de départ et carrière longue",
  resume:
    "Âge légal, durée d'assurance selon la génération, retraite anticipée pour carrière longue, décote, surcote et coefficients de solidarité Agirc-Arrco : ce qui change pour un salarié du privé.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "La réforme des retraites de 2023 s'applique-t-elle encore ?",
      a: "Sa montée en charge est suspendue temporairement par la loi de financement de la sécurité sociale pour 2026 (art. 105). Pour les assurés qui atteignent l'âge d'ouverture des droits entre le 1er septembre 2026 et le 1er janvier 2028, l'âge légal est figé à 62 ans et 9 mois. Les textes publiés évoluent : la fiche Service-public fait foi.",
    },
    {
      q: "Quel est l'âge légal de départ à la retraite d'un salarié du privé ?",
      a: "Il dépend de la génération. Il est de 62 ans et 9 mois pour la génération 1964 et, selon le calendrier de la loi de 2023, il augmente ensuite par paliers jusqu'à 64 ans pour la génération 1969. La suspension de la réforme fige l'âge de certaines générations jusqu'au 1er janvier 2028. Se reporter à la fiche officielle pour sa date de naissance.",
    },
    {
      q: "À quel âge la décote disparaît-elle pour un salarié ?",
      a: `Au régime général, la décote disparaît automatiquement à ${RG.ageTauxPleinAutomatique} ans, quel que soit le nombre de trimestres. Avant cet âge, elle s'applique par trimestre manquant, dans la limite de ${RG.decotePlafondTrimestres} trimestres. À l'Agirc-Arrco, la retraite complémentaire est versée sans minoration à ${RG.ageTauxPleinAutomatique} ans également.`,
    },
    {
      q: "Comment fonctionne la surcote ?",
      a: `La surcote majore la pension de base de ${RG.surcoteParTrimestre} % par trimestre cotisé au-delà de l'âge légal et de la durée d'assurance requise pour le taux plein. Elle ne concerne que les trimestres acquis après ces deux conditions. Les trimestres de surcote ne sont pas plafonnés, mais leur effet sur la pension totale dépend de la carrière et de la retraite complémentaire.`,
    },
    {
      q: "Qui peut partir en retraite anticipée pour carrière longue ?",
      a: "Les assurés qui ont commencé à travailler tôt (avant 16, 18, 20 ou 21 ans selon le cas) et justifient d'une durée d'assurance cotisée suffisante, déterminée par la génération, peuvent partir avant l'âge légal. L'âge de départ dépend de l'âge de début d'activité et de la génération. L'Assurance retraite instruit chaque dossier.",
    },
    {
      q: "Qu'est-ce que le coefficient de solidarité de l'Agirc-Arrco ?",
      a: `C'est une minoration temporaire de ${C.coefSolidariteTauxPct} % de la retraite complémentaire, appliquée pendant ${C.coefSolidariteDureeAnnees} ans maximum quand on liquide dès que l'on a le taux plein au régime de base. Elle peut être évitée en reportant le départ d'au moins un an, avec une majoration temporaire. Certaines situations en sont exonérées.`,
    },
    {
      q: "Peut-on connaître l'âge exact de son départ avec un simulateur ?",
      a: "Un simulateur donne une estimation fondée sur le compte de carrière et sur les règles en vigueur au moment de la simulation. Comme les règles de l'âge légal peuvent évoluer, seul le dossier instruit par les caisses fixe la date et le montant. L'estimation indicative globale d'Info-retraite reste la référence officielle.",
    },
  ],
};
