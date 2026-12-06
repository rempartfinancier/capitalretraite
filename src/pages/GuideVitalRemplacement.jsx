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
          <span className="eyebrow">Guide · Pourquoi la capitalisation est devenue vitale · Taux de remplacement</span>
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
            {pct(OCDE_FR)} en France, pour une moyenne de {pct(OCDE_MOY)} dans l'OCDE. Ces deux mesures
            diffèrent et aucune ne prédit votre pension. Dans un exemple illustratif à{" "}
            {euros(CAS_REF.rev)} par mois, viser {pct(CIBLE)} du revenu laisse {euros(CAS_REF.c70.ecart)} par
            mois à combler avec un taux de {pct(T70)}.
          </EnBref>

          <p>
            Une salariée de 45 ans gagne {euros(CAS_REF.rev)} par mois. Elle lit que le taux de remplacement
            baisse et se demande ce que cela veut dire pour elle : sa pension sera-t-elle plus basse, de combien,
            et que faire d'un chiffre moyen qui ne lui ressemble pas ? Ce guide explique les deux façons de
            mesurer ce taux, pourquoi il ne se confond pas avec une pension réelle, puis chiffre un écart à
            combler sur des cas composites. Il s'inscrit dans la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">
              pourquoi la retraite par capitalisation est devenue vitale
            </a>
            , et prolonge l'analyse de{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de sa pension</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["definition", "Qu'est-ce que le taux de remplacement ?"],
              ["chiffres", "Quels sont les chiffres en France ?"],
              ["baisse", "Pourquoi le taux baisse-t-il dans les projections ?"],
              ["pension-reelle", "Pourquoi le taux n'est-il pas votre pension ?"],
              ["ecart", "Comment chiffrer l'écart à combler ?"],
              ["effort", "Quel effort d'épargne cet écart représente-t-il ?"],
              ["international", "Que montre la comparaison internationale ?"],
              ["demarche", "Que vérifier, dans quel ordre ?"],
              ["erreurs", "Erreurs fréquentes"],
              ["pour-qui", "Pour qui cette réflexion est-elle utile ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="definition">Qu'est-ce que le taux de remplacement ?</h2>
          <Reponse>
            Le taux de remplacement compare le revenu de la retraite au revenu d'activité d'avant. Sa valeur
            dépend de la mesure retenue : un ratio de moyennes, comme celui du COR, ou le cas d'une carrière
            type complète, comme celui de l'OCDE. Les deux sont utiles, mais ils répondent à des questions
            différentes et ne s'additionnent pas.
          </Reponse>
          <Definition terme="Ratio pension moyenne / revenu d'activité moyen (COR)">
            pension moyenne de l'ensemble des retraités rapportée au revenu d'activité moyen de l'ensemble
            des actifs, à une année donnée. Il intègre les carrières incomplètes, les écarts de salaires et
            l'évolution de la structure de la population.
          </Definition>
          <Definition terme="Taux de remplacement net de l'OCDE">
            pension nette d'un salarié ayant une carrière complète au salaire moyen, rapportée à son revenu
            net d'activité, dans les régimes obligatoires. C'est un cas type, pas une moyenne de retraités.
          </Definition>
          <p>
            Quand un titre annonce « le taux de remplacement baisse », il s'agit presque toujours de la
            première mesure, projetée par le COR. Quand un comparatif international classe les pays, il s'agit
            de la seconde. Les confondre conduit à des conclusions erronées, par exemple croire qu'un salarié
            à carrière complète toucherait {pct(T25)} de son dernier salaire.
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
            référence (COR, juin 2026). C'est une troisième mesure, plus large : elle tient compte de
            l'ensemble des revenus du ménage (dont ceux du patrimoine), des prestations et des impôts. Elle n'a pas non plus vocation à prédire votre pension.
          </p>

          <h2 id="baisse">Pourquoi le taux de remplacement baisse-t-il dans les projections ?</h2>
          <Reponse>
            Dans le scénario de référence du COR (juin 2026), la pension moyenne rapportée au revenu
            d'activité passe de {pct(T25)} en 2025 à {pct(T70)} en 2070. Cette projection tient notamment aux règles
            d'indexation des pensions, qui suivent les prix, tandis que les revenus d'activité progressent avec
            la productivité. Elle dépend d'hypothèses, et non d'une certitude.
          </Reponse>
          <p>
            Le mécanisme se comprend simplement. Une fois liquidée, une pension est revalorisée selon les
            règles en vigueur ; les salaires, eux, suivent dans la durée la croissance de la productivité
            (hypothèse du COR : {pct(V5_COR.scenariosProductivite[1])} par an dans le scénario de référence). Si les salaires progressent plus
            vite que les pensions, la pension moyenne représente une part plus faible du revenu d'activité
            moyen. Le COR retient aussi un âge de départ moyen de {AGE_DEP[2025].toLocaleString("fr-FR")} ans en 2025, qui
            monte à {AGE_DEP.apres2040.toLocaleString("fr-FR")} ans après 2040 : cette hausse limite la baisse, sans la supprimer.
          </p>
          <p>
            Cette trajectoire n'est pas une fatalité ni une prédiction. Elle montre ce qui se produirait en
            l'absence de nouvelle mesure, avec les hypothèses du COR. Les règles évoluent régulièrement : voir la{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">chronologie des réformes depuis 1993</a>,
            et le{" "}
            <a href="/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change">ratio cotisants/retraités</a>
            , qui joue aussi sur l'équilibre du système.
          </p>

          <h2 id="pension-reelle">Pourquoi le taux de remplacement n'est-il pas votre pension ?</h2>
          <Reponse>
            Un taux moyen n'est pas une pension individuelle. La vôtre dépend de vos salaires, de votre durée
            d'assurance, de vos régimes (base et complémentaire), de votre âge de départ et des éventuelles
            décotes ou surcotes. Deux salariés de même revenu actuel peuvent toucher des pensions
            sensiblement différentes.
          </Reponse>
          <p>Plusieurs éléments font varier le résultat individuel :</p>
          <ul>
            <li>
              <strong>Le profil de carrière.</strong> Une carrière hachée, des périodes à temps partiel ou à
              l'étranger, des années sans emploi réduisent les droits ; voir le{" "}
              <a href="/guide/verifier-releve-de-carriere-retraite">contrôle du relevé de carrière</a>.
            </li>
            <li>
              <strong>Le statut.</strong> Salarié du privé, fonctionnaire, indépendant ou profession libérale :
              les régimes et les modes de calcul diffèrent. Selon votre statut, voir l'espace{" "}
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
            Pour un ordre de grandeur personnel, la seule source fiable est votre estimation officielle sur
            info-retraite.fr, qui reprend vos droits réellement acquis. Notre guide sur{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension</a>{" "}
            détaille la démarche, et la{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco</a>{" "}
            explique la part en points.
          </p>

          <h2 id="ecart">Comment chiffrer l'écart à combler ?</h2>
          <Reponse>
            On fixe d'abord le revenu à maintenir, puis on retranche la pension estimée : la différence est
            l'écart mensuel. Dans notre exemple, viser {pct(CIBLE)} du revenu avec une pension à {pct(T70)}{" "}
            laisse {euros(CAS_REF.c70.ecart)} par mois sur {euros(CAS_REF.rev)}. Cette cible est un choix
            d'illustration, pas une recommandation.
          </Reponse>
          <p>
            Les cas ci-dessous sont composites et n'ont aucun lien avec une situation réelle. Hypothèses :
            la pension est le revenu multiplié par le ratio moyen du COR, ce qui est une simplification
            (voir plus haut) ; la cible est {pct(CIBLE)} du revenu, valeur reprise du taux net OCDE de la
            France ; on ne tient compte ni de la fiscalité ni de l'inflation, les montants sont en euros
            constants.
          </p>
          <Tableau
            legende={`Exemples illustratifs : pension et écart mensuels selon le ratio du COR. Cible : ${pct(CIBLE)} du revenu d'activité.`}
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
            de {pct(T70)}, avec les trois scénarios réels de nos autres pages. Ce ne sont pas des prévisions.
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
            Lecture : pour {euros(CAS_REF.rev)} de revenu, {euros(CAS_REF.c70.ecart)} par mois pendant{" "}
            {DUREE} ans demandent {euros(CAS_REF.c70.capitaux[1])} avec un rendement réel de {pct(R1)}, et{" "}
            {euros(CAS_REF.c70.capitaux[0])} avec un rendement nul. Le capital constitué est consommé
            progressivement, jusqu'à la dernière échéance. Une durée de retraite plus longue demanderait
            davantage : voir{" "}
            <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">l'espérance de vie et le financement d'une retraite longue</a>.
          </p>

          <h2 id="effort">Quel effort d'épargne cet écart représente-t-il ?</h2>
          <Reponse>
            Cela dépend du temps dont on dispose et du rendement réel. Pour constituer{" "}
            {euros(CAS_REF.c70.capitaux[1])} avec un rendement réel de {pct(R1)} sur {H_REF} ans, l'exemple
            suppose environ {euros(VERS_REF)} par mois. Plus on commence tôt, plus l'effort mensuel diminue,
            mais aucun résultat n'est garanti.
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
            Chaque colonne utilise son propre capital cible : le capital nécessaire est plus faible quand le
            rendement est plus élevé. Les effets des frais, de la fiscalité et d'éventuels arrêts de versements
            ne sont pas inclus, et ils réduiraient le résultat. Pour tester vos propres hypothèses, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> ; pour un cadrage par âge, voir{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a>{" "}
            et <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>.
          </p>
          <ol>
            <li>Estimer sa pension sur info-retraite.fr et relever le revenu que l'on souhaite maintenir.</li>
            <li>Calculer l'écart mensuel entre ce revenu et la pension estimée.</li>
            <li>Choisir une durée de retraite prudente et un rendement réel d'hypothèse, en testant plusieurs cas.</li>
            <li>En déduire un capital cible, puis l'effort mensuel selon le temps disponible.</li>
            <li>Choisir ensuite l'enveloppe adaptée, avec ses frais et sa fiscalité (<a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">quelles enveloppes en France</a>).</li>
          </ol>
          <ARetenir
            points={[
              `Le ratio du COR (${pct(T25)} en 2025, ${pct(T70)} en 2070) est une moyenne : il ne prédit pas votre pension.`,
              `Le taux OCDE de ${pct(OCDE_FR)} décrit une carrière complète au salaire moyen, pas la moyenne des retraités.`,
              "L'écart à combler se calcule à partir de votre estimation officielle, pas d'un taux moyen.",
              "Le capital nécessaire varie fortement avec le rendement réel : testez plusieurs hypothèses.",
              "Aucun rendement n'est garanti, et le capital peut baisser comme monter.",
            ]}
          />

          <h2 id="international">Que montre la comparaison internationale des taux de remplacement ?</h2>
          <Reponse>
            Selon l'OCDE (Pensions at a Glance 2025), le taux net pour une carrière complète au salaire moyen
            va de {pct(Math.min(...V5_PAYS.lignes.map((l) => l.remplacementNetPct)))} à{" "}
            {pct(Math.max(...V5_PAYS.lignes.map((l) => l.remplacementNetPct)))} parmi les pays retenus, la
            France se situant à {pct(OCDE_FR)}. Les systèmes diffèrent trop pour tirer une conclusion simple :
            un taux élevé peut reposer sur de la capitalisation collective obligatoire.
          </Reponse>
          <Tableau
            legende="Taux de remplacement net (carrière complète, salaire moyen), âge de pension et actifs de retraite en % du PIB. Source : OCDE, Pensions at a Glance 2025."
            colonnes={["Pays", "Taux de remplacement net", "Âge de pension", "Actifs de retraite / PIB"]}
            lignes={lignesPays}
          />
          <p>
            La moyenne OCDE de ce taux est de {pct(OCDE_MOY)}. Ces taux ne sont pas strictement comparables :
            périmètre des régimes, âge de pension et carrière type diffèrent. Certains pays à fort taux
            associent un régime public et des fonds professionnels obligatoires ou quasi obligatoires. Pour
            aller plus loin, voir{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">les enseignements des pays étrangers</a>{" "}
            et l'article sur{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">la complémentarité entre répartition et capitalisation</a>.
          </p>

          <h2 id="demarche">Que vérifier, dans quel ordre ?</h2>
          <Reponse>
            Commencez par votre relevé de carrière et votre estimation sur info-retraite.fr, puis comparez
            cette pension au revenu que vous voulez maintenir. Ensuite seulement, chiffrez l'écart et
            l'effort d'épargne. Cet ordre évite de bâtir un plan sur un taux moyen qui ne vous concerne pas.
          </Reponse>
          <ul>
            <li>Relevé de carrière : trimestres, salaires portés au compte, éventuelles périodes manquantes ; voir <a href="/guide/reconstitution-de-carriere-demande-justificatifs">la reconstitution de carrière</a>.</li>
            <li>Estimation de la pension à plusieurs âges de départ, avec l'outil officiel.</li>
            <li>Revenu à maintenir, après impôts et charges de la retraite (logement, santé).</li>
            <li>Écart mensuel, puis capital et effort selon plusieurs hypothèses de rendement.</li>
            <li>Bilan de situation : <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>, si vous souhaitez un regard extérieur.</li>
          </ul>

          <h2 id="erreurs">Quelles sont les erreurs fréquentes sur le taux de remplacement ?</h2>
          <Reponse>
            Les erreurs les plus courantes : appliquer un taux moyen à sa situation, confondre taux brut et
            net, ignorer l'inflation sur vingt-cinq ans de retraite, et choisir la cible de revenu sans tenir
            compte des charges réelles. Aucune n'est irréversible, à condition de les repérer tôt.
          </Reponse>
          <ul>
            <li><strong>Appliquer {pct(T25)} à son propre salaire</strong> comme si c'était un taux garanti.</li>
            <li><strong>Mélanger les mesures</strong> : comparer un ratio de moyennes à un taux de carrière type.</li>
            <li><strong>Raisonner en brut</strong> alors que ce qui compte est le revenu disponible après impôts et prélèvements.</li>
            <li><strong>Oublier l'inflation</strong> : sur {DUREE} ans, un montant fixe perd du pouvoir d'achat ; voir <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation, pension et capital</a>.</li>
            <li><strong>Viser une cible arbitraire</strong> : la bonne cible dépend des dépenses réelles et de ce qui disparaît à la retraite (transport, crédit immobilier, cotisations).</li>
            <li><strong>Attendre</strong> : l'effort mensuel augmente quand le temps disponible diminue, comme le montre le tableau ci-dessus.</li>
          </ul>

          <h2 id="pour-qui">Pour qui cette réflexion est-elle utile ?</h2>
          <Reponse>
            Elle est utile à toute personne encore en activité qui souhaite connaître son niveau de vie
            probable à la retraite, surtout si ses revenus dépassent la moyenne ou si sa carrière est
            atypique. Elle est moins pertinente pour qui est déjà retraité, dont la pension est liquidée.
          </Reponse>
          <PourQui
            pour={[
              "Salariés, fonctionnaires, indépendants et professions libérales encore à plusieurs années de la retraite",
              "Personnes aux revenus supérieurs à la moyenne, où le taux de remplacement tend à baisser",
              "Carrières avec interruptions, temps partiel ou périodes à l'étranger",
            ]}
            pasPour={[
              "Retraités dont la pension est déjà liquidée, pour qui l'enjeu est la gestion du capital",
              "Personnes sans capacité d'épargne à court terme, qui priorisent d'abord une épargne de précaution",
              "Toute personne cherchant une promesse de rendement : aucune n'est possible ici",
            ]}
          />

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Les règles d'indexation et de calcul des pensions dans trente ou quarante ans.</li>
            <li>La croissance réelle des salaires et de la productivité, qui détermine la trajectoire du ratio.</li>
            <li>Votre carrière future, votre âge de départ et votre durée de retraite.</li>
            <li>Les rendements réels futurs de l'épargne, la fiscalité et les frais applicables.</li>
            <li>La représentativité d'un ratio moyen pour votre cas, que seule l'estimation officielle approche.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le taux de remplacement est un indicateur utile pour comprendre la tendance du système, pas pour
            connaître sa propre pension. Le COR projette une baisse du ratio entre la pension moyenne et le
            revenu d'activité, sous des hypothèses explicites ; l'OCDE décrit un cas type de carrière complète.
            Pour un particulier, la démarche la plus solide consiste à partir de son estimation officielle, à
            chiffrer l'écart avec le revenu visé, puis à mesurer l'effort d'épargne selon plusieurs rendements.
            La capitalisation est l'un des moyens de combler un écart, avec ses risques et ses frais, aux côtés
            d'autres leviers comme l'âge de départ.
          </p>
          <p>
            Pour situer votre cas, vous pouvez utiliser le <a href="/simulateur-retraite">simulateur de retraite</a>,
            consulter le <a href="/retraite-par-capitalisation">hub retraite par capitalisation</a> et le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>,
            puis, si vous le souhaitez, demander un <a href="/bilan-retraite">bilan retraite</a>.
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
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs.
              Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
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
