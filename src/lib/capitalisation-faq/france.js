import { V5_FRANCE } from "../../components/hypotheses.js";

const F = V5_FRANCE;
const fr = (n) => n.toLocaleString("fr-FR");

export const FAQ = [
  {
    q: "La retraite par capitalisation existe-t-elle en France ?",
    a: `Oui, à petite échelle. Les régimes de base et complémentaires fonctionnent par répartition. La retraite supplémentaire (PER, Perco, PERP, Madelin, contrats d'entreprise) pèse environ ${fr(F.partCotisationsSupplementairesPct)} % des cotisations retraite selon la DREES. S'y ajoutent le RAFP, créé en ${F.rafpCreation} et obligatoire pour les agents publics, et, hors de ces statistiques, l'épargne libre (assurance-vie, PEA).`,
  },
  {
    q: "Quel poids pèse la capitalisation dans les retraites françaises ?",
    a: `Selon la DREES (édition 2026, données 2024), les dispositifs de retraite supplémentaire, tous par capitalisation, représentent ${fr(F.cotisationsSupplementairesMdEur2024)} milliards d'euros de cotisations, soit environ ${fr(F.partCotisationsSupplementairesPct)} % de l'ensemble, et ${fr(F.prestationsSupplementairesMdEur2024)} milliards de prestations, soit environ ${fr(F.partPrestationsSupplementairesPct)} %. La répartition finance presque tout le reste.`,
  },
  {
    q: "Le PER est-il une retraite par capitalisation ?",
    a: `Oui : le plan d'épargne retraite, commercialisé depuis le ${F.perDateCommercialisation}, est un dispositif de capitalisation à trois compartiments (individuel, collectif, obligatoire). Selon la DG Trésor, il atteignait ${fr(F.perEncoursMdEur)} milliards d'euros d'encours fin 2025 pour ${fr(F.perTitulairesMillions)} millions de titulaires. L'épargne est en principe bloquée jusqu'à la retraite, avec des exceptions prévues par la loi.`,
  },
  {
    q: "Qu'est-ce que le RAFP, la retraite additionnelle de la fonction publique ?",
    a: `C'est un régime obligatoire par capitalisation, créé en ${F.rafpCreation} pour les agents publics. On y cotise sur les primes, qui ne comptent pas pour la pension principale. Selon son rapport annuel 2025, son actif net atteignait ${fr(F.rafpActifNetMdEur)} milliards d'euros en valeur économique fin 2025. Il verse une rente à partir d'un certain nombre de points, un capital en dessous.`,
  },
  {
    q: "L'Agirc-Arrco est-elle une retraite par capitalisation ?",
    a: "Non. L'Agirc-Arrco est un régime de retraite complémentaire par répartition, par points : les cotisations des actifs financent les pensions versées la même année. Le régime garde des réserves de précaution, mais personne n'y a d'épargne à son nom. Selon la DREES, les régimes obligatoires fonctionnent par répartition, à de rares exceptions près, dont le RAFP.",
  },
  {
    q: "Le fonds de réserve pour les retraites (FRR) est-il un fonds de pension ?",
    a: `Non. Le FRR est une réserve publique collective : aucun Français n'y détient de compte et on ne peut pas y souscrire. Selon son rapport annuel 2025, son actif net s'élevait à ${fr(F.frrActifNetMdEur)} milliards d'euros fin 2025. Il ne verse pas de pension directement.`,
  },
  {
    q: "Le PER obligatoire d'entreprise (ex-article 83) est-il de la capitalisation ?",
    a: `Oui : c'est un contrat de retraite supplémentaire par capitalisation, souscrit par l'employeur, auquel les salariés d'une catégorie donnée cotisent obligatoirement. Selon la DG Trésor, les PER obligatoires représentaient ${fr(F.perObligatoireMdEur)} milliards d'euros d'encours fin 2025. Les règles de sortie, propres à chaque contrat, figurent dans la notice.`,
  },
  {
    q: "Peut-on cumuler PER, assurance-vie et PEA pour la retraite ?",
    a: "Oui. On peut par exemple ouvrir un PER pour la déduction fiscale, une assurance-vie pour garder de l'argent disponible et un PEA pour investir en actions. Chacun a ses plafonds, ses frais et sa fiscalité. Évitez seulement d'ouvrir plus de contrats que vous ne pouvez en suivre.",
  },
];
