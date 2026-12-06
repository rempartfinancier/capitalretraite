// FAQ et calculs partagés de la page « taux de remplacement en baisse ».
// Le même tableau FAQ alimente la FAQ visible et le JSON-LD (routes.jsx).
import { V5_COR, V5_PAYS, V5_SCENARIOS, V8_REMPLACEMENT_CAS } from "../../components/hypotheses.js";
import { capitalPourRente, versementPourCapital } from "../capitalisation-calculs.js";

const fr = (n) => Math.round(n).toLocaleString("fr-FR");
const dec = (n) => n.toLocaleString("fr-FR");

export const T25 = V5_COR.pensionRelativeRevenuActivitePct[2025];
export const T70 = V5_COR.pensionRelativeRevenuActivitePct[2070];
export const CIBLE = V8_REMPLACEMENT_CAS.cibleRemplacementPct;
export const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
export const REELS = [V5_SCENARIOS.defavorable, V5_SCENARIOS.median, V5_SCENARIOS.favorable].map((s) => s.rendementReelPct);
export const OCDE_FR = V5_PAYS.lignes.find((l) => l.pays === "France").remplacementNetPct;
export const OCDE_MOY = V5_PAYS.moyenneOcdeRemplacementNetPct;

// Cas type : pension = revenu x ratio ; écart = cible x revenu - pension.
export function casType(revenu, ratioPct) {
  const pension = (revenu * ratioPct) / 100;
  const ecart = (revenu * CIBLE) / 100 - pension;
  const capitaux = REELS.map((t) => capitalPourRente(ecart, t, DUREE));
  return { revenu, pension, ecart, capitaux };
}
export const versement = (capital, tauxReelPct, annees) => versementPourCapital(capital, tauxReelPct, annees);

const REV = V8_REMPLACEMENT_CAS.revenusMensuelsEur[1];
export const CAS_REF = { rev: REV, c25: casType(REV, T25), c70: casType(REV, T70) };
const med = REELS[1];
export const H_REF = V8_REMPLACEMENT_CAS.horizonsEpargneAnnees[1];
const H = H_REF;
export const VERS_REF = versement(CAS_REF.c70.capitaux[1], med, H);

export const FAQ = [
  {
    q: "Qu'est-ce que le taux de remplacement de la retraite ?",
    a: `C'est le rapport entre ce que l'on perçoit à la retraite et ce que l'on gagnait en activité. Deux mesures coexistent : le ratio moyen pension sur revenu d'activité du COR (${dec(T25)} % en 2025) et le taux net individuel de l'OCDE, calculé pour une carrière complète (${dec(OCDE_FR)} % pour la France).`,
  },
  {
    q: "Quel est le taux de remplacement moyen en France ?",
    a: `Selon le COR (rapport de juin 2026), la pension moyenne représente ${dec(T25)} % du revenu d'activité moyen en 2025. Selon l'OCDE (Pensions at a Glance 2025), le taux net pour une carrière complète au salaire moyen est de ${dec(OCDE_FR)} %. Les deux chiffres ne mesurent pas la même chose.`,
  },
  {
    q: "Pourquoi le taux de remplacement baisse-t-il selon le COR ?",
    a: `Dans le scénario de référence du COR (juin 2026), la pension moyenne rapportée au revenu d'activité passe de ${dec(T25)} % en 2025 à ${dec(T70)} % en 2070. Cette projection repose sur des hypothèses, notamment sur l'indexation des pensions et la croissance des salaires, et peut évoluer.`,
  },
  {
    q: "Taux de remplacement et pension réelle : quelle différence ?",
    a: `Le taux est une moyenne, la pension dépend de votre carrière : salaires, durée d'assurance, régimes, primes. Un taux moyen de ${dec(T25)} % ne dit pas ce que vous toucherez. Seuls le relevé de carrière et l'estimation de votre pension sur info-retraite.fr donnent un ordre de grandeur personnel.`,
  },
  {
    q: "Comment calculer l'écart entre ma future pension et mon revenu actuel ?",
    a: `Estimez votre pension sur info-retraite.fr, puis retranchez-la du revenu que vous souhaitez maintenir. Exemple illustratif : sur ${fr(REV)} € par mois, viser ${CIBLE} % et recevoir ${dec(T70)} % laisse ${fr(CAS_REF.c70.ecart)} € par mois à combler.`,
  },
  {
    q: "Quel capital faut-il pour combler cet écart ?",
    a: `Dans l'exemple illustratif de ${fr(CAS_REF.c70.ecart)} € par mois pendant ${DUREE} ans, il faut environ ${fr(CAS_REF.c70.capitaux[1])} € à l'âge de départ avec un rendement réel de ${dec(med)} % par an, et ${fr(CAS_REF.c70.capitaux[0])} € à 0 % : sans promesse de rendement.`,
  },
  {
    q: "Quel effort d'épargne mensuel cet écart représente-t-il ?",
    a: `Pour constituer ${fr(CAS_REF.c70.capitaux[1])} € en ${H} ans à ${dec(med)} % de rendement réel, l'exemple suppose environ ${fr(VERS_REF)} € par mois, en euros constants. Ce calcul est illustratif : rendement, frais, fiscalité et durée réels seront différents.`,
  },
];
