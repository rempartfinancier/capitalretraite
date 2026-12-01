// FAQ du pilier « Retraite par capitalisation : le guide complet ».
// Même tableau pour la FAQ visible et le JSON-LD FAQPage. Chiffres lus dans hypotheses.js
// ou recalculés par capitalisation-calculs.js : aucun montant en dur.
import {
  V5_FRANCE,
  V5_COR,
  V5_PAYS,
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
    a: `C'est un système où chacun épargne pour sa propre retraite : les sommes versées pendant la vie active sont placées (actions, obligations, immobilier, fonds en euros), produisent des revenus, et le capital accumulé est reversé à la retraite sous forme de rente ou de capital. Le montant final n'est pas garanti : il dépend des versements, de la durée, des rendements, des frais et de la fiscalité.`,
  },
  {
    q: "La retraite par capitalisation existe-t-elle en France ?",
    a: `Oui, mais comme complément. Selon la DREES (édition 2026, données 2024), la retraite supplémentaire, financée par capitalisation, représente environ ${pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations retraite et ${pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations. Le PER totalise ${nb(V5_FRANCE.perEncoursMdEur)} Md€ d'encours fin 2025 (DG Trésor). Le RAFP des fonctionnaires est le seul régime obligatoire fonctionnant par capitalisation.`,
  },
  {
    q: "La retraite par capitalisation est-elle obligatoire en France ?",
    a: `Pour la plupart des actifs, non : ouvrir un PER ou épargner sur une assurance-vie reste un choix individuel. Il existe deux exceptions partielles : le RAFP, régime additionnel obligatoire par capitalisation des fonctionnaires créé en ${V5_FRANCE.rafpCreation}, et les PER obligatoires mis en place par certaines entreprises pour une catégorie de salariés. Le régime de base et l'Agirc-Arrco fonctionnent par répartition.`,
  },
  {
    q: "Quelle différence entre retraite par répartition et retraite par capitalisation ?",
    a: `En répartition, les cotisations des actifs d'une année paient les pensions des retraités de la même année : le système repose sur l'emploi, les salaires et la démographie. En capitalisation, chacun accumule un capital placé qui lui reviendra : le résultat dépend des marchés, des frais et de la durée. Les deux sont exposés à l'économie, mais par des canaux différents.`,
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
    q: "Quels pays ont une retraite par capitalisation ?",
    a: `Presque tous les pays combinent répartition et capitalisation, dans des proportions très différentes. Selon l'OCDE (Pensions at a Glance 2025), les actifs de retraite les plus élevés rapportés au PIB se trouvent notamment au Danemark, aux Pays-Bas, en Australie et en Suède, contre ${pct(V5_PAYS.lignes.find((l) => l.pays === "France").actifsPibPct)} du PIB en France. Ces pays gardent tous une pension publique de base, et leurs dispositifs sont souvent collectifs ou obligatoires.`,
  },
  {
    q: "L'Agirc-Arrco est-elle une retraite par capitalisation ?",
    a: `Non. L'Agirc-Arrco, retraite complémentaire obligatoire des salariés du privé, fonctionne par répartition, avec un système de points : les cotisations de l'année financent les pensions de l'année. Le régime détient des réserves de précaution placées sur les marchés, mais elles servent à amortir les déséquilibres, pas à constituer un compte individuel pour chaque salarié comme dans la capitalisation.`,
  },
  {
    q: "La retraite par répartition va-t-elle disparaître ?",
    a: `Rien dans les projections officielles ne l'indique. Le COR (rapport de juin ${V5_COR.millesime.split(" ")[1]}) projette un besoin de financement de ${nb(Math.abs(V5_COR.soldeProjetePtPib[2070]))} points de PIB en 2070 dans son scénario de référence, avec une pension moyenne qui baisse par rapport aux revenus d'activité. Le système peut s'ajuster par plusieurs leviers : cotisations, âge de départ, indexation des pensions, ressources affectées.`,
  },
];
