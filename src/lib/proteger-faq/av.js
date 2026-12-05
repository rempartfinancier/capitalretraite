import { V7_PROTEGER as V7, euros } from "../../components/hypotheses.js";

// FAQ « assurance-vie et faillite de l'assureur » : le même tableau alimente la page et le JSON-LD (routes.jsx).
export const FAQ = [
  {
    q: "Quels risques pèsent vraiment sur une assurance-vie ?",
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
    a: `Potentiellement, oui : le FGAP raisonne par personne, et non par contrat. Un contrat souscrit à deux peut ainsi bénéficier de deux plafonds de ${euros(V7.fgapPlafond)}, soit ${euros(2 * V7.fgapPlafond)} au total. Le gain se réduit si l'un des deux détient déjà un autre contrat chez le même assureur, puisque ce contrat consomme une partie de son plafond.`,
  },
  {
    q: "L'assurance-vie est-elle couverte si la banque fait faillite ?",
    a: "Si le contrat a été souscrit auprès d'une banque, c'est en général l'assureur qui en est le débiteur, pas la banque. La faillite de la banque ne modifie donc pas le contrat. C'est la situation de l'assureur qui compte : la garantie applicable est celle du FGAP, et non celle des dépôts du FGDR.",
  },
  {
    q: "Une assurance-vie luxembourgeoise est-elle couverte par le FGAP ?",
    a: "Non. Le FGAP exclut de son champ les compagnies établies dans un autre État de l'Union européenne, même lorsqu'elles commercialisent leurs contrats en France. Un contrat luxembourgeois s'appuie sur une protection propre à ce pays, fondée sur le dépôt des actifs chez une banque dépositaire contrôlée par le superviseur local, à examiner contrat par contrat.",
  },
  {
    q: "En combien de temps le FGAP indemnise-t-il ?",
    a: `Le délai affiché, ${V7.fgapDelaiMois} mois d'après la FAQ du FGAP consultée en décembre 2026, ne concerne que le versement du fonds au liquidateur, compté à partir de la demande de ce dernier. Il faut y ajouter les étapes antérieures et le temps que met le liquidateur à payer chaque assuré.`,
  },
  {
    q: "Les unités de compte sont-elles garanties en cas de faillite ?",
    a: "Elles entrent dans l'indemnisation, mais à leur valeur du jour où le contrat prend fin : si les marchés ont baissé avant, c'est cette valeur réduite qui sert de base, dans la limite du plafond. Le FGAP compense l'incapacité de l'assureur à payer, jamais une perte de marché, qui reste un risque de perte en capital.",
  },
];
