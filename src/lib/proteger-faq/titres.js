import { V7_PROTEGER as V, euros } from "../../components/hypotheses.js";

export const FAQ = [
  {
    q: "Que deviennent mes actions si mon courtier fait faillite ?",
    a: `Les titres appartiennent au client et n'entrent pas dans le bilan de l'établissement, selon l'AMF. En cas de défaillance, ils n'ont donc pas vocation à servir à payer les créanciers du courtier. Si l'établissement ne peut pas les restituer, la garantie des titres du FGDR joue dans la limite de ${euros(V.titresPlafond)} par client et par établissement.`,
  },
  {
    q: "Quel est le plafond de la garantie des titres ?",
    a: `Le FGDR indique ${euros(V.titresPlafond)} par client et par établissement, toutes devises confondues, selon son site consulté en décembre 2026. Ce plafond ne s'applique que si l'établissement est dans l'incapacité de restituer les titres. Il est distinct du plafond de ${euros(V.depotsPlafond)} de la garantie des dépôts, qui couvre les sommes en espèces.`,
  },
  {
    q: "La garantie des titres couvre-t-elle une baisse de la bourse ?",
    a: `Non. La garantie des titres répond à la défaillance de l'établissement, pas à la performance des placements. Une baisse de valeur de marché, un mauvais choix d'investissement ou un litige sur la gestion ne sont pas couverts. Un PEA ou un compte-titres comporte un risque de perte en capital, même si le courtier ou la banque est solide.`,
  },
  {
    q: "En combien de temps la garantie des titres est-elle versée ?",
    a: `Selon la page procédure du FGDR, le délai est de ${V.titresDelaiMois} mois à compter de la date où le fonds a établi l'éligibilité du client et le montant à indemniser. Ce délai suppose que le dossier soit complet. Il ne commence donc pas à la date de la défaillance elle-même, ce qui peut allonger le calendrier réel.`,
  },
  {
    q: "Les espèces de mon compte-titres sont-elles garanties ?",
    a: `Cela dépend de l'établissement. Chez une entreprise d'investissement, les espèces associées au compte-titres sont couvertes dans la limite de ${euros(V.titresEspecesEntrepriseInvestissement)}. Chez une banque, elles comptent dans le plafond de ${euros(V.depotsPlafond)} de la garantie des dépôts, avec les autres comptes du client dans cette banque.`,
  },
  {
    q: "Mon PEA est-il protégé si la banque ou le courtier fait faillite ?",
    a: `Le compte espèces d'un PEA tenu en banque relève de la garantie des dépôts. Les titres qu'il contient relèvent, selon le FGDR et l'AMF, de la logique de garantie des titres, à confirmer auprès de votre établissement pour chaque enveloppe. Dans tous les cas, ni l'une ni l'autre ne couvre la baisse de valeur des titres.`,
  },
  {
    q: "Un courtier basé à l'étranger est-il couvert par le FGDR ?",
    a: `Pas nécessairement. Pour un établissement dont le siège est dans un autre pays, c'est en principe le système de garantie de ce pays qui s'applique, avec ses propres plafonds et délais. Selon votre situation, il convient de lire les conditions du courtier pour savoir quel système vous protège avant d'ouvrir un compte.`,
  },
];
