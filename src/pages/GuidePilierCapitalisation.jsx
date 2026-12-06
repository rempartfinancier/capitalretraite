import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  EnBref,
  Sommaire,
  Reponse,
  Definition,
  ARetenir,
  PourQui,
  Tableau,
  FaqSection,
  Sources,
  LiensConnexes,
  ConventionCalcul,
} from "../components/Contenu.jsx";
import {
  V5_MAJ,
  V5_COR,
  V5_LOI,
  V5_FRANCE,
  V5_PAYS,
  V5_RISQUES,
  V5_SCENARIOS,
  V5_PILIER_ILLUSTRATION,
  FRAIS_TYPES,
  FISCALITE,
  PER_PLAFOND,
  AV_RACHAT,
  ENVELOPPES_NOV2026,
  DECUMULATION,
  RENTE_VIAGERE,
  RETRAIT_CAPITAL,
  CONSEIL,
  euros,
  pct,
} from "../components/hypotheses.js";
import {
  capitalConstitue,
  capitalPourRente,
  versementPourCapital,
  renteDepuisCapital,
  tauxNetFrais,
  valeurReelle,
} from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/pilier.js";

// ---- Formats ----
const nb = (n) => n.toLocaleString("fr-FR");
const md = (n) => `${nb(n)} Md€`;
const env = (n) => euros(Math.round(n / 100) * 100); // montant arrondi à la centaine
const pts = (n) => nb(Math.abs(n));
const fourchette = ({ min, max }) => (min === max ? pct(min) : `${nb(min)} à ${pct(max)}`);

// ---- Scénarios (euros constants, rendements nets de frais et d'inflation) ----
const S = V5_SCENARIOS;
const P = V5_PILIER_ILLUSTRATION;
const SCENARIOS = [S.defavorable, S.median, S.favorable];
const rente = S.complementsMensuelsVisesEur[0]; // complément visé (€/mois, pouvoir d'achat actuel)
const renteHaute = S.complementsMensuelsVisesEur[1];
const anneesEpargne = S.ageDepart - P.ageExemple;
const cas = SCENARIOS.map((sc) => {
  const capital = capitalPourRente(rente, sc.rendementReelPct, S.dureeRetraiteAnnees);
  return {
    ...sc,
    capital,
    versement: versementPourCapital(capital, sc.rendementReelPct, anneesEpargne),
    capitalHaut: capitalPourRente(renteHaute, sc.rendementReelPct, S.dureeRetraiteAnnees),
  };
});
const casMedian = cas[1];
const parAge = S.ages.map((age) => ({
  age,
  annees: S.ageDepart - age,
  versement: versementPourCapital(casMedian.capital, S.median.rendementReelPct, S.ageDepart - age),
}));

// ---- Effet des frais sur 30 ans (nominal, rendement brut identique) ----
const vRef = S.versementMensuelRef;
const niveauxFrais = [
  ["faibles", S.fraisAnnuelsComparaisonPct.faibles],
  ["moyens", S.fraisAnnuelsComparaisonPct.moyens],
  ["élevés", S.fraisAnnuelsComparaisonPct.eleves],
].map(([libelle, frais]) => {
  const capital = capitalConstitue(vRef, tauxNetFrais(S.rendementBrutFraisPct, frais), P.dureeFraisAnnees);
  return { libelle, frais, capital, reel: valeurReelle(capital, S.inflationPct, P.dureeFraisAnnees) };
});
const totalVerse = vRef * 12 * P.dureeFraisAnnees;
const ecartFrais = niveauxFrais[0].capital - niveauxFrais[2].capital;
const partPerdue = (ecartFrais / niveauxFrais[0].capital) * 100;

// ---- Rente viagère ou retraits programmés (capital d'illustration) ----
const capitalDecaissement = RENTE_VIAGERE.capitalIllustratif;
const tauxConv = DECUMULATION.tauxConversionRente65.defaut;
const renteViagereMensuelle = (capitalDecaissement * tauxConv) / 100 / 12;
const retraitMensuel = renteDepuisCapital(capitalDecaissement, S.median.rendementReelPct, S.dureeRetraiteAnnees);
const renteErodee = valeurReelle(renteViagereMensuelle, S.inflationPct, P.horizonErosionRenteAnnees);

// ---- Repères divers ----
const pass = PER_PLAFOND.pass2025;
const plancherPer = (pass * PER_PLAFOND.tauxPlancherPass) / 100;
const plafondPer = (pass * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100;
const ps = FISCALITE.prelevementsSociaux;
const france = V5_PAYS.lignes.find((l) => l.pays === "France");
const pouvoirAchat1000 = valeurReelle(1000, S.inflationPct, S.dureeRetraiteAnnees);
const fraisInternetMin = FRAIS_TYPES.contratInternet.gestionAnnuelle.min + FRAIS_TYPES.contratInternet.fraisSupports.min;
const fraisInternetMax = FRAIS_TYPES.contratInternet.gestionAnnuelle.max + FRAIS_TYPES.contratInternet.fraisSupports.max;
const fraisBanqueMin = FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min + FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min;
const fraisBanqueMax = FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max + FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max;

const SOMMAIRE = [
  ["definition", "Qu'est-ce que la retraite par capitalisation ?"],
  ["fonctionnement", "Comment fonctionne-t-elle, de l'épargne à la rente ?"],
  ["repartition", "Quelle différence avec la retraite par répartition ?"],
  ["france", "Existe-t-elle en France ?"],
  ["enveloppes", "Quelles enveloppes pour capitaliser ?"],
  ["etranger", "Quels pays l'utilisent ?"],
  ["danger", "La répartition est-elle en danger ?"],
  ["avantages", "Quels avantages et quels inconvénients ?"],
  ["frais", `Que coûtent les frais sur ${P.dureeFraisAnnees} ans ?`],
  ["risques", "Quels sont les risques ?"],
  ["fiscalite", "Comment est-elle imposée ?"],
  ["combien", "Combien capitaliser ?"],
  ["pour-qui", "Pour qui est-ce adapté ?"],
  ["decider", "Comment décider en cinq questions ?"],
  ["erreurs", "Quelles erreurs éviter ?"],
  ["plan", "Comment s'y prendre, étape par étape ?"],
  ["ambiguites", "« Capitalisation » : de quoi parle-t-on ?"],
  ["debat", "Que recouvre le débat public ?"],
  ["incertitudes", "Que ne savons-nous pas ?"],
  ["glossaire", "Glossaire"],
  ["faq", "Questions fréquentes"],
  ["synthese", "Notre analyse, en synthèse"],
  ["sources", "Sources officielles"],
];

export default function GuidePilierCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide de référence · retraite par capitalisation</span>
          <h1>Retraite par capitalisation : le guide complet</h1>
          <p className="sub">
            Définition, fonctionnement, place en France et à l'étranger, frais, risques, fiscalité
            et méthode. Publié le {V5_MAJ} · mis à jour le {V5_MAJ}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            Avec la capitalisation, votre complément de retraite vient de ce que vous avez mis de
            côté et fait fructifier, et non des cotisations des actifs du moment. En France, c'est
            un étage d'appoint : selon la DREES (édition 2026, données 2024), la retraite
            supplémentaire représente environ{" "}
            {pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations et{" "}
            {pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations de retraite. Le PER,
            son principal outil, totalise {md(V5_FRANCE.perEncoursMdEur)} d'encours fin 2025 selon
            la DG Trésor. Selon le COR (rapport de juin 2026), le système par répartition
            présenterait un besoin de financement de {pts(V5_COR.soldeProjetePtPib[2070])} points
            de PIB en 2070 dans le scénario de référence ; aucune projection officielle n'envisage
            sa disparition. Capitaliser expose à la perte en capital, à l'inflation et aux frais :
            sur {P.dureeFraisAnnees} ans, passer de {pct(S.fraisAnnuelsComparaisonPct.faibles)} à{" "}
            {pct(S.fraisAnnuelsComparaisonPct.eleves)} de frais annuels ({pct(S.fraisAnnuelsComparaisonPct.eleves - S.fraisAnnuelsComparaisonPct.faibles)} d'écart) réduit le
            capital final d'environ {Math.round(partPerdue)} % dans cet exemple.
          </EnBref>

          <p>
            « Faut-il se constituer sa propre retraite par capitalisation, et si oui, avec quoi
            et combien ? » C'est une question fréquente chez les épargnants de 35
            à 55 ans, surtout quand le sujet revient dans l'actualité. Prenons Claire, {P.ageExemple} ans,
            salariée cadre, exemple illustratif sans lien avec un cas réel : elle a lu que « la
            retraite par répartition va disparaître », hésite entre un PER, une assurance-vie et
            un PEA, et ne sait pas si {euros(vRef)} ou {euros(rente)} par mois « suffisent ».
          </p>
          <p>
            Ce guide répond dans l'ordre, chaque thème renvoyant à un guide dédié. Les chiffres
            sont datés et sourcés ; les exemples sont des illustrations sur hypothèses affichées,
            jamais des promesses.
          </p>

          <Sommaire items={SOMMAIRE} />

          {/* ------------------------------------------------------------ */}
          <h2 id="definition">Qu'est-ce que la retraite par capitalisation ?</h2>
          <Reponse>
            Dans un système par capitalisation, vos versements, seuls ou avec votre employeur, sont
            placés sur un compte à votre nom ou dans un fonds collectif. Votre retraite dépend des
            sommes versées, de leur rendement net de frais et de la durée, et non des cotisations
            des actifs du moment. Le capital est servi en rente, en une fois ou par retraits.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            organisation où chaque personne finance sa pension avec ses propres versements,
            investis pendant sa carrière sur un compte individuel ou collectif. Le montant final
            n'est pas défini à l'avance : il dépend des sommes versées, de la durée, du rendement
            des placements, des frais et de la fiscalité.
          </Definition>
          <p>
            Le mot « capitalisation » renvoie à l'idée que les intérêts, dividendes et loyers
            produits par les placements sont réinvestis et produisent à leur tour des revenus :
            ce sont les intérêts composés. Plus la durée est longue, plus cet effet pèse dans le
            capital final, dans un sens comme dans l'autre, car les frais se composent eux aussi.
          </p>
          <p>
            La capitalisation peut prendre plusieurs formes. Elle peut être <strong>individuelle
            et facultative</strong> (un PER ouvert de sa propre initiative, une assurance-vie),{" "}
            <strong>collective et d'entreprise</strong> (un PER collectif ou obligatoire mis en
            place par l'employeur), ou <strong>collective et obligatoire</strong> pour toute une
            population, comme le régime additionnel des fonctionnaires (RAFP) en France ou les
            fonds de pension professionnels de plusieurs pays du nord de l'Europe. Elle peut
            garantir un montant de rente à l'avance (régime à prestations définies) ou seulement
            le montant des versements (régime à cotisations définies), ce dernier cas laissant le
            risque de marché à l'épargnant.
          </p>
          <p>
            En anglais, on parle de <em>funded pension</em> (pension financée par un capital)
            par opposition à <em>pay-as-you-go</em>, qui désigne la répartition. Un « fonds de
            pension » est l'organisme qui collecte et place ces sommes pour le compte des futurs
            retraités.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="fonctionnement">Comment fonctionne la retraite par capitalisation, de l'épargne à la rente ?</h2>
          <Reponse>
            Elle se déroule en deux temps. Pendant la phase d'accumulation, on verse régulièrement
            sur une enveloppe et les placements produisent des revenus réinvestis. Pendant la
            phase de décaissement, à partir de la retraite, on récupère le capital en une fois,
            par fractions, ou on le convertit en rente viagère versée jusqu'au décès.
          </Reponse>

          <h3>La phase d'accumulation : verser, placer, laisser le temps agir</h3>
          <p>
            Pendant 10 à 40 ans, l'épargnant (ou son employeur) verse sur une enveloppe (PER,
            assurance-vie, PEA, épargne salariale), investie sur des supports plus ou moins
            risqués : fonds en euros, fonds obligataires, fonds actions ou ETF, SCPI.
          </p>
          <ConventionCalcul />
          <p>
            Ordre de grandeur, sur hypothèses illustratives : {euros(vRef)} versés chaque mois
            pendant {S.dureeRetraiteAnnees} ans représentent {euros(vRef * 12 * S.dureeRetraiteAnnees)}{" "}
            de versements. Avec un rendement réel nul (le placement compense juste l'inflation), le
            capital vaut exactement ce montant en euros d'aujourd'hui ; avec{" "}
            {pct(S.median.rendementReelPct)} de rendement réel net, environ{" "}
            {env(capitalConstitue(vRef, S.median.rendementReelPct, S.dureeRetraiteAnnees))} ; avec{" "}
            {pct(S.favorable.rendementReelPct)}, environ{" "}
            {env(capitalConstitue(vRef, S.favorable.rendementReelPct, S.dureeRetraiteAnnees))}.
            L'écart vient entièrement des intérêts composés, et donc du rendement obtenu, qui
            n'est jamais garanti sur les supports dynamiques.
          </p>
          <p>
            La <strong>gestion pilotée à horizon</strong>, option par défaut du PER, réduit la part
            d'actions à l'approche du départ pour limiter l'effet d'un krach tardif. Elle a un coût
            et ne supprime pas le risque de perte.
          </p>

          <h3>La phase de décaissement : rente, capital ou retraits programmés</h3>
          <ul>
            <li>
              <strong>La sortie en capital</strong>, en une ou plusieurs fois : l'épargnant garde la
              maîtrise de son argent, mais doit en gérer lui-même la durée.
            </li>
            <li>
              <strong>Les retraits programmés</strong> (rachats partiels d'assurance-vie, retraits
              fractionnés d'un PER) : un revenu ajustable, tant que le capital dure.
            </li>
            <li>
              <strong>La rente viagère</strong> : l'assureur verse un revenu jusqu'au décès, quelle
              que soit la durée de vie, en échange de l'abandon du capital (sauf options de
              réversion ou d'annuités garanties, qui réduisent la rente).
            </li>
          </ul>

          <h3>Rente ou capital : un exemple chiffré</h3>
          <p>
            Exemple illustratif, sans lien avec un cas réel. Un capital de{" "}
            {euros(capitalDecaissement)} à {S.ageDepart} ans, converti en rente viagère à un taux de
            conversion de {pct(tauxConv)} (ordre de grandeur indicatif des barèmes d'assureurs,
            qui varie selon le contrat, l'âge et les options), donnerait environ{" "}
            {euros(renteViagereMensuelle)} par mois à vie. Le même capital, laissé placé à{" "}
            {pct(S.median.rendementReelPct)} de rendement réel et retiré par mensualités constantes
            sur {S.dureeRetraiteAnnees} ans, permet environ {euros(retraitMensuel)} par mois en euros
            constants, mais il est épuisé à {S.ageDepart + S.dureeRetraiteAnnees} ans.
          </p>
          <p>
            Les deux chiffres ne se comparent pas directement. La rente viagère protège contre le
            risque de vivre très longtemps, mais elle est souvent peu ou pas revalorisée : avec une
            inflation de {pct(S.inflationPct)} par an, une rente fixe de{" "}
            {euros(renteViagereMensuelle)} n'a plus que le pouvoir d'achat d'environ{" "}
            {euros(renteErodee)} au bout de {P.horizonErosionRenteAnnees} ans. Les retraits
            programmés laissent le capital transmissible et ajustable, mais exposent au risque de
            l'épuiser trop tôt ou de subir une baisse des marchés au mauvais moment. Pour aller
            plus loin, lisez notre comparaison{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>{" "}
            et le guide{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">calcul d'une rente viagère et taux de conversion</a>.
          </p>

          <ARetenir
            points={[
              "Deux phases : l'accumulation (verser et placer) puis le décaissement (rente, capital ou retraits).",
              "Le résultat dépend du montant, de la durée, du rendement net de frais et de l'inflation, jamais garanti sur les supports dynamiques.",
              "La rente viagère couvre le risque de longévité ; les retraits programmés préservent la souplesse et la transmission.",
            ]}
          />

          {/* ------------------------------------------------------------ */}
          <h2 id="repartition">Quelle différence entre retraite par capitalisation et retraite par répartition ?</h2>
          <Reponse>
            En répartition, les cotisations des actifs d'une année financent immédiatement les
            pensions des retraités de la même année ; les droits sont calculés selon des règles
            légales. En capitalisation, chacun accumule un capital placé qui financera sa propre
            retraite. La première dépend de l'emploi et de la démographie ; la seconde des marchés
            et des frais.
          </Reponse>
          <Definition terme="Retraite par répartition">
            mode de financement où les cotisations prélevées sur les revenus d'activité d'une année
            servent à payer, la même année, les pensions des retraités. Il repose sur un
            engagement entre générations, encadré par la loi. Le régime de base de la Sécurité
            sociale et l'Agirc-Arrco fonctionnent ainsi.
          </Definition>
          <Tableau
            legende="Répartition et capitalisation : les différences essentielles"
            colonnes={["Critère", "Retraite par répartition", "Retraite par capitalisation"]}
            lignes={[
              ["Qui paie les pensions ?", "Les actifs de la même année", "Le capital accumulé par chaque assuré"],
              ["De quoi dépend le montant ?", "Règles légales, durée de carrière, salaires, indexation", "Versements, durée, rendement, frais, fiscalité"],
              ["Principal risque", "Démographie, emploi, changements de règles", "Marchés, inflation, frais, changements fiscaux"],
              ["Droits individuels", "Droits définis par la loi, modifiables par la loi", "Compte ou contrat individuel, propriété de l'épargnant"],
              ["Transmission au décès", "Pension de réversion sous conditions", "Capital restant transmissible selon l'enveloppe et les options"],
              ["Place en France", "Socle obligatoire (base et complémentaire)", "Complément, facultatif sauf exceptions (RAFP, PER obligatoire)"],
            ]}
          />
          <p>
            Les deux systèmes dépendent de l'économie réelle : les salaires d'aujourd'hui paient
            les pensions par répartition, les profits, intérêts et loyers d'aujourd'hui rémunèrent
            le capital. « Quel est le système le plus rentable ? » n'a pas de réponse générale :
            cela dépend des périodes et du coût d'une éventuelle transition. Nous la traitons sans
            parti pris dans{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences, rendement et risques</a>.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="france">La retraite par capitalisation existe-t-elle en France ?</h2>
          <Reponse>
            Oui, mais comme complément. Les régimes obligatoires fonctionnent par répartition, à
            de rares exceptions près, dont le RAFP des fonctionnaires. Selon la DREES (édition 2026, données 2024), la
            retraite supplémentaire par capitalisation représente environ{" "}
            {pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations retraite et{" "}
            {pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations versées.
          </Reponse>
          <p>
            Le panorama annuel de la DREES (« Les retraités et les retraites », édition 2026)
            chiffre précisément ce poids. En 2024, les dispositifs de retraite supplémentaire ont
            collecté {md(V5_FRANCE.cotisationsSupplementairesMdEur2024)} de cotisations et versé{" "}
            {md(V5_FRANCE.prestationsSupplementairesMdEur2024)} de prestations. À titre de
            comparaison, les pensions de vieillesse et de survie représentaient{" "}
            {md(V5_FRANCE.depensesMdEur2024)} la même année, soit{" "}
            {pct(V5_FRANCE.depensesPibPct2024Drees)} du PIB dans le champ retenu par la DREES. La
            pension moyenne de droit direct atteignait {euros(V5_FRANCE.pensionMoyenneBrute)} bruts
            par mois fin 2024 pour les retraités résidant en France, tous régimes confondus.
          </p>
          <p>
            L'écart entre cotisations et prestations s'explique en partie par la jeunesse de la
            capitalisation française : les épargnants cotisent encore, et les prestations n'ont
            pas atteint leur régime de croisière. Le PER n'est commercialisé que depuis le{" "}
            {V5_FRANCE.perDateCommercialisation}.
          </p>

          <h3>Les principaux acteurs de la capitalisation en France</h3>
          <ul>
            <li>
              <strong>Le plan d'épargne retraite (PER)</strong> : {md(V5_FRANCE.perEncoursMdEur)}{" "}
              d'encours et {nb(V5_FRANCE.perTitulairesMillions)} millions de titulaires au 31
              décembre 2025 selon la DG Trésor (5 juin 2026), dont {md(V5_FRANCE.perIndividuelMdEur)}{" "}
              en PER individuel, {md(V5_FRANCE.perCollectifMdEur)} en PER collectif et{" "}
              {md(V5_FRANCE.perObligatoireMdEur)} en PER obligatoire d'entreprise.
            </li>
            <li>
              <strong>Le RAFP</strong> (retraite additionnelle de la fonction publique) : principal
              régime obligatoire par capitalisation, créé en {V5_FRANCE.rafpCreation}. Son actif net
              atteint {md(V5_FRANCE.rafpActifNetMdEur)} en valeur économique fin 2025 et{" "}
              {nb(V5_FRANCE.rafpAgentsCotisantsMillions)} millions d'agents y ont cotisé, selon son
              rapport annuel 2025. Son rendement annualisé depuis la création,{" "}
              {pct(V5_FRANCE.rafpRendementAnnualiseDepuisCreationPct)}, est une performance passée
              qui ne préjuge pas de l'avenir.
            </li>
            <li>
              <strong>Le Fonds de réserve pour les retraites (FRR)</strong> : réserve publique
              placée sur les marchés, dont l'actif net s'élève à {md(V5_FRANCE.frrActifNetMdEur)}{" "}
              fin 2025 selon son rapport annuel 2025. Il ne verse pas de pensions individuelles et
              n'ouvre aucun compte à votre nom.
            </li>
            <li>
              <strong>L'assurance-vie et le PEA</strong> : ce ne sont pas des produits « retraite »
              au sens légal, mais ils servent très souvent à préparer la retraite, avec plus de
              souplesse que le PER.
            </li>
          </ul>
          <p>
            Et l'Agirc-Arrco ? Contrairement à une idée répandue, la retraite complémentaire des
            salariés du privé fonctionne <strong>par répartition</strong>, avec un système de
            points. Elle dispose de réserves de précaution placées sur les marchés, mais elles
            servent à amortir les déséquilibres du régime, pas à alimenter des comptes
            individuels. Le détail de son calcul figure dans notre guide sur la{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco</a>.
          </p>
          <p>
            Est-elle obligatoire ? Pour la grande majorité des actifs, non (exceptions : RAFP, PER
            obligatoires d'entreprise). Le détail des dispositifs et de leurs limites est dans{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">retraite par capitalisation en France : quelles enveloppes ?</a>
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="enveloppes">Quelles enveloppes utiliser pour capitaliser en vue de la retraite ?</h2>
          <Reponse>
            Quatre familles dominent : le PER (déduction fiscale à l'entrée, argent bloqué jusqu'à
            la retraite sauf exceptions), l'assurance-vie (souplesse, fiscalité allégée après huit
            ans, transmission), le PEA (actions européennes, exonération d'impôt sur le revenu sur les gains après
            cinq ans) et l'épargne salariale. L'immobilier locatif ou les SCPI complètent souvent.
          </Reponse>
          <Tableau
            legende="Les enveloppes de la capitalisation retraite en France (repères, décembre 2026)"
            colonnes={["Enveloppe", "Atout principal", "Disponibilité", "Limite principale"]}
            lignes={[
              ["PER individuel", "Versements déductibles du revenu imposable, dans un plafond", "Bloqué jusqu'à la retraite, sauf cas de déblocage anticipé (dont résidence principale)", "Imposition à la sortie ; intérêt faible si le taux marginal d'imposition est bas"],
              ["PER d'entreprise (collectif, obligatoire)", "Abondement ou cotisations de l'employeur", "Bloqué jusqu'à la retraite, sauf exceptions", "Choix de supports limité ; dépend de l'employeur"],
              ["Assurance-vie", "Souplesse, fiscalité allégée après 8 ans, transmission", "Disponible à tout moment (rachat)", "Pas d'avantage à l'entrée ; frais variables selon les contrats"],
              ["PEA", "Gains exonérés d'impôt sur le revenu après 5 ans", "Retraits possibles sans clôture après 5 ans ; avant, un retrait entraîne en principe la clôture du plan (sauf exceptions) et l'imposition des gains", `Actions européennes ; plafond de versements de ${euros(ENVELOPPES_NOV2026.peaPlafondVersements)}`],
              ["Épargne salariale (PEE)", "Abondement de l'employeur, participation, intéressement", "Bloqué 5 ans en général, sauf cas de déblocage", "Fonds proposés par l'entreprise, parfois coûteux"],
              ["Immobilier locatif, SCPI", "Revenus réguliers, actif tangible", "Faible liquidité ; délai de revente", "Frais d'entrée élevés, gestion, fiscalité des loyers"],
            ]}
          />
          <p>
            Aucune enveloppe n'est « la meilleure » dans l'absolu. Le PER est surtout intéressant
            quand le taux marginal d'imposition est élevé pendant la vie active et devrait baisser
            à la retraite ; l'assurance-vie convient mieux à qui veut garder l'accès à son argent
            ou préparer une transmission ; le PEA est adapté à la part actions européennes à long
            terme, avec un risque de perte en capital. Notre comparatif{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie pour la retraite</a>{" "}
            détaille l'arbitrage le plus fréquent, et{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a> le second.
          </p>
          <p>
            Le statut compte aussi (RAFP du fonctionnaire, déduction de l'indépendant, PER
            obligatoire du cadre) : voir{" "}
            <a href="/guide/capitalisation-retraite-fonctionnaires-independants-cadres">capitaliser sa retraite selon son statut : fonctionnaires, indépendants, cadres</a>.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="etranger">Quels pays ont une retraite par capitalisation ?</h2>
          <Reponse>
            Presque tous les pays de l'OCDE combinent répartition et capitalisation, dans des
            proportions très variables. Selon l'OCDE (Pensions at a Glance 2025), les actifs de
            retraite dépassent le PIB dans huit pays de l'OCDE, dont le Danemark, les Pays-Bas, l'Australie et la
            Suède, contre {pct(france.actifsPibPct)} du PIB en France, où la répartition domine.
          </Reponse>
          <p>
            Lecture : les actifs de retraite sont ceux des fonds de pension et autres prestataires
            de retraite, fin 2024 ou dernière année disponible, hors réserves publiques. Ils
            atteignent {pct(V5_PAYS.lignes[0].actifsPibPct)} du PIB au Danemark et{" "}
            {pct(V5_PAYS.lignes[1].actifsPibPct)} aux Pays-Bas, contre {pct(france.actifsPibPct)} en
            France ({pct(V5_PAYS.reservesPubliquesFrancePibPct)} avec les réserves publiques). L'ensemble de la
            zone OCDE atteint {pct(V5_PAYS.moyenneOcdeActifsPibPct)} du PIB : c'est un agrégat
            (actifs totaux rapportés à la somme des PIB), tiré par les États-Unis, et non la
            situation d'un pays moyen. Les taux de remplacement nets de l'OCDE (carrière complète au
            salaire moyen, régimes obligatoires) ne sont pas strictement comparables d'un pays à
            l'autre. Le tableau des huit pays est dans{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">retraite par capitalisation à l'étranger : pays et enseignements</a>.
          </p>
          <p>
            Trois enseignements prudents ressortent. D'abord, un stock élevé de capitalisation ne
            garantit pas un taux de remplacement élevé : le Royaume-Uni et l'Australie ont des
            actifs importants et un taux inférieur à celui de la France. Ensuite, dans les pays où
            la capitalisation pèse lourd, elle est souvent <strong>collective et obligatoire ou
            quasi obligatoire</strong> (fonds professionnels au Danemark et aux Pays-Bas,
            cotisation employeur obligatoire de {pct(V5_PAYS.australieSuperGuaranteePct)} en
            Australie, affiliation automatique au Royaume-Uni avec un minimum de{" "}
            {pct(V5_PAYS.royaumeUniAutoEnrolmentTotalPct)}). Enfin, ces systèmes évoluent : la Suède
            combine une pension en compte notionnel (répartition, {pct(V5_PAYS.suedeCotisationNotionnellePct)}{" "}
            de cotisation) et une part capitalisée ({pct(V5_PAYS.suedeCotisationPremiumPct)}),
            les Pays-Bas basculent vers des contrats à cotisations définies, le Chili a réformé
            son système en 2025 en ajoutant une cotisation employeur.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="danger">La retraite par répartition est-elle en danger ?</h2>
          <Reponse>
            Selon le COR (rapport de juin 2026), le système resterait en besoin de financement
            dans tous ses scénarios, de {pts(V5_COR.soldeProjete2070Variantes.productivite10)} à{" "}
            {pts(V5_COR.soldeProjete2070Variantes.productivite04)} points de PIB en 2070, et la
            pension moyenne baisserait par rapport aux revenus d'activité, à législation inchangée. Aucune projection
            officielle n'annonce sa disparition : le système peut s'ajuster par plusieurs leviers.
          </Reponse>
          <p>
            Le Conseil d'orientation des retraites publie chaque année, en juin, des projections à
            50 ans. Dans son rapport de juin 2026, le solde du système s'établit à{" "}
            {nb(V5_COR.soldeSysteme2025MdEur)} Md€ en 2025, soit {nb(V5_COR.soldeSysteme2025PtPib)}{" "}
            point de PIB. Dans le scénario de référence (productivité horaire de{" "}
            {pct(V5_COR.scenariosProductivite[1])} par an et hypothèses démographiques révisées), le
            besoin de financement atteindrait {pts(V5_COR.soldeProjetePtPib[2045])} point de PIB en
            2045 et {pts(V5_COR.soldeProjetePtPib[2070])} points en 2070.
          </p>
          <Tableau
            legende="Quelques indicateurs du COR, scénario de référence (rapport de juin 2026)"
            colonnes={["Indicateur", "Aujourd'hui", "2070"]}
            lignes={[
              ["Dépenses de retraite (% du PIB)", `${pct(V5_COR.depensesPibPct[2025])} (2025)`, pct(V5_COR.depensesPibPct[2070])],
              ["Ressources du système (% du PIB)", `${pct(V5_COR.ressourcesPibPct[2025])} (2025)`, pct(V5_COR.ressourcesPibPct[2070])],
              ["Rapport 20-64 ans / 65 ans et plus", `${nb(V5_COR.ratio20_64sur65plus[2025])} (2025)`, nb(V5_COR.ratio20_64sur65plus[2070])],
              ["Pension moyenne / revenu d'activité moyen", `${pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} (2025)`, pct(V5_COR.pensionRelativeRevenuActivitePct[2070])],
              ["Niveau de vie des retraités / ensemble de la population", `${pct(V5_COR.niveauDeVieRelatifRetraitesPct[2023])} (2023)`, pct(V5_COR.niveauDeVieRelatifRetraitesPct[2070])],
            ]}
          />
          <p>
            Deux précisions. Ces chiffres dépendent fortement des hypothèses : le déficit projeté
            en 2070 est passé de {pts(V5_COR.coR2025Solde2070PtPib)} point de PIB (rapport de 2025)
            à {pts(V5_COR.soldeProjetePtPib[2070])} points (rapport de 2026), surtout, selon le COR,
            à cause de la baisse de l'hypothèse de fécondité (1,45 au lieu de 1,8) et de nouvelles
            hypothèses de revalorisation du point Agirc-Arrco à partir de 2038. Et le COR raisonne
            à législation constante : il décrit ce qui se passerait si rien ne changeait, ce qui est
            peu probable sur un horizon de 50 ans, compte tenu des réformes passées (2010, 2014,
            2023, 2025).
          </p>
          <p>
            Côté législation, la loi de financement de la sécurité sociale pour 2026 (article{" "}
            {V5_LOI.lfss2026Article}) a suspendu temporairement la montée en charge du relèvement de
            l'âge légal prévu par la réforme de 2023 : l'âge légal est gelé à {V5_LOI.agelegalGele}. L'âge effectif moyen de départ était de{" "}
            {V5_LOI.ageEffectifFin2024} fin 2024 selon la DREES.
          </p>
          <p>
            Le système peut s'ajuster par plusieurs leviers (cotisations, âge de départ et durée
            d'assurance, indexation des pensions, autres ressources), dont le choix relève du débat
            public. Le COR projette, à législation constante, un rapport entre pension moyenne
            et revenu d'activité en baisse pour les générations futures ; d'où l'intérêt d'estimer
            sa propre pension avec notre guide{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension et son taux de remplacement</a>.
            L'analyse complète des scénarios est dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">la retraite par répartition est-elle en danger ? Ce que dit le COR</a>.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="avantages">Quels sont les avantages et les inconvénients de la retraite par capitalisation ?</h2>
          <Reponse>
            Ses avantages : un capital individuel et identifiable, un potentiel de rendement à long
            terme, une diversification face aux risques démographiques, des options de sortie et de
            transmission. Ses inconvénients : un résultat non garanti, l'exposition aux krachs et à
            l'inflation, des frais parfois élevés, un blocage fréquent et une dépendance aux règles
            fiscales.
          </Reponse>
          <h3>Les avantages, sans les exagérer</h3>
          <ul>
            <li>
              <strong>Un capital qui vous appartient</strong> : l'épargne figure sur un contrat à
              votre nom, avec une valeur consultable à tout moment.
            </li>
            <li>
              <strong>Une source de revenu différente de la répartition</strong> : elle dépend des
              marchés plutôt que du ratio entre actifs et retraités, ce qui diversifie les risques
              de votre retraite (sans les supprimer).
            </li>
            <li>
              <strong>Un effet du temps</strong> : sur 20 ou 30 ans, les revenus réinvestis peuvent
              peser lourd dans le capital final, si le rendement net est positif.
            </li>
            <li>
              <strong>De la souplesse et des leviers fiscaux</strong> : sortie en capital, retraits
              ou rente ; déduction PER, fiscalité allégée de l'assurance-vie, exonération du PEA.
            </li>
            <li>
              <strong>Une transmission possible</strong> du capital non consommé, selon
              l'enveloppe et les options.
            </li>
          </ul>
          <h3>Les inconvénients, dits clairement</h3>
          <ul>
            <li>
              <strong>Rien n'est garanti</strong>, sauf le capital investi sur les fonds en euros
              (garantie donnée par l'assureur, éventuellement nette des frais de gestion, et dépendante
              de sa solidité financière), dont le rendement est limité et peut être inférieur à
              l'inflation. Le capital investi en actions peut baisser fortement, y compris juste
              avant la retraite.
            </li>
            <li>
              <strong>L'inflation</strong> réduit le pouvoir d'achat du capital et des rentes non
              revalorisées : selon l'INSEE, les prix ont augmenté de {pct(V5_RISQUES.inflationAnnuelleFrancePct[2022])}{" "}
              en 2022 et de {pct(V5_RISQUES.inflationAnnuelleFrancePct[2023])} en 2023.
            </li>
            <li>
              <strong>Les frais</strong>, souvent peu visibles, se cumulent sur toute la durée
              (voir la section suivante).
            </li>
            <li>
              <strong>Le blocage</strong> : l'argent d'un PER n'est disponible qu'à la retraite,
              sauf cas de déblocage anticipé limités.
            </li>
            <li>
              <strong>Le risque de règles</strong> : la fiscalité de l'épargne change régulièrement,
              comme l'a montré la hausse des prélèvements sociaux à {pct(ps.per)} sur plusieurs
              revenus du capital au 1er janvier 2026.
            </li>
            <li>
              <strong>Une inégalité d'accès</strong> : seuls ceux qui peuvent épargner en
              profitent, et l'avantage fiscal du PER croît avec le taux d'imposition.
            </li>
          </ul>
          <p>
            Pour un épargnant, l'enjeu est de savoir si les avantages l'emportent dans sa
            situation, compte tenu de son horizon, de sa fiscalité et de sa tolérance au risque.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="frais">Combien coûtent les frais d'une retraite par capitalisation sur 30 ans ?</h2>
          <Reponse>
            Les frais annuels varient d'environ {fourchette({ min: fraisInternetMin, max: fraisInternetMax })}{" "}
            sur un contrat en ligne investi en ETF à {fourchette({ min: fraisBanqueMin, max: fraisBanqueMax })}{" "}
            sur un contrat bancaire traditionnel avec des fonds maison, selon nos ordres de
            grandeur. Sur {P.dureeFraisAnnees} ans, un écart de frais de{" "}
            {pct(niveauxFrais[2].frais - niveauxFrais[0].frais)} par an ({pct(niveauxFrais[0].frais)} contre{" "}
            {pct(niveauxFrais[2].frais)}) réduit le capital final d'environ {Math.round(partPerdue)} %
            dans l'exemple ci-dessous, à versements et rendement brut identiques.
          </Reponse>
          <p>
            Les frais d'une retraite par capitalisation s'empilent : frais sur versements, frais de
            gestion annuels du contrat, frais courants des supports (fonds, ETF), surcoût d'une
            gestion pilotée, frais d'arbitrage. Voici les ordres de grandeur constatés, à vérifier
            contrat par contrat.
          </p>
          <Tableau
            legende="Frais usuels de la capitalisation retraite (ordres de grandeur, par an sauf mention)"
            colonnes={["Poste de frais", "Contrat en ligne (ETF)", "Contrat bancaire traditionnel"]}
            lignes={[
              ["Frais sur versements", fourchette(FRAIS_TYPES.contratInternet.entree), fourchette(FRAIS_TYPES.contratBancaireTraditionnel.entree)],
              ["Frais de gestion du contrat", fourchette(FRAIS_TYPES.contratInternet.gestionAnnuelle), fourchette(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle)],
              ["Frais courants des supports", fourchette(FRAIS_TYPES.contratInternet.fraisSupports), fourchette(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports)],
              ["Frais d'arbitrage", fourchette(FRAIS_TYPES.contratInternet.arbitrage), fourchette(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage)],
              ["Surcoût d'une gestion pilotée", fourchette(FRAIS_TYPES.gestionPiloteeSurcout), fourchette(FRAIS_TYPES.gestionPiloteeSurcout)],
            ]}
          />
          <p>
            Ordres de grandeur observés par l'auteur, non exhaustifs : certains contrats bancaires
            sont peu chargés et certains contrats en ligne coûteux ; ils ne comprennent pas
            l'éventuel service de conseil.
          </p>
          <h3>L'effet des frais : un calcul sur {P.dureeFraisAnnees} ans</h3>
          <p>
            Exemple illustratif, sans lien avec un cas réel. Hypothèses : {euros(vRef)} versés
            chaque mois pendant {P.dureeFraisAnnees} ans, versement non revalorisé (soit {euros(totalVerse)} au total), un
            rendement brut de {pct(S.rendementBrutFraisPct)} par an avant frais, identique dans les
            trois cas, et trois niveaux de frais annuels totaux. Montants en euros courants, puis
            convertis en pouvoir d'achat d'aujourd'hui avec une inflation de {pct(S.inflationPct)}{" "}
            par an. Le rendement net est approché en soustrayant simplement les frais du rendement brut. Les frais sur versements ne sont pas inclus, ce qui avantage les contrats qui
            en prélèvent.
          </p>
          <Tableau
            legende={`Capital après ${P.dureeFraisAnnees} ans selon les frais annuels (illustration)`}
            colonnes={["Frais annuels", "Capital final (euros courants)", "En pouvoir d'achat d'aujourd'hui"]}
            lignes={niveauxFrais.map((n) => [`${pct(n.frais)} (${n.libelle})`, env(n.capital), env(n.reel)])}
          />
          <p>
            Entre {pct(niveauxFrais[0].frais)} et {pct(niveauxFrais[2].frais)} de frais annuels,
            l'écart atteint environ {env(ecartFrais)}, soit {Math.round(partPerdue)} % du capital
            obtenu avec les frais les plus faibles. C'est souvent le paramètre sur lequel
            l'épargnant a le plus de prise. Les frais ne se jugent pas seuls pour autant : un
            contrat peu coûteux mais mal utilisé peut faire moins bien qu'un contrat plus cher
            bien suivi. Voir aussi{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a> et{" "}
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a>.
          </p>
          <h3>Seul, en gestion pilotée ou avec un conseiller : ce que cela change</h3>
          <p>
            Gérer seul un contrat en ligne coûte le moins cher, à condition d'avoir le temps et la
            discipline de ne pas vendre en panique. La gestion pilotée délègue moyennant un surcoût de{" "}
            {fourchette(FRAIS_TYPES.gestionPiloteeSurcout)} par an. Un conseiller en gestion de
            patrimoine (CGP) est rémunéré soit par une part des frais des contrats (rétrocessions,
            de l'ordre de {fourchette(CONSEIL.retrocessionAnnuelleTypique)} par an), soit par
            honoraires (de {euros(CONSEIL.honorairesBilanPatrimonial.min)} à{" "}
            {euros(CONSEIL.honorairesBilanPatrimonial.max)} pour un bilan patrimonial, selon nos
            ordres de grandeur). Son apport se mesure à ce qu'il évite (erreurs de fiscalité, de
            calendrier, d'enveloppe) et à la cohérence d'ensemble, pas à une promesse de
            surperformance. Le comparatif honnête est dans{" "}
            <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">conseiller ou gérer seul sa retraite</a>.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="risques">Quels sont les risques de la retraite par capitalisation ?</h2>
          <Reponse>
            Les principaux risques sont la perte en capital (krach), la séquence des rendements (une
            baisse juste avant ou après le départ), l'inflation, la longévité (vivre plus longtemps
            que son capital), les frais, et le changement de règles fiscales ou légales. Ils se
            réduisent par la durée, la diversification et le choix du mode de sortie.
          </Reponse>
          <ul>
            <li>
              <strong>Le risque de marché</strong> : les actions peuvent perdre une part importante
              de leur valeur en quelques mois ; plus l'horizon est court, plus ce risque pèse.
            </li>
            <li>
              <strong>Le risque de séquence</strong> : à rendement moyen identique, des pertes
              concentrées au début des retraits épuisent le capital plus vite que les mêmes pertes
              survenant plus tard. C'est la raison d'être de la désensibilisation progressive à
              l'approche du départ. La « règle des {pct(RETRAIT_CAPITAL.tauxRegle4Pct)} », souvent
              citée, est issue d'études historiques américaines et ne se transpose pas telle
              quelle.
            </li>
            <li>
              <strong>Le risque d'inflation</strong> : à {pct(S.inflationPct)} par an,{" "}
              {euros(1000)} n'ont plus que le pouvoir d'achat d'environ {euros(pouvoirAchat1000)}{" "}
              au bout de {S.dureeRetraiteAnnees} ans.
            </li>
            <li>
              <strong>Le risque de longévité</strong> : selon l'INSEE (bilan démographique 2025,
              espérance de vie du moment, provisoire), l'espérance de vie à 60 ans est de{" "}
              {nb(V5_RISQUES.esperanceVie60Femmes2025)} ans pour les femmes et de{" "}
              {nb(V5_RISQUES.esperanceVie60Hommes2025)} ans pour les hommes. C'est une moyenne qui
              ne tient pas compte des progrès futurs : une part importante des retraités vit plus
              longtemps.
            </li>
            <li>
              <strong>Le risque réglementaire</strong> : fiscalité, plafonds, conditions de sortie
              peuvent évoluer pendant les décennies d'épargne.
            </li>
          </ul>
          <p>
            Ces risques et les moyens de les réduire (diversification, horizon, allocation qui se
            sécurise, part de rente, réserve de liquidités) sont détaillés dans{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation : inflation, krach, longévité</a>.
            Pour la phase de retraite, notre guide{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois de son capital retraite</a>{" "}
            illustre l'effet de la séquence des rendements.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="fiscalite">Comment est imposée la retraite par capitalisation ?</h2>
          <Reponse>
            Tout dépend de l'enveloppe. Le PER offre une déduction à l'entrée, puis une imposition
            à la sortie. L'assurance-vie n'offre rien à l'entrée mais allège l'impôt sur les gains
            après huit ans. Passé cinq ans, le PEA ne supporte plus d'impôt sur le revenu sur les gains. Les
            prélèvements sociaux restent dus : {pct(ps.per)} ou {pct(ps.assuranceVie)} selon les
            cas.
          </Reponse>
          <ul>
            <li>
              <strong>PER</strong> : les versements volontaires sont déductibles du revenu
              imposable dans un plafond égal, pour un salarié, à {pct(PER_PLAFOND.tauxRevenusActivite)}{" "}
              des revenus d'activité de l'année précédente, retenus dans la limite de{" "}
              {PER_PLAFOND.multiplePassMaximum} fois le plafond annuel de la sécurité sociale, avec un
              plancher (pour les versements de 2026 : de {euros(plancherPer)} à {euros(plafondPer)}).
              À la sortie en capital, la part correspondant aux versements déduits est soumise au
              barème de l'impôt sur le revenu et les gains au prélèvement forfaitaire, avec des
              prélèvements sociaux de {pct(ps.per)} sur les gains. L'économie d'impôt dépend donc
              de l'écart entre le taux marginal d'imposition pendant l'activité et celui de la
              retraite.
            </li>
            <li>
              <strong>Assurance-vie</strong> : une fois le contrat âgé de {AV_RACHAT.dureeTauxReduitAnnees} ans, les
              gains rachetés chaque année échappent à l'impôt sur le revenu jusqu'à{" "}
              {euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule) ou{" "}
              {euros(FISCALITE.avAbattementAnnuelCouple)} (couple), puis sont taxés à{" "}
              {pct(FISCALITE.avTauxReduitApres8Ans)} tant que le total des primes nettes (tous
              contrats, par assuré) ne dépasse pas {euros(AV_RACHAT.seuilPrimesTauxReduit)} ; seule
              la part de gains de chaque rachat est imposée. Les prélèvements sociaux restent à {pct(ps.assuranceVie)}.
            </li>
            <li>
              <strong>PEA</strong> : passé {FISCALITE.peaExonerationIRApres} ans, le plan ne supporte
              plus d'impôt sur le revenu sur les gains ; seuls restent dus les prélèvements sociaux
              ({pct(ps.pea)}).
            </li>
          </ul>
          <p>
            Ces règles sont celles en vigueur au {V5_MAJ} et peuvent évoluer. La comparaison
            complète, à l'entrée, pendant la détention et à la sortie, avec exemples chiffrés, est
            dans{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">fiscalité de la retraite par capitalisation : PER, assurance-vie, PEA</a>.
            Pour la seule sortie du PER, voir{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de la sortie du PER</a>.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="combien">Combien faut-il capitaliser pour sa retraite ?</h2>
          <Reponse>
            Cela dépend du complément visé, de l'âge et du rendement réel. Exemple illustratif :
            pour {euros(rente)} de revenu en plus par mois pendant {S.dureeRetraiteAnnees} ans, en
            pouvoir d'achat actuel, une personne de {P.ageExemple} ans aurait à verser de{" "}
            {euros(cas[2].versement)} à {euros(cas[0].versement)} par mois jusqu'à{" "}
            {S.ageDepart} ans selon le scénario de rendement retenu.
          </Reponse>
          <p>
            Exemple illustratif, sans lien avec un cas réel. Reprenons Claire, {P.ageExemple} ans.
            Elle vise un complément de {euros(rente)} par mois, en euros d'aujourd'hui, de{" "}
            {S.ageDepart} à {S.ageDepart + S.dureeRetraiteAnnees} ans ({S.dureeRetraiteAnnees} ans de
            retraits), et dispose de {anneesEpargne} ans pour épargner. Les rendements sont exprimés
            nets de frais et d'inflation (« réels ») : {pct(S.defavorable.rendementReelPct)} dans le
            scénario défavorable, {pct(S.median.rendementReelPct)} dans le scénario médian,{" "}
            {pct(S.favorable.rendementReelPct)} dans le scénario favorable. Ce ne sont ni des
            prévisions ni des promesses, mais des repères de réflexion. Le scénario défavorable
            n'est pas un plancher : un rendement réel négatif reste possible, et le capital serait
            alors inférieur, en pouvoir d'achat, aux sommes versées. Le capital est supposé
            rester placé au même rendement pendant les retraits ; fiscalité non incluse.
          </p>
          <Tableau
            legende={`Capital et effort d'épargne pour ${euros(rente)} par mois pendant ${S.dureeRetraiteAnnees} ans (illustration, euros constants)`}
            colonnes={["Scénario", "Rendement réel net", `Capital nécessaire à ${S.ageDepart} ans`, `Versement mensuel dès ${P.ageExemple} ans`]}
            lignes={cas.map((c) => [c.libelle, pct(c.rendementReelPct), env(c.capital), euros(c.versement)])}
          />
          <p>
            Lecture : dans le scénario défavorable, sans rendement réel, il faut épargner chaque
            mois autant qu'on souhaite percevoir, pendant une durée équivalente. Dans le scénario
            favorable, les revenus du capital font une partie du travail. Pour viser{" "}
            {euros(renteHaute)} par mois, les montants sont à peu près doublés : de {env(cas[2].capitalHaut)} à{" "}
            {env(cas[0].capitalHaut)} de capital selon le scénario.
          </p>
          <p>
            L'âge de départ pèse autant que le rendement. Dans le scénario médian, le même objectif
            demande un versement mensuel très différent selon l'âge auquel on commence :
          </p>
          <Tableau
            legende={`Versement mensuel pour le même capital à ${S.ageDepart} ans, scénario médian (${pct(S.median.rendementReelPct)} réel)`}
            colonnes={["Âge de début", "Années d'épargne", "Versement mensuel"]}
            lignes={parAge.map((a) => [`${a.age} ans`, `${a.annees} ans`, euros(a.versement)])}
          />
          <p>
            Ces montants ne tiennent compte ni de l'épargne déjà constituée, ni de l'économie
            d'impôt éventuelle d'un PER, ni de la fiscalité de sortie. Les cas détaillés par âge et
            par revenu sont dans{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser pour sa retraite selon l'âge et le revenu</a>,
            et le calcul du capital cible dans{" "}
            <a href="/guide/capital-necessaire-completer-pension-retraite-65-ans">le capital nécessaire pour compléter sa pension</a>.
            Pour tester vos propres paramètres, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="pour-qui">Pour qui la retraite par capitalisation est-elle adaptée ?</h2>
          <Reponse>
            Elle convient surtout aux personnes qui disposent d'une épargne de précaution, d'un
            horizon d'au moins dix ans et d'une capacité d'épargne régulière, et qui anticipent une
            baisse de revenu à la retraite. Elle est moins adaptée en cas de dettes coûteuses,
            d'horizon court, ou de besoin probable de l'argent avant la retraite.
          </Reponse>
          <PourQui
            pour={[
              "Actifs de 30 à 55 ans qui anticipent un taux de remplacement inférieur à leurs besoins.",
              "Cadres et indépendants dont la pension couvrira une part plus faible de leur revenu d'activité.",
              "Contribuables à taux marginal d'imposition élevé, pour qui la déduction du PER a de la valeur.",
              "Épargnants déjà dotés d'une épargne de précaution et sans crédit à la consommation coûteux.",
            ]}
            pasPour={[
              "Ménages sans épargne de précaution ou avec des dettes à taux élevé à rembourser d'abord.",
              "Personnes qui auront probablement besoin de l'argent avant la retraite (projet, achat) : le PER bloque l'épargne.",
              "Non-imposables ou faiblement imposés, pour qui l'avantage fiscal du PER est faible ou nul.",
              "Épargnants proches du départ qui ne supportent aucune baisse de leur capital, sauf sur des supports prudents.",
            ]}
          />

          {/* ------------------------------------------------------------ */}
          <h2 id="decider">Comment décider ? Cinq questions à se poser</h2>
          <Reponse>
            Avant de choisir une enveloppe, cinq questions orientent la décision : connaître sa
            future pension, disposer d'une épargne de précaution, avoir un horizon suffisant,
            connaître son taux marginal d'imposition et savoir si l'on aura besoin de l'argent
            avant la retraite. Les réponses déterminent l'effort et le dosage entre enveloppes.
          </Reponse>
          <ol>
            <li>
              <strong>Connaissez-vous votre future pension ?</strong> Si non, commencez par là :
              relevé de carrière et estimation sur info-retraite.fr, puis notre guide{" "}
              <a href="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</a>.
              Sans ce chiffre, tout objectif d'épargne est approximatif.
            </li>
            <li>
              <strong>Avez-vous une épargne de précaution disponible ?</strong> Si non, constituez-la
              d'abord sur un support liquide : capitaliser pour la retraite avec de l'argent dont
              vous pourriez avoir besoin conduit à des retraits au mauvais moment.
            </li>
            <li>
              <strong>Votre horizon dépasse-t-il dix ans ?</strong> Si oui, une part d'actifs
              dynamiques peut se justifier ; si non, la priorité est la sécurisation, et l'effort
              d'épargne doit être plus élevé.
            </li>
            <li>
              <strong>Votre taux marginal d'imposition est-il élevé et baissera-t-il à la
              retraite ?</strong> Si oui, le PER mérite d'être étudié ; sinon, l'assurance-vie ou le
              PEA sont souvent plus simples.
            </li>
            <li>
              <strong>Aurez-vous besoin de cet argent avant la retraite ?</strong> Si c'est
              possible, privilégiez une enveloppe disponible (assurance-vie, PEA) plutôt qu'une
              enveloppe bloquée.
            </li>
          </ol>

          {/* ------------------------------------------------------------ */}
          <h2 id="erreurs">Quelles erreurs éviter avec la retraite par capitalisation ?</h2>
          <Reponse>
            Les erreurs les plus coûteuses sont connues : commencer trop tard, ignorer les frais,
            tout placer sur un PER sans besoin de déduction, vendre en pleine baisse, rester
            investi à 100 % en actions la veille du départ, oublier l'inflation et choisir la
            sortie (rente ou capital) sans comparer.
          </Reponse>
          <ol>
            <li>
              <strong>Attendre</strong> : à objectif identique, le tableau par âge montre que
              l'effort mensuel est {nb(Math.round((parAge[3].versement / parAge[0].versement) * 10) / 10)} fois plus
              élevé en commençant à {parAge[3].age} ans qu'à {parAge[0].age} ans dans notre
              illustration.
            </li>
            <li>
              <strong>Ignorer les frais</strong>, qui pèsent davantage que la plupart des choix de
              supports sur longue durée.
            </li>
            <li>
              <strong>Ouvrir un PER pour la seule réduction d'impôt</strong>, sans regarder la
              fiscalité de sortie ni le blocage.
            </li>
            <li>
              <strong>Raisonner en euros courants</strong> : dans notre illustration des frais, un
              capital de {env(niveauxFrais[1].capital)} dans {P.dureeFraisAnnees} ans ne vaut
              qu'environ {env(niveauxFrais[1].reel)} d'aujourd'hui.
            </li>
            <li>
              <strong>Vendre après un krach</strong>, ce qui transforme une baisse temporaire en
              perte définitive.
            </li>
            <li>
              <strong>Ne pas sécuriser à l'approche du départ</strong>, ou choisir la rente ou le
              capital par défaut, sans comparer montants, fiscalité et transmission.
            </li>
            <li>
              <strong>Tout miser sur une seule enveloppe ou un seul actif</strong>, alors que la
              diversification est la première protection.
            </li>
          </ol>

          {/* ------------------------------------------------------------ */}
          <h2 id="plan">Comment se constituer une retraite par capitalisation, étape par étape ?</h2>
          <Reponse>
            La démarche comporte quelques étapes : estimer sa pension, fixer un objectif de revenu,
            constituer une épargne de précaution, choisir les enveloppes selon sa fiscalité et ses
            besoins de disponibilité, définir une allocation qui se sécurise avec l'âge, puis
            suivre et ajuster chaque année, jusqu'au choix du mode de sortie.
          </Reponse>
          <ol>
            <li>
              <strong>Estimer sa pension</strong> par répartition (base et complémentaire) et son
              taux de remplacement.
            </li>
            <li>
              <strong>Fixer un objectif</strong> de revenu mensuel à la retraite, en euros
              d'aujourd'hui, et en déduire le complément à financer.
            </li>
            <li>
              <strong>Constituer l'épargne de précaution</strong> avant toute épargne bloquée.
            </li>
            <li>
              <strong>Choisir les enveloppes</strong> : PER si la déduction a de la valeur,
              assurance-vie et PEA pour la souplesse, épargne salariale si l'employeur abonde.
            </li>
            <li>
              <strong>Définir l'allocation</strong> : part d'actifs dynamiques selon l'horizon et
              la tolérance au risque, puis sécurisation progressive ; privilégier des supports aux
              frais maîtrisés.
            </li>
            <li>
              <strong>Suivre et ajuster</strong> une fois par an (versements, frais, allocation),
              puis préparer la sortie trois à cinq ans avant le départ : capital, retraits ou rente,
              et ordre de décaissement des enveloppes.
            </li>
          </ol>
          <p>
            Le plan détaillé, avec les arbitrages en couple, la place de l'immobilier et une
            check-list, est dans{" "}
            <a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">construire sa retraite par capitalisation : plan pas à pas</a>.
            Pour une vue plus large de la préparation, y compris les démarches de liquidation,
            voir aussi{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">préparer sa retraite : le guide complet</a>.
          </p>
          <ARetenir
            titre="Check-list avant de capitaliser"
            points={[
              "J'ai une estimation de ma pension (relevé de carrière et simulation).",
              "J'ai une épargne de précaution disponible.",
              "Je connais mon taux marginal d'imposition actuel et probable à la retraite.",
              "Je connais les frais totaux annuels de chaque contrat envisagé.",
              "J'ai prévu une sécurisation progressive à l'approche du départ.",
              "Je sais quelles sommes resteront disponibles avant la retraite.",
            ]}
          />

          {/* ------------------------------------------------------------ */}
          <h2 id="ambiguites">« Capitalisation » : de quoi parle-t-on exactement ?</h2>
          <Reponse>
            Le mot « capitalisation » désigne plusieurs choses sans rapport direct : un mode de
            financement des retraites, la capitalisation boursière d'une entreprise, un ETF dit
            « capitalisant », ou un contrat de capitalisation. La retraite par points et le compte
            notionnel, eux, relèvent de la répartition, malgré leurs comptes individuels.
          </Reponse>
          <ul>
            <li>
              <strong>ETF ou fonds « de capitalisation »</strong> : un fonds qui réinvestit ses
              dividendes au lieu de les distribuer. C'est une caractéristique d'un support, pas un
              système de retraite ; on peut d'ailleurs le détenir dans un PER, une assurance-vie ou
              un PEA.
            </li>
            <li>
              <strong>Contrat de capitalisation</strong> : un produit d'assurance proche de
              l'assurance-vie, mais sans bénéficiaire désigné en cas de décès ; il entre dans la
              succession et peut être donné. Il peut servir à préparer la retraite, mais n'est pas
              un « régime de retraite par capitalisation ».
            </li>
            <li>
              <strong>Retraite par points</strong> : un mode de calcul des droits (l'Agirc-Arrco
              en est l'exemple), où les cotisations achètent des points convertis en pension. Le
              financement reste par répartition.
            </li>
            <li>
              <strong>Compte notionnel</strong> : utilisé en Suède pour {pct(V5_PAYS.suedeCotisationNotionnellePct)}{" "}
              des {pct(V5_PAYS.suedeCotisationTotalPct)} de cotisation, il enregistre des droits sur
              un compte virtuel, mais l'argent finance les pensions en cours : c'est de la
              répartition.
            </li>
            <li>
              <strong>Fonds de pension et caisse de retraite</strong> : un fonds de pension place un
              capital pour financer des retraites (capitalisation) ; une caisse de retraite, en
              France, collecte des cotisations et verse des pensions, le plus souvent en
              répartition.
            </li>
          </ul>

          {/* ------------------------------------------------------------ */}
          <h2 id="debat">Que recouvre le débat public sur la retraite par capitalisation ?</h2>
          <Reponse>
            Le débat porte moins sur l'existence de la capitalisation, déjà présente en France, que
            sur sa place : obligatoire ou facultative, individuelle ou collective, financée par un
            effort supplémentaire ou par une partie des cotisations existantes, gérée par l'État ou
            par des acteurs privés. Chaque option comporte des coûts et des risques différents.
          </Reponse>
          <p>
            Le sujet revient régulièrement dans le débat public. Ce guide ne commente aucune proposition particulière : il
            présente les questions de conception que toute proposition doit trancher, et les
            arguments avancés de part et d'autre, sans les hiérarchiser.
          </p>
          <h3>Les questions de conception</h3>
          <ul>
            <li>
              <strong>Obligatoire ou facultative ?</strong> Une capitalisation obligatoire touche
              tout le monde, y compris ceux qui n'épargneraient pas spontanément ; une
              capitalisation facultative laisse le choix mais bénéficie surtout à ceux qui peuvent
              épargner.
            </li>
            <li>
              <strong>Individuelle ou collective ?</strong> Un compte individuel laisse le risque
              de marché à chacun ; un fonds collectif peut mutualiser une partie des risques entre
              générations, au prix de règles de partage parfois complexes.
            </li>
            <li>
              <strong>Effort supplémentaire ou redirection ?</strong> Si une part des cotisations
              actuelles était orientée vers des comptes capitalisés, les pensions en cours devraient
              continuer d'être financées : c'est la question de la transition, parfois appelée
              « double paiement ». Un effort supplémentaire évite ce problème, mais réduit le revenu
              disponible des actifs.
            </li>
            <li>
              <strong>Qui gère, à quel coût, avec quelle sortie ?</strong> Gestion publique (comme
              le FRR ou le RAFP) ou privée, frais, règles de placement, rente obligatoire ou
              capital libre, coût des avantages fiscaux.
            </li>
          </ul>
          <h3>Les arguments avancés</h3>
          <p>
            Les partisans d'une place accrue de la capitalisation mettent en avant la
            diversification des sources de financement, une moindre dépendance à la démographie, le
            financement des entreprises et la constitution d'un patrimoine par les salariés. Les critiques soulignent le transfert du
            risque de marché vers les ménages, le coût de la transition, les frais de gestion, les
            inégalités d'accès et le fait qu'un capital placé dépend lui aussi de la croissance et
            de la démographie. Le COR précise, de son côté, dans son rapport de juin 2026, que ses projections
            reposent sur l'hypothèse de structures de patrimoine inchangées. Aucune donnée disponible ne tranche ce
            débat à elle seule : il relève de choix collectifs.
          </p>

          {/* ------------------------------------------------------------ */}
          <h2 id="incertitudes">Que ne savons-nous pas encore ?</h2>
          <Reponse>
            Personne ne connaît les rendements des marchés des trente prochaines années, l'inflation
            future, ni les règles fiscales et de retraite qui s'appliqueront à la sortie. Les
            projections du COR changent d'une année sur l'autre avec leurs hypothèses. Toute
            stratégie doit donc rester robuste à plusieurs scénarios plutôt que parier sur un seul.
          </Reponse>
          <ul>
            <li>Les rendements futurs : les scénarios de ce guide ({pct(S.defavorable.rendementReelPct)}, {pct(S.median.rendementReelPct)} et {pct(S.favorable.rendementReelPct)} réels) sont des repères de réflexion, pas des prévisions.</li>
            <li>L'évolution de la législation : la suspension de la réforme de 2023 est temporaire, et les lois de financement de la sécurité sociale sont votées chaque année.</li>
            <li>La fiscalité de l'épargne, dont les taux de prélèvements sociaux ont déjà été modifiés en 2026.</li>
            <li>Votre propre parcours : carrière, revenus, santé, situation familiale, qui pèsent plus que tout scénario macroéconomique.</li>
          </ul>

          {/* ------------------------------------------------------------ */}
          <h2 id="glossaire">Glossaire de la retraite par capitalisation</h2>
          <Tableau
            colonnes={["Terme", "Définition courte"]}
            lignes={[
              ["Retraite par capitalisation", "Financement de sa retraite par un capital accumulé et placé pendant la vie active."],
              ["Retraite par répartition", "Financement des pensions d'une année par les cotisations des actifs de la même année."],
              ["Taux de remplacement", "Rapport entre la première pension et le dernier revenu d'activité (l'OCDE le calcule par rapport au salaire moyen de carrière)."],
              ["Cotisations définies", "Régime où seul le montant versé est connu ; la rente dépend des rendements obtenus."],
              ["Prestations définies", "Régime où le montant de la rente est fixé à l'avance ; le gestionnaire porte le risque."],
              ["Rente viagère", "Revenu versé jusqu'au décès en échange d'un capital."],
              ["Taux de conversion", "Pourcentage du capital versé chaque année sous forme de rente viagère."],
              ["Fonds en euros", "Support d'assurance dont le capital est garanti par l'assureur (selon les contrats, net des frais de gestion), au rendement limité."],
              ["Unités de compte", "Supports d'investissement (fonds, ETF, SCPI) sans garantie en capital."],
              ["Gestion pilotée à horizon", "Allocation qui réduit progressivement la part d'actifs risqués à l'approche de la retraite."],
              ["Fonds de pension", "Organisme qui collecte et place des sommes pour financer des retraites."],
              ["Décumulation", "Phase où l'on transforme son capital en revenus à la retraite."],
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La retraite par capitalisation n'est ni une solution miracle ni une menace : c'est un
            outil, déjà présent en France sous forme de complément, dont l'intérêt dépend de la
            situation de chacun. Dans toutes les projections du COR, la répartition reste le socle du
            système ; à législation constante, la pension moyenne baisserait par rapport aux revenus
            d'activité (de {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} en 2025 à{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070 dans le scénario de
            référence). Pour les actifs qui le peuvent, épargner en complément peut relever de la
            prudence, selon leur situation ; ce n'est pas l'anticipation d'une disparition.
          </p>
          <p>
            Les paramètres décisifs sont connus : commencer tôt, maîtriser les frais, choisir des
            enveloppes cohérentes avec sa fiscalité, sécuriser à l'approche du départ. Les
            rendements, eux, ne se maîtrisent pas : d'où le raisonnement en scénarios.
          </p>
          <p>
            Pour estimer un ordre de grandeur, commencez par le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Si vous souhaitez ensuite
            replacer ces chiffres dans votre situation (pension estimée, fiscalité, patrimoine
            existant), le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> sert à
            poser le cadre, sans engagement.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/capitalisation-ou-repartition-differences-risques", "Capitalisation ou répartition : différences, rendement, risques"],
              ["/guide/retraite-par-capitalisation-en-france-quelles-enveloppes", "Retraite par capitalisation en France : quelles enveloppes ?"],
              ["/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu", "Combien capitaliser pour sa retraite selon l'âge et le revenu"],
              ["/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas", "Construire sa retraite par capitalisation : plan pas à pas"],
              ["/guide/per-vs-assurance-vie-retraite", "PER ou assurance-vie pour la retraite"],
              ["/guide/preparer-sa-retraite-guide-complet", "Préparer sa retraite : le guide complet"],
            ]}
          />

          <Sources
            sources={pickSources(
              "cor2026",
              "cor2026Synthese",
              "cor2026Complet",
              "cor2025Synthese",
              "drees2026",
              "dgTresorPer",
              "frr2025",
              "rafp2025",
              "ocdePag2025",
              "ocdeOutlook2026",
              "inseeBilan2025",
              "inseeInflation",
              "lfss2026",
              "pensionsmyndigheten",
              "govukAutoEnrolment",
              "chiliReforme",
              "spPerDeduction",
              "spAvRachat",
              "spPea",
              "spPrelevementsSociaux",
              "infoRetraite",
              "amfEpargnants"
            )}
          />

          <div className="note">
            <p>
              Ce guide est une information générale et ne constitue pas un conseil personnalisé :
              il ne tient compte ni de votre situation, ni de vos objectifs, ni de votre tolérance
              au risque. Les chiffres macroéconomiques proviennent des sources citées, datées, et
              peuvent être révisés. Les exemples chiffrés sont des illustrations pédagogiques
              composites, sans lien avec un cas réel, calculées sur des hypothèses affichées qui ne
              préjugent pas des résultats futurs. Les règles fiscales citées sont celles en vigueur
              au {V5_MAJ} et peuvent évoluer. Le montant des frais, des rendements et des taux de
              conversion varie selon les contrats.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Faire le point sur votre retraite, chiffres en main." />
    </>
  );
}
