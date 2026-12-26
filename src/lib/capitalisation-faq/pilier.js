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
    a: `Vous placez une partie de vos revenus pendant votre vie active (actions, obligations, immobilier, fonds en euros), puis récupérez ce capital à la retraite, en rente, en une fois ou par retraits programmés. Il dépend de vos versements, et non des cotisations des actifs. Le montant final n'est pas garanti : durée, rendements, frais et fiscalité le font varier.`,
  },
  {
    q: "La retraite par capitalisation est-elle obligatoire en France ?",
    a: `Non, pour la plupart des actifs : ouvrir un PER ou épargner sur une assurance-vie reste un choix individuel. Il existe des exceptions : le RAFP, régime additionnel obligatoire des fonctionnaires créé en ${V5_FRANCE.rafpCreation}, et les PER obligatoires mis en place par certaines entreprises pour une catégorie de salariés. Le régime de base et l'Agirc-Arrco fonctionnent par répartition.`,
  },
  {
    q: "Quels sont les inconvénients de la retraite par capitalisation ?",
    a: `Le capital peut baisser, notamment juste avant le départ. L'inflation et les frais le réduisent sur la durée, l'argent est souvent bloqué (PER) et les règles fiscales peuvent changer. La capitalisation profite surtout à ceux qui peuvent épargner régulièrement. Une rente viagère vous couvre si vous vivez longtemps, mais elle est rarement revalorisée au rythme de l'inflation.`,
  },
  {
    q: `Quel capital faut-il pour une rente de ${euros(renteCible)} par mois ?`,
    a: `Pour ${euros(renteCible)} par mois pendant ${S.dureeRetraiteAnnees} ans en euros constants, il faut, par hypothèse, environ ${env(capDefavorable)} à ${pct(S.defavorable.rendementReelPct)} de rendement réel, ${env(capMedian)} à ${pct(S.median.rendementReelPct)} et ${env(capFavorable)} à ${pct(S.favorable.rendementReelPct)}. Avec une rente viagère convertie à ${pct(tauxConv)}, il faudrait environ ${env(capViager)}, sans indexation en général.`,
  },
  {
    q: "La retraite par répartition va-t-elle disparaître ?",
    a: `Aucune projection officielle ne l'annonce. Le COR (rapport de juin ${V5_COR.millesime.split(" ")[1]}) projette, à législation constante, un besoin de financement de ${nb(Math.abs(V5_COR.soldeProjetePtPib[2070]))} points de PIB en 2070 dans son scénario de référence, avec une pension moyenne qui baisserait par rapport aux revenus d'activité. Le système peut s'ajuster par les cotisations, l'âge de départ, l'indexation ou les ressources.`,
  },
  {
    q: "Comment simuler sa retraite par capitalisation ?",
    a: `Fixez le complément mensuel visé, la durée d'épargne et un rendement réel net de frais, à tester en plusieurs scénarios (par exemple ${pct(S.defavorable.rendementReelPct)}, ${pct(S.median.rendementReelPct)} et ${pct(S.favorable.rendementReelPct)} par an en euros constants, sans garantie). Vous en déduisez le capital nécessaire, puis le versement mensuel. Le simulateur de retraite du site fait le calcul avec vos propres paramètres.`,
  },
  {
    q: "Quel rendement réel retenir pour simuler une retraite par capitalisation ?",
    a: `Prenez une fourchette, car aucun rendement n'est garanti. Ce guide retient ${pct(S.defavorable.rendementReelPct)}, ${pct(S.median.rendementReelPct)} et ${pct(S.favorable.rendementReelPct)} par an, nets de frais et d'inflation. Même un scénario à 0 % réel n'est pas un plancher : un rendement réel négatif reste possible, surtout à horizon court ou avec des frais élevés.`,
  },
];
