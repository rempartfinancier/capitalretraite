import { AV_RACHAT, FISCALITE, euros } from "../../components/hypotheses.js";

const ps = FISCALITE.prelevementsSociaux;

export const FAQ = [
  {
    q: "Quelle est la fiscalité de la retraite par capitalisation en France ?",
    a: `Elle dépend de l'enveloppe et se lit en trois temps : l'entrée (le PER ouvre une déduction, pas l'assurance-vie ni le PEA), la détention (les gains ne sont en général pas imposés tant que rien n'est retiré) et la sortie (barème, taux forfaitaire et prélèvements sociaux de ${ps.per} % ou ${ps.assuranceVie} % selon l'enveloppe).`,
  },
  {
    q: "Pourquoi 18,6 % de prélèvements sociaux sur le PER et le PEA, mais 17,2 % sur l'assurance-vie ?",
    a: `Selon les barèmes en vigueur en décembre 2026, la loi de financement de la sécurité sociale pour 2026 a porté le taux à ${ps.per} % pour les revenus du capital en général (PER, PEA, compte-titres), mais l'a maintenu à ${ps.assuranceVie} % pour les rachats d'assurance-vie et les revenus fonciers. Le taux applicable se vérifie sur service-public.gouv.fr (fiche F2329).`,
  },
  {
    q: "Le PER est-il vraiment défiscalisant ?",
    a: "Il reporte l'impôt plus qu'il ne l'efface : vous déduisez le versement de votre revenu imposable aujourd'hui, mais le capital déduit sera imposé à la sortie. L'avantage dépend donc de l'écart entre votre tranche marginale d'imposition à l'entrée et celle de la retraite. Si l'écart est faible ou nul, le gain se réduit au différé et au traitement des gains.",
  },
  {
    q: "Quel impôt sur les gains d'une assurance-vie de plus de 8 ans ?",
    a: `Après ${AV_RACHAT.dureeTauxReduitAnnees} ans, les gains retirés bénéficient d'un abattement annuel de ${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule) ou ${euros(FISCALITE.avAbattementAnnuelCouple)} (couple). Au-delà, le taux d'impôt est de ${FISCALITE.avTauxReduitApres8Ans} % pour des primes versées inférieures à ${euros(AV_RACHAT.seuilPrimesTauxReduit)}. S'ajoutent ${ps.assuranceVie} % de prélèvements sociaux sur les gains.`,
  },
  {
    q: "Le PEA est-il exonéré d'impôt après 5 ans ?",
    a: `Après ${FISCALITE.peaExonerationIRApres} ans, les gains retirés du PEA sont exonérés d'impôt sur le revenu, mais pas de prélèvements sociaux, soit ${ps.pea} % selon les barèmes de décembre 2026. Un retrait avant cinq ans entraîne en principe la clôture du plan et une imposition des gains. Les règles de retrait et de rente sont détaillées dans notre guide dédié.`,
  },
  {
    q: "Vaut-il mieux sortir d'un PER en rente ou en capital sur le plan fiscal ?",
    a: "Les deux sont imposés différemment : un capital déduit à l'entrée voit sa part « versements » ajoutée au revenu de l'année de sortie (avec un risque de montée de tranche si le retrait est unique), tandis qu'une rente viagère s'étale sur des années, comme une pension. Le choix dépend aussi de la longévité, du besoin de transmettre et de la situation du foyer.",
  },
  {
    q: "La fiscalité peut-elle changer d'ici ma retraite ?",
    a: `Oui, c'est un risque réel : le passage de 17,2 % à ${ps.per} % sur plusieurs revenus du capital en est un exemple récent. Les barèmes, plafonds et taux présentés ici sont ceux de décembre 2026 ; ils peuvent évoluer d'ici votre départ. C'est une raison de ne pas fonder une stratégie sur un seul avantage fiscal.`,
  },
];
