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
  V5_COR,
  V5_DANGER_COR_VARIANTES,
  V5_FRANCE,
  V5_LOI,
  V5_SCENARIOS,
  V8_INCERTITUDE_ILLUSTRATION,
  V8_RATIO_HYPOTHESES,
  V8_REFORMES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalPourRente, versementPourCapital } from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ, VALEUR_SOUS_INDEXATION } from "../lib/vital-faq/incertitude.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const [PROD_BAS, PROD_REF, PROD_HAUT] = V5_COR.scenariosProductivite;
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const AGE_DEP = V5_SCENARIOS.ageDepart;
const PENSION = V5_FRANCE.pensionMoyenneBrute;
const { ecartsPensionPct: ECARTS, horizonEpargneAnnees: HORIZON, sousIndexationPtParAn: SOUS, anneesSousIndexation: ANNEES_SOUS } =
  V8_INCERTITUDE_ILLUSTRATION;
const MAJ = V8_REFORMES.maj;
const VAR = V5_COR.soldeProjete2070Variantes;
const DEP = V5_DANGER_COR_VARIANTES.depenses2070PibPct;
const jalon = (annee) => V8_REFORMES.jalons.find((j) => j.annee === annee);

const cas = ECARTS.map((e) => {
  const manque = (PENSION * e) / 100;
  return {
    e,
    manque,
    capD: capitalPourRente(manque, D.rendementReelPct, DUREE),
    capM: capitalPourRente(manque, M.rendementReelPct, DUREE),
    capF: capitalPourRente(manque, F.rendementReelPct, DUREE),
    effort: versementPourCapital(capitalPourRente(manque, M.rendementReelPct, DUREE), M.rendementReelPct, HORIZON),
  };
});
const cas10 = cas[1];
const perteSousIndex = 100 - VALEUR_SOUS_INDEXATION / 10;

const sources = pickSources(
  "infoRetraite",
  "assuranceRetraite",
  "cor2026Synthese",
  "cor2026Complet",
  "cor2025Synthese",
  "lfss2026",
  "carriereLongue2026",
  "drees2026",
  "spAgeDepart"
);

export default function GuideVitalIncertitude() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Droits à la retraite</span>
          <h1>Vos droits à la retraite futurs sont-ils certains ? Ce qui est connu, ce qui ne l'est pas</h1>
          <p className="sub">
            Publié le {MAJ} · mis à jour le {MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            vos trimestres et vos points sont enregistrés, mais le montant de votre pension sera calculé avec les règles en vigueur à votre départ, et elles peuvent encore changer. Le Conseil
            d'orientation des retraites (COR, rapport de juin 2026) projette un solde du système de{" "}
            {dec(V5_COR.soldeProjetePtPib[2070])} points de PIB en 2070 dans son scénario de référence
            (productivité de {pct(PROD_REF)} par an), et de {dec(VAR.productivite10)} à {dec(VAR.productivite04)} points
            selon la croissance retenue. Selon le même rapport, la pension moyenne passerait de{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} à {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} du
            revenu d'activité moyen entre 2025 et 2070. Un écart de {pct(cas10.e)} sur une pension moyenne de{" "}
            {euros(PENSION)} par mois représente {euros(cas10.manque)} mensuels à combler.
          </EnBref>

          <p>
            Vous avez 48 ans, vous venez de recevoir votre estimation de pension et le montant vous paraît correct. Sera-t-il encore valable dans quinze ans ? Personne ne peut le garantir : l'âge de départ, la revalorisation ou l'impôt peuvent changer d'ici là. Vous pouvez en revanche savoir ce qui est déjà acquis, le vérifier dès aujourd'hui et mesurer ce que vous coûterait une pension un peu plus faible. Pour le contexte général, lisez{" "}
<a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">
pourquoi la retraite par capitalisation est devenue vitale
</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["acquis", "Qu'est-ce qui est acquis dans mes droits à la retraite ?"],
              ["modifiable", "Qu'est-ce qui peut encore changer ?"],
              ["precedents", "Les règles ont-elles déjà changé pour des personnes proches du départ ?"],
              ["cor", "Que disent les scénarios du COR sur l'incertitude ?"],
              ["indexation", "Et si les pensions sont moins revalorisées que l'inflation ?"],
              ["exemple", "Combien coûterait un écart de pension à combler ?"],
              ["verifier", "Comment vérifier mes droits, étape par étape ?"],
              ["preparer", "Comment se préparer sans connaître les règles futures ?"],
              ["pour-qui", "Pour qui cette page est-elle utile ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["inconnues", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="acquis">Qu'est-ce qui est acquis dans mes droits à la retraite ?</h2>
          <Reponse>
            Les périodes et les cotisations déjà enregistrées sont acquises : trimestres dans le régime de base, points dans les régimes complémentaires, éléments de carrière. Vous les trouverez sur votre relevé de carrière. Le montant de la pension, lui, sera calculé avec les règles en vigueur au moment de votre départ.
          </Reponse>
          <Definition terme="Droits constitués">
            périodes d'activité, de cotisation ou assimilées déjà inscrites à votre compte auprès des régimes de retraite.
            Elles s'expriment en trimestres (régime de base) et en points (régimes complémentaires).
          </Definition>
          <Definition terme="Relevé de carrière">
            document officiel qui retrace, année par année, les revenus et les trimestres reportés par chaque régime. Il se
            consulte sur le portail officiel{" "}
            <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>.
          </Definition>
          <p>
            Tant que votre carrière est correctement reportée, vos droits constitués ne s'effacent pas. Mais des trimestres et des points ne sont pas encore des euros. Pour les convertir en pension, on applique des règles : âge à partir duquel le départ est possible, durée d'assurance
            exigée pour éviter une décote, mode de calcul du salaire de référence, valeur du point, revalorisation chaque
            année, prélèvements sociaux et impôt. Ces règles sont fixées par la loi ou par les partenaires sociaux et peuvent
            être modifiées pour l'avenir. La pension moyenne de droit direct en France est ainsi de {euros(PENSION)} bruts par
            mois pour {dec(V5_FRANCE.retraitesDroitDirectMillions2024)} millions de retraités de droit direct, selon la DREES
            (édition 2026, données 2024). Votre pension peut être très éloignée de cette moyenne.
          </p>
          <p>
            Les régimes changent avec le statut : retrouvez le vôtre dans l'
<a href="/salaries">espace salariés</a>, l'<a href="/independants">espace indépendants</a> ou l'
<a href="/professions-liberales">espace professions libérales</a>.
          </p>

          <h2 id="modifiable">Qu'est-ce qui peut encore changer dans ma retraite future ?</h2>
          <Reponse>
            Quatre grands paramètres peuvent évoluer : l'âge de départ, la durée d'assurance requise, l'indexation des
            pensions et la fiscalité ou les prélèvements. Chacun a déjà changé dans le passé, sans que l'on puisse dire s'il changera de nouveau. Faites donc vos calculs avec plusieurs montants de pension, dont un plus bas que l'estimation.
          </Reponse>
          <Tableau
            legende="Ce qui peut changer dans le calcul de la retraite, et ce qui a déjà changé"
colonnes={["Paramètre", "Ce qui est fixé aujourd'hui", "Précédent connu", "Où le contrôler"]}
            lignes={[
              [
                "Âge de départ",
                `Montée en charge de la réforme de 2023 suspendue jusqu'au 1er janvier 2028 (LFSS 2026, article ${V5_LOI.lfss2026Article}) ; âge conjoncturel de départ effectif de ${V5_LOI.ageEffectifFin2024} fin 2024`,
                `Âge légal relevé de 60 à 62 ans en ${jalon(2010).annee}, puis relèvement progressif prévu par la loi de ${jalon(2023).annee}`,
                "Service-Public.gouv.fr, L'Assurance retraite",
              ],
              [
                "Durée d'assurance",
                "Durée requise selon la génération, ajustée par la suspension de 2026",
                `Allongement progressif décidé en ${jalon(2014).annee}, puis accéléré en ${jalon(2023).annee}`,
                "Relevé de carrière, simulateur officiel",
              ],
              [
                "Indexation des pensions",
                "Revalorisation annuelle (1er janvier pour les régimes de base, 1er novembre pour l'Agirc-Arrco), selon les règles en vigueur",
                `Revalorisation indexée sur les prix depuis la réforme de ${jalon(1993).annee}`,
                "Annonces des régimes, textes de loi",
              ],
              [
                "Fiscalité et prélèvements",
                "Imposition de la pension au barème de l'impôt sur le revenu, prélèvements sociaux",
                "Les taux, les plafonds et les abattements ont évolué au fil des lois de finances",
                "impots.gouv.fr, Service-Public.gouv.fr",
              ],
            ]}
          />
          <p>
            Rien ne dit que ces paramètres vont changer, ni lesquels. Pour équilibrer le système, on peut jouer sur les cotisations, l'âge de départ, l'indexation ou les ressources, et nous ne tranchons pas entre ces options. Mesurez plutôt ce que chacune changerait pour vous : partir un an plus tard, ou toucher une pension qui augmente moins vite que les prix.
          </p>

          <h2 id="precedents">Les règles ont-elles déjà changé pour des personnes proches du départ ?</h2>
          <Reponse>
            Oui. Plusieurs lois ont modifié l'âge ou la durée en cours de carrière, y compris pour des assurés déjà proches
            de la retraite. La dernière en date, la loi de financement de la sécurité sociale pour 2026, a même suspendu temporairement une partie de la réforme de 2023. Les règles peuvent donc bouger dans les deux sens.
          </Reponse>
          <Tableau
            legende={`Chronologie des repères législatifs (source : ${V8_REFORMES.source.split(";")[0]} et autres, mise à jour du ${MAJ})`}
            colonnes={["Année", "Texte", "Contenu résumé"]}
            lignes={V8_REFORMES.jalons.map((j) => [String(j.annee), j.nom, j.contenu])}
          />
          <p>
            Les effets de chaque texte, génération par génération, sont expliqués dans notre guide sur les{" "}
<a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">réformes des retraites depuis 1993</a>. Pour les règles de départ, voyez{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ, les trimestres et la durée d'assurance</a>.
            Selon L'Assurance retraite (page mise à jour le 1er juin 2026), le départ anticipé pour carrière longue a aussi été décalé pour certaines générations. Si vous êtes concerné, contrôlez votre cas directement sur son site.
          </p>

          <h2 id="cor">Que disent les scénarios du COR sur l'incertitude ?</h2>
          <Reponse>
            Le COR calcule ce qui se passerait selon plusieurs hypothèses. Dans son rapport de juin 2026, il en retient trois pour la
            croissance de la productivité ({pct(PROD_BAS)}, {pct(PROD_REF)} et {pct(PROD_HAUT)} par an). Dans les
            trois cas, le système reste en besoin de financement en 2070 ; l'ampleur varie de {dec(VAR.productivite10)} à{" "}
            {dec(VAR.productivite04)} points de PIB.
          </Reponse>
          <Definition terme="COR (Conseil d'orientation des retraites)">
            instance publique chargée de suivre l'évolution des retraites en France. Elle publie un rapport annuel chaque
            mois de juin, avec des projections à long terme sous plusieurs hypothèses économiques et démographiques.
          </Definition>
          <Tableau
            legende={`Variantes du COR pour 2070 selon la productivité horaire (rapport de juin 2026, scénario de référence à ${pct(PROD_REF)})`}
            colonnes={["Hypothèse de productivité", "Dépenses de retraite en 2070 (% du PIB)", "Solde du système en 2070 (points de PIB)"]}
            lignes={[
              [`${pct(PROD_BAS)} par an (basse)`, pct(DEP.productivite04), dec(VAR.productivite04)],
              [`${pct(PROD_REF)} par an (référence)`, pct(DEP.productivite07), dec(VAR.productivite07)],
              [`${pct(PROD_HAUT)} par an (haute)`, pct(DEP.productivite10), dec(VAR.productivite10)],
            ]}
          />
          <p>
            Ces projections changent d'un rapport à l'autre. Le solde projeté pour 2070 est passé de {dec(V5_COR.coR2025Solde2070PtPib)} point de PIB (rapport de juin 2025) à{" "}
            {dec(V5_COR.soldeProjetePtPib[2070])} points (rapport de juin 2026), notamment à cause de nouvelles
            hypothèses démographiques (fécondité de {dec(V8_RATIO_HYPOTHESES.fecondite, 2)} enfant par femme au lieu de 1,8) ; selon le COR,
            la revalorisation Agirc-Arrco et l'intégration de la suspension de 2026 y contribuent aussi.
            Ne confondez pas non plus déficit projeté et pension réduite : la collectivité peut combler un besoin de financement de plusieurs façons. Selon le COR, la pension moyenne représenterait{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} du revenu d'activité moyen en 2070, contre{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} en 2025. La pension progresserait donc moins vite que les revenus, sans forcément baisser en euros.
          </p>
          <p>
            Le COR indique aussi un âge conjoncturel moyen de départ de {dec(V5_COR.ageDepartMoyen[2025])} ans en 2025, qui
            monterait à {dec(V5_COR.ageDepartMoyen.apres2040)} ans à partir des années 2040. Le déficit est expliqué dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR sur la répartition</a>,
            et la démographie dans{" "}
<a href="/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change">le ratio cotisants et retraités</a>.
          </p>
          <ARetenir
            points={[
              "Les droits constitués (trimestres, points) sont enregistrés ; leur conversion en pension dépend de règles modifiables.",
              `Le COR (juin 2026) projette un solde de ${dec(VAR.productivite10)} à ${dec(VAR.productivite04)} points de PIB en 2070 selon la productivité.`,
              `Le solde 2070 projeté a changé de ${dec(V5_COR.coR2025Solde2070PtPib)} à ${dec(V5_COR.soldeProjetePtPib[2070])} points de PIB entre deux rapports.`,
"Vous n'avez pas la main sur les règles, mais vous pouvez contrôler votre carrière sur info-retraite.fr dès aujourd'hui.",
            ]}
          />

          <h2 id="indexation">Et si les pensions sont moins revalorisées que l'inflation ?</h2>
          <Reponse>
            Vous perdez du pouvoir d'achat, un peu chaque année. Si une pension de {euros(1000)} est revalorisée
            chaque année {SOUS} point sous l'inflation, elle ne vaut plus que {euros(VALEUR_SOUS_INDEXATION)} d'aujourd'hui
            après {ANNEES_SOUS} ans : une perte d'environ {dec(perteSousIndex, 0)} %. Nous avons choisi cette hypothèse pour montrer l'effet du temps.
          </Reponse>
          <p>
            Une moindre indexation se remarque moins qu'un report de l'âge de départ. Un écart d'un point par an paraît faible, mais il se cumule. La revalorisation est décidée chaque année selon les règles en vigueur, qui peuvent évoluer. Pour voir ce que l'inflation fait à une pension et à un capital, lisez{" "}
            <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation et retraite : pension, capital et pouvoir d'achat</a>.
          </p>
          <p>
            Votre épargne n'y échappe pas : le pouvoir d'achat d'un capital dépend lui aussi de l'inflation et des frais. Voyez{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h2 id="exemple">Combien coûterait un écart de pension à combler ?</h2>
          <Reponse>
            Combler un écart de {pct(cas10.e)} sur une pension moyenne de {euros(PENSION)} revient à compenser{" "}
            {euros(cas10.manque)} par mois pendant {DUREE} ans. À rendement réel de {pct(M.rendementReelPct)}, il faut
            environ {euros(cas10.capM)} au départ, soit {euros(cas10.effort)} d'épargne mensuelle pendant {HORIZON} ans. Ce rendement n'est pas garanti.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Nous partons de la pension moyenne de droit
            direct ({euros(PENSION)} bruts par mois, DREES 2026). Nous supposons que la pension réellement versée est
            inférieure de {ECARTS.map((e) => pct(e)).join(", ").replace(/, ([^,]*)$/, " ou $1")} à celle que vous attendiez, par exemple à
            cause d'une durée plus longue, d'un âge décalé ou d'une indexation plus faible. Nous calculons le capital à
            détenir à {AGE_DEP} ans pour verser l'écart pendant {DUREE} ans, puis l'effort mensuel pour le constituer en {HORIZON} ans.
            Les calculs sont en euros constants, sans impôt, avec les trois scénarios de rendement réel de nos autres pages.
          </p>
          <Tableau
            legende={`Capital nécessaire à ${AGE_DEP} ans pour compenser l'écart pendant ${DUREE} ans, et effort mensuel sur ${HORIZON} ans (scénario médian)`}
            colonnes={[
              "Écart de pension",
              "Manque mensuel",
              `Capital à ${pct(D.rendementReelPct)} réel`,
              `Capital à ${pct(M.rendementReelPct)} réel`,
              `Capital à ${pct(F.rendementReelPct)} réel`,
              `Effort mensuel sur ${HORIZON} ans (${pct(M.rendementReelPct)})`,
            ]}
            lignes={cas.map((c) => [pct(c.e), euros(c.manque), euros(c.capD), euros(c.capM), euros(c.capF), euros(c.effort)])}
          />
          <p>
            Pour un écart de {pct(cas10.e)}, le manque mensuel est de {euros(cas10.manque)} ({euros(PENSION)} ×{" "}
            {cas10.e} %). Sur {DUREE} ans à {pct(M.rendementReelPct)} réel, le capital requis est de {euros(cas10.capM)} ; il
            serait de {euros(cas10.capD)} sans rendement réel et de {euros(cas10.capF)} à {pct(F.rendementReelPct)}. Un rendement réel négatif reste possible, et il faudrait alors davantage. L'effort mensuel de{" "}
{euros(cas10.effort)} sur {HORIZON} ans correspond au scénario médian. Refaites le calcul avec vos propres hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>
          <p>
            Vous n'avez pas forcément besoin d'épargner autant : si votre pension dépasse vos dépenses, une baisse de cette taille peut s'absorber sans capital. Pour des montants par âge, voyez{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a> et{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>.
          </p>

          <h2 id="verifier">Comment vérifier mes droits, étape par étape ?</h2>
          <Reponse>
            Consultez votre relevé de carrière sur info-retraite.fr et comparez-le à vos bulletins de salaire. Signalez les oublis aux caisses concernées, puis faites une estimation avec le simulateur officiel. Recommencez régulièrement : plus une erreur est ancienne, plus il est difficile de retrouver les justificatifs qui permettent de la corriger.
          </Reponse>
          <ol>
            <li>
              <strong>Ouvrez votre relevé de carrière</strong> sur{" "}
<a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>. Identifiez tous les régimes concernés (salarié, indépendant, fonction publique, régimes complémentaires).
            </li>
            <li>
              <strong>Comparez avec vos justificatifs</strong> : bulletins de salaire, contrats, attestations Pôle emploi ou
              France Travail, indemnités journalières. Cherchez les années manquantes, les employeurs oubliés, les périodes
              d'activité à l'étranger.
            </li>
            <li>
              <strong>Signalez les oublis</strong> au régime concerné avec les pièces justificatives. Une régularisation prend du temps, alors n'attendez pas l'année du départ.
            </li>
            <li>
              <strong>Faites une estimation</strong> : celle des régimes, disponible sur le portail, puis
              celle de notre <a href="/simulateur-retraite">simulateur de retraite</a> pour tester plusieurs hypothèses. Une
              estimation officielle suppose les règles actuelles : elle n'anticipe pas leurs changements éventuels.
            </li>
            <li>
              <strong>Gardez une trace</strong> : sauvegardez les relevés avec leur date, pour voir ce qui change d'une année sur l'autre.
            </li>
          </ol>
          <Tableau
            legende="Check-list de vérification des droits futurs"
            colonnes={["À contrôler", "Où", "Fréquence conseillée"]}
            lignes={[
              ["Carrière complète, employeurs et périodes", "info-retraite.fr (relevé de carrière)", "Régulièrement, et avant tout projet de départ"],
              ["Points de retraite complémentaire", "Espace de votre caisse complémentaire", "Chaque année"],
              ["Règles d'âge et de durée en vigueur", "Service-Public.gouv.fr, L'Assurance retraite", "À chaque loi ou annonce notable"],
              ["Estimation de la pension", "Simulateur officiel, puis notre simulateur", "Tous les deux à trois ans"],
              ["Épargne personnelle", "Contrats, relevés annuels", "Chaque année"],
            ]}
          />

          <h2 id="preparer">Comment se préparer sans connaître les règles futures ?</h2>
<Reponse>
Évitez de dépendre d'un seul revenu. À la retraite, vous pouvez en avoir plusieurs : la pension, l'épargne, éventuellement l'immobilier ou une activité. Testez aussi votre budget avec une pension plus faible que l'estimation. Chaque source de revenu a ses propres risques, et aucune combinaison ne protège de tout.
          </Reponse>
          <p>
            Votre pension dépend de la démographie, de l'économie et des règles de la collectivité. Votre épargne dépend des marchés, de l'inflation, des frais et de la durée de votre vie. En ayant les deux, vous ne faites pas reposer tout votre revenu sur un seul type de risque. Pour savoir comment les doser, lisez{" "}
<a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">répartition et capitalisation : quelle part ?</a>{" "}
Le{" "}
<a href="/guide/capitalisation-ou-repartition-differences-risques">comparatif capitalisation ou répartition</a>{" "}
présente leurs différences. Tous nos guides sont réunis sur la page{" "}
<a href="/retraite-par-capitalisation">retraite par capitalisation</a>, à commencer par le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>
          <p>
            Épargner a aussi un coût : des frais, de l'impôt, de l'argent parfois bloqué et un risque de perte en capital. Il faut enfin que ce capital dure aussi longtemps que vous, ce que nous chiffrons dans{" "}
<a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">retraite longue : comment la financer</a>. Pour regarder ce que cela donnerait dans votre cas, vous pouvez réserver un <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="pour-qui">Pour qui cette page est-elle utile ?</h2>
          <PourQui
            pour={[
              "Un salarié, un indépendant ou un professionnel libéral qui veut comprendre ce qui est acquis et ce qui ne l'est pas.",
              "Une personne qui a reçu un relevé de carrière ou une estimation et se demande si elle peut s'y fier.",
              "Quelqu'un qui n'ose pas épargner par peur d'un changement de règles, ou qui ne fait rien parce qu'il compte entièrement sur sa pension.",
            ]}
            pasPour={[
              "Une personne qui cherche une prévision du montant exact de sa future pension : aucune source fiable ne peut la fournir.",
              "Quelqu'un qui souhaite un avis politique sur le système : nous n'en donnons pas.",
"Une personne à quelques mois du départ : adressez-vous directement à vos caisses pour connaître vos droits.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <ul>
            <li>Croire qu'une estimation officielle est une garantie : elle est calculée avec les règles du jour.</li>
            <li>Ne jamais vérifier son relevé de carrière, puis découvrir des années manquantes au moment du départ.</li>
            <li>Croire qu'un déficit projeté entraîne automatiquement une baisse de la pension.</li>
<li>Prendre une projection du COR pour un fait : elle dépend des hypothèses retenues.</li>
            <li>Réagir à l'incertitude en plaçant tout sur un seul support ou un seul produit, ce qui crée un nouveau risque.</li>
            <li>Attendre de connaître les règles définitives pour agir : elles peuvent changer jusqu'à votre départ.</li>
          </ul>

          <h2 id="inconnues">Ce que nous ne savons pas</h2>
          <ul>
            <li>Si, quand et comment l'âge de départ, la durée d'assurance ou l'indexation seront modifiés à nouveau.</li>
            <li>Laquelle des hypothèses du COR (croissance, démographie, emploi) se rapprochera de la réalité.</li>
            <li>L'évolution de la fiscalité des pensions et de l'épargne retraite sur les prochaines décennies.</li>
            <li>Votre carrière future : revenus, interruptions, changements de statut, que nous ne pouvons pas projeter.</li>
            <li>Les rendements, l'inflation et les frais réels que vous rencontrerez si vous épargnez.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
<p>
Contrôlez votre relevé de carrière cette année, même si votre départ est loin : les justificatifs sont plus faciles à retrouver maintenant. Refaites ensuite votre budget de retraite avec une pension inférieure de {pct(cas10.e)} à l'estimation.
</p>
<p>
Si ce budget tient, vous avez de la marge. S'il ne tient pas, il vous faut une autre source de revenu, un départ plus tardif ou des dépenses plus basses. Le <a href="/simulateur-retraite">simulateur de retraite</a> permet de comparer ces options, et nous pouvons les regarder avec vous lors d'un <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale", "Pourquoi la retraite par capitalisation est devenue vitale"],
              ["/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change", "Réformes des retraites depuis 1993 : ce qui a changé"],
              ["/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat", "Inflation et retraite : pension, capital et pouvoir d'achat"],
              ["/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor", "La retraite par répartition est-elle en danger ? Ce que dit le COR"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite et son taux de remplacement"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />
          <Sources sources={sources} />
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs.
              Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte en
              capital, d'illiquidité, de frais et de changement de fiscalité. Les règles citées sont celles connues au {MAJ}
              et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Faire le point sur vos droits et sur ce qu'il vous manquerait" />
    </>
  );
}
