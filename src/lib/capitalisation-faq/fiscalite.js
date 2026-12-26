import { AV_RACHAT, FISCALITE, RENTE_VIAGERE, euros, pct } from "../../components/hypotheses.js";

const ps = FISCALITE.prelevementsSociaux;

export const FAQ = [
  {
    q: "Quelle est la fiscalité de la retraite par capitalisation en France ?",
    a: `Au versement, seul le PER ouvre une déduction ; l'assurance-vie et le PEA n'en donnent pas. Pendant la détention, les gains ne sont en général pas imposés tant que rien n'est retiré. À la sortie s'appliquent le barème ou un taux forfaitaire, et des prélèvements sociaux de ${pct(ps.per)} ou ${pct(ps.assuranceVie)} selon le placement.`,
  },
  {
    q: "Pourquoi 18,6 % de prélèvements sociaux sur le PER et le PEA, mais 17,2 % sur l'assurance-vie ?",
    a: `La loi de financement de la sécurité sociale pour 2026 a porté le taux à ${pct(ps.per)} pour les revenus du capital en général (PEA, compte-titres, gains du PER). Elle l'a maintenu à ${pct(ps.assuranceVie)} pour les rachats d'assurance-vie, les revenus fonciers et les plus-values immobilières. Sources, en décembre 2026 : fiches F34982 (PER) et F2329 (autres revenus) de service-public.gouv.fr.`,
  },
  {
    q: "Le PER est-il intéressant quand on n'est pas imposable ?",
    a: "Rarement. Non imposable ou dans la première tranche, vous économisez peu ou pas d'impôt en déduisant vos versements, alors que la sortie pourra être imposée. Vous pouvez choisir de ne pas les déduire : le capital versé est alors exonéré d'impôt sur le revenu à la sortie, et seuls les gains sont imposés. Mais l'argent reste bloqué.",
  },
  {
    q: "Quel impôt sur les gains d'une assurance-vie de plus de 8 ans ?",
    a: `Après ${AV_RACHAT.dureeTauxReduitAnnees} ans, un abattement annuel de ${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule) ou ${euros(FISCALITE.avAbattementAnnuelCouple)} (couple) s'applique aux gains retirés. Le reste est imposé à ${pct(FISCALITE.avTauxReduitApres8Ans)}, puis à ${pct(FISCALITE.pfuIR)} pour la fraction correspondant aux primes nettes au-delà de ${euros(AV_RACHAT.seuilPrimesTauxReduit)}. Ce seuil s'apprécie par assuré, tous contrats confondus, au 31 décembre de l'année précédant le rachat (règle valable pour les primes versées depuis le ${AV_RACHAT.datePivotPrimes}). S'ajoutent ${pct(ps.assuranceVie)} de prélèvements sociaux sur les gains.`,
  },
  {
    q: "Le PEA est-il exonéré d'impôt après 5 ans ?",
    a: `Après ${FISCALITE.peaExonerationIRApres} ans, oui pour l'impôt sur le revenu, mais les prélèvements sociaux restent dus : ${pct(ps.pea)} selon les barèmes de décembre 2026. Un retrait avant cinq ans entraîne en principe la clôture du plan, sauf cas prévus par la loi (licenciement, invalidité, mise à la retraite anticipée, création ou reprise d'entreprise), et une imposition des gains.`,
  },
  {
    q: "Vaut-il mieux sortir d'un PER en rente ou en capital sur le plan fiscal ?",
    a: `En capital, les versements déduits s'ajoutent à votre revenu de l'année : un retrait unique peut vous faire changer de tranche. Une rente issue de versements déduits est imposée chaque année comme une pension. Issue de versements non déduits, elle est imposée sur une fraction fixée selon l'âge, avec ${pct(RENTE_VIAGERE.prelevementsSociauxRvto)} de prélèvements sociaux sur cette fraction.`,
  },
  {
    q: "La fiscalité peut-elle changer d'ici ma retraite ?",
    a: `Oui. Les prélèvements sociaux sont récemment passés de ${pct(ps.assuranceVie)} à ${pct(ps.per)} sur plusieurs revenus du capital. Les barèmes, plafonds et taux présentés ici sont ceux de décembre 2026 et peuvent évoluer d'ici votre départ. Évitez donc de tout miser sur un seul avantage fiscal.`,
  },
  {
    q: "Comment est imposée la rente viagère d'une assurance-vie ?",
    a: `Une rente viagère à titre onéreux n'est imposée à l'impôt sur le revenu que sur une fraction, fixée une fois pour toutes selon l'âge au premier versement : ${RENTE_VIAGERE.fractionImposableRvto.map((f) => `${pct(f.partImposable)} ${f.libelle}`).join(", ")}. Les prélèvements sociaux (${pct(RENTE_VIAGERE.prelevementsSociauxRvto)} selon les barèmes de décembre 2026) s'appliquent à la même fraction.`,
  },
];
