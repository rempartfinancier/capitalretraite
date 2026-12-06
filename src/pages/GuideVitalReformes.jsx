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
          <span className="eyebrow">Guide · Pourquoi la capitalisation est devenue vitale · Réformes</span>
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
            {dec(abs(V5_COR.soldeProjetePtPib[2070]))} points de PIB en 2070 dans le scénario de référence. Les règles ne sont donc pas figées, et le niveau de la pension future reste incertain.
          </EnBref>

          <p>
            Une salariée de 45 ans regarde son relevé de carrière. Elle se souvient d'un âge de départ à 60 ans pour ses
            parents, d'un autre à 62 ans pour ses collègues plus âgés, et lit que la loi de 2023 a été suspendue en partie. Elle
            se demande sur quelles règles elle peut compter. Ce guide retrace, de façon factuelle, les repères législatifs depuis
            1993, ce que chaque texte a modifié et pourquoi le cadre peut encore évoluer. Il ne prend pas parti sur les choix
            à faire : il explique ce que cette instabilité implique pour qui prépare sa retraite. Il fait partie de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>.
          </p>

          <Sommaire
            items={[
              ["chronologie", "Quelles réformes des retraites depuis 1993 ?"],
              ["effets", "Qu'ont changé ces réformes concrètement ?"],
              ["suspension", "Où en est la loi de 2023 avec la suspension de 2026 ?"],
              ["cor", "Que projette le COR après ces réformes ?"],
              ["evoluer", "Pourquoi les règles peuvent-elles encore changer ?"],
              ["implications", "Que cela implique-t-il pour préparer sa retraite ?"],
              ["exemple", "Un exemple chiffré : deux ans d'écart sur l'âge de départ"],
              ["verifier", "Que vérifier et dans quel ordre ?"],
              ["pour-qui", "Pour qui cette lecture est-elle utile ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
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
            varie selon la génération. Nous ne la chiffrons pas ici : le chiffre exact de votre génération se lit sur
            info-retraite.fr.
          </Definition>
          <p>
            Le tableau suivant reprend les textes principaux. Il s'agit de repères de droit, résumés : le détail de chaque
            dispositif (régimes spéciaux, fonction publique, carrières longues, retraite anticipée) est plus fin et se vérifie dans
            les sources officielles.
          </p>
          <Tableau
            legende={`Repères législatifs depuis 1993 (mise à jour du ${V8_REFORMES.maj}, voir sources en fin de page)`}
            colonnes={["Année", "Texte", "Principaux changements"]}
            lignes={lignesChronologie}
          />
          <p>
            Cette liste n'est pas exhaustive : d'autres lois et accords ont touché la retraite complémentaire, les régimes de
            la fonction publique, les carrières longues ou la pénibilité. Elle suffit pourtant à voir un fait : en trois décennies,
            les paramètres essentiels ont été ajustés à plusieurs reprises, dans un sens (le plus souvent un allongement de la
            durée ou un relèvement de l'âge) comme dans l'autre (une suspension, des départs anticipés pour carrière longue).
          </p>

          <h2 id="effets">Qu'ont changé ces réformes concrètement ?</h2>
          <Reponse>
            Elles ont agi sur quatre paramètres : l'âge à partir duquel on peut partir, la durée d'assurance exigée pour le taux
            plein, la base de calcul de la pension et la façon dont elle est revalorisée. Pour un assuré, cela se traduit par un
            départ plus tardif ou une pension calculée différemment, selon sa génération.
          </Reponse>
          <Tableau
            legende="Les leviers modifiés par la loi, et ce qu'ils changent pour l'assuré"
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
                "Un maintien du pouvoir d'achat lié à l'inflation, non à l'évolution des salaires",
              ],
            ]}
          />
          <p>
            Ces changements ne produisent pas les mêmes effets pour tous. Une réforme qui relève l'âge pèse surtout sur les
            personnes qui auraient atteint la durée requise avant l'âge légal, souvent celles qui ont commencé à travailler tôt
            (sous réserve des dispositifs de carrière longue), tandis qu'un changement du salaire de
            référence touche davantage les carrières accidentées ou en forte croissance. Pour mesurer votre situation, la page
            sur <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ, les trimestres et la durée d'assurance</a>{" "}
            détaille les notions, et celle sur la{" "}
            <a href="/guide/surcote-decote-retraite">surcote et la décote</a> explique ce qui se passe quand la durée n'est
            pas atteinte ou est dépassée.
          </p>
          <p>
            L'effet moyen sur l'âge réel de départ est visible dans les statistiques : selon la DREES (édition 2026), l'âge
            conjoncturel de départ effectif était de {V5_LOI.ageEffectifFin2024} fin 2024. Selon le COR (rapport de{" "}
            {V5_COR.millesime}), l'âge moyen de départ ressortirait à {dec(V5_COR.ageDepartMoyen[2025])} ans en 2025 et à{" "}
            {dec(V5_COR.ageDepartMoyen.apres2040)} ans après 2040 dans le scénario de référence. Ces âges de départ sont des moyennes,
            qui cachent des écarts importants entre carrières longues, carrières courtes et régimes.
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
            {V5_COR.millesime}), ses projections intègrent à la fois la loi de 2023 et cette suspension. Ce sont donc les règles
            actuelles qui sont modélisées, pas une règle hypothétique future.
          </p>
          <p>
            Deux points méritent d'être précisés. D'abord, la suspension est temporaire : en l'état du droit, la loi de 2023 reste
            le texte de référence et le calendrier est décalé, non supprimé. Ensuite, elle ne concerne pas toutes les générations de la même
            façon : son effet dépend de l'année de naissance, ce qui explique que deux collègues de quelques mois d'écart puissent
            avoir des dates de départ différentes. Notre démarche s'arrête là : nous décrivons le droit en vigueur et ne
            commentons pas son opportunité.
          </p>
          <p>
            Pour connaître votre propre âge d'ouverture des droits, utilisez les outils officiels. La page sur{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">la vérification du relevé de carrière</a> indique comment
            contrôler les trimestres enregistrés, et celle sur{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension et du taux de remplacement</a>{" "}
            montre comment passer du relevé à un ordre de grandeur de revenu.
          </p>

          <h2 id="cor">Que projette le COR après ces réformes ?</h2>
          <Reponse>
            Dans son rapport de {V5_COR.millesime}, qui intègre la loi de 2023 et la suspension, le COR projette un solde du système
            de retraite de {dec(V5_COR.soldeProjetePtPib[2030])} point de PIB en 2030, {dec(V5_COR.soldeProjetePtPib[2045])} en 2045 et{" "}
            {dec(V5_COR.soldeProjetePtPib[2070])} en 2070, dans le scénario de référence. Ces valeurs sont des projections sous hypothèses.
          </Reponse>
          <p>
            Le COR est l'organisme chargé de publier chaque année, en juin, des projections de long terme. Il repose sur des
            hypothèses explicites : productivité horaire de {pct(V5_COR.scenariosProductivite[1])} par an, fécondité, solde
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
            Ce tableau montre une chose : même avec des règles données, le résultat dépend d'hypothèses qui ne dépendent pas de la
            loi (croissance, démographie). C'est une raison de plus pour laquelle la loi peut être rouverte d'une année sur l'autre
            quand la trajectoire s'écarte des projections. Pour le détail du diagnostic, voir{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR sur la répartition</a>.
            Le COR ne présente pas ces chiffres comme une prévision, et nous ne le faisons pas non plus : aucune projection ne
            dit que le système « s'effondrera » ou, à l'inverse, qu'il sera équilibré.
          </p>

          <h2 id="evoluer">Pourquoi les règles peuvent-elles encore changer ?</h2>
          <Reponse>
            Parce qu'elles relèvent de la loi et que le système est ajusté régulièrement : une loi de financement de la sécurité
            sociale est votée chaque année, le COR publie de nouvelles projections chaque juin, et plusieurs leviers existent
            (cotisations, âge, durée, indexation, ressources). Aucun calendrier n'est donc définitivement acquis.
          </Reponse>
          <p>
            Le calendrier institutionnel donne le rythme. Selon nos repères, la loi de financement de la sécurité sociale suit
            ce cycle : {V5_CALENDRIER.plfss}. Le rapport annuel du COR paraît en {V5_CALENDRIER.corRapportAnnuel}. Chaque étape
            peut modifier une règle ou l'éclairer. Cette page ne traite que du droit et des chiffres sourcés : elle ne commente
            aucun débat politique.
          </p>
          <p>
            Les leviers possibles sont connus, sans que nous en recommandions un : relever les cotisations, modifier l'âge ou la
            durée, changer l'indexation des pensions, mobiliser d'autres ressources. Chacun a des effets différents selon les
            générations et les revenus. C'est pourquoi il est prudent de ne pas bâtir un projet de vie sur un seul paramètre
            d'aujourd'hui : l'âge légal, la durée d'assurance ou le mode de revalorisation que vous connaissez ne sont pas
            garantis pour la date de votre départ.
          </p>
          <p>
            Cette instabilité ne concerne pas que la répartition : les règles fiscales et les plafonds de l'épargne retraite peuvent
            eux aussi évoluer. Voir{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation</a>,
            dont le changement de règles. Aucun des deux systèmes n'est à l'abri d'un changement : ils exposent à des risques
            différents.
          </p>

          <h2 id="implications">Que cela implique-t-il pour préparer sa retraite ?</h2>
          <Reponse>
            Le niveau futur de la pension étant incertain, une piste de réflexion consiste à diversifier ses sources de revenus
            à la retraite : pension de répartition, épargne personnelle, éventuellement patrimoine immobilier ou activité réduite.
            Cela ne supprime pas l'incertitude, mais évite de dépendre d'un seul paramètre.
          </Reponse>
          <p>
            Les réformes ne disent pas dans quel sens les règles évolueront. Elles montrent seulement que les paramètres bougent.
            L'implication pratique n'est donc ni d'« abandonner la répartition » ni de « tout capitaliser » : c'est de connaître sa
            situation, de tester plusieurs hypothèses et de garder des marges. La page sur{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">la complémentarité de la répartition et de la capitalisation</a>{" "}
            développe cette idée, et celle sur{" "}
            <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">les droits futurs : ce qui est acquis et ce qui peut changer</a>{" "}
            distingue les droits déjà constitués de ceux qui dépendent de règles à venir.
          </p>
          <p>
            Épargner pour la retraite comporte aussi des risques : perte en capital possible, inflation, longévité, frais, fiscalité
            variable, blocage de l'épargne. Voir{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences et risques</a>.
            Le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a> présente
            les enveloppes (PER, assurance-vie, PEA, immobilier) et leurs limites. Selon votre statut, voir l'espace{" "}
            <a href="/professions-liberales">professions libérales</a>, l'espace <a href="/independants">indépendants</a> ou l'espace{" "}
            <a href="/salaries">salariés</a> ; pour la vue d'ensemble, voir{" "}
            <a href="/retraite-par-capitalisation">la page sur la retraite par capitalisation</a>.
          </p>

          <h2 id="exemple">Un exemple chiffré : que changent deux ans d'écart sur l'âge de départ ?</h2>
          <Reponse>
            Dans notre illustration, financer {euros(GRAND)} par mois pendant {DUREE} ans demande {euros(medianLong)} (scénario
            médian), contre {euros(medianCourt)} pour {DUREE - DECALAGE} ans : l'écart est de {euros(medianLong - medianCourt)}.
            Deux ans d'épargne en plus ajoutent environ {euros(medianEpargneGain)} avec {euros(REF)} par mois.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Il ne s'agit pas d'une prévision de réforme : il
            montre l'ordre de grandeur de ce que représente, pour un budget personnel, un décalage de {DECALAGE} ans dans le
            calendrier de départ, comparable à l'écart entre {REP.ageLegal.apres2010} et {REP.ageLegal.cibleLoi2023} ans. Hypothèses :
            complément visé de {euros(GRAND)} par mois en euros constants, retraite financée par le capital sur {DUREE} ans, ou
            {" "}{DUREE - DECALAGE} ans si le départ est décalé de {DECALAGE} ans ; versements de {euros(REF)} par mois pendant{" "}
            {HORIZON} ans, ou {HORIZON + DECALAGE} ans. Trois scénarios de rendement réel, à titre d'illustration et sans promesse.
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
            Lecture : plus le rendement réel est faible, plus un décalage pèse sur le capital à réunir, parce que le capital
            travaille moins. Dans le scénario défavorable, deux ans de retraite en moins à financer allègent le besoin de{" "}
            {euros(capitalPourRente(GRAND, D.rendementReelPct, DUREE) - capitalPourRente(GRAND, D.rendementReelPct, DUREE - DECALAGE))}.
            Dans le scénario favorable, l'allègement est de{" "}
            {euros(capitalPourRente(GRAND, F.rendementReelPct, DUREE) - capitalPourRente(GRAND, F.rendementReelPct, DUREE - DECALAGE))}.
            Ce calcul est symétrique : si une règle repousse un départ, il faut tenir deux ans de plus avec d'autres revenus. Un
            capital réservé à un « pont » entre l'arrêt d'activité et la pension est un exemple d'usage, non une recommandation.
          </p>
          <p>
            Pour mesurer l'effort mensuel correspondant à votre cas, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de tester ces hypothèses, et la page{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>{" "}
            en donne des repères par âge.
          </p>
          <ARetenir
            points={[
              `Les paramètres de la retraite (âge, durée, calcul, indexation) ont été modifiés à de multiples reprises depuis 1993, dont l'âge légal, passé de ${REP.ageLegal.avant2010} à ${REP.ageLegal.apres2010} ans en 2010.`,
              `La loi de 2023 vise ${REP.ageLegal.cibleLoi2023} ans, mais sa montée en charge est suspendue temporairement (article ${V5_LOI.lfss2026Article} de la loi de financement de la sécurité sociale pour 2026).`,
              `Selon le COR (rapport de ${V5_COR.millesime}), le solde du système serait de ${dec(V5_COR.soldeProjetePtPib[2070])} points de PIB en 2070 dans le scénario de référence : une projection sous hypothèses, non une prévision.`,
              "Les règles de demain ne sont pas connues : diversifier les sources de revenus est une piste de réflexion, sans garantie de résultat.",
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

          <h2 id="pour-qui">Pour qui cette lecture est-elle utile ?</h2>
          <PourQui
            pour={[
              "Une personne en milieu de carrière qui souhaite comprendre pourquoi les règles lui semblent instables.",
              "Quelqu'un qui prépare une estimation de pension et veut savoir ce qui peut encore bouger.",
              "Un lecteur qui compare plusieurs sources de revenus futurs (pension, épargne, patrimoine) sans parti pris.",
            ]}
            pasPour={[
              "Une personne qui attend une prévision de la prochaine réforme : nous n'en faisons pas et ne pouvons pas la prédire.",
              "Quelqu'un qui cherche un avis politique sur les choix de financement : cette page se limite aux faits et aux chiffres.",
              "Un assuré proche du départ qui a besoin d'une réponse sur son dossier : seul le régime concerné peut la donner.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <ul>
            <li>Raisonner sur l'âge légal de ses parents ou de ses collègues, sans vérifier l'âge applicable à sa propre génération.</li>
            <li>Confondre âge d'ouverture des droits et départ à taux plein : le second dépend aussi de la durée d'assurance.</li>
            <li>Supposer que la suspension de 2026 est définitive, ou au contraire qu'elle a supprimé la loi de 2023.</li>
            <li>Utiliser une estimation de pension ancienne sans la mettre à jour après un changement de règles.</li>
            <li>Conclure d'un changement de règles qu'une pension sera forcément plus basse (ou plus haute) : l'effet dépend du paramètre et de la carrière.</li>
            <li>Remplacer une incertitude par une autre : une épargne personnelle expose aussi à des risques (marché, inflation, frais, fiscalité).</li>
          </ul>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Quelles réformes seront votées dans les années qui viennent, et ce qu'elles changeront pour votre génération.</li>
            <li>Si la suspension sera prolongée, suivie d'une reprise du calendrier ou remplacée par une autre règle.</li>
            <li>Les hypothèses démographiques et économiques réelles : les projections du COR sont révisées chaque année.</li>
            <li>Le niveau de votre pension future : seule l'estimation officielle de votre régime, à une date donnée, s'en approche.</li>
            <li>Les chiffres de notre exemple sont des illustrations : ils ne préjugent d'aucun résultat.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Depuis 1993, la loi a ajusté à plusieurs reprises la durée d'assurance, l'âge, la base de calcul et l'indexation, et la
            suspension de 2026 montre que même un calendrier voté peut être décalé. Les projections du COR sont fondées sur des
            hypothèses révisées chaque année : elles décrivent un équilibre possible, non une certitude. L'enseignement n'est ni
            alarmiste ni rassurant : les règles qui vous concerneront à votre départ ne sont pas connues, et il est raisonnable de ne
            pas dépendre d'un seul paramètre.
          </p>
          <p>
            Pour situer votre cas, vous pouvez vérifier vos droits sur info-retraite.fr, puis estimer l'écart avec le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Si vous souhaitez en parler, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet d'examiner votre situation, sans engagement.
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
              de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations pédagogiques sur
              hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs. Les rendements passés ne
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
