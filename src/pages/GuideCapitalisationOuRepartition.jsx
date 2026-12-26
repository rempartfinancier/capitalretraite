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
import { V5_MAJ, V5_FRANCE, V5_PAYS, V5_SCENARIOS, V5_RAFP, euros } from "../components/hypotheses.js";
import { capitalConstitue, renteDepuisCapital } from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/repartition-vs.js";

const n1 = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 });
const nb0 = (n) => n.toLocaleString("fr-FR");
const FR = V5_PAYS.lignes.find((l) => l.pays === "France");
const DK = V5_PAYS.lignes.find((l) => l.pays === "Danemark");
const NL = V5_PAYS.lignes.find((l) => l.pays === "Pays-Bas");

// ---- Exemple chiffré : 300 € par mois pendant 30 ans, trois hypothèses de rendement réel ----
const VERSEMENT = V5_SCENARIOS.versementMensuelRef;
const DUREE_EPARGNE = 30;
const DUREE_RETRAIT = V5_SCENARIOS.dureeRetraiteAnnees;
const lignesExemple = ["defavorable", "median", "favorable"].map((k) => {
  const s = V5_SCENARIOS[k];
  const capital = capitalConstitue(VERSEMENT, s.rendementReelPct, DUREE_EPARGNE);
  const rente = renteDepuisCapital(capital, s.rendementReelPct, DUREE_RETRAIT);
  return [
    s.libelle.charAt(0).toUpperCase() + s.libelle.slice(1),
    `${n1(s.rendementReelPct)} % par an`,
    euros(Math.round(capital / 100) * 100),
    euros(Math.round(rente / 10) * 10),
  ];
});
const verse = VERSEMENT * 12 * DUREE_EPARGNE;

const SOMMAIRE = [
  ["difference", "Quelle différence entre répartition et capitalisation ?"],
  ["risques", "Qui porte quels risques ?"],
  ["tableau", "Le tableau comparatif"],
  ["rentable", "Quel système est le plus rentable ?"],
  ["pour-contre", "Pourquoi certains sont pour, d'autres contre ?"],
  ["transition", "Transition et « double paiement » : de quoi parle-t-on ?"],
  ["agirc-arrco", "Agirc-Arrco : répartition ou capitalisation ?"],
  ["mixtes", "Régimes mixtes : le RAFP et la capitalisation collective"],
  ["epargnant", "Que change ce débat pour un épargnant ?"],
  ["exemple", "Exemple chiffré : ce que donne une épargne régulière"],
  ["erreurs", "Erreurs fréquentes"],
  ["faq", "Questions fréquentes"],
];

export default function GuideCapitalisationOuRepartition() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparaison</span>
          <h1>Capitalisation ou répartition : différences, rendement, risques</h1>
          <p className="sub">
            Publié le 1er décembre 2026 · mis à jour le {V5_MAJ}. Qui paie pour qui, qui prend
            quels risques, et ce que cela change pour votre épargne.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            en répartition, les cotisations des actifs d'aujourd'hui paient les pensions
            d'aujourd'hui. En capitalisation, votre propre épargne devient un capital ou une rente. Selon la DREES (édition 2026), les régimes obligatoires
            français fonctionnent par répartition, à de rares exceptions près (dont le RAFP), et la retraite
            supplémentaire par capitalisation pèse environ {V5_FRANCE.partCotisationsSupplementairesPct} %
            des cotisations retraite. Les deux systèmes comportent des risques, mais pas les mêmes : en
            combinant les deux, on évite de dépendre d'un seul.
          </EnBref>

          <p>
            « Mes cotisations financent-elles ma retraite, ou celle des retraités actuels ? » Celles
            que vous versez aux régimes obligatoires paient les pensions en cours. L'épargne que
            vous constituez vous-même finance la vôtre. Cette page compare les deux mécanismes sans
            entrer dans le débat politique : leur fonctionnement, leurs risques, les arguments de
            chaque camp et ce que vous pouvez en tirer pour préparer votre départ.
          </p>

          <Sommaire items={SOMMAIRE} />

          <h2 id="difference">Quelle différence entre répartition et capitalisation ?</h2>
          <Reponse>
            Dans la retraite par répartition, les cotisations versées par les actifs une année
            servent à payer les pensions de cette même année : aucun compte personnel ne se
            remplit à votre nom. Dans la retraite par capitalisation, chaque épargnant place ou
            investit de l'argent, qu'il récupère ensuite en capital ou en rente.
          </Reponse>
          <Definition terme="Retraite par répartition">
            système dans lequel les cotisations des actifs financent immédiatement les pensions des
            retraités. Les droits acquis (trimestres, points) sont une créance sur les cotisations
            futures : aucun capital n'est mis de côté en face.
          </Definition>
          <Definition terme="Retraite par capitalisation">
            système dans lequel les cotisations ou versements sont investis, accumulent des
            intérêts ou des plus-values, et servent ensuite à verser un capital ou une rente. Le
            montant final dépend des versements, du rendement, des frais et de la durée.
          </Definition>
          <p>
            En France, les deux coexistent. Un salarié du privé est affilié à un régime de base et à
            un régime complémentaire, tous deux par répartition, et peut y ajouter une épargne
            volontaire par capitalisation. Les produits disponibles sont présentés dans{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">
              les enveloppes de capitalisation en France
            </a>
            , et le fonctionnement d'ensemble dans le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">
              guide complet de la retraite par capitalisation
            </a>
            .
          </p>

          <h2 id="risques">Qui porte quels risques ?</h2>
          <Reponse>
            En répartition, le risque est collectif : il vient de la démographie, de l'emploi, de la
            croissance des salaires et des décisions politiques. En capitalisation, c'est
            l'épargnant qui le porte : variation des marchés, inflation, frais, durée de vie
            incertaine et changements de règles fiscales.
          </Reponse>
          <ul>
            <li>
              <strong>Risque démographique</strong> : en répartition, l'équilibre financier se
              dégrade quand il y a moins d'actifs par retraité. La capitalisation y est moins
              directement exposée, mais le vieillissement peut aussi affecter les marchés.
            </li>
            <li>
              <strong>Risque politique ou de règles</strong> : en répartition, les paramètres
              (âge, cotisations, indexation) peuvent changer. En capitalisation, la fiscalité et
              l'encadrement des produits peuvent évoluer aussi.
            </li>
            <li>
              <strong>Risque de marché</strong> : propre à la capitalisation. Un krach peu avant le
              départ peut réduire le capital disponible.
            </li>
            <li>
              <strong>Risque d'inflation</strong> : une rente fixe ou un capital placé sans
              rendement réel perd du pouvoir d'achat ; les pensions de répartition sont en général
              indexées, selon des règles qui peuvent évoluer.
            </li>
            <li>
              <strong>Risque de longévité</strong> : si vous gardez un capital, c'est à vous de le
              faire durer. Une rente viagère transfère ce risque à l'assureur, à ses conditions.
            </li>
          </ul>
          <p>
            Un guide entier est consacré aux{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">
              risques de la retraite par capitalisation
            </a>
            {" "}: krach au mauvais moment, inflation, longévité.
          </p>

          <h2 id="tableau">Le tableau comparatif</h2>
          <Reponse>
            La répartition apporte de la solidarité et des pensions en général indexées, mais laisse peu
            de choix individuel. La capitalisation offre plus de souplesse et un capital souvent
            transmissible, avec des frais et un risque de marché à votre charge. Le tableau les
            compare sur les mêmes critères.
          </Reponse>
          <Tableau
            legende="Comparaison de principe des deux mécanismes (synthèse pédagogique, hors cas particuliers)"
            colonnes={["Critère", "Répartition", "Capitalisation"]}
            lignes={[
              ["Qui paie qui ?", "Les actifs paient les pensions des retraités de la même période", "Chacun finance sa propre retraite via un capital constitué"],
              ["Ce que vous détenez", "Des droits (trimestres, points) sur les cotisations futures", "Un capital ou un contrat, souvent transmissible"],
              ["Risque principal", "Démographie, emploi, décisions politiques sur les règles", "Marchés, inflation, frais, longévité"],
              ["Rendement", "Lié à la masse salariale et aux règles de calcul", "Lié aux rendements des actifs, net de frais et d'inflation"],
              ["Solidarité entre personnes", "Forte (droits familiaux, minima, réversion)", "Faible par construction, sauf mécanismes collectifs"],
              ["Inégalités de départ", "Réduites par les règles collectives", "Dépendent de la capacité d'épargne de chacun"],
              ["Souplesse individuelle", "Faible : âge et durée fixés par la loi", "Plus forte : montants et choix de sortie, dans le cadre de chaque enveloppe"],
              ["Frais de gestion", "Pas de frais de gestion individuels visibles pour l'assuré (la gestion des caisses a un coût, supporté collectivement)", "Frais visibles et récurrents, à comparer avec soin"],
              ["Transmission", "Limitée (pension de réversion, selon conditions)", "Possible selon l'enveloppe (assurance-vie, PER)"],
            ]}
          />
          <p>
            Dans la pratique, le résultat dépend aussi du taux de cotisation, des frais du contrat et
            de{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">
              la fiscalité de la retraite par capitalisation
            </a>
            {" "}au moment de la sortie.
          </p>

          <h2 id="rentable">Quel système est le plus rentable ?</h2>
          <Reponse>
            Aucun ne l'est à toutes les époques. Le rendement implicite de la répartition est
            souvent rapproché de la croissance de la masse salariale, celui de la capitalisation du
            rendement des marchés net de frais. Ces deux grandeurs varient dans le temps, et les
            risques pris en échange ne sont pas les mêmes.
          </Reponse>
          <p>
            Pour un système par répartition, on parle de rendement « implicite » : le rapport entre
            ce qu'un assuré reçoit sur sa vie et ce qu'il a cotisé. Une approximation usuelle en
            théorie économique le relie à la croissance de la masse salariale, c'est-à-dire au
            nombre d'actifs multiplié par le salaire moyen. Quand la masse salariale croît vite, la
            répartition peut verser davantage que ce que les cotisations « rapporteraient » ; quand
            elle ralentit, l'écart se réduit. Cette relation théorique ne dit rien du niveau réel des
            pensions.
          </p>
          <p>
            Pour la capitalisation, le rendement dépend des actifs choisis : fonds en euros,
            obligations, actions, immobilier. Regardez le rendement <em>net</em>, une fois déduits
            les frais, l'impôt et l'inflation. Les rendements passés ne préjugent pas des rendements
            futurs.
          </p>
          <p>
            Un seul chiffre ne suffit pas à les départager. La répartition verse une prestation
            définie par des règles collectives ; la capitalisation donne un résultat personnel, mais
            incertain. Il reste à choisir les risques que vous acceptez, et dans quelle proportion.
          </p>

          <h2 id="pour-contre">Pourquoi certains sont pour, d'autres contre ?</h2>
          <Reponse>
            Les partisans de la capitalisation mettent en avant la diversification des risques et
            l'accumulation d'un patrimoine. Ses détracteurs invoquent le risque de marché, les frais,
            les inégalités d'épargne et le coût de la transition. Dans les deux camps, les arguments
            reposent sur des hypothèses que les économistes discutent.
          </Reponse>
          <Tableau
            legende="Arguments avancés de part et d'autre"
            colonnes={["Arguments en faveur d'une plus grande part de capitalisation", "Arguments en faveur de la répartition"]}
            lignes={[
              ["Répartit les risques entre plusieurs mécanismes", "Mutualise les risques de marché à l'échelle de la société"],
              ["Peut alimenter l'investissement dans l'économie", "Ne dépend pas de la date d'entrée sur les marchés"],
              ["Constitue un patrimoine personnel et transmissible", "Intègre la solidarité (minima, droits familiaux, réversion)"],
              ["Réduit la dépendance aux seules décisions collectives", "Évite les frais de gestion individuels élevés"],
            ]}
          />
          <p>
            Les critiques de la capitalisation rappellent aussi que sa performance dépend des dates
            d'entrée et de sortie, et qu'un épargnant aux revenus modestes accumule moins. À la
            répartition, on reproche sa dépendance à la démographie et aux choix politiques. Ces
            points sont documentés par le Conseil d'orientation des retraites (COR) ; nous résumons
            ses rapports dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">
              ce que dit le COR sur l'avenir de la répartition
            </a>
            .
          </p>

          <h2 id="transition">Transition et « double paiement » : de quoi parle-t-on ?</h2>
          <Reponse>
            Le « double paiement » désigne la charge qui apparaîtrait si un pays passait de la
            répartition à la capitalisation : les actifs devraient continuer à financer les pensions
            en cours tout en épargnant pour leur propre retraite. Son ampleur dépend du calendrier et
            des financements retenus.
          </Reponse>
          <p>
            Aujourd'hui, les cotisations des actifs paient les pensions. Si on les réorientait vers
            l'épargne individuelle, il faudrait trouver une autre ressource (impôt, dette, réserves,
            réduction de dépenses) pour payer les retraités actuels. Cette période peut s'étaler sur
            des décennies, et son coût est évalué différemment selon les auteurs. Plusieurs pays ont
            réformé leur système avec des calendriers très différents : nous en tirons quelques{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">
              enseignements des pays étrangers
            </a>
            .
          </p>

          <h2 id="agirc-arrco">Agirc-Arrco : répartition ou capitalisation ?</h2>
          <Reponse>
            L'Agirc-Arrco, régime de retraite complémentaire des salariés du privé, fonctionne par
            répartition : les cotisations de l'année financent les pensions de l'année, selon un
            système de points. Il détient des réserves de précaution, ce qui ne change pas son
            principe.
          </Reponse>
          <p>
            La confusion vient des réserves financières du régime, qui font penser à de la
            capitalisation. Or une réserve sert à passer une année de conjoncture difficile. Elle ne
            finance pas individuellement chaque retraite. Selon la DREES
            (édition 2026), les régimes obligatoires fonctionnent par répartition, à de rares
            exceptions près, dont le RAFP ; les dispositifs supplémentaires, eux, fonctionnent uniquement par capitalisation.
            Le détail de la gestion de l'Agirc-Arrco figure sur le site du régime.
          </p>

          <h2 id="mixtes">Régimes mixtes : le RAFP et la capitalisation collective</h2>
          <Reponse>
            Le RAFP (régime additionnel de la fonction publique), créé en {V5_FRANCE.rafpCreation},
            est un régime obligatoire et collectif fonctionnant par capitalisation. Les cotisations y sont
            gérées collectivement, sans choix individuel de placement, et les prestations sont servies en rente, ou en capital pour les droits inférieurs à {nb0(V5_RAFP.seuilPointsCapital)} points.
          </Reponse>
          <p>
            Selon son rapport annuel 2025, l'actif net du RAFP atteignait {n1(V5_FRANCE.rafpActifNetMdEur)} Md€ en
            valeur économique au 31 décembre 2025, pour {n1(V5_FRANCE.rafpAgentsCotisantsMillions)} millions
            d'agents ayant cotisé. Son rendement interne annualisé depuis la création est de{" "}
            {n1(V5_FRANCE.rafpRendementAnnualiseDepuisCreationPct)} %, selon le régime ; ce
            chiffre passé ne garantit rien pour l'avenir. Le RAFP ne couvre qu'une part limitée de
            la retraite d'un agent public.
          </p>
          <Definition terme="Capitalisation collective obligatoire">
            système dans lequel les cotisations sont obligatoires, investies collectivement dans un
            fonds commun, et converties en rentes. Elle se distingue de l'épargne individuelle (le
            PER) par l'absence de choix de placement par l'adhérent et par la mutualisation de
            certains risques.
          </Definition>
          <p>
            Dans les pays où la capitalisation est importante, elle prend souvent cette forme
            collective et professionnelle. Selon l'OCDE (Pensions at a Glance 2025), les actifs de
            retraite (fin 2024, actifs des fonds et contrats de retraite) représentaient {n1(DK.actifsPibPct)} % du
            PIB au Danemark et {n1(NL.actifsPibPct)} % aux Pays-Bas, contre {n1(FR.actifsPibPct)} % en
            France, hors réserves publiques ({n1(V5_PAYS.reservesPubliquesFrancePibPct)} % du PIB pour la
            France, FRR compris). Ces chiffres ne se comparent pas directement, car les périmètres et
            les règles diffèrent. Le Fonds de réserve pour les retraites (FRR), fonds public français
            distinct des régimes eux-mêmes, détenait {n1(V5_FRANCE.frrActifNetMdEur)} Md€ d'actif net
            fin 2025, selon son rapport annuel.
          </p>

          <h2 id="epargnant">Que change ce débat pour un épargnant ?</h2>
          <Reponse>
            Il invite surtout à ne pas compter sur une seule source de revenus à la retraite. Ajouter
            une épargne personnelle à la pension permet de se couvrir contre plusieurs risques. La
            bonne proportion dépend de votre âge, de votre capacité d'épargne et de l'écart entre votre
            pension estimée et vos besoins.
          </Reponse>
          <p>
            Selon la DREES (édition 2026), la retraite supplémentaire par capitalisation
            représentait {n1(V5_FRANCE.cotisationsSupplementairesMdEur2024)} Md€ de cotisations en 2024, soit
            environ {V5_FRANCE.partCotisationsSupplementairesPct} % de l'ensemble des cotisations
            retraite, et {n1(V5_FRANCE.prestationsSupplementairesMdEur2024)} Md€ de prestations
            (environ {V5_FRANCE.partPrestationsSupplementairesPct} % du total). Les PER, selon la DG
            Trésor, atteignaient {n1(V5_FRANCE.perEncoursMdEur)} Md€ d'encours fin 2025 pour{" "}
            {n1(V5_FRANCE.perTitulairesMillions)} millions de titulaires. La capitalisation est
            donc minoritaire en France, et la pension de répartition reste, pour la plupart des
            assurés, la base de leur revenu à la retraite.
          </p>
          <p>Pour savoir ce qu'il vous faut en complément, procédez dans cet ordre :</p>
          <ol>
            <li>
              Vérifier ses droits : relevé de carrière et estimation sur info-retraite.fr (voir{" "}
              <a href="/guide/verifier-releve-de-carriere-retraite">comment vérifier son relevé de carrière</a>).
            </li>
            <li>
              Estimer son taux de remplacement attendu (voir{" "}
              <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension</a>).
            </li>
            <li>
              Chiffrer l'écart entre revenu actuel et pension estimée, puis le capital qu'il faudrait
              pour le compenser (voir{" "}
              <a href="/guide/capital-retraite-objectif-et-construction">construire un capital retraite</a>).
            </li>
            <li>
              Choisir le placement selon la date du besoin, la disponibilité voulue et la fiscalité (voir{" "}
              <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>).
            </li>
          </ol>
          <ARetenir
            points={[
              "Aucun des deux systèmes ne garantit un niveau de retraite : l'un dépend de règles collectives, l'autre des marchés et des frais.",
              "L'Agirc-Arrco est un régime par répartition avec réserves ; le RAFP est un régime obligatoire par capitalisation.",
              "Avoir plusieurs sources de revenu à la retraite permet de se couvrir contre plusieurs risques.",
            ]}
          />

          <h2 id="exemple">Exemple chiffré : ce que donne une épargne régulière</h2>
          <Reponse>
            Avec {euros(VERSEMENT)} épargnés chaque mois pendant {DUREE_EPARGNE} ans, le capital final
            change beaucoup selon le rendement réel retenu, c'est-à-dire après frais et inflation. Le
            risque propre à la capitalisation se voit ici : à effort d'épargne identique, deux
            personnes peuvent arriver à des résultats très éloignés.
          </Reponse>
          <div className="note">
            <p>
              Hypothèses : versement mensuel de{" "}
              {euros(VERSEMENT)} pendant {DUREE_EPARGNE} ans, soit {euros(verse)} versés au total ;
              rendement annuel réel (net de frais et d'inflation) constant, de 0 %, 2 % ou 4 % selon
              le scénario ; capital ensuite retiré par mensualités constantes sur {DUREE_RETRAIT} ans, au
              même rendement (il n'en reste rien au-delà : ce n'est pas une rente viagère) ; montants en euros constants (pouvoir d'achat d'aujourd'hui), avant
              fiscalité. Ces scénarios inventés pour l'exemple ne sont ni une prévision ni une
              promesse. Montants arrondis.
            </p>
          </div>
          <Tableau
            legende="Capital et retraits mensuels illustratifs selon le scénario (euros constants, avant impôt, arrondis)"
            colonnes={["Scénario", "Rendement réel", "Capital au départ", "Retrait mensuel pendant 25 ans (capital épuisé ensuite)"]}
            lignes={lignesExemple}
          />
          <p>
            Dans le scénario défavorable (0 % réel), le capital est égal aux sommes versées : l'épargne n'a
            fait que préserver le pouvoir d'achat. Ce scénario n'est pas un plancher : un rendement
            réel négatif reste possible (baisse des marchés, frais ou rendement inférieurs à
            l'inflation), et le capital serait alors inférieur, en pouvoir d'achat, aux sommes
            versées. Pour fixer votre propre objectif, voyez{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">
              combien capitaliser selon l'âge et le revenu
            </a>{" "}
            ou faites le calcul dans le <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="pour-qui">À qui s'adresse cette page ?</h2>
          <PourQui
            pour={[
              "Vous voulez comprendre la différence avant d'ouvrir un PER ou une assurance-vie.",
              "Vous vous demandez si votre retraite obligatoire suffira, et voulez les éléments pour en juger.",
              "Vous souhaitez comparer des mécanismes à partir de sources officielles, avec leurs limites.",
            ]}
            pasPour={[
              "Vous cherchez un avis sur le débat politique : nous n'en donnons pas ici.",
              "Vous attendez un conseil personnalisé : il suppose de connaître vos droits, vos revenus et vos contrats.",
              "Vous cherchez un classement de produits : cette page explique les systèmes.",
            ]}
          />

          <h2 id="erreurs">Erreurs fréquentes</h2>
          <ul>
            <li>
              <strong>Croire que ses cotisations sont « mises de côté »</strong> : en répartition,
              elles paient les pensions du moment ; ce qui est acquis, ce sont des droits.
            </li>
            <li>
              <strong>Croire que la capitalisation est « sûre »</strong> parce qu'on possède un
              capital : sa valeur varie, et les frais comme l'inflation l'entament.
            </li>
            <li>
              <strong>Comparer un rendement passé de marché à une pension future</strong>, sans
              frais, fiscalité ni inflation.
            </li>
            <li>
              <strong>Confondre réserves et capitalisation</strong> : un régime par répartition peut
              détenir des réserves sans devenir un régime par capitalisation.
            </li>
            <li>
              <strong>Opposer les deux systèmes</strong> alors qu'ils peuvent s'additionner dans le
              revenu d'un même retraité.
            </li>
          </ul>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <p>
            Personne ne connaît les rendements des marchés des trente prochaines années, ni
            l'évolution exacte de la démographie, du marché du travail et des règles de retraite.
            Les chiffres cités ici viennent de sources institutionnelles et sont datés
            ({V5_MAJ}) ; nous les mettrons à jour.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Le débat public oppose les deux systèmes ; votre revenu de retraite, lui, peut
            s'appuyer sur les deux. Demandez-vous quelle part de ce revenu dépend de quel risque, et
            si cet équilibre vous convient. Commencez par vos droits sur info-retraite.fr, chiffrez
            l'écart avec vos besoins, puis décidez d'un montant d'épargne que vous pourrez tenir. Un
            conseiller peut vous aider à faire ce calcul.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor", "La répartition est-elle en danger ? Ce que dit le COR"],
              ["/guide/retraite-par-capitalisation-en-france-quelles-enveloppes", "Retraite par capitalisation en France : quelles enveloppes ?"],
              ["/guide/retraite-par-capitalisation-pays-etrangers-enseignements", "Capitalisation à l'étranger : ce qu'on peut en retenir"],
              ["/guide/age-de-depart-retraite-trimestres-duree-assurance", "Âge de départ, trimestres, durée d'assurance"],
              ["/simulateur-retraite", "Simulateur de retraite"],
            ]}
          />

          <Sources
            sources={pickSources("drees2026", "cor2026Synthese", "ocdePag2025", "rafp2025", "frr2025", "dgTresorPer", "infoRetraite")}
          />

          <p>
            Les règles changent selon le statut : voyez les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces pages sont informatives et ne constituent pas un conseil personnalisé.
          </p>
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
