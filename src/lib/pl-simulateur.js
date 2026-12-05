// Simulateur pédagogique « écart de retraite d'un libéral » (page n° 30).
// Module pur : aucun accès à window, aucune valeur propre. Le moteur financier est celui du site
// (capitalisation-calculs.js), non dupliqué. Tout est exprimé en euros d'aujourd'hui (termes réels).
import { capitalPourRente, versementPourCapital } from "./capitalisation-calculs.js";

const fini = (n) => typeof n === "number" && Number.isFinite(n);

// Rendement réel annuel (%) à partir d'un rendement nominal hypothétique et d'une inflation (%).
export const rendementReel = (nominalPct, inflationPct) =>
  ((1 + nominalPct / 100) / (1 + inflationPct / 100) - 1) * 100;

// Valide les entrées ; renvoie la liste des problèmes (vide = calcul possible).
export function validerEntrees(e) {
  const p = [];
  if (!fini(e.revenuNetMensuel) || e.revenuNetMensuel <= 0) p.push("revenu");
  if (!fini(e.age) || e.age < 18 || e.age > 80) p.push("age");
  if (!fini(e.ageDepart) || e.ageDepart < 50 || e.ageDepart > 80) p.push("ageDepart");
  else if (fini(e.age) && e.ageDepart < e.age) p.push("ageDepart");
  if (!fini(e.epargneExistante) || e.epargneExistante < 0) p.push("epargne");
  if (!fini(e.rendementPct) || e.rendementPct < -5 || e.rendementPct > 15) p.push("rendement");
  if (!fini(e.inflationPct) || e.inflationPct < -2 || e.inflationPct > 15) p.push("inflation");
  if (!fini(e.trBasPct) || !fini(e.trHautPct) || e.trBasPct < 0 || e.trHautPct > 100 || e.trBasPct > e.trHautPct) p.push("tauxRemplacement");
  if (!fini(e.objectifPct) || e.objectifPct <= 0 || e.objectifPct > 120) p.push("objectif");
  if (!fini(e.dureeRetraiteAns) || e.dureeRetraiteAns < 5 || e.dureeRetraiteAns > 45) p.push("duree");
  return p;
}

// Un scénario : taux de remplacement + rendement nominal donnés.
function scenario(e, trPct, rendementNominalPct) {
  const reel = rendementReel(rendementNominalPct, e.inflationPct);
  const annees = e.ageDepart - e.age;
  const pension = (e.revenuNetMensuel * trPct) / 100;
  const cible = (e.revenuNetMensuel * e.objectifPct) / 100;
  const ecart = Math.max(0, cible - pension);
  const capitalNecessaire = capitalPourRente(ecart, reel, e.dureeRetraiteAns);
  // épargne existante capitalisée au rendement réel, sans nouveau versement (intérêts composés annuels).
  const facteur = annees > 0 ? Math.pow(1 + reel / 100, annees) : 1;
  const existantFutur = e.epargneExistante * facteur;
  const manque = Math.max(0, capitalNecessaire - existantFutur);
  const versementMensuel = annees > 0 ? versementPourCapital(manque, reel, annees) : manque;
  return { pension, cible, ecart, capitalNecessaire, existantFutur, manque, versementMensuel, reel };
}

const bornes = (a, b) => ({ bas: Math.min(a, b), haut: Math.max(a, b) });

// Simulation complète : renvoie des FOURCHETTES (jamais un chiffre unique).
// Variation de rendement : ± ecartRendementPts autour du rendement choisi par l'utilisateur.
export function simuler(entrees, { ecartRendementPts = 1 } = {}) {
  const e = { objectifPct: 70, dureeRetraiteAns: 20, ...entrees };
  const problemes = validerEntrees(e);
  if (problemes.length) return { ok: false, problemes };
  const rPrudent = e.rendementPct - ecartRendementPts;
  const rOptimiste = e.rendementPct + ecartRendementPts;
  const favorable = scenario(e, e.trHautPct, rOptimiste); // pension haute, rendement haut
  const defavorable = scenario(e, e.trBasPct, rPrudent); // pension basse, rendement bas
  const central = scenario(e, (e.trBasPct + e.trHautPct) / 2, e.rendementPct);
  return {
    ok: true,
    problemes: [],
    annees: e.ageDepart - e.age,
    pension: bornes(favorable.pension, defavorable.pension),
    ecart: bornes(favorable.ecart, defavorable.ecart),
    capitalNecessaire: bornes(favorable.capitalNecessaire, defavorable.capitalNecessaire),
    versementMensuel: bornes(favorable.versementMensuel, defavorable.versementMensuel),
    existantFutur: bornes(favorable.existantFutur, defavorable.existantFutur),
    cible: central.cible,
    ecartNul: defavorable.ecart === 0,
    rendementsReels: { prudent: defavorable.reel, central: central.reel, optimiste: favorable.reel },
    scenarios: { favorable, defavorable, central },
  };
}

// Fourchette de taux de remplacement pour une saisie libre : ± margePts autour de la valeur saisie.
export function fourchetteTauxLibre(trPct, margePts = 5) {
  if (!fini(trPct) || trPct < 0 || trPct > 100) return null;
  return { bas: Math.max(0, trPct - margePts), haut: Math.min(100, trPct + margePts) };
}
