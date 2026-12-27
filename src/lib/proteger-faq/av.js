import { V7_PROTEGER as V7, euros } from "../../components/hypotheses.js";

// FAQ « assurance-vie et faillite de l'assureur » : le même tableau alimente la page et le JSON-LD (routes.jsx).
export const FAQ = [
  {
    q: "Quels risques pèsent vraiment sur une assurance-vie ?",
    a: `Sur les unités de compte, le risque est la baisse des marchés, que personne ne garantit. Sur les fonds en euros, tout repose sur la solidité de l'assureur, contrôlé par l'ACPR. S'il fait défaut, le FGAP intervient dans la limite de ${euros(V7.fgapPlafond)} par personne et par assureur, selon son site consulté en décembre 2026.`,
  },
  {
    q: "Que devient mon assurance-vie si l'assureur fait faillite ?",
    a: "Le contrat ne disparaît pas du jour au lendemain. Une procédure de liquidation, ou de transfert à un autre assureur, est conduite sous le contrôle de l'ACPR. Si l'assureur ne peut plus payer, le FGAP indemnise les assurés sur la base de la valeur de rachat, dans la limite de son plafond.",
  },
  {
    q: "Quel est le plafond de garantie du FGAP pour l'assurance-vie ?",
    a: `Selon le site du FGAP consulté en décembre 2026, le plafond est de ${euros(V7.fgapPlafond)} par personne et par assureur défaillant, tous contrats confondus. Un plafond plus élevé, de ${euros(V7.fgapPlafondRentes)}, ne vise que certaines rentes d'incapacité, d'invalidité ou de contrats décès : il ne s'applique pas à une assurance-vie classique.`,
  },
  {
    q: "Une assurance-vie à deux souscripteurs est-elle mieux couverte ?",
    a: `Potentiellement, oui, car le FGAP raisonne par personne. Un contrat souscrit à deux peut ainsi bénéficier de deux plafonds de ${euros(V7.fgapPlafond)}, soit ${euros(2 * V7.fgapPlafond)} au total. Le gain se réduit si l'un des deux détient déjà un autre contrat chez le même assureur, puisque ce contrat consomme une partie de son plafond.`,
  },
  {
    q: "L'assurance-vie est-elle couverte si la banque fait faillite ?",
    a: "La faillite de la banque ne modifie pas le contrat : même souscrit au guichet, il est en général dû par un assureur. C'est la situation de cet assureur qui compte. La garantie applicable est alors celle du FGAP, la garantie des dépôts du FGDR ne jouant pas pour l'assurance-vie.",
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
    a: "Elles entrent dans l'indemnisation, mais à leur valeur du jour où le contrat prend fin : si les marchés ont baissé avant, c'est cette valeur réduite qui sert de base, dans la limite du plafond. Le FGAP compense l'incapacité de l'assureur à payer. Une perte due aux marchés reste à votre charge.",
  },
];
