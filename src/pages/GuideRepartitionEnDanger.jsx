import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  EnBref,
  Sommaire,
  Reponse,
  Definition,
  ARetenir,
  PourQui,
  Tableau,
  FaqSection,
  Sources,
  LiensConnexes,
} from "../components/Contenu.jsx";
import {
  V5_MAJ,
  V5_COR,
  V5_COR_RATIO_COTISANTS,
  V5_LOI,
  V5_SCENARIOS,
  V5_DANGER_COR_VARIANTES,
  euros,
} from "../components/hypotheses.js";
import {
  capitalPourRente,
  versementPourCapital,
} from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/danger.js";

const n1 = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
const n2 = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
const pts = (n) => `${n1(n)} pt de PIB`;

const COR = V5_COR;
const VAR = V5_DANGER_COR_VARIANTES.depenses2070PibPct;
const RATIO = V5_COR_RATIO_COTISANTS;

// ---- Exemple chiffré : compléter modestement une pension, depuis 40 ans ----
const COMPLEMENT = 200; // € par mois, euros constants (illustration)
const AGE_DEPART = V5_SCENARIOS.ageDepart;
const AGE_DEBUT = 40;
const ANNEES_EPARGNE = AGE_DEPART - AGE_DEBUT;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const lignesExemple = ["defavorable", "median", "favorable"].map((k) => {
  const s = V5_SCENARIOS[k];
  const capital = capitalPourRente(COMPLEMENT, s.rendementReelPct, DUREE);
  const versement = versementPourCapital(capital, s.rendementReelPct, ANNEES_EPARGNE);
  return [
    s.libelle.charAt(0).toUpperCase() + s.libelle.slice(1),
    `${n1(s.rendementReelPct)} % par an`,
    euros(capital),
    euros(versement),
  ];
});

// Bornes de l'effort mensuel entre scénarios (valeurs issues du calcul ci-dessus)
const versementsBruts = ["defavorable", "median", "favorable"].map((k) => {
  const s = V5_SCENARIOS[k];
  return versementPourCapital(
    capitalPourRente(COMPLEMENT, s.rendementReelPct, DUREE),
    s.rendementReelPct,
    ANNEES_EPARGNE,
  );
});
const versementMin = Math.min(...versementsBruts);
const versementMax = Math.max(...versementsBruts);
const rapportEffort = versementMax / versementMin;
const ecartNiveauVie =
  COR.niveauDeVieRelatifRetraitesPct[2023] - COR.niveauDeVieRelatifRetraitesPct[2070];
const ecartProductivite =
  COR.soldeProjete2070Variantes.productivite07 - COR.soldeProjete2070Variantes.productivite04;
const ecartProductivitePoints =
  COR.scenariosProductivite[1] - COR.scenariosProductivite[0];

const SOMMAIRE = [
  ["reponse", "La répartition est-elle en danger ?"],
  ["cor", "Que dit le COR dans son rapport de juin 2026 ?"],
  ["scenarios", "Quels sont les trois scénarios du COR ?"],
  ["ratio", "Quel est le ratio cotisants/retraités ?"],
  ["loi", "Que dit la loi aujourd'hui sur l'âge de départ ?"],
  ["certain", "Ce qui est certain, probable, incertain"],
  ["leviers", "Quels leviers existent pour équilibrer le système ?"],
  ["2050", "Peut-on compter sur sa retraite en 2040 ou en 2050 ?"],
  ["agir", "Que faire concrètement, sans dramatiser ?"],
  ["exemple", "Exemple illustratif chiffré"],
  ["erreurs", "Erreurs fréquentes"],
  ["faq", "Questions fréquentes"],
];

export default function GuideRepartitionEnDanger() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Retraite par répartition · ce que disent les chiffres</span>
          <h1>La retraite par répartition est-elle en danger ? Ce que dit le COR</h1>
          <p className="sub">
            Publié le 1er décembre 2026 · mis à jour le {V5_MAJ}. Les projections officielles, leurs
            hypothèses, leurs incertitudes, et ce que chacun peut faire sans dramatiser.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            selon le Conseil d'orientation des retraites (rapport de {COR.millesime}), le système de
            retraite affiche un solde de {n1(COR.soldeSysteme2025MdEur)} Md€ en 2025 ({pts(COR.soldeSysteme2025PtPib)}),
            projeté à {n1(COR.soldeProjetePtPib[2045])} point de PIB en 2045 et {n1(COR.soldeProjetePtPib[2070])} points
            en 2070 dans le scénario de référence. Le COR projette donc un besoin de financement
            croissant, pas l'arrêt du système : les pensions sont financées aujourd'hui, et les
            règles (cotisations, âge de départ, indexation, ressources) peuvent évoluer.
          </EnBref>

          <p>
            « Aurai-je une retraite ? » est une question légitime, souvent posée avec inquiétude, et
            les réponses entendues vont de « tout va bien » à « tout va s'écrouler ». Cette page
            s'en tient à une source : le COR, organisme public chargé de suivre et de projeter les
            retraites, complété par la DREES et la loi en vigueur. Elle distingue ce qui est
            constaté, ce qui est projeté, et ce qui dépend de décisions futures.
          </p>

          <Sommaire items={SOMMAIRE} />

          <h2 id="reponse">La retraite par répartition est-elle en danger ?</h2>
          <Reponse>
            Aujourd'hui, les pensions sont versées et le déficit est limité. Le COR projette un
            besoin de financement qui se creuse à long terme, dans tous ses scénarios. Il ne projette
            pas de disparition : les paramètres du système peuvent être ajustés par la loi. La
            réponse est donc nuancée, et dépend des choix collectifs.
          </Reponse>
          <Definition terme="Retraite par répartition">
            système dans lequel les cotisations des actifs financent les pensions des retraités de
            la même période. Son équilibre dépend du nombre de cotisants, de leurs revenus, du
            nombre de retraités et du niveau des pensions.
          </Definition>
          <Definition terme="COR (Conseil d'orientation des retraites)">
            instance publique qui publie chaque année, en juin, un rapport sur la situation et les
            perspectives du système de retraite français. Ses chiffres sont des{" "}
            <em>projections</em> fondées sur des hypothèses, pas des prévisions.
          </Definition>
          <p>
            Pour comparer ce mécanisme à la capitalisation, voir{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">
              capitalisation ou répartition : différences et risques
            </a>
            .
          </p>

          <h2 id="cor">Que dit le COR dans son rapport de juin 2026 ?</h2>
          <Reponse>
            Selon le COR, le solde du système (hors charges et produits financiers) est de{" "}
            {n1(COR.soldeSysteme2025MdEur)} Md€ en 2025, soit {pts(COR.soldeSysteme2025PtPib)}. Dans
            le scénario de référence, il est projeté à {n1(COR.soldeProjetePtPib[2030])} point de PIB
            en 2030, {n1(COR.soldeProjetePtPib[2045])} en 2045 et {n1(COR.soldeProjetePtPib[2070])} en 2070.
          </Reponse>
          <p>
            Le rapport est publié le 11 juin 2026. Il intègre la loi du 14 avril 2023 et la
            suspension décidée par la loi de financement de la sécurité sociale (LFSS) pour 2026.
            Ses hypothèses de référence : fécondité de 1,45 enfant par femme dès 2028, solde
            migratoire de +150 000 par an, chômage de 7,0 % et productivité horaire du travail de{" "}
            {n1(COR.scenariosProductivite[1])} % par an à long terme.
          </p>
          <Tableau
            legende={`Indicateurs du COR, rapport de ${COR.millesime}, scénario de référence`}
            colonnes={["Indicateur", "Situation actuelle", "Projection à long terme"]}
            lignes={[
              ["Solde du système (points de PIB)", `${n1(COR.soldeSysteme2025PtPib)} en 2025`, `${n1(COR.soldeProjetePtPib[2045])} en 2045 ; ${n1(COR.soldeProjetePtPib[2070])} en 2070`],
              ["Dépenses de retraite (% du PIB)", `${n1(COR.depensesPibPct[2025])} % en 2025 (environ ${COR.depenses2025MdEur} Md€)`, `${n1(COR.depensesPibPct[2045])} % en 2045 ; ${n1(COR.depensesPibPct[2070])} % en 2070`],
              ["Ressources du système (% du PIB)", `${n1(COR.ressourcesPibPct[2025])} % en 2025`, `${n1(COR.ressourcesPibPct[2070])} % en 2070`],
              ["Âge conjoncturel moyen de départ", `${n1(COR.ageDepartMoyen[2025])} ans en 2025`, `${n1(COR.ageDepartMoyen.apres2040)} ans à partir des années 2040`],
              ["Ratio démographique 20-64 ans / 65 ans et plus", `${n1(COR.ratio20_64sur65plus[2025])} en 2025 (${n1(COR.ratio20_64sur65plus[2009])} en 2009)`, `environ ${n2(COR.ratio20_64sur65plus[2070])} en 2070`],
              ["Pension moyenne relative au revenu d'activité moyen", `${n1(COR.pensionRelativeRevenuActivitePct[2025])} % en 2025`, `${n1(COR.pensionRelativeRevenuActivitePct[2070])} % en 2070`],
              ["Niveau de vie relatif des retraités", `${n1(COR.niveauDeVieRelatifRetraitesPct[2023])} % en 2023`, `${n1(COR.niveauDeVieRelatifRetraitesPct[2070])} % en 2070`],
            ]}
          />
          <p>
            Le « niveau de vie relatif » compare le niveau de vie des retraités à celui de
            l'ensemble de la population. Les écarts à long terme viennent notamment du fait que, dans
            ces projections, les pensions progressent moins vite que les revenus d'activité : la
            pension moyenne augmente d'environ 0,2 % par an en euros constants, contre 0,7 % pour le
            revenu d'activité moyen, selon le COR.
          </p>
          <p>
            Une comparaison utile : dans son rapport de juin 2025, le COR projetait un solde de{" "}
            {n1(COR.coR2025Solde2070PtPib)} points de PIB en 2070 ; celui de 2026 projette{" "}
            {n1(COR.soldeProjetePtPib[2070])}. Cet écart tient surtout, selon le COR, à la révision de la
            fécondité (1,45 enfant par femme au lieu de 1,8) et à de nouvelles hypothèses de
            revalorisation du point Agirc-Arrco à partir de 2038 ; le rapport de 2026 intègre aussi
            la suspension décidée par la LFSS 2026. Cela montre combien ces projections dépendent de leurs hypothèses.
          </p>

          <h2 id="scenarios">Quels sont les trois scénarios du COR ?</h2>
          <Reponse>
            Le COR fait varier la productivité horaire du travail : {n1(COR.scenariosProductivite[0])} %,{" "}
            {n1(COR.scenariosProductivite[1])} % (référence) ou {n1(COR.scenariosProductivite[2])} % par an. Plus la
            productivité est élevée, moins le besoin de financement est important en 2070. Mais le
            système reste en besoin de financement dans les trois cas.
          </Reponse>
          <Tableau
            legende={`Sensibilité à la productivité horaire, projection pour 2070 (COR, ${COR.millesime})`}
            colonnes={["Productivité horaire (par an)", "Dépenses de retraite en 2070", "Solde en 2070"]}
            lignes={[
              [`${n1(COR.scenariosProductivite[0])} % (faible productivité)`, `${n1(VAR.productivite04)} % du PIB`, pts(COR.soldeProjete2070Variantes.productivite04)],
              [`${n1(COR.scenariosProductivite[1])} % (référence)`, `${n1(VAR.productivite07)} % du PIB`, pts(COR.soldeProjete2070Variantes.productivite07)],
              [`${n1(COR.scenariosProductivite[2])} % (productivité élevée)`, `${n1(VAR.productivite10)} % du PIB`, pts(COR.soldeProjete2070Variantes.productivite10)],
            ]}
          />
          <p>
            Ces scénarios encadrent l'incertitude sur un seul paramètre. D'autres incertitudes
            existent : la fécondité, les migrations, le chômage, l'espérance de vie. Une période de
            croissance plus forte ou plus faible que prévu peut déplacer ces résultats.
          </p>

          <h2 id="ratio">Quel est le ratio cotisants/retraités ?</h2>
          <Reponse>
            Il n'y a pas un seul ratio, mais deux définitions. Le ratio démographique du COR compare
            les 20-64 ans aux 65 ans et plus. Le rapport entre cotisants et retraités effectifs
            compare des personnes réellement en emploi et réellement retraitées. Le second est plus
            bas que le premier.
          </Reponse>
          <Tableau
            legende="Deux façons de lire le « ratio »"
            colonnes={["Définition", "Ce qu'elle compte", "Valeurs"]}
            lignes={[
              [
                "Ratio démographique (COR)",
                "Personnes de 20 à 64 ans rapportées aux personnes de 65 ans et plus",
                `${n1(COR.ratio20_64sur65plus[2009])} en 2009, ${n1(COR.ratio20_64sur65plus[2025])} en 2025, environ ${n2(COR.ratio20_64sur65plus[2070])} en 2070`,
              ],
              [
                "Cotisants / retraités de droit direct",
                "Personnes qui cotisent rapportées aux retraités percevant une pension à titre propre",
                `${n1(RATIO[2025])} en 2025 (${n1(RATIO[2002])} en 2002) et ${n1(RATIO[2070])} en 2070 dans le scénario de référence, selon le COR (rapport annuel 2026, partie 2, fig. 2.3)`,
              ],
            ]}
          />
          <p>
            Retenez surtout la tendance : sous les deux définitions, le nombre d'actifs rapporté au
            nombre de retraités diminue. D'où les débats sur l'âge, les cotisations ou le niveau des
            pensions. Cette baisse ne dit pas, à elle seule, quel sera le niveau des retraites :
            celui-ci dépend aussi de la productivité, des salaires et des règles de calcul. Quand un
            article cite « un ratio », vérifiez la définition utilisée avant de comparer.
          </p>

          <h2 id="loi">Que dit la loi aujourd'hui sur l'âge de départ ?</h2>
          <Reponse>
            La loi du 14 avril 2023 prévoit un relèvement progressif de l'âge légal à 64 ans. La
            LFSS 2026 (article {V5_LOI.lfss2026Article}) a suspendu temporairement cette montée en
            charge : l'âge légal reste gelé à 62 ans et 9 mois du 1er septembre 2026 au 1er janvier 2028
            pour les assurés qui atteignent l'âge d'ouverture des droits dans cette période.
          </Reponse>
          <p>
            Selon la DREES (édition 2026), l'âge conjoncturel de départ effectif s'établissait à{" "}
            {V5_LOI.ageEffectifFin2024} fin 2024 : l'âge légal n'est pas l'âge moyen de départ,
            qui dépend aussi de la durée d'assurance, des carrières longues et des situations
            individuelles. Pour le détail pas à pas, voir{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">
              âge de départ, trimestres et durée d'assurance
            </a>
            . La loi peut évoluer : les paramètres cités sont ceux connus au {V5_MAJ}.
          </p>

          <h2 id="certain">Ce qui est certain, probable, incertain</h2>
          <Reponse>
            Est établi ce qui a déjà eu lieu (solde 2025, âge de départ constaté). Est probable la
            tendance démographique de long terme. Est incertain tout ce qui dépend de la
            croissance, des salaires et surtout des décisions futures sur les règles de retraite.
          </Reponse>
          <Tableau
            colonnes={["Niveau de certitude", "Éléments", "Pourquoi"]}
            lignes={[
              [
                "Constaté ou estimé à titre provisoire",
                `Solde 2025 (${n1(COR.soldeSysteme2025MdEur)} Md€) ; dépenses (${COR.depenses2025MdEur} Md€) ; âge de départ effectif`,
                "Données observées, publiées par le COR et la DREES",
              ],
              [
                "Probable",
                "Baisse du nombre d'actifs par retraité ; allongement de l'espérance de vie",
                "Tendance démographique lourde, mais dont l'ampleur dépend de la fécondité, des migrations, de la mortalité",
              ],
              [
                "Incertain",
                "Niveau du solde en 2045 ou 2070 ; niveau des pensions en 2050",
                "Dépend de la productivité, du chômage, des salaires et des choix de politique publique",
              ],
              [
                "Non prévisible",
                "Réformes futures, conjoncture économique, chocs",
                "Les projections du COR supposent la législation actuelle",
              ],
            ]}
          />
          <p>
            Le COR le précise dans ses rapports : ses chiffres sont des projections conditionnelles
            à des hypothèses, non des prévisions. Un écart de {n1(ecartProductivitePoints)} point de productivité annuelle déplace le
            solde 2070 d'environ {n1(Math.abs(ecartProductivite))} point de PIB (de {n1(COR.soldeProjetePtPib[2070])} à{" "}
            {n1(COR.soldeProjete2070Variantes.productivite04)} ou {n1(COR.soldeProjete2070Variantes.productivite10)}), selon le COR.
          </p>

          <h2 id="leviers">Quels leviers existent pour équilibrer le système ?</h2>
          <Reponse>
            Un système par répartition peut être rééquilibré en agissant sur quatre grandes
            familles de leviers : les cotisations, l'âge ou la durée, l'indexation ou le niveau des
            pensions, et les ressources complémentaires. Chacun a des effets et des contreparties
            différents, et le choix relève des décisions collectives.
          </Reponse>
          <Tableau
            legende="Les leviers, présentés sans en recommander aucun"
            colonnes={["Levier", "Effet attendu", "Contrepartie"]}
            lignes={[
              ["Cotisations", "Augmente les ressources du système", "Réduit les revenus nets d'activité ou pèse sur le coût du travail"],
              ["Âge d'ouverture des droits ou durée d'assurance", "Augmente le nombre de cotisants et réduit la durée des pensions", "Effort inégal selon les métiers, la santé et l'emploi des seniors"],
              ["Indexation ou niveau des pensions", "Réduit les dépenses", "Réduit le pouvoir d'achat des retraités"],
              ["Ressources complémentaires (impôts, taxes, transferts)", "Augmente les ressources", "Hausse d'autres prélèvements, réduction d'autres dépenses publiques ou recours à l'endettement"],
            ]}
          />
          <p>
            Ces leviers sont connus et déjà utilisés dans l'histoire des réformes françaises. Ce
            guide ne prend pas position sur leur choix : il rappelle que les paramètres du système ne
            sont pas figés, et que les projections actuelles ne préjugent pas des règles de demain.
          </p>

          <h2 id="2050">Peut-on compter sur sa retraite en 2040 ou en 2050 ?</h2>
          <Reponse>
            Aucun scénario du COR ne prévoit l'arrêt du versement des pensions ; leur niveau exact en
            2040 ou 2050 n'est pas connu. Le COR projette une pension moyenne en baisse relative par rapport aux
            revenus d'activité, de {n1(COR.pensionRelativeRevenuActivitePct[2025])} % en 2025 à{" "}
            {n1(COR.pensionRelativeRevenuActivitePct[2070])} % en 2070. Votre situation personnelle
            reste déterminante.
          </Reponse>
          <p>
            Les questions sur la retraite en 2040 ou en 2050 appellent la même précision :
            les horizons du COR vont jusqu'en 2070 et reposent sur la loi actuelle. Pour 2040, le
            COR projette un âge conjoncturel moyen de départ de {n1(COR.ageDepartMoyen.apres2040)} ans,
            atteint à partir des années 2040. Pour 2050, on ne peut qu'indiquer la tendance : les
            pensions progresseraient moins vite que les salaires, et le niveau de vie relatif des
            retraités baisserait, de {n1(COR.niveauDeVieRelatifRetraitesPct[2023])} % en 2023 à{" "}
            {n1(COR.niveauDeVieRelatifRetraitesPct[2070])} % en 2070 dans le scénario de référence
            (environ {Math.round(ecartNiveauVie)} points). Cela ne signifie pas une baisse du montant nominal
            des pensions, mais une évolution du niveau relatif.
          </p>
          <p>
            Votre propre trajectoire dépend de facteurs que le COR ne peut pas connaître : durée de
            carrière, salaires, périodes d'interruption, statut. C'est pourquoi la meilleure
            information est individuelle : le relevé de carrière et l'estimation de pension sur
            info-retraite.fr.
          </p>

          <h2 id="agir">Que faire concrètement, sans dramatiser ?</h2>
          <Reponse>
            Quatre gestes simples : vérifier son relevé de carrière, obtenir une estimation de sa
            pension, chiffrer l'écart avec son revenu actuel, puis, si besoin, envisager une épargne
            complémentaire proportionnée. Aucun n'est obligatoire, tous réduisent l'incertitude.
          </Reponse>
          <ol>
            <li>
              Consulter son relevé de carrière et corriger les oublis (voir{" "}
              <a href="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</a>).
            </li>
            <li>
              Demander une estimation sur info-retraite.fr et lire son taux de remplacement (voir{" "}
              <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension</a>).
            </li>
            <li>
              Chiffrer l'écart entre revenu actuel et pension estimée, puis le capital qu'il
              faudrait pour le compenser (voir{" "}
              <a href="/guide/capital-retraite-objectif-et-construction">construire un capital retraite</a>).
            </li>
            <li>
              Si une épargne est envisagée, comparer les enveloppes, leurs frais et leur fiscalité
              (voir <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>), puis
              tester des montants dans le <a href="/simulateur-retraite">simulateur de retraite</a>.
            </li>
          </ol>
          <ARetenir
            points={[
              `Selon le COR (${COR.millesime}), le solde est de ${n1(COR.soldeSysteme2025MdEur)} Md€ en 2025 et le besoin de financement se creuse à long terme dans tous les scénarios.`,
              "Le COR ne projette pas l'arrêt du système : il projette un besoin de financement, que les règles peuvent corriger.",
              "Le « ratio cotisants/retraités » a deux définitions : vérifiez laquelle est utilisée.",
              "La suspension de la réforme de 2023 par la LFSS 2026 montre que les paramètres évoluent.",
              "La meilleure information est individuelle : relevé de carrière et estimation de pension.",
            ]}
          />

          <h2 id="exemple">Exemple illustratif chiffré : compléter modestement sa pension</h2>
          <Reponse>
            À titre d'illustration, pour obtenir {euros(COMPLEMENT)} par mois pendant {DUREE} ans à
            partir de {AGE_DEPART} ans, il faut un capital qui varie fortement selon le rendement réel.
            Commencer à {AGE_DEBUT} ans laisse {ANNEES_EPARGNE} ans pour l'épargner par versements
            réguliers.
          </Reponse>
          <div className="note">
            <p>
              Exemple illustratif, sans lien avec un cas réel. Hypothèses : complément visé de{" "}
              {euros(COMPLEMENT)} par mois en euros constants (pouvoir d'achat d'aujourd'hui) ;
              versé de {AGE_DEPART} ans pendant {DUREE} ans ; épargne débutée à {AGE_DEBUT} ans, versements
              mensuels constants pendant {ANNEES_EPARGNE} ans ; rendement réel net de frais et
              d'inflation constant, de {n1(V5_SCENARIOS.defavorable.rendementReelPct)} %,{" "}
              {n1(V5_SCENARIOS.median.rendementReelPct)} % ou {n1(V5_SCENARIOS.favorable.rendementReelPct)} %
              selon le scénario ; avant fiscalité. Ces scénarios
              ne sont ni des prévisions ni des promesses.
            </p>
          </div>
          <Tableau
            legende="Capital nécessaire et versement mensuel illustratifs (euros constants, avant impôt)"
            colonnes={["Scénario", "Rendement réel", "Capital nécessaire à 65 ans", "Versement mensuel pendant 25 ans"]}
            lignes={lignesExemple}
          />
          <p>
            L'écart entre scénarios est le risque propre à la capitalisation : l'effort à fournir
            varie de {euros(versementMin)} à {euros(versementMax)} par mois, soit environ{" "}
            {n1(rapportEffort)} fois plus. Il illustre pourquoi il
            peut être utile de tester l'effort dans plusieurs scénarios, y compris défavorable, et de
            le réviser régulièrement. Pour d'autres
            âges et revenus, voir{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">
              combien capitaliser selon l'âge et le revenu
            </a>
            .
          </p>

          <h2 id="pour-qui">Pour qui cette page est-elle utile ?</h2>
          <PourQui
            pour={[
              "Vous voulez des chiffres sourcés plutôt que des slogans sur l'avenir des retraites.",
              "Vous vous interrogez sur votre retraite en 2040 ou 2050 et cherchez des repères.",
              "Vous hésitez à épargner en complément et voulez comprendre le contexte.",
            ]}
            pasPour={[
              "Vous cherchez une prédiction chiffrée du montant de votre pension : seule une estimation individuelle s'en approche.",
              "Vous attendez un avis sur des choix politiques : cette page n'en formule pas.",
              "Vous voulez un conseil d'investissement personnalisé : il suppose d'étudier votre situation.",
            ]}
          />

          <h2 id="erreurs">Erreurs fréquentes</h2>
          <ul>
            <li>
              <strong>Prendre une projection pour une prévision</strong> : le COR décrit des
              trajectoires conditionnelles à des hypothèses et à la loi actuelle.
            </li>
            <li>
              <strong>Citer un ratio sans sa définition</strong> : le ratio démographique et le
              rapport cotisants/retraités ne donnent pas les mêmes valeurs.
            </li>
            <li>
              <strong>Confondre baisse relative et baisse nominale</strong> : la pension moyenne
              peut augmenter en euros tout en baissant par rapport aux revenus d'activité.
            </li>
            <li>
              <strong>Confondre âge légal et âge de départ effectif</strong> : le second dépend de la
              durée d'assurance et de la situation de chacun.
            </li>
            <li>
              <strong>Surréagir en épargnant massivement</strong> sans connaître ses droits : une
              épargne complémentaire se dimensionne après estimation de la pension.
            </li>
          </ul>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <p>
            Nous ne savons pas quelles réformes seront décidées, ni quelle sera la croissance des
            trente prochaines années. Le COR actualise ses projections chaque année, en juin, et les
            chiffres peuvent changer : le déficit projeté pour 2070 est passé de{" "}
            {n1(COR.coR2025Solde2070PtPib)} à {n1(COR.soldeProjetePtPib[2070])} points de PIB entre les
            rapports de 2025 et de 2026. Les chiffres de cette page sont datés ({V5_MAJ}).
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La réponse honnête à la question-titre est nuancée. Le système est financé aujourd'hui,
            avec un déficit limité ; le COR projette un besoin de financement qui augmente avec le
            temps, quel que soit le scénario de productivité ; et rien dans ces projections n'est
            écrit à l'avance, puisque les règles peuvent changer par plusieurs leviers. Pour un
            futur retraité, la posture utile n'est ni l'alarme ni l'indifférence : connaître ses
            droits, estimer l'écart avec son revenu actuel, puis décider, selon sa situation, d'une
            épargne complémentaire proportionnée et diversifiée. Cette épargne, investie, comporte un risque de perte
            en capital et aucun rendement n'est garanti. Un échange avec un conseiller peut aider à
            structurer cette démarche.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/capitalisation-ou-repartition-differences-risques", "Capitalisation ou répartition : différences et risques"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Les risques de la retraite par capitalisation"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension et son taux de remplacement"],
              ["/guide/age-de-depart-retraite-trimestres-duree-assurance", "Âge de départ, trimestres, durée d'assurance"],
              ["/simulateur-retraite", "Simulateur de retraite"],
              ["/retraite-par-capitalisation", "Retraite par capitalisation"],
              ["/salaries", "Espace salariés"],
              ["/independants", "Espace indépendants"],
              ["/professions-liberales", "Espace professions libérales"],
            ]}
          />

          <Sources
            sources={pickSources("cor2026", "cor2026Synthese", "cor2026Complet", "cor2025Synthese", "drees2026", "lfss2026", "carriereLongue2026", "infoRetraite")}
          />

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Faire le point sur votre retraite, sans engagement"
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
