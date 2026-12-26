import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  ConventionCalcul,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Contenu.jsx";
import {
  FISCALITE,
  PER_PLAFOND,
  V5_COR,
  V5_FRANCE,
  V5_LOI,
  V5_SCENARIOS,
  V8_REFORMES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { capitalConstitue, capitalPourRente, versementPourCapital } from "../lib/capitalisation-calculs.js";
import { AGES, CALCULS_AGE, FAQ } from "../lib/vital-faq/age.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const AGE_DEP = V5_SCENARIOS.ageDepart;
const [PETIT, GRAND] = V5_SCENARIOS.complementsMensuelsVisesEur;
const INFL = V5_SCENARIOS.inflationPct;
const { effort, capitalCible, horizon } = CALCULS_AGE;
const MAJ = V8_REFORMES.maj;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });

const cible = (c, s) => capitalCible(c, s);
const lignesEffort = AGES.map((age) => [
  `${age} ans`,
  `${horizon(age)} ans`,
  euros(effort(age, PETIT, M)),
  euros(effort(age, GRAND, M)),
  euros(effort(age, GRAND, M) * 12 * horizon(age)),
]);
const lignesScenarios = AGES.map((age) => [
  `${age} ans`,
  euros(effort(age, GRAND, D)),
  euros(effort(age, GRAND, M)),
  euros(effort(age, GRAND, F)),
]);

// Exemple chiffré : 40 ans, complément visé de PETIT par mois, scénario médian.
const AGE_EX = V5_SCENARIOS.ages[1];
const HOR_EX = horizon(AGE_EX);
const CIBLE_EX = cible(PETIT, M);
const VERS_EX = versementPourCapital(CIBLE_EX, M.rendementReelPct, HOR_EX);
const VERIF_EX = capitalConstitue(VERS_EX, M.rendementReelPct, HOR_EX);
const TOTAL_EX = VERS_EX * 12 * HOR_EX;
const GAIN_EX = VERIF_EX - TOTAL_EX;

// Reporter le départ d'un an à partir de 60 ans (complément GRAND, scénario médian).
const AGE_TARD = AGES[AGES.length - 1];
const effortDepart65 = effort(AGE_TARD, GRAND, M);
const capital66 = capitalPourRente(GRAND, M.rendementReelPct, DUREE - 1);
const effortDepart66 = versementPourCapital(capital66, M.rendementReelPct, AGE_DEP + 1 - AGE_TARD);

// Repères réglementaires lus dans hypotheses.js.
const PS = FISCALITE.prelevementsSociaux;
const plafondPerMax = (PER_PLAFOND.tauxRevenusActivite / 100) * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.pass2025;
const plafondPerMin = (PER_PLAFOND.tauxPlancherPass / 100) * PER_PLAFOND.pass2025;

const sources = pickSources(
  "cor2026Synthese",
  "drees2026Fiche",
  "dgTresorPer",
  "infoRetraite",
  "spPerDeduction",
  "spAvRachat",
  "spPea",
  "spPrelevementsSociaux",
  "spAgeDepart",
  "amfEpargnants"
);

export default function GuideVitalAge() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Retraite par capitalisation : que faire à 30, 40, 50, 60 ans ?</h1>
          <p className="sub">
            Publié le {MAJ} · mis à jour le {MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            plus vous commencez tôt, moins vous aurez à verser chaque mois, mais il n'y a pas d'âge « trop tard ». Dans notre
            exemple (rendement réel de {pct(M.rendementReelPct)}, départ à {AGE_DEP} ans, complément versé pendant{" "}
            {DUREE} ans, en euros constants), viser {euros(GRAND)} par mois demande environ {euros(effort(30, GRAND, M))}{" "}
            par mois dès 30 ans, {euros(effort(40, GRAND, M))} dès 40 ans, {euros(effort(50, GRAND, M))} dès 50 ans et{" "}
            {euros(effort(55, GRAND, M))} dès 55 ans. Selon le COR (rapport de juin 2026), la pension moyenne passerait de{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} du revenu d'activité moyen en 2025 à{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070 dans le scénario de référence. Autant
            chiffrer votre cas dès maintenant.
          </EnBref>

          <p>
            Ce que vous pouvez faire maintenant pour votre retraite dépend de vos revenus, et plus encore du temps qui vous
            reste avant le départ. Pour chaque tranche d'âge, vous trouverez ici l'effort à prévoir, les placements possibles
            et les erreurs à éviter. Cette page est la dernière de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>.
            Elle s'appuie sur des hypothèses affichées et ne constitue pas un
            conseil personnalisé. Pour un calcul selon l'âge et le revenu, voir aussi{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["horizon", "Pourquoi l'âge change-t-il l'effort à fournir ?"],
              ["effort", "Quel effort mensuel selon l'âge ?"],
              ["trente", "Que faire à 30 ans ?"],
              ["quarante", "Que faire à 40 ans ?"],
              ["cinquante", "Que faire à 50 ou 55 ans ?"],
              ["soixante", "Que faire à 60 ans et plus ?"],
              ["enveloppes", "Quels placements selon le temps restant ?"],
              ["exemple", "Exemple chiffré : un plan à 40 ans"],
              ["plan", "Que faire, dans quel ordre ?"],
              ["statut", "Et selon votre statut professionnel ?"],
              ["erreurs", "Erreurs fréquentes par tranche d'âge"],
              ["pour-qui", "Pour qui, pour qui moins ?"],
              ["checklist", "Liste de contrôle avant d'agir"],
              ["incertitudes", "Ce que personne ne peut prévoir"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Par où commencer ?"],
            ]}
          />

          <h2 id="horizon">Pourquoi l'âge change-t-il l'effort à fournir ?</h2>
          <Reponse>
            L'âge fixe l'horizon, c'est-à-dire le nombre d'années pendant lesquelles vous pouvez verser et laisser votre
            épargne placée. Avec un horizon long, chaque euro a plus de temps pour fructifier, sans garantie. Avec un horizon
            court, il faut verser davantage chaque mois pour viser le même complément.
          </Reponse>
          <Definition terme="Horizon">
            nombre d'années entre aujourd'hui et la date à laquelle on commencera à utiliser son épargne. Dans ce guide,
            l'horizon est égal à l'âge de départ retenu ({AGE_DEP} ans) moins l'âge actuel.
          </Definition>
          <p>
            Le départ à {AGE_DEP} ans est une hypothèse de travail. Selon le COR (rapport de juin 2026), l'âge conjoncturel
            moyen de départ était de {dec(V5_COR.ageDepartMoyen[2025])} ans en 2025 et serait de{" "}
            {dec(V5_COR.ageDepartMoyen.apres2040)} ans après 2040 dans le scénario de référence. Selon la DREES (édition
            2026), l'âge effectif de départ était de {V5_LOI.ageEffectifFin2024} fin 2024. Votre âge réel de départ dépendra
            de votre carrière et des règles applicables à votre génération : voir{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ, les trimestres et la durée d'assurance</a>.
          </p>
          <p>
            Commencer tôt réduit l'effort, parce que les intérêts cumulés pèsent davantage dans le capital final. Mais
            une épargne placée trente ans traverse forcément des périodes de baisse des marchés, d'inflation et de
            changements de règles. Vous n'y pouvez rien. Vous décidez en revanche du montant, de la régularité des
            versements, des frais que vous acceptez et de la répartition de votre épargne.
          </p>

          <h2 id="effort">Quel effort mensuel selon l'âge pour viser {euros(PETIT)} ou {euros(GRAND)} par mois ?</h2>
          <Reponse>
            Dans notre exemple (rendement réel de {pct(M.rendementReelPct)}, départ à {AGE_DEP} ans, complément versé{" "}
            {DUREE} ans), l'effort mensuel pour viser {euros(GRAND)} va d'environ {euros(effort(30, GRAND, M))} à 30 ans à{" "}
            {euros(effort(55, GRAND, M))} à 55 ans. Il augmente vite quand les années manquent, et dépend
            fortement du rendement réel obtenu, qui n'est jamais garanti.
          </Reponse>
          <p>
            Le tableau suivant donne, pour chaque âge, l'horizon et le versement mensuel constant qui permettrait de réunir, à
            {" "}{AGE_DEP} ans, le capital nécessaire pour verser le complément visé pendant {DUREE} ans. Les montants sont en
            euros constants (pouvoir d'achat d'aujourd'hui) et avant impôts. Nous supposons le même rendement réel
            pendant la constitution et pendant la retraite.
          </p>
          <Tableau
            legende={`Versement mensuel nécessaire, scénario médian (${pct(M.rendementReelPct)} réel par an). Exemple fictif.`}
            colonnes={[
              "Âge actuel",
              "Horizon",
              `Pour ${euros(PETIT)}/mois`,
              `Pour ${euros(GRAND)}/mois`,
              `Total versé pour ${euros(GRAND)}/mois`,
            ]}
            lignes={lignesEffort}
          />
          <p>
            Le capital à réunir à {AGE_DEP} ans pour verser {euros(PETIT)} par mois pendant {DUREE} ans est de{" "}
            {euros(cible(PETIT, M))} dans le scénario médian. Il est de {euros(cible(GRAND, M))} pour {euros(GRAND)}. Vous pouvez
            refaire le calcul dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Ces montants ne tiennent compte ni des impôts ni des frais
            au-delà de ceux déjà retranchés du rendement réel.
          </p>
          <p>
            L'âge compte plus que l'écart de rendement entre deux scénarios proches.
            À rendement réel identique, repousser le début de l'épargne de vingt ans (de {AGES[0]} à {AGES[2]} ans) multiplie
            l'effort par près de {dec(effort(AGES[2], GRAND, M) / effort(AGES[0], GRAND, M), 1)}. Le tableau suivant compare aussi les scénarios, de {pct(D.rendementReelPct)} (défavorable) à{" "}
            {pct(F.rendementReelPct)} (favorable) en rendement réel.
          </p>
          <Tableau
            legende={`Versement mensuel pour viser ${euros(GRAND)} par mois, selon le scénario de rendement réel (exemple, sans valeur de prévision)`}
            colonnes={[
              "Âge actuel",
              `Défavorable (${pct(D.rendementReelPct)})`,
              `Médian (${pct(M.rendementReelPct)})`,
              `Favorable (${pct(F.rendementReelPct)})`,
            ]}
            lignes={lignesScenarios}
          />
          <ARetenir
            points={[
              `Le temps compte le plus : dès ${AGES[0]} ans, ${euros(effort(AGES[0], GRAND, M))} par mois suffisent dans le scénario médian pour viser ${euros(GRAND)} ; dès ${AGES[3]} ans, il en faut ${euros(effort(AGES[3], GRAND, M))}.`,
              `Le rendement réel vient ensuite : à ${pct(D.rendementReelPct)}, l'effort à ${AGES[1]} ans est de ${euros(effort(AGES[1], GRAND, D))} par mois, contre ${euros(effort(AGES[1], GRAND, M))} à ${pct(M.rendementReelPct)}. Aucun rendement n'est garanti.`,
              "Ces montants sont en euros constants et avant impôts.",
            ]}
          />

          <h2 id="trente">Que faire à 30 ans ?</h2>
          <Reponse>
            Mettez en place un petit versement automatique sur un contrat peu chargé en frais, et constituez en parallèle une
            épargne de précaution. Vous avez plus de trente ans devant vous : la régularité et les frais comptent davantage
            que le montant. Profitez-en pour lire votre premier relevé de carrière.
          </Reponse>
          <p>
            À cet âge, la retraite paraît lointaine, et le logement, les études ou la famille passent avant. C'est
            normal. Pourtant, {euros(effort(30, PETIT, M))} par
            mois pendant {horizon(30)} ans permettent de viser, dans le scénario médian, un complément de {euros(PETIT)} par mois à partir
            de {AGE_DEP} ans, en euros constants.
          </p>
          <p>À cet âge, vous pouvez :</p>
          <ul>
            <li>commencer par un placement disponible (assurance-vie, PEA) avant de bloquer de l'argent sur un PER ;</li>
            <li>programmer un petit versement mensuel, que vous augmenterez avec vos revenus ;</li>
            <li>mettre de côté une épargne de précaution avant de vous engager sur une longue durée ;</li>
            <li>comparer les frais totaux, qui pèsent chaque année sur toute la durée ;</li>
            <li>consulter votre relevé sur info-retraite.fr pour voir si vos premiers emplois y figurent.</li>
          </ul>
          <p>
            Le PER peut attendre si vous risquez d'avoir besoin de cet argent : voir{" "}
            <a href="/guide/a-quel-age-commencer-per">à quel âge commencer un PER</a>.
          </p>

          <h2 id="quarante">Que faire à 40 ans ?</h2>
          <Reponse>
            À 40 ans, il reste environ {horizon(40)} ans avant {AGE_DEP} ans. C'est assez pour construire un complément
            significatif, mais chaque report augmente l'effort mensuel. Chiffrez l'écart avec votre pension
            attendue, choisissez un premier placement, puis augmentez vos versements avec vos revenus.
          </Reponse>
          <p>
            Les revenus augmentent souvent à cet âge, et les charges aussi. Dans notre exemple, le complément de{" "}
            {euros(PETIT)} par mois demande {euros(effort(40, PETIT, M))} par mois, celui de {euros(GRAND)} en demande{" "}
            {euros(effort(40, GRAND, M))}. Le calcul est détaillé plus bas. Voir aussi{" "}
            <a href="/guide/preparer-sa-retraite-a-40-ans">préparer sa retraite à 40 ans</a>.
          </p>
          <p>
            Le PER peut devenir intéressant si votre tranche d'imposition est élevée et si vous n'avez pas
            besoin de cet argent avant la retraite. La déduction à l'entrée se paie toutefois par une
            fiscalité à la sortie. Pour choisir, voir{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la tranche d'imposition</a>.
          </p>

          <h2 id="cinquante">Que faire à 50 ou 55 ans ?</h2>
          <Reponse>
            Il vous reste dix à quinze ans, et chaque année compte. Mesurez précisément l'écart avec votre pension attendue,
            décidez du complément dont vous avez vraiment besoin et augmentez vos versements. Commencez aussi à réfléchir à
            la part de votre épargne à sécuriser avant le départ.
          </Reponse>
          <p>
            À {AGES[2]} ans, viser {euros(GRAND)} par mois demande environ {euros(effort(50, GRAND, M))} par mois dans le
            scénario médian, et {euros(effort(50, PETIT, M))} pour {euros(PETIT)}. À {AGES[3]} ans, ces montants passent à{" "}
            {euros(effort(55, GRAND, M))} et {euros(effort(55, PETIT, M))}. Si ces sommes dépassent
            votre budget, versez ce que vous pouvez et combinez avec d'autres solutions : un complément plus modeste, un
            départ plus tardif, l'épargne que vous avez déjà, des revenus immobiliers.
          </p>
          <p>
            Une baisse de marché peu avant le départ, ce qu'on appelle le risque de séquence, devient votre principale menace : voir{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">que faire en cas de krach avant la retraite</a>. Les guides{" "}
            <a href="/guide/preparer-sa-retraite-a-50-ans">préparer sa retraite à 50 ans</a> et{" "}
            <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">fonds en euros ou unités de compte à 55 ans</a>{" "}
            détaillent ces choix. Pour contrôler d'abord vos droits, voir{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</a>.
          </p>

          <h2 id="soixante">Que faire à 60 ans et plus ?</h2>
          <Reponse>
            À 60 ans, il reste peu de temps pour compter sur le rendement. Le résultat dépend surtout de l'épargne que vous avez
            déjà, de votre âge de départ, du complément visé et de la façon de retirer. Sécurisez l'argent dont vous aurez
            bientôt besoin, chiffrez précisément et ne décidez rien dans la précipitation.
          </Reponse>
          <p>
            Dans notre exemple, viser {euros(GRAND)} par mois à partir de {AGE_DEP} ans demanderait environ{" "}
            {euros(effortDepart65)} par mois pendant {horizon(AGE_TARD)} ans, un montant que peu de ménages peuvent
            consacrer. Épargner reste utile avec un objectif réaliste :
            viser {euros(PETIT)} (environ {euros(effort(60, PETIT, M))} par mois), ou s'appuyer sur un capital déjà existant.
          </p>
          <p>
            Partir un an plus tard donne une année de versement en plus et une année de
            retraite en moins à financer. Dans notre exemple, repousser le départ de {AGE_DEP} à {AGE_DEP + 1} ans fait
            passer l'effort pour {euros(GRAND)} par mois de {euros(effortDepart65)} à {euros(effortDepart66)} par mois, hors
            effet sur la pension de base. Ce calcul ne tient pas compte des règles de décote ou de surcote, ni du
            cumul emploi-retraite : voir{" "}
            <a href="/guide/surcote-decote-retraite">surcote et décote</a> et{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul emploi-retraite</a>.
          </p>
          <p>
            L'assurance-vie peut encore servir à cet âge, puisque l'argent reste disponible : voir{" "}
            <a href="/guide/assurance-vie-a-60-ans-ou-a-la-retraite">assurance-vie à 60 ans ou à la retraite</a>. Pour ceux
            qui n'ont pas encore de PEA, voir{" "}
            <a href="/guide/ouvrir-un-pea-a-60-ans-ou-plus">ouvrir un PEA à 60 ans ou plus</a>. Pour la phase de retraits :{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>.
          </p>

          <h2 id="enveloppes">Quels placements selon le temps restant ?</h2>
          <Reponse>
            Si vous pouvez bloquer l'argent et que votre tranche d'imposition est élevée, regardez le PER. L'assurance-vie
            garde votre épargne disponible, et sa fiscalité s'allège après huit ans. Le PEA convient pour investir en
            actions au moins cinq ans. L'immobilier peut donner des revenus, mais se revend lentement.
          </Reponse>
          <p>
            Les règles du tableau sont
            celles connues au {MAJ} et peuvent changer. Pour un comparatif détaillé, voir{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">retraite par capitalisation en France : quelles enveloppes</a>{" "}
            et <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">sa fiscalité</a>.
          </p>
          <Tableau
            legende="PER, assurance-vie, PEA, immobilier : disponibilité, fiscalité et points d'attention"
            colonnes={["Placement", "Disponibilité", "Repère fiscal", "Point d'attention"]}
            lignes={[
              [
                "PER",
                "En principe bloqué jusqu'à la retraite, sauf cas de déblocage prévus par la loi",
                `Versements déductibles dans la limite de ${pct(PER_PLAFOND.tauxRevenusActivite)} des revenus d'activité (entre ${euros(plafondPerMin)} et ${euros(plafondPerMax)} pour les versements de 2026, selon le PASS 2025) ; versements effectués à partir de ${PER_PLAFOND.ageFinDeduction} ans non déductibles ; prélèvements sociaux de ${pct(PS.per)} sur les gains`,
                "L'avantage à l'entrée se paie à la sortie ; utile surtout si la tranche d'imposition baisse à la retraite",
              ],
              [
                "Assurance-vie",
                "Disponible à tout moment (rachats), avec conséquences fiscales",
                `Après 8 ans : taux réduit de ${pct(FISCALITE.avTauxReduitApres8Ans)} (versements inférieurs à 150 000 €) et abattement annuel de ${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule) sur les gains ; prélèvements sociaux de ${pct(PS.assuranceVie)}`,
                "Frais de gestion et d'unités de compte à comparer ; risque de perte en capital sur les unités de compte",
              ],
              [
                "PEA",
                "Disponible, mais un retrait avant 5 ans entraîne en principe la clôture du plan",
                `Exonération d'impôt sur le revenu des gains après ${FISCALITE.peaExonerationIRApres} ans ; prélèvements sociaux de ${pct(PS.pea)} sur les gains`,
                "Supports en actions : fortes variations possibles ; plafond de versements",
              ],
              [
                "Immobilier",
                "Peu liquide : vente longue et coûteuse",
                `Revenus fonciers : prélèvements sociaux de ${pct(PS.immobilier)} en plus de l'impôt sur le revenu`,
                "Concentration sur un bien, vacance, charges, endettement éventuel",
              ],
            ]}
          />
          <p>
            Selon la direction générale du Trésor (5 juin 2026), l'encours
            des PER atteignait {dec(V5_FRANCE.perEncoursMdEur)} milliards d'euros fin 2025 pour {dec(V5_FRANCE.perTitulairesMillions)}{" "}
            millions de titulaires. Selon la DREES (édition 2026), les cotisations de retraite supplémentaire
            (hors régimes de base et complémentaires obligatoires) représentaient environ {V5_FRANCE.partCotisationsSupplementairesPct} %
            de l'ensemble des cotisations de retraite en 2024. L'épargne personnelle complète donc
            la répartition, qui verse l'essentiel des pensions.
          </p>
          <p>
            On recommande souvent de réduire la part placée en actions à l'approche du départ, parce qu'une baisse
            laisserait peu de temps pour se refaire. Le bon rythme varie selon vos autres revenus et la baisse que vous
            pouvez supporter.
            Voir <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation</a>.
          </p>

          <h2 id="exemple">Exemple chiffré : à quoi ressemble un plan à 40 ans ?</h2>
          <Reponse>
            Une personne de 40 ans qui vise {euros(PETIT)} par mois à partir de {AGE_DEP} ans, pendant {DUREE} ans,
            doit verser environ {euros(VERS_EX)} par mois dans le scénario médian, soit {euros(TOTAL_EX)} au total.
            Le reste du capital viendrait des intérêts, qui ne sont pas garantis.
          </Reponse>
          <p>
            Dans cet exemple fictif, vous avez {AGE_EX} ans et partez à{" "}
            {AGE_DEP} ans (horizon de {HOR_EX} ans). Vous visez {euros(PETIT)} par mois en euros constants pendant{" "}
            {DUREE} ans. Le rendement réel est de {pct(M.rendementReelPct)} par an (après frais et inflation de {pct(INFL)}), les
            versements mensuels sont constants et le calcul est fait avant impôts.
          </p>
          <ol>
            <li>
              Capital à réunir à {AGE_DEP} ans pour verser {euros(PETIT)} par mois pendant {DUREE} ans à {pct(M.rendementReelPct)} :{" "}
              {euros(CIBLE_EX)}.
            </li>
            <li>
              Versement mensuel constant pendant {HOR_EX} ans pour atteindre ce capital : {euros(VERS_EX)} par mois.
            </li>
            <li>
              Vérification : {euros(VERS_EX)} versés chaque mois pendant {HOR_EX} ans à {pct(M.rendementReelPct)} donnent{" "}
              {euros(VERIF_EX)}.
            </li>
            <li>
              Total versé : {euros(TOTAL_EX)}. Le reste, soit {euros(GAIN_EX)}, vient des intérêts cumulés dans le scénario
              médian.
            </li>
            <li>
              À {pct(D.rendementReelPct)} de rendement réel, il faudrait {euros(effort(AGE_EX, PETIT, D))} par mois : le même
              objectif coûte plus de la moitié en plus.
            </li>
          </ol>
          <p>
            Pour remplacer ces hypothèses par les vôtres, utilisez le <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="plan">Que faire, dans quel ordre ?</h2>
          <Reponse>
            Procédez en six étapes : connaître vos droits, chiffrer l'écart, constituer une épargne de précaution,
            choisir un premier placement, programmer les versements, puis refaire le point chaque année. L'ordre est le même
            à tout âge. Seuls changent le montant et l'urgence.
          </Reponse>
          <ol>
            <li>
              <strong>Connaître vos droits.</strong> Consultez votre relevé sur{" "}
              <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>, relisez votre
              carrière et demandez une rectification en cas d'oubli. Voir aussi{" "}
              <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">droits à la retraite futurs : que vérifier</a>.
            </li>
            <li>
              <strong>Chiffrer l'écart.</strong> Comparez la pension estimée au niveau de vie visé, avec le{" "}
              <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">taux de remplacement</a> et la page{" "}
              <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension</a>.
            </li>
            <li>
              <strong>Constituer une épargne de précaution</strong> qui ne soit pas bloquée, pour ne pas être contraint de
              vendre au mauvais moment.
            </li>
            <li>
              <strong>Choisir un premier placement</strong> selon le temps restant, la fiscalité et la date de vos besoins (voir le
              tableau ci-dessus), en comparant les frais totaux.
            </li>
            <li>
              <strong>Programmer</strong> un versement mensuel et l'augmenter avec vos revenus.
            </li>
            <li>
              <strong>Refaire le point chaque année</strong> : montant, répartition, frais, règles fiscales, évolution des droits.
              Les règles changent, comme le montrent{" "}
              <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">les réformes depuis 1993</a>.
            </li>
          </ol>
          <p>
            Pour le déroulé complet, voir{" "}
            <a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">construire sa retraite par capitalisation pas à pas</a>{" "}
            et le <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>
          <p>
            Le montant à viser dépend aussi de l'inflation et de la durée de vie. Voir <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation, pension et capital</a>{" "}
            et <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">retraite longue : comment la financer</a>.
            Pour la place respective des deux systèmes, voir{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">répartition et capitalisation : quelle part</a>.
          </p>

          <h2 id="statut">Et selon votre statut professionnel ?</h2>
          <Reponse>
            Votre statut change vos droits à la retraite et les contrats auxquels vous avez accès. Un salarié peut avoir une
            épargne d'entreprise, un indépendant finance seul son complément. Nos guides pour les professions libérales, les
            indépendants et les salariés détaillent les régimes et les plafonds de chacun.
          </Reponse>
          <ul>
            <li>
              Médecins, avocats, architectes et autres professions réglementées : voir l'espace{" "}
              <a href="/professions-liberales">professions libérales</a>.
            </li>
            <li>
              Artisans, commerçants et chefs d'entreprise : voir l'espace <a href="/independants">indépendants</a>, et{" "}
              <a href="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</a>.
            </li>
            <li>
              Employés, cadres et agents : voir l'espace <a href="/salaries">salariés</a>.
            </li>
          </ul>
          <p>
            La page <a href="/retraite-par-capitalisation">retraite par capitalisation</a> rassemble tous nos guides sur ce
            thème.
          </p>

          <h2 id="erreurs">Quelles erreurs éviter selon l'âge ?</h2>
          <Reponse>
            À 30 ans, on repousse. À 40, on néglige les frais et l'épargne de précaution. À 50 et 55, on prend trop de risque pour
            rattraper le retard, et à 60, on décide dans la précipitation. À tout âge, la première erreur est de ne pas
            chiffrer son écart.
          </Reponse>
          <Tableau
            colonnes={["Tranche d'âge", "Erreur fréquente", "Que faire à la place"]}
            lignes={[
              ["30 ans", "Attendre « d'être mieux installé » ; choisir un contrat sans comparer les frais", "Démarrer petit, automatiser, vérifier les frais totaux"],
              ["40 ans", "Bloquer l'épargne sur un PER sans épargne de précaution ; empiler des contrats sans cohérence", "Garder de la disponibilité, simplifier, documenter l'objectif"],
              ["50 et 55 ans", "Prendre plus de risque pour compenser le retard ; ignorer le risque de séquence", "Ajuster montant, objectif et âge de départ avant de modifier le risque"],
              ["60 ans et plus", "Retirer ou convertir en rente sans comparer ; sous-estimer la durée de retraite", "Chiffrer avec la durée de vie probable, étaler les décisions"],
            ]}
          />
          <h3>Erreurs valables à tout âge</h3>
          <ul>
            <li>Confondre rendement passé et rendement futur : aucun résultat n'est garanti.</li>
            <li>Ignorer l'inflation : {euros(GRAND)} nominaux ne valent plus que {euros(GRAND / Math.pow(1 + INFL / 100, DUREE))} d'aujourd'hui après {DUREE} ans à {pct(INFL)} par an.</li>
            <li>Ne pas relire ses droits : une carrière incomplète dans le relevé peut changer la pension.</li>
            <li>Opposer répartition et capitalisation : elles se complètent, avec des risques différents.</li>
            <li>Tout miser sur un seul contrat, un seul bien ou un seul établissement.</li>
          </ul>

          <h2 id="pour-qui">Pour qui est-ce adapté, et pour qui l'est-ce moins ?</h2>
          <Reponse>
            Capitaliser convient si vous avez une marge dans votre budget, une épargne de précaution et si vous acceptez que
            le résultat varie. Ce n'est pas le bon moment si votre budget est déjà tendu, si vous aurez bientôt besoin de cet
            argent ou si vous cherchez un revenu garanti.
          </Reponse>
          <PourQui
            pour={[
              "Vous avez un revenu régulier, une épargne de précaution et au moins une dizaine d'années devant vous.",
              "Vous acceptez de voir la valeur de votre épargne varier, sans vendre dans la panique.",
              "Vous avez chiffré l'écart avec votre pension attendue et pouvez y consacrer un montant stable.",
            ]}
            pasPour={[
              "Votre budget ne laisse aucune marge, ou vous avez des dettes coûteuses à rembourser en priorité.",
              "Vous aurez besoin de cet argent à court terme : ne le bloquez pas sur un PER.",
              "Vous cherchez un revenu garanti : aucun scénario de ce guide n'en est un.",
            ]}
          />

          <h2 id="checklist">Liste de contrôle avant d'agir</h2>
          <Reponse>
            Avant de signer quoi que ce soit, relisez votre relevé de carrière, estimez l'écart à combler et mettez de côté
            une épargne de précaution. Regardez ensuite les frais totaux du contrat envisagé et demandez-vous quelle baisse
            vous pourriez supporter. S'il manque une réponse ci-dessous, commencez par là, seul ou avec un professionnel.
          </Reponse>
          <ul>
            <li>J'ai relu mon relevé de carrière et vérifié que mes périodes de travail y figurent.</li>
            <li>J'ai estimé l'écart entre ma pension et le niveau de vie que je vise.</li>
            <li>J'ai une épargne de précaution disponible, qui n'est pas bloquée.</li>
            <li>J'ai comparé les frais totaux (gestion, supports, arbitrages) de chaque option.</li>
            <li>Je sais combien je peux verser, et pendant combien de temps, sans fragiliser mon budget.</li>
            <li>J'ai prévu de refaire le point chaque année, notamment si les règles changent.</li>
          </ul>

          <h2 id="incertitudes">Ce que personne ne peut prévoir</h2>
          <ul>
            <li>Les rendements futurs, l'inflation des prochaines décennies et l'ordre des rendements de chaque épargnant.</li>
            <li>
              Les règles futures : la loi du 14 avril 2023 a été suspendue temporairement par la loi de financement de la sécurité
              sociale pour 2026 (art. {V5_LOI.lfss2026Article}), et d'autres évolutions peuvent intervenir.
            </li>
            <li>Votre âge réel de départ, votre carrière complète et le montant de votre pension.</li>
            <li>Votre durée de vie, donc le nombre d'années de retraite à financer.</li>
            <li>La fiscalité future du PER, de l'assurance-vie, du PEA et de l'immobilier : plafonds, taux et avantages peuvent être modifiés.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Par où commencer ?</h2>
          <p>
            Faites le calcul cette année, quel que soit votre âge : dans notre exemple, l'effort pour viser {euros(GRAND)} par mois
            est environ {dec(effort(55, GRAND, M) / effort(30, GRAND, M), 1)} fois
            plus élevé à 55 ans qu'à 30 ans. Téléchargez votre relevé de carrière, puis testez vos hypothèses dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Si vous voulez en parler, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> est fait pour cela.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale", "Pourquoi la retraite par capitalisation est devenue vitale"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu", "Combien capitaliser selon l'âge et le revenu"],
              ["/guide/combien-epargner-par-mois-pour-la-retraite-selon-age", "Combien épargner par mois selon l'âge"],
              ["/guide/repartition-et-capitalisation-complementaires-quelle-part", "Répartition et capitalisation : quelle part"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Risques de la retraite par capitalisation"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont fictifs et ne
              préjugent pas des résultats futurs. Tout placement comporte un risque de perte
              en capital. Les règles citées sont celles connues au {MAJ} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Quel effort d'épargne à votre âge ? Faisons le calcul." />
    </>
  );
}
