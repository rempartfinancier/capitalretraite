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
  V5_COR_RATIO_COTISANTS,
  V5_DANGER_COR_VARIANTES,
  V5_SCENARIOS,
  V8_RATIO_HYPOTHESES,
  V8_REFORMES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { capitalPourRente, versementPourCapital } from "../lib/capitalisation-calculs.js";
import { FAQ } from "../lib/vital-faq/ratio.js";

// ---- Paramètres et calculs (chiffres sourcés lus dans hypotheses.js ; seules les hypothèses d'illustration sont ici) ----
const MAJ = V8_REFORMES.maj;
const R = V5_COR.ratio20_64sur65plus;
const C = V5_COR_RATIO_COTISANTS;
const P = V5_COR.pensionRelativeRevenuActivitePct;
const DEP = V5_COR.depensesPibPct;
const RES = V5_COR.ressourcesPibPct;
const DEP70 = V5_DANGER_COR_VARIANTES.depenses2070PibPct;
const [PROD_BAS, PROD_REF, PROD_HAUT] = V5_COR.scenariosProductivite;
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const AGE_DEP = V5_SCENARIOS.ageDepart;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });

// Hypothèses d'illustration (exemples composites, sans lien avec un cas réel)
const REVENU_ILLUSTRATIF = 2500; // € par mois, revenu d'activité d'un cas composite
const PENSION_ILLUSTRATIVE = 1000; // € par mois, pension d'un second cas composite
const HORIZON_EPARGNE = DUREE; // années de versements avant le départ (cas composite d'un épargnant de 40 ans)

// Exemple 1 : effet arithmétique d'un ratio qui baisse, « toutes choses égales par ailleurs »
const facteurRatio = C[2070] / C[2025];
const pensionSiRienNeBouge = PENSION_ILLUSTRATIVE * facteurRatio;
const baisseArithmetiquePct = (1 - facteurRatio) * 100;
const facteurCor = P[2070] / P[2025];
const baisseCorPct = (1 - facteurCor) * 100;

// Exemple 2 : écart entre les deux niveaux relatifs de pension du COR, converti en épargne
const pensionRel2025 = (REVENU_ILLUSTRATIF * P[2025]) / 100;
const pensionRel2070 = (REVENU_ILLUSTRATIF * P[2070]) / 100;
const ecart = pensionRel2025 - pensionRel2070;
const scenarios = [D, M, F];
const capitaux = scenarios.map((s) => capitalPourRente(ecart, s.rendementReelPct, DUREE));
const versements = scenarios.map((s, i) => versementPourCapital(capitaux[i], s.rendementReelPct, HORIZON_EPARGNE));
const totalVerseMedian = versements[1] * 12 * HORIZON_EPARGNE;

const lignesEvolution = [
  ["Rapport démographique 20-64 ans / 65 ans et plus", dec(R[2009]), dec(R[2025]), dec(R[2070], 2)],
  ["Ratio cotisants / retraités de droit direct", `${dec(C[2002])} (en 2002)`, dec(C[2025]), dec(C[2070])],
  [
    "Effectifs : cotisants (millions)",
    "—",
    dec(V5_COR.cotisants2025Millions),
    dec(V5_COR.cotisants2070Millions),
  ],
  [
    "Effectifs : retraités de droit direct (millions)",
    "—",
    dec(V5_COR.retraitesDroitDirect2025Millions),
    dec(V5_COR.retraitesDroitDirect2070Millions),
  ],
];

const lignesMesure = [
  ["Le nombre de personnes qui cotisent pour une personne qui perçoit une pension", "Le niveau des salaires, donc le montant des cotisations versées par chaque cotisant"],
  ["La pression démographique : plus de retraités pour chaque actif", "Le taux de cotisation, qui peut être modifié"],
  ["Une tendance de long terme, très lente et prévisible dans ses grandes lignes", "L'âge et la durée de départ, qui peuvent être décalés"],
  ["Un point de départ pour comprendre le financement par répartition", "Le montant des pensions et leur indexation"],
  ["Une donnée qui s'améliore ou se dégrade selon l'emploi et les hypothèses", "Les autres ressources du système et le solde réel"],
];

const lignesLeviers = [
  ["Cotisations", "Augmenter les ressources du système", "Pèse sur les salaires et sur le coût du travail"],
  ["Âge ou durée de départ", "Réduire le nombre d'années de pension et allonger les cotisations", "Inégal selon les carrières, les métiers et la santé"],
  ["Niveau ou indexation des pensions", "Contenir les dépenses", "Pèse sur le niveau de vie relatif des retraités"],
  ["Ressources affectées", "Compléter les cotisations par d'autres financements", "Dépend de choix budgétaires"],
  ["Emploi et productivité", "Augmenter l'assiette des cotisations", "Dépend de l'économie, peu pilotable à court terme"],
];

const lignesEpargne = scenarios.map((s, i) => [
  `${s.libelle.charAt(0).toUpperCase() + s.libelle.slice(1)} (${pct(s.rendementReelPct)} réel par an)`,
  euros(capitaux[i]),
  euros(versements[i]),
]);

const sources = pickSources("cor2026Synthese", "cor2026Complet", "cor2026", "infoRetraite", "assuranceRetraite", "spAgeDepart");

export default function GuideVitalRatio() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Démographie et retraite</span>
          <h1>Ratio cotisants/retraités : ce que le vieillissement change pour votre retraite</h1>
          <p className="sub">
            Publié le {MAJ} · mis à jour le {MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            selon le COR (rapport de juin 2026), le rapport entre les 20-64 ans et les 65 ans et plus est passé de{" "}
            {dec(R[2009])} en 2009 à {dec(R[2025])} en 2025, et serait d'environ {dec(R[2070], 2)} en 2070 dans son scénario
            de référence. Le ratio entre cotisants et retraités de droit direct passerait de {dec(C[2025])} à environ{" "}
            {dec(C[2070])}. Cela ne veut pas dire que les pensions baisseraient d'autant : les règles, les cotisations et l'emploi comptent aussi. Le COR projette une pension moyenne égale à {pct(P[2070])} du
            revenu d'activité moyen en 2070, contre {pct(P[2025])} en 2025.
          </EnBref>

          <p>
            On vous a sans doute dit qu'il y avait autrefois plus de trois actifs pour un retraité, et qu'il n'y en aurait bientôt guère plus de un et demi. Que faut-il en conclure pour votre pension ? Moins que ce que l'on entend souvent, parce que ce chiffre laisse de côté les salaires, l'âge de départ et les cotisations. Nous le mettons ici en regard des projections du COR, puis nous calculons ce que l'écart représente en épargne. Sur les finances du système, lisez aussi{" "}
<a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">la retraite par répartition est-elle en danger ?</a>{" "}
et, pour le contexte général,{" "}
<a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["definition", "Qu'est-ce que le ratio cotisants/retraités ?"],
              ["evolution", "Comment le ratio a-t-il évolué, et que projette le COR ?"],
              ["causes", "Pourquoi le ratio baisse-t-il ?"],
              ["mesure", "Que mesure-t-il, et que ne mesure-t-il pas ?"],
              ["arithmetique", "Que se passerait-il si rien ne s'ajustait ?"],
              ["leviers", "Que peut-on changer dans le système ?"],
              ["epargne", "Quel lien avec l'épargne personnelle ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["pour-qui", "Pour qui cette page est utile"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Ce qu'il faut en conclure pour vous"],
            ]}
          />

          <h2 id="definition">Qu'est-ce que le ratio cotisants/retraités ?</h2>
          <Reponse>
            C'est le nombre de personnes qui cotisent pour chaque retraité. On le calcule de deux façons : en
            comparant des tranches d'âge (20-64 ans et 65 ans et plus), ou en comptant les cotisants réellement en
            emploi et les retraités de droit direct. Les deux indicateurs donnent des niveaux différents, mais des
            tendances proches.
          </Reponse>
          <Definition terme="Retraite par répartition">
            système dans lequel les cotisations versées aujourd'hui par les actifs financent les pensions versées
            aujourd'hui aux retraités. Comme il n'y a pas de compte individuel qui se remplit, le nombre de cotisants par retraité compte beaucoup.
          </Definition>
          <Definition terme="Retraité de droit direct">
            personne qui perçoit une pension au titre de ses propres cotisations, par opposition à la pension de
            réversion, versée au titre du droit d'un conjoint décédé.
          </Definition>
          <p>
            Le ratio démographique 20-64 ans / 65 ans et plus est le plus simple à lire : il ne dépend que de la
            pyramide des âges. Le ratio cotisants/retraités est plus proche du fonctionnement réel, mais il dépend
            de l'emploi, du chômage, de l'âge de départ et des carrières. On les confond souvent : nous précisons donc à chaque fois duquel des deux nous parlons.
          </p>

          <h2 id="evolution">Comment le ratio a-t-il évolué, et que projette le COR ?</h2>
          <Reponse>
            Selon le COR (rapport de juin 2026), le rapport 20-64 ans / 65 ans et plus est passé de {dec(R[2009])} en
            2009 à {dec(R[2025])} en 2025 (donnée provisoire) et atteindrait environ {dec(R[2070], 2)} en 2070. Le ratio
            cotisants/retraités de droit direct est d'environ {dec(C[2025])} en 2025 et {dec(C[2070])} en 2070 dans le
            scénario de référence.
          </Reponse>
          <Tableau
            legende="Ratios démographiques et effectifs, scénario de référence du COR (rapport de juin 2026)"
            colonnes={["Indicateur", "Point de départ", "2025", "2070 (projection)"]}
            lignes={lignesEvolution}
          />
          <p>
            Le point de départ n'est pas le même pour les deux indicateurs : le premier remonte à 2009, le second à 2002 ({dec(C[2002])} cotisant par retraité de droit direct à
            cette date, selon la figure 2.3 du rapport du COR). Nous avons lu le ratio cotisants/retraités sur le graphique du rapport complet, d'où l'arrondi à une décimale. Les valeurs de 2070 sont des projections.
          </p>
          <p>
            Regardez maintenant les effectifs. Selon le COR, les cotisants passeraient de{" "}
            {dec(V5_COR.cotisants2025Millions)} millions en 2025 à {dec(V5_COR.cotisants2070Millions)} millions en
            2070, tandis que les retraités de droit direct passeraient de {dec(V5_COR.retraitesDroitDirect2025Millions)}{" "}
            à {dec(V5_COR.retraitesDroitDirect2070Millions)} millions. Le nombre de cotisants varie peu, celui des retraités augmente.
          </p>

          <h2 id="causes">Pourquoi le ratio baisse-t-il ?</h2>
          <Reponse>
            Des générations nombreuses arrivent à la retraite, l'allongement de la durée de vie prolonge le temps de retraite, et la fécondité est inférieure au seuil de renouvellement.
            Le COR retient {dec(V8_RATIO_HYPOTHESES.fecondite, 2)} enfant par femme dès {V8_RATIO_HYPOTHESES.anneeFecondite}{" "}
            dans son scénario de référence.
          </Reponse>
          <ol>
            <li>
              <strong>Des générations nombreuses arrivent à la retraite.</strong> Elles sont suivies de générations
              moins nombreuses, ce qui réduit le nombre d'actifs relatif.
            </li>
            <li>
              <strong>On vit plus longtemps.</strong> Une retraite plus longue augmente le nombre de retraités à un
              instant donné, à âge de départ inchangé. Voir{" "}
              <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">la longévité et la durée de retraite</a>.
            </li>
            <li>
              <strong>La fécondité est plus basse qu'avant.</strong> Dans son rapport de juin 2026, le COR retient{" "}
              {dec(V8_RATIO_HYPOTHESES.fecondite, 2)} enfant par femme et un solde migratoire de{" "}
              {V8_RATIO_HYPOTHESES.soldeMigratoireAnnuel.toLocaleString("fr-FR")} personnes par an. Ces hypothèses peuvent s'avérer trop prudentes ou trop optimistes.
            </li>
          </ol>
          <p>
            Elles pèsent beaucoup sur le résultat. Dans son rapport de juin 2025, le COR en retenait de plus favorables pour la démographie, et le solde projeté en 2070 était de {dec(V5_COR.coR2025Solde2070PtPib)} point de PIB
            contre {dec(V5_COR.soldeProjetePtPib[2070])} points dans celui de juin 2026. Selon le COR, cet écart tient notamment à la
            démographie, mais aussi à la revalorisation Agirc-Arrco et à l'intégration de la suspension de 2026.
          </p>

          <h2 id="mesure">Que mesure le ratio cotisants/retraités, et que ne mesure-t-il pas ?</h2>
          <Reponse>
            Il indique combien de personnes cotisent pour un retraité, et rien de plus. Le niveau des salaires, le taux de cotisation, l'âge de départ et le montant des pensions n'y figurent pas. Quand il baisse, on ne peut donc pas en déduire à lui seul combien vous toucherez.
          </Reponse>
          <Tableau
            legende="Ce que le ratio dit et ce qu'il laisse de côté"
            colonnes={["Ce que le ratio indique", "Ce qu'il ne dit pas"]}
            lignes={lignesMesure}
          />
          <p>
            Pour juger le financement, le COR regarde aussi l'argent qui entre et qui sort. Dans son scénario de référence, les dépenses
            de retraite représentent {pct(DEP[2025])} du PIB en 2025, {pct(DEP[2045])} en 2045 et {pct(DEP[2070])} en
            2070, tandis que les ressources passent de {pct(RES[2025])} à {pct(RES[2070])} du PIB entre 2025 et 2070.
            Le solde du système, hors charges et produits financiers, était de {dec(V5_COR.soldeSysteme2025MdEur)} milliards d'euros
            en 2025, soit {dec(V5_COR.soldeSysteme2025PtPib)} point de PIB. Nous commentons ces chiffres dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">notre page sur le COR et la répartition</a>.
          </p>

          <h2 id="arithmetique">Que se passerait-il si rien ne s'ajustait ?</h2>
          <Reponse>
            À taux de cotisation, salaires et règles inchangés, la pension moyenne évoluerait comme le ratio cotisants/retraités. C'est un calcul d'école : dans les faits, le système s'ajuste. Les projections du COR sont d'ailleurs bien moins sévères que cette simple règle de trois, comme le montre l'exemple ci-dessous.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Prenons une pension de{" "}
            {euros(PENSION_ILLUSTRATIVE)} par mois. Si le ratio passait de {dec(C[2025])} à {dec(C[2070])} sans aucun
            ajustement, la pension équilibrée par les mêmes cotisations serait multipliée par {dec(facteurRatio, 2)}{" "}
            ({dec(C[2070])} / {dec(C[2025])}), soit environ {euros(pensionSiRienNeBouge)} par mois, une baisse d'environ{" "}
            {dec(baisseArithmetiquePct, 0)} %. À titre de comparaison, la pension moyenne rapportée au revenu d'activité
            moyen passerait chez le COR de {pct(P[2025])} à {pct(P[2070])}, soit un recul relatif d'environ{" "}
            {dec(baisseCorPct, 0)} %.
          </p>
          <p>
            L'écart entre ces deux résultats montre que les règles et les ressources comptent autant que la démographie. Pour savoir quelle part de votre revenu la pension remplacera, lisez{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">taux de remplacement en baisse : quel revenu garder ?</a>
          </p>

          <h2 id="leviers">Que peut-on changer dans le système ?</h2>
<Reponse>
On peut augmenter les cotisations, repousser l'âge ou allonger la durée de cotisation, freiner le niveau ou l'indexation des pensions, ou trouver d'autres ressources. Un emploi et une productivité plus élevés aident aussi. Chaque option a ses limites. Le choix relève du débat collectif, et nous n'en privilégions aucune.
          </Reponse>
          <Tableau
            legende="Ce que l'on peut modifier, et à quel prix"
colonnes={["Option", "Effet recherché", "Limite ou contrepartie"]}
            lignes={lignesLeviers}
          />
          <p>
            L'économie compte beaucoup dans ce calcul. Selon le COR, les dépenses de retraite
            représenteraient en 2070 {pct(DEP70.productivite04)} du PIB si la productivité horaire progressait de{" "}
            {pct(PROD_BAS)} par an, {pct(DEP70.productivite07)} avec {pct(PROD_REF)} par an (scénario de référence) et{" "}
            {pct(DEP70.productivite10)} avec {pct(PROD_HAUT)} par an. Avec le même ratio démographique, le résultat change donc selon la croissance des revenus.
          </p>
          <p>
            Plusieurs lois ont déjà utilisé ces options : nous les passons en revue dans{" "}
<a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">les réformes des retraites depuis 1993</a>. D'autres peuvent suivre. Pour savoir ce qui est acquis dans vos droits et ce qui peut encore bouger, voyez{" "}
<a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">vos droits futurs à la retraite</a>.
          </p>

          <h2 id="epargne">Quel lien entre le ratio et l'épargne personnelle ?</h2>
          <Reponse>
            Le ratio ne vous dira pas combien épargner, mais il donne une raison de ne pas dépendre d'un seul revenu. Votre épargne ne repose pas sur le nombre de cotisants. Elle dépend des marchés, de l'inflation, des frais et de votre durée de vie. Les deux se complètent.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Une personne perçoit un revenu d'activité de {euros(REVENU_ILLUSTRATIF)} par mois. Avec la pension relative du COR, la pension moyenne
            correspondante serait de {euros(pensionRel2025)} par mois à {pct(P[2025])} du revenu, et de{" "}
            {euros(pensionRel2070)} par mois à {pct(P[2070])}, soit un écart de {euros(ecart)} par mois en euros
            constants. Ce chiffre vient de deux moyennes : votre propre pension sera différente.
          </p>
          <p>
            Pour financer cet écart pendant {DUREE} ans à partir de {AGE_DEP} ans, le capital nécessaire et l'effort
            mensuel sur {HORIZON_EPARGNE} ans dépendent du rendement réel. Il pourrait être plus faible encore que dans notre scénario défavorable.
          </p>
          <Tableau
            legende={`Capital à ${AGE_DEP} ans pour ${euros(ecart)} par mois pendant ${DUREE} ans, et versement mensuel sur ${HORIZON_EPARGNE} ans (euros constants, avant impôt)`}
            colonnes={["Scénario de rendement réel", "Capital nécessaire", "Versement mensuel"]}
            lignes={lignesEpargne}
          />
          <p>
            Dans le scénario médian, cela représente environ {euros(versements[1])} par mois, soit {euros(totalVerseMedian)}{" "}
            versés au total sur {HORIZON_EPARGNE} ans. Les frais sont déjà déduits du rendement réel, mais pas l'impôt. Pour des calculs selon votre âge, voyez{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>{" "}
            et <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a>.
          </p>
          <h3>Faire le calcul pour vous</h3>
<ol>
<li>Consultez votre relevé de carrière et votre estimation de pension sur <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>.</li>
            <li>Calculez l'écart entre cette pension et le revenu que vous souhaitez, en suivant{" "}
<a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">notre guide sur l'estimation de la pension et du taux de remplacement</a>.</li>
<li>Testez plusieurs montants d'épargne dans le <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
<li>Comparez les placements possibles avec nos guides sur{" "}
<a href="/retraite-par-capitalisation">la retraite par capitalisation</a>.</li>
<li>Refaites le point chaque année, car les règles et les hypothèses évoluent.</li>
          </ol>
          <p>
            Votre caisse et vos cotisations dépendent de votre statut : voyez l'espace <a href="/professions-liberales">professions libérales</a>, l'espace{" "}
<a href="/independants">indépendants</a> ou l'espace <a href="/salaries">salariés</a>. Si vous découvrez l'épargne retraite, commencez par le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>

          <ARetenir
            points={[
              `Le ratio démographique 20-64 ans / 65 ans et plus passe de ${dec(R[2009])} (2009) à ${dec(R[2025])} (2025) puis environ ${dec(R[2070], 2)} (2070), selon le COR (juin 2026).`,
              `Le ratio cotisants/retraités de droit direct passe d'environ ${dec(C[2025])} à ${dec(C[2070])} entre 2025 et 2070 : ne pas le confondre avec le ratio démographique.`,
              "Le ratio ne suffit pas à prévoir une pension : les salaires, les cotisations et l'âge de départ comptent autant.",
              "Une épargne personnelle complète la pension, avec ses propres risques : marché, inflation, frais, longévité.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter quand on parle de ratio ?</h2>
          <ul>
            <li>Confondre le ratio 20-64/65+ et le ratio cotisants/retraités, et citer l'un avec les chiffres de l'autre.</li>
            <li>Déduire d'un ratio en baisse une pension précise, ou la disparition des pensions.</li>
            <li>Oublier que le COR décrit des scénarios sous hypothèses, avec plusieurs variantes.</li>
            <li>Opposer répartition et capitalisation, alors qu'on peut avoir les deux et répartir les risques.</li>
            <li>Décider d'épargner (ou de ne pas épargner) sans chiffrer son propre écart de revenu.</li>
            <li>Compter sur un rendement fixe : les rendements passés ne préjugent pas des rendements futurs.</li>
          </ul>

          <h2 id="pour-qui">Pour qui cette page est-elle utile ?</h2>
          <PourQui
            pour={[
              "Quelqu'un qui entend des chiffres contradictoires sur le « nombre d'actifs par retraité » et veut savoir d'où ils viennent.",
              "Un actif de 30 à 55 ans qui cherche à relier une donnée démographique à une décision d'épargne.",
              "Une personne qui veut comprendre ce que le COR mesure avant de lire ses rapports.",
            ]}
            pasPour={[
              "Quelqu'un qui cherche une prévision de sa propre pension : seul le relevé officiel donne une estimation individuelle.",
              "Quelqu'un qui attend une position sur la réforme à mener : nous n'en prenons pas.",
"Une personne qui a déjà chiffré son écart de revenu et veut choisir un placement : passez directement aux guides sur le PER, l'assurance-vie ou le PEA.",
            ]}
          />

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Si la fécondité, l'espérance de vie, les migrations et l'emploi suivront les hypothèses du COR.</li>
            <li>Quelles règles seront modifiées, quand et dans quelles proportions.</li>
            <li>Le niveau de productivité à long terme, qui change fortement les résultats du COR.</li>
            <li>Le niveau exact de votre future pension, qui dépend de votre carrière et des règles à votre départ.</li>
            <li>Les rendements, l'inflation et la fiscalité des prochaines décennies pour une épargne personnelle.</li>
            
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Ce qu'il faut en conclure pour vous</h2>
<p>
Le nombre de cotisants par retraité baisse, et le COR en tient déjà compte quand il projette des pensions plus faibles par rapport aux salaires. N'en déduisez pas que vous ne toucherez rien. Si vous avez 40 ans, prévoyez plutôt que votre pension remplacera une part un peu plus petite de votre revenu, et regardez si vos dépenses le supportent.
</p>
<p>
Une épargne peut couvrir la différence, avec ses propres risques de marché, d'inflation, de frais et de longévité. Le <a href="/simulateur-retraite">simulateur de retraite</a> chiffre votre écart, et vous pouvez en parler avec nous lors d'un <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour aller plus loin sur les deux systèmes, lisez{" "}
<a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences et risques</a>{" "}
et <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">comment les combiner</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale", "Pourquoi la retraite par capitalisation est devenue vitale"],
              ["/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor", "La retraite par répartition est-elle en danger ? Ce que dit le COR"],
              ["/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu", "Taux de remplacement en baisse : quel revenu garder ?"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Risques de la capitalisation : inflation, krach, longévité"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/retraite-par-capitalisation-que-faire-selon-son-age", "Retraite par capitalisation : que faire selon son âge"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats
              futurs. Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque
              de perte en capital. Les projections du COR sont des scénarios sous hypothèses, pas des prévisions. Les
              règles citées sont celles connues au {MAJ} et peuvent évoluer.
            </p>
          </div>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <CtaBanner title="Chiffrer votre écart de revenu à la retraite" />
    </>
  );
}
