// FAQ de la page « Combien capitaliser pour sa retraite selon l'âge et le revenu ».
// Chiffres calculés depuis hypotheses.js et capitalisation-calculs.js (aucun montant en dur).
import { CAPITAL_COMPLEMENT, V5_SCENARIOS, euros, pct } from "../../components/hypotheses.js";
import { capitalPourRente, versementPourCapital } from "../capitalisation-calculs.js";

const { defavorable: D, median: M, favorable: F, ageDepart, dureeRetraiteAnnees: duree, complementsMensuelsVisesEur } = V5_SCENARIOS;
const [petit, grand] = complementsMensuelsVisesEur;
const capital = (c, t) => capitalPourRente(c, t, duree);
const versement = (c, t, age) => versementPourCapital(capital(c, t), t, ageDepart - age);
const revenu = CAPITAL_COMPLEMENT.revenuCibleMensuelNet;
const ecart = revenu - CAPITAL_COMPLEMENT.pensionMensuelleNette;
const part = (age, t) => Math.round((versement(ecart, t, age) / revenu) * 100);

export const FAQ = [
  {
    q: "Combien faut-il épargner par mois pour sa retraite ?",
    a: `Cela dépend de l'écart à combler, de l'âge de départ et du rendement. Pour viser un complément de ${euros(grand)} par mois pendant ${duree} ans, il faut épargner entre ${euros(versement(grand, F.rendementReelPct, 40))} et ${euros(versement(grand, D.rendementReelPct, 40))} par mois à 40 ans, selon que le rendement réel est de ${pct(F.rendementReelPct)} ou de ${pct(D.rendementReelPct)}. Ce sont des illustrations, pas des prévisions.`,
  },
  {
    q: "Quel capital faut-il pour une rente de 1 000 € par mois ?",
    a: `Pour ${euros(grand)} par mois pendant ${duree} ans, en euros constants, il faut environ ${euros(capital(grand, M.rendementReelPct))} à ${ageDepart} ans avec un rendement réel de ${pct(M.rendementReelPct)}. Le besoin varie de ${euros(capital(grand, F.rendementReelPct))} (rendement réel de ${pct(F.rendementReelPct)}) à ${euros(capital(grand, D.rendementReelPct))} (rendement réel nul). Le capital est entièrement consommé à la fin de la période.`,
  },
  {
    q: "Combien avoir de côté à 50 ans pour sa retraite ?",
    a: `Il n'existe pas de montant unique. À titre d'illustration, un complément de ${euros(petit)} par mois pendant ${duree} ans à ${ageDepart} ans demande entre ${euros(capital(petit, F.rendementReelPct))} et ${euros(capital(petit, D.rendementReelPct))} selon le scénario. Partir de zéro à 50 ans suppose ensuite ${euros(versement(petit, M.rendementReelPct, 50))} par mois dans le scénario médian, contre ${euros(versement(petit, F.rendementReelPct, 50))} dans le scénario favorable et ${euros(versement(petit, D.rendementReelPct, 50))} dans le défavorable.`,
  },
  {
    q: "Quelle part de son revenu faut-il épargner pour la retraite ?",
    a: `La règle des 10 à 15 % est un repère de discussion, sans source officielle. Dans notre exemple (revenu visé de ${euros(revenu)} net par mois, pension estimée de ${euros(CAPITAL_COMPLEMENT.pensionMensuelleNette)}), l'effort médian représente environ ${pct(part(30, M.rendementReelPct))} du revenu à 30 ans, ${pct(part(40, M.rendementReelPct))} à 40 ans et ${pct(part(50, M.rendementReelPct))} à 50 ans.`,
  },
  {
    q: "Combien épargner par mois à 30 ans pour compléter sa retraite ?",
    a: `Pour un complément de ${euros(grand)} par mois pendant ${duree} ans à partir de ${ageDepart} ans, l'effort mensuel à 30 ans est de ${euros(versement(grand, M.rendementReelPct, 30))} dans le scénario médian (rendement réel de ${pct(M.rendementReelPct)}), de ${euros(versement(grand, F.rendementReelPct, 30))} dans le scénario favorable et de ${euros(versement(grand, D.rendementReelPct, 30))} dans le scénario défavorable.`,
  },
  {
    q: "Pourquoi commencer tôt change-t-il autant l'effort d'épargne ?",
    a: `Parce que l'horizon allonge la période pendant laquelle les versements travaillent. Pour le même objectif de ${euros(grand)} par mois, le scénario médian demande ${euros(versement(grand, M.rendementReelPct, 30))} par mois à 30 ans, contre ${euros(versement(grand, M.rendementReelPct, 50))} à 50 ans, soit ${(versement(grand, M.rendementReelPct, 50) / versement(grand, M.rendementReelPct, 30)).toLocaleString("fr-FR", { maximumFractionDigits: 1 })} fois plus. Rien n'est garanti.`,
  },
  {
    q: "Comment estimer sa pension avant de calculer son épargne ?",
    a: `Le portail officiel info-retraite.fr donne une estimation de pension à partir du relevé de carrière : c'est la première étape. L'écart avec le revenu visé se calcule ensuite : avec ${euros(CAPITAL_COMPLEMENT.pensionMensuelleNette)} de pension pour ${euros(revenu)} visés, il reste ${euros(ecart)} par mois à financer, soit un taux de remplacement de ${pct(Math.round((CAPITAL_COMPLEMENT.pensionMensuelleNette / revenu) * 100))} dans l'exemple.`,
  },
  {
    q: "Ce calcul tient-il compte de l'inflation ?",
    a: `Oui, les montants sont exprimés en euros constants : ${euros(grand)} correspondent au pouvoir d'achat d'aujourd'hui, et les rendements des scénarios (${pct(D.rendementReelPct)}, ${pct(M.rendementReelPct)}, ${pct(F.rendementReelPct)}) sont des rendements réels, nets de frais et d'inflation. Le calcul ignore en revanche la fiscalité à la sortie, qui réduit le revenu net réellement perçu selon l'enveloppe utilisée.`,
  },
];
