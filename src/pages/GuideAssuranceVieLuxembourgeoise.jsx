import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  FISCALITE,
  FRAIS_TYPES,
  GARANTIES,
  TRANSMISSION,
  AV_RACHAT,
  V3_AVA_OUVRIR,
  V4_AVLUX,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Seuils réglementaires luxembourgeois (lettre circulaire 26/1 du Commissariat aux
// Assurances, publiée le 28 janvier 2026, en vigueur le 1er février 2026, points 2 et 7.3.1 ;
// lue le 22 décembre 2026 sur caa.lu). Montant investi auprès de l'assureur / fortune mobilière déclarée.
const CATEGORIES_CAA = [
  { nom: "N", prime: null, fortune: null, lecture: "Catégorie par défaut : règles d'investissement les plus prudentes, proches de celles du grand public." },
  { nom: "A", prime: 125000, fortune: 250000, lecture: "Premier palier : limites d'investissement un peu élargies." },
  { nom: "B", prime: 250000, fortune: 500000, lecture: "Limites élargies, accès plus large aux fonds alternatifs." },
  { nom: "C", prime: 250000, fortune: 1250000, lecture: "Limites nettement assouplies, davantage d'actifs non cotés admis." },
  { nom: "D", prime: 1000000, fortune: 2500000, lecture: "Catégorie la plus souple : presque tous les actifs admis par l'assureur." },
];
const PRIME_MIN_FONDS_DEDIE = 125000;
const MAJ_GUIDE = "22 décembre 2026";

// ---- Exemple de frais : grilles FICTIVES, choisies pour la démonstration (aucun assureur réel) ----
const EX = {
  capital: 500000,
  duree: 10,
  luxLibre: { entree: 0.5, contrat: 0.6, mandat: 0, supports: 0.3, depositaire: 0.1 },
  luxDedie: { entree: 0.5, contrat: 0.6, mandat: 0.6, supports: 0.4, depositaire: 0.1 },
  frLigne: {
    entree: FRAIS_TYPES.contratInternet.entree.max,
    contrat: FRAIS_TYPES.contratInternet.gestionAnnuelle.max,
    mandat: 0,
    supports: 0.3,
    depositaire: 0,
  },
};
const r1 = (n) => Math.round(n * 10) / 10;
const annuelPct = (g) => r1(g.contrat + g.mandat + g.supports + g.depositaire);
const entreeEur = (g) => Math.round((EX.capital * g.entree) / 100);
const annuelEur = (g) => Math.round((EX.capital * annuelPct(g)) / 100);
const totalEur = (g) => entreeEur(g) + EX.duree * annuelEur(g);
const fgap = GARANTIES.fgapPlafondParAssureParAssureur;
const renonciation = V3_AVA_OUVRIR.delaiRenonciationJours;

const SOURCES = [
  {
    label:
      "Commissariat aux Assurances (Luxembourg), lettre circulaire 26/1 du 28 janvier 2026 relative aux règles d'investissement des produits d'assurance-vie liés à des fonds d'investissement (catégories de preneurs, fonds dédiés, fonds d'assurance spécialisés)",
    url: "https://www.caa.lu/uploads/documents/files/LC26-1_FR.pdf",
  },
  {
    label:
      "Association des compagnies d'assurances et de réassurances du Luxembourg (ACA), « Lettre circulaire 26/1 : les points importants à retenir », 29 janvier 2026",
    url: "https://www.aca.lu/wp-content/uploads/2026/01/ACA_Points-a-retenir-sur-la-nouvelle-LC-26-1.pdf",
  },
  {
    label:
      "impots.gouv.fr, formulaire n° 3916-3916 bis : déclaration des comptes et des contrats d'assurance-vie détenus à l'étranger",
    url: "https://impots.gouv.fr/formulaire/3916/declaration-par-un-resident-dun-compte-letranger-ou-dun-contrat-de-capitalisation-o",
  },
  {
    label: "Service-Public.gouv.fr, fiche F22414 : fiscalité des revenus d'un contrat d'assurance-vie",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label: "Orias, registre unique des intermédiaires en assurance, banque et finance (vérification d'une immatriculation)",
    url: "https://www.orias.fr",
  },
];

export default function GuideAssuranceVieLuxembourgeoise() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Pour les patrimoines les plus importants</span>
          <h1>Assurance-vie luxembourgeoise : pour qui, comment choisir, à quel coût ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> non, l'assurance-vie luxembourgeoise n'est pas un
              outil d'optimisation fiscale pour un résident fiscal français. Tant que vous restez
              résident fiscal en France, la fiscalité qui s'applique à un contrat luxembourgeois
              est exactement la même que celle d'un contrat français, au centime près, parce que
              c'est votre pays de résidence — et non le pays où le contrat est domicilié — qui fixe
              les règles. Ses atouts sont ailleurs : un cadre de protection des actifs
              plus robuste (le « triangle de sécurité »), un accès à des supports d'investissement
              plus larges à partir d'un certain niveau de patrimoine, et une neutralité fiscale qui
              ne devient un avantage concret qu'en cas de changement futur de résidence fiscale.
              Dans les faits, ce type de contrat ne s'adresse qu'à des patrimoines financiers
              significatifs, le seuil variant selon les assureurs. Il n'existe pas de « meilleur »
              contrat luxembourgeois dans l'absolu : le bon choix dépend du montant, du besoin
              (protection, mobilité internationale, gestion sur mesure) et du coût total, que vous
              devez obtenir par écrit avant de signer.
            </p>
          </div>
          <p>
            <em>Guide mis à jour le {MAJ_GUIDE} : règles d'investissement luxembourgeoises en vigueur
            depuis le 1er février 2026, critères de choix, alternatives, coût et étapes de
            souscription.</em>
          </p>

          <p>
            « Mon banquier privé m'a parlé d'un contrat au Luxembourg, il paraît que c'est mieux
            pour les impôts. » Cette phrase, ou une variante très proche, nous revient
            régulièrement dans les premiers rendez-vous avec des clients qui disposent d'un
            patrimoine financier conséquent. Elle part souvent d'une bonne intuition — le
            Luxembourg a effectivement une réputation de place financière solide et discrète — mais
            elle repose sur un malentendu qu'il faut dissiper avant toute chose.
          </p>
          <p>
            Qui envisage une assurance-vie luxembourgeoise, et pourquoi ? Trois profils reviennent
            dans notre pratique : des personnes qui ont accumulé un patrimoine financier important
            et cherchent une structure jugée plus protectrice ; des personnes qui envisagent une
            expatriation à moyen terme et veulent anticiper ; et des personnes qui ont simplement
            entendu parler du Luxembourg comme d'un lieu où « on paie moins d'impôts », sans savoir
            précisément pourquoi. Cette troisième catégorie se trompe presque toujours de sujet, et
            c'est celle qu'il est le plus important de corriger.
          </p>
          <p>
            Dans ce guide, nous expliquons ce qu'est réellement une assurance-vie luxembourgeoise,
            ce que change (et surtout ce que ne change pas) sa fiscalité pour un résident français,
            en quoi consiste le fameux triangle de sécurité, quels supports d'investissement elle
            ouvre, et à partir de quel type de patrimoine la question mérite d'être posée
            sérieusement. Nous traitons ensuite les questions que l'on se pose au moment de
            décider : comment choisir un contrat, lequel convient à quel profil, ce qui le distingue
            de ses variantes, quelles sont les autres solutions, combien cela coûte et comment
            souscrire.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definition">Qu'est-ce qu'une assurance-vie luxembourgeoise, concrètement ?</a></li>
              <li><a href="#triangle-securite">Le triangle de sécurité : l'argument le plus solide</a></li>
              <li><a href="#neutralite-fiscale">La neutralité fiscale : ce qu'elle change, et surtout ce qu'elle ne change pas</a></li>
              <li><a href="#supports-elargis">L'accès à des supports élargis : fonds internes dédiés et collectifs</a></li>
              <li><a href="#a-partir-de-quel-patrimoine">À partir de quel patrimoine cela devient-il pertinent ?</a></li>
              <li><a href="#comparatif">Quelle est la différence entre une assurance-vie luxembourgeoise, un contrat français et leurs variantes ?</a></li>
              <li><a href="#comment-choisir">Comment choisir une assurance-vie luxembourgeoise ?</a></li>
              <li><a href="#meilleure">Quelle est la meilleure assurance-vie luxembourgeoise ?</a></li>
              <li><a href="#cout">Combien coûte une assurance-vie luxembourgeoise ?</a></li>
              <li><a href="#risques">Quels sont les risques d'une assurance-vie luxembourgeoise ?</a></li>
              <li><a href="#alternatives">Quelles sont les alternatives à l'assurance-vie luxembourgeoise ?</a></li>
              <li><a href="#solutions">Quelles sont les solutions du marché, et comment souscrire ?</a></li>
              <li><a href="#retraite">Comment utiliser un contrat luxembourgeois pour sa retraite ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="definition">Qu'est-ce qu'une assurance-vie luxembourgeoise, concrètement ?</h2>
          <p>
            Une assurance-vie luxembourgeoise est un contrat d'assurance-vie au sens juridique
            classique — un contrat par lequel un assureur s'engage, en échange de versements, à
            verser un capital ou une rente à vous-même ou à un bénéficiaire désigné — mais souscrit
            auprès d'une compagnie d'assurance agréée et supervisée au Luxembourg plutôt qu'en
            France. Le mécanisme général reste identique à celui d'un contrat français : vous
            versez des primes, elles sont investies sur des supports (fonds en euros, unités de
            compte, parfois des supports plus spécifiques), et le contrat produit ses effets au
            dénouement, par rachat ou au décès de l'assuré.
          </p>
          <p>
            La différence ne se situe donc pas dans la nature juridique du produit, mais dans trois
            éléments : le cadre réglementaire et prudentiel qui protège vos actifs (encadré par le
            Commissariat aux Assurances, le CAA, l'autorité de supervision des assurances
            luxembourgeoises), la palette de supports d'investissement accessibles, et la
            possibilité de libeller le contrat en plusieurs devises. Ce que ce changement de
            domiciliation ne modifie en revanche jamais, pour un résident fiscal français, c'est le
            régime fiscal applicable — nous y revenons en détail plus loin, car c'est le point sur
            lequel la confusion est la plus fréquente et la plus coûteuse.
          </p>
          <p>
            Il existe également des contrats d'assurance-vie domiciliés dans d'autres juridictions
            (Irlande, Liechtenstein notamment), avec des logiques assez proches. Le Luxembourg
            reste toutefois la place de référence pour les résidents français en raison de son
            ancienneté sur ce marché et de la taille de son secteur assurantiel dédié à une
            clientèle internationale.
          </p>

          <h2 id="triangle-securite">Le triangle de sécurité : l'argument le plus solide</h2>
          <p>
            S'il ne fallait retenir qu'un seul avantage réel et vérifiable de l'assurance-vie
            luxembourgeoise, ce serait celui-ci : la protection renforcée des actifs des
            souscripteurs, connue sous le nom de « triangle de sécurité ».
          </p>
          <p>
            Le mécanisme repose sur trois acteurs distincts qui doivent nécessairement se
            contrôler mutuellement :
          </p>
          <ul>
            <li>
              <strong>L'assureur</strong>, qui commercialise le contrat et gère la relation avec le
              souscripteur ;
            </li>
            <li>
              <strong>Le dépositaire</strong> (une banque agréée, distincte de l'assureur), qui
              conserve physiquement les actifs représentatifs des engagements envers les
              souscripteurs, en dehors du bilan de l'assureur ;
            </li>
            <li>
              <strong>Le régulateur</strong>, le Commissariat aux Assurances (CAA), qui valide le
              choix du dépositaire, approuve la convention tripartite entre assureur, dépositaire
              et souscripteurs, et exerce un contrôle prudentiel continu sur l'ensemble.
            </li>
          </ul>
          <p>
            Concrètement, cette ségrégation signifie que les actifs qui correspondent à votre
            contrat ne sont pas mélangés avec les actifs propres de la compagnie d'assurance, ni
            avec ceux des autres souscripteurs. En cas de difficulté financière, voire de faillite
            de l'assureur, les souscripteurs bénéficient d'un « super-privilège » : ils sont
            remboursés en priorité sur les actifs ainsi ségrégués, avant même les autres créanciers
            de la compagnie, y compris l'État luxembourgeois. C'est ce dispositif qui explique la
            réputation de robustesse du cadre luxembourgeois pour ce type de contrat.
          </p>
          <p>
            Deux nuances importantes, cependant, que les argumentaires commerciaux ont parfois
            tendance à minorer. D'abord, ce mécanisme protège contre le risque de défaillance de
            l'assureur — il ne transforme pas votre épargne en propriété directe. Vous restez, comme
            dans un contrat français, titulaire d'une créance envers l'assureur et non propriétaire
            en direct des titres logés dans le contrat, à la différence par exemple d'un compte-titres.
            Ensuite, une part significative des fonds en euros proposés par des assureurs
            luxembourgeois est en réalité réassurée auprès d'acteurs français : dans ce cas, ces
            actifs peuvent rester soumis aux mêmes mécanismes de protection — et aux mêmes
            dispositifs de limitation temporaire des rachats en cas de crise systémique — que ceux
            qui s'appliquent en France. Le triangle de sécurité luxembourgeois est un vrai
            renforcement structurel ; ce n'est pas un moyen de s'affranchir des mécanismes de
            stabilité financière qui s'appliquent en France.
          </p>
          <p>
            Le fonds de garantie français, pour comparaison, protège les assurés dans une limite
            forfaitaire par assureur et par assuré, un mécanisme différent dans sa construction du
            triangle de sécurité, qui, lui, ne plafonne pas la protection à un montant donné mais
            repose sur la ségrégation intégrale des actifs. C'est une différence de nature, pas
            seulement de degré, et c'est elle qui justifie l'intérêt d'un tel contrat au-delà d'un
            certain montant d'encours, quand le plafond du fonds de garantie français devient
            proportionnellement peu représentatif du patrimoine total investi.
          </p>

          <h2 id="neutralite-fiscale">
            La neutralité fiscale : ce qu'elle change, et surtout ce qu'elle ne change pas
          </h2>
          <p>
            C'est la section la plus importante de cet article, parce que c'est là que se loge la
            confusion la plus répandue — et la plus coûteuse si elle débouche sur une mauvaise
            décision. Reprenons donc les choses avec méthode.
          </p>
          <p>
            La « neutralité fiscale » du Luxembourg signifie que le pays n'applique, de son côté,
            aucune fiscalité propre sur les contrats d'assurance-vie souscrits par des non-résidents
            luxembourgeois. Le Luxembourg ne prélève rien à la source sur les gains, les rachats ou
            la transmission d'un contrat détenu par un résident fiscal d'un autre pays. Cette
            neutralité est réelle et c'est un principe constant du droit luxembourgeois.
          </p>
          <p>
            Mais — et c'est le point central — la neutralité fiscale du pays de domiciliation du
            contrat ne signifie absolument pas que vous échappez à l'impôt. En matière de fiscalité
            des personnes physiques, c'est le pays de résidence fiscale du souscripteur qui a le
            pouvoir d'imposer, pas le pays où le contrat est administrativement domicilié. Or, tant
            que vous êtes résident fiscal français, c'est le droit fiscal français qui s'applique à
            l'intégralité de vos revenus et gains mondiaux, y compris ceux produits par un contrat
            d'assurance-vie ouvert au Luxembourg.
          </p>
          <p>
            Concrètement, pour un résident fiscal français, un rachat sur un contrat d'assurance-vie
            luxembourgeois est imposé exactement selon les mêmes règles du Code général des impôts
            qu'un rachat sur un contrat français : au choix, intégration au barème progressif de
            l'impôt sur le revenu ou prélèvement forfaitaire unique (PFU) de {pct(FISCALITE.pfuIR)} au
            titre de l'impôt sur le revenu pour la part correspondant aux versements les plus
            récents ; taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} sur les gains au-delà de
            huit ans de détention, avec un abattement annuel sur les gains de {euros(FISCALITE.avAbattementAnnuelSeul)}
            {" "}pour une personne seule et {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple
            soumis à imposition commune ; prélèvements sociaux au taux applicable à l'assurance-vie,
            actuellement {pct(FISCALITE.prelevementsSociaux.assuranceVie)}. En matière de
            transmission, les mêmes abattements légaux s'appliquent également, notamment
            l'abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par
            bénéficiaire pour les sommes versées avant 70 ans (Code général des impôts, art. 990 I).
            Un contrat luxembourgeois n'ouvre droit à aucun abattement supplémentaire, aucun taux
            réduit spécifique, aucune niche particulière. La déclaration à l'administration fiscale
            française reste par ailleurs obligatoire chaque année au titre des comptes et contrats
            détenus à l'étranger, avec des sanctions spécifiques en cas d'omission.
          </p>
          <p>
            Autrement dit : si vous restez résident fiscal français du premier au dernier jour de la
            vie du contrat, la neutralité fiscale luxembourgeoise ne vous rapporte rigoureusement
            rien de plus qu'un contrat français équivalent. Toute personne qui vous présenterait un
            contrat luxembourgeois comme un moyen de payer moins d'impôts en restant résident
            français vous présente, sciemment ou non, une idée fausse.
          </p>
          <p>
            Là où la neutralité fiscale devient un avantage réel et concret, c'est en cas de
            changement futur de résidence fiscale — une expatriation, notamment vers un pays dont la
            fiscalité de l'épargne est plus favorable, ou dont la convention fiscale avec la France
            traite différemment les contrats d'assurance-vie. Parce que le Luxembourg n'a lui-même
            aucune prétention fiscale sur le contrat, celui-ci « suit » sans friction fiscale
            supplémentaire le nouveau statut de résident du souscripteur : au moment du changement
            de résidence, c'est uniquement le nouveau pays d'accueil qui définira les règles
            d'imposition applicables, sans qu'une fiscalité de sortie ou une double couche
            luxembourgeoise ne vienne s'ajouter. Un contrat français, en comparaison, peut dans
            certains cas se retrouver moins bien traité par le nouveau pays de résidence, ou générer
            des complications administratives liées à sa nature spécifiquement française. C'est la
            raison pour laquelle ce type de contrat intéresse en particulier les personnes qui
            envisagent sérieusement une expatriation, ou qui cumulent déjà une activité
            professionnelle en France et une résidence ou un statut de salarié à l'étranger — des
            situations à examiner au cas par cas, tant les règles varient selon les pays concernés
            et les conventions fiscales bilatérales.
          </p>
          <div className="note">
            <p>
              Pour être limpide : tant que vous êtes résident fiscal français, ouvrir un contrat au
              Luxembourg ne change ni le taux d'imposition de vos rachats, ni les abattements dont
              vous bénéficiez, ni le régime de transmission applicable à vos bénéficiaires. Le
              bénéfice fiscal ne se matérialise qu'en cas de changement de résidence fiscale futur —
              et encore, sous réserve des règles propres au nouveau pays de résidence et de la
              convention fiscale applicable.
            </p>
          </div>

          <h2 id="supports-elargis">
            L'accès à des supports élargis : fonds internes dédiés et collectifs
          </h2>
          <p>
            Le deuxième avantage réel de l'assurance-vie luxembourgeoise se situe dans l'univers des
            supports d'investissement accessibles, à partir d'un certain niveau de versement. Les
            contrats luxembourgeois haut de gamme donnent accès à des structures que l'on ne trouve
            pas, ou rarement, sur des contrats français grand public :
          </p>
          <ul>
            <li>
              Le <strong>fonds interne dédié (FID)</strong>, une poche d'investissement sur mesure,
              construite et gérée spécifiquement pour un seul souscripteur (ou un cercle familial
              restreint), qui permet de loger une allocation personnalisée — actions en direct,
              obligations spécifiques, parfois des instruments plus sophistiqués — au sein même du
              cadre juridique de l'assurance-vie ;
            </li>
            <li>
              Le <strong>fonds d'assurance spécialisé (FAS)</strong>, un fonds interne rattaché lui
              aussi à un seul contrat, mais sans gestionnaire sous mandat : vous choisissez vous-même
              chaque ligne (titres en direct, fonds, liquidités), lors d'un versement ou d'un
              arbitrage. La réglementation luxembourgeoise ne lui impose ni condition de prime ni
              condition de fortune ; ce sont les assureurs qui fixent leurs propres minimums ;
            </li>
            <li>
              Le <strong>fonds interne collectif (FIC)</strong>, mutualisé entre plusieurs
              souscripteurs et géré par l'assureur ou par un gestionnaire qu'il désigne ; il existe
              en version grand public (catégorie N) et en versions réservées aux souscripteurs des
              catégories A à D ;
            </li>
            <li>
              Des supports en devises multiples, permettant de libeller tout ou partie du contrat
              en dollars, en francs suisses ou dans d'autres devises, un point pertinent pour des
              patrimoines internationalisés.
            </li>
          </ul>
          <p>
            Ces structures peuvent, selon les assureurs et les mandats de gestion retenus, inclure
            des classes d'actifs peu ou pas représentées dans l'assurance-vie française classique :
            fonds de capital-investissement (private equity), fonds alternatifs, titres vifs
            sélectionnés sur mesure. Certains fonds internes dédiés peuvent également intégrer une
            composante immobilière ; ce sujet mérite un traitement à part entière, que nous ne
            développons pas ici — pour une analyse dédiée à l'investissement immobilier, y compris
            en SCPI, direction <a href="https://scpirentable.fr">scpirentable.fr</a>.
          </p>
          <p>
            Cet accès élargi a cependant deux limites structurelles à connaître avant de s'enthousiasmer. La
            première est financière : la construction d'un fonds dédié a un coût de mise en place et
            de gestion qui n'est économiquement justifié qu'à partir d'un montant investi
            suffisamment élevé — en toute logique, un FID individuel n'a de sens que si l'encours
            permet d'amortir ses frais fixes de gestion sur mesure. La seconde est réglementaire :
            la liste des actifs admis et leurs limites dépendent de votre catégorie de souscripteur,
            et les assureurs y ajoutent leurs propres restrictions, en particulier sur les actifs
            peu liquides. Le choix des supports reste in fine décidé par l'assureur, pas par le
            souscripteur seul.
          </p>

          <h3>Les cinq catégories de souscripteurs, et ce qu'elles changent</h3>
          <p>
            Les règles d'investissement sont fixées par une lettre circulaire du Commissariat aux
            Assurances. La version en vigueur, la lettre circulaire 26/1, a été publiée le
            28 janvier 2026 et s'applique aux contrats conclus à partir du 1er février 2026 ; elle
            remplace la lettre circulaire 15/3, qui continue de régir les contrats plus anciens,
            sauf avenant. Elle classe chaque souscripteur dans l'une des cinq catégories ci-dessous,
            selon le montant investi auprès de l'assureur et la fortune mobilière déclarée
            (instruments financiers, dépôts bancaires et contrats d'assurance-vie, dettes déduites).
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Catégorie</th>
                  <th>Montant investi auprès de l'assureur</th>
                  <th>Fortune mobilière déclarée</th>
                  <th>Ce que cela change</th>
                </tr>
              </thead>
              <tbody>
                {CATEGORIES_CAA.map((c) => (
                  <tr key={c.nom}>
                    <td>{c.nom}</td>
                    <td>{c.prime ? `au moins ${euros(c.prime)}` : "aucun minimum réglementaire"}</td>
                    <td>{c.fortune ? `au moins ${euros(c.fortune)}` : "aucune condition"}</td>
                    <td>{c.lecture}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Deux précisions. Un contrat adossé à un fonds interne dédié suppose une prime d'au moins{" "}
            {euros(PRIME_MIN_FONDS_DEDIE)} à la souscription : c'est un plancher réglementaire, et la
            plupart des assureurs placent le leur plus haut. Ensuite, la version 2026 de la circulaire
            a élargi les possibilités des fonds internes collectifs réservés aux catégories A à D et
            autorisé, sous conditions et avec votre accord exprès, la détention en direct de certains
            produits structurés. Être classé dans une catégorie élevée donne accès à davantage
            d'actifs, donc à davantage de risques : ce classement décrit ce qui vous est permis, il
            ne dit rien de ce qui vous convient.
          </p>

          <h2 id="a-partir-de-quel-patrimoine">À partir de quel patrimoine cela devient-il pertinent ?</h2>
          <p>
            Il n'existe pas de seuil légal ni de règle universelle : le seuil minimal d'investissement
            pour accéder à un contrat luxembourgeois, et plus encore à un fonds interne dédié ou
            spécialisé, varie sensiblement selon les assureurs, les distributeurs et les évolutions
            réglementaires. Ce que l'on peut affirmer avec certitude, en revanche, c'est que ce type
            de contrat est réservé en pratique aux patrimoines financiers significatifs. En dessous
            de ce type de montant, les inconvénients l'emportent presque systématiquement sur les
            avantages : des frais d'entrée et de gestion souvent plus élevés qu'un bon contrat
            français, des démarches administratives d'ouverture et d'arbitrage généralement plus
            longues, un accès limité aux supports les plus intéressants (gestion libre restreinte,
            univers de fonds référencés plus étroit tant que le seuil des fonds dédiés n'est pas
            atteint), et surtout — nous insistons — aucun gain fiscal tant que vous restez résident
            français.
          </p>
          <p>
            La question à se poser n'est donc pas « combien faut-il pour ouvrir un contrat
            luxembourgeois ? » mais plutôt : « ma situation correspond-elle à l'un des cas où ce
            contrat apporte un avantage réel ? ». Trois profils ressortent de notre pratique :
          </p>
          <ul>
            <li>
              un patrimoine financier suffisamment important pour que le plafond du fonds de
              garantie français devienne, en proportion, peu représentatif, et où le triangle de
              sécurité prend tout son sens ;
            </li>
            <li>
              un projet d'expatriation identifié ou probable à moyen terme, pour lequel la
              neutralité fiscale luxembourgeoise facilitera la transition vers le nouveau pays de
              résidence ;
            </li>
            <li>
              un besoin avéré d'accéder à des classes d'actifs spécifiques (fonds dédiés,
              structuration sur mesure, multidevises) non disponibles dans l'assurance-vie
              française classique.
            </li>
          </ul>
          <p>
            Pour la grande majorité des épargnants qui restent résidents fiscaux français et n'ont
            pas de besoin de structuration sur mesure, un contrat français bien choisi couvrira
            l'essentiel des besoins, souvent avec une structure de frais plus légère. Nous
            détaillons les critères de choix d'un bon contrat, quel que soit le pays de
            domiciliation, dans notre comparatif{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">la meilleure assurance-vie pour préparer sa retraite</a>,
            dont le contrat luxembourgeois constitue, comme vous l'aurez compris, un cas particulier
            réservé aux patrimoines les plus importants.
          </p>

          <h2 id="comparatif">
            Quelle est la différence entre une assurance-vie luxembourgeoise, un contrat français et
            leurs variantes ?
          </h2>
          <p>
            La comparaison la plus fréquente oppose le contrat luxembourgeois au contrat français.
            Elle ne suffit pas : au moment de décider, vous hésiterez aussi entre l'assurance-vie et
            le contrat de capitalisation luxembourgeois, entre un contrat français haut de gamme et
            un contrat luxembourgeois, ou entre l'assurance-vie et un simple compte-titres. Les deux
            tableaux qui suivent traitent ces comparaisons l'une après l'autre.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Contrat français</th>
                  <th>Contrat luxembourgeois</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sécurité des actifs</td>
                  <td>
                    Fonds de garantie des assurances de personnes, protection plafonnée par
                    assureur et par assuré
                  </td>
                  <td>
                    Triangle de sécurité : ségrégation intégrale des actifs, super-privilège des
                    souscripteurs, sans plafond de protection
                  </td>
                </tr>
                <tr>
                  <td>Fiscalité pour un résident fiscal français</td>
                  <td>
                    Régime du Code général des impôts : PFU {pct(FISCALITE.pfuIR)}, taux réduit{" "}
                    {pct(FISCALITE.avTauxReduitApres8Ans)} après 8 ans, abattements annuels et de
                    transmission usuels
                  </td>
                  <td>
                    Strictement identique — mêmes taux, mêmes abattements ; la neutralité fiscale
                    luxembourgeoise ne s'exprime qu'en cas de changement futur de résidence fiscale
                  </td>
                </tr>
                <tr>
                  <td>Univers de supports</td>
                  <td>
                    Fonds en euros, unités de compte, gestion pilotée ; univers large mais
                    standardisé
                  </td>
                  <td>
                    Univers identique, plus fonds internes dédiés (FID) et fonds d'assurance
                    spécialisés (FAS), multidevises, à partir d'un montant significatif
                  </td>
                </tr>
                <tr>
                  <td>Seuil d'accès</td>
                  <td>Ouvert à partir de montants modestes, y compris en gestion libre complète</td>
                  <td>
                    Réservé en pratique aux patrimoines financiers significatifs, le seuil variant
                    selon les assureurs — accès aux fonds dédiés ou spécialisés à un seuil plus
                    élevé encore
                  </td>
                </tr>
                <tr>
                  <td>Démarches et délais</td>
                  <td>Souscription et arbitrages généralement rapides, souvent en ligne</td>
                  <td>Ouverture et mouvements généralement plus longs et plus formalisés</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les performances passées des supports d'investissement, quel que soit le pays de
            domiciliation du contrat, ne préjugent jamais des performances futures.
          </p>

          <h3>Assurance-vie luxembourgeoise, contrat de capitalisation, contrat français haut de gamme, compte-titres</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Assurance-vie luxembourgeoise</th>
                  <th>Contrat de capitalisation luxembourgeois</th>
                  <th>Assurance-vie française haut de gamme</th>
                  <th>Compte-titres en banque privée</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Protection en cas de défaillance</td>
                  <td>Triangle de sécurité et super-privilège, sans plafond</td>
                  <td>Identique à l'assurance-vie luxembourgeoise</td>
                  <td>Fonds de garantie : {euros(fgap)} par assuré et par assureur</td>
                  <td>Titres conservés à votre nom ; garantie des titres plafonnée en cas de défaillance du teneur de compte</td>
                </tr>
                <tr>
                  <td>Fiscalité des gains (résident français)</td>
                  <td>Régime de l'assurance-vie, imposition lors des rachats seulement</td>
                  <td>Régime identique pour les rachats</td>
                  <td>Régime de l'assurance-vie</td>
                  <td>Imposition chaque année des dividendes, coupons et plus-values réalisées</td>
                </tr>
                <tr>
                  <td>Transmission</td>
                  <td>Clause bénéficiaire, régime propre à l'assurance-vie (CGI, art. 990 I et 757 B)</td>
                  <td>Pas de clause bénéficiaire : le contrat entre dans la succession, mais peut être donné ou démembré sans perdre son antériorité</td>
                  <td>Clause bénéficiaire, même régime</td>
                  <td>Entre dans la succession ; les plus-values latentes sont effacées au décès</td>
                </tr>
                <tr>
                  <td>Souscripteur possible</td>
                  <td>Personne physique</td>
                  <td>Personne physique ou, sous conditions, personne morale (société patrimoniale)</td>
                  <td>Personne physique</td>
                  <td>Personne physique ou morale</td>
                </tr>
                <tr>
                  <td>Supports</td>
                  <td>Fonds externes, fonds internes collectifs, fonds d'assurance spécialisé, fonds dédié, plusieurs devises</td>
                  <td>Identiques</td>
                  <td>Fonds en euros, unités de compte, parfois titres vifs et gestion sous mandat ; euro uniquement</td>
                  <td>Tous les titres cotés, sans filtre de l'assureur</td>
                </tr>
                <tr>
                  <td>Formalités pour un résident français</td>
                  <td>Déclaration annuelle du contrat (formulaire {V4_AVLUX.formulaireDeclaration})</td>
                  <td>Même déclaration annuelle</td>
                  <td>Aucune déclaration particulière</td>
                  <td>Aucune si le compte est tenu en France</td>
                </tr>
                <tr>
                  <td>Usage le plus courant</td>
                  <td>Patrimoine financier important, mobilité internationale, transmission</td>
                  <td>Trésorerie longue d'une société patrimoniale, donation ou démembrement préparé</td>
                  <td>Patrimoine important sans besoin international</td>
                  <td>Gestion de titres en direct, sans enveloppe</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ce tableau est une grille de lecture générale, pas une recommandation. Le traitement
            fiscal d'un contrat de capitalisation détenu par une société, en particulier, obéit à
            des règles propres qu'il faut examiner avec votre expert-comptable.
          </p>
          <p>
            Reste une variante interne au contrat luxembourgeois lui-même : le même contrat peut
            loger des fonds externes (ceux que vous trouveriez dans un contrat français), un fonds
            interne collectif, un fonds d'assurance spécialisé où vous choisissez vos lignes, et un
            ou plusieurs fonds dédiés confiés à un gestionnaire. La gestion sous mandat en fonds
            dédié est la formule la plus personnalisée et la plus chère ; la gestion libre en fonds
            externes est la plus simple et la moins coûteuse. Sur ce point, le raisonnement est le
            même que pour un contrat français : voir{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>.
          </p>

          <p>
            Pour savoir par qui passer et comment l'intermédiaire est rémunéré, lisez notre guide{" "}
            <a href="/guide/choisir-intermediaire-assurance-vie-luxembourgeoise">assurance-vie luxembourgeoise : par qui passer, quel coût ?</a>
          </p>

          <h2 id="comment-choisir">Comment choisir une assurance-vie luxembourgeoise ?</h2>
          <p>
            On ne choisit pas un contrat luxembourgeois comme un contrat en ligne français, en
            comparant deux grilles tarifaires publiques. Les conditions se négocient, les offres ne
            se présentent jamais de la même façon, et une partie de ce qui compte (le dépositaire,
            la qualité du suivi fiscal, la possibilité d'adapter le contrat si vous déménagez) ne
            figure dans aucune plaquette. Nous regardons les critères suivants, par ordre
            d'importance.
          </p>
          <ol>
            <li>
              <strong>La raison de souscrire.</strong> Protection d'un capital important, départ à
              l'étranger probable, besoin de gestion sur mesure ou de devises : il faut pouvoir
              nommer au moins l'une de ces raisons. Si aucune ne s'applique à vous, le meilleur
              contrat luxembourgeois reste un mauvais choix, et la suite de la liste est sans objet.
            </li>
            <li>
              <strong>La solidité de l'assureur et de son groupe.</strong> Le triangle de sécurité
              organise ce qui se passe en cas de défaillance ; mieux vaut ne jamais avoir à s'en
              servir. Regardez l'actionnaire, l'ancienneté de la compagnie sur le marché français,
              et son ratio de solvabilité, publié chaque année dans son rapport sur la solvabilité
              et la situation financière.
            </li>
            <li>
              <strong>La banque dépositaire.</strong> Demandez son nom, si vous pouvez la choisir
              (c'est souvent possible pour un fonds dédié), et comment sont traitées les liquidités :
              des espèces déposées en banque restent exposées à la défaillance de cette banque, à la
              différence des titres, qui sont conservés séparément.
            </li>
            <li>
              <strong>Le coût total, par écrit.</strong> Frais sur versement, frais de gestion du
              contrat, frais de mandat, frais des supports, frais de dépositaire et de transaction,
              rémunération de l'intermédiaire : un seul chiffre compte, leur somme annuelle rapportée
              à votre encours. Nous y revenons plus bas avec un exemple.
            </li>
            <li>
              <strong>Les supports dont vous avez réellement besoin.</strong> Un contrat qui donne
              accès au capital-investissement, aux produits structurés et à douze devises ne vous
              sert à rien si votre allocation tient en quelques fonds indiciels. Vérifiez aussi les
              conditions d'accès au fonds en euros, s'il y en a un : il est souvent réservé à une
              fraction du contrat et conditionné à une part minimale d'unités de compte.
            </li>
            <li>
              <strong>Le mode de gestion et la liberté d'en changer.</strong> Gestion libre, mandat
              confié à une société de gestion, ou les deux dans le même contrat. Demandez si vous
              pouvez changer de gestionnaire ou de banque dépositaire en cours de vie du contrat
              sans le racheter, donc sans conséquence fiscale.
            </li>
            <li>
              <strong>Le service à un résident français.</strong> Documentation contractuelle en
              français, contrat soumis au droit français du contrat d'assurance, relevé fiscal
              annuel exploitable pour votre déclaration de revenus, indication claire de qui verse
              l'acompte d'impôt et les prélèvements sociaux lors d'un rachat, délais d'arbitrage et
              de rachat, accès en ligne.
            </li>
            <li>
              <strong>L'adaptation du contrat si vous changez de pays.</strong> C'est l'argument de
              la mobilité internationale : il ne vaut que si l'assureur sait effectivement adapter
              le contrat au droit du pays où vous comptez vivre. Posez la question pays par pays,
              et demandez une réponse écrite.
            </li>
            <li>
              <strong>L'intermédiaire.</strong> Immatriculation à l'Orias, mode de rémunération,
              nombre d'assureurs réellement comparés. Notre guide{" "}
              <a href="/guide/choisir-intermediaire-assurance-vie-luxembourgeoise">
                assurance-vie luxembourgeoise : par qui passer, quel coût ?
              </a>{" "}
              détaille ce point, avec les dix questions à poser.
            </li>
          </ol>

          <h3>La liste de contrôle avant de signer</h3>
          <ul>
            <li>Je sais dire en une phrase pourquoi ce contrat, plutôt qu'un contrat français.</li>
            <li>J'ai le nom de l'assureur, de son actionnaire et de la banque dépositaire.</li>
            <li>J'ai reçu au moins deux propositions, chiffrées sur le même montant et les mêmes supports.</li>
            <li>Le coût annuel total figure par écrit, rémunération de l'intermédiaire comprise.</li>
            <li>Je connais ma catégorie de souscripteur (N, A, B, C ou D) et ce qu'elle autorise.</li>
            <li>Je sais ce que contient le fonds en euros éventuel, et qui le réassure.</li>
            <li>Je sais qui verse l'impôt et les prélèvements sociaux en cas de rachat.</li>
            <li>La clause bénéficiaire est rédigée, et relue.</li>
            <li>J'ai noté la déclaration annuelle du contrat (formulaire {V4_AVLUX.formulaireDeclaration}) dans mon calendrier fiscal.</li>
            <li>J'ai repéré le délai de renonciation de {renonciation} jours et le modèle de lettre dans le dossier.</li>
          </ul>

          <h3>Les pièges les plus fréquents</h3>
          <ul>
            <li>
              <strong>Souscrire pour l'impôt.</strong> Nous l'avons dit : pour un résident français,
              il n'y a rien à gagner.
            </li>
            <li>
              <strong>Racheter un vieux contrat français pour financer le nouveau.</strong> Vous
              perdez l'antériorité fiscale acquise et, souvent, un régime de transmission plus
              favorable attaché aux versements anciens. Calculez d'abord ce que coûte le rachat.
            </li>
            <li>
              <strong>Croire que la protection couvre la baisse des marchés.</strong> Le
              super-privilège protège contre la défaillance de l'assureur, pas contre la perte de
              valeur d'un support.
            </li>
            <li>
              <strong>Payer une gestion sur mesure pour une allocation standard.</strong> Un fonds
              dédié rempli de fonds indiciels coûte le prix du sur-mesure pour un résultat de série.
            </li>
            <li>
              <strong>Loger des actifs peu liquides sans mesurer la sortie.</strong> Un rachat peut
              être retardé, ou réglé en titres plutôt qu'en espèces, si le support ne peut pas être
              vendu.
            </li>
            <li>
              <strong>Oublier la déclaration annuelle.</strong> L'amende s'applique par contrat non
              déclaré (CGI, art. 1766), même si vous n'avez fait aucun rachat.
            </li>
          </ul>

          <h2 id="meilleure">Quelle est la meilleure assurance-vie luxembourgeoise ?</h2>
          <p>
            Il n'y en a pas une, et tout classement qui prétend le contraire mérite la méfiance.
            Trois raisons à cela. Les tarifs ne sont pas publics et se négocient selon le montant :
            deux clients du même contrat ne paient pas la même chose. Les contrats sont en grande
            partie des structures vides, que l'on remplit avec un dépositaire, un gestionnaire et
            des supports choisis au cas par cas : on compare donc des assemblages, pas des produits.
            Enfin, un palmarès publié par un distributeur porte par construction sur les contrats
            qu'il distribue. Nous sommes dans le même cas, et c'est la raison pour laquelle nous ne
            publions pas de classement.
          </p>
          <p>
            La bonne question est : le meilleur contrat pour quel usage ? Le tableau ci-dessous donne
            des repères par profil. Ce sont des situations types, pas des recommandations
            personnelles ; les montants indiquent un ordre de grandeur du patrimoine financier.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Votre situation</th>
                  <th>Ce qui compte le plus</th>
                  <th>La formule que l'on regarde en général</th>
                  <th>Le point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Résident français, moins de {euros(250000)} à placer, aucun projet de départ</td>
                  <td>Les frais et la simplicité</td>
                  <td>Un ou deux bons contrats français ; le contrat luxembourgeois ne se justifie presque jamais</td>
                  <td>Ne pas payer des frais et des formalités pour un avantage que vous n'utiliserez pas</td>
                </tr>
                <tr>
                  <td>Résident français, {euros(250000)} à {euros(1000000)}, souci de protection</td>
                  <td>La solidité de l'assureur, le dépositaire, le coût total</td>
                  <td>Contrat luxembourgeois en gestion libre sur fonds externes, ou répartition entre plusieurs assureurs français</td>
                  <td>Comparer honnêtement les deux solutions : la seconde est souvent moins chère</td>
                </tr>
                <tr>
                  <td>Plus de {euros(1000000)}, besoin de gestion sur mesure</td>
                  <td>Le choix du gestionnaire, la liberté d'en changer, les frais négociés</td>
                  <td>Fonds interne dédié confié à une société de gestion, parfois plusieurs</td>
                  <td>Le cumul des couches de frais ; la part d'actifs peu liquides</td>
                </tr>
                <tr>
                  <td>Départ à l'étranger envisagé, y compris pour la retraite</td>
                  <td>L'adaptation du contrat au pays d'accueil, les devises</td>
                  <td>Contrat d'un assureur habitué au pays visé, souscrit avant le départ</td>
                  <td>La fiscalité du pays d'accueil et la convention fiscale décident de tout : à faire vérifier avant de partir</td>
                </tr>
                <tr>
                  <td>Retour en France après une expatriation</td>
                  <td>La continuité du contrat existant</td>
                  <td>Conserver le contrat luxembourgeois ouvert à l'étranger, le faire adapter au droit français</td>
                  <td>Les obligations déclaratives commencent dès le retour</td>
                </tr>
                <tr>
                  <td>Dirigeant qui vient de céder son entreprise</td>
                  <td>La justification de l'origine des fonds, le calendrier, la structure de détention</td>
                  <td>Assurance-vie à titre personnel ; contrat de capitalisation si les fonds sont logés dans une société</td>
                  <td>Ne pas tout investir d'un coup sous la pression du calendrier ; coordonner avec l'expert-comptable et le notaire</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Si l'on devait malgré tout classer des propositions concurrentes, voici l'ordre des
            critères que nous appliquerions : l'adéquation au besoin d'abord, le coût annuel total
            ensuite, puis la solidité de l'assureur et du dépositaire, enfin la qualité du service
            à un résident français. Le rendement passé d'un mandat de gestion vient en dernier : il
            ne dit rien de l'avenir, et il se compare mal d'un profil de risque à l'autre. Pour le
            raisonnement équivalent sur les contrats français, voir{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">
              quelle est la meilleure assurance-vie pour la retraite
            </a>.
          </p>

          <h2 id="cout">Combien coûte une assurance-vie luxembourgeoise ?</h2>
          <p>
            Plus cher qu'un contrat en ligne français, dans la plupart des cas, et parfois beaucoup
            plus cher quand on ajoute un mandat de gestion. Les grilles n'étant pas publiques, nous
            ne citons aucun tarif d'assureur. L'exemple qui suit repose sur des{" "}
            <strong>grilles fictives</strong>, choisies pour la démonstration : {euros(EX.capital)}{" "}
            versés en une fois, conservés {EX.duree} ans, avec un encours supposé constant, sans
            rendement, pour isoler l'effet des frais.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste (hypothèses fictives)</th>
                  <th>Contrat luxembourgeois, gestion libre</th>
                  <th>Contrat luxembourgeois, fonds dédié sous mandat</th>
                  <th>Contrat français en ligne (pour comparaison)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais sur versement</td>
                  <td>{pct(EX.luxLibre.entree)}, soit {euros(entreeEur(EX.luxLibre))}</td>
                  <td>{pct(EX.luxDedie.entree)}, soit {euros(entreeEur(EX.luxDedie))}</td>
                  <td>{pct(EX.frLigne.entree)}, soit {euros(entreeEur(EX.frLigne))}</td>
                </tr>
                <tr>
                  <td>Frais de gestion du contrat</td>
                  <td>{pct(EX.luxLibre.contrat)} par an</td>
                  <td>{pct(EX.luxDedie.contrat)} par an</td>
                  <td>{pct(EX.frLigne.contrat)} par an</td>
                </tr>
                <tr>
                  <td>Frais de mandat de gestion</td>
                  <td>aucun</td>
                  <td>{pct(EX.luxDedie.mandat)} par an</td>
                  <td>aucun</td>
                </tr>
                <tr>
                  <td>Frais courants des supports</td>
                  <td>{pct(EX.luxLibre.supports)} par an</td>
                  <td>{pct(EX.luxDedie.supports)} par an</td>
                  <td>{pct(EX.frLigne.supports)} par an</td>
                </tr>
                <tr>
                  <td>Frais de dépositaire et de transaction</td>
                  <td>{pct(EX.luxLibre.depositaire)} par an</td>
                  <td>{pct(EX.luxDedie.depositaire)} par an</td>
                  <td>inclus</td>
                </tr>
                <tr>
                  <td>Total annuel</td>
                  <td>{pct(annuelPct(EX.luxLibre))}, soit {euros(annuelEur(EX.luxLibre))} par an</td>
                  <td>{pct(annuelPct(EX.luxDedie))}, soit {euros(annuelEur(EX.luxDedie))} par an</td>
                  <td>{pct(annuelPct(EX.frLigne))}, soit {euros(annuelEur(EX.frLigne))} par an</td>
                </tr>
                <tr>
                  <td>Total sur {EX.duree} ans</td>
                  <td>{euros(totalEur(EX.luxLibre))}</td>
                  <td>{euros(totalEur(EX.luxDedie))}</td>
                  <td>{euros(totalEur(EX.frLigne))}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Dans cet exemple, l'écart entre la gestion libre luxembourgeoise et le contrat français
            en ligne est faible ({euros(totalEur(EX.luxLibre) - totalEur(EX.frLigne))} sur {EX.duree}{" "}
            ans) : à ce niveau de frais, la protection renforcée ne coûte presque rien. Le fonds
            dédié sous mandat, lui, coûte {euros(totalEur(EX.luxDedie) - totalEur(EX.luxLibre))} de
            plus que la gestion libre sur la même durée. Ce n'est pas le Luxembourg qui coûte cher,
            c'est la gestion déléguée et l'empilement des couches. Ces chiffres ne décrivent aucune
            offre réelle ; ils montrent quelles lignes demander, et dans quel ordre de grandeur
            elles pèsent. Pour mesurer l'effet d'un point de frais sur une longue durée, voir{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">
              l'effet des frais de gestion sur vingt ans
            </a>{" "}
            ; pour la rémunération de l'intermédiaire, voir{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">
              combien coûte un conseiller en gestion de patrimoine
            </a>.
          </p>
          <p>
            D'autres coûts ne figurent dans aucune grille : les frais de change si vous investissez
            dans une autre devise, les frais de structuration de certains fonds non cotés, et le
            temps que demandent un dossier d'ouverture plus lourd et une déclaration annuelle de
            plus.
          </p>

          <h2 id="risques">Quels sont les risques d'une assurance-vie luxembourgeoise ?</h2>
          <p>
            Le cadre luxembourgeois réduit un risque précis, celui de la défaillance de l'assureur.
            Il laisse entiers tous les autres, et il en ajoute quelques-uns.
          </p>
          <ul>
            <li>
              <strong>Le risque de marché.</strong> Les supports en unités de compte peuvent perdre
              de la valeur ; le capital n'est pas garanti. C'est le premier risque, et de loin.
            </li>
            <li>
              <strong>Le risque de liquidité.</strong> Capital-investissement, dette privée,
              immobilier non coté, certains produits structurés : ces actifs ne se vendent pas en un
              jour. La réglementation impose à l'assureur de vous en informer ; lisez la notice.
            </li>
            <li>
              <strong>Le risque de change.</strong> Un contrat ou un support libellé en dollars ou
              en francs suisses varie avec la devise, à la hausse comme à la baisse, pour quelqu'un
              qui dépensera en euros à la retraite.
            </li>
            <li>
              <strong>Le risque sur le dépositaire.</strong> Les titres sont conservés séparément ;
              les liquidités déposées en banque, elles, restent exposées à la défaillance de cette
              banque.
            </li>
            <li>
              <strong>Le risque propre au fonds en euros.</strong> Lorsqu'il est réassuré auprès
              d'un assureur français, il dépend de la solidité de ce dernier et des règles
              françaises, y compris les mesures de limitation temporaire des rachats.
            </li>
            <li>
              <strong>Le risque fiscal et réglementaire.</strong> La fiscalité de l'assurance-vie
              peut changer en France ; les règles d'investissement luxembourgeoises viennent de
              changer en 2026. Voir{" "}
              <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">
                les risques fiscaux et réglementaires de l'épargne
              </a>.
            </li>
            <li>
              <strong>Le risque déclaratif.</strong> Un oubli de déclaration du contrat expose à une
              amende, et à des pénalités si des gains n'ont pas été déclarés.
            </li>
            <li>
              <strong>Le risque de dépendance.</strong> Contrat négocié, mandat, dépositaire : si
              votre intermédiaire cesse son activité, il faut en désigner un autre. Le contrat
              continue, mais le suivi se complique.
            </li>
          </ul>
          <p>
            Pour l'inventaire complet des risques communs à tous les contrats, voir{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
          </p>

          <h2 id="alternatives">Quelles sont les alternatives à l'assurance-vie luxembourgeoise ?</h2>
          <p>
            Avant de signer, il faut avoir regardé ce que l'on obtiendrait autrement. Chacune des
            solutions ci-dessous répond à une partie des besoins que l'on prête au contrat
            luxembourgeois, souvent pour moins cher.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Solution</th>
                  <th>Ce qu'elle apporte</th>
                  <th>Ses limites</th>
                  <th>À envisager si</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Répartir son épargne entre plusieurs assureurs français</td>
                  <td>La garantie de {euros(fgap)} s'applique par assuré et par assureur : la multiplier augmente la part couverte ; frais bas, aucune formalité à l'étranger</td>
                  <td>Garantie plafonnée ; plusieurs contrats à suivre ; devient peu praticable pour un capital très élevé</td>
                  <td>Votre seul motif est la protection, pour un capital de quelques centaines de milliers d'euros</td>
                </tr>
                <tr>
                  <td>Une assurance-vie française haut de gamme</td>
                  <td>Titres vifs, gestion sous mandat, parfois capital-investissement, sans déclaration particulière</td>
                  <td>Pas de triangle de sécurité, euro uniquement, contrat pensé pour un résident français</td>
                  <td>Vous cherchez la gestion sur mesure, pas la protection ni la mobilité</td>
                </tr>
                <tr>
                  <td>Un contrat de capitalisation, français ou luxembourgeois</td>
                  <td>Même fiscalité des rachats ; peut être donné ou démembré ; accessible à certaines sociétés</td>
                  <td>Pas de clause bénéficiaire : il entre dans la succession</td>
                  <td>Vous préparez une donation, ou vous placez la trésorerie d'une société patrimoniale</td>
                </tr>
                <tr>
                  <td>Un compte-titres ou un plan d'épargne en actions (PEA)</td>
                  <td>Vous êtes propriétaire des titres ; frais souvent plus bas ; choix de titres très large</td>
                  <td>Fiscalité annuelle pour le compte-titres ; versements plafonnés et actions européennes pour le PEA ; pas de clause bénéficiaire</td>
                  <td>Vous gérez vous-même et la transmission n'est pas votre priorité</td>
                </tr>
                <tr>
                  <td>Un plan d'épargne retraite (PER)</td>
                  <td>Versements déductibles du revenu imposable, dans la limite d'un plafond</td>
                  <td>Épargne bloquée jusqu'à la retraite, sauf cas prévus par la loi ; fiscalité à la sortie</td>
                  <td>Vous êtes fortement imposé et l'objectif est la retraite, pas la disponibilité</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces solutions se combinent plus souvent qu'elles ne s'excluent. Un patrimoine financier
            important se répartit couramment entre un contrat luxembourgeois pour la part la plus
            élevée, un ou deux contrats français anciens que l'on conserve pour leur antériorité, un
            PEA et un PER. Pour approfondir :{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">
              répartir son assurance-vie entre plusieurs contrats
            </a>,{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">
              la garantie en cas de faillite d'un assureur
            </a>,{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a> et{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>.
          </p>

          <h3>Dans quels cas vaut-il mieux ne pas souscrire ?</h3>
          <ul>
            <li>Votre motivation principale est de payer moins d'impôts en restant résident français.</li>
            <li>Le montant à placer est inférieur aux minimums pratiqués, ou vous devriez pour l'atteindre racheter un contrat français ancien.</li>
            <li>Vous aurez besoin de cet argent dans les deux ou trois ans : les frais d'entrée et le temps de mise en place ne seront pas amortis.</li>
            <li>Vous ne voulez pas d'une obligation déclarative supplémentaire chaque année.</li>
            <li>Votre allocation tient en quelques fonds indiciels et un fonds en euros : un contrat français en ligne fait la même chose pour moins cher.</li>
            <li>Personne ne peut vous donner par écrit le coût annuel total de la proposition.</li>
          </ul>

          <h2 id="solutions">Quelles sont les solutions du marché, et comment souscrire ?</h2>
          <h3>Qui propose ces contrats ?</h3>
          <p>
            Du côté des assureurs, on trouve deux familles : les filiales luxembourgeoises de grands
            groupes d'assurance ou de banque, français et européens, et des compagnies
            indépendantes spécialisées dans la clientèle internationale. Toutes sont agréées et
            contrôlées par le Commissariat aux Assurances, et vendent en France en libre prestation
            de services. Du côté de la distribution, quatre types d'acteurs :
          </p>
          <ul>
            <li>
              <strong>Les banques privées</strong>, qui proposent en général le contrat de l'assureur
              de leur groupe ou d'un petit nombre de partenaires, avec leur propre gestion sous
              mandat ;
            </li>
            <li>
              <strong>Les cabinets de courtage et de gestion de patrimoine</strong>, qui travaillent
              avec plusieurs assureurs et laissent le choix du gestionnaire et du dépositaire ;
            </li>
            <li>
              <strong>Les family offices</strong>, pour les patrimoines les plus élevés, souvent
              rémunérés par honoraires ;
            </li>
            <li>
              <strong>Quelques plateformes en ligne spécialisées</strong>, avec des minimums plus
              bas et une gestion libre ou pilotée standardisée.
            </li>
          </ul>
          <p>
            Aucun de ces canaux n'est meilleur par nature. Ce qui les distingue, c'est le nombre
            d'assureurs comparés, la façon dont l'intermédiaire est payé et ce que cela vous coûte :
            le comparatif détaillé se trouve dans{" "}
            <a href="/guide/choisir-intermediaire-assurance-vie-luxembourgeoise">
              par qui passer, quel coût
            </a>.
          </p>

          <h3>Les étapes, les documents et les délais</h3>
          <ol>
            <li>
              <strong>Poser le besoin par écrit</strong> : montant, horizon, raison de choisir le
              Luxembourg, projets de mobilité, objectifs de transmission.
            </li>
            <li>
              <strong>Obtenir deux ou trois propositions comparables</strong>, sur le même montant,
              avec le coût annuel total et le nom du dépositaire.
            </li>
            <li>
              <strong>Constituer le dossier</strong> : pièce d'identité, justificatif de domicile,
              questionnaire patrimonial et profil d'investisseur, auto-certification de résidence
              fiscale, relevé d'identité bancaire d'un compte à votre nom, et surtout justificatifs
              de l'origine des fonds (acte de cession, attestation notariale, relevés). Sur ce
              dernier point, les assureurs luxembourgeois sont plus exigeants que la plupart des
              assureurs français.
            </li>
            <li>
              <strong>Signer et verser</strong>, le plus souvent à distance, par virement depuis un
              compte à votre nom.
            </li>
            <li>
              <strong>Rédiger la clause bénéficiaire</strong> : voir{" "}
              <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">
                comment rédiger sa clause bénéficiaire
              </a>.
            </li>
            <li>
              <strong>Déclarer le contrat</strong> avec la déclaration de revenus de l'année de
              souscription, puis chaque année tant qu'il est ouvert (formulaire{" "}
              {V4_AVLUX.formulaireDeclaration}).
            </li>
          </ol>
          <p>
            Comptez en général plusieurs semaines entre le premier échange et l'investissement
            effectif ; un dossier d'origine des fonds incomplet est la première cause de retard.
            Après la signature, vous disposez du délai de renonciation prévu par le Code des
            assurances (art. L132-5-1) : {renonciation} jours calendaires à compter du moment où vous
            êtes informé que le contrat est conclu, pour revenir sur votre décision et récupérer
            l'intégralité de votre versement, par lettre recommandée. Le détail de chaque étape, la
            déclaration fiscale pas à pas et une liste de contrôle se trouvent dans notre guide{" "}
            <a href="/guide/ouvrir-assurance-vie-luxembourgeoise-etapes">
              ouvrir une assurance-vie luxembourgeoise, étape par étape
            </a>.
          </p>

          <h3>À qui demander un avis, et comment sommes-nous rémunérés ?</h3>
          <p>
            Trois réflexes valent pour tout interlocuteur. Vérifiez son immatriculation sur le
            registre de l'Orias. Demandez-lui par écrit comment il est rémunéré. Et demandez-lui
            dans quels cas il déconseille le contrat luxembourgeois : quelqu'un qui n'en trouve
            aucun ne vous conseille pas, il vend.
          </p>
          <p>
            Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à
            l'Orias sous le n° 25005915. Nous pouvons être rémunérés lorsqu'un contrat est souscrit
            par notre intermédiaire : nous sommes donc juge et partie, et vous devez lire ce guide
            en le sachant. Notre façon de travailler et d'être rémunérés est décrite sur la page{" "}
            <a href="/comment-nous-travaillons">comment nous travaillons</a>. Si vous souhaitez un
            premier avis sur votre situation, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a> permet de faire le point en
            quelques minutes, et la page <a href="/contact">contact</a> de demander un rendez-vous.
            Il arrive souvent que la conclusion de ce premier échange soit qu'un contrat français
            suffit.
          </p>

          <h2 id="retraite">Comment utiliser un contrat luxembourgeois pour sa retraite ?</h2>
          <p>
            Comme n'importe quelle assurance-vie, en deux temps. Pendant la vie active, le contrat
            capitalise : les gains ne sont pas imposés tant qu'ils restent dans le contrat. À la
            retraite, il sert de réserve dans laquelle on puise par rachats partiels, ponctuels ou
            programmés. Chaque rachat n'est imposé que sur la part de gains qu'il contient ; après{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans, l'abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} ou {euros(FISCALITE.avAbattementAnnuelCouple)}{" "}
            s'applique, et le taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} vaut pour les
            gains correspondant aux {euros(AV_RACHAT.seuilPrimesTauxReduit)} premiers euros de
            versements, tous contrats confondus ; au-delà, le taux est de {pct(FISCALITE.pfuIR)}.
            Avec les montants habituellement logés dans un contrat luxembourgeois, ce seuil est
            vite dépassé : il faut en tenir compte dans le calcul du revenu net.
          </p>
          <p>
            Trois particularités intéressent le futur retraité. La première : si vous envisagez de
            passer votre retraite hors de France, le contrat vous suit, et c'est la fiscalité de
            votre nouveau pays de résidence qui s'appliquera aux rachats, sous réserve de la
            convention fiscale. À préparer plusieurs années à l'avance, avec notre guide{" "}
            <a href="/guide/retraite-a-l-etranger-pension-impot-demarches">
              prendre sa retraite à l'étranger
            </a>. La deuxième : la possibilité de détenir plusieurs devises a un sens si une partie
            de vos dépenses futures se fera dans une autre monnaie. La troisième : pour la
            transmission, l'abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)}{" "}
            par bénéficiaire ne concerne que les sommes versées avant 70 ans ; après, c'est un
            abattement global de {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} sur les
            versements qui s'applique, comme pour un contrat français (voir{" "}
            <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">
              l'assurance-vie après 70 ans
            </a>).
          </p>
          <p>
            Pour organiser les retraits :{" "}
            <a href="/guide/rachats-programmes-assurance-vie-retraite">
              les rachats programmés à la retraite
            </a>{" "}
            et{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">
              l'imposition d'un rachat partiel
            </a>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>L'assurance-vie luxembourgeoise permet-elle de payer moins d'impôts en France ?</h3>
          <p>
            Non. Tant que vous êtes résident fiscal français, la fiscalité applicable à un contrat
            luxembourgeois est rigoureusement identique à celle d'un contrat français : mêmes
            taux, mêmes abattements, mêmes règles de transmission. La neutralité fiscale
            luxembourgeoise ne devient un avantage que si vous changez de résidence fiscale.
          </p>

          <h3>Le triangle de sécurité rend-il un contrat luxembourgeois totalement sans risque ?</h3>
          <p>
            Non. Il renforce la protection de vos actifs en cas de défaillance de l'assureur, mais
            vous restez titulaire d'une créance envers l'assureur, pas propriétaire direct des
            actifs sous-jacents. Le risque de marché sur les supports en unités de compte demeure
            entier, et les performances passées ne préjugent pas des performances futures.
          </p>

          <h3>Un contrat luxembourgeois protège-t-il contre la loi Sapin 2 ?</h3>
          <p>
            Pas nécessairement. Une partie significative des fonds en euros proposés par des
            assureurs luxembourgeois est réassurée auprès d'acteurs français, et peut donc rester
            soumise aux mêmes mécanismes de limitation temporaire des rachats en cas de crise
            systémique qu'un contrat français. Ouvrir un contrat au Luxembourg dans le seul but de
            contourner ce dispositif repose sur une hypothèse fragile.
          </p>

          <h3>Peut-on loger toutes les classes d'actifs dans un contrat luxembourgeois ?</h3>
          <p>
            Non. Les assureurs luxembourgeois resserrent progressivement la liste des actifs
            éligibles et excluent notamment certains actifs jugés trop illiquides. Le choix final
            des supports reste décidé par l'assureur, dans le cadre de son propre contrôle des
            risques.
          </p>

          <h3>Faut-il un montant minimum pour ouvrir une assurance-vie luxembourgeoise ?</h3>
          <p>
            Il n'existe pas de seuil réglementaire fixe : le montant minimal exigé varie selon les
            assureurs et les distributeurs, et évolue dans le temps. Ce qui est certain, c'est que
            ce type de contrat n'a d'intérêt économique réel qu'à partir d'un patrimoine financier
            significatif ; en dessous, les frais et contraintes l'emportent généralement sur les
            bénéfices.
          </p>

          <h3>Un contrat luxembourgeois est-il utile si je n'envisage pas de m'expatrier ?</h3>
          <p>
            Il peut rester pertinent pour le triangle de sécurité ou pour l'accès à des supports
            élargis, mais uniquement à partir d'un patrimoine suffisamment important pour justifier
            ces atouts. Sans projet de mobilité internationale ni besoin de structuration sur
            mesure, un bon contrat français reste, dans la plupart des cas que nous observons, la
            solution la plus simple et la plus économique.
          </p>

          <h3>Peut-on transférer un contrat français vers un contrat luxembourgeois ?</h3>
          <p>
            Non, il n'existe pas de mécanisme de transfert conservant l'antériorité fiscale entre un
            contrat français et un contrat luxembourgeois : ce sont deux contrats juridiquement
            distincts. Ouvrir un contrat luxembourgeois signifie souscrire un nouveau contrat, avec
            une nouvelle antériorité fiscale qui recommence à courir, ce qui doit être mis en
            balance avec l'antériorité éventuellement déjà acquise sur un contrat français existant.
          </p>

          <h3>Faut-il être accompagné pour ouvrir ce type de contrat ?</h3>
          <p>
            En pratique, oui, presque systématiquement. La sélection de l'assureur, la structuration
            d'un fonds dédié le cas échéant, et surtout l'analyse de votre situation fiscale
            personnelle (résidence actuelle, projet de mobilité, situation familiale) demandent une
            expertise que peu d'épargnants maîtrisent seuls. Nous détaillons plus largement ce qu'un
            accompagnement change concrètement dans notre guide{" "}
            <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">
              faut-il un conseiller ou peut-on tout gérer seul
            </a>.
          </p>

          <h3>Quelle est la meilleure assurance-vie luxembourgeoise en 2026 ?</h3>
          <p>
            Aucun contrat n'est le meilleur pour tout le monde. Les tarifs se négocient, et un même
            contrat change du tout au tout selon le dépositaire, le gestionnaire et les supports
            retenus. Classez les propositions que vous recevez selon l'adéquation à votre besoin, le
            coût annuel total, la solidité de l'assureur et du dépositaire, puis la qualité du
            service.
          </p>

          <h3>Quel est le montant minimum pour un fonds interne dédié ?</h3>
          <p>
            La réglementation luxembourgeoise exige une prime d'au moins{" "}
            {euros(PRIME_MIN_FONDS_DEDIE)} à la souscription pour un contrat adossé à un fonds
            dédié (lettre circulaire 26/1 du Commissariat aux Assurances). C'est un plancher : les
            assureurs et les gestionnaires fixent souvent un minimum plus élevé, à demander par
            écrit.
          </p>

          <h3>Assurance-vie ou contrat de capitalisation luxembourgeois : que choisir ?</h3>
          <p>
            L'assurance-vie se transmet par une clause bénéficiaire, avec son régime fiscal propre.
            Le contrat de capitalisation n'a pas de clause bénéficiaire et entre dans la succession,
            mais il peut être donné ou démembré de son vivant, et certaines sociétés peuvent en
            souscrire un. Le premier sert plutôt à transmettre au décès, le second à transmettre de
            son vivant ou à placer la trésorerie d'une société patrimoniale.
          </p>

          <h3>Peut-on revenir sur sa décision après avoir signé ?</h3>
          <p>
            Oui. Vous disposez de {renonciation} jours calendaires à compter du moment où vous êtes
            informé de la conclusion du contrat pour y renoncer par lettre recommandée, et l'assureur
            doit alors vous restituer l'intégralité des sommes versées (Code des assurances,
            art. L132-5-1). Vérifiez que le modèle de lettre figure dans votre dossier.
          </p>

          <h3>Que devient le contrat si je pars vivre à l'étranger à la retraite ?</h3>
          <p>
            Il reste ouvert et vous le conservez. Les rachats sont alors imposés selon les règles de
            votre nouveau pays de résidence et la convention fiscale conclue avec la France ; le
            Luxembourg ne prélève rien. Prévenez l'assureur avant le départ : il doit mettre à jour
            votre résidence fiscale et, selon le pays, adapter le contrat.
          </p>

          <h3>Le fonds en euros d'un contrat luxembourgeois est-il aussi bien protégé que le reste ?</h3>
          <p>
            Pas toujours de la même façon. Lorsque le fonds en euros est réassuré auprès d'un
            assureur français, sa sécurité dépend aussi de ce réassureur et des règles françaises.
            Demandez qui porte le fonds en euros, et quelle part du contrat peut y être investie.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            L'assurance-vie luxembourgeoise n'est ni une martingale fiscale ni un produit
            marketing à écarter d'un revers de main : c'est un outil de structuration patrimoniale
            solide, mais dont l'utilité dépend presque entièrement de votre situation personnelle,
            et non d'un avantage universel qu'il suffirait de saisir. Le triangle de sécurité est un
            vrai renforcement de la protection de vos actifs, particulièrement pertinent lorsque le
            plafond du fonds de garantie français devient, en proportion de votre patrimoine, peu
            représentatif. L'accès à des fonds internes dédiés ou spécialisés ouvre un univers
            d'investissement que l'assurance-vie française classique ne propose pas. Et la
            neutralité fiscale luxembourgeoise prend tout son sens dès lors qu'un changement de
            résidence fiscale est envisagé, aujourd'hui ou dans les prochaines années.
          </p>
          <p>
            Ce que ce type de contrat n'est pas, en revanche, c'est un raccourci fiscal pour un
            résident français qui compte le rester. Sur ce point précis, notre position est sans
            ambiguïté : toute présentation d'un contrat luxembourgeois comme un moyen de réduire
            votre imposition en restant résident fiscal français relève de l'idée reçue, pas du
            droit fiscal applicable.
          </p>
          <p>
            Avant d'envisager une telle structuration, il est généralement plus utile de vérifier
            que les fondamentaux de votre stratégie retraite sont déjà bien en place : le choix d'un
            contrat d'assurance-vie adapté à votre profil (voir notre guide{" "}
            <a href="/strategies/assurance-vie-retraite">assurance-vie et préparation de la retraite</a>),
            la maîtrise de ses frais réels (voir{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>),
            et une bonne compréhension des risques associés aux supports en unités de compte (voir{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>). Si votre
            patrimoine financier a atteint un niveau où ces questions deviennent secondaires par
            rapport à des enjeux de structuration internationale ou de transmission (voir aussi{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie pour transmettre</a>),
            alors la question luxembourgeoise mérite d'être posée sérieusement — avec un
            accompagnement professionnel, tant les paramètres à croiser (résidence actuelle, projets
            de mobilité, structure familiale, objectifs de transmission) sont nombreux.
          </p>
          <p>
            Pour objectiver votre propre situation avant d'aller plus loin, notre{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a> reste le point de départ le plus
            simple : il permet de faire le point sur l'ensemble de vos enveloppes existantes avant
            d'envisager une structuration patrimoniale plus poussée.
          </p>

          <p>
            Ne rien décider a aussi un coût, dans les deux sens. Laisser plusieurs centaines de
            milliers d'euros chez un seul assureur français, c'est accepter qu'une petite part
            seulement soit couverte par le fonds de garantie. Souscrire un contrat luxembourgeois
            sans en avoir l'usage, c'est payer pendant des années des frais et des formalités pour
            un avantage que vous n'exercerez pas. Dans les deux cas, une heure passée à poser le
            problème par écrit vaut mieux qu'une signature rapide.
          </p>
          <p>
            Notre rôle, si vous le souhaitez, est de vous aider à trancher : vérifier d'abord si un
            contrat français bien choisi suffit, puis, si le contrat luxembourgeois se justifie,
            comparer les propositions ligne par ligne. Vous pouvez{" "}
            <a href="/contact">nous écrire</a> ou commencer par le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>.
          </p>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées le {MAJ_GUIDE} :</p>
          <ul>
            {SOURCES.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse ne constitue pas un conseil en investissement personnalisé. Les
              barèmes fiscaux cités sont ceux en vigueur à la date de mise à jour de cet article
              ({HYPOTHESES_MAJ}) et sont susceptibles d'évoluer ; les seuils réglementaires
              luxembourgeois sont ceux de la lettre circulaire 26/1, lus le {MAJ_GUIDE} ; les
              exemples de frais reposent sur des grilles fictives ; les règles de fiscalité
              internationale dépendent en outre de la convention fiscale applicable et de la
              situation individuelle de chaque personne. Les performances passées ne préjugent pas
              des performances futures.
            </p>
          </div>

          <p>
            Pour prolonger cette lecture : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour chiffrer un ordre de grandeur selon vos propres hypothèses et les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Un patrimoine financier important à structurer pour la retraite ?"
        button="Faire le point avec un conseiller"
        to="/bilan-retraite"
      />
    </>
  );
}
