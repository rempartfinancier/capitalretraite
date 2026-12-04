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
    a: `En six étapes : chiffrer l'écart à combler (pension estimée, complément visé, horizon), constituer une épargne de précaution, choisir et combiner les enveloppes, choisir les supports, automatiser et réviser chaque année, puis préparer la sortie. Chaque étape a un coût et une limite, détaillés dans ce guide. Il s'agit d'une démarche générale, à adapter à votre situation.`,
  },
  {
    q: "Faut-il un conseiller pour se constituer une retraite par capitalisation ?",
    a: `Non, ce n'est pas obligatoire. Un conseiller facture des honoraires ou perçoit des rétrocessions, en échange d'une analyse de votre situation globale ; gérer seul coûte moins cher mais demande du temps, de la méthode et de la discipline. Dans les deux cas, comparez les frais totaux avant de vous engager et vérifiez l'agrément de l'intermédiaire.`,
  },
  {
    q: "Faut-il d'abord un PER, une assurance-vie ou un PEA ?",
    a: `Il n'y a pas d'ordre universel : chaque enveloppe a un rôle. Le PER offre une déduction fiscale à l'entrée mais bloque l'argent, l'assurance-vie est souple et sert à transmettre, le PEA est limité aux actions européennes. L'ordre dépend de votre tranche d'imposition, de vos besoins de liquidité et de votre horizon.`,
  },
  {
    q: "Combien de mois d'épargne de précaution avant de capitaliser ?",
    a: `Le repère usuel est de ${P.precautionMois.min} à ${P.precautionMois.max} mois de dépenses courantes, placés sur des supports disponibles et sans risque de perte en capital. Ce n'est pas une règle légale : il se module selon la stabilité de vos revenus et vos charges. Un PER bloqué ou des actions ne remplacent pas cette réserve.`,
  },
  {
    q: "ETF ou fonds actifs : lequel choisir pour sa retraite ?",
    a: `Les frais courants des ETF actions usuels se situent autour de ${pct(etf.min)} à ${pct(etf.max)} par an, contre ${pct(actifs.min)} à ${pct(actifs.max)} pour des fonds actions de gestion active (ordres de grandeur, à vérifier fonds par fonds). Les frais pèsent sur le résultat sur vingt ans ; la gestion active peut se justifier mais ne garantit pas de surperformance.`,
  },
  {
    q: "Peut-on se constituer une retraite par capitalisation en couple ?",
    a: `Oui. Pour un couple marié ou pacsé, imposé ensemble, l'économie d'impôt d'un versement sur un PER dépend de la tranche d'imposition du foyer, quel que soit le conjoint qui verse : ${euros(COUPLE_TRANSMISSION.versementPerExemple)} versés à ${pct(SIMU_DEFAUTS.tmiActuelle)} font économiser ${euros((COUPLE_TRANSMISSION.versementPerExemple * SIMU_DEFAUTS.tmiActuelle) / 100)}. Chaque conjoint a son plafond, mutualisable. Seuls des concubins, imposés séparément, ont des tranches différentes (par exemple ${pct(COUPLE_TRANSMISSION.tmiConjointHaut)} contre ${pct(COUPLE_TRANSMISSION.tmiConjointBas)}). Les clauses bénéficiaires et la réversion se prévoient aussi.`,
  },
  {
    q: "Est-il trop tard pour capitaliser à 55 ans ?",
    a: `Non, mais l'effet du temps joue moins. Pour ${euros(REF)} par mois, les versements représentent ${pct(part(P.decouvertTardAnnees, M.rendementReelPct))} du capital après ${P.decouvertTardAnnees} ans dans le scénario médian, contre ${pct(part(P.departTotAnnees, M.rendementReelPct))} après ${P.departTotAnnees} ans : il faut verser davantage, partir plus tard ou viser un complément plus modeste.`,
  },
  {
    q: "Comment capitaliser pour sa retraite quand on est jeune ?",
    a: `Le temps est le principal atout : après ${P.departTotAnnees} ans, les versements ne représentent que ${pct(part(P.departTotAnnees, F.rendementReelPct))} du capital dans le scénario favorable. Un jeune actif peut commencer par de petits montants automatiques, après une épargne de précaution, en privilégiant des enveloppes souples. Le rendement n'est jamais garanti et le scénario défavorable existe (${pct(part(P.departTotAnnees, D.rendementReelPct))} de versements, sans gain ; un rendement réel négatif reste possible).`,
  },
];
