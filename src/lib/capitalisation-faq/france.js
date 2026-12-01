import { V5_FRANCE } from "../../components/hypotheses.js";

const F = V5_FRANCE;
const fr = (n) => n.toLocaleString("fr-FR");

export const FAQ = [
  {
    q: "La retraite par capitalisation existe-t-elle en France ?",
    a: `Oui, mais elle est facultative pour l'essentiel. Les régimes obligatoires de base et complémentaires fonctionnent par répartition. La capitalisation passe par des dispositifs supplémentaires (PER, épargne salariale, assurance-vie, PEA) et, de façon obligatoire, par le RAFP pour les fonctionnaires, créé en ${F.rafpCreation}. Selon la DREES, elle pèse environ ${F.partCotisationsSupplementairesPct} % des cotisations retraite.`,
  },
  {
    q: "Quel poids pèse la capitalisation dans les retraites françaises ?",
    a: `Selon la DREES (édition 2026, données 2024), les dispositifs de retraite supplémentaire, tous par capitalisation, représentent ${fr(F.cotisationsSupplementairesMdEur2024)} milliards d'euros de cotisations, soit environ ${F.partCotisationsSupplementairesPct} % de l'ensemble, et ${fr(F.prestationsSupplementairesMdEur2024)} milliards de prestations, soit environ ${F.partPrestationsSupplementairesPct} %. La répartition reste donc très majoritaire.`,
  },
  {
    q: "Le PER est-il une retraite par capitalisation ?",
    a: `Oui : le plan d'épargne retraite, commercialisé depuis le ${F.perDateCommercialisation}, est un dispositif de capitalisation à trois compartiments (individuel, collectif, obligatoire). Selon la DG Trésor, il atteignait ${fr(F.perEncoursMdEur)} milliards d'euros d'encours fin 2025 pour ${fr(F.perTitulairesMillions)} millions de titulaires. L'épargne est en principe bloquée jusqu'à la retraite, avec des exceptions prévues par la loi.`,
  },
  {
    q: "Qu'est-ce que le RAFP, la retraite additionnelle de la fonction publique ?",
    a: `Le RAFP est un régime obligatoire par capitalisation, créé en ${F.rafpCreation} pour les agents de la fonction publique. Il repose sur une cotisation assise sur les primes et accessoires de rémunération, non prises en compte dans le calcul de la pension principale. Selon son rapport annuel 2025, son actif net atteignait ${fr(F.rafpActifNetMdEur)} milliards d'euros en valeur économique fin 2025.`,
  },
  {
    q: "L'Agirc-Arrco est-elle une retraite par capitalisation ?",
    a: "Non. L'Agirc-Arrco est un régime de retraite complémentaire par répartition, par points : les cotisations des actifs financent les pensions versées la même année. Le régime conserve des réserves de précaution, mais elles ne constituent pas une épargne individuelle. Selon la DREES, les régimes obligatoires fonctionnent par répartition, à l'exception du RAFP.",
  },
  {
    q: "Le fonds de réserve pour les retraites (FRR) est-il un fonds de pension ?",
    a: `Non. Le FRR est une réserve publique collective, pas un fonds individuel : aucun Français n'y détient de compte. Selon son rapport annuel 2025, son actif net s'élevait à ${fr(F.frrActifNetMdEur)} milliards d'euros fin 2025. Il ne verse pas de pension directement et ne doit pas être confondu avec un produit d'épargne retraite.`,
  },
  {
    q: "Quelle enveloppe choisir pour préparer sa retraite par capitalisation ?",
    a: "Il n'existe pas d'enveloppe universelle. Le PER offre une déduction à l'entrée mais bloque l'épargne ; l'assurance-vie reste souple et utile à la transmission ; le PEA concentre l'épargne sur les actions, avec une fiscalité favorable après cinq ans. Le choix dépend de votre tranche d'imposition, de votre horizon et du besoin de disponibilité. Un bilan personnalisé permet de comparer.",
  },
  {
    q: "Peut-on cumuler PER, assurance-vie et PEA pour la retraite ?",
    a: "Oui, ces enveloppes ne s'excluent pas : de nombreux épargnants les combinent selon leurs objectifs, par exemple un PER pour la déduction fiscale, une assurance-vie pour la souplesse et un PEA pour l'exposition aux actions. Chaque enveloppe a ses plafonds, ses frais et sa fiscalité propres. Mieux vaut éviter de multiplier les contrats si leur gestion devient illisible.",
  },
];
