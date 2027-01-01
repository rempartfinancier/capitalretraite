// FAQ des articles de janvier 2027 : alimentent la page et le JSON-LD (routes.jsx).
import { euros, pct } from "../components/hypotheses.js";
import { AN_2027 as N, HERITAGE as H, VEUVAGE as V, eurosCts } from "../components/hypotheses-articles.js";

export const FAQ_2027 = [
  { q: "Je suis retraité depuis 2024 : le nouveau cumul emploi-retraite me concerne-t-il ?", a: "Non. Les règles de 2027 visent les personnes qui obtiennent leur première pension à partir du 1er janvier 2027. Vous gardez les anciennes, même si vous reprenez un travail cette année." },
  { q: "L'âge de départ change-t-il en 2027 ?", a: "Non. Le calendrier en vigueur depuis le 1er septembre 2026 continue de s'appliquer : 63 ans et 3 mois pour une personne née en 1966, 63 ans et 6 mois pour 1967, 63 ans et 9 mois pour 1968, 64 ans à partir de 1969." },
  { q: "Quand verrai-je la hausse de ma retraite de base ?", a: "Sur la pension de janvier, que l'Assurance retraite verse le 9 février 2027." },
  { q: "L'abattement de 10 % baisse-t-il ma pension versée ?", a: `Non, votre caisse verse le même montant. C'est le revenu imposable qui augmente, car la déduction est désormais limitée à ${euros(N.abattementPensionsMax)} par foyer pour les pensions de retraite.` },
];

export const FAQ_HERITAGE = [
  { q: "Un héritage entre-t-il dans ma déclaration de revenus ?", a: "La somme reçue relève des droits de succession, pas de l'impôt sur le revenu. Ce que cet argent rapporte ensuite, intérêts, loyers ou gains, suit les règles habituelles de chaque placement." },
  { q: "Puis-je verser tout mon héritage sur un PER ?", a: "Rien n'interdit un gros versement, mais seule la part qui entre dans votre plafond de déduction réduit l'impôt. Le reste serait bloqué jusqu'à la retraite sans cet avantage." },
  { q: "Combien de temps pour payer les droits ?", a: `Ils se paient avec la déclaration de succession, à déposer dans les ${H.delaiDeclarationMois} mois pour un décès en France. Un paiement en plusieurs fois peut être demandé, contre des intérêts et une garantie.` },
  { q: "Cet argent appartient-il aussi à mon époux ?", a: "Sans contrat de mariage, ce que l'un reçoit par succession lui reste propre, à condition de pouvoir prouver l'origine des fonds. Gardez l'acte du notaire et évitez de tout mélanger sur un compte commun." },
];

export const FAQ_VEUVAGE = [
  { q: "La réversion est-elle versée automatiquement ?", a: `Non, il faut la demander. Si vous le faites dans les ${V.delaiRetroactiviteMois} mois qui suivent le décès, elle peut démarrer au premier jour du mois suivant le décès. Au-delà, elle ne remonte pas avant la demande.` },
  { q: "J'ai moins de 55 ans, à quoi ai-je droit ?", a: `L'allocation veuvage peut prendre le relais pendant deux ans au plus : ${eurosCts(V.allocationVeuvage)} nets par mois en 2026, sous condition de ressources. Il ne faut pas vivre de nouveau en couple.` },
  { q: "Le compte joint est-il bloqué ?", a: "Non, le titulaire survivant peut continuer à s'en servir. Les comptes ouverts au seul nom du défunt sont bloqués. Attention, la moitié du compte joint revient en principe à la succession." },
  { q: "Nous étions pacsés, ai-je droit à la réversion ?", a: "Non. Il faut avoir été marié, quel que soit le régime de retraite du défunt. Le partenaire de Pacs peut en revanche demander le capital décès de la Sécurité sociale et il est exonéré de droits de succession." },
  { q: "Dois-je payer des droits de succession ?", a: `L'époux survivant en est exonéré. Une déclaration de succession reste obligatoire dans la plupart des cas, avec une dispense sous conditions quand l'actif est inférieur à ${euros(50000)}.` },
];
