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
  ["exemple", "Exemple illustratif chiffré"],
  ["erreurs", "Erreurs fréquentes"],
  ["faq", "Questions fréquentes"],
];

export default function GuideCapitalisationOuRepartition() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Retraite par capitalisation · comparaison</span>
          <h1>Capitalisation ou répartition : différences, rendement, risques</h1>
          <p className="sub">
            Publié le 1er décembre 2026 · mis à jour le {V5_MAJ}. Qui paie qui, qui porte quel
            risque, et ce que ce débat change concrètement pour votre épargne.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite par répartition utilise les cotisations des actifs d'aujourd'hui pour payer
            les pensions d'aujourd'hui, la retraite par capitalisation transforme votre propre
            épargne en capital ou en rente. Selon la DREES (édition 2026), les régimes obligatoires
            français fonctionnent par répartition, à de rares exceptions près (dont le RAFP), et la retraite
            supplémentaire par capitalisation pèse environ {V5_FRANCE.partCotisationsSupplementairesPct} %
            des cotisations retraite. Aucun des deux systèmes n'est « sans risque » : ils exposent
            à des risques différents, et les combiner permet de ne pas dépendre d'un seul.
          </EnBref>

          <p>
            Beaucoup de personnes se posent la question ainsi : « Mes cotisations financent-elles
            ma retraite, ou celle des retraités actuels ? » Les deux réponses sont vraies, selon
            qu'on parle du système obligatoire ou de l'épargne que l'on constitue soi-même. Cette
            page compare les deux mécanismes sans prendre parti : elle décrit comment ils
            fonctionnent, les risques qu'ils font porter, les arguments des partisans et des
            détracteurs, et ce que cela implique pour votre propre préparation.
          </p>

          <Sommaire items={SOMMAIRE} />

          <h2 id="difference">Quelle différence entre répartition et capitalisation ?</h2>
          <Reponse>
            Dans la retraite par répartition, les cotisations versées par les actifs une année
            servent à payer les pensions de cette même année : il n'y a pas de compte personnel
            qui s'accumule. Dans la retraite par capitalisation, chaque épargnant constitue un
            capital, investi sur les marchés ou placé, qui sera converti en capital ou en rente.
          </Reponse>
          <Definition terme="Retraite par répartition">
            système dans lequel les cotisations des actifs financent immédiatement les pensions des
            retraités. Les droits acquis (trimestres, points) sont une créance sur les cotisations
            futures, non un capital mis de côté.
          </Definition>
          <Definition terme="Retraite par capitalisation">
            système dans lequel les cotisations ou versements sont investis, accumulent des
            intérêts ou des plus-values, et servent ensuite à verser un capital ou une rente. Le
            montant final dépend des versements, du rendement, des frais et de la durée.
          </Definition>
          <p>
            Pour un panorama complet de la capitalisation, voir le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">
              guide complet de la retraite par capitalisation
            </a>
            . Les deux mécanismes ne s'excluent pas : en France, un salarié du privé est affilié à
            la fois à un régime de base et à un régime complémentaire par répartition, et peut
            ajouter une épargne volontaire par capitalisation. Pour comprendre les enveloppes
            disponibles, consultez{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">
              les enveloppes de capitalisation en France
            </a>
            .
          </p>

          <h2 id="risques">Qui porte quels risques ?</h2>
          <Reponse>
            En répartition, le risque est collectif : démographie, emploi, croissance des salaires
            et décisions politiques sur les règles. En capitalisation, il est individuel : variation
            des marchés, inflation, frais, durée de vie incertaine et changements de règles
            fiscales. Aucun système n'élimine le risque, il le déplace.
          </Reponse>
          <p>Le point clé est la nature du risque, pas son existence.</p>
          <ul>
            <li>
              <strong>Risque démographique</strong> : en répartition, moins d'actifs par retraité
              pèse sur l'équilibre financier ; la capitalisation y est moins directement exposée,
              mais les marchés peuvent eux aussi être affectés par le vieillissement.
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
              <strong>Risque de longévité</strong> : en capitalisation avec capital, il faut
              gérer soi-même la durée ; une rente viagère le transfère à l'assureur, avec ses
              propres conditions.
            </li>
          </ul>
          <p>
            Pour le détail des risques de la capitalisation (séquence des rendements, inflation,
            longévité), voir{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">
              les risques de la retraite par capitalisation
            </a>
            .
          </p>

          <h2 id="tableau">Le tableau comparatif</h2>
          <Reponse>
            Les deux systèmes diffèrent par leur financement, leur lien entre cotisation et
            prestation, leurs risques et leur souplesse. Le tableau ci-dessous les compare sur les
            mêmes critères, en indiquant limites et inconvénients de chacun plutôt qu'une
            préférence.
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
            Cette comparaison est de principe. Les paramètres réels (taux de cotisation, frais des
            contrats, fiscalité à la sortie) changent le résultat. Pour la fiscalité, voir{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">
              la fiscalité de la retraite par capitalisation
            </a>
            .
          </p>

          <h2 id="rentable">Quel système est le plus rentable ?</h2>
          <Reponse>
            Il n'existe pas de réponse unique. Le rendement implicite de la répartition est
            souvent rapproché de la croissance de la masse salariale, celui de la capitalisation du
            rendement des marchés net de frais. Ces deux grandeurs varient avec les époques, et les
            deux systèmes ne portent pas les mêmes risques.
          </Reponse>
          <p>
            Pour un système par répartition, on parle de rendement « implicite » : le rapport entre
            ce qu'un assuré reçoit sur sa vie et ce qu'il a cotisé. Une approximation usuelle en
            théorie économique le relie à la croissance de la masse salariale, c'est-à-dire au
            nombre d'actifs multiplié par le salaire moyen. Quand la masse salariale croît vite, la
            répartition peut verser davantage que ce que les cotisations « rapporteraient » ; quand
            elle ralentit, l'écart se réduit. C'est une relation théorique simplifiée, qui ne dit
            rien du niveau réel des pensions.
          </p>
          <p>
            Pour la capitalisation, le rendement dépend des actifs choisis : fonds en euros,
            obligations, actions, immobilier. Les rendements passés ne préjugent pas des rendements
            futurs, et ce qui compte pour l'épargnant est le rendement <em>net</em> des frais, de
            la fiscalité et de l'inflation.
          </p>
          <p>
            Comparer les deux sur un seul chiffre revient à comparer des choses différentes :
            la répartition offre une prestation définie par des règles collectives, la
            capitalisation un résultat incertain mais personnel. Le débat est plutôt de savoir
            quels risques on préfère accepter, et dans quelle proportion. Chaque mécanisme
            a ses propres risques : s'appuyer sur un seul, c'est être exposé à ceux-là seulement.
          </p>

          <h2 id="pour-contre">Pourquoi certains sont pour, d'autres contre ?</h2>
          <Reponse>
            Les partisans de la capitalisation mettent en avant la diversification des risques et
            l'accumulation d'un patrimoine. Ses détracteurs invoquent le risque de marché, les frais,
            les inégalités d'épargne et le coût de la transition. Chaque argument repose sur des
            hypothèses discutées, que l'on peut examiner sans prendre parti.
          </Reponse>
          <Tableau
            legende="Arguments avancés, présentés de façon neutre"
            colonnes={["Arguments en faveur d'une plus grande part de capitalisation", "Arguments en faveur de la répartition"]}
            lignes={[
              ["Répartit les risques entre plusieurs mécanismes", "Mutualise les risques de marché à l'échelle de la société"],
              ["Peut alimenter l'investissement dans l'économie", "Ne dépend pas de la date d'entrée sur les marchés"],
              ["Constitue un patrimoine personnel et transmissible", "Intègre la solidarité (minima, droits familiaux, réversion)"],
              ["Réduit la dépendance aux seules décisions collectives", "Évite les frais de gestion individuels élevés"],
            ]}
          />
          <p>
            Les critiques de la capitalisation soulignent aussi que ses performances dépendent de la
            période d'entrée et de sortie, et qu'un épargnant aux revenus modestes accumule moins.
            Les critiques de la répartition portent sur sa dépendance à la démographie et aux choix
            politiques. Ces points sont documentés dans les rapports du Conseil d'orientation des
            retraites (COR) ; voir{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">
              ce que dit le COR sur l'avenir de la répartition
            </a>
            . Ce guide ne prend pas position : il vous permet de décider en connaissance de cause.
          </p>

          <h2 id="transition">Transition et « double paiement » : de quoi parle-t-on ?</h2>
          <Reponse>
            Le « double paiement » désigne la charge qui apparaîtrait si un pays passait de la
            répartition à la capitalisation : les actifs devraient continuer à financer les pensions
            en cours tout en épargnant pour leur propre retraite. Son ampleur dépend du calendrier et
            des financements retenus.
          </Reponse>
          <p>
            Le raisonnement est simple. Aujourd'hui, les cotisations des actifs paient les pensions.
            Si on réorientait ces cotisations vers l'épargne individuelle, il faudrait trouver une
            autre ressource (impôt, dette, réserves, réduction de dépenses) pour payer les retraités
            actuels. Cette période de transition peut s'étaler sur des décennies. Plusieurs pays ont
            réformé leur système avec des calendriers très différents ; pour des exemples, voir{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">
              les enseignements des pays étrangers
            </a>
            .
          </p>
          <p>
            Ce n'est ni un argument pour, ni un argument contre : c'est un coût de passage que toute
            réforme de ce type doit financer, et que chacun évalue différemment.
          </p>

          <h2 id="agirc-arrco">Agirc-Arrco : répartition ou capitalisation ?</h2>
          <Reponse>
            L'Agirc-Arrco, régime de retraite complémentaire des salariés du privé, fonctionne par
            répartition : les cotisations de l'année financent les pensions de l'année, selon un
            système de points. Il détient des réserves de précaution, ce qui ne change pas son
            principe.
          </Reponse>
          <p>
            Cette confusion est fréquente : parce qu'un régime détient des réserves financières, on
            le croit « par capitalisation ». Or une réserve sert à lisser les à-coups (une année de
            conjoncture difficile), non à financer individuellement chaque retraite. Selon la DREES
            (édition 2026), les régimes obligatoires fonctionnent par répartition, à de rares
            exceptions près, dont le RAFP ; les dispositifs supplémentaires, eux, fonctionnent uniquement par capitalisation.
            Pour ce qui est du détail de la gestion de l'Agirc-Arrco, consultez directement le site
            du régime.
          </p>

          <h2 id="mixtes">Régimes mixtes : le RAFP et la capitalisation collective</h2>
          <Reponse>
            Le RAFP (régime additionnel de la fonction publique), créé en {V5_FRANCE.rafpCreation},
            est un régime obligatoire et collectif fonctionnant par capitalisation. Il montre qu'on
            peut capitaliser sans individualiser totalement : les cotisations sont gérées
            collectivement, les prestations sont servies en rente, ou en capital pour les droits inférieurs à {nb0(V5_RAFP.seuilPointsCapital)} points.
          </Reponse>
          <p>
            Selon son rapport annuel 2025, l'actif net du RAFP atteignait {n1(V5_FRANCE.rafpActifNetMdEur)} Md€ en
            valeur économique au 31 décembre 2025, pour {n1(V5_FRANCE.rafpAgentsCotisantsMillions)} millions
            d'agents ayant cotisé. Son rendement interne annualisé depuis la création est de{" "}
            {n1(V5_FRANCE.rafpRendementAnnualiseDepuisCreationPct)} %, selon le régime : un chiffre
            passé, qui ne garantit rien pour l'avenir. Il couvre une part limitée de la retraite
            d'un agent public.
          </p>
          <Definition terme="Capitalisation collective obligatoire">
            système dans lequel les cotisations sont obligatoires, investies collectivement dans un
            fonds commun, et converties en rentes. Elle se distingue de l'épargne individuelle (le
            PER) par l'absence de choix de placement par l'adhérent et par la mutualisation de
            certains risques. C'est un concept, pas une recommandation.
          </Definition>
          <p>
            Dans les pays où la capitalisation est importante, elle prend souvent cette forme
            collective et professionnelle. Selon l'OCDE (Pensions at a Glance 2025), les actifs de
            retraite (fin 2024, actifs des fonds et contrats de retraite) représentaient {n1(DK.actifsPibPct)} % du
            PIB au Danemark et {n1(NL.actifsPibPct)} % aux Pays-Bas, contre {n1(FR.actifsPibPct)} % en
            France, hors réserves publiques ({n1(V5_PAYS.reservesPubliquesFrancePibPct)} % du PIB pour la
            France, FRR compris). Ces chiffres ne se comparent pas directement : les périmètres et
            les règles diffèrent. En France, le Fonds de
            réserve pour les retraites (FRR) détient pour sa part {n1(V5_FRANCE.frrActifNetMdEur)} Md€
            d'actif net fin 2025, selon son rapport annuel : un fonds de réserve public, distinct des
            régimes de retraite eux-mêmes.
          </p>

          <h2 id="epargnant">Que change ce débat pour un épargnant ?</h2>
          <Reponse>
            Pour un épargnant, l'enjeu est moins de choisir un camp que de ne pas dépendre d'une
            seule source de revenus à la retraite. Combiner pension de répartition et épargne
            personnelle permet de se couvrir contre plusieurs risques. La bonne proportion dépend
            de votre situation, de votre âge et de votre capacité d'épargne.
          </Reponse>
          <p>
            Selon la DREES (édition 2026), la retraite supplémentaire par capitalisation
            représentait {n1(V5_FRANCE.cotisationsSupplementairesMdEur2024)} Md€ de cotisations en 2024, soit
            environ {V5_FRANCE.partCotisationsSupplementairesPct} % de l'ensemble des cotisations
            retraite, et {n1(V5_FRANCE.prestationsSupplementairesMdEur2024)} Md€ de prestations
            (environ {V5_FRANCE.partPrestationsSupplementairesPct} % du total). Les PER, selon la DG
            Trésor, atteignaient {n1(V5_FRANCE.perEncoursMdEur)} Md€ d'encours fin 2025 pour{" "}
            {n1(V5_FRANCE.perTitulairesMillions)} millions de titulaires. La capitalisation reste
            donc minoritaire dans le système français, et la pension de répartition reste, pour
            la plupart des assurés, la base de leur revenu à la retraite.
          </p>
          <p>Une démarche raisonnable, sans conseil personnalisé, se résume en quatre étapes :</p>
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
              Choisir l'enveloppe selon l'horizon, la liquidité et la fiscalité (voir{" "}
              <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>).
            </li>
          </ol>
          <ARetenir
            points={[
              "La répartition et la capitalisation reposent sur des risques différents et coexistent déjà dans le système français.",
              "Aucun des deux ne garantit un niveau de retraite : l'un dépend de règles collectives, l'autre des marchés et des frais.",
              "Le rendement implicite de la répartition et celui de la capitalisation ne se comparent pas sur un seul chiffre.",
              "L'Agirc-Arrco est un régime par répartition avec réserves ; le RAFP est un régime obligatoire par capitalisation.",
              "Diversifier ses sources de revenu à la retraite est une façon de se couvrir contre plusieurs risques.",
            ]}
          />

          <h2 id="exemple">Exemple illustratif chiffré : ce que donne une épargne régulière</h2>
          <Reponse>
            À titre d'illustration, une épargne de {euros(VERSEMENT)} par mois pendant{" "}
            {DUREE_EPARGNE} ans produit des capitaux très différents selon le rendement réel retenu.
            C'est le risque propre à la capitalisation : la même discipline d'épargne donne des
            résultats éloignés.
          </Reponse>
          <div className="note">
            <p>
              Exemple illustratif, sans lien avec un cas réel. Hypothèses : versement mensuel de{" "}
              {euros(VERSEMENT)} pendant {DUREE_EPARGNE} ans, soit {euros(verse)} versés au total ;
              rendement annuel réel (net de frais et d'inflation) constant, de 0 %, 2 % ou 4 % selon
              le scénario ; capital ensuite retiré par mensualités constantes sur {DUREE_RETRAIT} ans, au
              même rendement (il n'en reste rien au-delà : ce n'est pas une rente viagère) ; montants en euros constants (pouvoir d'achat d'aujourd'hui), avant
              fiscalité. Ces scénarios servent de repères : ils ne sont ni une prévision ni une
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
            versées. Ce résultat illustre que, en capitalisation,
            c'est l'épargnant qui porte l'écart entre les scénarios. Pour dimensionner un objectif
            plus précis, voir{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">
              combien capitaliser selon l'âge et le revenu
            </a>{" "}
            ou le <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="pour-qui">Pour qui cette réflexion est-elle utile ?</h2>
          <PourQui
            pour={[
              "Vous voulez comprendre la différence avant d'ouvrir un PER ou une assurance-vie.",
              "Vous vous demandez si votre retraite obligatoire suffira, et voulez les éléments pour en juger.",
              "Vous souhaitez comparer des mécanismes à partir de sources officielles, avec leurs limites.",
            ]}
            pasPour={[
              "Vous cherchez un avis sur un débat politique : cette page n'en prend aucun.",
              "Vous attendez un conseil personnalisé : il suppose d'étudier votre situation complète.",
              "Vous cherchez un classement de produits : le sujet ici est le principe des systèmes.",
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
              capital : sa valeur varie, et les frais et l'inflation pèsent.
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
              <strong>Opposer les deux systèmes</strong> alors que, dans la pratique, ils
              s'additionnent dans le revenu d'un retraité.
            </li>
          </ul>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <p>
            Nous ne savons pas quels seront les rendements des marchés des trente prochaines
            années, ni l'évolution exacte de la démographie, du marché du travail et des règles de
            retraite. Les chiffres cités sont des données datées ({V5_MAJ}), issues de sources
            institutionnelles, qui seront mises à jour. Aucun système ne peut être garanti.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Répartition et capitalisation ne sont pas deux produits concurrents sur un étal, mais
            deux manières d'organiser un revenu de long terme, avec des risques distincts. Le débat
            public les oppose souvent ; pour un épargnant, la question utile est autre : quelle
            part de mon revenu futur dépend de quel risque, et suis-je à l'aise avec cet équilibre ?
            Répondre suppose de connaître ses droits, d'estimer l'écart, et d'envisager une épargne
            proportionnée à sa situation, avec ses frais et sa fiscalité. Un échange avec un
            conseiller peut aider à structurer cette réflexion.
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
            Pour prolonger cette lecture : les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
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
