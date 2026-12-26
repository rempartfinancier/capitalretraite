import { PER_PLAFOND } from "../components/hypotheses.js";

export const FAQ = [
  { q: "Peut-on encore verser sur un PER une fois retraité ?", a: `Oui, si le contrat ne fixe pas de limite d'âge et si le plan n'a pas été entièrement liquidé. Les versements restent déductibles jusqu'à vos ${PER_PLAFOND.ageFinDeduction} ans, dans la limite du plafond, et les sommes versées après le départ sont immédiatement disponibles.` },
  { q: "Puis-je utiliser le plafond de mon conjoint ?", a: "Oui, si vous êtes mariés ou pacsés et imposés ensemble. La mutualisation des plafonds se demande dans la déclaration de revenus." },
  { q: "Faut-il forcément déduire le versement ?", a: "Non. Vous pouvez renoncer à la déduction au moment du versement. À la sortie en capital, la part correspondant à ce versement n'est alors pas imposée, seuls les gains le sont. Cela mérite d'être étudié quand la tranche d'aujourd'hui est basse." },
  { q: "Un versement en décembre compte-t-il pour l'année en cours ?", a: "C'est l'année du versement qui compte. Demandez à votre gestionnaire sa date limite de réception : elle peut tomber bien avant le 31 décembre, surtout pour une ouverture." },
];
