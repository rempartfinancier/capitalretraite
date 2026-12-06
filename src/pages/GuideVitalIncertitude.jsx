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
          <span className="eyebrow">Guide · La retraite par capitalisation est devenue vitale · Incertitude</span>
          <h1>Vos droits à la retraite futurs sont-ils certains ? Ce qui est connu, ce qui ne l'est pas</h1>
          <p className="sub">
            Publié le {MAJ} · mis à jour le {MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            les droits déjà constitués (trimestres, points) sont enregistrés, mais le montant de votre pension
            dépend de règles appliquées au moment du départ, et elles peuvent encore changer. Le Conseil
            d'orientation des retraites (COR, rapport de juin 2026) projette un solde du système de{" "}
            {dec(V5_COR.soldeProjetePtPib[2070])} points de PIB en 2070 dans son scénario de référence
            (productivité de {pct(PROD_REF)} par an), et de {dec(VAR.productivite10)} à {dec(VAR.productivite04)} points
            selon la croissance retenue. Selon le même rapport, la pension moyenne passerait de{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} à {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} du
            revenu d'activité moyen entre 2025 et 2070. Un écart de {pct(cas10.e)} sur une pension moyenne de{" "}
            {euros(PENSION)} par mois représente {euros(cas10.manque)} mensuels à combler : ni un drame ni un détail.
          </EnBref>

          <p>
            Une salariée de 48 ans reçoit son relevé de carrière. Le chiffre affiché lui paraît rassurant. Elle se
            demande pourtant s'il sera encore valable dans quinze ans : l'âge de départ sera-t-il le même, la pension
            sera-t-elle revalorisée comme l'inflation, les règles fiscales resteront-elles identiques ? Ces questions
            sont légitimes, et personne ne peut y répondre avec certitude. Cette page distingue ce qui est acquis, ce qui
            est modifiable et ce que l'on peut vérifier dès aujourd'hui. Elle fait partie de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">
              pourquoi la retraite par capitalisation est devenue vitale
            </a>{" "}
            et ne cherche pas à prédire l'avenir du système par répartition : elle aide à préparer plusieurs avenirs possibles.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["acquis", "Qu'est-ce qui est acquis dans mes droits à la retraite ?"],
              ["modifiable", "Qu'est-ce qui peut encore changer ?"],
              ["precedents", "Les règles ont-elles déjà changé pour des personnes proches du départ ?"],
              ["cor", "Que disent les scénarios du COR sur l'incertitude ?"],
              ["indexation", "Et si les pensions sont moins revalorisées que l'inflation ?"],
              ["exemple", "Combien coûterait de combler un écart de pension ?"],
              ["verifier", "Comment vérifier mes droits, étape par étape ?"],
              ["preparer", "Comment se préparer à une incertitude que l'on ne peut pas lever ?"],
              ["pour-qui", "Pour qui cette page est-elle utile ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["inconnues", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="acquis">Qu'est-ce qui est acquis dans mes droits à la retraite ?</h2>
          <Reponse>
            Ce qui est acquis, ce sont les périodes et les cotisations enregistrées : trimestres dans le régime de base,
            points dans les régimes complémentaires, éléments de carrière. Votre relevé de carrière les recense. Le montant
            final de la pension, lui, résulte de règles de calcul appliquées au moment de votre départ.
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
            La distinction compte. Vos droits constitués sont des données de fait : tant que votre carrière est
            correctement reportée, elles ne s'effacent pas. Mais ils ne sont pas, à eux seuls, une pension en euros. Pour en
            faire une pension, il faut appliquer des règles : âge à partir duquel le départ est possible, durée d'assurance
            exigée pour éviter une décote, mode de calcul du salaire de référence, valeur du point, revalorisation chaque
            année, prélèvements sociaux et impôt. Ces règles sont fixées par la loi ou par les partenaires sociaux et peuvent
            être modifiées pour l'avenir. La pension moyenne de droit direct en France est ainsi de {euros(PENSION)} bruts par
            mois pour {dec(V5_FRANCE.retraitesDroitDirectMillions2024)} millions de retraités de droit direct, selon la DREES
            (édition 2026, données 2024) : une moyenne, qui ne dit rien de votre cas.
          </p>
          <p>
            Selon votre statut, les droits et les points ne se lisent pas de la même façon. Voir l'
            <a href="/salaries">espace salariés</a>, l'<a href="/independants">espace indépendants</a> ou l'
            <a href="/professions-liberales">espace professions libérales</a> pour les régimes qui vous concernent.
          </p>

          <h2 id="modifiable">Qu'est-ce qui peut encore changer dans ma retraite future ?</h2>
          <Reponse>
            Quatre grands paramètres peuvent évoluer : l'âge de départ, la durée d'assurance requise, l'indexation des
            pensions et la fiscalité ou les prélèvements. Chacun a déjà changé dans le passé, sans que l'on puisse dire
            s'il changera de nouveau. Le plus prudent est de raisonner par scénarios plutôt que sur un chiffre unique.
          </Reponse>
          <Tableau
            legende="Paramètres modifiables de la retraite et précédents connus (sans prédiction)"
            colonnes={["Paramètre", "Ce qui est fixé aujourd'hui", "Précédent connu", "Où se vérifier"]}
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
            Ce tableau ne dit pas que ces paramètres vont changer : il dit qu'ils sont réglables, et que le système peut
            évoluer par plusieurs leviers (cotisations, âge de départ, indexation, ressources). Nous ne tranchons pas entre
            eux. Notre rôle est de vous aider à mesurer ce qui se passerait pour vous si l'un de ces leviers était actionné.
          </p>

          <h2 id="precedents">Les règles ont-elles déjà changé pour des personnes proches du départ ?</h2>
          <Reponse>
            Oui. Plusieurs lois ont modifié l'âge ou la durée en cours de carrière, y compris pour des assurés déjà proches
            de la retraite. La dernière en date, la loi de financement de la sécurité sociale pour 2026, a même suspendu
            temporairement une partie de la réforme de 2023. L'histoire montre que les règles ne sont pas figées.
          </Reponse>
          <Tableau
            legende={`Chronologie des repères législatifs (source : ${V8_REFORMES.source.split(";")[0]} et autres, mise à jour du ${MAJ})`}
            colonnes={["Année", "Texte", "Contenu résumé"]}
            lignes={V8_REFORMES.jalons.map((j) => [String(j.annee), j.nom, j.contenu])}
          />
          <p>
            Cette liste est volontairement factuelle. Pour le détail, la lecture par génération et les effets de chaque
            texte, voir notre page{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">réformes des retraites depuis 1993</a>. Pour
            les règles de départ en détail, voir{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ, les trimestres et la durée d'assurance</a>.
            Selon L'Assurance retraite (page mise à jour le 1er juin 2026), le départ anticipé pour carrière longue a aussi
            été décalé pour certaines générations : ce type de détail se vérifie sur le site de l'organisme, pas dans un guide.
          </p>

          <h2 id="cor">Que disent les scénarios du COR sur l'incertitude ?</h2>
          <Reponse>
            Le COR ne prévoit pas : il projette selon des hypothèses. Dans son rapport de juin 2026, il retient trois
            hypothèses de croissance de la productivité ({pct(PROD_BAS)}, {pct(PROD_REF)} et {pct(PROD_HAUT)} par an). Dans les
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
            Deux points méritent d'être lus avec prudence. Le premier : ces projections changent d'un rapport à l'autre. Le
            solde projeté pour 2070 est passé de {dec(V5_COR.coR2025Solde2070PtPib)} point de PIB (rapport de juin 2025) à{" "}
            {dec(V5_COR.soldeProjetePtPib[2070])} points (rapport de juin 2026), notamment à cause de nouvelles
            hypothèses démographiques (fécondité de {dec(V8_RATIO_HYPOTHESES.fecondite, 2)} enfant par femme au lieu de 1,8) ; selon le COR,
            la revalorisation Agirc-Arrco et l'intégration de la suspension de 2026 y contribuent aussi.
            Le second : un déficit projeté n'est pas une pension réduite. Il indique un besoin de financement que la
            collectivité peut combler de plusieurs façons. Selon le COR, la pension moyenne représenterait{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} du revenu d'activité moyen en 2070, contre{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} en 2025 : cela traduit une pension qui progresse moins vite
            que les revenus, pas nécessairement une pension qui baisse en euros.
          </p>
          <p>
            Le COR indique aussi un âge conjoncturel moyen de départ de {dec(V5_COR.ageDepartMoyen[2025])} ans en 2025, qui
            monterait à {dec(V5_COR.ageDepartMoyen.apres2040)} ans à partir des années 2040. Pour en savoir plus sur le contexte
            du déficit, voir{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR sur la répartition</a>,
            et pour l'évolution démographique,{" "}
            <a href="/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change">le ratio cotisants et retraités</a>.
          </p>
          <ARetenir
            points={[
              "Les droits constitués (trimestres, points) sont enregistrés ; leur conversion en pension dépend de règles modifiables.",
              `Le COR (juin 2026) projette un solde de ${dec(VAR.productivite10)} à ${dec(VAR.productivite04)} points de PIB en 2070 selon la productivité : c'est une fourchette, pas une certitude.`,
              `Le solde 2070 projeté a changé de ${dec(V5_COR.coR2025Solde2070PtPib)} à ${dec(V5_COR.soldeProjetePtPib[2070])} points de PIB entre deux rapports : les projections elles-mêmes sont incertaines.`,
              "Vérifier sa carrière sur info-retraite.fr est la seule démarche entièrement sous votre contrôle.",
            ]}
          />

          <h2 id="indexation">Et si les pensions sont moins revalorisées que l'inflation ?</h2>
          <Reponse>
            Le pouvoir d'achat de la pension diminue progressivement. Si une pension de {euros(1000)} est revalorisée
            chaque année {SOUS} point sous l'inflation, elle ne vaut plus que {euros(VALEUR_SOUS_INDEXATION)} d'aujourd'hui
            après {ANNEES_SOUS} ans : une perte d'environ {dec(perteSousIndex, 0)} %. Cette hypothèse est illustrative, sans
            prédiction.
          </Reponse>
          <p>
            L'indexation est l'un des leviers les plus discrets. Un écart d'un point par an paraît faible, mais il se cumule.
            Nous ne disons pas que ce scénario se produira ; nous montrons simplement qu'un petit écart répété pèse autant
            qu'un changement ponctuel plus visible. La revalorisation de la pension est décidée chaque année selon les règles
            en vigueur, et ces règles peuvent évoluer. Pour une vue d'ensemble de l'érosion du pouvoir d'achat, voir{" "}
            <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation et retraite : pension, capital et pouvoir d'achat</a>.
          </p>
          <p>
            Le même raisonnement s'applique à votre propre épargne : si vous constituez un capital, son pouvoir d'achat
            dépend aussi de l'inflation et des frais. Nous y revenons dans le guide{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h2 id="exemple">Combien coûterait de combler un écart de pension ?</h2>
          <Reponse>
            Combler un écart de {pct(cas10.e)} sur une pension moyenne de {euros(PENSION)} revient à compenser{" "}
            {euros(cas10.manque)} par mois pendant {DUREE} ans. À rendement réel de {pct(M.rendementReelPct)}, il faut
            environ {euros(cas10.capM)} au départ, soit {euros(cas10.effort)} d'épargne mensuelle pendant {HORIZON} ans.
            Illustration, sans promesse.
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
            Lecture : pour un écart de {pct(cas10.e)}, le manque mensuel est de {euros(cas10.manque)} ({euros(PENSION)} ×{" "}
            {cas10.e} %). Sur {DUREE} ans à {pct(M.rendementReelPct)} réel, le capital requis est de {euros(cas10.capM)} ; il
            serait de {euros(cas10.capD)} sans rendement réel et de {euros(cas10.capF)} à {pct(F.rendementReelPct)}. Le scénario
            défavorable n'est pas un plancher : un rendement réel négatif reste possible. L'effort mensuel de{" "}
            {euros(cas10.effort)} sur {HORIZON} ans se calcule dans le même scénario médian, sans garantie ; il se refait avec
            vos propres hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>
          <p>
            Cet exemple ne dit pas qu'il faut épargner cette somme. Il montre l'ordre de grandeur d'un écart hypothétique et ce
            qu'implique une compensation par l'épargne. Pour des efforts d'épargne par âge, voir{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a> et{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>.
          </p>

          <h2 id="verifier">Comment vérifier mes droits, étape par étape ?</h2>
          <Reponse>
            Quelques vérifications permettent de lever la part d'incertitude qui dépend de vous : consulter votre relevé de
            carrière sur info-retraite.fr, le comparer à vos bulletins de salaire, signaler les oublis aux caisses concernées,
            puis faire une estimation indicative avec le simulateur officiel. À refaire régulièrement.
          </Reponse>
          <ol>
            <li>
              <strong>Ouvrir son relevé de carrière</strong> sur{" "}
              <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>. Identifier
              tous les régimes concernés (salarié, indépendant, fonction publique, régimes complémentaires).
            </li>
            <li>
              <strong>Comparer avec ses justificatifs</strong> : bulletins de salaire, contrats, attestations Pôle emploi ou
              France Travail, indemnités journalières. Chercher les années manquantes, les employeurs oubliés, les périodes
              d'activité à l'étranger.
            </li>
            <li>
              <strong>Signaler les oublis</strong> au régime concerné avec les pièces justificatives. Une régularisation
              prend du temps : mieux vaut s'y prendre bien avant le départ.
            </li>
            <li>
              <strong>Utiliser une estimation indicative</strong> : celle des régimes, disponible sur le portail, puis
              celle de notre <a href="/simulateur-retraite">simulateur de retraite</a> pour tester plusieurs hypothèses. Une
              estimation officielle suppose les règles actuelles : elle n'anticipe pas leurs changements éventuels.
            </li>
            <li>
              <strong>Garder une trace</strong> : sauvegarder les relevés avec leur date, pour mesurer les écarts d'une année
              sur l'autre.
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
              ["Épargne personnelle et enveloppes", "Contrats, relevés annuels", "Chaque année"],
            ]}
          />

          <h2 id="preparer">Comment se préparer à une incertitude que l'on ne peut pas lever ?</h2>
          <Reponse>
            On ne supprime pas l'incertitude, on la répartit. Cela passe par la connaissance de ses droits, plusieurs sources
            de revenu à la retraite (pension, épargne, éventuellement immobilier ou activité) et un budget testé sur
            plusieurs scénarios. Aucune combinaison ne protège de tout : chaque source a ses propres risques.
          </Reponse>
          <p>
            La répartition et la capitalisation ne sont pas des adversaires : elles portent des risques différents. La
            première dépend de la démographie, de l'économie et des règles de la collectivité. La seconde dépend des marchés,
            de l'inflation, des frais et de la durée de vie. Posséder les deux revient à ne pas faire reposer tout son revenu
            sur un seul type de risque. Notre page{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">répartition et capitalisation : quelle part ?</a>{" "}
            détaille cette complémentarité, et le{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">comparatif capitalisation ou répartition</a>{" "}
            en expose les différences. Pour une vue d'ensemble, voir{" "}
            <a href="/retraite-par-capitalisation">le hub retraite par capitalisation</a> et le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>
          <p>
            Épargner pour sa retraite a aussi un coût : frais, fiscalité, blocage de l'argent, risque de perte en capital. Un
            capital n'est jamais une garantie. Si vous souhaitez regarder ce qu'une telle démarche impliquerait dans votre
            cas, le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> est un point de départ, sans pression.
            Pour comprendre l'effet de la durée de vie sur ces choix, voir{" "}
            <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">retraite longue : comment la financer</a>.
          </p>

          <h2 id="pour-qui">Pour qui cette page est-elle utile ?</h2>
          <PourQui
            pour={[
              "Un salarié, un indépendant ou un professionnel libéral qui veut comprendre ce qui est acquis et ce qui ne l'est pas.",
              "Une personne qui a reçu un relevé de carrière ou une estimation et se demande si elle peut s'y fier.",
              "Quelqu'un qui hésite à épargner par peur d'un changement de règles, ou à ne rien faire par confiance totale : les deux méritent d'être questionnés.",
            ]}
            pasPour={[
              "Une personne qui cherche une prévision du montant exact de sa future pension : aucune source fiable ne peut la fournir.",
              "Quelqu'un qui souhaite un avis politique sur le système : nous restons factuels.",
              "Une personne qui attend un conseil personnalisé : cette page est pédagogique, elle ne remplace pas un entretien individuel.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <ul>
            <li>Croire qu'une estimation officielle est une garantie : elle est calculée avec les règles du jour.</li>
            <li>Ne jamais vérifier son relevé de carrière, puis découvrir des années manquantes au moment du départ.</li>
            <li>Confondre déficit projeté et baisse automatique de la pension : ce sont deux choses différentes.</li>
            <li>Conclure d'une projection à un fait : le COR présente des hypothèses, pas un futur écrit.</li>
            <li>Réagir à l'incertitude en plaçant tout sur un seul support ou un seul produit, ce qui crée un nouveau risque.</li>
            <li>Attendre que l'incertitude soit levée pour agir : elle ne le sera jamais complètement.</li>
          </ul>

          <h2 id="inconnues">Ce que nous ne savons pas</h2>
          <ul>
            <li>Si, quand et comment l'âge de départ, la durée d'assurance ou l'indexation seront modifiés à nouveau.</li>
            <li>Laquelle des hypothèses du COR (croissance, démographie, emploi) se rapprochera de la réalité.</li>
            <li>L'évolution de la fiscalité des pensions et de l'épargne retraite sur les prochaines décennies.</li>
            <li>Votre carrière future : revenus, interruptions, changements de statut, que nous ne pouvons pas projeter.</li>
            <li>Les rendements, l'inflation et les frais réels que vous rencontrerez si vous épargnez : nos exemples sont des illustrations.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Vos droits futurs reposent sur deux couches : des périodes et des points déjà inscrits, que vous pouvez vérifier
            et corriger, et des règles de calcul qui s'appliqueront à votre départ, que vous ne contrôlez pas. L'histoire
            des réformes et les variantes du COR montrent que la seconde couche reste mobile. Cela ne signifie ni que la
            pension s'effondrera ni qu'elle restera identique : cela signifie que l'incertitude est une donnée à intégrer.
          </p>
          <p>
            Ce que l'on peut faire : vérifier sa carrière, tester son budget avec des pensions plus faibles que prévu, et
            décider, selon sa situation, s'il est utile de se constituer une autre source de revenu. Pour passer de l'analyse
            à une première estimation, utilisez le <a href="/simulateur-retraite">simulateur de retraite</a> ou prenez rendez-vous
            pour un <a href="/bilan-retraite">bilan retraite</a>. Selon votre statut, voir l'
            <a href="/salaries">espace salariés</a>, l'<a href="/independants">espace indépendants</a> ou l'
            <a href="/professions-liberales">espace professions libérales</a>.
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
      <CtaBanner title="Vérifier ce qui est acquis et préparer ce qui ne l'est pas : un point de départ pour votre bilan retraite." />
    </>
  );
}
