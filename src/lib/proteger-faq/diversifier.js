// FAQ de la page « Diversifier son épargne : combien de contrats, quelle répartition ? ».
// Calculs partagés avec la page (export CALC) : tout vient de hypotheses.js, aucun montant en dur.
import { V7_PROTEGER, euros, pct } from "../../components/hypotheses.js";

const D = V7_PROTEGER.exempleDiversification;
const PD = V7_PROTEGER.depotsPlafond;
const PA = V7_PROTEGER.fgapPlafond;

// Part du patrimoine qui dépasse le plafond, établissement par établissement (hypothèse simple :
// tout le patrimoine est détenu, au même nom, dans la catégorie concernée).
export const auDessus = (montants, plafond) => montants.reduce((s, m) => s + Math.max(0, m - plafond), 0);

export const SCENARIOS = [
  { nom: "Un seul établissement", montants: [D.banqueUnique] },
  { nom: "Deux établissements", montants: D.deuxBanques },
  { nom: "Trois établissements", montants: D.troisEtablissements },
].map((s) => ({ ...s, auDessusDepots: auDessus(s.montants, PD), auDessusAssureur: auDessus(s.montants, PA) }));

export const CALC = { D, PD, PA, SCENARIOS };

export const FAQ = [
  {
    q: "Combien de contrats d'assurance-vie peut-on avoir ?",
    a: "À notre connaissance, aucune règle générale ne limite le nombre de contrats d'assurance-vie qu'une personne peut détenir. Les limites sont pratiques : chaque contrat a ses frais, ses supports et ses démarches, et la clause bénéficiaire est à suivre contrat par contrat. Multiplier les contrats n'améliore la garantie que s'ils sont chez des assureurs différents.",
  },
  {
    q: "Plusieurs contrats chez le même assureur multiplient-ils la garantie ?",
    a: `Non. Selon le site du FGAP consulté en décembre 2026, le plafond de ${euros(PA)} s'apprécie par personne et par assureur défaillant, tous contrats confondus. Deux contrats chez le même assureur partagent donc un seul plafond. Pour augmenter le montant couvert, il faut des contrats chez des assureurs distincts, avec les coûts et la complexité que cela suppose.`,
  },
  {
    q: "Faut-il ouvrir plusieurs comptes bancaires pour dépasser 100 000 € ?",
    a: `Selon le FGDR, la garantie des dépôts est de ${euros(PD)} par client et par établissement. Répartir des dépôts supérieurs à ce montant entre plusieurs établissements en augmente donc la part couverte. Ce n'est pas une obligation : cela dépend de votre situation, du risque que vous acceptez et de la gestion que vous souhaitez assumer.`,
  },
  {
    q: "Que veut dire diversifier son épargne ?",
    a: "C'est répartir son épargne entre plusieurs établissements, plusieurs enveloppes (assurance-vie, PEA, PER, livrets), plusieurs classes d'actifs (liquidités, fonds en euros, actions, immobilier) et plusieurs marchés. Chaque niveau répond à un risque différent. Diversifier réduit la dépendance à un seul facteur, sans supprimer le risque de perte en capital.",
  },
  {
    q: "Quelle répartition entre fonds en euros et unités de compte ?",
    a: `Il n'existe pas de répartition valable pour tous. Notre page présente trois cas d'école, prudent, équilibré et dynamique, uniquement pour illustrer l'écart entre des profils. Par exemple, ${pct(V7_PROTEGER.exempleRepartitions[0].fondsEuros)} en fonds en euros dans le cas prudent. Ce n'est pas une allocation recommandée : elle dépend de l'horizon, des besoins et de la tolérance à la baisse.`,
  },
  {
    q: "Deux banques du même groupe comptent-elles pour deux plafonds ?",
    a: "Le plafond s'applique par établissement, c'est-à-dire par entité agréée. Deux marques commerciales peuvent appartenir à la même entité, auquel cas elles partagent un plafond ; dans un même groupe, des entités distinctes peuvent avoir chacune le leur. Vérifiez sur les documents de l'établissement quelle entité tient votre compte, ou interrogez le FGDR.",
  },
  {
    q: "Diversifier suffit-il à protéger son épargne ?",
    a: "Non. La diversification répartit les risques sans les éliminer : une baisse générale des marchés peut toucher plusieurs supports à la fois, et l'inflation touche tous les placements prudents. Les plafonds de garantie ne couvrent pas les pertes de marché. Elle se combine avec la connaissance des plafonds, des frais, des délais de disponibilité et des règles fiscales.",
  },
];
