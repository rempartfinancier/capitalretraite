import { V5_FRANCE, V5_PAYS } from "../../components/hypotheses.js";

const pct = (n) => n.toLocaleString("fr-FR") + " %";
const pays = (nom) => V5_PAYS.lignes.find((l) => l.pays === nom);

export const FAQ = [
  {
    q: "La retraite par capitalisation remplace-t-elle la retraite par répartition ?",
    a: `Non, elle la complète. En France, les régimes obligatoires restent par répartition, tandis que l'épargne retraite par capitalisation pèse environ ${pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations et ${pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations (DREES, édition 2026). La pension reste donc la base des revenus de retraite.`,
  },
  {
    q: "Quelle est la différence de risque entre répartition et capitalisation ?",
    a: "La répartition dépend de la démographie, de l'économie et des règles décidées collectivement. La capitalisation dépend des marchés, de l'inflation, des frais et de la durée de vie de l'épargnant. Aucun des deux systèmes n'est sans risque, mais un même choc ne les touche pas de la même façon.",
  },
  {
    q: "Quelle part de la retraite vient de la capitalisation en France ?",
    a: `Selon la DREES (édition 2026, données 2024), la retraite supplémentaire par capitalisation représente environ ${pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations retraite et ${pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations versées. La plus grande partie des pensions provient donc encore des régimes obligatoires par répartition.`,
  },
  {
    q: "Faut-il tout miser sur la capitalisation pour sa retraite ?",
    a: "Non. Tout capitaliser concentrerait les risques sur les marchés, l'inflation et la longévité, sans mutualisation. Miser uniquement sur la pension de répartition expose aux évolutions de règles. Mieux vaut en général combiner les deux, selon votre pension attendue, votre horizon et votre tolérance au risque.",
  },
  {
    q: "Les pays étrangers montrent-ils que la capitalisation est meilleure ?",
    a: `Non, la comparaison ne suffit pas à le dire. Selon l'OCDE (Pensions at a Glance 2025), les actifs de retraite atteignent ${pct(pays("Pays-Bas").actifsPibPct)} du PIB aux Pays-Bas contre ${pct(pays("France").actifsPibPct)} en France, mais les systèmes, périmètres et taux de remplacement ne sont pas strictement comparables.`,
  },
  {
    q: "Peut-on cumuler pension de répartition et épargne retraite ?",
    a: "Oui. La pension de base et complémentaire est versée par les régimes obligatoires. L'épargne retraite (PER, assurance-vie, PEA, immobilier) s'y ajoute à la libre initiative de chacun, avec ses propres frais, sa fiscalité et ses risques.",
  },
  {
    q: "Qu'est-ce qu'un mix de revenus à la retraite ?",
    a: "C'est la répartition de vos revenus de retraite entre plusieurs sources : pension de répartition, retraite complémentaire, épargne retraite par capitalisation, patrimoine immobilier, éventuel revenu d'activité. Diversifier les sources limite la dépendance à un seul risque. Le bon dosage dépend de votre carrière, de votre âge et de votre patrimoine.",
  },
  {
    q: "L'épargne retraite protège-t-elle d'un changement de règles de la répartition ?",
    a: "En partie. Un capital personnel n'est pas affecté par l'âge légal ou l'indexation des pensions, mais il est exposé à son propre risque de marché, à l'inflation, aux frais et à d'éventuelles évolutions fiscales. Il réduit votre dépendance à ces règles sans l'annuler.",
  },
];
