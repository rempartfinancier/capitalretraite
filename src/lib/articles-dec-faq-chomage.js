import { CHOMAGE as C, eurosCts } from "../components/hypotheses-articles.js";

export const FAQ = [
  { q: "Les allocations chômage comptent-elles dans le salaire annuel moyen ?", a: "Non. Elles valident des trimestres mais n'apparaissent pas comme des salaires sur votre relevé de carrière. La retraite de base est calculée sur vos 25 meilleures années en règle générale : si les dernières devaient en faire partie, la perte d'emploi peut donc réduire un peu la pension." },
  { q: "France Travail peut-il m'arrêter l'allocation parce que j'ai droit à la retraite ?", a: "Oui. Le versement cesse dès que vous remplissez les conditions d'une retraite à taux plein. Avoir atteint l'âge légal sans avoir tous ses trimestres n'est pas la même situation." },
  { q: "Que reste-t-il quand les allocations sont épuisées ?", a: `L'allocation de solidarité spécifique, sous conditions de ressources et d'activité passée : ${eurosCts(C.assMensuel)} pour un mois de 30 jours en 2026. Les ressources du foyer ne doivent pas dépasser ${eurosCts(C.assPlafondSeul)} par mois pour une personne seule et ${eurosCts(C.assPlafondCouple)} pour un couple.` },
  { q: "Une démission ouvre-t-elle les mêmes droits ?", a: "En principe non : il faut être involontairement privé d'emploi. Certaines démissions sont considérées comme légitimes, par exemple pour suivre son conjoint. Vérifiez votre cas auprès de France Travail avant d'envoyer la lettre." },
];
