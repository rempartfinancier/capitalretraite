// FAQ du pilier « Retraite par capitalisation : le guide complet ».
// Même tableau pour la FAQ visible et le JSON-LD FAQPage. Chiffres lus dans hypotheses.js
// ou recalculés par capitalisation-calculs.js : aucun montant en dur.
import {
  V5_FRANCE,
  V5_COR,
  V5_SCENARIOS,
  DECUMULATION,
  euros,
  pct,
} from "../../components/hypotheses.js";
import { capitalPourRente } from "../capitalisation-calculs.js";

const S = V5_SCENARIOS;
const renteCible = S.complementsMensuelsVisesEur[1];
const capMedian = capitalPourRente(renteCible, S.median.rendementReelPct, S.dureeRetraiteAnnees);
const capDefavorable = capitalPourRente(renteCible, S.defavorable.rendementReelPct, S.dureeRetraiteAnnees);
const capFavorable = capitalPourRente(renteCible, S.favorable.rendementReelPct, S.dureeRetraiteAnnees);
const tauxConv = DECUMULATION.tauxConversionRente65.defaut;
const capViager = (renteCible * 12) / (tauxConv / 100);
const nb = (n) => n.toLocaleString("fr-FR");
const env = (n) => euros(Math.round(n / 100) * 100);

export const FAQ = [
  {
    q: "Qu'est-ce que la retraite par capitalisation, en termes simples ?",
    a: `Votre pension dépend de ce que vous avez versé et fait fructifier, et non des cotisations des actifs du moment : les versements de la vie active sont placés (actions, obligations, immobilier, fonds en euros), puis le capital est servi à la retraite en rente, en capital ou par retraits programmés. Le montant final n'est pas garanti : il dépend des versements, de la durée, des rendements, des frais et de la fiscalité.`,
  },
  {
    q: "La retraite par capitalisation est-elle obligatoire en France ?",
    a: `Pour la plupart des actifs, non : ouvrir un PER ou épargner sur une assurance-vie reste un choix individuel. Il existe des exceptions partielles : le RAFP, régime additionnel obligatoire par capitalisation des fonctionnaires créé en ${V5_FRANCE.rafpCreation}, et les PER obligatoires mis en place par certaines entreprises pour une catégorie de salariés. Selon la DREES, les régimes obligatoires fonctionnent par répartition, à de rares exceptions près dont le RAFP ; le régime de base et l'Agirc-Arrco en font partie.`,
  },
  {
    q: "Quels sont les inconvénients de la retraite par capitalisation ?",
    a: `Le capital peut baisser (krach, mauvaise séquence de rendements juste avant le départ), l'inflation érode les montants, les frais réduisent le résultat sur longue durée, l'argent est souvent bloqué (PER) et les règles fiscales peuvent changer. Elle profite surtout à ceux qui peuvent épargner régulièrement. Enfin, une rente viagère protège du risque de longévité, mais elle est rarement revalorisée au rythme de l'inflation.`,
  },
  {
    q: `Quel capital faut-il pour une rente de ${euros(renteCible)} par mois ?`,
    a: `Pour ${euros(renteCible)} par mois pendant ${S.dureeRetraiteAnnees} ans en euros constants, il faut environ ${env(capDefavorable)} à ${pct(S.defavorable.rendementReelPct)} de rendement réel, ${env(capMedian)} à ${pct(S.median.rendementReelPct)} et ${env(capFavorable)} à ${pct(S.favorable.rendementReelPct)} (illustrations, pas des promesses). Avec une rente viagère à un taux de conversion de ${pct(tauxConv)}, il faudrait environ ${env(capViager)}, pour une rente à vie mais généralement non indexée sur l'inflation.`,
  },
  {
    q: "La retraite par répartition va-t-elle disparaître ?",
    a: `Rien dans les projections officielles ne l'indique. Le COR (rapport de juin ${V5_COR.millesime.split(" ")[1]}) projette, à législation constante, un besoin de financement de ${nb(Math.abs(V5_COR.soldeProjetePtPib[2070]))} points de PIB en 2070 dans son scénario de référence, avec une pension moyenne qui baisserait par rapport aux revenus d'activité. Le système peut s'ajuster par plusieurs leviers : cotisations, âge de départ, indexation des pensions, ressources affectées.`,
  },
  {
    q: "Comment simuler sa retraite par capitalisation ?",
    a: `Il faut fixer trois paramètres : le complément mensuel visé, la durée d'épargne et un rendement réel net de frais, que l'on teste en plusieurs scénarios (par exemple ${pct(S.defavorable.rendementReelPct)}, ${pct(S.median.rendementReelPct)} et ${pct(S.favorable.rendementReelPct)} par an en euros constants, sans garantie). On en déduit le capital nécessaire puis le versement mensuel. Un scénario à 0 % réel n'est pas un plancher : un rendement négatif reste possible. Le simulateur de retraite du site permet de tester ses propres paramètres.`,
  },
  {
    q: "Quel rendement réel retenir pour simuler une retraite par capitalisation ?",
    a: `Aucun rendement n'est garanti : mieux vaut raisonner en fourchette. Ce guide retient ${pct(S.defavorable.rendementReelPct)}, ${pct(S.median.rendementReelPct)} et ${pct(S.favorable.rendementReelPct)} par an, nets de frais et d'inflation, comme repères de réflexion et non comme prévisions. Un rendement réel négatif reste possible, surtout à horizon court ou avec des frais élevés.`,
  },
];
