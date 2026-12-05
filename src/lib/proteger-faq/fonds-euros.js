import { V7_PROTEGER as V, euros, pct } from "../../components/hypotheses.js";

export const FAQ = [
  {
    q: "Le fonds en euros est-il garanti ?",
    a: "Le capital d'un fonds en euros est garanti par l'assureur, pas par l'État, dans les conditions du contrat. Cette garantie vaut tant que l'assureur est solvable. S'il fait défaillance, le Fonds de garantie des assurances de personnes (FGAP) intervient dans une limite par personne et par assureur. Le rendement, lui, n'est pas garanti d'une année sur l'autre.",
  },
  {
    q: "Peut-on perdre de l'argent sur un fonds en euros ?",
    a: "Le capital est garanti par l'assureur selon les conditions du contrat, qui peuvent prévoir des frais sur versements : la valeur de départ s'apprécie donc après ces frais. Le capital net peut aussi perdre en pouvoir d'achat si l'inflation dépasse le rendement. Enfin, le risque d'un assureur défaillant existe, il est rare et encadré par le FGAP dans la limite de son plafond.",
  },
  {
    q: "Quelle est la différence entre fonds en euros et unités de compte ?",
    a: "Sur un fonds en euros, l'assureur garantit le capital et l'épargnant ne porte pas le risque de marché. Sur une unité de compte, l'assureur ne garantit que le nombre de parts : leur valeur varie avec les marchés, à la hausse comme à la baisse, avec un risque de perte en capital. Les deux supports peuvent coexister dans un même contrat.",
  },
  {
    q: "Qu'est-ce que l'euro-croissance et son capital est-il garanti ?",
    a: "L'euro-croissance est un support d'assurance-vie qui combine une garantie partielle du capital et une part investie sur les marchés. Selon Service-Public, le capital est garanti à 100 % ou à 80 % lorsque le support est détenu au moins huit ans, selon les conditions du contrat. Avant cette durée, la garantie peut différer : vérifiez le contrat.",
  },
  {
    q: "Quel a été le rendement moyen des fonds en euros en 2025 ?",
    a: `Selon l'ACPR, le rendement moyen des fonds en euros a été de ${pct(V.fondsEurosRendement2025)} en 2025, net de frais de gestion et avant prélèvements fiscaux et sociaux. Il s'agit d'un résultat passé : il ne préjuge pas des taux futurs, que chaque assureur fixe chaque année, et il varie selon les contrats.`,
  },
  {
    q: "Que se passe-t-il pour mon fonds en euros si l'assureur fait faillite ?",
    a: `Le FGAP peut indemniser les assurés sur la base de la valeur de rachat, dans la limite de ${euros(V.fgapPlafond)} par personne et par assureur défaillant, tous contrats confondus, selon son site consulté en décembre 2026. Le versement au liquidateur intervient dans les ${V.fgapDelaiMois} mois suivant sa demande. Plusieurs assureurs ont chacun leur plafond.`,
  },
  {
    q: "Les frais réduisent-ils le rendement d'un fonds en euros ?",
    a: `Oui. Les frais de gestion du contrat et, selon les cas, des frais sur versements ou d'arbitrage réduisent ce que perçoit l'épargnant. Le rendement moyen de ${pct(V.fondsEurosRendement2025)} publié par l'ACPR pour 2025 est net de frais de gestion, mais les frais d'un contrat précis varient : comparez les conditions générales avant de choisir.`,
  },
];
