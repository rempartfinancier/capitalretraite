// FAQ de la page « Combien capitaliser pour sa retraite selon l'âge et le revenu ».
// Chiffres calculés depuis hypotheses.js et capitalisation-calculs.js (aucun montant en dur).
import { CAPITAL_COMPLEMENT, DECUMULATION, V5_SCENARIOS, euros, pct } from "../../components/hypotheses.js";
import { capitalPourRente, versementPourCapital } from "../capitalisation-calculs.js";

const { defavorable: D, median: M, favorable: F, ageDepart, dureeRetraiteAnnees: duree, complementsMensuelsVisesEur } = V5_SCENARIOS;
const [petit, grand] = complementsMensuelsVisesEur;
const capital = (c, t) => capitalPourRente(c, t, duree);
const versement = (c, t, age) => versementPourCapital(capital(c, t), t, ageDepart - age);
const revenu = CAPITAL_COMPLEMENT.revenuCibleMensuelNet;
const ecart = revenu - CAPITAL_COMPLEMENT.pensionMensuelleNette;
const k100 = (n) => euros(Math.round(n / 100) * 100);
const part = (age, t) => Math.round((versement(ecart, t, age) / revenu) * 100);

export const FAQ = [
  {
    q: "Combien épargner pour sa retraite sans compter sur la pension ?",
    a: `Il faudrait financer tout le revenu. Pour ${euros(revenu)} par mois pendant ${duree} ans à ${ageDepart} ans, le capital va de ${k100(capital(revenu, F.rendementReelPct))} à ${k100(capital(revenu, D.rendementReelPct))} selon le scénario, soit ${euros(versement(revenu, M.rendementReelPct, 40))} par mois à 40 ans dans le scénario médian. C'est un cas extrême : vous toucherez une pension. Un rendement réel négatif exigerait davantage.`,
  },
  {
    q: "Combien avoir de côté à 65 ans pour compléter sa pension ?",
    a: `Pour ${euros(petit)} à ${euros(grand)} par mois pendant ${duree} ans, environ ${k100(capital(petit, M.rendementReelPct))} à ${k100(capital(grand, M.rendementReelPct))} à ${pct(M.rendementReelPct)} de rendement réel, et jusqu'à ${k100(capital(grand, D.rendementReelPct))} sans rendement. Une rente viagère de ${euros(grand)}, non indexée, demande ${k100((grand * 12 * 100) / DECUMULATION.tauxConversionRente65.max)} à ${k100((grand * 12 * 100) / DECUMULATION.tauxConversionRente65.min)} (conversion de ${pct(DECUMULATION.tauxConversionRente65.max)} à ${pct(DECUMULATION.tauxConversionRente65.min)}).`,
  },
  {
    q: "Combien avoir de côté à 50 ans pour sa retraite ?",
    a: `Partez du complément visé. Pour ${euros(petit)} par mois pendant ${duree} ans à ${ageDepart} ans, il faudra entre ${k100(capital(petit, F.rendementReelPct))} et ${k100(capital(petit, D.rendementReelPct))} au départ selon le scénario. En partant de zéro à 50 ans, cela représente ${euros(versement(petit, M.rendementReelPct, 50))} par mois dans le scénario médian, contre ${euros(versement(petit, F.rendementReelPct, 50))} dans le scénario favorable et ${euros(versement(petit, D.rendementReelPct, 50))} dans le défavorable.`,
  },
  {
    q: "La règle des 10 à 15 % du revenu est-elle un bon repère ?",
    a: `Elle peut suffire si vous commencez tôt, pas si vous commencez tard, et aucune source officielle ne la fonde. Dans notre exemple (revenu visé de ${euros(revenu)} net par mois, pension estimée de ${euros(CAPITAL_COMPLEMENT.pensionMensuelleNette)}), l'effort médian représente environ ${pct(part(30, M.rendementReelPct))} du revenu à 30 ans, ${pct(part(40, M.rendementReelPct))} à 40 ans et ${pct(part(50, M.rendementReelPct))} à 50 ans.`,
  },
  {
    q: "Combien capitaliser à 30 ans pour viser 1 000 € de complément ?",
    a: `Pour un complément de ${euros(grand)} par mois pendant ${duree} ans à partir de ${ageDepart} ans, l'effort mensuel à 30 ans est de ${euros(versement(grand, M.rendementReelPct, 30))} dans le scénario médian (rendement réel de ${pct(M.rendementReelPct)}), de ${euros(versement(grand, F.rendementReelPct, 30))} dans le scénario favorable et de ${euros(versement(grand, D.rendementReelPct, 30))} dans le scénario défavorable. Un rendement réel négatif exigerait davantage.`,
  },
  {
    q: "Pourquoi commencer tôt change-t-il autant l'effort d'épargne ?",
    a: `Parce que vos versements s'étalent sur plus d'années et ont plus de temps pour rapporter. Pour le même objectif de ${euros(grand)} par mois, le scénario médian demande ${euros(versement(grand, M.rendementReelPct, 30))} par mois à 30 ans, contre ${euros(versement(grand, M.rendementReelPct, 50))} à 50 ans, soit ${(versement(grand, M.rendementReelPct, 50) / versement(grand, M.rendementReelPct, 30)).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} fois plus. En contrepartie, vous dépendez davantage des rendements, qui ne sont pas garantis.`,
  },
  {
    q: "Comment estimer sa pension avant de calculer son épargne ?",
    a: `Commencez par le portail officiel info-retraite.fr, qui donne une estimation de pension à partir du relevé de carrière. Calculez ensuite l'écart avec le revenu visé : avec ${euros(CAPITAL_COMPLEMENT.pensionMensuelleNette)} de pension pour ${euros(revenu)} visés, il reste ${euros(ecart)} par mois à financer, soit un taux de remplacement de ${pct(Math.round((CAPITAL_COMPLEMENT.pensionMensuelleNette / revenu) * 100))} dans l'exemple.`,
  },
  {
    q: "Quel rendement réel retenir pour simuler une retraite par capitalisation ?",
    a: `Testez-en plusieurs. Nous en utilisons trois, ${pct(D.rendementReelPct)}, ${pct(M.rendementReelPct)} et ${pct(F.rendementReelPct)} par an, après inflation et après frais. Aucun n'est une prévision, et un rendement réel négatif reste possible. Les montants sont en euros constants : ${euros(grand)} correspondent au pouvoir d'achat d'aujourd'hui. Le calcul ignore la fiscalité à la sortie, qui réduira le revenu net.`,
  },
  {
    q: "Comment simuler sa retraite par capitalisation ?",
    a: `Fixez un revenu visé, estimez la pension sur info-retraite.fr, calculez l'écart, puis convertissez-le en capital et en versement mensuel selon votre âge et trois rendements réels. Les tableaux de ce guide donnent des repères par âge. Le simulateur de retraite du site refait le calcul avec votre versement, votre durée et votre rendement.`,
  },
];
