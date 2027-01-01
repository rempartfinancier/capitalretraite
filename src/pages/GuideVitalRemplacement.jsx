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
import { V5_COR, V5_PAYS, V8_REMPLACEMENT_CAS, V8_REFORMES, euros, pct } from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import {
  CAS_REF,
  CIBLE,
  DUREE,
  FAQ,
  H_REF,
  OCDE_FR,
  OCDE_MOY,
  REELS,
  T25,
  T70,
  VERS_REF,
  casType,
  versement,
} from "../lib/vital-faq/remplacement.js";

const DATE = V8_REFORMES.maj;
const REVENUS = V8_REMPLACEMENT_CAS.revenusMensuelsEur;
const HORIZONS = V8_REMPLACEMENT_CAS.horizonsEpargneAnnees;
const NIV_VIE = V5_COR.niveauDeVieRelatifRetraitesPct;
const AGE_DEP = V5_COR.ageDepartMoyen;
const [R0, R1, R2] = REELS;
const cas = REVENUS.map((r) => ({ a: casType(r, T25), b: casType(r, T70) }));
const lignesPays = V5_PAYS.lignes.map((l) => [
  l.pays,
  pct(l.remplacementNetPct),
  `${l.agePension} ans`,
  pct(l.actifsPibPct),
]);
const sources = pickSources("cor2026", "cor2026Synthese", "ocdePag2025", "drees2026Fiche", "infoRetraite", "assuranceRetraite");

export default function GuideVitalRemplacement() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Taux de remplacement en baisse : quel revenu garder à la retraite ?</h1>
          <p className="sub">
            Publié le {DATE} · mis à jour le {DATE}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            selon le COR (rapport de juin 2026), la pension moyenne représente {pct(T25)} du revenu
            d'activité moyen en 2025, et {pct(T70)} en 2070 dans le scénario de référence. Selon l'OCDE
            (Pensions at a Glance 2025), une carrière complète au salaire moyen donne un taux net de{" "}
            {pct(OCDE_FR)} en France, pour une moyenne de {pct(OCDE_MOY)} dans l'OCDE. Aucune de ces deux mesures
            ne prédit votre pension. Dans notre exemple à{" "}
            {euros(CAS_REF.rev)} par mois, viser {pct(CIBLE)} du revenu laisse {euros(CAS_REF.c70.ecart)} par
            mois à combler avec un taux de {pct(T70)}.
          </EnBref>

          <p>
            Une salariée de 45 ans gagne {euros(CAS_REF.rev)} par mois. Elle lit que le taux de remplacement
            baisse et se demande si sa pension sera plus faible, et de combien. Ce guide explique les deux façons de
            mesurer ce taux et pourquoi votre pension peut s'en éloigner, puis chiffre l'écart à combler sur trois
            niveaux de revenu. Il fait partie de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">
              pourquoi la retraite par capitalisation est devenue vitale
            </a>
            . Pour calculer votre propre taux, passez directement à{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de sa pension</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["definition", "Qu'est-ce que le taux de remplacement ?"],
              ["chiffres", "Quels sont les chiffres en France ?"],
              ["baisse", "Pourquoi le taux baisse-t-il dans les projections ?"],
              ["pension-reelle", "Pourquoi votre pension peut s'écarter du taux moyen"],
              ["ecart", "Comment chiffrer l'écart à combler ?"],
              ["effort", "Quel effort d'épargne cet écart représente-t-il ?"],
              ["international", "Que montre la comparaison internationale ?"],
              ["demarche", "Que vérifier, dans quel ordre ?"],
              ["erreurs", "Erreurs fréquentes"],
              ["pour-qui", "À qui s'adresse ce guide ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="definition">Qu'est-ce que le taux de remplacement ?</h2>
          <Reponse>
            Le taux de remplacement compare le revenu de la retraite au revenu d'activité d'avant. Sa valeur
            dépend de la mesure retenue : un ratio de moyennes, comme celui du COR, ou le cas d'une carrière
            type complète, comme celui de l'OCDE. Les deux chiffres répondent à des questions différentes : ne les
            comparez pas entre eux.
          </Reponse>
          <Definition terme="Ratio pension moyenne / revenu d'activité moyen (COR)">
            pension moyenne de l'ensemble des retraités rapportée au revenu d'activité moyen de l'ensemble
            des actifs, à une année donnée. Il intègre les carrières incomplètes, les écarts de salaires et
            l'évolution de la structure de la population.
          </Definition>
          <Definition terme="Taux de remplacement net de l'OCDE">
            pension nette d'un salarié ayant une carrière complète au salaire moyen, rapportée à son revenu
            net d'activité, dans les régimes obligatoires. Il s'agit d'un cas type.
          </Definition>
          <p>
            Quand un titre annonce « le taux de remplacement baisse », il s'agit presque toujours de la
            première mesure, projetée par le COR. Quand un comparatif international classe les pays, il s'agit
            de la seconde. À les confondre, on finit par croire qu'un salarié à carrière complète
            toucherait {pct(T25)} de son dernier salaire.
          </p>

          <h2 id="chiffres">Quels sont les taux de remplacement actuels en France ?</h2>
          <Reponse>
            Selon le COR (rapport de juin 2026), la pension moyenne représente {pct(T25)} du revenu
            d'activité moyen en 2025. Selon l'OCDE (Pensions at a Glance 2025), le taux net pour une carrière
            complète au salaire moyen est de {pct(OCDE_FR)} en France. L'écart vient du périmètre : moyenne de
            tous les retraités d'un côté, cas type complet de l'autre.
          </Reponse>
          <Tableau
            legende={`Deux mesures du taux de remplacement en France. Sources : COR (juin 2026) ; OCDE (Pensions at a Glance 2025).`}
            colonnes={["Mesure", "Valeur", "Ce qu'elle décrit", "Ce qu'elle ne dit pas"]}
            lignes={[
              [
                "Pension moyenne / revenu d'activité moyen, 2025 (COR)",
                pct(T25),
                "L'ensemble des retraités rapporté à l'ensemble des actifs",
                "Ce que touchera une personne donnée",
              ],
              [
                "Taux de remplacement net, carrière complète au salaire moyen (OCDE)",
                pct(OCDE_FR),
                "Un cas type de carrière complète",
                "Les carrières incomplètes ou les salaires atypiques",
              ],
            ]}
          />
          <p>
            Le COR précise aussi le niveau de vie relatif des retraités par rapport à l'ensemble de la
            population : {pct(NIV_VIE[2023])} en 2023, et {pct(NIV_VIE[2070])} en 2070 dans son scénario de
            référence (COR, juin 2026). Cette troisième mesure est plus large : elle tient compte de
            l'ensemble des revenus du ménage (dont ceux du patrimoine), des prestations et des impôts.
          </p>

          <h2 id="baisse">Pourquoi le taux de remplacement baisse-t-il dans les projections ?</h2>
          <Reponse>
            Dans le scénario de référence du COR (juin 2026), la pension moyenne rapportée au revenu
            d'activité passe de {pct(T25)} en 2025 à {pct(T70)} en 2070. Cette projection tient notamment aux règles
            d'indexation des pensions, qui suivent les prix, tandis que les revenus d'activité progressent avec
            la productivité. Elle change si les hypothèses changent.
          </Reponse>
          <p>
            Une fois liquidée, une pension est revalorisée selon les
            règles en vigueur. Les salaires, eux, suivent dans la durée la croissance de la productivité
            (hypothèse du COR : {pct(V5_COR.scenariosProductivite[1])} par an dans le scénario de référence). Si les salaires progressent plus
            vite que les pensions, la pension moyenne représente une part plus faible du revenu d'activité
            moyen. Le COR retient aussi un âge de départ moyen de {AGE_DEP[2025].toLocaleString("fr-FR")} ans en 2025, qui
            monte à {AGE_DEP.apres2040.toLocaleString("fr-FR")} ans après 2040 : cette hausse limite la baisse, sans la supprimer.
          </p>
          <p>
            Cette trajectoire montre ce qui se produirait en l'absence de nouvelle mesure, avec les hypothèses du COR.
            Or les règles changent régulièrement, comme le rappelle la{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">chronologie des réformes depuis 1993</a>.
            L'équilibre du système dépend aussi du{" "}
            <a href="/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change">ratio cotisants/retraités</a>.
          </p>

          <h2 id="pension-reelle">Pourquoi votre pension peut s'écarter du taux moyen</h2>
          <Reponse>
            Votre pension dépend de votre parcours : vos salaires, votre durée d'assurance, vos régimes (base et
            complémentaire), votre âge de départ et les éventuelles décotes ou surcotes. Deux salariés qui gagnent
            la même chose aujourd'hui peuvent toucher des pensions sensiblement différentes. Un taux moyen ne
            suffit donc pas pour préparer votre budget. Certaines dépenses augmentent même au départ, comme{" "}
            <a href="/guide/garder-mutuelle-entreprise-retraite">la mutuelle</a>, dont l'employeur ne paie plus sa part.
          </Reponse>
          <p>Quatre éléments comptent le plus :</p>
          <ul>
            <li>
              <strong>Le profil de carrière.</strong> Une carrière hachée, des périodes à temps partiel ou à
              l'étranger, des années sans emploi réduisent les droits. D'où l'intérêt d'un{" "}
              <a href="/guide/verifier-releve-de-carriere-retraite">contrôle du relevé de carrière</a>.
            </li>
            <li>
              <strong>Le statut.</strong> Salarié du privé, fonctionnaire, indépendant ou profession libérale :
              les régimes et les modes de calcul diffèrent. Voyez l'espace{" "}
              <a href="/professions-liberales">professions libérales</a>, l'espace{" "}
              <a href="/independants">indépendants</a> ou l'espace <a href="/salaries">salariés</a>.
            </li>
            <li>
              <strong>Le niveau de revenu.</strong> Au-delà du plafond de la sécurité sociale, les cotisations
              et les droits ne progressent plus au même rythme : le taux de remplacement tend à baisser quand
              le revenu monte.
            </li>
            <li>
              <strong>L'âge de départ.</strong> Partir plus tard peut améliorer la pension (surcote), partir
              plus tôt la réduire (décote) ; voir{" "}
              <a href="/guide/surcote-decote-retraite">surcote et décote</a>.
            </li>
          </ul>
          <p>
            Pour votre cas, fiez-vous à l'estimation officielle sur info-retraite.fr, qui reprend vos droits réellement
            acquis. Notre guide sur{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension</a>{" "}
            explique comment l'obtenir et la lire. Pour la part calculée en points, voyez la{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco</a>.
          </p>

          <h2 id="ecart">Comment chiffrer l'écart à combler ?</h2>
          <Reponse>
            Fixez le revenu que vous voulez garder, puis retranchez la pension estimée : la différence est
            l'écart mensuel. Dans notre exemple, viser {pct(CIBLE)} du revenu avec une pension à {pct(T70)}{" "}
            laisse {euros(CAS_REF.c70.ecart)} par mois à trouver sur {euros(CAS_REF.rev)}. Votre propre cible
            dépendra de vos dépenses.
          </Reponse>
          <p>
            Les cas ci-dessous sont fictifs. Nous simplifions en multipliant le revenu par le ratio moyen du COR
            pour obtenir la pension. La cible de {pct(CIBLE)} du revenu reprend le taux net OCDE de la
            France. Les montants sont en euros constants, sans tenir compte de la fiscalité ni de l'inflation.
          </p>
          <Tableau
            legende={`Trois exemples : pension et écart mensuels selon le ratio du COR. Cible : ${pct(CIBLE)} du revenu d'activité.`}
            colonnes={[
              "Revenu d'activité mensuel",
              `Pension à ${pct(T25)} (2025)`,
              `Écart à ${pct(CIBLE)}`,
              `Pension à ${pct(T70)} (2070)`,
              `Écart à ${pct(CIBLE)}`,
            ]}
            lignes={cas.map(({ a, b }) => [
              euros(a.revenu),
              euros(a.pension),
              euros(a.ecart),
              euros(b.pension),
              euros(b.ecart),
            ])}
          />
          <p>
            Le capital nécessaire à l'âge de départ pour verser cet écart pendant {DUREE} ans dépend du
            rendement réel, c'est-à-dire après frais et inflation. Le tableau suivant reprend le cas du ratio
            de {pct(T70)}, avec les trois hypothèses de rendement réel utilisées dans nos autres pages.
          </p>
          <Tableau
            legende={`Capital nécessaire pour verser l'écart pendant ${DUREE} ans (euros constants, avant impôts).`}
            colonnes={[
              "Revenu d'activité mensuel",
              "Écart mensuel",
              `Rendement réel ${pct(R0)}`,
              `Rendement réel ${pct(R1)}`,
              `Rendement réel ${pct(R2)}`,
            ]}
            lignes={cas.map(({ b }) => [
              euros(b.revenu),
              euros(b.ecart),
              euros(b.capitaux[0]),
              euros(b.capitaux[1]),
              euros(b.capitaux[2]),
            ])}
          />
          <p>
            Pour {euros(CAS_REF.rev)} de revenu, {euros(CAS_REF.c70.ecart)} par mois pendant{" "}
            {DUREE} ans demandent {euros(CAS_REF.c70.capitaux[1])} avec un rendement réel de {pct(R1)}, et{" "}
            {euros(CAS_REF.c70.capitaux[0])} avec un rendement nul. Ce capital est entièrement dépensé au bout des{" "}
            {DUREE} ans. Une retraite plus longue demanderait
            davantage : voir{" "}
            <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">l'espérance de vie et le financement d'une retraite longue</a>.
          </p>

          <h2 id="effort">Quel effort d'épargne cet écart représente-t-il ?</h2>
          <Reponse>
            Environ {euros(VERS_REF)} par mois dans notre exemple, pour constituer{" "}
            {euros(CAS_REF.c70.capitaux[1])} en {H_REF} ans avec un rendement réel de {pct(R1)}. En commençant
            plus tôt, vous verserez moins chaque mois. Avec un rendement plus faible, il faudra verser
            davantage, et aucun résultat n'est garanti.
          </Reponse>
          <Tableau
            legende={`Versement mensuel pour constituer le capital de l'exemple (revenu ${euros(REVENUS[1])}, écart à ${pct(CIBLE)}, ratio ${pct(T70)}), en euros constants.`}
            colonnes={["Durée d'épargne", `Rendement réel ${pct(R0)}`, `Rendement réel ${pct(R1)}`, `Rendement réel ${pct(R2)}`]}
            lignes={HORIZONS.map((h) => [
              `${h} ans`,
              euros(versement(CAS_REF.c70.capitaux[0], R0, h)),
              euros(versement(CAS_REF.c70.capitaux[1], R1, h)),
              euros(versement(CAS_REF.c70.capitaux[2], R2, h)),
            ])}
          />
          <p>
            Chaque colonne utilise son propre capital cible, car il faut moins de capital quand le
            rendement est plus élevé. Les effets des frais, de la fiscalité et d'éventuels arrêts de versements
            ne sont pas inclus, et ils réduiraient le résultat. Testez vos propres hypothèses dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Pour des repères par âge, voir{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a>{" "}
            et <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>.
          </p>
          <ol>
            <li>Estimer sa pension sur info-retraite.fr et relever le revenu que l'on souhaite maintenir.</li>
            <li>Calculer l'écart mensuel entre ce revenu et la pension estimée.</li>
            <li>Choisir une durée de retraite prudente et un rendement réel d'hypothèse, en testant plusieurs cas.</li>
            <li>En déduire un capital cible, puis l'effort mensuel selon le temps disponible.</li>
            <li>Choisir ensuite où placer l'argent, en comparant les frais et la fiscalité (<a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">quelles enveloppes en France</a>).</li>
          </ol>
          <ARetenir
            points={[
              `Le ratio du COR (${pct(T25)} en 2025, ${pct(T70)} en 2070) est une moyenne sur toute la population.`,
              `Le taux OCDE de ${pct(OCDE_FR)} décrit une carrière complète au salaire moyen.`,
              "Calculez l'écart à combler à partir de votre estimation officielle sur info-retraite.fr.",
              "Le capital nécessaire varie fortement avec le rendement réel, qui n'est jamais garanti : testez plusieurs hypothèses.",
            ]}
          />

          <h2 id="international">Que montre la comparaison internationale des taux de remplacement ?</h2>
          <Reponse>
            Selon l'OCDE (Pensions at a Glance 2025), le taux net pour une carrière complète au salaire moyen
            va de {pct(Math.min(...V5_PAYS.lignes.map((l) => l.remplacementNetPct)))} à{" "}
            {pct(Math.max(...V5_PAYS.lignes.map((l) => l.remplacementNetPct)))} parmi les pays retenus, la
            France se situant à {pct(OCDE_FR)}. Un taux élevé peut reposer sur une capitalisation collective
            obligatoire, ce qui rend les comparaisons directes délicates.
          </Reponse>
          <Tableau
            legende="Taux de remplacement net (carrière complète, salaire moyen), âge de pension et actifs de retraite en % du PIB. Source : OCDE, Pensions at a Glance 2025."
            colonnes={["Pays", "Taux de remplacement net", "Âge de pension", "Actifs de retraite / PIB"]}
            lignes={lignesPays}
          />
          <p>
            La moyenne OCDE de ce taux est de {pct(OCDE_MOY)}. Ces taux ne sont pas strictement comparables :
            périmètre des régimes, âge de pension et carrière type diffèrent. Certains pays à fort taux
            associent un régime public et des fonds professionnels obligatoires ou quasi obligatoires. Nous
            détaillons ces modèles dans{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">les enseignements des pays étrangers</a>{" "}
            et revenons au cas français dans l'article sur{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">la complémentarité entre répartition et capitalisation</a>.
          </p>

          <h2 id="demarche">Que vérifier, dans quel ordre ?</h2>
          <Reponse>
            Commencez par votre relevé de carrière et votre estimation sur info-retraite.fr, puis comparez
            cette pension au revenu que vous voulez garder. Ensuite seulement, chiffrez l'écart et
            l'effort d'épargne. Vous éviterez ainsi de bâtir un plan sur un taux moyen qui n'est pas le vôtre.
          </Reponse>
          <ul>
            <li>Relevé de carrière : trimestres, salaires portés au compte, éventuelles périodes manquantes ; voir <a href="/guide/reconstitution-de-carriere-demande-justificatifs">la reconstitution de carrière</a>.</li>
            <li>Estimation de la pension à plusieurs âges de départ, avec l'outil officiel.</li>
            <li>Revenu à maintenir, après impôts et charges de la retraite (logement, santé).</li>
            <li>Écart mensuel, puis capital et effort selon plusieurs hypothèses de rendement.</li>
            <li>Si vous voulez un regard extérieur, un <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.</li>
          </ul>

          <h2 id="erreurs">Quelles sont les erreurs fréquentes sur le taux de remplacement ?</h2>
          <Reponse>
            Les erreurs les plus courantes : appliquer un taux moyen à sa situation, confondre taux brut et
            net, ignorer l'inflation sur vingt-cinq ans de retraite, et choisir la cible de revenu sans tenir
            compte des charges réelles. Repérées assez tôt, elles se corrigent toutes.
          </Reponse>
          <ul>
            <li><strong>Appliquer {pct(T25)} à son propre salaire</strong> comme si c'était un taux garanti.</li>
            <li><strong>Mélanger les mesures</strong> : comparer un ratio de moyennes à un taux de carrière type.</li>
            <li><strong>Raisonner en brut</strong> alors que vous vivrez de votre revenu disponible après impôts et prélèvements.</li>
            <li><strong>Oublier l'inflation</strong> : sur {DUREE} ans, un montant fixe perd du pouvoir d'achat ; voir <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation, pension et capital</a>.</li>
            <li><strong>Viser une cible au hasard</strong> : partez de vos dépenses réelles et de ce qui disparaît à la retraite (transport, crédit immobilier, cotisations).</li>
            <li><strong>Attendre</strong> : l'effort mensuel augmente quand le temps disponible diminue, comme le montre le tableau ci-dessus.</li>
          </ul>

          <h2 id="pour-qui">À qui s'adresse ce guide ?</h2>
          <Reponse>
            À vous si vous travaillez encore et voulez vous faire une idée de votre niveau de vie à la retraite,
            surtout si vos revenus dépassent la moyenne ou si votre carrière est atypique. Si vous êtes déjà
            retraité, votre pension est liquidée : ce calcul ne vous apportera pas grand-chose.
          </Reponse>
          <PourQui
            pour={[
              "Salariés, fonctionnaires, indépendants et professions libérales encore à plusieurs années de la retraite",
              "Personnes aux revenus supérieurs à la moyenne, où le taux de remplacement tend à baisser",
              "Carrières avec interruptions, temps partiel ou périodes à l'étranger",
            ]}
            pasPour={[
              "Retraités dont la pension est déjà liquidée, qui ont surtout à gérer leur capital",
              "Personnes sans capacité d'épargne à court terme, qui doivent d'abord constituer une épargne de précaution",
              "Personnes à la recherche d'un rendement garanti",
            ]}
          />

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Les règles d'indexation et de calcul des pensions dans trente ou quarante ans.</li>
            <li>La croissance réelle des salaires et de la productivité, qui détermine la trajectoire du ratio.</li>
            <li>Votre carrière future, votre âge de départ et votre durée de retraite.</li>
            <li>Les rendements réels futurs de l'épargne, la fiscalité et les frais applicables.</li>
            <li>De combien votre cas s'écarte du ratio moyen : seule l'estimation officielle s'en approche.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Oubliez le taux moyen dès que vous avez votre estimation officielle en main. Partez de ce chiffre,
            retranchez-le du revenu dont vous aurez besoin et regardez l'effort d'épargne avec plusieurs
            rendements. Si le montant mensuel est hors de portée, partir plus tard ou réduire vos dépenses fait
            aussi baisser l'écart. L'épargne par capitalisation peut couvrir le reste, avec ses risques et ses
            frais.
          </p>
          <p>
            Le <a href="/simulateur-retraite">simulateur de retraite</a> fait ce calcul avec vos chiffres. Pour
            choisir ensuite un placement, lisez le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            ou parcourez <a href="/retraite-par-capitalisation">tous nos guides sur la capitalisation</a>. Vous
            pouvez aussi demander un <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale", "Pourquoi la retraite par capitalisation est devenue vitale"],
              ["/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change", "Ratio cotisants/retraités : ce que le vieillissement change"],
              ["/guide/droits-a-la-retraite-futurs-incertitude-que-verifier", "Droits futurs : ce qui est connu, ce qui ne l'est pas"],
              ["/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor", "La retraite par répartition est-elle en danger ? Ce que dit le COR"],
              ["/guide/capitalisation-ou-repartition-differences-risques", "Capitalisation ou répartition : différences et risques"],
              ["/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu", "Combien capitaliser pour sa retraite"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont fictifs et reposent sur
              les hypothèses affichées. Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
              en capital, d'inflation, d'illiquidité, de frais et de changement de fiscalité. Les règles citées sont
              celles connues au {DATE} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Chiffrer son écart de revenu à la retraite : un point de départ pour votre bilan retraite." />
    </>
  );
}
