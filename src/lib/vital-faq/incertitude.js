// FAQ de la page « Droits à la retraite futurs : incertitudes et vérifications ».
// Les chiffres viennent de hypotheses.js ; le même tableau alimente la FAQ visible et le JSON-LD.
import { V5_COR, V5_LOI, V8_INCERTITUDE_ILLUSTRATION, euros, pct } from "../../components/hypotheses.js";
import { valeurReelle } from "../capitalisation-calculs.js";

const [PROD_BAS, PROD_REF, PROD_HAUT] = V5_COR.scenariosProductivite;
const { sousIndexationPtParAn: SOUS, anneesSousIndexation: ANNEES } = V8_INCERTITUDE_ILLUSTRATION;

// Pouvoir d'achat relatif de 1 000 € revalorisés chaque année SOUS point sous l'inflation, après ANNEES ans.
export const VALEUR_SOUS_INDEXATION = valeurReelle(1000, SOUS, ANNEES);

export const FAQ = [
  {
    q: "Mes droits à la retraite sont-ils garantis ?",
    a: "Les droits déjà constitués (trimestres, points) sont enregistrés sur votre relevé de carrière. En revanche, le montant de la pension dépend de règles appliquées à votre départ : âge, durée d'assurance, indexation, fiscalité. Ces règles ont déjà évolué plusieurs fois, notamment en 2010, 2014 et 2023.",
  },
  {
    q: "Où vérifier mes droits à la retraite ?",
    a: "Sur info-retraite.fr, le portail officiel des régimes de retraite. Vous y consultez votre relevé de carrière, vos points de retraite complémentaire et une estimation indicative de votre future pension. Vérifiez les années manquantes ou les employeurs oubliés : une correction demande des justificatifs et du temps.",
  },
  {
    q: "L'âge de départ à la retraite peut-il encore changer ?",
    a: `Oui, plusieurs lois l'ont déjà modifié. Selon la loi de financement de la sécurité sociale pour 2026 (article ${V5_LOI.lfss2026Article}), la montée en charge de la réforme de 2023 est suspendue jusqu'au 1er janvier 2028. Le COR retient un âge moyen de départ de ${V5_COR.ageDepartMoyen[2025].toLocaleString("fr-FR")} ans en 2025, puis ${V5_COR.ageDepartMoyen.apres2040.toLocaleString("fr-FR")} ans à partir des années 2040.`,
  },
  {
    q: "Que sont les scénarios du COR ?",
    a: `Le COR (Conseil d'orientation des retraites) projette l'équilibre du système selon des hypothèses de croissance. Dans son rapport de juin 2026, la productivité du travail progresse de ${pct(PROD_BAS)}, ${pct(PROD_REF)} (référence) ou ${pct(PROD_HAUT)} par an. Dans les trois cas, le système reste en besoin de financement en 2070.`,
  },
  {
    q: "Les projections du COR sont-elles fiables ?",
    a: `Elles sont sérieuses, mais elles ne valent que si leurs hypothèses se réalisent. Le déficit projeté pour 2070 est passé de ${V5_COR.coR2025Solde2070PtPib.toLocaleString("fr-FR")} point de PIB (rapport de juin 2025) à ${V5_COR.soldeProjetePtPib[2070].toLocaleString("fr-FR")} points (juin 2026), notamment à cause de nouvelles hypothèses démographiques.`,
  },
  {
    q: "Que se passe-t-il si les pensions sont moins revalorisées que l'inflation ?",
    a: `Vous perdez du pouvoir d'achat, un peu chaque année. Si une pension de ${euros(1000)} est revalorisée chaque année ${SOUS} point sous l'inflation, elle ne vaut plus que ${euros(VALEUR_SOUS_INDEXATION)} d'aujourd'hui après ${ANNEES} ans. C'est une hypothèse de calcul : la règle d'indexation est fixée par la loi et peut changer.`,
  },
  {
    q: "Comment vérifier ma carrière sur info-retraite.fr ?",
    a: "Créez ou connectez votre compte, ouvrez le relevé de carrière et comparez-le à vos bulletins de salaire et contrats : périodes d'emploi, d'indépendance, de chômage, de maladie. En cas d'oubli, contactez la caisse concernée avec les justificatifs. Refaites ce contrôle régulièrement.",
  },
  {
    q: "Faut-il épargner pour compenser l'incertitude sur ses droits ?",
    a: "C'est utile si une pension un peu plus faible que prévu ne couvrait plus vos dépenses. L'épargne ajoute un revenu qui ne dépend pas des règles de retraite, avec d'autres risques : marché, inflation, frais, longévité. Elle ne remplace pas la pension. Commencez par une réserve disponible et par l'estimation de vos droits.",
  },
];
