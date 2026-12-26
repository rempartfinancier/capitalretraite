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
    a: `En les jugeant sur les mêmes critères : déduction, disponibilité, impôt à la sortie, frais, transmission. Le PER vaut surtout pour une tranche marginale d'imposition (TMI) élevée et un horizon long. L'assurance-vie reste disponible et facilite la transmission. Le PEA convient à un capital en actions détenu au moins ${dureePea} ans.`,
  },
  {
    q: "Peut-on cumuler PER, assurance-vie et PEA ?",
    a: `Oui. Chacun a ses plafonds et ses règles, et rien n'interdit de les ouvrir tous les trois. Dans notre premier exemple, ${euros(cCadre.mensuel)} par mois se répartissent à raison de ${cCadre.partPer} % sur le PER, ${cCadre.partAv} % sur l'assurance-vie et ${cCadre.partPea} % sur le PEA. Cette répartition sert d'illustration et ne convient pas à tout le monde.`,
  },
  {
    q: "Une SCPI vaut-elle mieux qu'un PER ou une assurance-vie ?",
    a: `La SCPI est un support immobilier, détenu en direct ou dans certains contrats. En direct, elle n'ouvre droit à aucune déduction, coûte de l'ordre de ${pct(scpiE.min)} à ${pct(scpiE.max)} de frais de souscription, et ses loyers sont imposés au barème plus ${pct(psImmo)} de prélèvements sociaux. Elle peut convenir pour percevoir des revenus, mais son capital n'est pas garanti.`,
  },
  {
    q: "Quelle enveloppe est la plus avantageuse fiscalement à la sortie ?",
    a: `Sur ${euros(gains)} de gains avec une TMI de ${pct(tmiS)}, l'impôt atteint ${euros(totPea)} pour un PEA de plus de ${dureePea} ans, ${euros(totAvApres8)} pour une assurance-vie de plus de ${dureeAv} ans (abattement de ${euros(FISCALITE.avAbattementAnnuelSeul)}, personne seule) et ${euros(totPerGains)} sur les gains d'un PER, qui taxe aussi les versements déduits.`,
  },
  {
    q: "Quelle enveloppe quand il reste moins de dix ans avant la retraite ?",
    a: `Avec ${cProche.horizon} ans devant soi, comme dans notre quatrième cas, le PER reste envisageable si la TMI est élevée, mais il bloque l'argent jusqu'à la retraite. Il faut ${dureePea} ans au PEA pour que les gains échappent à l'impôt sur le revenu, et ${dureeAv} ans à l'assurance-vie pour sa fiscalité réduite. Un contrat ancien mérite souvent d'être gardé.`,
  },
  {
    q: "Dans quel ordre alimenter les enveloppes ?",
    a: `Commencez par une réserve de précaution : de ${euros(reserve3)} à ${euros(reserve6)} pour ${euros(depense)} de dépenses mensuelles. Regardez ensuite votre TMI, la date à laquelle vous aurez besoin de l'argent, la part à garder disponible, puis la transmission. Cet ordre change si transmettre passe avant le reste.`,
  },
  {
    q: "Quelle enveloppe pour transmettre un capital ?",
    a: `L'assurance-vie, le plus souvent, grâce à un abattement de ${euros(abAv)} par bénéficiaire pour les primes versées avant 70 ans, selon l'article 990 I du Code général des impôts. Le PEA et la SCPI suivent les règles de succession de droit commun. Pour le PER, le régime en cas de décès dépend du contrat : lisez-le avant de souscrire.`,
  },
];

const sommaire = [
  ["matrice", "PER, assurance-vie, PEA ou SCPI : que choisir ?"],
  ["criteres", "Les quatre placements comparés sur dix critères"],
  ["arbre", "Comment décider en cinq étapes ?"],
  ["sortie", "Combien coûtent " + euros(gains) + " de gains à la sortie ?"],
  ["cas", "Quatre cas chiffrés"],
  ["scenarios", "Que change l'hypothèse de rendement ?"],
  ["erreurs", "Les erreurs à éviter"],
  ["inconnu", "Ce que nous ne savons pas"],
  ["faq", "Questions fréquentes"],
  ["synthese", "Notre avis"],
];

export default function GuideMatriceCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparatif</span>
          <h1>{TITRE}</h1>
          <p className="sub">
            PER, assurance-vie, PEA et SCPI comparés sur dix critères, avec cinq questions à se poser
            dans l'ordre et quatre exemples chiffrés.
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
            le PER fait baisser l'impôt à l'entrée, ce qui compte surtout si votre tranche marginale
            d'imposition (TMI) est élevée. L'assurance-vie reste disponible et aide à transmettre. Le
            PEA exonère les gains d'impôt sur le revenu après{" "}
            {dureePea} ans. La SCPI verse des revenus fonciers, sans plafond de versement. Pour
            choisir, regardez dans l'ordre votre réserve, votre TMI, la date du besoin, la
            disponibilité, puis la transmission.
          </EnBref>

          <p>
            « Je peux mettre {euros(cCadre.mensuel)} par mois de côté : sur le PER, l'assurance-vie,
            le PEA ou une SCPI ? » La question se pose le plus souvent entre 45 et 60 ans, quand
            on commence à voir l'écart entre la future pension et le niveau de vie visé. Nous
            mettons ici les quatre côte à côte pour vous aider à répartir votre effort. Les
            comparaisons deux à deux ont leur propre guide :{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>,{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER</a>,{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>,{" "}
            <a href="/guide/meilleure-enveloppe-retraite">la meilleure enveloppe retraite</a> et{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a>.
            Si vous débutez sur le sujet, commencez par notre{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            ou par la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, qui classe nos
            guides par thème.
          </p>

          <Sommaire items={sommaire} />

          <h2 id="matrice">PER, assurance-vie, PEA ou SCPI : que choisir ?</h2>
          <Reponse>
            Le PER si votre TMI est élevée et que l'argent peut rester bloqué jusqu'à la retraite.
            L'assurance-vie si vous voulez y accéder à tout moment ou le transmettre. Le PEA pour
            des actions gardées plus de {dureePea} ans. La SCPI pour des loyers, en acceptant des
            frais élevés et une revente parfois lente.
          </Reponse>
          <Definition terme="Matrice de décision">
            tableau qui compare plusieurs placements sur les mêmes critères (fiscalité à l'entrée
            et à la sortie, disponibilité, frais, risque, transmission) pour répartir un effort
            d'épargne entre eux.
          </Definition>
          <p>
            Le PER, l'assurance-vie et le PEA sont des enveloppes, c'est-à-dire un cadre fiscal et
            juridique dans lequel on place des supports. La SCPI est l'un de ces supports, immobilier
            en l'occurrence : on la détient en direct ou dans certains contrats. Nous la traitons ici
            en direct, car c'est là qu'elle diffère le plus des trois autres.
          </p>

          <h2 id="criteres">Les quatre placements comparés sur dix critères</h2>
          <Reponse>
            Trois lignes du tableau séparent vraiment les quatre placements : la déduction à
            l'entrée, que seul le PER propose, la disponibilité, où l'assurance-vie est la plus
            souple, et l'impôt à la sortie, où la SCPI en direct est la plus taxée. Les règles
            indiquées sont celles de décembre 2026.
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
            Les règles viennent des fiches service-public.gouv.fr sur le PER, l'assurance-vie et le
            PEA et d'impots.gouv.fr. Les frais sont nos propres repères : comparez-les aux conditions
            de votre contrat. Deux guides les détaillent :{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a> et{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a>.
          </p>

          <h2 id="arbre">Comment décider en cinq étapes ?</h2>
          <Reponse>
            Vérifiez d'abord que votre réserve de précaution est constituée. Regardez ensuite votre
            TMI, le nombre d'années devant vous, la part d'argent dont vous pourriez avoir besoin
            avant la retraite et votre souhait de transmettre. Chaque réponse écarte ou renforce une
            colonne du tableau, et les premières sont les plus restrictives.
          </Reponse>
          <ol>
            <li>
              <strong>La réserve.</strong> Avant tout placement de long terme, gardez une épargne
              disponible. Le repère usuel est de trois à six mois de dépenses, soit de{" "}
              {euros(reserve3)} à {euros(reserve6)} pour quelqu'un qui dépense {euros(depense)} par
              mois. Sans elle, un imprévu peut vous obliger à puiser dans un PEA ou une
              assurance-vie au mauvais moment.
            </li>
            <li>
              <strong>La TMI.</strong> Elle donne la valeur de la déduction du PER (tableau
              ci-dessous).
            </li>
            <li>
              <strong>L'horizon.</strong> Il écarte les placements dont vous n'auriez pas le temps
              d'atteindre la fiscalité avantageuse (second tableau).
            </li>
            <li>
              <strong>Le besoin de liquidité.</strong> Un projet possible avant la retraite (achat,
              aide à un enfant) pèse contre le PER, qui est bloqué.
            </li>
            <li>
              <strong>La transmission.</strong> Si elle compte, l'assurance-vie et sa clause
              bénéficiaire entrent en jeu ; sinon, comparez seulement la fiscalité et les frais.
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
            {pct(H.tmiSortiePerHypothese)}, notre hypothèse de simulation. Si votre TMI à la retraite
            est égale à celle d'aujourd'hui, l'avantage du report d'impôt se réduit, sans
            disparaître totalement, car les gains sont taxés différemment des versements. Le calcul
            complet figure dans{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a>.
          </p>

          <h3>Étape 3 : ce qui convient selon le nombre d'années devant vous</h3>
          <Tableau
            legende="Les quatre placements selon le nombre d'années avant le besoin de l'argent (repères généraux)."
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
            Ce calcul suppose le même gain partout, alors qu'un euro de gain au PEA et un euro de loyer
            de SCPI n'ont pas la même probabilité. Il laisse aussi de côté les frais, qui peuvent
            annuler une différence fiscale. Le détail légal figure dans les fiches de{" "}
            <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" target="_blank" rel="noopener noreferrer">
              service-public.gouv.fr sur l'assurance-vie
            </a>{" "}
            et du <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F2385" target="_blank" rel="noopener noreferrer">PEA</a>.
          </p>

          <h2 id="cas">Quatre cas chiffrés</h2>
          <Reponse>
            La même méthode donne des répartitions très différentes chez un cadre à TMI
            de {pct(cCadre.tmi)}, un fonctionnaire, un salarié en couple qui veut transmettre et un
            salarié proche de la retraite. Ces quatre profils sont inventés pour l'exemple. Leurs
            montants illustrent un raisonnement et ne constituent ni une projection ni une
            recommandation.
          </Reponse>
          <p>
            Nous retenons un rendement brut de {pct(H.tauxBrutPct)} par an et des frais de{" "}
            {pct(H.fraisPct)}, soit {pct(net)} net, identiques pour le PER, l'assurance-vie et le PEA
            afin d'isoler l'effet de la fiscalité et de la disponibilité. Les capitaux sont calculés
            avant fiscalité de sortie et avant inflation. Départ à {cCadre.ageDepart} ans dans les
            quatre cas.
          </p>
          <Tableau
            legende="Quatre profils fictifs. Répartition donnée à titre d'illustration, non recommandée."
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
            revenu net imposable, formule salarié). L'économie d'impôt annuelle est de{" "}
            {euros(cCadre.economie)}. Le PER reçoit {cCadre.partPer} % de l'effort parce que la
            déduction a beaucoup de valeur à cette tranche ; l'argent placé en assurance-vie et sur
            le PEA reste accessible.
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
            ). Son épargne personnelle sert à combler l'écart restant. Capital estimé au total :{" "}
            {euros(cFonct.capital)} pour {euros(cFonct.verse)} versés.
          </p>
          <h3>Cas 3 · {cCouple.libelle}</h3>
          <p>
            TMI de {pct(cCouple.tmi)}, {euros(cCouple.mensuel)} par mois sur {cCouple.horizon} ans,
            avec un placement ponctuel de {euros(cCouple.scpiPrix)} en SCPI en direct. Après{" "}
            {pct(H.scpiFraisEntreePct)} de frais de souscription (milieu de la fourchette), la
            distribution brute hypothétique de {pct(H.scpiDistributionPct)} représente{" "}
            {euros(cCouple.scpiBrut)} par an, soit environ {euros(cCouple.scpiNet)} après impôt au
            barème et prélèvements sociaux. Ce revenu n'est pas garanti. L'assurance-vie reçoit{" "}
            {cCouple.partAv} % de l'effort mensuel, car le couple souhaite transmettre.
          </p>
          <h3>Cas 4 · {cProche.libelle}</h3>
          <p>
            TMI de {pct(cProche.tmi)}, {euros(cProche.mensuel)} par mois sur {cProche.horizon} ans,
            plus {euros(cProche.capitalInitial.av)} déjà placés en assurance-vie. Le départ étant proche, le PEA reçoit peu ({cProche.partPea} %), car l'exonération
            demande {dureePea} ans. Le capital estimé atteint {euros(cProche.capital)}, dont{" "}
            {euros(cProche.parEnv.av)} sur l'assurance-vie. Ce contrat a déjà de l'ancienneté :
            mieux vaut le garder ouvert. Pour récupérer ce capital, voir{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>.
          </p>
          <p>
            Testez vos propres chiffres dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>, ou voyons-les ensemble lors
            d'un <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <h2 id="scenarios">Que change l'hypothèse de rendement ?</h2>
          <Reponse>
            Elle pèse lourd. Dans le cas 1, le capital estimé passe de {euros(sens[0].capital)} à{" "}
            {euros(sens[sens.length - 1].capital)} quand le rendement brut passe de{" "}
            {pct(sens[0].r)} à {pct(sens[sens.length - 1].r)}. Ces scénarios montrent le poids
            de l'hypothèse retenue. Ils n'annoncent rien, et le résultat réel peut sortir de cette
            fourchette.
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
            Choisir entre PER, assurance-vie et PEA joue sur l'impôt et la disponibilité. Le rendement
            des supports et les frais pèsent davantage sur le résultat final. Les rendements passés
            ne préjugent pas des rendements futurs, et vous pouvez perdre du capital sur les supports
            en unités de compte.
          </p>

          <h2 id="erreurs">Les erreurs à éviter</h2>
          <Reponse>
            La première est d'ouvrir un PER pour l'économie d'impôt en oubliant que l'argent sera
            bloqué. Viennent ensuite la comparaison des fiscalités sans les frais, la confusion entre
            SCPI et enveloppe fiscale, et l'habitude de copier la répartition d'un autre sans regarder
            si sa situation ressemble à la vôtre.
          </Reponse>
          <ul>
            <li>
              <strong>Chercher un gagnant.</strong> Le PER l'emporte à l'entrée, le PEA à la sortie
              sur les gains, l'assurance-vie sur la souplesse.
            </li>
            <li>
              <strong>Ignorer les frais.</strong> Un contrat bancaire à {pct(fraisBq.gestionAnnuelle.max)}{" "}
              de gestion et {pct(fraisBq.fraisSupports.max)} de frais de supports peut annuler un
              avantage fiscal ; voir{" "}
              <a href="/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation">notre grille de notation des critères</a>.
            </li>
            <li>
              <strong>Oublier que le PER est bloqué.</strong> L'argent n'est disponible qu'à la
              retraite, sauf cas limitatifs.
            </li>
            <li>
              <strong>Traiter la SCPI comme un PEA.</strong> C'est un support immobilier, avec des frais
              d'entrée de {pct(scpiE.min)} à {pct(scpiE.max)} et une revente qui peut prendre du
              temps. Voir <a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a>.
            </li>
            <li>
              <strong>Copier un de nos exemples.</strong> Votre régime obligatoire, ce que vous possédez
              déjà et votre famille changent la répartition. Voir aussi{" "}
              <a href="/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil">les façons de capitaliser selon le profil</a>.
            </li>
          </ul>

          <PourQui
            titrePour="Quand ce tableau vous aidera"
            titrePasPour="Quand il ne suffit pas"
            pour={[
              "Vous hésitez entre plusieurs placements et voulez les comparer sur les mêmes critères.",
              "Votre TMI est élevée et votre horizon dépasse dix ans.",
              "Vous voulez répartir un effort mensuel entre disponibilité et déduction.",
            ]}
            pasPour={[
              "Vous n'avez pas de réserve de précaution : commencez par là.",
              "Vous êtes entrepreneur, expatrié, ou votre patrimoine immobilier est important : il faut un examen au cas par cas.",
              "Vous attendez un classement de contrats : nous comparons ici des catégories.",
            ]}
          />

          <h3>À vérifier avant de choisir</h3>
          <ul>
            <li>Réserve de précaution constituée (repère de trois à six mois de dépenses).</li>
            <li>TMI actuelle connue, TMI à la retraite estimée.</li>
            <li>Plafond de déduction du PER vérifié sur l'avis d'impôt.</li>
            <li>Frais totaux (entrée, gestion, supports) relevés pour chaque contrat.</li>
            <li>Besoin de liquidité avant la retraite chiffré.</li>
            <li>Clause bénéficiaire de l'assurance-vie relue.</li>
          </ul>

          <ARetenir
            points={[
              `Des quatre, seul le PER offre une déduction à l'entrée ; sa valeur dépend de la TMI (${euros(part(unitaire, FISCALITE.tmiOptions[3]))} pour ${euros(unitaire)} versés à ${pct(FISCALITE.tmiOptions[3])}).`,
              `Les gains du PEA échappent à l'impôt sur le revenu après ${dureePea} ans ; l'assurance-vie bénéficie d'une fiscalité réduite après ${dureeAv} ans.`,
              "La SCPI peut verser des loyers, avec des frais d'entrée élevés et sans garantie sur le capital ni sur la revente.",
              "Les frais et le rendement des supports pèsent souvent plus que le choix entre PER, assurance-vie et PEA.",
            ]}
          />

          <h2 id="inconnu">Ce que nous ne savons pas</h2>
          <p>
            Personne ne peut vous dire quelle sera votre TMI à la retraite : elle dépend de votre
            pension, du barème et de la loi de l'époque. La fiscalité peut changer en vingt ans et les
            rendements futurs sont inconnus. Relisez aussi les conditions générales de chaque
            contrat, car les frais varient beaucoup de l'un à l'autre.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Le plus souvent, il faut en combiner plusieurs. Une réserve disponible, un PER si
            votre TMI justifie la déduction, une assurance-vie pour l'argent à garder accessible ou à
            transmettre, un PEA pour les actions sur le long terme, et éventuellement des SCPI pour des
            revenus. Refaites le calcul avec vos propres chiffres avant de décider. Pour replacer ce
            choix parmi les autres étapes, lisez notre{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide de préparation de la retraite</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation : tous nos guides"],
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
              <strong>Note de conformité.</strong> Contenu général, sans conseil personnalisé ni recommandation de produit. Les exemples
              sont fictifs et leurs rendements sont des hypothèses de calcul. Vérifiez les barèmes sur
              les sources officielles avant de décider. Ce site est édité par EXP Capital, cabinet de conseil en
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
