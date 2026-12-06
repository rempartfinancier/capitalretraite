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
          <span className="eyebrow">Guide · Retraite par capitalisation · Passer à l'action</span>
          <h1>Retraite par capitalisation : que faire à 30, 40, 50, 60 ans ?</h1>
          <p className="sub">
            Publié le {MAJ} · mis à jour le {MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            plus on commence tôt, plus l'effort mensuel est faible, mais il n'y a pas d'âge « trop tard ». Dans notre
            illustration (rendement réel de {pct(M.rendementReelPct)}, départ à {AGE_DEP} ans, complément versé pendant{" "}
            {DUREE} ans, en euros constants), viser {euros(GRAND)} par mois demande environ {euros(effort(30, GRAND, M))}{" "}
            par mois dès 30 ans, {euros(effort(40, GRAND, M))} dès 40 ans, {euros(effort(50, GRAND, M))} dès 50 ans et{" "}
            {euros(effort(55, GRAND, M))} dès 55 ans. Selon le COR (rapport de juin 2026), la pension moyenne passerait de{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} du revenu d'activité moyen en 2025 à{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070 dans le scénario de référence : d'où l'intérêt de
            chiffrer tôt sa propre situation. Ces résultats sont des illustrations, jamais des promesses.
          </EnBref>

          <p>
            Deux collègues du même âge se posent la même question à des moments différents de leur vie : « Que puis-je faire
            maintenant pour ma retraite ? » La réponse ne dépend pas seulement de ce qu'ils gagnent. Elle dépend surtout du
            temps qui reste avant le départ. Ce guide, dernier de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>,
            passe de l'analyse à l'action : il décrit, tranche d'âge par tranche d'âge, l'horizon, l'effort à prévoir, les
            enveloppes possibles et les erreurs à éviter. Il s'appuie sur des hypothèses affichées et ne constitue pas un
            conseil personnalisé. Pour un calcul selon l'âge et le revenu, voir aussi{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>{" "}
            ; ici, l'angle est celui du passage à l'action.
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
              ["enveloppes", "Quelles enveloppes selon l'horizon ?"],
              ["exemple", "Exemple chiffré : un plan à 40 ans"],
              ["plan", "Quel plan d'action en étapes ?"],
              ["statut", "Et selon votre statut professionnel ?"],
              ["erreurs", "Erreurs fréquentes par tranche d'âge"],
              ["pour-qui", "Pour qui, pour qui moins ?"],
              ["checklist", "Check-list avant d'agir"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="horizon">Pourquoi l'âge change-t-il l'effort à fournir ?</h2>
          <Reponse>
            L'âge fixe l'horizon, c'est-à-dire le nombre d'années pendant lesquelles on peut verser et laisser l'épargne
            travailler. Plus l'horizon est long, plus chaque euro versé dispose de temps pour fructifier, sans garantie ; plus
            il est court, plus le montant à verser chaque mois doit être élevé pour viser le même complément.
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
            Deux mécanismes jouent en sens inverse. D'un côté, le temps réduit l'effort : plus on commence tôt, plus la part
            des intérêts cumulés pèse dans le capital final. De l'autre, le temps expose aux aléas : un horizon de trente ans
            traverse forcément des périodes de baisse des marchés, d'inflation et de changements de règles. Ni l'un ni
            l'autre n'est maîtrisable ; ce qui l'est, c'est le montant que l'on verse, la régularité, les frais et la
            diversification.
          </p>

          <h2 id="effort">Quel effort mensuel selon l'âge pour viser {euros(PETIT)} ou {euros(GRAND)} par mois ?</h2>
          <Reponse>
            Dans notre illustration (rendement réel de {pct(M.rendementReelPct)}, départ à {AGE_DEP} ans, complément versé{" "}
            {DUREE} ans), l'effort mensuel pour viser {euros(GRAND)} va d'environ {euros(effort(30, GRAND, M))} à 30 ans à{" "}
            {euros(effort(55, GRAND, M))} à 55 ans. Il augmente rapidement quand l'horizon se raccourcit, et dépend
            fortement du rendement réel obtenu, qui n'est jamais garanti.
          </Reponse>
          <p>
            Le tableau suivant donne, pour chaque âge, l'horizon et le versement mensuel constant qui permettrait de réunir, à
            {" "}{AGE_DEP} ans, le capital nécessaire pour verser le complément visé pendant {DUREE} ans. Les montants sont en
            euros constants (pouvoir d'achat d'aujourd'hui) et avant impôts. Hypothèse : le même rendement réel s'applique
            pendant la constitution et pendant la retraite.
          </p>
          <Tableau
            legende={`Versement mensuel nécessaire, scénario médian (${pct(M.rendementReelPct)} réel par an) — exemple illustratif, hypothèses affichées, sans lien avec un cas réel`}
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
            {euros(cible(PETIT, M))} dans le scénario médian ; il est de {euros(cible(GRAND, M))} pour {euros(GRAND)}. Ces
            deux montants s'obtiennent avec la fonction de calcul de capital pour une rente, utilisée aussi dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Ils ne tiennent compte ni des impôts ni des frais
            au-delà de ceux déjà retranchés du rendement réel.
          </p>
          <p>
            L'écart d'un âge à l'autre est plus important que l'écart de rendement entre deux scénarios proches. Le tableau
            suivant le montre : à rendement réel identique, repousser le début de l'épargne de vingt ans (de {AGES[0]} à {AGES[2]} ans) multiplie
            l'effort par près de {dec(effort(AGES[2], GRAND, M) / effort(AGES[0], GRAND, M), 1)}. Il montre aussi la sensibilité au scénario, de {pct(D.rendementReelPct)} (défavorable) à{" "}
            {pct(F.rendementReelPct)} (favorable) en rendement réel.
          </p>
          <Tableau
            legende={`Versement mensuel pour viser ${euros(GRAND)} par mois, selon le scénario de rendement réel — illustration, ni prévision ni promesse`}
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
              `Le temps est le premier levier : dès ${AGES[0]} ans, ${euros(effort(AGES[0], GRAND, M))} par mois suffisent dans le scénario médian pour viser ${euros(GRAND)} ; dès ${AGES[3]} ans, il en faut ${euros(effort(AGES[3], GRAND, M))}.`,
              `Le rendement réel est le second : à ${pct(D.rendementReelPct)}, l'effort à ${AGES[1]} ans est de ${euros(effort(AGES[1], GRAND, D))} par mois, contre ${euros(effort(AGES[1], GRAND, M))} à ${pct(M.rendementReelPct)}. Aucun rendement n'est garanti.`,
              "Ces montants sont des ordres de grandeur en euros constants, avant impôts, sur hypothèses affichées.",
            ]}
          />

          <h2 id="trente">Que faire à 30 ans ?</h2>
          <Reponse>
            À 30 ans, l'horizon dépasse trente ans : l'enjeu est moins le montant que la régularité et les frais. Un petit
            versement automatique, un contrat à frais maîtrisés, une épargne de précaution constituée en parallèle et un
            premier relevé de carrière suffisent souvent à poser les bases, sans bloquer plus que nécessaire.
          </Reponse>
          <p>
            À cet âge, la retraite paraît lointaine et les autres priorités sont concrètes : logement, études, famille. Il est
            normal que l'épargne retraite passe après. L'illustration montre pourtant que {euros(effort(30, PETIT, M))} par
            mois pendant {horizon(30)} ans visent, dans le scénario médian, un complément de {euros(PETIT)} par mois à partir
            de {AGE_DEP} ans, en euros constants. L'effort est modeste parce que le temps travaille, sans garantie.
          </p>
          <p>Pistes souvent évoquées à cet âge, à adapter à chaque situation :</p>
          <ul>
            <li>Envisager un support disponible (assurance-vie, PEA) avant de bloquer de l'épargne sur un PER.</li>
            <li>Automatiser un petit versement mensuel, relevé de temps à autre selon l'évolution du revenu.</li>
            <li>Constituer une épargne de précaution avant de s'engager sur des horizons longs.</li>
            <li>Comparer les frais totaux : ils pèsent chaque année sur toute la durée.</li>
            <li>Consulter son relevé sur info-retraite.fr pour vérifier que la carrière commence bien à être enregistrée.</li>
          </ul>
          <p>
            Pour un début de carrière, la question de savoir <a href="/guide/a-quel-age-commencer-per">à quel âge commencer un PER</a>{" "}
            mérite d'être posée avec celle de la disponibilité de l'épargne.
          </p>

          <h2 id="quarante">Que faire à 40 ans ?</h2>
          <Reponse>
            À 40 ans, il reste environ {horizon(40)} ans avant {AGE_DEP} ans : c'est suffisant pour construire un complément
            significatif, et chaque report augmente l'effort mensuel requis. Les étapes utiles sont de chiffrer l'écart avec la pension
            attendue, de choisir une première enveloppe et d'augmenter progressivement les versements avec le revenu.
          </Reponse>
          <p>
            C'est souvent l'âge où les revenus augmentent et où les charges aussi. Dans notre illustration, le complément de{" "}
            {euros(PETIT)} par mois demande {euros(effort(40, PETIT, M))} par mois, celui de {euros(GRAND)} en demande{" "}
            {euros(effort(40, GRAND, M))}. On retrouve ces ordres de grandeur dans l'exemple chiffré plus bas. Pour aller plus
            loin sur cette tranche d'âge, voir{" "}
            <a href="/guide/preparer-sa-retraite-a-40-ans">préparer sa retraite à 40 ans</a>.
          </p>
          <p>
            À 40 ans, le PER peut devenir intéressant si la tranche d'imposition est élevée et si l'épargne n'a pas
            vocation à servir avant la retraite. Mais ce n'est pas systématique : la déduction à l'entrée se paie par une
            fiscalité à la sortie. Pour arbitrer, voir{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la tranche d'imposition</a>.
          </p>

          <h2 id="cinquante">Que faire à 50 ou 55 ans ?</h2>
          <Reponse>
            À 50 ou 55 ans, l'horizon se réduit à dix ou quinze ans : chaque année compte. Il s'agit de mesurer précisément
            l'écart avec la pension attendue, de décider du complément réellement nécessaire, d'augmenter l'effort et de
            commencer à réfléchir à la prudence de l'allocation en approchant du départ.
          </Reponse>
          <p>
            À {AGES[2]} ans, viser {euros(GRAND)} par mois demande environ {euros(effort(50, GRAND, M))} par mois dans le
            scénario médian, et {euros(effort(50, PETIT, M))} pour {euros(PETIT)}. À {AGES[3]} ans, ces montants passent à{" "}
            {euros(effort(55, GRAND, M))} et {euros(effort(55, PETIT, M))}. Pour beaucoup de ménages, la solution passe par
            un mélange de leviers plutôt que par un seul : montant versé, complément visé plus modeste, âge de départ,
            utilisation de l'épargne existante, revenus de l'immobilier.
          </p>
          <p>
            À cet âge, le risque de séquence (une baisse de marché peu avant le départ) devient central : voir{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">que faire en cas de krach avant la retraite</a>. Les guides{" "}
            <a href="/guide/preparer-sa-retraite-a-50-ans">préparer sa retraite à 50 ans</a> et{" "}
            <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">fonds en euros ou unités de compte à 55 ans</a>{" "}
            détaillent ces arbitrages. Pour vérifier d'abord vos droits, voir{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</a>.
          </p>

          <h2 id="soixante">Que faire à 60 ans et plus ?</h2>
          <Reponse>
            À 60 ans, l'horizon de capitalisation est court : les leviers principaux ne sont plus le rendement mais le
            montant de l'épargne déjà constituée, l'âge de départ, le niveau de complément visé et la façon de retirer. Il
            s'agit surtout de sécuriser, de chiffrer précisément et d'éviter les décisions précipitées.
          </Reponse>
          <p>
            Dans notre illustration, viser {euros(GRAND)} par mois à partir de {AGE_DEP} ans demanderait environ{" "}
            {euros(effortDepart65)} par mois pendant {horizon(AGE_TARD)} ans, un montant que peu de ménages peuvent
            consacrer. Cela ne signifie pas que l'épargne est inutile, mais que l'objectif doit être réaliste : par exemple
            viser {euros(PETIT)} (environ {euros(effort(60, PETIT, M))} par mois) ou s'appuyer sur un capital déjà existant.
          </p>
          <p>
            Reporter le départ d'un an modifie le calcul de deux façons : une année de versement en plus, une année de
            retraite en moins à financer. Dans l'illustration, repousser le départ de {AGE_DEP} à {AGE_DEP + 1} ans fait
            passer l'effort pour {euros(GRAND)} par mois de {euros(effortDepart65)} à {euros(effortDepart66)} par mois, hors
            effet sur la pension de base. Ce calcul ne tient pas compte des règles de décote ou de surcote, ni du
            cumul emploi-retraite : voir{" "}
            <a href="/guide/surcote-decote-retraite">surcote et décote</a> et{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul emploi-retraite</a>.
          </p>
          <p>
            À partir de 60 ans, l'assurance-vie peut rester utile, car elle reste disponible : voir{" "}
            <a href="/guide/assurance-vie-a-60-ans-ou-a-la-retraite">assurance-vie à 60 ans ou à la retraite</a>. Pour ceux
            qui n'ont pas encore de PEA, voir{" "}
            <a href="/guide/ouvrir-un-pea-a-60-ans-ou-plus">ouvrir un PEA à 60 ans ou plus</a>. Pour la phase de retraits :{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>.
          </p>

          <h2 id="enveloppes">Quelles enveloppes selon l'horizon ?</h2>
          <Reponse>
            Quatre familles reviennent le plus souvent : le PER (déduction à l'entrée, sortie encadrée), l'assurance-vie
            (disponible, fiscalité allégée après huit ans), le PEA (actions, exonération d'impôt sur le revenu après cinq ans)
            et l'immobilier (revenus, mais illiquidité). Aucune n'est « la meilleure » : tout dépend de l'horizon et de la
            situation.
          </Reponse>
          <p>
            Ce tableau présente des caractéristiques générales, sans recommandation personnalisée. Les règles citées sont
            celles connues au {MAJ} et peuvent changer. Pour un comparatif détaillé, voir{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">retraite par capitalisation en France : quelles enveloppes</a>{" "}
            et <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">sa fiscalité</a>.
          </p>
          <Tableau
            legende="Enveloppes de capitalisation : repères généraux, sans conseil personnalisé"
            colonnes={["Enveloppe", "Disponibilité", "Repère fiscal", "Point d'attention"]}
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
            Des repères sur l'ampleur de l'épargne retraite : selon la direction générale du Trésor (5 juin 2026), l'encours
            des PER atteignait {dec(V5_FRANCE.perEncoursMdEur)} milliards d'euros fin 2025 pour {dec(V5_FRANCE.perTitulairesMillions)}{" "}
            millions de titulaires. Selon la DREES (édition 2026), les cotisations de retraite supplémentaire
            (hors régimes de base et complémentaires obligatoires) représentaient environ {V5_FRANCE.partCotisationsSupplementairesPct} %
            de l'ensemble des cotisations de retraite en 2024. L'épargne personnelle reste donc un complément, non un
            substitut, de la répartition.
          </p>
          <p>
            Selon l'horizon, une règle de bon sens revient souvent : plus le départ est proche, plus la part de l'épargne
            exposée aux marchés actions est discutée, car le risque de séquence augmente. Cette règle n'est pas une
            recommandation : elle dépend de la capacité à supporter une baisse, des autres revenus et des préférences.
            Voir <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation</a>.
          </p>

          <h2 id="exemple">Exemple chiffré : à quoi ressemble un plan à 40 ans ?</h2>
          <Reponse>
            Pour un cas composite de 40 ans qui vise {euros(PETIT)} par mois à partir de {AGE_DEP} ans, pendant {DUREE} ans,
            il faut environ {euros(VERS_EX)} par mois dans le scénario médian, soit {euros(TOTAL_EX)} versés au total.
            L'illustration montre l'ordre de grandeur, sans garantie de résultat.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Hypothèses : âge de {AGE_EX} ans, départ à{" "}
            {AGE_DEP} ans (horizon de {HOR_EX} ans), complément visé de {euros(PETIT)} par mois en euros constants pendant{" "}
            {DUREE} ans, rendement réel de {pct(M.rendementReelPct)} par an (après frais et inflation de {pct(INFL)}), versements
            mensuels constants, avant impôts.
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
            Ces chiffres ne sont ni une prévision ni une recommandation de versement. Ils servent à comparer des ordres de
            grandeur et à tester ses propres hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="plan">Quel plan d'action en étapes ?</h2>
          <Reponse>
            Un plan simple suit six étapes : connaître ses droits, chiffrer l'écart, constituer une épargne de précaution,
            choisir une première enveloppe, automatiser les versements, puis réviser chaque année. Chaque étape est
            indépendante de l'âge ; ce qui change, c'est le montant et l'urgence.
          </Reponse>
          <ol>
            <li>
              <strong>Connaître ses droits.</strong> Consulter son relevé sur{" "}
              <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>, vérifier la
              carrière et demander une rectification en cas d'oubli. Voir aussi{" "}
              <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">droits à la retraite futurs : que vérifier</a>.
            </li>
            <li>
              <strong>Chiffrer l'écart.</strong> Comparer la pension estimée au niveau de vie visé, avec le{" "}
              <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">taux de remplacement</a> et la page{" "}
              <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension</a>.
            </li>
            <li>
              <strong>Constituer une épargne de précaution</strong> hors enveloppes bloquées, pour ne pas être contraint de
              vendre au mauvais moment.
            </li>
            <li>
              <strong>Choisir une première enveloppe</strong> selon l'horizon, la fiscalité et le besoin de liquidité (voir le
              tableau ci-dessus), en comparant les frais totaux.
            </li>
            <li>
              <strong>Automatiser</strong> un versement mensuel et le faire évoluer avec le revenu.
            </li>
            <li>
              <strong>Réviser chaque année</strong> : montant, allocation, frais, règles fiscales, évolution des droits. La
              série détaille pourquoi les règles peuvent bouger :{" "}
              <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">les réformes depuis 1993</a>.
            </li>
          </ol>
          <p>
            Pour le déroulé complet, voir{" "}
            <a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">construire sa retraite par capitalisation pas à pas</a>{" "}
            et le <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>
          <p>
            Parce que l'inflation et la durée de vie conditionnent le montant à viser, deux pages de la série les
            détaillent : <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation, pension et capital</a>{" "}
            et <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">retraite longue : comment la financer</a>.
            Pour la place respective des deux systèmes, voir{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">répartition et capitalisation : quelle part</a>.
          </p>

          <h2 id="statut">Et selon votre statut professionnel ?</h2>
          <Reponse>
            Le statut change les droits de départ et les outils disponibles. Selon votre statut, voir l'espace professions
            libérales, l'espace indépendants ou l'espace salariés : chacun détaille les régimes, les plafonds et les enveloppes
            adaptés, sans conseil personnalisé.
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
            Pour situer le sujet dans son ensemble, la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> rassemble tous les contenus du site sur ce
            thème. Pour un calcul rapide de l'ordre de grandeur de l'écart, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de tester ces hypothèses.
          </p>

          <h2 id="erreurs">Quelles erreurs éviter selon l'âge ?</h2>
          <Reponse>
            Les erreurs varient avec l'horizon : repousser indéfiniment à 30 ans, négliger les frais et la précaution à 40,
            prendre trop de risque pour rattraper le retard à 50 et 55, et décider dans la précipitation à 60. Dans tous les
            cas, ne pas chiffrer son écart empêche d'agir à bon escient.
          </Reponse>
          <Tableau
            colonnes={["Tranche d'âge", "Erreur fréquente", "Piste de réflexion"]}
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
            <li>Tout miser sur une seule enveloppe, un seul bien ou un seul établissement.</li>
          </ul>

          <h2 id="pour-qui">Pour qui cette démarche est-elle adaptée, et pour qui l'est-elle moins ?</h2>
          <Reponse>
            Capitaliser est adapté à qui dispose d'une marge budgétaire, d'une épargne de précaution et accepte la variabilité
            des résultats. C'est moins adapté si le budget est déjà tendu, si le besoin de liquidité est fort ou si l'on
            cherche un revenu garanti.
          </Reponse>
          <PourQui
            pour={[
              "Une personne qui dispose d'un revenu régulier, d'une épargne de précaution et d'un horizon d'au moins une dizaine d'années.",
              "Quelqu'un qui accepte de voir la valeur de son épargne varier et de ne pas vendre dans la panique.",
              "Un ménage qui a chiffré l'écart avec sa pension attendue et dispose d'un montant stable à y consacrer.",
            ]}
            pasPour={[
              "Un foyer dont le budget ne laisse aucune marge ou qui a des dettes coûteuses à rembourser en priorité.",
              "Une personne qui aurait besoin de reprendre son épargne à court terme et la bloquerait sur un PER.",
              "Quelqu'un qui cherche un revenu garanti : aucun scénario de ce guide n'en est un.",
            ]}
          />

          <h2 id="checklist">Quelle check-list suivre avant d'agir ?</h2>
          <Reponse>
            Avant d'agir, vérifier cinq points : le relevé de carrière, l'écart estimé, l'épargne de précaution, les frais
            totaux de l'enveloppe envisagée et la capacité à supporter une baisse. La check-list ci-dessous les reprend ; elle
            ne remplace pas un échange avec un professionnel.
          </Reponse>
          <ul>
            <li>J'ai relu mon relevé de carrière et vérifié que mes périodes de travail y figurent.</li>
            <li>J'ai estimé l'écart entre ma pension et le niveau de vie que je vise.</li>
            <li>J'ai une épargne de précaution disponible hors enveloppes bloquées.</li>
            <li>J'ai comparé les frais totaux (gestion, supports, arbitrages) de chaque option.</li>
            <li>J'ai vérifié combien de temps et combien d'euros je peux consacrer sans fragiliser mon budget.</li>
            <li>J'ai prévu de réexaminer mon plan chaque année, notamment selon l'évolution des règles.</li>
          </ul>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Les rendements futurs, l'inflation des prochaines décennies et l'ordre des rendements de chaque épargnant.</li>
            <li>
              Les règles futures : la loi du 14 avril 2023 a été suspendue temporairement par la loi de financement de la sécurité
              sociale pour 2026 (art. {V5_LOI.lfss2026Article}), et d'autres évolutions peuvent intervenir.
            </li>
            <li>Votre âge réel de départ, votre carrière complète et le montant de votre pension.</li>
            <li>La durée de vie de chacun, qui conditionne la durée de la retraite à financer.</li>
            <li>La fiscalité future des enveloppes évoquées : plafonds, taux et avantages peuvent être modifiés.</li>
            <li>Les montants de ce guide sont des illustrations sur hypothèses affichées, pas des prévisions.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le meilleur âge pour agir est celui où l'on se pose la question, mais le temps reste le levier le plus puissant :
            dans notre illustration, l'effort pour viser {euros(GRAND)} par mois est environ {dec(effort(55, GRAND, M) / effort(30, GRAND, M), 1)} fois
            plus élevé à 55 ans qu'à 30 ans. À chaque âge, une démarche simple s'applique : connaître ses droits, chiffrer
            l'écart, choisir ses enveloppes en connaissance de leurs règles et de leurs limites, puis réviser. La
            capitalisation ne remplace pas la répartition : elle la complète, avec ses propres risques.
          </p>
          <p>
            Pour situer votre propre cas, vous pouvez tester vos hypothèses dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>, puis, si vous le souhaitez, en parler lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Cette page n'est pas un conseil en
            investissement personnalisé.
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
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs.
              Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
              en capital. Les règles citées sont celles connues au {MAJ} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Chiffrer votre situation selon votre âge : un point de départ pour votre bilan retraite." />
    </>
  );
}
