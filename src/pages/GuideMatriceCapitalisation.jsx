import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  ArticleJsonLd,
  DatesPage,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Big5.jsx";
import {
  AV_RACHAT,
  CAPITAL_COMPLEMENT,
  ENVELOPPES_NOV2026,
  FISCALITE,
  FRAIS_TYPES,
  PEA_LIGNE_NOV2026,
  PER_PLAFOND,
  TRANSMISSION,
  V6_BIG5,
  V6_MATRICE,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalConstitue, fmt, tauxNetFrais, totalVerse } from "../lib/big5-calculs.js";
import { pickSources } from "../lib/big5-sources.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V6_MATRICE;
const PATH = "/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision";
const TITRE = "PER, assurance-vie, PEA ou SCPI pour capitaliser : la matrice de décision";
const DESCRIPTION =
  "Matrice PER, assurance-vie, PEA, SCPI : déduction, plafond, disponibilité, fiscalité de sortie, frais, risque, transmission, rente et horizon, avec 4 cas chiffrés.";

const net = tauxNetFrais(H.tauxBrutPct, H.fraisPct);
const dureeAv = AV_RACHAT.dureeTauxReduitAnnees;
const dureePea = FISCALITE.peaExonerationIRApres;
const psPer = FISCALITE.prelevementsSociaux.per;
const psPea = FISCALITE.prelevementsSociaux.pea;
const psAv = FISCALITE.prelevementsSociaux.assuranceVie;
const psImmo = FISCALITE.prelevementsSociaux.immobilier;
const pass = PER_PLAFOND.pass2025;
const plancherPer = Math.round((pass * PER_PLAFOND.tauxPlancherPass) / 100);
const plafondMaxPer = Math.round(
  (pass * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100,
);
const plafondPer = (revenu) => {
  const base = Math.min(
    revenu * (1 - PER_PLAFOND.tauxAbattementFraisProfessionnels / 100),
    pass * PER_PLAFOND.multiplePassMaximum,
  );
  return Math.round(Math.max((base * PER_PLAFOND.tauxRevenusActivite) / 100, plancherPer));
};
const part = (base, taux) => Math.round((base * taux) / 100);

// Réserve de précaution : repère de 3 à 6 mois de dépenses (dépenses de l'exemple = revenu cible de l'exemple de capital complémentaire)
const depense = CAPITAL_COMPLEMENT.revenuCibleMensuelNet;
const reserve3 = 3 * depense;
const reserve6 = 6 * depense;

// Fiscalité de sortie sur une même base de gains
const gains = H.gainsBaseSortie;
const tmiS = H.tmiComparaisonSortie;
const irAvApres8 = part(Math.max(gains - FISCALITE.avAbattementAnnuelSeul, 0), FISCALITE.avTauxReduitApres8Ans);
const totAvApres8 = irAvApres8 + part(gains, psAv);
const totAvAvant8 = part(gains, FISCALITE.pfuIR + psAv);
const totPea = part(gains, psPea);
const totPeaAvant5 = part(gains, FISCALITE.pfuIR + psPea);
const totPerGains = part(gains, FISCALITE.pfuIR + psPer);
const totScpi = part(gains, tmiS + psImmo);

// Économie d'impôt pour 1 000 € versés sur un PER selon la TMI d'entrée
const unitaire = 1000;
const tmiListe = FISCALITE.tmiOptions;
const taxeSortieBasse = part(unitaire, H.tmiSortiePerHypothese);

// Quatre cas composites
const cas = H.cas.map((c) => {
  const horizon = c.ageDepart - c.age;
  const parEnv = {};
  let capital = 0;
  let verse = 0;
  for (const k of ["per", "av", "pea"]) {
    const ini = c.capitalInitial[k] || 0;
    parEnv[k] = capitalConstitue(c.versements[k], net, horizon, ini);
    capital += parEnv[k];
    verse += totalVerse(c.versements[k], horizon, ini);
  }
  const mensuel = c.versements.per + c.versements.av + c.versements.pea;
  const plafond = plafondPer(c.revenuNetImposable);
  const versPerAn = c.versements.per * 12;
  const deduit = Math.min(versPerAn, plafond);
  const scpiPrix = c.capitalInitial.scpi;
  const scpiBrut = part(scpiPrix, H.scpiDistributionPct);
  return {
    ...c,
    horizon,
    parEnv,
    capital,
    verse,
    mensuel,
    plafond,
    versPerAn,
    economie: part(deduit, c.tmi),
    scpiPrix,
    scpiBrut,
    scpiNet: scpiBrut - part(scpiBrut, c.tmi + psImmo),
    partPer: Math.round((c.versements.per / mensuel) * 100),
    partAv: Math.round((c.versements.av / mensuel) * 100),
    partPea: Math.round((c.versements.pea / mensuel) * 100),
  };
});
const [cCadre, cFonct, cCouple, cProche] = cas;

// Sensibilité au rendement sur le cas du cadre
const sens = V6_BIG5.rendementsGrille.map((r) => {
  const t = tauxNetFrais(r, H.fraisPct);
  return { r, t, capital: capitalConstitue(cCadre.mensuel, t, cCadre.horizon) };
});
const fraisBq = FRAIS_TYPES.contratBancaireTraditionnel;
const fraisNet = FRAIS_TYPES.contratInternet;
const gB = PEA_LIGNE_NOV2026.grilleBasse;
const gH = PEA_LIGNE_NOV2026.grilleHaute;
const fraisEtf = FRAIS_TYPES.etf.fraisCourants;
const scpiE = FRAIS_TYPES.scpiEntree;
const abAv = TRANSMISSION.abattementSuccessionAvParBeneficiaire;

export const FAQ = [
  {
    q: "Comment comparer PER, assurance-vie et PEA dans une même matrice ?",
    a: `Aucune des trois enveloppes ne gagne partout. Le PER vaut surtout pour une tranche marginale d'imposition élevée et un horizon long, car la déduction à l'entrée est son avantage propre ; l'assurance-vie offre la souplesse et la transmission ; le PEA convient à un capital en actions détenu au moins ${dureePea} ans. Le choix dépend de la réserve, de la TMI, de l'horizon, de la liquidité voulue et de la transmission.`,
  },
  {
    q: "Peut-on cumuler PER, assurance-vie et PEA ?",
    a: `Oui, rien ne l'interdit : ce sont trois enveloppes distinctes, avec des plafonds et des règles propres. Les quatre cas composites de cette page répartissent un même effort mensuel entre elles, par exemple ${euros(cCadre.mensuel)} par mois à raison de ${cCadre.partPer} % sur le PER, ${cCadre.partAv} % sur l'assurance-vie et ${cCadre.partPea} % sur le PEA. Cette répartition est illustrative, pas une recommandation.`,
  },
  {
    q: "Une SCPI vaut-elle mieux qu'un PER ou une assurance-vie ?",
    a: `La SCPI n'est pas une enveloppe mais un support immobilier : elle se détient en direct ou dans certains contrats. En direct, elle n'offre aucune déduction, supporte des frais de souscription de l'ordre de ${pct(scpiE.min)} à ${pct(scpiE.max)} et des loyers imposés au barème plus ${pct(psImmo)} de prélèvements sociaux. Elle répond à un besoin de revenus, pas de déduction, et son capital n'est pas garanti.`,
  },
  {
    q: "Quelle enveloppe est la plus avantageuse fiscalement à la sortie ?",
    a: `Sur ${euros(gains)} de gains avec une TMI de ${pct(tmiS)}, nos calculs donnent environ ${euros(totPea)} pour un PEA de plus de ${dureePea} ans, ${euros(totAvApres8)} pour une assurance-vie de plus de ${dureeAv} ans (abattement annuel de ${euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule) et ${euros(totPerGains)} sur les gains d'un PER. Mais le PER taxe aussi les versements déduits : on compare l'entrée et la sortie ensemble.`,
  },
  {
    q: "Quelle enveloppe quand il reste moins de dix ans avant la retraite ?",
    a: `Avec ${cProche.horizon} ans devant soi, comme dans notre quatrième cas, le PER reste envisageable si la TMI est élevée, mais il bloque l'argent jusqu'à la retraite. Le PEA demande au moins ${dureePea} ans pour l'exonération d'impôt sur le revenu des gains, l'assurance-vie ${dureeAv} ans pour sa fiscalité réduite. Un contrat ouvert depuis longtemps est souvent un atout à ne pas fermer.`,
  },
  {
    q: "Dans quel ordre alimenter les enveloppes ?",
    a: `Le raisonnement habituel suit cinq étapes : constituer une réserve de précaution (repère de ${euros(reserve3)} à ${euros(reserve6)} pour ${euros(depense)} de dépenses mensuelles), regarder la TMI, fixer l'horizon, mesurer le besoin de liquidité, puis traiter la transmission. L'ordre n'est pas une règle universelle : il se discute cas par cas, selon la situation personnelle.`,
  },
  {
    q: "Quelle enveloppe pour transmettre un capital ?",
    a: `L'assurance-vie dispose d'un régime de transmission spécifique : un abattement de ${euros(abAv)} par bénéficiaire pour les primes versées avant 70 ans, selon l'article 990 I du Code général des impôts. Le PEA et la SCPI entrent dans la succession selon les règles de droit commun. Le PER suit un régime de décès propre à chaque contrat, à lire avant de souscrire.`,
  },
];

const sommaire = [
  ["matrice", "Quelle enveloppe choisir pour capitaliser ?"],
  ["criteres", "Quels dix critères comparer dans la matrice ?"],
  ["arbre", "Comment décider en cinq étapes ?"],
  ["sortie", "Combien coûtent " + euros(gains) + " de gains à la sortie ?"],
  ["cas", "Quatre cas composites chiffrés"],
  ["scenarios", "Que change l'hypothèse de rendement ?"],
  ["erreurs", "Quelles erreurs de lecture faire avec la matrice ?"],
  ["inconnu", "Que ne savons-nous pas ?"],
  ["faq", "Questions fréquentes"],
  ["synthese", "Que retenir de notre analyse ?"],
];

export default function GuideMatriceCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide comparatif · Retraite par capitalisation</span>
          <h1>{TITRE}</h1>
          <p className="sub">
            Une grille unique pour comparer PER, assurance-vie, PEA et SCPI sur dix critères, un
            arbre de décision en cinq étapes et quatre cas composites chiffrés, sans promesse de
            rendement.
          </p>
          <DatesPage publie={V6_BIG5.publie} modifie={V6_BIG5.modifie} />
        </div>
      </section>
      <ArticleJsonLd
        path={PATH}
        titre={TITRE}
        description={DESCRIPTION}
        publie={V6_BIG5.publie}
        modifie={V6_BIG5.modifie}
        faq={FAQ}
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            pour la retraite par capitalisation, le PER se distingue par la déduction à l'entrée
            (utile si la tranche marginale est élevée), l'assurance-vie par souplesse et
            transmission, le PEA par l'exonération d'impôt sur le revenu après{" "}
            {dureePea} ans, la SCPI par ses revenus fonciers sans plafond. Aucune enveloppe ne
            l'emporte partout : on tranche par réserve, TMI, horizon, liquidité puis transmission.
          </EnBref>

          <p>
            « Je peux mettre {euros(cCadre.mensuel)} par mois de côté : sur le PER, l'assurance-vie,
            le PEA ou une SCPI ? » La question se pose le plus souvent entre 45 et 60 ans, quand
            l'écart entre la future pension et le niveau de vie visé devient concret. Cette page
            répond par une méthode (une matrice et un arbre de décision) plutôt que par un
            classement. Les duels détaillés ont leur propre guide : voir{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>,{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER</a>,{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>,{" "}
            <a href="/guide/meilleure-enveloppe-retraite">la meilleure enveloppe retraite</a> et{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a>.
            Ici, on les met côte à côte, avec la SCPI, pour décider de la répartition. Les cas
            ci-dessous sont des composites sans lien avec un cas réel ; le cadre général est celui
            de notre{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et de la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
          </p>

          <Sommaire items={sommaire} />

          <h2 id="matrice">Quelle enveloppe choisir pour capitaliser : PER, assurance-vie, PEA ou SCPI ?</h2>
          <Reponse>
            Il n'existe pas de meilleure enveloppe dans l'absolu. Le PER vaut pour sa déduction,
            l'assurance-vie pour sa souplesse et sa transmission, le PEA pour son exonération
            d'impôt sur le revenu après {dureePea} ans, la SCPI pour des revenus immobiliers. Le
            bon choix dépend de la tranche marginale d'imposition, de l'horizon et du besoin de
            liquidité.
          </Reponse>
          <Definition terme="Matrice de décision">
            tableau qui compare plusieurs enveloppes sur les mêmes critères (fiscalité à l'entrée
            et à la sortie, disponibilité, frais, risque, transmission) pour répartir un effort
            d'épargne selon la situation, au lieu de désigner un gagnant unique.
          </Definition>
          <p>
            Une précision de vocabulaire : le PER, l'assurance-vie et le PEA sont des enveloppes
            (un cadre fiscal et juridique dans lequel on place des supports) ; une SCPI est un
            support immobilier. On la détient en direct ou dans certains contrats. La matrice
            ci-dessous la traite en direct, car c'est ce cas qui diffère vraiment des trois autres.
          </p>

          <h2 id="criteres">Quels dix critères comparer dans la matrice ?</h2>
          <Reponse>
            Dix critères suffisent : déduction à l'entrée, plafond, disponibilité, fiscalité de
            sortie, prélèvements sociaux, frais typiques, risque, transmission, sortie en rente et
            horizon adapté. Le tableau ci-dessous les remplit pour les quatre candidats, avec les
            paramètres en vigueur à notre date de révision (décembre 2026) ; à relire avant toute
            décision.
          </Reponse>
          <Tableau
            legende="Matrice des enveloppes de capitalisation (décembre 2026). Paramètres légaux à vérifier sur les sources officielles."
            colonnes={["Critère", "PER", "Assurance-vie", "PEA", "SCPI (en direct)"]}
            lignes={[
              [
                "Déduction à l'entrée",
                `Oui, avant ${PER_PLAFOND.ageFinDeduction} ans, dans la limite du plafond ; non déductible sur option`,
                "Non",
                "Non",
                "Non",
              ],
              [
                "Plafond",
                `Plafond de déduction de ${PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité nets, entre ${euros(plancherPer)} et ${euros(plafondMaxPer)} par an (salarié, base ${euros(pass)})`,
                "Aucun plafond de versement",
                `${euros(ENVELOPPES_NOV2026.peaPlafondVersements)} de versements`,
                "Aucun plafond",
              ],
              [
                "Disponibilité",
                "Bloqué jusqu'à la retraite, sauf cas limitatifs (achat de la résidence principale, accidents de la vie)",
                "Disponible à tout moment (la fiscalité dépend de l'ancienneté)",
                `Disponible, mais un retrait avant ${dureePea} ans entraîne en principe la clôture`,
                "Revente par la société de gestion ou marché secondaire, délai non garanti",
              ],
              [
                "Fiscalité de sortie",
                `Versements déduits imposés au barème ; gains à ${pct(FISCALITE.pfuIR)} (ou barème) plus prélèvements sociaux`,
                `Après ${dureeAv} ans : ${pct(FISCALITE.avTauxReduitApres8Ans)} après abattement de ${euros(FISCALITE.avAbattementAnnuelSeul)} (${euros(FISCALITE.avAbattementAnnuelCouple)} en couple) ; avant : ${pct(FISCALITE.pfuIR)}`,
                `Après ${dureePea} ans : pas d'impôt sur le revenu sur les gains`,
                "Loyers au barème de l'impôt sur le revenu ; plus-value à la revente selon le régime immobilier",
              ],
              [
                "Prélèvements sociaux",
                `${pct(psPer)} sur les gains`,
                `${pct(psAv)} sur les gains`,
                `${pct(psPea)} sur les gains`,
                `${pct(psImmo)} sur les revenus fonciers`,
              ],
              [
                "Frais typiques",
                `Mêmes ordres de grandeur que l'assurance-vie : de ${pct(fraisNet.gestionAnnuelle.min)} à ${pct(fraisNet.gestionAnnuelle.max)} de gestion pour un contrat en ligne, jusqu'à ${pct(fraisBq.gestionAnnuelle.max)} pour un contrat bancaire traditionnel, plus frais des supports`,
                `Contrat en ligne : ${pct(fraisNet.gestionAnnuelle.min)} à ${pct(fraisNet.gestionAnnuelle.max)} de gestion ; contrat bancaire : entrée ${pct(fraisBq.entree.min)} à ${pct(fraisBq.entree.max)}, gestion ${pct(fraisBq.gestionAnnuelle.min)} à ${pct(fraisBq.gestionAnnuelle.max)}`,
                `Courtage de ${pct(gB.courtagePct)} à ${pct(gH.courtagePct)} par ordre, droits de garde de ${pct(gB.droitsGardePct)} à ${pct(gH.droitsGardePct)} ; ETF de ${pct(fraisEtf.min)} à ${pct(fraisEtf.max)} par an`,
                `Souscription de ${pct(scpiE.min)} à ${pct(scpiE.max)}, puis frais de gestion prélevés sur les loyers`,
              ],
              [
                "Risque",
                "Selon les supports choisis (fonds euros, actions, obligations) ; perte en capital possible",
                "Selon les supports ; le fonds euros est garanti par l'assureur, pas les unités de compte",
                "Actions : perte en capital possible, fortes variations annuelles",
                "Capital et revenus non garantis, liquidité limitée",
              ],
              [
                "Transmission",
                "Régime de décès propre à chaque contrat, à lire avant de souscrire",
                `Abattement de ${euros(abAv)} par bénéficiaire pour les primes versées avant 70 ans`,
                "Entre dans la succession de droit commun",
                "Entre dans la succession de droit commun",
              ],
              [
                "Sortie en rente",
                "Oui, rente viagère (obligatoire pour les versements obligatoires d'entreprise)",
                "Oui, rente viagère possible",
                "Possible après " + dureePea + " ans, peu utilisée",
                "Non : des loyers, pas une rente",
              ],
              [
                "Horizon adapté",
                "Long, jusqu'à la retraite",
                `Dix ans et plus pour l'exposition actions ; ${dureeAv} ans pour la fiscalité réduite`,
                `${dureePea} ans au minimum, davantage si la part en actions est forte`,
                "Durée de détention recommandée par la société de gestion, souvent de huit ans ou plus",
              ],
            ]}
          />
          <p>
            Sources des paramètres : fiches service-public.gouv.fr sur le PER, l'assurance-vie et
            le PEA, impots.gouv.fr, et nos hypothèses de frais (ordres de grandeur, à confronter
            aux conditions de chaque contrat). Pour le détail des frais, voir{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a> et{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a>.
          </p>

          <h2 id="arbre">Comment décider en cinq étapes ?</h2>
          <Reponse>
            Cinq questions, dans cet ordre : la réserve de précaution est-elle constituée ? Quelle
            est la TMI ? De combien d'années dispose-t-on ? A-t-on besoin d'un accès rapide à
            l'argent ? Veut-on transmettre ? Chaque réponse écarte ou renforce une colonne de la
            matrice. L'ordre compte, car les premières étapes sont les plus restrictives.
          </Reponse>
          <ol>
            <li>
              <strong>La réserve d'abord.</strong> Avant toute enveloppe de long terme, une épargne
              disponible : un repère usuel est de trois à six mois de dépenses, soit de{" "}
              {euros(reserve3)} à {euros(reserve6)} pour {euros(depense)} de dépenses mensuelles
              (hypothèse d'école). Sans elle, un imprévu oblige à retirer d'un PEA ou d'une
              assurance-vie au mauvais moment.
            </li>
            <li>
              <strong>La TMI ensuite.</strong> Elle donne la valeur de la déduction du PER (tableau
              ci-dessous).
            </li>
            <li>
              <strong>L'horizon.</strong> Il écarte les enveloppes dont la fiscalité avantageuse
              n'est pas encore atteinte (voir le tableau d'adéquation).
            </li>
            <li>
              <strong>Le besoin de liquidité.</strong> Un projet possible avant la retraite (achat,
              aide à un enfant) pèse contre le PER, qui est bloqué.
            </li>
            <li>
              <strong>La transmission.</strong> Si elle compte, l'assurance-vie et sa clause
              bénéficiaire entrent en jeu ; sinon, la matrice se lit sur la fiscalité et les frais
              seulement.
            </li>
          </ol>

          <h3>Étape 2 : ce que vaut la déduction selon la TMI</h3>
          <Tableau
            legende={`Économie d'impôt à l'entrée pour ${euros(unitaire)} versés sur un PER, à l'intérieur du plafond de déduction (calcul : versement × TMI).`}
            colonnes={["TMI à l'entrée", "Économie d'impôt", `Impôt à la sortie si TMI de ${pct(H.tmiSortiePerHypothese)} à la retraite`, "Lecture"]}
            lignes={tmiListe.map((t) => [
              pct(t),
              euros(part(unitaire, t)),
              euros(taxeSortieBasse),
              t === 0
                ? "Aucune économie à l'entrée : le PER ne se justifie pas par la déduction"
                : t <= H.tmiSortiePerHypothese
                  ? "Avantage faible ou nul si la TMI de sortie est identique"
                  : `Écart de ${euros(part(unitaire, t) - taxeSortieBasse)} en faveur de l'entrée, avant gains et prélèvements sociaux`,
            ])}
          />
          <p>
            Le tableau compare la TMI d'entrée à une TMI de sortie supposée de{" "}
            {pct(H.tmiSortiePerHypothese)} (hypothèse d'école, lue dans nos paramètres de
            simulation). Si la TMI à la retraite est égale à celle d'aujourd'hui, l'avantage du
            report d'impôt se réduit ; il ne disparaît pas totalement, car les gains sont taxés
            différemment des versements. Le calcul complet figure dans{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a>.
          </p>

          <h3>Étape 3 : l'adéquation de chaque enveloppe selon l'horizon</h3>
          <Tableau
            legende="Lecture de la matrice selon le nombre d'années avant le besoin de l'argent (illustratif, à adapter au cas personnel)."
            colonnes={["Horizon", "PER", "Assurance-vie", "PEA", "SCPI"]}
            lignes={[
              [
                "Moins de 5 ans",
                "Rarement adapté (argent bloqué)",
                "Adaptée avec un support peu risqué",
                `À éviter : avant ${dureePea} ans, un retrait clôture en principe le plan`,
                "Peu adaptée (frais d'entrée, liquidité)",
              ],
              [
                `De ${dureePea} à ${dureeAv} ans`,
                "Possible si la retraite est l'échéance",
                "Possible, fiscalité encore pleine avant l'échéance",
                "Adapté, exonération d'impôt sur le revenu acquise",
                "Discutable : les frais de souscription pèsent",
              ],
              [
                `Plus de ${dureeAv} ans`,
                "Adapté si la TMI est élevée",
                "Adaptée, fiscalité réduite acquise",
                "Adapté pour la part en actions",
                "Adaptée à un objectif de revenus, avec risque de capital",
              ],
            ]}
          />

          <h2 id="sortie">Combien coûtent {euros(gains)} de gains à la sortie, selon l'enveloppe ?</h2>
          <Reponse>
            Pour {euros(gains)} de gains et une TMI de {pct(tmiS)}, la facture fiscale va d'environ{" "}
            {euros(totAvApres8)} (assurance-vie de plus de {dureeAv} ans, grâce à l'abattement annuel) à{" "}
            {euros(totScpi)} (loyers de SCPI en direct). Le PEA de plus de {dureePea} ans se situe à{" "}
            {euros(totPea)}. Ce tableau ignore la déduction du PER à l'entrée.
          </Reponse>
          <Tableau
            legende={`Impôt et prélèvements sociaux sur ${euros(gains)} de gains (ou de loyers nets pour la SCPI), TMI de ${pct(tmiS)}, personne seule, primes d'assurance-vie sous le seuil de ${euros(AV_RACHAT.seuilPrimesTauxReduit)}. Calculs d'illustration.`}
            colonnes={["Enveloppe", "Calcul", "Total à payer"]}
            lignes={[
              [
                `PEA de plus de ${dureePea} ans`,
                `0 % d'impôt sur le revenu + ${pct(psPea)} de prélèvements sociaux`,
                euros(totPea),
              ],
              [
                `PEA de moins de ${dureePea} ans (clôture)`,
                `${pct(FISCALITE.pfuIR)} + ${pct(psPea)}`,
                euros(totPeaAvant5),
              ],
              [
                `Assurance-vie de plus de ${dureeAv} ans`,
                `(${euros(gains)} − ${euros(FISCALITE.avAbattementAnnuelSeul)}) × ${pct(FISCALITE.avTauxReduitApres8Ans)} + ${pct(psAv)} sur ${euros(gains)}`,
                euros(totAvApres8),
              ],
              [
                `Assurance-vie de moins de ${dureeAv} ans`,
                `${pct(FISCALITE.pfuIR)} + ${pct(psAv)}`,
                euros(totAvAvant8),
              ],
              [
                "Gains d'un PER sortis en capital",
                `${pct(FISCALITE.pfuIR)} + ${pct(psPer)} (les versements déduits sont taxés au barème en plus)`,
                euros(totPerGains),
              ],
              [
                "SCPI en direct (loyers nets)",
                `${pct(tmiS)} (barème) + ${pct(psImmo)}`,
                euros(totScpi),
              ],
            ]}
          />
          <p>
            Deux limites. D'abord, les gains diffèrent d'une enveloppe à l'autre : un euro de gain
            au PEA et un euro de loyer de SCPI n'ont pas la même probabilité. Ensuite, les frais
            peuvent annuler une différence fiscale : comparer la fiscalité sans les frais est une
            erreur classique. Le détail légal figure dans les fiches de{" "}
            <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" target="_blank" rel="noopener noreferrer">
              service-public.gouv.fr sur l'assurance-vie
            </a>{" "}
            et du <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2385" target="_blank" rel="noopener noreferrer">PEA</a>.
          </p>

          <h2 id="cas">À quoi ressemble la matrice sur quatre cas composites ?</h2>
          <Reponse>
            Quatre profils illustrent comment une même méthode donne des répartitions différentes :
            un cadre à TMI de {pct(cCadre.tmi)}, un fonctionnaire, un salarié en couple qui veut
            transmettre, un salarié proche de la retraite. Les montants sont des hypothèses
            d'école ({pct(H.tauxBrutPct)} brut, {pct(H.fraisPct)} de frais), pas des projections,
            ni une recommandation d'allocation.
          </Reponse>
          <p>
            Hypothèses communes : rendement brut de {pct(H.tauxBrutPct)} par an, frais de{" "}
            {pct(H.fraisPct)}, soit {pct(net)} net, identique pour les trois enveloppes afin
            d'isoler l'effet de la fiscalité et de la disponibilité. Les capitaux sont avant
            fiscalité de sortie et avant inflation. Départ à {cCadre.ageDepart} ans dans les
            quatre cas.
          </p>
          <Tableau
            legende="Quatre cas composites sans lien avec un cas réel. Répartition illustrative, non recommandée."
            colonnes={["Cas", "TMI", "Horizon", "Versement mensuel (PER / AV / PEA)", "Total versé", "Capital estimé, net de frais"]}
            lignes={cas.map((c) => [
              c.libelle,
              pct(c.tmi),
              `${c.horizon} ans`,
              `${euros(c.versements.per)} / ${euros(c.versements.av)} / ${euros(c.versements.pea)}`,
              euros(c.verse),
              euros(c.capital),
            ])}
          />
          <h3>Cas 1 · {cCadre.libelle}</h3>
          <p>
            TMI de {pct(cCadre.tmi)}, {euros(cCadre.mensuel)} par mois sur {cCadre.horizon} ans.
            Les {euros(cCadre.versPerAn)} versés chaque année sur le PER restent sous le plafond
            de déduction estimé ({euros(cCadre.plafond)} pour {euros(cCadre.revenuNetImposable)} de
            revenu net imposable, formule salarié) : l'économie d'impôt annuelle est de{" "}
            {euros(cCadre.economie)}. Le PER pèse {cCadre.partPer} % de l'effort parce que la
            déduction y a le plus de valeur ; l'assurance-vie et le PEA gardent de la liquidité.
            Capital estimé : {euros(cCadre.parEnv.per)} sur le PER, {euros(cCadre.parEnv.av)} sur
            l'assurance-vie, {euros(cCadre.parEnv.pea)} sur le PEA.
          </p>
          <h3>Cas 2 · {cFonct.libelle}</h3>
          <p>
            TMI de {pct(cFonct.tmi)}, {euros(cFonct.mensuel)} par mois sur {cFonct.horizon} ans.
            Économie annuelle sur {euros(cFonct.versPerAn)} versés au PER : {euros(cFonct.economie)}.
            Le fonctionnaire dispose déjà du RAFP, un régime obligatoire en points qui complète
            une partie des primes (voir{" "}
            <a href="/guide/retraite-fonctionnaires-completer">compléter sa retraite de fonctionnaire</a>
            ) ; la matrice sert alors surtout à combler l'écart restant. Capital estimé au total :{" "}
            {euros(cFonct.capital)} pour {euros(cFonct.verse)} versés.
          </p>
          <h3>Cas 3 · {cCouple.libelle}</h3>
          <p>
            TMI de {pct(cCouple.tmi)}, {euros(cCouple.mensuel)} par mois sur {cCouple.horizon} ans,
            avec un placement ponctuel de {euros(cCouple.scpiPrix)} en SCPI en direct. Après{" "}
            {pct(H.scpiFraisEntreePct)} de frais de souscription (milieu de la fourchette), la
            distribution brute hypothétique de {pct(H.scpiDistributionPct)} représente{" "}
            {euros(cCouple.scpiBrut)} par an, soit environ {euros(cCouple.scpiNet)} après impôt au
            barème et prélèvements sociaux : un revenu, pas une déduction, et sans garantie. Le poids
            de l'assurance-vie ({cCouple.partAv} % de l'effort mensuel) répond au souhait de
            transmission.
          </p>
          <h3>Cas 4 · {cProche.libelle}</h3>
          <p>
            TMI de {pct(cProche.tmi)}, {euros(cProche.mensuel)} par mois sur {cProche.horizon} ans,
            plus {euros(cProche.capitalInitial.av)} déjà placés en assurance-vie. Avec peu
            d'années, le PEA reçoit peu ({cProche.partPea} %) : l'exonération demande{" "}
            {dureePea} ans. Le capital estimé atteint {euros(cProche.capital)}, dont{" "}
            {euros(cProche.parEnv.av)} sur l'assurance-vie, dont l'ancienneté déjà acquise est
            précisément ce qu'on évite de fermer. Pour sortir ce capital, voir{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>.
          </p>
          <p>
            Pour tester vos propres chiffres, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> ; un bilan complet se fait
            avec le <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <h2 id="scenarios">Que change l'hypothèse de rendement ?</h2>
          <Reponse>
            Beaucoup : sur le cas 1, le capital estimé passe de {euros(sens[0].capital)} à{" "}
            {euros(sens[sens.length - 1].capital)} quand le rendement brut passe de{" "}
            {pct(sens[0].r)} à {pct(sens[sens.length - 1].r)}. Ces scénarios mesurent une
            sensibilité d'hypothèse. Ils ne sont ni une prévision, ni un engagement, ni des
            bornes.
          </Reponse>
          <Tableau
            legende={`Cas 1 : ${euros(cCadre.mensuel)} par mois pendant ${cCadre.horizon} ans, frais de ${pct(H.fraisPct)}, avant fiscalité de sortie.`}
            colonnes={["Scénario", "Rendement brut", "Rendement net de frais", "Capital estimé", `Écart avec le total versé (${euros(totalVerse(cCadre.mensuel, cCadre.horizon))})`]}
            lignes={sens.map((s, i) => [
              ["Défavorable", "Médian", "Favorable"][i] || "Autre",
              pct(s.r),
              pct(Number(fmt(s.t, 1).replace(",", "."))),
              euros(s.capital),
              euros(s.capital - totalVerse(cCadre.mensuel, cCadre.horizon)),
            ])}
          />
          <p>
            Lecture : le choix de l'enveloppe agit sur la fiscalité et la disponibilité, mais le
            rendement des supports et les frais pèsent davantage sur le résultat final que le
            choix entre PER, assurance-vie et PEA. Les rendements passés ne préjugent pas des
            rendements futurs et la perte en capital est possible sur les supports en unités de
            compte.
          </p>

          <h2 id="erreurs">Quelles erreurs de lecture faire avec la matrice ?</h2>
          <Reponse>
            Les erreurs classiques sont de chercher un gagnant unique, de comparer les fiscalités
            sans les frais, d'oublier le blocage du PER, de croire la SCPI équivalente à une
            enveloppe, et de prendre une répartition illustrative pour un conseil. La matrice aide
            à poser les questions, pas à y répondre à votre place.
          </Reponse>
          <ul>
            <li>
              <strong>Chercher un gagnant.</strong> Le PER « gagne » à l'entrée, le PEA à la sortie
              sur les gains, l'assurance-vie sur la souplesse : chaque enveloppe gagne sur un critère
              différent.
            </li>
            <li>
              <strong>Ignorer les frais.</strong> Un contrat bancaire à {pct(fraisBq.gestionAnnuelle.max)}{" "}
              de gestion et {pct(fraisBq.fraisSupports.max)} de frais de supports peut annuler un
              avantage fiscal ; voir{" "}
              <a href="/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation">notre grille de notation des critères</a>.
            </li>
            <li>
              <strong>Oublier que le PER est bloqué.</strong> L'économie d'impôt est réelle, mais
              l'argent n'est disponible qu'à la retraite, sauf cas limitatifs.
            </li>
            <li>
              <strong>Confondre SCPI et enveloppe.</strong> La SCPI est un support ; ses frais
              d'entrée de {pct(scpiE.min)} à {pct(scpiE.max)} et sa liquidité limitée n'ont rien à
              voir avec ceux d'un PEA. Voir <a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a>.
            </li>
            <li>
              <strong>Prendre un cas pour un conseil.</strong> Les répartitions ci-dessus sont des
              illustrations ; votre situation (régime obligatoire, patrimoine existant, famille)
              change la lecture. Voir aussi{" "}
              <a href="/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil">les façons de capitaliser selon le profil</a>.
            </li>
          </ul>

          <PourQui
            titrePour="Quand la matrice sert vraiment"
            titrePasPour="Quand elle ne suffit pas"
            pour={[
              "Vous hésitez entre plusieurs enveloppes et voulez poser les critères à plat.",
              "Votre TMI est élevée et votre horizon dépasse dix ans.",
              "Vous voulez répartir un effort mensuel entre disponibilité et déduction.",
            ]}
            pasPour={[
              "Vous n'avez pas de réserve de précaution : elle passe avant la matrice.",
              "Votre situation est complexe (entrepreneur, expatrié, patrimoine immobilier important) : un examen cas par cas s'impose.",
              "Vous attendez un classement de produits : cette page décrit des catégories, pas des produits.",
            ]}
          />

          <h3>Check-list avant de choisir</h3>
          <ul>
            <li>Réserve de précaution constituée (repère de trois à six mois de dépenses).</li>
            <li>TMI actuelle et TMI estimée à la retraite écrites noir sur blanc.</li>
            <li>Plafond de déduction du PER vérifié sur l'avis d'impôt.</li>
            <li>Frais totaux (entrée, gestion, supports) relevés pour chaque contrat.</li>
            <li>Besoin de liquidité avant la retraite chiffré.</li>
            <li>Clause bénéficiaire de l'assurance-vie relue.</li>
          </ul>

          <ARetenir
            points={[
              `Le PER est la seule enveloppe qui offre une déduction à l'entrée ; sa valeur dépend de la TMI (${euros(part(unitaire, FISCALITE.tmiOptions[3]))} pour ${euros(unitaire)} versés à ${pct(FISCALITE.tmiOptions[3])}).`,
              `Le PEA offre l'exonération d'impôt sur le revenu après ${dureePea} ans, l'assurance-vie une fiscalité réduite après ${dureeAv} ans.`,
              "La SCPI est un support immobilier : revenus, frais d'entrée élevés, liquidité et capital non garantis.",
              "On décide dans l'ordre : réserve, TMI, horizon, liquidité, transmission.",
              "Les frais et le rendement des supports pèsent souvent plus que le choix de l'enveloppe.",
            ]}
          />

          <h2 id="inconnu">Que ne savons-nous pas ?</h2>
          <p>
            Nous ne connaissons ni votre TMI à la retraite (elle dépend de votre pension, du barème
            et de la législation de l'époque), ni l'évolution de la fiscalité sur vingt ans, ni
            les rendements futurs. Les paramètres légaux cités sont ceux de décembre 2026 ; les
            frais sont des ordres de grandeur. La matrice reste une aide à la réflexion : elle ne
            remplace ni la lecture des conditions générales ni un conseil personnalisé.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Que retenir de notre analyse ?</h2>
          <p>
            Capitaliser pour la retraite revient moins à choisir une enveloppe qu'à les assembler :
            une réserve disponible, une part sur le PER si la TMI justifie la déduction, une
            enveloppe souple pour la liquidité et la transmission, un PEA pour la part en actions
            sur le long terme, éventuellement un support immobilier pour des revenus. La matrice
            donne les critères, l'arbre l'ordre des questions, les cas l'ordre de grandeur. La
            vraie décision est personnelle, et ne se prend qu'avec vos chiffres. Notre{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide de préparation de la retraite</a>{" "}
            donne la vue d'ensemble.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : le point d'entrée"],
              ["/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation", "Grille de notation pour choisir PER, assurance-vie, courtier, PEA, SCPI"],
              ["/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite", "Frais de gestion : leur effet sur vingt ans d'épargne retraite"],
              ["/guide/meilleure-enveloppe-retraite", "La meilleure enveloppe pour la retraite"],
              ["/strategies/per", "Stratégie PER"],
            ]}
          />

          <Sources
            sources={pickSources("spPerDeduction", "spPerCotisations", "spAvRachat", "spPea", "spPrelevementsSociaux", "impotsRevenusMobiliers", "amfEpargnants", "aspim")}
          />

          <div className="note">
            <p>
              <strong>Note de conformité.</strong> Contenu pédagogique et général, sans conseil
              personnalisé ni recommandation de produit. Les exemples sont des composites sans lien
              avec un cas réel ; les rendements sont des hypothèses d'école, jamais des projections.
              Les rendements passés ne préjugent pas des rendements futurs. Barèmes à vérifier sur
              les sources officielles. Ce site est édité par EXP Capital, cabinet de conseil en
              gestion de patrimoine (CIF) : un accompagnement peut être rémunéré (honoraires et/ou
              commissions selon la mission, communiqués avant tout engagement), ce qui constitue un
              conflit d'intérêts potentiel que nous signalons.
            </p>
          </div>

          <AuthorBox />
          <RiskNotice />
          <CtaBanner title="Faire le point sur votre situation, sans engagement" />
        </div>
      </section>
    </>
  );
}
