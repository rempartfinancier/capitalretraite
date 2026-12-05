import { V7_PROTEGER as V, euros } from "../../components/hypotheses.js";

// Textes bruts : le même tableau alimente la page et le JSON-LD FAQPage (routes.jsx).
export const FAQ = [
  {
    q: "Mon épargne est-elle protégée si ma banque fait faillite ?",
    a: `Les dépôts (comptes, livrets) sont couverts par le FGDR jusqu'à ${euros(V.depotsPlafond)} par client et par établissement, selon les sites du FGDR consultés en décembre 2026. Au-delà, le solde n'est pas garanti, sauf cas de dépôts temporaires. La défaillance d'une banque reste rare et encadrée, mais le plafond s'apprécie établissement par établissement.`,
  },
  {
    q: "Quels placements ne sont pas couverts par une garantie ?",
    a: `La perte de valeur de marché n'est jamais garantie : ni sur les actions, ni sur les unités de compte d'une assurance-vie. Les garanties jouent seulement si l'établissement ne peut plus restituer les sommes ou les titres. Certains produits relèvent d'un autre mécanisme, et les montants au-delà des plafonds (${euros(V.depotsPlafond)}, ${euros(V.titresPlafond)}, ${euros(V.fgapPlafond)}) ne sont pas couverts.`,
  },
  {
    q: "Mes titres (PEA, compte-titres) sont-ils protégés si mon courtier fait faillite ?",
    a: `Vous restez propriétaire de vos titres, qui ne font pas partie du bilan de l'établissement, selon l'AMF. Si l'établissement ne peut plus les restituer, la garantie des titres du FGDR joue jusqu'à ${euros(V.titresPlafond)} par client et par établissement. La baisse de valeur des titres n'est pas couverte. Pour un courtier étranger, la garantie dépend du pays du siège.`,
  },
  {
    q: "L'assurance-vie est-elle protégée si l'assureur fait faillite ?",
    a: `Le FGAP intervient, selon son site consulté en décembre 2026, jusqu'à ${euros(V.fgapPlafond)} par personne et par assureur défaillant, tous contrats confondus. L'indemnisation se calcule sur la valeur de rachat. Les assureurs dont le siège est dans un autre pays de l'Union européenne ne sont pas couverts par le FGAP.`,
  },
  {
    q: "Quel est le délai pour être indemnisé ?",
    a: `Selon les sites officiels consultés en décembre 2026 : ${V.depotsDelaiJoursOuvrables} jours ouvrables pour les dépôts à compter de leur indisponibilité, ${V.titresDelaiMois} mois pour les titres à compter de l'établissement de l'éligibilité et du montant, et ${V.fgapDelaiMois} mois pour le FGAP, qui verse au liquidateur après réception de sa demande. Ce sont des délais maximaux annoncés, pas des promesses de date.`,
  },
  {
    q: "Répartir son épargne entre plusieurs établissements change-t-il la garantie ?",
    a: `Oui, car les plafonds s'appliquent par établissement (FGDR) ou par assureur (FGAP). Plusieurs établissements distincts signifient donc plusieurs plafonds. Cela ne protège pas contre une baisse des marchés ni contre l'inflation, et chaque contrat a ses frais et sa fiscalité. Ce n'est qu'un critère parmi d'autres, à apprécier selon votre situation.`,
  },
  {
    q: "Les comptes joints et les héritages sont-ils garantis différemment ?",
    a: `Sur un compte joint, les dépôts sont répartis à parts égales entre cotitulaires, sauf clause contraire, et la part de chacun s'ajoute à ses autres dépôts. Les dépôts reçus moins de ${V.depotsTemporairesMois} mois avant la défaillance (vente d'un logement, héritage) bénéficient d'un plafond relevé, jusqu'à ${euros(V.depotsTemporairesMax)} supplémentaires par événement.`,
  },
];
