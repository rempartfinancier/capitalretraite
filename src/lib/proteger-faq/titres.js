import { V7_PROTEGER as V, euros } from "../../components/hypotheses.js";

export const FAQ = [
  {
    q: "Que deviennent mes actions si mon courtier fait faillite ?",
    a: `Les titres appartiennent au client et n'entrent pas dans le bilan de l'établissement, selon l'AMF. En cas de défaillance, ils n'ont donc pas vocation à servir à payer les créanciers du courtier. Si l'établissement ne peut pas les restituer, la garantie des titres du FGDR joue dans la limite de ${euros(V.titresPlafond)} par client et par établissement.`,
  },
  {
    q: "Jusqu'à combien mes actions sont-elles couvertes par le FGDR ?",
    a: `Jusqu'à ${euros(V.titresPlafond)} par client et par établissement, quelle que soit la devise des titres, d'après le site du FGDR consulté en décembre 2026. Ce montant n'est versé que si le teneur de compte ne peut plus rendre les titres. Il s'ajoute, sans se confondre avec lui, au plafond de ${euros(V.depotsPlafond)} prévu pour les espèces déposées.`,
  },
  {
    q: "La garantie des titres couvre-t-elle une baisse de la bourse ?",
    a: `Non. La garantie des titres répond à la défaillance de l'établissement, pas à la performance des placements. Une baisse de valeur de marché, un mauvais choix d'investissement ou un litige sur la gestion ne sont pas couverts. Un PEA ou un compte-titres comporte un risque de perte en capital, même si le courtier ou la banque est solide.`,
  },
  {
    q: "Faut-il attendre longtemps l'indemnisation de ses titres ?",
    a: `Comptez au moins le délai annoncé de ${V.titresDelaiMois} mois, auquel s'ajoute le temps d'instruction : le compteur ne démarre qu'une fois l'éligibilité du client et le montant dû arrêtés par le FGDR, pas le jour de la défaillance. Un dossier incomplet retarde donc le versement.`,
  },
  {
    q: "Les liquidités en attente sur un compte-titres sont-elles protégées ?",
    a: `Oui, mais pas au même niveau partout. Si le compte est tenu par une entreprise d'investissement, la garantie des titres couvre ces espèces jusqu'à ${euros(V.titresEspecesEntrepriseInvestissement)}. S'il est tenu par une banque, elles rejoignent vos autres dépôts dans cet établissement, sous le plafond commun de ${euros(V.depotsPlafond)}.`,
  },
  {
    q: "Mon PEA est-il protégé si la banque ou le courtier fait faillite ?",
    a: `Le compte espèces d'un PEA tenu en banque relève de la garantie des dépôts. Les titres qu'il contient relèvent, selon le FGDR et l'AMF, de la logique de garantie des titres, à confirmer auprès de votre établissement pour chaque enveloppe. Dans tous les cas, ni l'une ni l'autre ne couvre la baisse de valeur des titres.`,
  },
  {
    q: "Un courtier basé à l'étranger est-il couvert par le FGDR ?",
    a: `Pas nécessairement : c'est en principe le dispositif du pays où se trouve le siège qui joue, avec ses propres montants et délais. Avant d'ouvrir un compte, repérez dans les documents d'ouverture l'entité qui conserve vos titres et le fonds de garantie qu'elle mentionne.`,
  },
];
