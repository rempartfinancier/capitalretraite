// FAQ de la page « Retraite par capitalisation : que faire à 30, 40, 50, 60 ans ».
// Calculs partagés avec la page (export CALCULS_AGE) : tout vient de hypotheses.js
// et de capitalisation-calculs.js, aucun montant en dur.
import { V5_COR, V5_SCENARIOS, euros, pct } from "../../components/hypotheses.js";
import { capitalPourRente, versementPourCapital } from "../capitalisation-calculs.js";

const { defavorable: D, median: M, favorable: F, ageDepart, dureeRetraiteAnnees: duree, complementsMensuelsVisesEur } = V5_SCENARIOS;
const [PETIT, GRAND] = complementsMensuelsVisesEur;
export const AGES = [30, 40, 50, 55, 60];

// Capital nécessaire à l'âge de départ pour un complément mensuel (euros constants) pendant `duree` ans.
const capitalCible = (complement, s) => capitalPourRente(complement, s.rendementReelPct, duree);
// Versement mensuel constant, de `age` à l'âge de départ, pour atteindre ce capital.
const effort = (age, complement, s) =>
  versementPourCapital(capitalCible(complement, s), s.rendementReelPct, ageDepart - age);

export const CALCULS_AGE = { capitalCible, effort, horizon: (age) => ageDepart - age };

const e30 = effort(30, GRAND, M);
const e40 = effort(40, GRAND, M);
const e50 = effort(50, GRAND, M);
const e55 = effort(55, GRAND, M);
const e60 = effort(60, GRAND, M);

export const FAQ = [
  {
    q: "À quel âge faut-il commencer à épargner pour sa retraite ?",
    a: `Commencer tôt réduit l'effort mensuel, car la durée joue. Dans notre illustration (rendement réel de ${pct(M.rendementReelPct)}, départ à ${ageDepart} ans), viser ${euros(GRAND)} par mois pendant ${duree} ans demande environ ${euros(e30)} par mois dès 30 ans, contre ${euros(e40)} dès 40 ans. Ce n'est ni une prévision ni une promesse.`,
  },
  {
    q: "Est-il trop tard pour se constituer une retraite par capitalisation à 50 ans ?",
    a: `Il n'est pas trop tard, mais l'effort mensuel est plus élevé. Dans notre illustration à ${pct(M.rendementReelPct)} réel, viser ${euros(PETIT)} par mois demande environ ${euros(effort(50, PETIT, M))} par mois de ${50} à ${ageDepart} ans, et ${euros(e50)} pour ${euros(GRAND)}. Les leviers sont alors le montant, l'âge de départ et le complément visé.`,
  },
  {
    q: "Que faire à 60 ans pour compléter sa retraite ?",
    a: `À 60 ans, il reste peu d'années pour capitaliser : viser ${euros(PETIT)} par mois pendant ${duree} ans demande environ ${euros(effort(60, PETIT, M))} par mois sur ${ageDepart - 60} ans, dans notre illustration. Les leviers deviennent l'épargne déjà constituée, le choix de l'âge de départ, le niveau de complément visé et la manière de retirer.`,
  },
  {
    q: "Combien épargner par mois pour avoir 1 000 euros de complément ?",
    a: `Cela dépend du temps disponible et du rendement. Dans notre illustration (départ à ${ageDepart} ans, complément versé ${duree} ans, euros constants), le rendement réel de ${pct(M.rendementReelPct)} donne environ ${euros(e40)} par mois pour ${euros(GRAND)} dès 40 ans, et environ ${euros(e55)} dès 55 ans. À ${pct(D.rendementReelPct)}, l'effort est nettement plus lourd.`,
  },
  {
    q: "Quelle enveloppe choisir selon son âge : PER, assurance-vie ou PEA ?",
    a: "Il n'existe pas de choix universel : chaque enveloppe a ses règles de disponibilité, de fiscalité et de frais. Le PER est en principe bloqué jusqu'à la retraite, l'assurance-vie reste disponible, le PEA est lié aux actions. Le bon choix dépend de l'horizon, de la tranche d'imposition et du besoin de liquidité.",
  },
  {
    q: "Quelle part de ma retraite la capitalisation peut-elle couvrir ?",
    a: `Elle complète la pension de répartition, elle ne la remplace pas. Selon le COR (rapport de juin 2026), la pension moyenne représente ${pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} du revenu d'activité moyen en 2025, et ${pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070 dans le scénario de référence. La part à capitaliser se calcule à partir de votre relevé de carrière.`,
  },
  {
    q: "Peut-on préparer sa retraite sans rien bloquer ?",
    a: "Oui, en combinant des supports disponibles (assurance-vie, PEA, compte-titres, immobilier) et une épargne de précaution. La liquidité a toutefois un coût : certains avantages fiscaux, comme la déduction des versements sur un PER, sont réservés à l'épargne bloquée. Chacun arbitre entre disponibilité, fiscalité et discipline d'épargne.",
  },
  {
    q: "Quelles erreurs éviter quand on commence tard ?",
    a: "Les erreurs courantes sont de prendre plus de risque pour rattraper le retard, de bloquer l'épargne dont on pourrait avoir besoin, d'ignorer les frais, ou de reporter encore. Mieux vaut chiffrer l'écart avec un relevé de carrière, puis ajuster le montant, l'horizon et le complément visé, sans promesse de rendement.",
  },
];
