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
  V5_COR,
  V5_COR_RATIO_COTISANTS,
  V5_DANGER_COR_VARIANTES,
  V5_FRANCE,
  V5_LOI,
  V5_PAYS,
  V5_RISQUES,
  V5_SCENARIOS,
  V8_INFLATION_INDEXATION,
  V8_RATIO_HYPOTHESES,
  V8_REFORMES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { CALCULS_POURQUOI, FAQ } from "../lib/vital-faq/pourquoi.js";
import { valeurReelle } from "../lib/capitalisation-calculs.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js et des calculs testés) ----
const C = CALCULS_POURQUOI;
const { dec } = C;
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const AGE_DEP = V5_SCENARIOS.ageDepart;
const INFL = V5_SCENARIOS.inflationPct;
const ratioDem = V5_COR.ratio20_64sur65plus;
const ratioCot = V5_COR_RATIO_COTISANTS;
const infl = V5_RISQUES.inflationAnnuelleFrancePct;
const sol = V5_COR.soldeProjete2070Variantes;
const dep = V5_DANGER_COR_VARIANTES.depenses2070PibPct;
const fr = V5_PAYS.lignes.find((l) => l.pays === "France");
const de = V5_PAYS.lignes.find((l) => l.pays === "Allemagne");
const nl = V5_PAYS.lignes.find((l) => l.pays === "Pays-Bas");
const uk = V5_PAYS.lignes.find((l) => l.pays === "Royaume-Uni");
const horizonsEro = [10, 20, 30];
const [PROD_BAS, PROD_REF, PROD_HAUT] = V5_COR.scenariosProductivite;
const MAJ = V8_REFORMES.maj;
const esp = {
  h: V5_RISQUES.esperanceVie60Hommes2025,
  f: V5_RISQUES.esperanceVie60Femmes2025,
};
const ageDep = V5_COR.ageDepartMoyen[2025];
const dureeH = 60 + esp.h - ageDep;
const dureeF = 60 + esp.f - ageDep;
const eroPct = (n) => (1 - 1 / Math.pow(1 + INFL / 100, n)) * 100;

const lignesRaisons = [
  [
    "Vieillissement",
    `Rapport 20-64 ans / 65 ans et plus : ${dec(ratioDem[2009])} en 2009, ${dec(ratioDem[2025])} en 2025, ${dec(ratioDem[2070], 2)} en 2070`,
    "COR, rapport de juin 2026",
    "Ne dit rien de la productivité ni des ressources du système",
  ],
  [
    "Taux de remplacement",
    `Pension moyenne rapportée au revenu d'activité moyen : ${pct(C.rel2025)} en 2025, ${pct(C.rel2070)} en 2070`,
    "COR, rapport de juin 2026",
    "Moyenne de la population : votre pension peut s'en écarter nettement",
  ],
  [
    "Réformes",
    `${V8_REFORMES.jalons.length} jalons législatifs de ${V8_REFORMES.jalons[0].annee} à ${V8_REFORMES.jalons.at(-1).annee}, dont une suspension temporaire`,
    "Loi, L'Assurance retraite",
    "Le sens des évolutions futures n'est pas connu",
  ],
  [
    "Incertitude",
    `Déficit du système en 2070 : de ${dec(Math.abs(sol.productivite10))} à ${dec(Math.abs(sol.productivite04))} points de PIB selon la productivité`,
    "COR, rapport de juin 2026",
    "Les scénarios encadrent, ils ne prédisent pas",
  ],
  [
    "Inflation",
    `Inflation moyenne annuelle de ${pct(infl[2022])} en 2022 à ${pct(infl[2025])} en 2025`,
    "INSEE",
    "Un seul chiffre annuel ne dit rien de la décennie suivante",
  ],
  [
    "Longévité",
    `Espérance de vie à 60 ans : ${dec(esp.h)} ans (hommes), ${dec(esp.f)} ans (femmes) en 2025, données provisoires`,
    "INSEE, bilan démographique 2025",
    "Moyenne du moment : la durée de vie individuelle varie",
  ],
  [
    "Faible poids de la capitalisation",
    `Environ ${pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations et ${pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations de retraite`,
    "DREES, éd. 2026 (données 2024)",
    "Ne dit pas quelle part serait « la bonne »",
  ],
];

const lignesReformes = V8_REFORMES.jalons.map((j) => [String(j.annee), j.nom, j.contenu]);

const lignesCor = [
  ["Productivité horaire", ...[PROD_BAS, PROD_REF, PROD_HAUT].map((p) => `${pct(p)} par an`)],
  ["Dépenses de retraite en 2070", `${pct(dep.productivite04)} du PIB`, `${pct(dep.productivite07)} du PIB`, `${pct(dep.productivite10)} du PIB`],
  ["Solde du système en 2070 (déficit)", `${dec(sol.productivite04)} points de PIB`, `${dec(sol.productivite07)} points de PIB`, `${dec(sol.productivite10)} points de PIB`],
];
const moins = (s) => s.replace(/^-/, "−");
lignesCor[2] = lignesCor[2].map(moins);

const lignesInflation = horizonsEro.map((n) => [
  `${n} ans`,
  euros(valeurReelle(1000, INFL, n)),
  `${dec(eroPct(n), 0)} %`,
]);

const lignesCapital = C.scenarios.map((s) => [
  `${s.libelle[0].toUpperCase()}${s.libelle.slice(1)} (${pct(s.taux)} réel)`,
  euros(s.capital),
  euros(s.versement),
]);

const lignesHorizon = C.horizons.map((h) => [`${h.annees} ans`, euros(h.versement), euros(h.versement * 12 * h.annees)]);

const lignesComplementarite = [
  ["Qui porte le risque principal", "La collectivité : démographie, emploi, productivité, décisions de financement", "L'épargnant : marchés, inflation, longévité individuelle, frais"],
  ["Comment le niveau de revenu se fixe", "Règles de calcul des droits, revalorisation, âge de départ : fixées par la loi et ajustables", "Capital constitué, rendement, durée de retrait : propres à chacun"],
  ["Ce qui peut changer", "Âge, durée, indexation, cotisations, fiscalité des pensions", "Valeur des supports, fiscalité des enveloppes, plafonds, frais"],
  ["Ce qui ne se contrôle pas", "L'évolution démographique et économique du pays", "La séquence des rendements et sa propre durée de vie"],
  ["Souplesse individuelle", "Faible : on choisit surtout le moment du départ", "Forte : montant, durée, enveloppes, sortie en capital ou en rente"],
];

const lignesPays = [fr, de, uk, nl].map((l) => [
  l.pays,
  pct(l.actifsPibPct),
  pct(l.remplacementNetPct),
  `${l.agePension} ans`,
]);

const sources = pickSources(
  "cor2026Synthese",
  "cor2026Complet",
  "cor2025Synthese",
  "inseeBilan2025",
  "inseeInflation",
  "drees2026",
  "ocdePag2025",
  "lfss2026",
  "spAgeDepart",
  "infoRetraite",
  "dgTresorPer",
  "amfEpargnants"
);

export default function GuideVitalPourquoi() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Pourquoi la retraite par capitalisation est-elle devenue vitale ?</h1>
          <p className="sub">
            Publié le {MAJ} · mis à jour le {MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            selon le COR (rapport de juin 2026), la pension moyenne rapportée au revenu d'activité moyen passerait de{" "}
            {pct(C.rel2025)} en 2025 à {pct(C.rel2070)} en 2070, et le rapport entre les 20-64 ans et les 65 ans et plus de{" "}
            {dec(ratioDem[2025])} à {dec(ratioDem[2070], 2)}. Les règles ont par ailleurs changé à plusieurs reprises depuis{" "}
            {V8_REFORMES.jalons[0].annee}. Pour garder un revenu de {euros(C.CIBLE)} par mois avec une pension de {euros(C.PENSION)},
            il faut combler {euros(C.ECART)} par mois : environ {euros(C.capMedian)} à {AGE_DEP} ans sur {DUREE} ans de retraite dans le
            scénario médian, soit environ {euros(C.scenarios[1].versement)} par mois pendant {C.H_ARRIVEE} ans, sans garantie de résultat.
          </EnBref>

          <p>
            Une salariée de 45 ans reçoit chaque année son relevé de carrière. Elle y lit des droits acquis, mais aucun
            montant ferme, car l'estimation de sa pension dépend de règles qui peuvent bouger. Elle entend dire que « la retraite
            par capitalisation est devenue vitale » et se demande si on lui vend quelque chose. Cette page reprend les raisons
            habituellement avancées, avec pour chacune le chiffre, sa source et ce qu'il ne dit pas, puis explique comment s'y
            prendre. Huit autres pages, citées au fil du texte, approfondissent chacune un point.
          </p>
          <p>
            La répartition reste le socle de la retraite en France. Il s'agit ici de savoir s'il faut la compléter par une épargne
            personnelle, et de combien. Pour le fonctionnement de cette épargne, voyez le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, qui classe tous nos guides.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["raisons", "Que veut dire « vital », et quelles sont les raisons avancées ?"],
              ["vieillissement", "Le vieillissement change-t-il l'équilibre du système ?"],
              ["remplacement", "Le taux de remplacement baisse-t-il ?"],
              ["reformes", "Les règles ont-elles souvent changé ?"],
              ["incertitude", "Que peut-on tenir pour acquis, et que peut-on perdre ?"],
              ["inflation", "L'inflation peut-elle éroder une retraite ?"],
              ["longevite", "Combien de temps dure une retraite ?"],
              ["complementarite", "Pourquoi répartition et capitalisation se complètent"],
              ["ecart", "Combien faudrait-il épargner pour combler un écart ?"],
              ["action", "Par où commencer ? Cinq étapes"],
              ["limites", "Quelles limites et quels risques ?"],
              ["pour-qui", "Pour qui est-ce adapté ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="raisons">Que veut dire « vital », et quelles sont les raisons avancées ?</h2>
          <Reponse>
            « Vital » veut dire que beaucoup de ménages ont intérêt à calculer si leur pension suffira, et à la compléter sinon. Sept
            raisons sont avancées : le vieillissement, la baisse du taux de remplacement, les réformes, l'incertitude, l'inflation, la
            longévité et le faible poids actuel de la capitalisation. Aucune ne prédit l'avenir.
          </Reponse>
          <Definition terme="Retraite par répartition">
            système dans lequel les cotisations des actifs financent, la même année, les pensions des retraités. Les droits acquis
            sont des promesses de pension, calculées selon des règles fixées par la loi.
          </Definition>
          <Definition terme="Retraite par capitalisation">
            système dans lequel chacun constitue une épargne, investie sur des supports financiers, qui servira ensuite à verser
            un revenu : capital, retraits programmés ou rente. Le niveau dépend de ce qui a été versé, du rendement, des frais et de la
            durée.
          </Definition>
          <Definition terme="Taux de remplacement">
            rapport entre la pension perçue et le revenu d'activité d'avant la retraite. Selon le périmètre (net ou brut, cas type
            ou moyenne de la population), il prend des valeurs différentes. Nous précisons chaque fois la définition retenue.
          </Definition>
          <p>
            Le tableau ci-dessous résume les sept raisons, avec le chiffre qui les appuie et ce qu'il laisse de côté. Nous les
            reprenons ensuite une par une.
          </p>
          <Tableau
            legende="Sept raisons avancées, leur chiffre de référence et leur limite"
            colonnes={["Raison", "Chiffre de référence", "Source", "Limite de lecture"]}
            lignes={lignesRaisons}
          />
          <p>
            Ces chiffres sont des moyennes. <em>Votre</em> retraite dépendra de votre carrière, de votre statut, de votre âge de
            départ et de votre situation familiale. Pour partir de vos propres droits, faites le calcul dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> ou prenez un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="vieillissement">Le vieillissement change-t-il l'équilibre du système de retraite ?</h2>
          <Reponse>
            Oui, car les pensions d'une année sont financées par les cotisations de la même année. Selon le COR (rapport de juin
            2026), le rapport entre les 20-64 ans et les 65 ans et plus est passé de {dec(ratioDem[2009])} en 2009 à{" "}
            {dec(ratioDem[2025])} en 2025 et pourrait atteindre {dec(ratioDem[2070], 2)} en 2070 dans le scénario de référence.
          </Reponse>
          <p>
            Le COR publie un second repère, plus proche du fonctionnement du système : le nombre de cotisants rapporté au nombre de
            retraités de droit direct. Il est d'environ {dec(ratioCot[2002])} en 2002, {dec(ratioCot[2025])} en 2025 et {dec(ratioCot[2070])}{" "}
            en 2070 (rapport de juin 2026, scénario de référence). En valeur absolue, le COR compte {dec(V5_COR.cotisants2025Millions)} millions
            de cotisants et {dec(V5_COR.retraitesDroitDirect2025Millions)} millions de retraités de droit direct en 2025, puis{" "}
            {dec(V5_COR.cotisants2070Millions)} et {dec(V5_COR.retraitesDroitDirect2070Millions)} millions en 2070. Selon la DREES
            (édition 2026), la France comptait {dec(V5_FRANCE.retraitesDroitDirectMillions2024)} millions de retraités de droit direct fin 2024.
          </p>
          <p>
            Moins d'actifs pour chaque retraité, ce sont, toutes choses égales par ailleurs, des ressources sous pression. Mais ce
            ratio ne tient compte ni de la productivité, ni de l'emploi, ni du niveau des salaires, ni des règles de calcul des
            pensions, ni des ressources affectées au système. En les intégrant, le COR projette dans son scénario de référence un
            besoin de financement de{" "}
            {dec(Math.abs(V5_COR.soldeProjetePtPib[2070]))} points de PIB en 2070. Ce déficit ne signifie pas un effondrement du système. Les pouvoirs
            publics peuvent agir sur les cotisations, l'âge de départ, l'indexation ou les ressources ; ce choix politique n'est
            pas notre sujet.
          </p>
          <p>
            Pour votre épargne, la conclusion pratique est simple : si vous pensez que cette pression va durer, décidez quelle part de
            vos revenus de retraite ne doit pas en dépendre. Nous détaillons les chiffres dans{" "}
            <a href="/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change">ratio cotisants/retraités : ce que le vieillissement change</a>,
            et la question du déficit dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">la répartition est-elle en danger : ce que dit le COR</a>.
          </p>

          <h2 id="remplacement">Le taux de remplacement baisse-t-il ?</h2>
          <Reponse>
            Selon le COR (rapport de juin 2026), la pension moyenne rapportée au revenu d'activité moyen passerait de {pct(C.rel2025)} en 2025
            à {pct(C.rel2070)} en 2070 : une baisse relative de {dec(C.baisseRelativePct, 0)} %. C'est un rapport de moyennes sur toute la
            population, qui ne donne pas la pension d'une personne.
          </Reponse>
          <p>
            Dans le scénario de référence du COR, la pension moyenne continue d'augmenter,
            d'environ {pct(V8_INFLATION_INDEXATION.pensionMoyenneReelAnnuelPct)} par an en euros constants, mais moins vite que le revenu
            d'activité moyen ({pct(V8_INFLATION_INDEXATION.revenuActiviteReelAnnuelPct)}). L'écart s'accumule sur plus de quarante ans. Le COR note aussi que le niveau de vie relatif des retraités par rapport à l'ensemble de la
            population passerait de {pct(V5_COR.niveauDeVieRelatifRetraitesPct[2023])} en 2023 à {pct(V5_COR.niveauDeVieRelatifRetraitesPct[2070])} en 2070.
          </p>
          <p>
            <strong>Deux définitions à ne pas confondre.</strong> Selon l'OCDE (Pensions at a Glance 2025), le taux de remplacement net d'un salarié
            au salaire moyen, en carrière complète, est de {pct(fr.remplacementNetPct)} en France, contre {pct(V5_PAYS.moyenneOcdeRemplacementNetPct)} en
            moyenne OCDE. Les deux chiffres ne se contredisent pas : l'un décrit un cas type (carrière complète, salaire moyen, régimes obligatoires),
            l'autre une moyenne de la population rapportée à une autre moyenne. Une carrière hachée, un salaire élevé ou un statut particulier
            donnent d'autres taux. La page{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">taux de remplacement en baisse : quel revenu garder</a> détaille ces
            nuances ; <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension et son taux de remplacement</a> donne la
            méthode d'estimation.
          </p>
          <p>
            <strong>Ce que cela donnerait en euros.</strong> Imaginons qu'un futur retraité subisse la même baisse relative (
            {dec(C.baisseRelativePct, 0)} %) sur une pension de {euros(C.PENSION)} : elle équivaudrait à environ {euros(C.pensionBaissee)} en pouvoir d'achat
            relatif. L'écart avec un revenu visé de {euros(C.CIBLE)} passerait de {euros(C.ECART)} à environ {euros(C.ecartBaisse)} par mois. Ce
            calcul ne prédit rien : la baisse projetée par le COR concerne une moyenne et dépend de ses hypothèses.
          </p>

          <h2 id="reformes">Les règles de la retraite ont-elles souvent changé ?</h2>
          <Reponse>
            Oui. Depuis {V8_REFORMES.jalons[0].annee}, plusieurs lois ont modifié la durée d'assurance, l'âge légal et le mode de calcul. La loi de
            financement de la sécurité sociale pour 2026 (article {V5_LOI.lfss2026Article}) a même suspendu temporairement une partie de la réforme de
            2023. Vous ne pouvez donc pas compter sur des règles figées.
          </Reponse>
          <Tableau
            legende="Repères législatifs : principales réformes des retraites depuis 1993"
            colonnes={["Année", "Texte", "Principaux changements"]}
            lignes={lignesReformes}
          />
          <p>
            Selon la direction de la sécurité sociale, l'âge d'ouverture des droits est gelé à {V5_LOI.agelegalGele}. Selon la DREES (édition 2026),
            l'âge conjoncturel de départ effectif était de {V5_LOI.ageEffectifFin2024} fin 2024 ; selon le COR, il serait de {dec(ageDep)} ans en 2025 et de
            {" "}{dec(V5_COR.ageDepartMoyen.apres2040)} ans à partir des années 2040 (les deux définitions diffèrent).
          </p>
          <p>
            En trois décennies, les paramètres ont été ajustés à intervalles réguliers, dans un sens ou dans l'autre. Avoir plusieurs
            sources de revenus (pension, épargne, éventuel patrimoine immobilier) évite de dépendre d'une seule règle. Le détail de chaque
            texte est dans{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">les réformes des retraites depuis 1993 : ce qui a changé</a>, et le
            calcul de l'âge dans <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ, les trimestres et la durée d'assurance</a>.
            La durée exacte requise pour votre génération se vérifie sur info-retraite.fr.
          </p>

          <h2 id="incertitude">Que peut-on tenir pour acquis, et que peut-on perdre ?</h2>
          <Reponse>
            Les droits déjà constitués, visibles sur le relevé de carrière, sont enregistrés. Leur conversion en pension dépend de règles futures :
            âge, durée, indexation, fiscalité. Le COR publie d'ailleurs plusieurs scénarios : à {pct(PROD_BAS)}, {pct(PROD_REF)} ou{" "}
            {pct(PROD_HAUT)} de productivité par an, le déficit de 2070 va de {dec(Math.abs(sol.productivite04))} à {dec(Math.abs(sol.productivite10))} points de PIB.
          </Reponse>
          <Tableau
            legende="Sensibilité du système de retraite en 2070 à la productivité horaire (COR, rapport de juin 2026)"
            colonnes={["Hypothèse", "Basse", "Référence", "Haute"]}
            lignes={lignesCor}
          />
          <p>
            Le système reste en besoin de financement dans les trois cas, précise le COR, mais l'ampleur diffère. Entre le rapport de juin 2025 et celui
            de juin 2026, le solde projeté à 2070 est passé d'un déficit de {dec(Math.abs(V5_COR.coR2025Solde2070PtPib))} à {dec(Math.abs(sol.productivite07))} points de PIB, notamment en
            raison de nouvelles hypothèses démographiques (fécondité de {dec(V8_RATIO_HYPOTHESES.fecondite, 2)} enfant par femme au lieu de 1,8), selon le COR,
            qui cite aussi la revalorisation Agirc-Arrco et l'intégration de la suspension de 2026. Une projection peut donc bouger
            sensiblement en un an : ne bâtissez pas votre projet sur un seul chiffre.
          </p>
          <p>Vous pouvez en revanche tenir vos propres informations à jour :</p>
          <ol>
            <li>Téléchargez votre relevé de carrière sur info-retraite.fr et vérifiez trimestres et salaires reportés.</li>
            <li>Demandez l'estimation officielle de votre pension à plusieurs âges de départ.</li>
            <li>Notez ce qui est acquis (droits inscrits) et ce qui ne l'est pas (âge, durée requise, indexation, fiscalité).</li>
            <li>Chiffrez l'écart entre cette pension et le revenu que vous souhaitez, avec le <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
            <li>Refaites ce point chaque année, ou après chaque changement de situation ou de loi.</li>
          </ol>
          <p>
            La page{" "}
            <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">droits à la retraite futurs : l'incertitude et ce qu'il faut vérifier</a>{" "}
            en détaille la liste ; pour contrôler un relevé, voir{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">comment vérifier son relevé de carrière</a>.
          </p>
          <ARetenir
            points={[
              `Le COR projette un besoin de financement dans tous ses scénarios (déficit de ${dec(Math.abs(sol.productivite10))} à ${dec(Math.abs(sol.productivite04))} points de PIB en 2070), mais aucun ne fait disparaître le système.`,
              `La pension moyenne passerait de ${pct(C.rel2025)} à ${pct(C.rel2070)} du revenu d'activité moyen. La vôtre peut évoluer autrement.`,
              "Vos droits acquis sont enregistrés ; les règles qui les convertissent en pension peuvent changer.",
            ]}
          />

          <h2 id="inflation">L'inflation peut-elle éroder une retraite ?</h2>
          <Reponse>
            Oui, pour tout revenu qui n'est pas revalorisé. À {pct(INFL)} d'inflation par an, {euros(1000)} ne valent plus que{" "}
            {euros(C.valeur1000)} d'aujourd'hui après {DUREE} ans. Selon l'INSEE, l'inflation moyenne a été de {pct(infl[2022])} en 2022 et de{" "}
            {pct(infl[2025])} en 2025 : elle est très variable.
          </Reponse>
          <Tableau
            legende={`Perte de pouvoir d'achat d'un revenu fixe de ${euros(1000)} par mois à ${pct(INFL)} d'inflation par an`}
            colonnes={["Durée", "Valeur en euros d'aujourd'hui", "Perte de pouvoir d'achat"]}
            lignes={lignesInflation}
          />
          <p>
            Les pensions de base suivent en principe l'inflation, mais la loi peut y déroger. La revalorisation des complémentaires est
            décidée par les partenaires sociaux et peut s'en écarter. L'épargne court le même risque : un capital placé sans protection
            contre l'inflation perd du pouvoir d'achat, tout comme une rente viagère non revalorisée. Nos exemples sont donc tous en euros
            constants. Pour aller plus loin :{" "}
            <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation et retraite : pension, capital et pouvoir d'achat</a> et{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h2 id="longevite">Combien de temps dure une retraite ?</h2>
          <Reponse>
            Selon l'INSEE (bilan démographique 2025), l'espérance de vie à 60 ans est de {dec(esp.h)} ans pour les hommes et de {dec(esp.f)} ans
            pour les femmes (données provisoires). Avec un départ vers {dec(ageDep)} ans, selon le COR, cela représente en moyenne environ{" "}
            {dec(dureeH, 0)} à {dec(dureeF, 0)} ans de retraite.
          </Reponse>
          <p>
            Une partie des retraités vit nettement plus longtemps que la moyenne. Si vous calculez vos retraits sur cette seule moyenne,
            vous risquez de manquer d'argent en fin de vie : c'est le risque de longévité. Une retraite plus longue demande aussi un capital
            plus important et laisse davantage de temps à l'inflation. Nos exemples retiennent {DUREE} ans de retraite à partir de{" "}
            {AGE_DEP} ans, soit jusqu'à {AGE_DEP + DUREE} ans. C'est un horizon de calcul, que vous pouvez dépasser.
          </p>
          <p>
            Sur ce point, la répartition a un net avantage : la pension est versée à vie, alors qu'un capital s'épuise si vous le retirez trop
            vite. Une rente viagère mutualise le risque, avec ses propres limites (taux de conversion, absence
            fréquente d'indexation, capital non transmis). Deux guides vous aident à choisir :{" "}
            <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">retraite longue : comment la financer</a> et{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>.
          </p>

          <h2 id="complementarite">Pourquoi répartition et capitalisation se complètent</h2>
          <Reponse>
            Parce qu'elles ne sont pas exposées aux mêmes risques. La répartition dépend de la démographie et des
            décisions collectives, la capitalisation des marchés, de l'inflation et de la durée de vie individuelle. En France, la capitalisation
            ne représente encore qu'environ {pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations de retraite.
          </Reponse>
          <Tableau
            legende="Répartition et capitalisation : fonctionnement et risques"
            colonnes={["", "Retraite par répartition", "Retraite par capitalisation"]}
            lignes={lignesComplementarite}
          />
          <p>
            Selon la DREES (édition 2026, données 2024), les dispositifs de retraite supplémentaire, qui fonctionnent par capitalisation, ont
            reçu {dec(V5_FRANCE.cotisationsSupplementairesMdEur2024)} milliards d'euros de cotisations (environ {pct(V5_FRANCE.partCotisationsSupplementairesPct)} de
            l'ensemble) et versé {dec(V5_FRANCE.prestationsSupplementairesMdEur2024)} milliards d'euros de prestations (environ{" "}
            {pct(V5_FRANCE.partPrestationsSupplementairesPct)} de l'ensemble). Selon la direction générale du Trésor (5 juin 2026), les PER totalisaient{" "}
            {dec(V5_FRANCE.perEncoursMdEur)} milliards d'euros d'encours fin 2025, pour {dec(V5_FRANCE.perTitulairesMillions)} millions de titulaires.
            Ce poids reste faible, mais il augmente.
          </p>
          <p>
            Les comparaisons entre pays ont leurs limites, car les périmètres, les âges de pension et l'histoire de chaque système diffèrent.
            Selon l'OCDE (Pensions at a Glance 2025, actifs fin 2024 ou dernière année disponible), les actifs des prestataires de retraite représentent{" "}
            {pct(fr.actifsPibPct)} du PIB en France, contre {pct(V5_PAYS.moyenneOcdeActifsPibPct)} pour l'ensemble de l'OCDE. Un fort
            taux d'actifs ne dit pas si les retraités y vivent mieux ou moins bien.
          </p>
          <Tableau
            legende="Comparaison entre pays (OCDE, Pensions at a Glance 2025) : actifs de retraite et taux de remplacement net, carrière complète, salaire moyen"
            colonnes={["Pays", "Actifs de retraite, % du PIB", "Taux de remplacement net", "Âge de pension du modèle"]}
            lignes={lignesPays}
          />
          <p>
            Plusieurs pays combinent un socle public et une épargne obligatoire ou automatique. Au Royaume-Uni, par exemple, les salariés sont
            inscrits automatiquement, avec un minimum de {pct(V5_PAYS.royaumeUniAutoEnrolmentTotalPct)} du revenu éligible, dont{" "}
            {pct(V5_PAYS.royaumeUniAutoEnrolmentEmployeurPct)} versés par l'employeur selon GOV.UK. Pour comparer plus en détail, lisez{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">les enseignements des pays étrangers</a> et{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences et risques</a>. Pour
            doser les deux dans votre cas, voyez{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">répartition et capitalisation complémentaires : quelle part</a>.
          </p>

          <h2 id="ecart">Combien faudrait-il épargner pour combler un écart de revenu ?</h2>
          <Reponse>
            Prenons un revenu visé de {euros(C.CIBLE)} par mois et une pension de {euros(C.PENSION)} : il manque {euros(C.ECART)}. Pour les financer pendant{" "}
            {DUREE} ans à partir de {AGE_DEP} ans, il faut un capital d'environ {euros(C.scenarios[2].capital)} à {euros(C.scenarios[0].capital)}, selon
            le rendement réel supposé de {pct(F.rendementReelPct)} à {pct(D.rendementReelPct)}.
          </Reponse>
          <p>
            <strong>Hypothèses du calcul.</strong> Exemple fictif : revenu visé {euros(C.CIBLE)}, pension {euros(C.PENSION)}, écart{" "}
            {euros(C.ECART)} par mois en euros constants, départ à {AGE_DEP} ans, {DUREE} ans de retraite, capital épuisé à la fin, versements mensuels
            pendant {C.H_ARRIVEE} ans, hors impôts, hors frais autres que ceux déjà déduits du rendement réel. Le même rendement réel est supposé pendant
            la constitution et le retrait.
          </p>
          <Tableau
            legende={`Capital à ${AGE_DEP} ans et effort mensuel sur ${C.H_ARRIVEE} ans pour financer ${euros(C.ECART)} par mois pendant ${DUREE} ans`}
            colonnes={["Scénario", `Capital nécessaire à ${AGE_DEP} ans`, `Versement mensuel pendant ${C.H_ARRIVEE} ans`]}
            lignes={lignesCapital}
          />
          <p>
            Dans le scénario médian, il faut environ {euros(C.capMedian)} à {AGE_DEP} ans, soit environ {euros(C.scenarios[1].versement)} par mois
            pendant {C.H_ARRIVEE} ans, en euros constants. Dans le scénario défavorable, le rendement réel est nul et l'effort monte à{" "}
            {euros(C.scenarios[0].versement)} par mois ; un rendement réel négatif reste possible, et il faudrait alors épargner davantage. Dans
            l'hypothèse vue plus haut où la pension serait plus faible (écart de {euros(C.ecartBaisse)} par mois), le capital médian
            serait d'environ {euros(C.capBaisse)}.
          </p>
          <p>
            Commencer tôt allège nettement l'effort. Pour atteindre ce même capital de {euros(C.capMedian)}, le versement mensuel change ainsi avec
            la durée :
          </p>
          <Tableau
            legende={`Effort mensuel pour viser ${euros(C.capMedian)} (scénario médian, euros constants)`}
            colonnes={["Durée de versement", "Versement mensuel", "Total versé"]}
            lignes={lignesHorizon}
          />
          <p>
            Sur une longue durée, une plus grande part du capital final vient des gains supposés. Le résultat dépend donc davantage de
            l'hypothèse de rendement. Pour d'autres âges et d'autres objectifs, voir{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>,{" "}
            <a href="/guide/capital-necessaire-completer-pension-retraite-65-ans">le capital nécessaire pour compléter sa pension à 65 ans</a> et{" "}
            <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien épargner par mois selon l'âge</a>.
          </p>

          <h2 id="action">Par où commencer ? Cinq étapes</h2>
          <Reponse>
            Commencez par votre relevé de carrière et l'estimation de votre pension sur info-retraite.fr. Chiffrez ensuite ce qui vous
            manquera, puis le montant que vous pouvez épargner chaque mois sans toucher à votre réserve de précaution. Le choix entre PER,
            assurance-vie, PEA et immobilier vient après.
          </Reponse>
          <ol>
            <li><strong>Connaître ses droits.</strong> Relevé de carrière et estimation officielle sur info-retraite.fr.</li>
            <li><strong>Chiffrer l'écart.</strong> Revenu souhaité moins pension estimée, en euros constants, avec le <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
            <li><strong>Fixer un effort.</strong> Un versement mensuel compatible avec le budget, sans entamer l'épargne de précaution. Il peut être modulé dans le temps.</li>
            <li><strong>Choisir où placer l'argent.</strong> Le PER, l'assurance-vie, le PEA ou l'immobilier ont des règles de disponibilité, de frais et de fiscalité différentes. Voir <a href="/guide/meilleure-enveloppe-retraite">comment choisir une enveloppe retraite</a> et <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la tranche d'imposition</a>.</li>
            <li><strong>Réviser chaque année.</strong> Vérifier frais, allocation, plafonds et règles, ajuster l'effort si la situation change.</li>
          </ol>
          <p>
            À 30 ans, vous avez surtout du temps devant vous. À 55 ans, il faut penser à sécuriser et au calendrier de sortie. La page{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">retraite par capitalisation : que faire selon son âge</a> détaille les
            étapes par tranche d'âge. Pour une méthode complète, voir{" "}
            <a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">construire sa retraite par capitalisation pas à pas</a>.
          </p>
          <p>
            Les règles changent aussi avec le statut : voyez l'espace{" "}
            <a href="/professions-liberales">professions libérales</a> (caisses autonomes, cotisations obligatoires et facultatives), l'espace{" "}
            <a href="/independants">indépendants</a> (écart de retraite, versements déductibles) ou l'espace <a href="/salaries">salariés</a> (épargne
            salariale, PER d'entreprise, retraite complémentaire).
          </p>

          <h2 id="limites">Quelles limites et quels risques avant de se lancer ?</h2>
          <Reponse>
            En capitalisation, c'est vous qui portez le risque. Les marchés peuvent baisser, l'inflation réduire le pouvoir d'achat, les frais rogner le
            rendement et la fiscalité évoluer. Sur un PER, l'épargne reste bloquée jusqu'à la retraite, sauf cas de déblocage prévus par la loi.
          </Reponse>
          <ul>
            <li><strong>Risque de perte en capital :</strong> sur les supports de marché, le capital n'est pas garanti ; les rendements passés ne préjugent pas des rendements futurs.</li>
            <li><strong>Inflation :</strong> un capital ou une rente non revalorisés perdent du pouvoir d'achat (voir le tableau plus haut).</li>
            <li><strong>Longévité :</strong> risque d'épuiser le capital avant la fin de sa vie si les retraits sont trop élevés.</li>
            <li><strong>Frais :</strong> contrat, supports, éventuel mandat ; leur effet se cumule sur la durée.</li>
            <li><strong>Fiscalité :</strong> les prélèvements sociaux sont de {pct(FISCALITE.prelevementsSociaux.per)} pour le PER, le PEA et le compte-titres, de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} pour les rachats d'assurance-vie ; ces taux et les plafonds peuvent changer.</li>
            <li><strong>Illiquidité :</strong> le PER est en principe bloqué jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi.</li>
          </ul>
          <p>
            Le détail est dans{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation</a>,{" "}
            <a href="/guide/inconvenients-retraite-par-capitalisation">ses inconvénients</a>, et{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">sa fiscalité</a>.
          </p>

          <h2 id="pour-qui">Pour qui est-ce adapté, et pour qui moins ?</h2>
          <PourQui
            pour={[
              "Votre pension sera sans doute inférieure au revenu que vous souhaitez, et vous pouvez épargner régulièrement.",
              "Vous avez plusieurs années devant vous, une épargne de précaution, et vous acceptez que la valeur de votre épargne varie.",
              "Votre carrière est incomplète ou irrégulière (indépendant, profession libérale, parcours à l'étranger) et vous voulez d'autres sources de revenu.",
            ]}
            pasPour={[
              "Vous n'avez ni épargne de précaution ni marge dans votre budget : constituez d'abord votre réserve.",
              "Vous pourriez avoir besoin de cet argent à court terme : ne le bloquez pas sur un PER.",
              "Vous attendez un revenu garanti : aucun scénario de cette page n'en est un.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <ul>
            <li>Opposer répartition et capitalisation, alors que la plupart des ménages dépendent des deux.</li>
            <li>Concentrer toute son épargne sur un seul contrat, un seul support ou un seul assureur.</li>
            <li>Se fonder sur un chiffre unique (le ratio, le taux de remplacement) sans regarder sa définition ni son périmètre.</li>
            <li>Attendre d'avoir « plus de visibilité » : les règles changeront encore, et chaque année d'attente alourdit l'effort mensuel.</li>
            <li>Ignorer les frais, la fiscalité et le blocage de l'épargne.</li>
            <li>Raisonner en euros courants : un capital se juge en pouvoir d'achat.</li>
            <li>Signer sous la pression d'un vendeur ou sur une promesse de rendement.</li>
          </ul>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Les règles de retraite qui s'appliqueront dans vingt ou trente ans : âge, durée, indexation, fiscalité.</li>
            <li>Lequel des scénarios du COR se réalisera, si l'un d'eux se réalise.</li>
            <li>L'inflation et les rendements réels futurs des marchés.</li>
            <li>La durée de vie de chacun et ses dépenses de santé ou de dépendance.</li>
            <li>L'évolution des plafonds et de la fiscalité de l'épargne.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Le vieillissement, la baisse projetée du taux de remplacement moyen et l'instabilité des règles justifient de chiffrer votre
            propre écart, même si vous êtes encore loin du départ. Faites ce calcul en euros constants et sur une durée longue, à cause de
            l'inflation et de la longévité. Si l'écart est faible ou nul, vous n'avez peut-être rien à changer. S'il est important, plus vous
            commencez tôt, moins le versement mensuel est lourd.
          </p>
          <p>
            Les huit autres pages de la série traitent{" "}
            <a href="/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change">le ratio cotisants/retraités</a>,{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">le taux de remplacement</a>,{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">les réformes depuis 1993</a>,{" "}
            <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">l'incertitude sur les droits futurs</a>,{" "}
            <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">l'inflation</a>,{" "}
            <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">l'espérance de vie</a>,{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">la complémentarité</a> et{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">le passage à l'action selon l'âge</a>.
          </p>
          <p>
            Estimez votre écart avec le <a href="/simulateur-retraite">simulateur de retraite</a>. Si vous voulez en parler, le{" "}
            <a href="/bilan-retraite">bilan retraite de 15 minutes</a> est gratuit.
          </p>

          <LiensConnexes
            liens={[
              ["/retraite-par-capitalisation", "Retraite par capitalisation : tous nos guides"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor", "La répartition est-elle en danger ? Ce que dit le COR"],
              ["/guide/capitalisation-ou-repartition-differences-risques", "Capitalisation ou répartition : différences et risques"],
              ["/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu", "Combien capitaliser selon l'âge et le revenu"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Risques de la capitalisation : inflation, krach, longévité"],
              ["/guide/preparer-sa-retraite-guide-complet", "Préparer sa retraite : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre situation, de vos objectifs ni de votre
              tolérance au risque. Les exemples chiffrés sont fictifs et reposent sur les hypothèses affichées. Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
              en capital. Les règles citées sont celles connues au {MAJ} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Chiffrer son écart de retraite : un point de départ pour votre bilan retraite." />
    </>
  );
}
