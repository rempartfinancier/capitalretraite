import { V7_PROTEGER as V7, euros } from "../../components/hypotheses.js";

// FAQ « assurance-vie et faillite de l'assureur » : le même tableau alimente la page et le JSON-LD (routes.jsx).
export const FAQ = [
  {
    q: "Mon assurance-vie est-elle sûre ?",
    a: `Aucun placement n'est exempt de risque. Les fonds en euros reposent sur la solidité de l'assureur, qui est contrôlé par l'ACPR ; en cas de défaillance, le FGAP intervient dans la limite de ${euros(V7.fgapPlafond)} par personne et par assureur, selon le site du FGAP consulté en décembre 2026. Sur les unités de compte, la baisse de valeur n'est pas garantie.`,
  },
  {
    q: "Que devient mon assurance-vie si l'assureur fait faillite ?",
    a: "Le contrat ne disparaît pas du jour au lendemain : l'assureur est le débiteur, et une procédure de liquidation ou de transfert est conduite sous le contrôle de l'ACPR. Si l'assureur ne peut plus payer, le FGAP indemnise les assurés dans la limite de son plafond, sur la base de la valeur de rachat. Chaque cas dépend des décisions prises à ce moment-là.",
  },
  {
    q: "Quel est le plafond de garantie du FGAP pour l'assurance-vie ?",
    a: `Selon le site du FGAP consulté en décembre 2026, le plafond est de ${euros(V7.fgapPlafond)} par personne et par assureur défaillant, tous contrats confondus. Un plafond plus élevé, de ${euros(V7.fgapPlafondRentes)}, ne vise que certaines rentes d'incapacité, d'invalidité ou de contrats décès : il ne s'applique pas à une assurance-vie classique.`,
  },
  {
    q: "Une assurance-vie à deux souscripteurs est-elle mieux couverte ?",
    a: `Le plafond du FGAP s'apprécie par personne. Selon le FGAP, un contrat à deux souscripteurs peut donc être couvert jusqu'à ${euros(2 * V7.fgapPlafond)} au total, soit ${euros(V7.fgapPlafond)} pour chacun, à condition que chacun n'ait pas déjà d'autres contrats chez le même assureur, car tous les contrats d'une même personne s'additionnent.`,
  },
  {
    q: "L'assurance-vie est-elle couverte si la banque fait faillite ?",
    a: "Si le contrat a été souscrit auprès d'une banque, c'est en général l'assureur qui en est le débiteur, pas la banque. La faillite de la banque ne modifie donc pas le contrat. C'est la situation de l'assureur qui compte : la garantie applicable est celle du FGAP, et non celle des dépôts du FGDR.",
  },
  {
    q: "Une assurance-vie luxembourgeoise est-elle couverte par le FGAP ?",
    a: "Non : selon le FGAP, les assureurs dont le siège est dans un autre pays de l'Union européenne ne relèvent pas de sa garantie. Les contrats luxembourgeois reposent sur un autre mécanisme de protection, lié à des actifs placés chez un dépositaire sous contrôle du superviseur local. Son fonctionnement mérite d'être lu contrat par contrat.",
  },
  {
    q: "En combien de temps le FGAP indemnise-t-il ?",
    a: `Selon la FAQ du FGAP consultée en décembre 2026, le fonds verse les sommes au liquidateur sous ${V7.fgapDelaiMois} mois après réception de la demande de celui-ci. Ce délai ne court donc pas à partir de la date de la défaillance, et le versement aux assurés dépend ensuite de la procédure de liquidation.`,
  },
  {
    q: "Les unités de compte sont-elles garanties en cas de faillite ?",
    a: "La garantie du FGAP porte sur la valeur de rachat du contrat au jour où il cesse, dans la limite du plafond, que le contrat soit en fonds euros ou en unités de compte. En revanche, la baisse de valeur des supports en unités de compte, liée aux marchés, n'est jamais couverte : elle relève du risque de perte en capital.",
  },
];
