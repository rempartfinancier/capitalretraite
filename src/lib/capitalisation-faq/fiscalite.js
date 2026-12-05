import { AV_RACHAT, FISCALITE, RENTE_VIAGERE, euros, pct } from "../../components/hypotheses.js";

const ps = FISCALITE.prelevementsSociaux;

export const FAQ = [
  {
    q: "Quelle est la fiscalité de la retraite par capitalisation en France ?",
    a: `Elle dépend de l'enveloppe et se lit en trois temps : l'entrée (le PER ouvre une déduction, pas l'assurance-vie ni le PEA), la détention (les gains ne sont en général pas imposés tant que rien n'est retiré) et la sortie (barème, taux forfaitaire et prélèvements sociaux de ${pct(ps.per)} ou ${pct(ps.assuranceVie)} selon l'enveloppe).`,
  },
  {
    q: "Pourquoi 18,6 % de prélèvements sociaux sur le PER et le PEA, mais 17,2 % sur l'assurance-vie ?",
    a: `Selon les barèmes en vigueur en décembre 2026, la loi de financement de la sécurité sociale pour 2026 a porté le taux à ${pct(ps.per)} pour les revenus du capital en général (PEA, compte-titres, et gains du PER), mais l'a maintenu à ${pct(ps.assuranceVie)} pour les rachats d'assurance-vie, les revenus fonciers et les plus-values immobilières. Le taux applicable se vérifie sur service-public.gouv.fr : fiche F34982 pour le PER, fiche F2329 pour les autres revenus.`,
  },
  {
    q: "Le PER est-il intéressant quand on n'est pas imposable ?",
    a: "Rarement pour la déduction : si vous êtes non imposable ou dans la première tranche, déduire un versement fait économiser peu ou pas d'impôt, alors que la sortie sera imposée selon votre situation de retraite. Dans ce cas, l'intérêt se limite au différé, à la discipline d'épargne et à l'éventuelle option de ne pas déduire les versements, ce qui rend le capital exonéré d'impôt sur le revenu à la sortie (les gains restent imposés).",
  },
  {
    q: "Quel impôt sur les gains d'une assurance-vie de plus de 8 ans ?",
    a: `Après ${AV_RACHAT.dureeTauxReduitAnnees} ans, les gains retirés bénéficient d'un abattement annuel de ${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule) ou ${euros(FISCALITE.avAbattementAnnuelCouple)} (couple). Au-delà, le taux d'impôt est de ${pct(FISCALITE.avTauxReduitApres8Ans)} tant que le total des primes nettes non remboursées, tous contrats confondus et par assuré, ne dépasse pas ${euros(AV_RACHAT.seuilPrimesTauxReduit)} au 31 décembre de l'année précédant le rachat (règle valable pour les primes versées depuis le ${AV_RACHAT.datePivotPrimes}) ; au-delà, ${pct(FISCALITE.pfuIR)} s'applique à la fraction correspondante. S'ajoutent ${pct(ps.assuranceVie)} de prélèvements sociaux sur les gains.`,
  },
  {
    q: "Le PEA est-il exonéré d'impôt après 5 ans ?",
    a: `Après ${FISCALITE.peaExonerationIRApres} ans, les gains retirés du PEA sont exonérés d'impôt sur le revenu, mais pas de prélèvements sociaux, soit ${pct(ps.pea)} selon les barèmes de décembre 2026. Un retrait avant cinq ans entraîne en principe la clôture du plan, sauf cas prévus par la loi (licenciement, invalidité, mise à la retraite anticipée, création ou reprise d'entreprise), et une imposition des gains. Les règles de retrait et de rente sont détaillées dans notre guide dédié.`,
  },
  {
    q: "Vaut-il mieux sortir d'un PER en rente ou en capital sur le plan fiscal ?",
    a: `Les deux sont imposés différemment : un capital déduit à l'entrée voit sa part « versements » ajoutée au revenu de l'année de sortie (avec un risque de montée de tranche si le retrait est unique). Une rente viagère s'étale sur des années : issue de versements déduits, elle suit le régime des pensions ; issue de versements non déduits, elle n'est imposée que sur une fraction fixée selon l'âge, avec ${pct(RENTE_VIAGERE.prelevementsSociauxRvto)} de prélèvements sociaux sur cette fraction. Le choix dépend aussi de la longévité, du besoin de transmettre et de la situation du foyer.`,
  },
  {
    q: "La fiscalité peut-elle changer d'ici ma retraite ?",
    a: `Oui, c'est un risque réel : le passage de ${pct(ps.assuranceVie)} à ${pct(ps.per)} sur plusieurs revenus du capital en est un exemple récent. Les barèmes, plafonds et taux présentés ici sont ceux de décembre 2026 ; ils peuvent évoluer d'ici votre départ. C'est une raison de ne pas fonder une stratégie sur un seul avantage fiscal.`,
  },
  {
    q: "Comment est imposée la rente viagère d'une assurance-vie ?",
    a: `Une rente viagère à titre onéreux n'est imposée à l'impôt sur le revenu que sur une fraction, fixée une fois pour toutes selon l'âge au premier versement : ${RENTE_VIAGERE.fractionImposableRvto.map((f) => `${pct(f.partImposable)} ${f.libelle}`).join(", ")}. Les prélèvements sociaux (${pct(RENTE_VIAGERE.prelevementsSociauxRvto)} selon les barèmes de décembre 2026) s'appliquent à la même fraction. Le détail se vérifie sur service-public.gouv.fr.`,
  },
];
