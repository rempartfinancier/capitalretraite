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
    a: `Si l'on ne comptait sur aucune pension, il faudrait financer tout le revenu visé : pour ${euros(revenu)} par mois pendant ${duree} ans à ${ageDepart} ans, le capital va de ${k100(capital(revenu, F.rendementReelPct))} à ${k100(capital(revenu, D.rendementReelPct))} selon le scénario, soit ${euros(versement(revenu, M.rendementReelPct, 40))} par mois à 40 ans dans le scénario médian. C'est un cas extrême, puisque les régimes obligatoires versent une pension : il sert surtout de repère de lecture. Un rendement réel négatif exigerait davantage.`,
  },
  {
    q: "Combien avoir de côté à 65 ans pour compléter sa pension ?",
    a: `Il n'existe pas de montant unique. Pour ${euros(petit)} à ${euros(grand)} par mois pendant ${duree} ans, il faut de l'ordre de ${k100(capital(petit, M.rendementReelPct))} à ${k100(capital(grand, M.rendementReelPct))} dans le scénario médian (rendement réel de ${pct(M.rendementReelPct)}), et jusqu'à ${k100(capital(grand, D.rendementReelPct))} si le capital ne rapporte rien. Ce sont des retraits programmés sur ${duree} ans, capital épuisé à la fin. Pour une rente viagère, avec un taux de conversion de ${pct(DECUMULATION.tauxConversionRente65.min)} à ${pct(DECUMULATION.tauxConversionRente65.max)}, il faudrait de l'ordre de ${k100((grand * 12 * 100) / DECUMULATION.tauxConversionRente65.max)} à ${k100((grand * 12 * 100) / DECUMULATION.tauxConversionRente65.min)} pour ${euros(grand)} par mois, sans indexation, à vérifier selon le contrat.`,
  },
  {
    q: "Combien avoir de côté à 50 ans pour sa retraite ?",
    a: `Il n'existe pas de montant unique. À titre d'illustration, un complément de ${euros(petit)} par mois pendant ${duree} ans à ${ageDepart} ans demande entre ${k100(capital(petit, F.rendementReelPct))} et ${k100(capital(petit, D.rendementReelPct))} selon le scénario. Partir de zéro à 50 ans suppose ensuite ${euros(versement(petit, M.rendementReelPct, 50))} par mois dans le scénario médian, contre ${euros(versement(petit, F.rendementReelPct, 50))} dans le scénario favorable et ${euros(versement(petit, D.rendementReelPct, 50))} dans le défavorable.`,
  },
  {
    q: "La règle des 10 à 15 % du revenu est-elle un bon repère ?",
    a: `C'est un repère de discussion, non sourcé : aucune source officielle ne la fonde. Dans notre exemple (revenu visé de ${euros(revenu)} net par mois, pension estimée de ${euros(CAPITAL_COMPLEMENT.pensionMensuelleNette)}), l'effort médian représente environ ${pct(part(30, M.rendementReelPct))} du revenu à 30 ans, ${pct(part(40, M.rendementReelPct))} à 40 ans et ${pct(part(50, M.rendementReelPct))} à 50 ans : le repère peut donc suffire tôt, pas tard.`,
  },
  {
    q: "Combien capitaliser à 30 ans pour viser 1 000 € de complément ?",
    a: `Pour un complément de ${euros(grand)} par mois pendant ${duree} ans à partir de ${ageDepart} ans, l'effort mensuel à 30 ans est de ${euros(versement(grand, M.rendementReelPct, 30))} dans le scénario médian (rendement réel de ${pct(M.rendementReelPct)}), de ${euros(versement(grand, F.rendementReelPct, 30))} dans le scénario favorable et de ${euros(versement(grand, D.rendementReelPct, 30))} dans le scénario défavorable. Un rendement réel négatif exigerait davantage.`,
  },
  {
    q: "Pourquoi commencer tôt change-t-il autant l'effort d'épargne ?",
    a: `Parce que l'horizon allonge la période pendant laquelle les versements travaillent. Pour le même objectif de ${euros(grand)} par mois, le scénario médian demande ${euros(versement(grand, M.rendementReelPct, 30))} par mois à 30 ans, contre ${euros(versement(grand, M.rendementReelPct, 50))} à 50 ans, soit ${(versement(grand, M.rendementReelPct, 50) / versement(grand, M.rendementReelPct, 30)).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} fois plus. En contrepartie, une part plus grande du capital final vient des rendements, qui ne sont pas garantis. Rien n'est garanti.`,
  },
  {
    q: "Comment estimer sa pension avant de calculer son épargne ?",
    a: `Le portail officiel info-retraite.fr donne une estimation de pension à partir du relevé de carrière : c'est la première étape. L'écart avec le revenu visé se calcule ensuite : avec ${euros(CAPITAL_COMPLEMENT.pensionMensuelleNette)} de pension pour ${euros(revenu)} visés, il reste ${euros(ecart)} par mois à financer, soit un taux de remplacement de ${pct(Math.round((CAPITAL_COMPLEMENT.pensionMensuelleNette / revenu) * 100))} dans l'exemple.`,
  },
  {
    q: "Quel rendement réel retenir pour simuler une retraite par capitalisation ?",
    a: `Un rendement réel est un rendement après inflation et après frais. Nous utilisons trois repères, ${pct(D.rendementReelPct)}, ${pct(M.rendementReelPct)} et ${pct(F.rendementReelPct)} par an, pour encadrer l'incertitude : aucun n'est une prévision, et ${pct(D.rendementReelPct)} n'est pas un plancher, un rendement réel négatif restant possible. Les montants sont en euros constants (${euros(grand)} correspondent au pouvoir d'achat d'aujourd'hui), à condition que le rendement réel supposé soit atteint, ce qui n'est pas garanti. Le calcul ignore la fiscalité à la sortie, qui réduit le revenu net réellement perçu selon l'enveloppe.`,
  },
  {
    q: "Comment simuler sa retraite par capitalisation ?",
    a: `Fixez un revenu visé, estimez la pension sur info-retraite.fr, calculez l'écart, puis convertissez-le en capital et en versement mensuel selon votre âge et trois rendements réels. Les tableaux de ce guide donnent les ordres de grandeur ; le simulateur de retraite du site permet de tester vos propres versement, durée et rendement.`,
  },
];
