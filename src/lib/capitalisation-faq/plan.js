// FAQ de la page « Construire sa retraite par capitalisation : plan pas à pas ».
// Chiffres calculés depuis hypotheses.js et capitalisation-calculs.js (aucun montant en dur).
import {
  FRAIS_TYPES,
  V5_PLAN_EXEMPLE,
  V5_SCENARIOS,
  COUPLE_TRANSMISSION,
  SIMU_DEFAUTS,
  euros,
  pct,
} from "../../components/hypotheses.js";
import { capitalConstitue } from "../capitalisation-calculs.js";

const { defavorable: D, median: M, favorable: F, versementMensuelRef: REF } = V5_SCENARIOS;
const P = V5_PLAN_EXEMPLE;
const part = (n, t) => Math.round(((REF * 12 * n) / capitalConstitue(REF, t, n)) * 100);
const etf = FRAIS_TYPES.etf.fraisCourants;
const actifs = FRAIS_TYPES.fondsActionsClassiques.fraisCourants;

export const FAQ = [
  {
    q: "Comment se constituer une retraite par capitalisation, concrètement ?",
    a: `En six étapes : chiffrer l'écart à combler (pension estimée, complément visé, horizon), constituer une épargne de précaution, répartir ses versements entre PER, assurance-vie, PEA ou épargne salariale, choisir les supports, automatiser et réviser chaque année, puis préparer la sortie. Commencez par l'écart à combler : sans lui, vous ne saurez pas combien verser.`,
  },
  {
    q: "Faut-il un conseiller pour se constituer une retraite par capitalisation ?",
    a: `Non, ce n'est pas obligatoire. Un conseiller facture des honoraires ou perçoit des rétrocessions, en échange d'une analyse de votre situation globale. Gérer seul coûte moins cher mais demande du temps et de la discipline. Dans les deux cas, comparez les frais totaux avant de vous engager et vérifiez l'agrément de l'intermédiaire.`,
  },
  {
    q: "Faut-il d'abord un PER, une assurance-vie ou un PEA ?",
    a: `Tout dépend de votre tranche d'imposition et de la date à laquelle vous aurez besoin de l'argent. Le PER offre une déduction fiscale à l'entrée mais bloque l'épargne. L'assurance-vie est souple et sert à transmettre. Le PEA est limité aux actions européennes. Si vous pouvez avoir besoin de la somme avant la retraite, évitez de commencer par le PER.`,
  },
  {
    q: "Combien de mois d'épargne de précaution avant de capitaliser ?",
    a: `Le repère usuel est de ${P.precautionMois.min} à ${P.precautionMois.max} mois de dépenses courantes, placés sur des supports disponibles et sans risque de perte en capital. Aucune loi ne le fixe : adaptez-le à la stabilité de vos revenus et à vos charges. Un PER bloqué ou des actions ne remplacent pas cette réserve.`,
  },
  {
    q: "ETF ou fonds actifs : lequel choisir pour sa retraite ?",
    a: `Les frais courants des ETF actions usuels se situent autour de ${pct(etf.min)} à ${pct(etf.max)} par an, contre ${pct(actifs.min)} à ${pct(actifs.max)} pour des fonds actions de gestion active (ordres de grandeur, à vérifier fonds par fonds). Sur vingt ans, cet écart pèse sur le résultat. La gestion active ne garantit pas de faire mieux.`,
  },
  {
    q: "Peut-on se constituer une retraite par capitalisation en couple ?",
    a: `Oui. Pour un couple marié ou pacsé, l'économie d'impôt d'un versement sur un PER dépend de la tranche du foyer : ${euros(COUPLE_TRANSMISSION.versementPerExemple)} versés à ${pct(SIMU_DEFAUTS.tmiActuelle)} font économiser ${euros((COUPLE_TRANSMISSION.versementPerExemple * SIMU_DEFAUTS.tmiActuelle) / 100)}. Chaque conjoint a son plafond, mutualisable. Des concubins, imposés séparément, peuvent avoir des tranches différentes (${pct(COUPLE_TRANSMISSION.tmiConjointHaut)} contre ${pct(COUPLE_TRANSMISSION.tmiConjointBas)}). Pensez aussi aux clauses bénéficiaires.`,
  },
  {
    q: "Est-il trop tard pour capitaliser à 55 ans ?",
    a: `Non, mais l'effet du temps joue moins. Pour ${euros(REF)} par mois, les versements représentent ${pct(part(P.decouvertTardAnnees, M.rendementReelPct))} du capital après ${P.decouvertTardAnnees} ans dans le scénario médian, contre ${pct(part(P.departTotAnnees, M.rendementReelPct))} après ${P.departTotAnnees} ans : il faut verser davantage, partir plus tard ou viser un complément plus modeste.`,
  },
  {
    q: "Comment capitaliser pour sa retraite quand on est jeune ?",
    a: `En commençant tôt, même avec peu. Après ${P.departTotAnnees} ans, les versements ne représentent que ${pct(part(P.departTotAnnees, F.rendementReelPct))} du capital dans le scénario favorable. Constituez d'abord une épargne de précaution, puis programmez de petits versements sur des placements disponibles. Le rendement n'est jamais garanti (${pct(part(P.departTotAnnees, D.rendementReelPct))} de versements, donc aucun gain, dans le scénario défavorable ; une perte reste possible).`,
  },
];
