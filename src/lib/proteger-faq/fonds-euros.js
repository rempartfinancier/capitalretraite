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
    a: "C'est un support intermédiaire entre fonds en euros et unités de compte : une partie de l'épargne est exposée aux marchés, l'autre sert à assurer une garantie au terme. D'après Service-Public, ce terme est d'au moins huit ans et la garantie porte sur 100 % ou 80 % du capital selon le contrat. Une sortie anticipée peut ne pas en bénéficier.",
  },
  {
    q: "Quel a été le rendement moyen des fonds en euros en 2025 ?",
    a: `Selon l'ACPR, le rendement moyen des fonds en euros a été de ${pct(V.fondsEurosRendement2025)} en 2025, net de frais de gestion et avant prélèvements fiscaux et sociaux. Il s'agit d'un résultat passé : il ne préjuge pas des taux futurs, que chaque assureur fixe chaque année, et il varie selon les contrats.`,
  },
  {
    q: "Que se passe-t-il pour mon fonds en euros si l'assureur fait faillite ?",
    a: `La garantie de l'assureur cède alors la place à celle du FGAP, qui prend pour base la valeur de rachat et plafonne l'indemnité à ${euros(V.fgapPlafond)} par personne et par assureur défaillant (site consulté en décembre 2026). Le fonds règle le liquidateur dans les ${V.fgapDelaiMois} mois suivant sa demande. Détenir des contrats chez deux assureurs donne deux plafonds.`,
  },
  {
    q: "Les frais réduisent-ils le rendement d'un fonds en euros ?",
    a: `Oui. Les frais de gestion du contrat et, selon les cas, des frais sur versements ou d'arbitrage réduisent ce que perçoit l'épargnant. Le rendement moyen de ${pct(V.fondsEurosRendement2025)} publié par l'ACPR pour 2025 est net de frais de gestion, mais les frais d'un contrat précis varient : comparez les conditions générales avant de choisir.`,
  },
];
