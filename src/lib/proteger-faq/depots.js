import { V7_PROTEGER as V, euros } from "../../components/hypotheses.js";

export const FAQ = [
  {
    q: "Mon argent est-il perdu si ma banque fait faillite ?",
    a: `Non, pas jusqu'au plafond : le fonds de garantie des dépôts (FGDR) rembourse chaque client à hauteur de ${euros(V.depotsPlafond)} par établissement. Ce qui dépasse n'est pas pris en charge par ce fonds ; son sort dépend de la liquidation de la banque. Ce type de défaillance reste rare et encadré.`,
  },
  {
    q: "Mes comptes sont-ils couverts à 100 000 € par compte ou par banque ?",
    a: `Par banque. Le FGDR additionne tous les dépôts d'un même client dans un même établissement (compte courant, livrets, comptes à terme, espèces d'un PEA) et applique une seule fois le plafond de ${euros(V.depotsPlafond)}. Multiplier les livrets au même guichet ne change rien ; détenir des comptes dans deux établissements distincts ouvre deux plafonds, selon les sites consultés en décembre 2026.`,
  },
  {
    q: "Un compte joint donne-t-il droit à deux plafonds de garantie ?",
    a: `En pratique, oui : chaque cotitulaire dispose de son propre plafond de ${euros(V.depotsPlafond)}. Le FGDR attribue à chacun une part égale du solde, sauf clause contraire, puis l'ajoute à ses comptes personnels dans la même banque. Un cotitulaire qui détient déjà des livrets à son nom peut donc dépasser le plafond plus vite que l'autre.`,
  },
  {
    q: "Combien de temps faut-il attendre le remboursement du FGDR ?",
    a: `Le fonds annonce ${V.depotsDelaiJoursOuvrables} jours ouvrables, comptés à partir du moment où les dépôts sont déclarés indisponibles. C'est un objectif affiché pour les dépôts éligibles : il suppose que le client soit identifié et que la somme due soit établie, ce qui n'est pas toujours immédiat.`,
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
    q: "Mon compte dans une néobanque est-il garanti par le FGDR ?",
    a: `Pas forcément par le FGDR. Si la néobanque opère en France via une succursale d'un établissement établi ailleurs dans l'Espace économique européen, c'est en principe le fonds de son pays d'origine qui indemnise, avec le même plafond harmonisé de ${euros(V.depotsPlafond)} dans l'Union. Un compte de monnaie électronique n'est pas un dépôt : les conditions générales indiquent le statut.`,
  },
  {
    q: "Le prix de vente d'un logement laissé sur un compte est-il couvert au-delà du plafond ?",
    a: `Pendant un temps limité, oui. Selon le FGDR consulté en décembre 2026, une somme exceptionnelle (vente d'un logement, succession, capital de départ en retraite) arrivée moins de ${V.depotsTemporairesMois} mois avant la défaillance s'ajoute au plafond habituel, dans la limite de ${euros(V.depotsTemporairesMax)} de plus par événement. Passé ce délai, le plafond ordinaire s'applique de nouveau.`,
  },
];
