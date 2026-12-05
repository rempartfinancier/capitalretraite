import { V7_PROTEGER as V, euros } from "../../components/hypotheses.js";

export const FAQ = [
  {
    q: "Que se passe-t-il si ma banque fait faillite ?",
    a: `Si la banque ne peut plus restituer les dépôts, le fonds de garantie des dépôts (FGDR) indemnise les clients, dans la limite de ${euros(V.depotsPlafond)} par client et par établissement. Les sommes au-delà du plafond ne sont pas couvertes par ce mécanisme et dépendent de la liquidation de la banque. Les défaillances bancaires restent rares et encadrées.`,
  },
  {
    q: "Mes comptes sont-ils couverts à 100 000 € par compte ou par banque ?",
    a: `Le plafond de ${euros(V.depotsPlafond)} s'applique par client et par établissement, tous comptes confondus : compte courant, livrets, comptes à terme, comptes espèces de PEA. Ouvrir plusieurs livrets dans la même banque n'ajoute donc pas de plafond. Un client ayant des comptes dans deux établissements différents dispose d'un plafond dans chacun, selon les sites consultés en décembre 2026.`,
  },
  {
    q: "Comment fonctionne la garantie des dépôts pour un compte joint ?",
    a: `Selon le FGDR, le solde d'un compte joint est réparti à parts égales entre les cotitulaires, sauf clause contraire. La part de chacun s'ajoute à ses dépôts personnels dans la même banque, et le plafond de ${euros(V.depotsPlafond)} s'applique à chaque cotitulaire. Selon votre situation, la somme des dépôts de chacun peut donc dépasser ou non ce plafond.`,
  },
  {
    q: "En combien de temps suis-je indemnisé si la banque est défaillante ?",
    a: `Le FGDR indique un délai de ${V.depotsDelaiJoursOuvrables} jours ouvrables à compter de la date où les dépôts deviennent indisponibles. Ce délai est un objectif affiché par le fonds, pour les dépôts éligibles. Il suppose que le client soit identifié et que le montant à indemniser soit établi, ce qui peut varier selon les situations.`,
  },
  {
    q: "L'assurance-vie souscrite dans ma banque est-elle perdue si la banque fait faillite ?",
    a: `Non, pas automatiquement. L'assurance-vie n'est pas un dépôt bancaire : le contrat est conclu avec une compagnie d'assurance, la banque n'étant qu'un distributeur. Si la banque est défaillante, le contrat reste en principe inchangé. Il relève, en cas de défaillance de l'assureur, d'un autre fonds, le FGAP, et non du FGDR.`,
  },
  {
    q: "Le Livret A est-il garanti en cas de faillite de la banque ?",
    a: `Le Livret A, le LDDS et le LEP sont garantis par l'État et couverts par la garantie des dépôts. En pratique, le FGDR indemnise dans la limite de ${euros(V.depotsPlafond)} par client et par établissement, tous dépôts confondus. Avec un plafond de Livret A de ${euros(V.livretAPlafond)}, ces livrets n'atteignent le plafond de garantie qu'avec d'autres dépôts dans la même banque.`,
  },
  {
    q: "Une banque en ligne ou une néobanque européenne est-elle couverte ?",
    a: `Pour la succursale d'une banque dont le siège est dans l'Espace économique européen, c'est en principe la garantie du pays d'origine qui s'applique, avec un plafond harmonisé de ${euros(V.depotsPlafond)} dans l'Union. Les fonds de monnaie électronique ne sont pas des dépôts. Le régime dépend du statut de l'établissement : consultez les conditions de votre banque.`,
  },
  {
    q: "Une somme reçue récemment, par exemple après une vente, est-elle mieux protégée ?",
    a: `Oui, temporairement. Les sommes reçues moins de ${V.depotsTemporairesMois} mois avant la défaillance, comme le produit de la vente d'un logement, un héritage ou un capital de retraite, peuvent bénéficier d'un plafond relevé du montant de l'opération, jusqu'à ${euros(V.depotsTemporairesMax)} supplémentaires par événement, selon le FGDR consulté en décembre 2026.`,
  },
];
