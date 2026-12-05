// FAQ de la page « Sécuriser son capital avant la retraite : le glissement progressif ».
// Calculs partagés avec la page (export CALC) : tout vient de hypotheses.js, aucun montant en dur.
import { RETRAIT_CAPITAL, V6_KRACH, V7_PROTEGER, euros, pct } from "../../components/hypotheses.js";
import { valeurApresSequence, valeurReelle } from "../big5-calculs.js";

const E = V7_PROTEGER.exempleSecurisation;
const HORIZON = RETRAIT_CAPITAL.sequenceDefavorable.length; // années de l'exemple de coût d'opportunité
const INFL = V7_PROTEGER.inflation.novembre2026Provisoire;

const lignes = E.partsActionsPct.map((part) => {
  const perte = (part * E.baissePct) / 100; // la poche hors actions est supposée stable
  const apres = valeurApresSequence(E.capital, [-perte]);
  const rendement = (part * E.rendementReelActions + (100 - part) * E.rendementReelEuros) / 100;
  const reel = E.capital * Math.pow(1 + rendement / 100, HORIZON);
  return { part, perte, apres, perteEuros: E.capital - apres, rendement, reel, rebond: (1 / (1 - perte / 100) - 1) * 100 };
});
const prudent = lignes[lignes.length - 1];
const offensif = lignes[0];

export const CALC = {
  E,
  HORIZON,
  INFL,
  lignes,
  prudent,
  offensif,
  ecartOpportunite: offensif.reel - prudent.reel,
  valeurInflation: valeurReelle(E.capital, INFL, HORIZON),
};

export const FAQ = [
  {
    q: "À partir de quel âge faut-il sécuriser son capital retraite ?",
    a: "Il n'existe pas d'âge réglementaire : tout dépend de l'horizon et de l'importance du capital dans votre revenu futur. Les méthodes de glissement progressif commencent souvent plusieurs années avant le départ et réduisent la part en actions par étapes. Commencer trop tôt coûte du rendement, trop tard laisse exposé au risque de séquence.",
  },
  {
    q: "Qu'est-ce que le glissement progressif de l'épargne retraite ?",
    a: "C'est une réduction graduelle de la part investie en actions à mesure que la date de départ approche, au profit de supports plus stables comme les fonds en euros. Certains contrats ou plans le proposent sous le nom de gestion à horizon. Il limite l'effet d'une baisse tardive, mais abaisse aussi le rendement attendu et laisse l'inflation jouer.",
  },
  {
    q: "Quelle part en actions garder à l'approche de la retraite ?",
    a: `Aucune part n'est valable pour tous. Dans notre exemple, une baisse de ${pct(E.baissePct)} des actions coûte ${pct(offensif.perte)} au capital avec ${pct(offensif.part)} en actions, ${pct(lignes[1].perte)} avec ${pct(lignes[1].part)} et ${pct(prudent.perte)} avec ${pct(prudent.part)}. Le bon niveau dépend de vos autres revenus, de vos besoins et de votre tolérance à la baisse.`,
  },
  {
    q: "Tout mettre en fonds en euros juste avant le départ est-il une bonne idée ?",
    a: `Cela supprime le risque de marché sur cette poche, mais pas les autres risques : l'inflation grignote le pouvoir d'achat (${pct(INFL)} sur un an en novembre 2026, résultat provisoire de l'INSEE), le rendement futur n'est pas connu (${pct(V7_PROTEGER.fondsEurosRendement2025)} en 2025, jamais un taux futur) et la garantie du capital dépend de l'assureur et de ses limites.`,
  },
  {
    q: "Que faire si les marchés baissent juste avant la retraite ?",
    a: `Il n'existe pas de réponse unique. Les approches couramment décrites consistent à relire le plan prévu à l'avance, à puiser dans une réserve plutôt qu'à vendre à bas prix, ou à réduire temporairement les retraits si le budget le permet. Reporter le départ ou recourir au cumul emploi-retraite sont d'autres options, sous conditions. Le détail chiffré est dans notre guide sur le krach juste avant la retraite.`,
  },
  {
    q: "Combien d'années de retraits faut-il mettre de côté ?",
    a: `Il n'y a pas de règle officielle. Les approches de réserve couvrent souvent de ${V6_KRACH.anneesReserveGrille[0]} à ${V6_KRACH.anneesReserveGrille[V6_KRACH.anneesReserveGrille.length - 1]} années de retraits sur un support stable. Pour ${euros(RETRAIT_CAPITAL.retraitAnnuelSequence)} par an, cela représente de ${euros(RETRAIT_CAPITAL.retraitAnnuelSequence * V6_KRACH.anneesReserveGrille[0])} à ${euros(RETRAIT_CAPITAL.retraitAnnuelSequence * V6_KRACH.anneesReserveGrille[V6_KRACH.anneesReserveGrille.length - 1])}, au prix d'un capital moins exposé.`,
  },
  {
    q: "Sécuriser son capital protège-t-il de l'inflation ?",
    a: `Non, pas automatiquement. Un capital placé sur des supports très prudents peut perdre du pouvoir d'achat si leur rendement reste inférieur à l'inflation. À titre d'illustration, ${euros(E.capital)} gardés ${CALC.HORIZON} ans avec ${pct(INFL)} d'inflation annuelle constante ne pèsent plus que ${euros(CALC.valeurInflation)} d'aujourd'hui. Sécuriser réduit un risque et en laisse un autre.`,
  },
];
