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
  V5_CALENDRIER,
  V5_COR,
  V5_LOI,
  V5_SCENARIOS,
  V8_REFORMES,
  V8_REFORMES_REPERES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalConstitue, capitalPourRente } from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/vital-faq/reformes.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const REP = V8_REFORMES_REPERES;
const JALONS = V8_REFORMES.jalons;
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const DECALAGE = REP.exempleDecalageAnnees;
const HORIZON = REP.exempleHorizonEpargneAnnees;
const GRAND = V5_SCENARIOS.complementsMensuelsVisesEur[1];
const REF = V5_SCENARIOS.versementMensuelRef;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const abs = Math.abs;

const lignesSensibilite = [D, M, F].map((s) => {
  const long = capitalPourRente(GRAND, s.rendementReelPct, DUREE);
  const court = capitalPourRente(GRAND, s.rendementReelPct, DUREE - DECALAGE);
  const epargneCourte = capitalConstitue(REF, s.rendementReelPct, HORIZON);
  const epargneLongue = capitalConstitue(REF, s.rendementReelPct, HORIZON + DECALAGE);
  return [
    `${s.libelle} (${pct(s.rendementReelPct)} réel)`,
    euros(long),
    euros(court),
    euros(long - court),
    euros(epargneLongue - epargneCourte),
  ];
});
const medianLong = capitalPourRente(GRAND, M.rendementReelPct, DUREE);
const medianCourt = capitalPourRente(GRAND, M.rendementReelPct, DUREE - DECALAGE);
const medianEpargneGain =
  capitalConstitue(REF, M.rendementReelPct, HORIZON + DECALAGE) - capitalConstitue(REF, M.rendementReelPct, HORIZON);

const lignesChronologie = JALONS.map((j) => [String(j.annee), j.nom, j.contenu]);

const sources = pickSources("cor2026Synthese", "lfss2026", "spAgeDepart", "assuranceRetraite", "infoRetraite", "drees2026");

export default function GuideVitalReformes() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Réformes des retraites depuis 1993 : ce qui a changé pour votre pension</h1>
          <p className="sub">
            Publié le {V8_REFORMES.maj} · mis à jour le {V8_REFORMES.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            depuis 1993, la loi a modifié à plusieurs reprises les paramètres des retraites : durée d'assurance, salaire de
            référence, âge légal, calendrier. L'âge légal a été relevé de {REP.ageLegal.avant2010} à{" "}
            {REP.ageLegal.apres2010} ans en 2010, puis la loi du 14 avril 2023 a prévu {REP.ageLegal.cibleLoi2023} ans, avant
            une suspension temporaire votée pour 2026 (article {V5_LOI.lfss2026Article} de la loi de financement de la sécurité sociale).
            Selon le COR (rapport de {V5_COR.millesime}), le solde du système resterait déficitaire de{" "}
            {dec(abs(V5_COR.soldeProjetePtPib[2070]))} points de PIB en 2070 dans le scénario de référence. Les règles peuvent donc encore changer avant votre départ.
          </EnBref>

          <p>
            Une salariée de 45 ans regarde son relevé de carrière. Elle se souvient d'un âge de départ à 60 ans pour ses
            parents, d'un autre à 62 ans pour ses collègues plus âgés, et lit que la loi de 2023 a été suspendue en partie. Elle
            se demande sur quelles règles elle peut compter. Ce guide reprend les textes depuis 1993, ce que chacun a modifié,
            pourquoi les règles peuvent encore bouger et ce que vous pouvez faire en attendant. Il laisse de côté le débat
            politique sur les réformes. Il fait partie de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>.
          </p>

          <Sommaire
            items={[
              ["chronologie", "Quelles réformes des retraites depuis 1993 ?"],
              ["effets", "Qu'ont changé ces réformes pour un assuré ?"],
              ["suspension", "Où en est la loi de 2023 avec la suspension de 2026 ?"],
              ["cor", "Que projette le COR après ces réformes ?"],
              ["evoluer", "Pourquoi les règles peuvent-elles encore changer ?"],
              ["implications", "Comment préparer sa retraite avec des règles instables ?"],
              ["exemple", "Un exemple chiffré : deux ans d'écart sur l'âge de départ"],
              ["verifier", "Que vérifier et dans quel ordre ?"],
              ["pour-qui", "À qui s'adresse ce guide ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="chronologie">Quelles réformes des retraites depuis 1993 ?</h2>
          <Reponse>
            Les repères législatifs sont la réforme de {JALONS[0].annee} (régime général du privé), la loi de {JALONS[1].annee},
            celle de {JALONS[2].annee}, celle de {JALONS[3].annee}, la loi du 14 avril {JALONS[4].annee}, puis la suspension
            temporaire de sa montée en charge votée pour {JALONS[5].annee}. Chaque texte a touché la durée d'assurance, l'âge ou
            le calcul de la pension.
          </Reponse>
          <Definition terme="Âge légal d'ouverture des droits">
            âge minimal à partir duquel un assuré peut demander sa retraite, sauf dispositifs particuliers comme les carrières
            longues. Il ne garantit pas une pension à taux plein : celle-ci dépend aussi de la durée d'assurance validée.
          </Definition>
          <Definition terme="Durée d'assurance">
            nombre de trimestres validés, tous régimes confondus, qui conditionne le taux plein. Elle est exprimée en trimestres et
            varie selon la génération. Le chiffre exact de la vôtre se lit sur info-retraite.fr.
          </Definition>
          <p>
            Le tableau suivant résume les textes principaux. Le détail de chaque dispositif (régimes spéciaux, fonction publique,
            carrières longues, retraite anticipée) se vérifie dans les sources officielles.
          </p>
          <Tableau
            legende={`Repères législatifs depuis 1993 (mise à jour du ${V8_REFORMES.maj}, voir sources en fin de page)`}
            colonnes={["Année", "Texte", "Principaux changements"]}
            lignes={lignesChronologie}
          />
          <p>
            D'autres lois et accords ont touché la retraite complémentaire, les régimes de la fonction publique, les carrières
            longues ou la pénibilité. En trois décennies, les règles ont donc été retouchées à plusieurs reprises. Le plus souvent, la
            durée a été allongée ou l'âge relevé ; parfois, le mouvement est allé dans l'autre sens, avec une suspension ou des
            départs anticipés pour carrière longue.
          </p>

          <h2 id="effets">Qu'ont changé ces réformes pour un assuré ?</h2>
          <Reponse>
            Elles ont agi sur quatre paramètres : l'âge à partir duquel on peut partir, la durée d'assurance exigée pour le taux
            plein, la base de calcul de la pension et la façon dont elle est revalorisée. Pour un assuré, cela se traduit par un
            départ plus tardif ou une pension calculée différemment, selon sa génération.
          </Reponse>
          <Tableau
            legende="Les paramètres modifiés par la loi, et ce qu'ils changent pour l'assuré"
            colonnes={["Paramètre", "Exemples de changements", "Ce que cela change pour un assuré"]}
            lignes={[
              [
                "Durée d'assurance requise",
                "Passage progressif de 37,5 à 40 ans à partir de 1993 ; alignement du public sur le privé en 2003 ; allongement progressif en 2014 (jusqu'à 43 ans) et accélération en 2023",
                "Plus de trimestres à valider pour le taux plein ; une décote ou une attente si la durée n'est pas atteinte",
              ],
              [
                "Âge légal d'ouverture des droits",
                `Relèvement de ${REP.ageLegal.avant2010} à ${REP.ageLegal.apres2010} ans en 2010 ; trajectoire vers ${REP.ageLegal.cibleLoi2023} ans prévue en 2023, suspendue en partie en 2026`,
                "Une date de départ possible plus tardive, qui dépend de l'année de naissance",
              ],
              [
                "Calcul de la pension",
                "Salaire de référence calculé sur les 25 meilleures années au lieu de 10 (1993, régime général du privé)",
                "Une base de calcul qui reflète une plus grande part de la carrière",
              ],
              [
                "Revalorisation des pensions",
                "Indexation sur les prix à partir de 1993 (régime général du privé)",
                "Une pension qui suit l'inflation et ne profite pas de la hausse des salaires",
              ],
            ]}
          />
          <p>
            Tout le monde n'est pas touché de la même façon. Relever l'âge pénalise surtout les personnes qui auraient atteint la durée
            requise avant l'âge légal, souvent celles qui ont commencé à travailler tôt (sous réserve des dispositifs de carrière
            longue). Modifier le salaire de référence touche davantage les carrières accidentées ou en forte croissance. Les
            notions sont expliquées dans notre guide sur{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ, les trimestres et la durée d'assurance</a>.
            Si votre durée n'est pas atteinte ou si vous la dépassez, voyez aussi la{" "}
            <a href="/guide/surcote-decote-retraite">surcote et la décote</a>.
          </p>
          <p>
            L'âge réel de départ en porte la trace. Selon la DREES (édition 2026), l'âge
            conjoncturel de départ effectif était de {V5_LOI.ageEffectifFin2024} fin 2024. Selon le COR (rapport de{" "}
            {V5_COR.millesime}), l'âge moyen de départ ressortirait à {dec(V5_COR.ageDepartMoyen[2025])} ans en 2025 et à{" "}
            {dec(V5_COR.ageDepartMoyen.apres2040)} ans après 2040 dans le scénario de référence. Ces moyennes
            cachent des écarts importants entre carrières longues, carrières courtes et régimes.
          </p>

          <h2 id="suspension">Où en est la loi de 2023 avec la suspension de 2026 ?</h2>
          <Reponse>
            La loi du 14 avril 2023 prévoit un relèvement progressif de l'âge légal à {REP.ageLegal.cibleLoi2023} ans. La loi de
            financement de la sécurité sociale pour 2026 (article {V5_LOI.lfss2026Article}) en suspend temporairement la montée en
            charge : l'âge est gelé à {V5_LOI.agelegalGele.split(" du ")[0]} entre le 1er septembre 2026 et le 1er janvier 2028 pour
            les assurés concernés.
          </Reponse>
          <p>
            Selon la Direction de la sécurité sociale, cette suspension représente un coût de {dec(REP.coutSuspensionMdEur[2026])}{" "}
            milliard d'euros en 2026 et de {dec(REP.coutSuspensionMdEur[2027])} milliard d'euros en 2027. Selon le COR (rapport de{" "}
            {V5_COR.millesime}), ses projections intègrent à la fois la loi de 2023 et cette suspension : elles reposent donc sur les
            règles actuelles.
          </p>
          <p>
            La suspension est temporaire. En l'état du droit, la loi de 2023 reste le texte de référence et son calendrier est
            seulement décalé. L'effet dépend de votre année de naissance : deux collègues nés à quelques mois d'écart
            peuvent avoir des dates de départ différentes.
          </p>
          <p>
            Votre propre âge d'ouverture des droits se lit sur info-retraite.fr. Profitez-en pour contrôler les trimestres enregistrés
            (voir <a href="/guide/verifier-releve-de-carriere-retraite">la vérification du relevé de carrière</a>), puis passez du
            relevé à un revenu approximatif avec{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension et du taux de remplacement</a>.
          </p>

          <h2 id="cor">Que projette le COR après ces réformes ?</h2>
          <Reponse>
            Dans son rapport de {V5_COR.millesime}, qui intègre la loi de 2023 et la suspension, le COR projette un solde du système
            de retraite de {dec(V5_COR.soldeProjetePtPib[2030])} point de PIB en 2030, {dec(V5_COR.soldeProjetePtPib[2045])} en 2045 et{" "}
            {dec(V5_COR.soldeProjetePtPib[2070])} en 2070, dans le scénario de référence. Ces valeurs reposent sur des hypothèses.
          </Reponse>
          <p>
            Le Conseil d'orientation des retraites (COR) publie chaque année, en juin, des projections de long terme. Elles reposent sur
            des hypothèses affichées : productivité horaire de {pct(V5_COR.scenariosProductivite[1])} par an, fécondité, solde
            migratoire, chômage. Le déficit projeté pour 2070 est de {dec(abs(V5_COR.coR2025Solde2070PtPib))}{" "}
            point de PIB dans le rapport de 2025, contre {dec(abs(V5_COR.soldeProjetePtPib[2070]))} points dans celui de 2026. Selon le COR, cet écart tient surtout à de nouvelles hypothèses démographiques
            (fécondité, notamment), à la revalorisation Agirc-Arrco et à l'intégration de la suspension.
          </p>
          <Tableau
            legende={`Solde du système de retraite en 2070 selon l'hypothèse de productivité (COR, rapport de ${V5_COR.millesime})`}
            colonnes={["Productivité horaire par an", "Solde du système en 2070 (points de PIB)", "Lecture"]}
            lignes={[
              [pct(V5_COR.scenariosProductivite[0]), dec(V5_COR.soldeProjete2070Variantes.productivite04), "hypothèse basse"],
              [pct(V5_COR.scenariosProductivite[1]), dec(V5_COR.soldeProjete2070Variantes.productivite07), "scénario de référence"],
              [pct(V5_COR.scenariosProductivite[2]), dec(V5_COR.soldeProjete2070Variantes.productivite10), "hypothèse haute"],
            ]}
          />
          <p>
            À règles identiques, le résultat varie donc beaucoup avec la croissance et la démographie, sur lesquelles la loi ne
            décide pas. Quand la réalité s'écarte des projections, le législateur peut rouvrir le dossier d'une année sur
            l'autre. Aucune de ces projections ne dit que le système « s'effondrera », ni qu'il sera équilibré. Le diagnostic
            complet est dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR sur la répartition</a>.
          </p>

          <h2 id="evoluer">Pourquoi les règles peuvent-elles encore changer ?</h2>
          <Reponse>
            Parce qu'elles relèvent de la loi. Une loi de financement de la sécurité sociale est votée chaque année, le COR publie de
            nouvelles projections chaque juin, et le législateur peut agir sur les cotisations, l'âge, la durée, l'indexation ou
            les ressources. Aucun calendrier n'est donc définitivement acquis.
          </Reponse>
          <p>
            Deux rendez-vous sont à surveiller chaque année. La loi de financement de la sécurité sociale suit
            ce cycle : {V5_CALENDRIER.plfss}. Le rapport annuel du COR paraît en {V5_CALENDRIER.corRapportAnnuel}.
          </p>
          <p>
            Relever les cotisations, modifier l'âge ou la durée, changer l'indexation des pensions, mobiliser d'autres ressources :
            chaque option a des effets différents selon les générations et les revenus. L'âge légal, la durée d'assurance et le mode
            de revalorisation que vous connaissez aujourd'hui ne sont pas garantis pour la date de votre départ. Gardez donc de la
            marge dans vos projets.
          </p>
          <p>
            L'épargne retraite n'est pas à l'abri non plus : sa fiscalité et ses plafonds peuvent eux aussi évoluer. Nous en parlons dans{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation</a>.
          </p>

          <h2 id="implications">Comment préparer sa retraite avec des règles instables ?</h2>
          <Reponse>
            En prévoyant plusieurs sources de revenus : votre pension, une épargne personnelle, éventuellement un patrimoine
            immobilier ou une activité réduite. L'incertitude demeure, mais un changement de règle ne touche alors qu'une partie de
            vos revenus. Testez aussi vos projets avec un départ plus tardif que prévu.
          </Reponse>
          <p>
            Le passé ne dit pas dans quel sens les règles évolueront. Commencez par séparer ce qui est déjà enregistré de ce qui
            dépend de lois à venir : c'est l'objet de notre page sur{" "}
            <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">les droits futurs : ce qui est acquis et ce qui peut changer</a>.
            Pour décider ensuite de la part à confier à l'épargne, lisez{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">la complémentarité de la répartition et de la capitalisation</a>.
          </p>
          <p>
            Épargner pour la retraite comporte aussi des risques : perte en capital possible, inflation, longévité, frais, fiscalité
            variable, blocage de l'épargne sur un PER. Nous les comparons à ceux de la pension dans{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences et risques</a>.
            Le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a> présente
            le PER, l'assurance-vie, le PEA, l'immobilier et leurs limites. Les règles varient aussi avec le statut : voyez l'espace{" "}
            <a href="/professions-liberales">professions libérales</a>, l'espace <a href="/independants">indépendants</a> ou l'espace{" "}
            <a href="/salaries">salariés</a>. Tous nos guides sont classés sur{" "}
            <a href="/retraite-par-capitalisation">la page sur la retraite par capitalisation</a>.
          </p>

          <h2 id="exemple">Un exemple chiffré : que changent deux ans d'écart sur l'âge de départ ?</h2>
          <Reponse>
            Dans notre illustration, financer {euros(GRAND)} par mois pendant {DUREE} ans demande {euros(medianLong)} (scénario
            médian), contre {euros(medianCourt)} pour {DUREE - DECALAGE} ans : l'écart est de {euros(medianLong - medianCourt)}.
            Deux ans d'épargne en plus ajoutent environ {euros(medianEpargneGain)} avec {euros(REF)} par mois.
          </Reponse>
          <p>
            <strong>Hypothèses du calcul.</strong> Cet exemple fictif n'annonce aucune réforme. Il montre ce que représente, pour un budget
            personnel, un départ décalé de {DECALAGE} ans, comparable à l'écart entre {REP.ageLegal.apres2010} et {REP.ageLegal.cibleLoi2023} ans. Hypothèses :
            complément visé de {euros(GRAND)} par mois en euros constants, retraite financée par le capital sur {DUREE} ans, ou
            {" "}{DUREE - DECALAGE} ans si le départ est décalé de {DECALAGE} ans ; versements de {euros(REF)} par mois pendant{" "}
            {HORIZON} ans, ou {HORIZON + DECALAGE} ans. Trois scénarios de rendement réel sont testés, sans promesse.
          </p>
          <ConventionCalcul />
          <Tableau
            legende={`Capital nécessaire pour ${euros(GRAND)} par mois et capital supplémentaire constitué grâce à ${DECALAGE} ans d'épargne en plus`}
            colonnes={[
              "Scénario",
              `Capital pour ${DUREE} ans de retraite`,
              `Capital pour ${DUREE - DECALAGE} ans de retraite`,
              "Capital en moins à réunir",
              `Capital en plus avec ${DECALAGE} ans d'épargne (${euros(REF)} par mois)`,
            ]}
            lignes={lignesSensibilite}
          />
          <p>
            Plus le rendement réel est faible, plus un décalage pèse sur le capital à réunir, parce que l'argent placé
            rapporte moins. Dans le scénario défavorable, deux ans de retraite en moins à financer allègent le besoin de{" "}
            {euros(capitalPourRente(GRAND, D.rendementReelPct, DUREE) - capitalPourRente(GRAND, D.rendementReelPct, DUREE - DECALAGE))}.
            Dans le scénario favorable, l'allègement est de{" "}
            {euros(capitalPourRente(GRAND, F.rendementReelPct, DUREE) - capitalPourRente(GRAND, F.rendementReelPct, DUREE - DECALAGE))}.
            À l'inverse, si une règle repousse votre pension alors que vous vous arrêtez à la date prévue, il faut tenir deux ans de
            plus avec d'autres revenus. Un capital mis de côté peut servir à faire ce « pont ».
          </p>
          <p>
            Refaites ce calcul avec vos chiffres dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Pour des repères par âge, voyez{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>.
          </p>
          <ARetenir
            points={[
              `Les paramètres de la retraite (âge, durée, calcul, indexation) ont été modifiés à de multiples reprises depuis 1993, dont l'âge légal, passé de ${REP.ageLegal.avant2010} à ${REP.ageLegal.apres2010} ans en 2010.`,
              `La loi de 2023 vise ${REP.ageLegal.cibleLoi2023} ans, mais sa montée en charge est suspendue temporairement (article ${V5_LOI.lfss2026Article} de la loi de financement de la sécurité sociale pour 2026).`,
              `Selon le COR (rapport de ${V5_COR.millesime}), le solde du système serait de ${dec(V5_COR.soldeProjetePtPib[2070])} points de PIB en 2070 dans le scénario de référence.`,
              "Avoir plusieurs sources de revenus limite l'effet d'un changement de règle, sans garantie de résultat.",
            ]}
          />

          <h2 id="verifier">Que vérifier et dans quel ordre ?</h2>
          <Reponse>
            Commencez par vos données réelles : relevé de carrière, trimestres validés et estimation officielle sur info-retraite.fr.
            Comparez ensuite l'âge et la date de départ à taux plein qui en ressortent, puis chiffrez l'écart avec le revenu visé.
            Refaites ce contrôle régulièrement, car les règles peuvent changer.
          </Reponse>
          <ol>
            <li>Créer ou consulter son compte sur <strong>info-retraite.fr</strong> et télécharger son relevé de carrière.</li>
            <li>Contrôler les trimestres et les revenus enregistrés, et signaler toute période manquante au régime concerné.</li>
            <li>Lire l'estimation indicative de la pension et la date de départ à taux plein pour votre génération.</li>
            <li>Noter l'année de naissance et la règle applicable : l'effet de la suspension de 2026 dépend de la génération.</li>
            <li>Calculer l'écart entre la pension estimée et le revenu dont vous aurez besoin (voir <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation du taux de remplacement</a>).</li>
            <li>Tester quelques scénarios dans le <a href="/simulateur-retraite">simulateur de retraite</a>, dont un où le départ est décalé.</li>
            <li>Refaire ce point chaque année, ou après chaque loi de financement de la sécurité sociale.</li>
          </ol>

          <h2 id="pour-qui">À qui s'adresse ce guide ?</h2>
          <PourQui
            pour={[
              "Vous êtes en milieu de carrière et vous avez du mal à suivre les changements de règles.",
              "Vous préparez une estimation de pension et voulez savoir ce qui peut encore bouger.",
              "Vous comparez plusieurs sources de revenus pour plus tard : pension, épargne, patrimoine.",
            ]}
            pasPour={[
              "Vous voulez savoir quelle sera la prochaine réforme : personne ne peut vous le dire.",
              "Vous cherchez un avis politique sur le financement des retraites : nous n'en donnons pas ici.",
              "Vous partez bientôt et avez une question sur votre dossier : seul votre régime peut y répondre.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <ul>
            <li>Raisonner sur l'âge légal de ses parents ou de ses collègues, sans vérifier l'âge applicable à sa propre génération.</li>
            <li>Confondre âge d'ouverture des droits et départ à taux plein : le second dépend aussi de la durée d'assurance.</li>
            <li>Supposer que la suspension de 2026 est définitive, ou au contraire qu'elle a supprimé la loi de 2023.</li>
            <li>Utiliser une estimation de pension ancienne sans la mettre à jour après un changement de règles.</li>
            <li>Conclure d'un changement de règles qu'une pension sera forcément plus basse (ou plus haute) : l'effet dépend du paramètre et de la carrière.</li>
            <li>Croire qu'une épargne personnelle supprime l'incertitude : elle a ses propres risques (marché, inflation, frais, fiscalité).</li>
          </ul>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Quelles réformes seront votées dans les années qui viennent, et ce qu'elles changeront pour votre génération.</li>
            <li>Si la suspension sera prolongée, suivie d'une reprise du calendrier ou remplacée par une autre règle.</li>
            <li>Comment évolueront la démographie et l'économie : le COR révise ses projections chaque année.</li>
            <li>Le niveau de votre pension future : seule l'estimation officielle de votre régime, à une date donnée, s'en approche.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            La suspension de 2026 le montre : même un calendrier voté peut être décalé. Si vous partez dans dix ou vingt ans,
            considérez l'âge et la durée d'aujourd'hui comme une hypothèse de travail, testez un départ deux ans plus tard et
            prévoyez de quoi absorber l'écart. Si vous partez bientôt, fiez-vous à l'estimation de votre régime.
          </p>
          <p>
            Vérifiez d'abord vos droits sur info-retraite.fr, puis estimez l'écart avec le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Pour en parler avec nous, le{" "}
            <a href="/bilan-retraite">bilan retraite de 15 minutes</a> est gratuit et sans engagement.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale", "Pourquoi la retraite par capitalisation est devenue vitale"],
              ["/guide/droits-a-la-retraite-futurs-incertitude-que-verifier", "Droits à la retraite futurs : incertitudes et vérifications"],
              ["/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu", "Taux de remplacement en baisse : quel revenu à la retraite ?"],
              ["/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor", "La retraite par répartition est-elle en danger ? Ce que dit le COR"],
              ["/guide/age-de-depart-retraite-trimestres-duree-assurance", "Âge de départ, trimestres et durée d'assurance"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre situation,
              de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont fictifs et reposent sur les hypothèses
              affichées. Les rendements passés ne
              préjugent pas des rendements futurs, et tout placement comporte un risque de perte en capital. Les règles citées sont
              celles connues au {V8_REFORMES.maj} et peuvent évoluer ; les âges et durées exacts par génération se contrôlent sur
              info-retraite.fr.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vos droits peuvent évoluer : faire le point sur votre situation avec un bilan retraite." />
    </>
  );
}
