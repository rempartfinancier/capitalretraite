// FAQ de la page « Réformes des retraites depuis 1993 : ce qui a changé ».
// Chiffres lus dans hypotheses.js ; réponses de 35 à 55 mots, texte brut.
import { V5_COR, V5_LOI, V8_REFORMES, V8_REFORMES_REPERES } from "../../components/hypotheses.js";

const dec = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
const rep = V8_REFORMES_REPERES;
const annees = V8_REFORMES.jalons.map((j) => j.annee);

export const FAQ = [
  {
    q: "Quelles sont les grandes réformes des retraites depuis 1993 ?",
    a: `Les grandes dates sont ${annees.slice(0, -1).join(", ")}, puis la suspension de ${annees.at(-1)}. Ces textes ont modifié la durée d'assurance, le mode de calcul du salaire de référence, l'âge légal (de ${rep.ageLegal.avant2010} à ${rep.ageLegal.apres2010} ans en 2010) et, en 2023, son relèvement progressif vers ${rep.ageLegal.cibleLoi2023} ans.`,
  },
  {
    q: "La réforme des retraites de 2023 est-elle abrogée ?",
    a: `Non. La loi de financement de la sécurité sociale pour 2026 (article ${V5_LOI.lfss2026Article}) suspend temporairement la montée en charge du relèvement de l'âge légal et de la durée d'assurance. La loi du 14 avril 2023 reste le texte de référence.`,
  },
  {
    q: "Quel est l'âge légal de départ à la retraite aujourd'hui ?",
    a: `Il dépend de l'année de naissance. La loi de 2023 vise ${rep.ageLegal.cibleLoi2023} ans, mais la suspension le gèle à ${V5_LOI.agelegalGele.split(" du ")[0]} pour les assurés qui atteignent l'âge d'ouverture des droits entre le 1er septembre 2026 et le 1er janvier 2028. Vérifiez votre cas sur info-retraite.fr.`,
  },
  {
    q: "Les règles de ma future pension peuvent-elles encore changer ?",
    a: `Oui. Âge, durée d'assurance, indexation et cotisations relèvent pour l'essentiel de la loi, et chaque loi de financement de la sécurité sociale peut les modifier. Les règles qui s'appliqueront à votre départ, dans dix ou vingt ans, ne sont donc pas connues avec certitude aujourd'hui.`,
  },
  {
    q: "Que dit le COR de l'effet des réformes sur l'équilibre du système ?",
    a: `Dans son rapport de ${V5_COR.millesime}, qui intègre la loi de 2023 et la suspension, le COR projette un déficit de ${dec(Math.abs(V5_COR.soldeProjetePtPib[2030]))} point de PIB en 2030 et de ${dec(Math.abs(V5_COR.soldeProjetePtPib[2070]))} points en 2070 (scénario de référence). Ces chiffres reposent sur des hypothèses et sont révisés chaque année.`,
  },
  {
    q: "Combien coûte la suspension de la réforme décidée pour 2026 ?",
    a: `Selon la Direction de la sécurité sociale, la suspension coûte ${dec(rep.coutSuspensionMdEur[2026])} milliard d'euros en 2026 et ${dec(rep.coutSuspensionMdEur[2027])} milliard d'euros en 2027. Elle décale temporairement le calendrier de relèvement de l'âge légal et de la durée d'assurance.`,
  },
  {
    q: "Comment connaître mon âge de départ et mes droits actuels ?",
    a: `Consultez votre relevé de carrière et l'estimation indicative de pension sur info-retraite.fr, le portail officiel des régimes de retraite. Votre âge d'ouverture des droits et votre durée d'assurance requise dépendent de votre génération : le simulateur officiel applique les règles en vigueur à la date de la simulation.`,
  },
  {
    q: "Faut-il épargner pour la retraite si les règles changent souvent ?",
    a: `Si votre budget le permet, une épargne personnelle évite de dépendre d'une seule source de revenus. Testez plusieurs hypothèses dans un simulateur, dont un départ plus tardif. L'épargne ne supprime pas l'incertitude : elle peut perdre de la valeur, et sa fiscalité peut changer aussi.`,
  },
];
