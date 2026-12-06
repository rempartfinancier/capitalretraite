// Simulateur pédagogique « écart de retraite d'un indépendant » (session 24).
// Module pur : aucune valeur propre, aucun accès à window. Le moteur financier est celui de
// pl-simulateur.js (lui-même appuyé sur capitalisation-calculs.js) : il est réutilisé, pas dupliqué.
// Ce module ajoute seulement l'ESTIMATION de la pension brute par statut, à partir des paramètres
// officiels passés en argument (P) — aucun taux de remplacement n'est inventé : il résulte des formules
// des régimes (revenu constant sur la carrière, euros constants) ou d'une saisie de l'utilisateur.
import { fourchetteTauxLibre, simuler } from "./pl-simulateur.js";

export const STATUTS = ["artisan", "commercant", "micro", "gerant", "assimile"];

const fini = (n) => typeof n === "number" && Number.isFinite(n);

// Trimestres validés par an : revenu cotisé / seuil d'un trimestre, plafonné au maximum annuel.
const trimestresParAn = (revenu, P) => Math.min(P.trimestresMaxAn, Math.max(0, Math.floor(revenu / P.revenuTrimestre)));

// Pension de base : taux plein × revenu annuel moyen plafonné × (trimestres validés / durée requise).
// Aucune décote ni surcote : le calcul suppose que l'assuré liquide au taux plein (voir hypothèses affichées).
const pensionBaseMensuelle = (revenu, trimestres, P) =>
  (Math.min(revenu, P.plafondRam) * (P.tauxPleinPct / 100) * Math.min(1, trimestres / P.dureeRequise)) / 12;

// Retraite complémentaire des indépendants (RCI) : points = cotisation d'une année / valeur d'achat du point.
function pensionRciMensuelle(assietteRci, annees, P) {
  const t1 = Math.min(assietteRci, P.plafondRci1);
  const t2 = Math.max(0, Math.min(assietteRci, P.plafondRci2) - P.plafondRci1);
  const pointsAn = (t1 * (P.tauxRci1 / 100) + t2 * (P.tauxRci2 / 100)) / P.valeurAchatPointRci;
  return (pointsAn * annees * P.valeurServicePointRci) / 12;
}

// Retraite complémentaire Agirc-Arrco du dirigeant assimilé salarié (tranches 1 et 2, taux de calcul des points).
function pensionAgircMensuelle(salaire, annees, A) {
  const t1 = Math.min(salaire, A.pass);
  const t2 = Math.max(0, Math.min(salaire, A.pass * A.multiplePassTranche2) - A.pass);
  const pointsAn = (t1 * (A.tauxCalculPointsT1 / 100) + t2 * (A.tauxCalculPointsT2 / 100)) / A.valeurAchatPoint;
  return (pointsAn * annees * A.valeurServicePoint) / 12;
}

// Revenu retenu pour les droits d'un micro-entrepreneur : part du forfait affectée à la retraite de base
// ramenée au taux de cotisation de base (même méthode que le guide sur les micro-entrepreneurs).
export const revenuRetenuMicro = (ca, activite, P) => {
  const taux = activite === "services" ? P.tauxMicroServices : P.tauxMicroVente;
  return (ca * (taux / 100) * (P.repartitionBasePct / 100)) / (P.tauxCotisationBasePct / 100);
};

// Estimation de la pension brute mensuelle d'un statut. Renvoie null si les entrées sont invalides.
// e : { statut, revenuAnnuel (assiette ; chiffre d'affaires pour un micro-entrepreneur ; salaire brut pour un assimilé salarié),
//       annees (années de carrière à ce niveau de revenu), activite ('vente' | 'services', micro uniquement) }
export function estimerPension(e, P) {
  if (!STATUTS.includes(e.statut)) return null;
  if (!fini(e.revenuAnnuel) || e.revenuAnnuel <= 0) return null;
  if (!fini(e.annees) || e.annees < 1 || e.annees > 50) return null;
  const annees = e.annees;
  let revenuRef = e.revenuAnnuel; // revenu annuel de référence (dénominateur du taux)
  let base;
  let compl;
  let trAn;
  if (e.statut === "assimile") {
    trAn = trimestresParAn(revenuRef, P);
    base = pensionBaseMensuelle(revenuRef, Math.min(P.dureeRequise, trAn * annees), P);
    compl = pensionAgircMensuelle(revenuRef, annees, P.agirc);
  } else if (e.statut === "micro") {
    const activite = e.activite === "services" ? "services" : "vente";
    revenuRef = revenuRetenuMicro(e.revenuAnnuel, activite, P);
    trAn = trimestresParAn(revenuRef, P);
    base = pensionBaseMensuelle(revenuRef, Math.min(P.dureeRequise, trAn * annees), P);
    // points RCI : part du forfait affectée au complémentaire, ramenée à une assiette équivalente
    const taux = activite === "services" ? P.tauxMicroServices : P.tauxMicroVente;
    const cotisRciAn = e.revenuAnnuel * (taux / 100) * (P.repartitionComplPct / 100);
    compl = (cotisRciAn / P.valeurAchatPointRci) * annees * P.valeurServicePointRci / 12;
  } else {
    trAn = trimestresParAn(revenuRef, P);
    base = pensionBaseMensuelle(revenuRef, Math.min(P.dureeRequise, trAn * annees), P);
    compl = pensionRciMensuelle(revenuRef, annees, P);
  }
  const pension = base + compl;
  const revenuMensuel = revenuRef / 12;
  return {
    base, compl, pension, revenuMensuel, revenuRef,
    trimestresValides: Math.min(P.dureeRequise, trAn * annees),
    tauxPct: (pension / revenuMensuel) * 100,
  };
}

// Simulation complète. entrees = estimerPension + { mode: 'estime' | 'libre', tauxLibrePct, age, ageDepart,
// epargneExistante, rendementPct, inflationPct, objectifPct, dureeRetraiteAns }.
// Renvoie { ok:false, problemes } ou le résultat du moteur partagé enrichi de { estimation, tr }.
export function simulerInd(entrees, P, { margeTauxPts = 5, ecartRendementPts = 1 } = {}) {
  const est = estimerPension(entrees, P);
  if (!est) return { ok: false, problemes: ["revenu"] };
  const taux = entrees.mode === "libre" ? entrees.tauxLibrePct : est.tauxPct;
  const tr = fourchetteTauxLibre(taux, margeTauxPts);
  if (!tr) return { ok: false, problemes: ["tauxRemplacement"] };
  const r = simuler(
    {
      revenuNetMensuel: est.revenuMensuel, age: entrees.age, ageDepart: entrees.ageDepart, epargneExistante: entrees.epargneExistante,
      rendementPct: entrees.rendementPct, inflationPct: entrees.inflationPct, objectifPct: entrees.objectifPct,
      dureeRetraiteAns: entrees.dureeRetraiteAns, trBasPct: tr.bas, trHautPct: tr.haut,
    },
    { ecartRendementPts }
  );
  return r.ok ? { ...r, estimation: est, tr, source: entrees.mode === "libre" ? "saisie" : "formule" } : r;
}
