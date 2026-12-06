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
  ["Ressources affectées", "Compléter les cotisations par d'autres financements", "Dépend d'arbitrages budgétaires"],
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
          <span className="eyebrow">Guide · Pourquoi la capitalisation est devenue vitale · Démographie</span>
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
            {dec(C[2070])}. Ce chiffre mesure une pression démographique, pas le montant des pensions : les règles,
            les cotisations et l'emploi comptent aussi. Le COR projette une pension moyenne égale à {pct(P[2070])} du
            revenu d'activité moyen en 2070, contre {pct(P[2025])} en 2025. Compléter sa pension par une épargne est une
            option, avec ses propres risques.
          </EnBref>

          <p>
            Une salariée de 40 ans entend dire qu'il y avait plus de trois actifs pour un retraité autrefois et qu'il n'y
            en aurait bientôt guère plus de un et demi. Elle se demande ce que ce chiffre signifie pour sa pension, et ce
            qu'elle peut en faire. Cette page explique ce que mesure ce ratio, ce qu'il ne dit pas, et comment relier ce
            constat à une décision d'épargne, sans prédiction ni parti pris. Elle fait partie de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>{" "}
            et prolonge l'analyse du COR présentée dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">la retraite par répartition est-elle en danger ?</a>
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["definition", "Qu'est-ce que le ratio cotisants/retraités ?"],
              ["evolution", "Comment le ratio a-t-il évolué, et que projette le COR ?"],
              ["causes", "Pourquoi le ratio baisse-t-il ?"],
              ["mesure", "Que mesure-t-il, et que ne mesure-t-il pas ?"],
              ["arithmetique", "Que se passerait-il si rien ne s'ajustait ?"],
              ["leviers", "Quels leviers existent pour le système ?"],
              ["epargne", "Quel lien avec l'épargne personnelle ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["pour-qui", "Pour qui cette page est utile"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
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
            aujourd'hui aux retraités. Il n'y a pas de compte individuel qui se remplit : c'est pourquoi le nombre de
            cotisants par retraité compte.
          </Definition>
          <Definition terme="Retraité de droit direct">
            personne qui perçoit une pension au titre de ses propres cotisations, par opposition à la pension de
            réversion, versée au titre du droit d'un conjoint décédé.
          </Definition>
          <p>
            Le ratio démographique 20-64 ans / 65 ans et plus est le plus simple à lire : il ne dépend que de la
            pyramide des âges. Le ratio cotisants/retraités est plus proche du fonctionnement réel, mais il dépend
            de l'emploi, du chômage, de l'âge de départ et des carrières. Dans la suite, nous précisons toujours
            lequel des deux est cité, car les confondre est la source d'erreur la plus fréquente.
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
            Deux précisions de lecture. D'abord, le point de départ n'est pas le même pour les deux indicateurs : le
            premier remonte à 2009, le second à 2002 ({dec(C[2002])} cotisant par retraité de droit direct à
            cette date, selon la figure 2.3 du rapport du COR). Ensuite, le ratio cotisants/retraités est une lecture
            du graphique du rapport complet : nous l'arrondissons à une décimale, et nous ne le confondons pas avec
            d'autres chiffres qui circulent. Pour rappel, ces valeurs de 2070 sont des projections issues d'hypothèses,
            pas des constats.
          </p>
          <p>
            Les effectifs donnent le même message. Selon le COR, les cotisants passeraient de{" "}
            {dec(V5_COR.cotisants2025Millions)} millions en 2025 à {dec(V5_COR.cotisants2070Millions)} millions en
            2070, tandis que les retraités de droit direct passeraient de {dec(V5_COR.retraitesDroitDirect2025Millions)}{" "}
            à {dec(V5_COR.retraitesDroitDirect2070Millions)} millions. Les cotisants varient peu ; ce sont les retraités
            qui augmentent.
          </p>

          <h2 id="causes">Pourquoi le ratio baisse-t-il ?</h2>
          <Reponse>
            Trois mécanismes se combinent : l'arrivée à la retraite de générations nombreuses, l'allongement de la
            durée de vie qui prolonge le temps de retraite, et une fécondité inférieure au seuil de renouvellement.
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
              {V8_RATIO_HYPOTHESES.soldeMigratoireAnnuel.toLocaleString("fr-FR")} personnes par an. Ce sont des
              hypothèses : elles peuvent s'avérer trop prudentes ou trop optimistes.
            </li>
          </ol>
          <p>
            Ces hypothèses pèsent beaucoup sur le résultat : dans son rapport de juin 2025, le COR retenait des
            hypothèses démographiques plus favorables, et le solde projeté en 2070 était de {dec(V5_COR.coR2025Solde2070PtPib)} point de PIB
            contre {dec(V5_COR.soldeProjetePtPib[2070])} points dans celui de juin 2026. Selon le COR, cet écart tient notamment à la
            démographie, mais aussi à la revalorisation Agirc-Arrco et à l'intégration de la suspension de 2026. Cela illustre la
            sensibilité des projections à leurs hypothèses et la prudence qu'elles imposent.
          </p>

          <h2 id="mesure">Que mesure le ratio cotisants/retraités, et que ne mesure-t-il pas ?</h2>
          <Reponse>
            Il mesure une pression démographique : combien de cotisants pour un retraité. Il ne mesure ni le niveau
            des salaires, ni le taux de cotisation, ni l'âge de départ, ni le montant des pensions. Un ratio en
            baisse n'implique donc pas, à lui seul, un montant de pension précis.
          </Reponse>
          <Tableau
            legende="Ce que le ratio dit et ce qu'il laisse de côté"
            colonnes={["Ce que le ratio indique", "Ce qu'il ne dit pas"]}
            lignes={lignesMesure}
          />
          <p>
            Pour juger le financement, le COR suit d'autres indicateurs. Dans son scénario de référence, les dépenses
            de retraite représentent {pct(DEP[2025])} du PIB en 2025, {pct(DEP[2045])} en 2045 et {pct(DEP[2070])} en
            2070, tandis que les ressources passent de {pct(RES[2025])} à {pct(RES[2070])} du PIB entre 2025 et 2070.
            Le solde du système, hors charges et produits financiers, était de {dec(V5_COR.soldeSysteme2025MdEur)} milliards d'euros
            en 2025, soit {dec(V5_COR.soldeSysteme2025PtPib)} point de PIB. La lecture complète figure dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">notre page sur le COR et la répartition</a>.
          </p>

          <h2 id="arithmetique">Que se passerait-il si rien ne s'ajustait ?</h2>
          <Reponse>
            Dans un calcul purement arithmétique, à taux de cotisation, salaires et règles inchangés, la pension
            moyenne évoluerait comme le ratio cotisants/retraités. Cette situation n'est pas une projection : le
            système s'ajuste, ce que montrent les projections du COR, bien moins sévères que ce calcul.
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
            L'écart entre ces deux résultats montre que les règles et les ressources comptent autant que la
            démographie. Il ne dit pas lequel des deux se réalisera : ces choix sont collectifs et ne relèvent pas de
            notre analyse. Pour la lecture du taux de remplacement, voir{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">taux de remplacement en baisse : quel revenu garder ?</a>
          </p>

          <h2 id="leviers">Quels leviers existent pour le système, sans trancher entre eux ?</h2>
          <Reponse>
            Le système peut s'ajuster par plusieurs leviers : les cotisations, l'âge ou la durée de départ, le
            niveau et l'indexation des pensions, et les ressources affectées. Chacun a des effets et des limites. Le
            choix relève du débat collectif, et nous n'en privilégions aucun.
          </Reponse>
          <Tableau
            legende="Leviers possibles et leurs limites (présentation neutre)"
            colonnes={["Levier", "Effet recherché", "Limite ou contrepartie"]}
            lignes={lignesLeviers}
          />
          <p>
            Le COR illustre l'importance de l'économie dans ce calcul. Selon lui, les dépenses de retraite
            représenteraient en 2070 {pct(DEP70.productivite04)} du PIB si la productivité horaire progressait de{" "}
            {pct(PROD_BAS)} par an, {pct(DEP70.productivite07)} avec {pct(PROD_REF)} par an (scénario de référence) et{" "}
            {pct(DEP70.productivite10)} avec {pct(PROD_HAUT)} par an. Le même ratio démographique peut donc conduire à
            des résultats différents selon la croissance des revenus.
          </p>
          <p>
            Côté règles, plusieurs réformes ont déjà joué sur ces leviers ; la chronologie est détaillée dans{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">les réformes des retraites depuis 1993</a>.
            Elle explique aussi pourquoi les règles peuvent encore changer, ce que présente{" "}
            <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">la page sur l'incertitude des droits futurs</a>.
          </p>

          <h2 id="epargne">Quel lien entre le ratio et l'épargne personnelle ?</h2>
          <Reponse>
            Le ratio ne dit pas combien épargner. Il explique pourquoi il peut être prudent de ne pas dépendre d'une
            seule source de revenu : une épargne personnelle ne repose pas sur le ratio démographique, mais sur le
            marché, l'inflation, les frais et sa durée de vie. Les deux se complètent.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Un cas composite perçoit un revenu
            d'activité de {euros(REVENU_ILLUSTRATIF)} par mois. Avec la pension relative du COR, la pension moyenne
            correspondante serait de {euros(pensionRel2025)} par mois à {pct(P[2025])} du revenu, et de{" "}
            {euros(pensionRel2070)} par mois à {pct(P[2070])}, soit un écart de {euros(ecart)} par mois en euros
            constants. Ce n'est pas une pension individuelle : c'est un ordre de grandeur issu de deux moyennes.
          </p>
          <p>
            Pour financer cet écart pendant {DUREE} ans à partir de {AGE_DEP} ans, le capital nécessaire et l'effort
            mensuel sur {HORIZON_EPARGNE} ans dépendent du rendement réel. Les trois scénarios ci-dessous sont des
            illustrations, sans promesse : le scénario défavorable n'est pas un plancher.
          </p>
          <Tableau
            legende={`Capital à ${AGE_DEP} ans pour ${euros(ecart)} par mois pendant ${DUREE} ans, et versement mensuel sur ${HORIZON_EPARGNE} ans (euros constants, avant impôt)`}
            colonnes={["Scénario de rendement réel", "Capital nécessaire", "Versement mensuel"]}
            lignes={lignesEpargne}
          />
          <p>
            Dans le scénario médian, cela représente environ {euros(versements[1])} par mois, soit {euros(totalVerseMedian)}{" "}
            versés au total sur {HORIZON_EPARGNE} ans. Ces résultats varient fortement d'un scénario à l'autre et ne
            tiennent compte ni de la fiscalité ni des frais au-delà de ceux déjà déduits du rendement réel.
            Pour des calculs selon votre âge, voir{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>{" "}
            et <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a>.
          </p>
          <h3>Comment relier le ratio à sa situation, étape par étape ?</h3>
          <ol>
            <li>Consulter son relevé de carrière et son estimation de pension sur <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>.</li>
            <li>Estimer l'écart entre cette pension et le revenu que l'on souhaite, avec{" "}
              <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension et du taux de remplacement</a>.</li>
            <li>Tester plusieurs niveaux d'effort dans le <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
            <li>Choisir les enveloppes adaptées à son statut : voir{" "}
              <a href="/retraite-par-capitalisation">le hub de la retraite par capitalisation</a>.</li>
            <li>Réexaminer chaque année, car les règles et les hypothèses évoluent.</li>
          </ol>
          <p>
            Selon votre statut, voir l'espace <a href="/professions-liberales">professions libérales</a>, l'espace{" "}
            <a href="/independants">indépendants</a> ou l'espace <a href="/salaries">salariés</a>. Pour une vue
            d'ensemble, consultez le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>

          <ARetenir
            points={[
              `Le ratio démographique 20-64 ans / 65 ans et plus passe de ${dec(R[2009])} (2009) à ${dec(R[2025])} (2025) puis environ ${dec(R[2070], 2)} (2070), selon le COR (juin 2026).`,
              `Le ratio cotisants/retraités de droit direct passe d'environ ${dec(C[2025])} à ${dec(C[2070])} entre 2025 et 2070 : ne pas le confondre avec le ratio démographique.`,
              "Le ratio mesure une pression démographique ; il ne fixe ni les salaires, ni les cotisations, ni l'âge de départ, ni le niveau des pensions.",
              "Le système peut s'ajuster par plusieurs leviers ; ce choix collectif ne relève pas de l'épargnant.",
              "Une épargne personnelle complète la pension, avec ses propres risques : marché, inflation, frais, longévité.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter quand on parle de ratio ?</h2>
          <ul>
            <li>Confondre le ratio 20-64/65+ et le ratio cotisants/retraités, et citer l'un avec les chiffres de l'autre.</li>
            <li>Déduire d'un ratio en baisse une pension précise, ou la disparition des pensions.</li>
            <li>Oublier que le COR décrit des scénarios sous hypothèses, avec plusieurs variantes.</li>
            <li>Opposer répartition et capitalisation au lieu de les considérer comme deux sources aux risques différents.</li>
            <li>Décider d'épargner (ou de ne pas épargner) sans chiffrer son propre écart de revenu.</li>
            <li>Promettre à soi-même un rendement fixe : les rendements passés ne préjugent pas des rendements futurs.</li>
          </ul>

          <h2 id="pour-qui">Pour qui cette page est-elle utile ?</h2>
          <PourQui
            pour={[
              "Quelqu'un qui entend des chiffres contradictoires sur le « nombre d'actifs par retraité » et veut les replacer.",
              "Un actif de 30 à 55 ans qui cherche à relier une donnée démographique à une décision d'épargne.",
              "Une personne qui veut comprendre ce que le COR mesure avant de lire ses rapports.",
            ]}
            pasPour={[
              "Quelqu'un qui cherche une prévision de sa propre pension : seul le relevé officiel donne une estimation individuelle.",
              "Quelqu'un qui attend une position sur la réforme à mener : nous ne tranchons pas entre les leviers.",
              "Une personne qui souhaite un conseil d'investissement personnalisé : cette page est générale.",
            ]}
          />

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Si la fécondité, l'espérance de vie, les migrations et l'emploi suivront les hypothèses du COR.</li>
            <li>Quels leviers seront utilisés, quand et dans quelles proportions.</li>
            <li>Le niveau de productivité à long terme, qui change fortement les résultats du COR.</li>
            <li>Le niveau exact de votre future pension, qui dépend de votre carrière et des règles à votre départ.</li>
            <li>Les rendements, l'inflation et la fiscalité des prochaines décennies pour une épargne personnelle.</li>
            <li>Nos exemples chiffrés sont des illustrations sur hypothèses affichées, pas des projections.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le ratio cotisants/retraités est un bon indicateur de la pression démographique sur la répartition, et
            il baisse selon le COR. Mais il ne se lit pas comme un montant de pension : le niveau des salaires, les
            cotisations, l'âge de départ et l'indexation comptent autant. Ce que l'on peut en retenir, c'est qu'une
            seule source de revenu à la retraite expose à un seul ensemble d'incertitudes.
          </p>
          <p>
            Compléter sa pension par une épargne diversifie les risques sans les supprimer : elle remplace des
            risques démographiques et réglementaires par des risques de marché, d'inflation, de frais et de longévité.
            Pour chiffrer votre propre écart, vous pouvez utiliser le <a href="/simulateur-retraite">simulateur de retraite</a>,
            puis, si vous le souhaitez, un <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour
            comparer les deux systèmes, voir{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences et risques</a>{" "}
            et <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">la complémentarité des deux</a>.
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

      <CtaBanner title="Chiffrer votre écart de revenu à la retraite : un point de départ pour votre bilan retraite." />
    </>
  );
}
