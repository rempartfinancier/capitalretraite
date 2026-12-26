// FAQ de la page « Risques de la retraite par capitalisation ».
// Calculs partagés avec la page (export CALCULS_RISQUES) : tout vient de hypotheses.js
// et de capitalisation-calculs.js, aucun montant en dur.
import { FISCALITE, GARANTIES, RENDEMENTS, RETRAIT_CAPITAL, V5_RISQUES, V5_SCENARIOS, euros, pct } from "../../components/hypotheses.js";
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

// Frais : rendement brut converti en rendement réel (euros constants), dont on soustrait les frais annuels
// (même convention que le guide « plan pas à pas »).
const reel = (brutPct, fraisPct) => tauxNetFrais(((1 + brutPct / 100) / (1 + inflationPct / 100) - 1) * 100, fraisPct);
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
    a: "Il y en a sept : la baisse des marchés (et son moment), l'inflation, la longévité, les frais, le changement des règles fiscales, le blocage de l'épargne (notamment sur un PER) et la défaillance d'un établissement. Diversifier, épargner longtemps, garder de l'argent disponible ou prendre une rente partielle les réduit, sans en éliminer aucun.",
  },
  {
    q: "Que se passe-t-il en cas de krach juste avant la retraite ?",
    a: `Une baisse au départ pèse davantage que la même baisse plus tard. Dans notre exemple, avec un capital de ${euros(RETRAIT_CAPITAL.capitalIllustratif)} et ${euros(RETRAIT_CAPITAL.retraitAnnuelSequence)} retirés par an, deux séquences de rendements de même moyenne (${pct(CALCULS_RISQUES.moyenne)} par an) laissent ${euros(finDefav)} si les baisses viennent d'abord, contre ${euros(finFav)} si elles viennent à la fin.`,
  },
  {
    q: "L'inflation peut-elle faire fondre mon capital retraite ?",
    a: `Oui, si les rendements ne la dépassent pas. À ${pct(inflationPct)} d'inflation par an, ${euros(GRAND)} de revenu mensuel non revalorisé ne valent plus que ${euros(CALCULS_RISQUES.valeur1000Reelle)} de pouvoir d'achat d'aujourd'hui au bout de ${duree} ans. Les placements qui suivent les prix, les actifs réels et les rentes indexées limitent ce risque sans l'annuler.`,
  },
  {
    q: "Et si je vis plus longtemps que prévu ?",
    a: `Selon l'INSEE, l'espérance de vie à 60 ans est en 2025 de ${V5_RISQUES.esperanceVie60Hommes2025.toLocaleString("fr-FR")} ans pour les hommes et de ${V5_RISQUES.esperanceVie60Femmes2025.toLocaleString("fr-FR")} ans pour les femmes (données provisoires). Beaucoup de retraités dépassent ces moyennes. Financer ${duree + 5} ans plutôt que ${duree} ans exige ${euros(capitalPourRente(GRAND, M.rendementReelPct, duree + 5))} au lieu de ${euros(capitalPourRente(GRAND, M.rendementReelPct, duree))} pour ${euros(GRAND)} par mois (scénario médian).`,
  },
  {
    q: "Combien les frais coûtent-ils sur 25 ans ?",
    a: `Dans notre illustration (${euros(versementMensuelRef)} par mois pendant ${duree} ans, rendement brut de ${pct(rendementBrutFraisPct)} avant inflation, frais soustraits du rendement réel), des frais annuels de ${pct(reelFaible.frais)} mènent à ${euros(reelFaible.capital)} de capital en euros constants, contre ${euros(reelEleve.capital)} avec ${pct(reelEleve.frais)} de frais. L'écart vient uniquement des frais, avant toute fiscalité.`,
  },
  {
    q: "Les règles fiscales de l'épargne retraite peuvent-elles changer ?",
    a: `Oui, plafonds, taux et avantages relèvent de la loi et peuvent être modifiés. Dernier exemple : selon la loi de financement de la sécurité sociale pour 2026, les prélèvements sociaux sont passés de ${pct(FISCALITE.prelevementsSociaux.assuranceVie)} à ${pct(FISCALITE.prelevementsSociaux.per)} au 1er janvier 2026 pour le PER, le PEA et le compte-titres, mais pas pour l'assurance-vie.`,
  },
  {
    q: "Mon épargne retraite est-elle bloquée ?",
    a: "Sur un PER, l'épargne est en principe bloquée jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi, comme l'achat de la résidence principale ou certains accidents de la vie. L'assurance-vie et le PEA restent disponibles, avec des conséquences fiscales. Gardez une épargne de précaution hors du PER pour ne pas devoir vendre au mauvais moment.",
  },
  {
    q: "Que se passe-t-il si mon assureur ou ma banque fait faillite ?",
    a: `Vous êtes couvert jusqu'à un plafond. Pour les contrats d'assurance de personnes, le fonds de garantie (FGAP) intervient dans la limite de ${euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur pour l'assurance-vie (plafond plus élevé pour certaines rentes), selon le FGAP. Les baisses de valeur des unités de compte ne sont pas couvertes. Répartir l'épargne entre plusieurs assureurs limite l'exposition.`,
  },
  {
    q: "Peut-on perdre tout son capital retraite ?",
    a: "Une perte totale est peu probable sur un portefeuille diversifié, mais une perte importante est possible : les unités de compte ne garantissent pas le capital, et un krach peut le réduire fortement. Le fonds en euros est garanti par l'assureur, lui-même couvert jusqu'au plafond du fonds de garantie. L'inflation peut aussi éroder votre pouvoir d'achat.",
  },
  {
    q: "Le fonds en euros protège-t-il d'un krach ?",
    a: `Il protège le capital contre les variations de marché, car l'assureur le garantit, mais son rendement dépend lui aussi des marchés (obligataires surtout) et varie chaque année : de l'ordre de ${pct(RENDEMENTS.fondsEuros.moyen)} en moyenne en ${RENDEMENTS.fondsEuros.periode}. Il peut rapporter moins que l'inflation, et vous perdez alors du pouvoir d'achat.`,
  },
];
