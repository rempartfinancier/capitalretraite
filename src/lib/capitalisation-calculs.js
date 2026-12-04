// Calculs d'illustration du cluster « retraite par capitalisation ».
// Fonctions pures, testées (capitalisation-calculs.test.js). Aucun chiffre en dur :
// les hypothèses viennent de hypotheses.js. Taux = % par an, en termes RÉELS
// (après inflation) quand les pages le précisent. Capitalisation mensuelle équivalente.

const tauxMensuel = (tauxAnnuelPct) => Math.pow(1 + tauxAnnuelPct / 100, 1 / 12) - 1;

// Capital obtenu après `annees` de versements mensuels constants (en fin de mois).
export function capitalConstitue(versementMensuel, tauxAnnuelPct, annees) {
  const n = annees * 12;
  const i = tauxMensuel(tauxAnnuelPct);
  if (i === 0) return versementMensuel * n;
  return (versementMensuel * (Math.pow(1 + i, n) - 1)) / i;
}

// Capital nécessaire au départ pour verser `renteMensuelle` pendant `annees`
// (le capital restant est placé au même taux, et épuisé à la dernière échéance).
export function capitalPourRente(renteMensuelle, tauxAnnuelPct, annees) {
  const n = annees * 12;
  const i = tauxMensuel(tauxAnnuelPct);
  if (i === 0) return renteMensuelle * n;
  return (renteMensuelle * (1 - Math.pow(1 + i, -n))) / i;
}

// Versement mensuel constant pour atteindre `capitalCible` après `annees`.
export function versementPourCapital(capitalCible, tauxAnnuelPct, annees) {
  const n = annees * 12;
  const i = tauxMensuel(tauxAnnuelPct);
  if (i === 0) return capitalCible / n;
  return (capitalCible * i) / (Math.pow(1 + i, n) - 1);
}

// Rente mensuelle soutenable d'un capital sur `annees`.
export function renteDepuisCapital(capital, tauxAnnuelPct, annees) {
  const n = annees * 12;
  const i = tauxMensuel(tauxAnnuelPct);
  if (i === 0) return capital / n;
  return (capital * i) / (1 - Math.pow(1 + i, -n));
}

// Taux net de frais (approximation additive, usage pédagogique).
export const tauxNetFrais = (tauxPct, fraisPct) => tauxPct - fraisPct;

// Pouvoir d'achat d'un montant nominal après `annees` d'inflation constante.
export const valeurReelle = (montant, inflationPct, annees) =>
  montant / Math.pow(1 + inflationPct / 100, annees);
