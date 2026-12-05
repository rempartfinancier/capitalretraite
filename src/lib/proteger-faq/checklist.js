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
    a: `D'abord parce qu'ils restent à vous : l'AMF rappelle que les titres des clients sont distincts du bilan de l'intermédiaire. Ensuite, si ce dernier ne peut plus les rendre, le FGDR indemnise jusqu'à ${euros(V.titresPlafond)} par client et par établissement. Ni l'un ni l'autre ne compense une chute des cours, et un courtier étranger relève du système de son pays de siège.`,
  },
  {
    q: "L'assurance-vie est-elle protégée si l'assureur fait faillite ?",
    a: `Oui, dans une limite : d'après le site du FGAP consulté en décembre 2026, chaque assuré peut récupérer jusqu'à ${euros(V.fgapPlafond)} auprès d'un même assureur défaillant, tous ses contrats additionnés, sur la base de leur valeur de rachat. Cette protection ne s'étend pas aux compagnies établies dans un autre État de l'Union européenne.`,
  },
  {
    q: "Quel est le délai pour être indemnisé ?",
    a: `Il varie fortement selon le placement : quelques jours pour un compte bancaire (${V.depotsDelaiJoursOuvrables} jours ouvrables après l'indisponibilité), ${V.titresDelaiMois} mois pour des titres une fois le dossier établi, ${V.fgapDelaiMois} mois pour que le FGAP paie le liquidateur d'un assureur, qui règle ensuite les assurés. Ces durées, affichées par les sites officiels consultés en décembre 2026, sont des maximums annoncés.`,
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
