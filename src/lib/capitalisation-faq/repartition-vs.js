import { V5_FRANCE, V5_PAYS } from "../../components/hypotheses.js";

const n1 = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 });

export const FAQ = [
  {
    q: "Quelle est la différence entre retraite par répartition et retraite par capitalisation ?",
    a: "Dans la retraite par répartition, les cotisations des actifs financent les pensions versées la même année. Dans la retraite par capitalisation, chacun épargne, le capital est investi, puis converti en capital ou en rente. La première dépend surtout de la démographie et des règles collectives, la seconde des marchés, des frais et de la durée de vie.",
  },
  {
    q: "Quel système de retraite est le plus rentable ?",
    a: "Aucun ne l'est de façon certaine. Le rendement implicite de la répartition dépend de l'évolution de la masse salariale, celui de la capitalisation des marchés financiers, nets de frais et d'inflation. Les deux varient selon les périodes. Comparer deux systèmes sur un seul chiffre est trompeur : les risques portés ne sont pas les mêmes.",
  },
  {
    q: "Pourquoi certains sont-ils contre la retraite par capitalisation ?",
    a: "Les critiques portent surtout sur le risque de marché supporté par l'épargnant, les frais, les inégalités de capacité d'épargne et le coût de la transition : pendant que les actifs épargnent, les pensions en cours doivent continuer d'être payées. Les partisans mettent en avant la diversification des risques. Les deux lectures reposent sur des hypothèses discutées.",
  },
  {
    q: "Agirc-Arrco : répartition ou capitalisation ?",
    a: "L'Agirc-Arrco est un régime de retraite complémentaire par répartition, fonctionnant par points : les cotisations de l'année financent les pensions de l'année. Il détient des réserves de précaution, ce qui ne le transforme pas en régime par capitalisation. Les régimes obligatoires fonctionnent par répartition, à l'exception du RAFP, selon la DREES.",
  },
  {
    q: "Qu'est-ce que le « double paiement » lors d'un passage à la capitalisation ?",
    a: "Si un pays voulait basculer vers la capitalisation, les actifs devraient continuer à financer les pensions des retraités actuels tout en épargnant pour leur propre retraite. Cette période de charge double s'appelle la transition. Son coût et sa durée dépendent du calendrier, de l'ampleur du changement et des financements retenus.",
  },
  {
    q: "La France a-t-elle déjà une part de capitalisation dans sa retraite ?",
    a: `Oui, mais limitée. Selon la DREES, la retraite supplémentaire par capitalisation représentait ${n1(V5_FRANCE.cotisationsSupplementairesMdEur2024)} Md€ de cotisations en 2024, soit environ ${V5_FRANCE.partCotisationsSupplementairesPct} % des cotisations retraite. Elle comprend les PER, des contrats d'entreprise et le RAFP, régime obligatoire par capitalisation des agents publics.`,
  },
  {
    q: "Peut-on cumuler répartition et capitalisation ?",
    a: "Oui, et c'est déjà le cas de nombreux actifs : retraite de base et complémentaire par répartition, plus éventuellement un PER, une assurance-vie ou une épargne salariale. Combiner les deux répartit les risques sur des mécanismes différents. La part à consacrer à l'épargne dépend de la situation de chacun.",
  },
  {
    q: "Quels pays ont plus de capitalisation que la France ?",
    a: `Selon l'OCDE (Pensions at a Glance 2025), les actifs de retraite représentaient ${n1(V5_PAYS.lignes[0].actifsPibPct)} % du PIB au Danemark et ${n1(V5_PAYS.lignes[1].actifsPibPct)} % aux Pays-Bas, contre ${n1(V5_PAYS.lignes.find((l) => l.pays === "France").actifsPibPct)} % en France. Les systèmes diffèrent : ces chiffres ne se comparent pas sans nuance.`,
  },
];
