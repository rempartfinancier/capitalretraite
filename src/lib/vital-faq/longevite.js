// FAQ de la page « Espérance de vie et retraite longue ».
// Calculs partagés avec la page (export CALCULS_LONGEVITE) : tout vient de hypotheses.js
// et de capitalisation-calculs.js, aucun montant en dur.
import { DECUMULATION, V5_COR, V5_RISQUES, V5_SCENARIOS, V8_LONGEVITE_DUREES, euros, pct } from "../../components/hypotheses.js";
import { capitalPourRente, valeurReelle } from "../capitalisation-calculs.js";

const L = V8_LONGEVITE_DUREES;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const RENTE = L.renteMensuelleCibleEur;
const AGE = V5_SCENARIOS.ageDepart;
const TAUX_CONV = DECUMULATION.tauxConversionRente65.defaut;

const capital = (duree, tauxReel) => capitalPourRente(RENTE, tauxReel, duree);
const capitalRenteViagere = (RENTE * 12 * 100) / TAUX_CONV; // capital converti en rente fixe annuelle = capital × taux / 100
const valeurRenteFixe = (annees) => valeurReelle(RENTE, V5_SCENARIOS.inflationPct, annees);

// Durée de retraite moyenne approchée : espérance de vie à 60 ans, moins l'écart entre 60 ans et l'âge moyen de départ.
// Ordre de grandeur : l'espérance de vie à 60 ans est une moyenne du moment, non une projection.
const ageDepartMoyen = V5_COR.ageDepartMoyen[2025];
const dureeApprocheeHommes = V5_RISQUES.esperanceVie60Hommes2025 - (ageDepartMoyen - 60);
const dureeApprocheeFemmes = V5_RISQUES.esperanceVie60Femmes2025 - (ageDepartMoyen - 60);

export const CALCULS_LONGEVITE = {
  RENTE,
  AGE,
  TAUX_CONV,
  capital,
  capitalRenteViagere,
  valeurRenteFixe,
  ageDepartMoyen,
  dureeApprocheeHommes,
  dureeApprocheeFemmes,
};

const [r0, r2, r4] = L.rendementsReelsPct;
const [, d25, d30] = L.dureesAnnees;

export const FAQ = [
  {
    q: "Combien de temps dure une retraite en moyenne ?",
    a: `Selon l'INSEE (bilan démographique 2025, données provisoires), un homme de 60 ans a ${dec(V5_RISQUES.esperanceVie60Hommes2025)} ans à vivre en moyenne, une femme ${dec(V5_RISQUES.esperanceVie60Femmes2025)} ans. Avec un départ vers ${dec(ageDepartMoyen)} ans (COR, juin 2026), cela fait environ ${Math.round(dureeApprocheeHommes)} à ${Math.round(dureeApprocheeFemmes)} ans de retraite, en moyenne seulement.`,
  },
  {
    q: "Qu'est-ce que le risque de longévité ?",
    a: `C'est le risque de vivre plus longtemps que la durée que l'on a financée, et donc de manquer de ressources en fin de vie. L'espérance de vie est une moyenne : une partie des retraités la dépasse. Prévoir ${d25} à ${d30} ans de retraite est un choix de prudence, pas une limite de vie.`,
  },
  {
    q: `Quel capital faut-il pour ${euros(RENTE)} par mois pendant ${d25} ans ?`,
    a: `En euros constants, et sans impôt, il faut environ ${euros(capital(d25, r0))} avec un rendement réel nul, ${euros(capital(d25, r2))} à ${pct(r2)} par an et ${euros(capital(d25, r4))} à ${pct(r4)} par an. Ces rendements sont des hypothèses d'illustration, pas des promesses, et le capital épargné peut perdre de la valeur.`,
  },
  {
    q: "Que coûtent cinq années de retraite supplémentaires ?",
    a: `Dans notre illustration à ${pct(r2)} de rendement réel, passer de ${d25} à ${d30} ans de retraite fait passer le capital nécessaire pour ${euros(RENTE)} par mois de ${euros(capital(d25, r2))} à ${euros(capital(d30, r2))}, soit ${euros(capital(d30, r2) - capital(d25, r2))} de plus. Le surcoût est plus élevé quand le rendement réel est faible.`,
  },
  {
    q: "Une rente viagère protège-t-elle contre le risque de longévité ?",
    a: `Oui sur la durée : elle est versée tant que l'on vit, le risque étant mutualisé par l'assureur. Mais elle est en général fixe, donc érodée par l'inflation, et le capital converti n'est plus disponible. Le montant dépend de l'âge, du contrat et des options choisies, sans garantie de niveau.`,
  },
  {
    q: "Combien rapporte une rente viagère à 65 ans ?",
    a: `À titre d'ordre de grandeur, un taux de conversion de ${pct(TAUX_CONV)} par an à ${AGE} ans, sans réversion, donne ${euros(RENTE)} par mois pour un capital d'environ ${euros(capitalRenteViagere)}. Ce taux varie selon l'assureur, l'âge et les options : il ne se retrouve pas à l'identique dans un contrat réel.`,
  },
  {
    q: "Partir plus tard réduit-il le risque de longévité ?",
    a: `Oui, en partie : travailler plus longtemps raccourcit la durée à financer, laisse plus de temps pour épargner et augmente en général la pension. Selon le COR (juin 2026), l'âge moyen de départ passerait de ${dec(V5_COR.ageDepartMoyen[2025])} ans en 2025 à ${dec(V5_COR.ageDepartMoyen.apres2040)} ans après 2040.`,
  },
  {
    q: "Vaut-il mieux une rente viagère ou des retraits programmés ?",
    a: `Ni l'un ni l'autre n'est meilleur dans l'absolu. La rente couvre la durée de vie mais fige le capital ; les retraits gardent la liberté et la transmission mais exposent à un capital épuisé et aux marchés. Une combinaison partielle est une piste de réflexion, selon votre situation.`,
  },
];
