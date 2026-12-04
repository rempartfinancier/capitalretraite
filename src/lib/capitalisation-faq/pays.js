import { V5_PAYS, V5_PAYS_AUTRES } from "../../components/hypotheses.js";

const P = V5_PAYS;
const ligne = (nom) => P.lignes.find((l) => l.pays === nom);
const fr = (n) => n.toLocaleString("fr-FR");
const A = V5_PAYS_AUTRES;

export const FAQ = [
  {
    q: "Quels pays ont une retraite par capitalisation ?",
    a: `Aucun des pays étudiés ici n'est purement capitalisé. Selon l'OCDE (Pensions at a Glance 2025), les actifs de retraite dépassent 100 % du PIB dans huit pays, dont le Danemark (${fr(ligne("Danemark").actifsPibPct)} %), l'Islande (${fr(A.islandeActifsPibPct)} %), la Suisse (${fr(A.suisseActifsPibPct)} %), le Canada (${fr(A.canadaActifsPibPct)} %), les États-Unis (${fr(A.etatsUnisActifsPibPct)} %), les Pays-Bas (${fr(ligne("Pays-Bas").actifsPibPct)} %), l'Australie (${fr(ligne("Australie").actifsPibPct)} %) et la Suède (${fr(ligne("Suède").actifsPibPct)} %). Ces pays combinent presque toujours capitalisation et pension publique.`,
  },
  {
    q: "Quels pays ont une retraite par répartition ?",
    a: `La répartition domine en France, en Allemagne et dans la plupart des pays d'Europe continentale. Selon l'OCDE, les actifs de retraite représentent ${fr(ligne("France").actifsPibPct)} % du PIB en France et ${fr(ligne("Allemagne").actifsPibPct)} % en Allemagne, contre ${fr(P.moyenneOcdeActifsPibPct)} % pour l'ensemble de la zone OCDE (actifs totaux rapportés à la somme des PIB, chiffre tiré par les États-Unis). La répartition n'exclut pas des compléments par capitalisation.`,
  },
  {
    q: "Quel pays a le meilleur système de retraite ?",
    a: "Aucun classement ne fait consensus, car « meilleur » dépend de critères (niveau des pensions, soutenabilité, couverture, risque supporté). Les taux de remplacement de l'OCDE ne sont pas strictement comparables : périmètre, âge de pension et carrière type diffèrent. Les pays où la capitalisation pèse lourd la rendent généralement obligatoire ou quasi obligatoire (OCDE, Pensions at a Glance 2025).",
  },
  {
    q: "Comment fonctionne la retraite en Suède ?",
    a: `La cotisation obligatoire est de ${fr(P.suedeCotisationTotalPct)} % de la base de pension, selon Pensionsmyndigheten : ${fr(P.suedeCotisationNotionnellePct)} % vont à la pension de revenu, un compte notionnel financé par répartition, et ${fr(P.suedeCotisationPremiumPct)} % à la pension « premium », un compte individuel capitalisé. C'est donc un système mixte, pas une capitalisation intégrale.`,
  },
  {
    q: "Comment fonctionne la retraite au Royaume-Uni ?",
    a: `Une pension publique de base s'ajoute à l'épargne retraite d'entreprise. Selon GOV.UK, l'auto-enrolment inscrit automatiquement les salariés éligibles à un régime professionnel, avec une cotisation minimale de ${fr(P.royaumeUniAutoEnrolmentTotalPct)} % du revenu éligible, dont ${fr(P.royaumeUniAutoEnrolmentEmployeurPct)} % pour l'employeur. Le salarié peut choisir de sortir du dispositif.`,
  },
  {
    q: "La Norvège a-t-elle une retraite par capitalisation grâce à son fonds souverain ?",
    a: "Pas au sens strict. Le fonds souverain norvégien, géré par NBIM, est un fonds d'épargne publique alimenté par les revenus pétroliers : il n'ouvre pas de compte individuel de retraite. Les pensions des Norvégiens relèvent d'autres dispositifs. Comparer ce fonds à un fonds de pension serait trompeur.",
  },
  {
    q: "La France pourrait-elle copier le modèle d'un autre pays ?",
    a: "Les enseignements sont à manier avec prudence : chaque système dépend de son histoire, de ses règles d'adhésion, de la place de la pension publique et de la transition à financer. Transposer un modèle suppose de financer en même temps les pensions actuelles et l'épargne future. Plusieurs pays, dont les Pays-Bas, le Chili et le Royaume-Uni, réforment d'ailleurs actuellement leur système.",
  },
];
