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
    a: `Le plus tôt possible, même avec un petit montant. Dans notre exemple (rendement réel de ${pct(M.rendementReelPct)}, départ à ${ageDepart} ans), viser ${euros(GRAND)} par mois pendant ${duree} ans demande environ ${euros(e30)} par mois dès 30 ans, contre ${euros(e40)} dès 40 ans. Ce rendement n'est pas garanti.`,
  },
  {
    q: "Est-il trop tard pour se constituer une retraite par capitalisation à 50 ans ?",
    a: `Non, mais il faut verser davantage chaque mois. Dans notre exemple à ${pct(M.rendementReelPct)} réel, viser ${euros(PETIT)} par mois demande environ ${euros(effort(50, PETIT, M))} par mois de ${50} à ${ageDepart} ans, et ${euros(e50)} pour ${euros(GRAND)}. Si c'est trop, visez un complément plus modeste ou un départ plus tardif.`,
  },
  {
    q: "Que faire à 60 ans pour compléter sa retraite ?",
    a: `À 60 ans, il reste peu d'années pour capitaliser : viser ${euros(PETIT)} par mois pendant ${duree} ans demande environ ${euros(effort(60, PETIT, M))} par mois sur ${ageDepart - 60} ans, dans notre exemple. Comptez plutôt sur l'épargne que vous avez déjà, l'âge de départ, le niveau de complément visé et la manière de retirer.`,
  },
  {
    q: "Combien épargner par mois pour avoir 1 000 euros de complément ?",
    a: `Cela dépend du temps disponible et du rendement. Dans notre exemple (départ à ${ageDepart} ans, complément versé ${duree} ans, euros constants), le rendement réel de ${pct(M.rendementReelPct)} donne environ ${euros(e40)} par mois pour ${euros(GRAND)} dès 40 ans, et environ ${euros(e55)} dès 55 ans. À ${pct(D.rendementReelPct)}, l'effort est nettement plus lourd.`,
  },
  {
    q: "Quelle enveloppe choisir selon son âge : PER, assurance-vie ou PEA ?",
    a: "Regardez d'abord quand vous aurez besoin de l'argent. Le PER est en principe bloqué jusqu'à la retraite et intéresse surtout les tranches d'imposition élevées. L'assurance-vie reste disponible. Le PEA est lié aux actions et demande du temps devant soi. Comparez aussi les frais.",
  },
  {
    q: "Quelle part de ma retraite la capitalisation peut-elle couvrir ?",
    a: `Elle complète la pension de répartition, sans la remplacer. Selon le COR (rapport de juin 2026), la pension moyenne représente ${pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} du revenu d'activité moyen en 2025, et ${pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070 dans le scénario de référence. Votre part se calcule à partir de votre relevé de carrière.`,
  },
  {
    q: "Peut-on préparer sa retraite sans rien bloquer ?",
    a: "Oui, avec une assurance-vie, un PEA, un compte-titres ou de l'immobilier, en plus d'une épargne de précaution. L'immobilier reste toutefois long à revendre. Vous renoncez en échange à certains avantages fiscaux réservés à l'épargne bloquée, comme la déduction des versements sur un PER.",
  },
  {
    q: "Quelles erreurs éviter quand on commence tard ?",
    a: "Ne prenez pas plus de risque pour rattraper le retard, et ne bloquez pas une épargne dont vous pourriez avoir besoin. Regardez les frais, et ne reportez pas encore. Chiffrez l'écart avec votre relevé de carrière, puis ajustez le montant, l'âge de départ et le complément visé.",
  },
];
