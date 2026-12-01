// FAQ de la page « Risques de la retraite par capitalisation ».
// Calculs partagés avec la page (export CALCULS_RISQUES) : tout vient de hypotheses.js
// et de capitalisation-calculs.js, aucun montant en dur.
import { FISCALITE, GARANTIES, RETRAIT_CAPITAL, V5_RISQUES, V5_SCENARIOS, euros, pct } from "../../components/hypotheses.js";
import { capitalConstitue, capitalPourRente, tauxNetFrais, valeurReelle } from "../capitalisation-calculs.js";

const { defavorable: D, median: M, favorable: F, ageDepart, dureeRetraiteAnnees: duree, complementsMensuelsVisesEur, fraisAnnuelsComparaisonPct: FR, rendementBrutFraisPct, inflationPct, versementMensuelRef } = V5_SCENARIOS;
const GRAND = complementsMensuelsVisesEur[1];

// Séquence des rendements : retrait fixe en début d'année, puis rendement de l'année.
export function suiteSequence(sequence) {
  let solde = RETRAIT_CAPITAL.capitalIllustratif;
  return sequence.map((r) => {
    solde = (solde - RETRAIT_CAPITAL.retraitAnnuelSequence) * (1 + r / 100);
    return solde;
  });
}
const finDefav = suiteSequence(RETRAIT_CAPITAL.sequenceDefavorable).at(-1);
const finFav = suiteSequence(RETRAIT_CAPITAL.sequenceFavorable).at(-1);
const moyenne = (s) => s.reduce((a, x) => a + x, 0) / s.length;

// Frais : rendement net de frais converti en rendement réel, versement de référence, durée de retraite.
const reel = (brutPct, fraisPct) => ((1 + tauxNetFrais(brutPct, fraisPct) / 100) / (1 + inflationPct / 100) - 1) * 100;
const niveauxFrais = Object.entries(FR).map(([cle, frais]) => ({
  cle,
  frais,
  tauxReel: reel(rendementBrutFraisPct, frais),
  capital: capitalConstitue(versementMensuelRef, reel(rendementBrutFraisPct, frais), duree),
}));

export const CALCULS_RISQUES = {
  finDefav,
  finFav,
  moyenne: moyenne(RETRAIT_CAPITAL.sequenceDefavorable),
  niveauxFrais,
  valeur1000Reelle: valeurReelle(GRAND, inflationPct, duree),
  capitalLongevite: (annees, t) => capitalPourRente(GRAND, t, annees),
};

const reelFaible = niveauxFrais[0];
const reelEleve = niveauxFrais[2];

export const FAQ = [
  {
    q: "Quels sont les risques de la retraite par capitalisation ?",
    a: "Les principaux risques sont la baisse des marchés (et son moment), l'inflation, la longévité, les frais, le changement des règles fiscales, le blocage de l'épargne (notamment sur un PER) et la défaillance d'un établissement. Chacun peut être réduit par la diversification, la durée, la liquidité ou une rente partielle, mais aucun ne peut être entièrement éliminé.",
  },
  {
    q: "Que se passe-t-il en cas de krach juste avant la retraite ?",
    a: `Une baisse au départ pèse davantage que la même baisse plus tard. Dans notre exemple, avec ${euros(RETRAIT_CAPITAL.capitalIllustratif)} et ${euros(RETRAIT_CAPITAL.retraitAnnuelSequence)} retirés par an, deux séquences de rendements de même moyenne (${pct(CALCULS_RISQUES.moyenne)} par an) laissent ${euros(finDefav)} si les baisses viennent d'abord, contre ${euros(finFav)} si elles viennent à la fin.`,
  },
  {
    q: "L'inflation peut-elle faire fondre mon capital retraite ?",
    a: `Oui, si les rendements ne la dépassent pas. À ${pct(inflationPct)} d'inflation par an, ${euros(GRAND)} de revenu mensuel non revalorisé ne valent plus que ${euros(CALCULS_RISQUES.valeur1000Reelle)} de pouvoir d'achat d'aujourd'hui au bout de ${duree} ans. Les placements qui suivent les prix, les actifs réels et les rentes indexées limitent ce risque sans l'annuler.`,
  },
  {
    q: "Et si je vis plus longtemps que prévu ?",
    a: `C'est le risque de longévité. Selon l'INSEE, l'espérance de vie à 60 ans est en 2025 de ${V5_RISQUES.esperanceVie60Hommes2025.toLocaleString("fr-FR")} ans pour les hommes et de ${V5_RISQUES.esperanceVie60Femmes2025.toLocaleString("fr-FR")} ans pour les femmes (données provisoires) : une personne sur deux dépasse la moyenne. Financer ${duree + 5} ans plutôt que ${duree} ans exige ${euros(capitalPourRente(GRAND, M.rendementReelPct, duree + 5))} au lieu de ${euros(capitalPourRente(GRAND, M.rendementReelPct, duree))} pour ${euros(GRAND)} par mois (scénario médian).`,
  },
  {
    q: "Combien les frais coûtent-ils sur 25 ans ?",
    a: `Dans notre illustration (${euros(versementMensuelRef)} par mois pendant ${duree} ans, rendement brut de ${pct(rendementBrutFraisPct)}), des frais annuels de ${pct(reelFaible.frais)} mènent à ${euros(reelFaible.capital)} de capital en euros constants, contre ${euros(reelEleve.capital)} avec ${pct(reelEleve.frais)} de frais. L'écart vient uniquement des frais, avant toute fiscalité. Il s'agit d'une illustration, pas d'une offre.`,
  },
  {
    q: "Les règles fiscales de l'épargne retraite peuvent-elles changer ?",
    a: `Oui : plafonds, taux et avantages relèvent de la loi et peuvent être modifiés. Exemple récent : selon la loi de financement de la sécurité sociale pour 2026, les prélèvements sociaux sont passés de ${pct(FISCALITE.prelevementsSociaux.assuranceVie)} à ${pct(FISCALITE.prelevementsSociaux.per)} au 1er janvier 2026 pour le PER, le PEA et le compte-titres, mais pas pour l'assurance-vie. Un avantage d'aujourd'hui n'est pas acquis pour toujours.`,
  },
  {
    q: "Mon épargne retraite est-elle bloquée ?",
    a: "Sur un PER, l'épargne est en principe bloquée jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi, comme l'achat de la résidence principale ou certains accidents de la vie. L'assurance-vie et le PEA restent disponibles, avec des conséquences fiscales. Garder une épargne de précaution hors enveloppes bloquées limite le risque de devoir vendre au mauvais moment.",
  },
  {
    q: "Que se passe-t-il si mon assureur ou ma banque fait faillite ?",
    a: `Des mécanismes de garantie existent. Pour les contrats d'assurance de personnes, le fonds de garantie (FGAP) intervient dans la limite d'un plafond de ${euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur selon nos hypothèses, à vérifier. Cette garantie ne couvre pas les pertes de valeur de marché des supports en unités de compte. Répartir l'épargne entre plusieurs contrats limite l'exposition.`,
  },
];
