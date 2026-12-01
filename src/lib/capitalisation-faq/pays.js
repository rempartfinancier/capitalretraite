import { V5_PAYS } from "../../components/hypotheses.js";

const P = V5_PAYS;
const ligne = (nom) => P.lignes.find((l) => l.pays === nom);
const fr = (n) => n.toLocaleString("fr-FR");

export const FAQ = [
  {
    q: "Quels pays ont une retraite par capitalisation ?",
    a: `Aucun pays de l'OCDE n'est purement capitalisé. Selon l'OCDE (Pensions at a Glance 2025), les actifs de retraite dépassent 100 % du PIB au Danemark (${fr(ligne("Danemark").actifsPibPct)} %), aux Pays-Bas (${fr(ligne("Pays-Bas").actifsPibPct)} %) et en Australie (${fr(ligne("Australie").actifsPibPct)} %). Ces pays combinent presque toujours capitalisation et pension publique.`,
  },
  {
    q: "Quels pays ont une retraite par répartition ?",
    a: `La répartition domine en France, en Allemagne et dans la plupart des pays d'Europe continentale. Selon l'OCDE, les actifs de retraite représentent ${fr(ligne("France").actifsPibPct)} % du PIB en France et ${fr(ligne("Allemagne").actifsPibPct)} % en Allemagne, contre une moyenne de ${fr(P.moyenneOcdeActifsPibPct)} % dans l'OCDE. La répartition n'exclut pas des compléments par capitalisation.`,
  },
  {
    q: "Quel pays a le meilleur système de retraite ?",
    a: "Aucun classement ne fait consensus, car « meilleur » dépend de critères (niveau des pensions, soutenabilité, couverture, risque supporté). Les taux de remplacement de l'OCDE ne sont pas strictement comparables : périmètre, âge de pension et carrière type diffèrent. Les systèmes les mieux notés sont souvent mixtes et reposent sur une adhésion large.",
  },
  {
    q: "Comment fonctionne la retraite en Suède ?",
    a: `La cotisation obligatoire est de ${fr(P.suedeCotisationTotalPct)} % de la base de pension, selon Pensionsmyndigheten : ${P.suedeCotisationNotionnellePct} % vont à la pension de revenu, un compte notionnel financé par répartition, et ${fr(P.suedeCotisationPremiumPct)} % à la pension « premium », un compte individuel capitalisé. C'est donc un système mixte, pas une capitalisation intégrale.`,
  },
  {
    q: "Comment fonctionne la retraite au Royaume-Uni ?",
    a: `Une pension publique de base s'ajoute à l'épargne retraite d'entreprise. Selon GOV.UK, l'auto-enrolment inscrit automatiquement les salariés éligibles à un régime professionnel, avec une cotisation minimale de ${P.royaumeUniAutoEnrolmentTotalPct} % du revenu éligible, dont ${P.royaumeUniAutoEnrolmentEmployeurPct} % pour l'employeur. Le salarié peut choisir de sortir du dispositif.`,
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
