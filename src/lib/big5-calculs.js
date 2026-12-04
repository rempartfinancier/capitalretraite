// Calculs d'illustration des pages « Big 5 » (coûts, problèmes, comparatifs, avis, meilleurs).
// Fonctions pures, testées (big5-calculs.test.js). Aucun chiffre en dur : les hypothèses
// viennent de hypotheses.js. Taux = % par an. Capitalisation mensuelle équivalente,
// versements en fin de mois. Usage pédagogique : jamais une projection de rendement.

const tauxMensuel = (tauxAnnuelPct) => Math.pow(1 + tauxAnnuelPct / 100, 1 / 12) - 1;

// Capital après `annees` de versements mensuels constants, avec capital initial éventuel.
export function capitalConstitue(versementMensuel, tauxAnnuelPct, annees, capitalInitial = 0) {
  const n = annees * 12;
  const i = tauxMensuel(tauxAnnuelPct);
  if (i === 0) return capitalInitial + versementMensuel * n;
  return capitalInitial * Math.pow(1 + i, n) + (versementMensuel * (Math.pow(1 + i, n) - 1)) / i;
}

// Versement mensuel constant pour atteindre `capitalCible` après `annees`.
export function versementPourCapital(capitalCible, tauxAnnuelPct, annees) {
  const n = annees * 12;
  const i = tauxMensuel(tauxAnnuelPct);
  if (i === 0) return capitalCible / n;
  return (capitalCible * i) / (Math.pow(1 + i, n) - 1);
}

// Rente mensuelle soutenable d'un capital épuisé en `annees` (capital restant placé au même taux).
export function renteDepuisCapital(capital, tauxAnnuelPct, annees) {
  const n = annees * 12;
  const i = tauxMensuel(tauxAnnuelPct);
  if (i === 0) return capital / n;
  return (capital * i) / (1 - Math.pow(1 + i, -n));
}

// Capital nécessaire pour verser `renteMensuelle` pendant `annees`.
export function capitalPourRente(renteMensuelle, tauxAnnuelPct, annees) {
  const n = annees * 12;
  const i = tauxMensuel(tauxAnnuelPct);
  if (i === 0) return renteMensuelle * n;
  return (renteMensuelle * (1 - Math.pow(1 + i, -n))) / i;
}

// Taux net de frais : approximation additive (taux brut − frais annuels), pédagogique.
export const tauxNetFrais = (tauxBrutPct, fraisPct) => tauxBrutPct - fraisPct;

// Total des sommes versées.
export const totalVerse = (versementMensuel, annees, capitalInitial = 0) =>
  capitalInitial + versementMensuel * annees * 12;

// Pouvoir d'achat d'un montant nominal après `annees` d'inflation constante.
export const valeurReelle = (montant, inflationPct, annees) =>
  montant / Math.pow(1 + inflationPct / 100, annees);

// Valeur finale d'un capital soumis à une suite de rendements annuels (%), ex. séquence de krach.
export function valeurApresSequence(capital, rendementsPct) {
  return rendementsPct.reduce((v, r) => v * (1 + r / 100), capital);
}

// Frais annuels cumulés (€) sur la trajectoire d'un capital à taux net, frais prélevés sur l'encours moyen.
// Approximation pédagogique : écart entre capital à taux brut et capital à taux net de frais.
export function coutDesFrais(versementMensuel, tauxBrutPct, fraisPct, annees, capitalInitial = 0) {
  return (
    capitalConstitue(versementMensuel, tauxBrutPct, annees, capitalInitial) -
    capitalConstitue(versementMensuel, tauxNetFrais(tauxBrutPct, fraisPct), annees, capitalInitial)
  );
}

// Arrondi à 2 décimales et formatage français d'un nombre (virgule décimale).
export const r2 = (n) => Math.round(n * 100) / 100;
export const fmt = (n, d = 1) => (Math.round(n * 10 ** d) / 10 ** d).toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
