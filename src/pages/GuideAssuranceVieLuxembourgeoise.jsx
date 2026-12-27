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
          <span className="eyebrow">Assurance-vie</span>
          <h1>Assurance-vie luxembourgeoise : pour qui, comment choisir, à quel coût ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> si vous restez résident fiscal français, un contrat
              luxembourgeois ne vous fait pas payer moins d'impôts. La fiscalité est exactement la
              même que celle d'un contrat français, au centime près, parce que
              c'est votre pays de résidence qui fixe les règles. Le contrat a d'autres atouts : une
              meilleure protection des actifs
              si l'assureur fait défaut (le « triangle de sécurité »), un choix de supports
              plus large à partir d'un certain niveau de patrimoine, et une neutralité fiscale utile
              en cas de départ à l'étranger. En pratique, il s'adresse à des patrimoines financiers
              significatifs, avec un seuil qui varie selon les assureurs. Avant de signer, faites-vous
              donner le coût annuel total par écrit et comparez les offres sur ce chiffre.
            </p>
          </div>
          <p>
            <em>Guide mis à jour le {MAJ_GUIDE} : règles d'investissement luxembourgeoises en vigueur
            depuis le 1er février 2026, critères de choix, alternatives, coût et étapes de
            souscription.</em>
          </p>

          <p>
            « Mon banquier privé m'a parlé d'un contrat au Luxembourg, il paraît que c'est mieux
            pour les impôts. » L'idée est répandue, et elle est fausse pour un résident français. La réputation du
            Luxembourg, place financière solide et discrète, tient à autre chose.
          </p>
          <p>
            Deux raisons peuvent justifier ce contrat. La première est la protection, quand on
            a accumulé un patrimoine financier important. La seconde est la mobilité, quand on
            envisage de s'expatrier à moyen terme et qu'on veut l'anticiper. Si vous n'avez entendu
            parler du Luxembourg que comme d'un lieu où « on paie moins d'impôts », commencez par la
            partie sur la fiscalité.
          </p>
          <p>
            La première moitié de ce guide explique le fonctionnement du contrat : protection,
            impôt, supports et patrimoine nécessaire. La seconde aide à décider : comment choisir,
            ce que cela coûte, quelles sont les autres solutions et comment souscrire.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definition">Qu'est-ce qu'une assurance-vie luxembourgeoise ?</a></li>
              <li><a href="#triangle-securite">Le triangle de sécurité</a></li>
              <li><a href="#neutralite-fiscale">Quelle fiscalité pour un résident français ?</a></li>
              <li><a href="#supports-elargis">Les supports accessibles : fonds internes dédiés et collectifs</a></li>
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
              <li><a href="#synthese">Contrat français ou luxembourgeois : notre avis</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="definition">Qu'est-ce qu'une assurance-vie luxembourgeoise ?</h2>
          <p>
            C'est un contrat d'assurance-vie classique, souscrit auprès d'une compagnie agréée et
            supervisée au Luxembourg plutôt qu'en France. Un assureur s'engage, en échange de
            versements, à verser un capital ou une rente à vous-même ou à un bénéficiaire désigné.
            Le mécanisme est le même que pour un contrat français : vous
            versez des primes, elles sont investies sur des supports (fonds en euros, unités de
            compte, parfois des supports plus spécifiques), et vous récupérez l'argent
            par rachat, ou vos bénéficiaires le reçoivent à votre décès.
          </p>
          <p>
            Trois choses changent : les règles qui protègent vos actifs, sous le contrôle du
            Commissariat aux Assurances (le CAA, l'autorité de supervision des assurances
            luxembourgeoises), le choix des supports d'investissement, et la
            possibilité de libeller le contrat en plusieurs devises. Le régime fiscal, lui, reste
            le même pour un résident fiscal français. Nous y revenons plus loin, car
            c'est là que les erreurs coûtent le plus cher.
          </p>
          <p>
            Il existe également des contrats d'assurance-vie domiciliés dans d'autres pays
            (Irlande, Liechtenstein notamment), avec des logiques assez proches. Le Luxembourg
            reste toutefois la place de référence pour les résidents français, en raison de son
            ancienneté sur ce marché et de la taille de son secteur assurantiel dédié à une
            clientèle internationale.
          </p>

          <h2 id="triangle-securite">Le triangle de sécurité</h2>
          <p>
            C'est le meilleur argument en faveur du contrat luxembourgeois. Les
            actifs des souscripteurs y sont mieux protégés qu'en France, grâce à un dispositif où
            trois acteurs distincts se contrôlent mutuellement :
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
              <strong>Le régulateur</strong>, le Commissariat aux Assurances (CAA), qui approuve la convention de dépôt conclue entre l'assureur et la banque dépositaire, et exerce un contrôle prudentiel continu sur l'ensemble.
            </li>
          </ul>
          <p>
            Les actifs qui correspondent à votre
            contrat ne sont donc pas mélangés avec ceux de la compagnie d'assurance. En cas de
            difficulté financière, voire de faillite
            de l'assureur, les souscripteurs bénéficient d'un « super-privilège » : ils sont
            remboursés en priorité sur les actifs ainsi séparés, avant même les autres créanciers
            de la compagnie, y compris l'État luxembourgeois.
          </p>
          <p>
            Les argumentaires commerciaux passent parfois vite sur deux limites. D'abord, vous
            restez, comme dans un contrat français, titulaire d'une créance envers l'assureur. Vous
            n'êtes pas propriétaire en direct des titres logés dans le contrat, à la différence par
            exemple d'un compte-titres.
          </p>
          <p>
            Ensuite, une part significative des fonds en euros proposés par des assureurs
            luxembourgeois est réassurée auprès d'acteurs français. Dans ce cas, ces
            actifs peuvent rester soumis aux mêmes mécanismes de protection que ceux qui
            s'appliquent en France, et aux mêmes
            dispositifs de limitation temporaire des rachats en cas de crise systémique. Le
            triangle de sécurité renforce nettement la protection, mais il ne permet pas
            d'échapper à ces règles.
          </p>
          <p>
            Le fonds de garantie français fonctionne autrement : il protège les assurés dans une
            limite forfaitaire, par assureur et par assuré. Le triangle de sécurité ne fixe pas de
            plafond, puisqu'il repose sur la séparation intégrale des actifs. La différence compte
            surtout pour les gros contrats, quand le plafond français ne couvre plus qu'une petite
            partie de la somme investie.
          </p>

          <h2 id="neutralite-fiscale">
            Quelle fiscalité pour un résident français ?
          </h2>
          <h3>Ce que veut dire « neutralité fiscale »</h3>
          <p>
            Le Luxembourg n'applique, de son côté,
            aucune fiscalité propre sur les contrats d'assurance-vie souscrits par des non-résidents
            luxembourgeois. Il ne prélève rien à la source sur les gains, les rachats ou
            la transmission d'un contrat détenu par un résident fiscal d'un autre pays. C'est un
            principe constant du droit luxembourgeois.
          </p>
          <p>
            Cela ne veut pas dire que vous échappez à l'impôt. Pour les personnes physiques, c'est
            le pays de résidence fiscale du souscripteur qui a le
            pouvoir d'imposer, quel que soit l'endroit où le contrat est domicilié. Tant
            que vous êtes résident fiscal français, le droit fiscal français s'applique à
            l'intégralité de vos revenus et gains mondiaux, y compris ceux d'un contrat
            ouvert au Luxembourg.
          </p>
          <h3>Tant que vous vivez en France</h3>
          <p>
            Un rachat sur un contrat
            luxembourgeois est imposé selon les mêmes règles du Code général des impôts
            qu'un rachat sur un contrat français :
          </p>
          <ul>
            <li>
              au choix, intégration au barème progressif de
              l'impôt sur le revenu ou prélèvement forfaitaire unique (PFU) de {pct(FISCALITE.pfuIR)} au
              titre de l'impôt sur le revenu pour la part correspondant aux versements les plus
              récents ;
            </li>
            <li>
              taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} sur les gains au-delà de
              huit ans de détention, avec un abattement annuel sur les gains de {euros(FISCALITE.avAbattementAnnuelSeul)}
              {" "}pour une personne seule et {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple
              soumis à imposition commune ;
            </li>
            <li>
              prélèvements sociaux au taux applicable à l'assurance-vie,
              actuellement {pct(FISCALITE.prelevementsSociaux.assuranceVie)} ;
            </li>
            <li>
              en cas de décès, mêmes abattements légaux, notamment
              celui de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par
              bénéficiaire pour les sommes versées avant 70 ans (Code général des impôts, art. 990 I).
            </li>
          </ul>
          <p>
            Il n'existe aucun abattement supplémentaire, aucun taux
            réduit spécifique, aucune niche particulière. Il y a même une obligation de plus : le
            contrat doit être déclaré chaque année à l'administration fiscale
            française au titre des comptes et contrats
            détenus à l'étranger, avec des sanctions spécifiques en cas d'omission. Si quelqu'un
            vous présente un contrat luxembourgeois comme un moyen de payer moins d'impôts en
            restant résident français, il se trompe ou il vous trompe.
          </p>
          <h3>Si vous partez vivre à l'étranger</h3>
          <p>
            C'est là que la neutralité fiscale devient utile, notamment si vous partez vers un pays
            dont la
            fiscalité de l'épargne est plus favorable, ou dont la convention fiscale avec la France
            traite différemment les contrats d'assurance-vie. Le Luxembourg ne réclamant rien
            sur le contrat, celui-ci vous suit : à partir du changement de résidence, seul le
            nouveau pays d'accueil définit les règles
            d'imposition, sans fiscalité de sortie ni couche
            luxembourgeoise en plus. Un contrat français peut, dans
            certains cas, être moins bien traité par le nouveau pays de résidence, ou générer
            des complications administratives.
          </p>
          <p>
            Le contrat luxembourgeois intéresse donc surtout les personnes qui
            envisagent sérieusement une expatriation, ou qui cumulent déjà une activité
            professionnelle en France et une résidence ou un statut de salarié à l'étranger. Ces
            cas s'examinent un par un, tant les règles varient selon les pays
            et les conventions fiscales bilatérales.
          </p>

          <h2 id="supports-elargis">
            Les supports accessibles : fonds internes dédiés et collectifs
          </h2>
          <p>
            À partir d'un certain niveau de versement, les contrats luxembourgeois haut de gamme
            donnent accès à des supports que l'on ne trouve
            pas, ou rarement, sur des contrats français grand public :
          </p>
          <ul>
            <li>
              Le <strong>fonds interne dédié (FID)</strong>, construit et géré sur mesure pour un
              seul souscripteur (ou un cercle familial
              restreint). Il peut contenir des actions en direct, des
              obligations choisies pour vous, parfois des instruments plus sophistiqués, tout en
              restant dans le cadre juridique de l'assurance-vie ;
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
              Des supports en plusieurs devises : tout ou partie du contrat peut être libellé
              en dollars, en francs suisses ou dans d'autres devises, ce qui sert surtout aux
              patrimoines déjà internationaux.
            </li>
          </ul>
          <p>
            Selon les assureurs et les mandats de gestion retenus, ces fonds peuvent inclure
            des classes d'actifs peu ou pas représentées dans l'assurance-vie française classique :
            fonds de capital-investissement (private equity), fonds alternatifs, titres vifs
            sélectionnés sur mesure. Certains fonds internes dédiés peuvent également intégrer une
            composante immobilière, que nous ne développons pas ici. Pour l'investissement
            immobilier, y compris
            en SCPI, voyez <a href="https://scpirentable.fr">scpirentable.fr</a>.
          </p>
          <p>
            Ce choix plus large a deux limites. Un fonds dédié coûte cher à mettre en place et à
            gérer : il n'a de sens que si le montant investi est assez élevé pour amortir ces frais
            fixes. Et la liste des actifs admis dépend de votre catégorie de souscripteur.
            Les assureurs y ajoutent leurs propres restrictions, en particulier sur les actifs
            peu liquides. C'est donc l'assureur qui décide en dernier ressort de ce que le contrat
            peut contenir.
          </p>

          <h3>Les cinq catégories de souscripteurs</h3>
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
            Un contrat adossé à un fonds interne dédié suppose une prime d'au moins{" "}
            {euros(PRIME_MIN_FONDS_DEDIE)} à la souscription. C'est un plancher réglementaire, et la
            plupart des assureurs placent le leur plus haut. La version 2026 de la circulaire
            a aussi élargi les possibilités des fonds internes collectifs réservés aux catégories A à D et
            autorisé, sous conditions et avec votre accord exprès, la détention en direct de certains
            produits structurés. Une catégorie élevée donne accès à davantage
            d'actifs, donc à davantage de risques. Elle indique ce qui vous est permis, sans rien
            dire de ce qui vous convient.
          </p>

          <h2 id="a-partir-de-quel-patrimoine">À partir de quel patrimoine cela devient-il pertinent ?</h2>
          <p>
            Aucun seuil légal ne s'applique à tous les contrats : le minimum d'investissement
            varie sensiblement selon les assureurs, les distributeurs et les évolutions
            réglementaires, et il monte encore pour un fonds interne dédié ou
            spécialisé. En pratique, ce type
            de contrat est réservé aux patrimoines financiers significatifs. En dessous,
            les inconvénients l'emportent presque toujours :
          </p>
          <ul>
            <li>des frais d'entrée et de gestion souvent plus élevés qu'un bon contrat français ;</li>
            <li>des démarches d'ouverture et d'arbitrage généralement plus longues ;</li>
            <li>
              un choix de fonds plus étroit et une gestion libre restreinte, tant que le seuil des
              fonds dédiés n'est pas atteint ;
            </li>
            <li>aucun gain fiscal tant que vous restez résident français.</li>
          </ul>
          <p>
            Le contrat se justifie dans trois cas :
          </p>
          <ul>
            <li>
              votre patrimoine financier est assez important pour que le plafond du fonds de
              garantie français n'en couvre qu'une petite part, et vous cherchez la protection du
              triangle de sécurité ;
            </li>
            <li>
              vous avez un projet d'expatriation, certain ou probable à moyen terme, et la
              neutralité fiscale luxembourgeoise facilitera le passage vers le nouveau pays de
              résidence ;
            </li>
            <li>
              vous avez réellement besoin de supports absents de l'assurance-vie
              française classique (fonds dédiés, gestion sur mesure, plusieurs devises).
            </li>
          </ul>
          <p>
            Si vous n'êtes dans aucun de ces cas, prenez un contrat français bien choisi. Il
            suffit à la grande majorité des épargnants, souvent avec des frais plus légers. Notre
            comparatif{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">la meilleure assurance-vie pour préparer sa retraite</a>{" "}
            détaille les critères à regarder.
          </p>

          <h2 id="comparatif">
            Quelle est la différence entre une assurance-vie luxembourgeoise, un contrat français et
            leurs variantes ?
          </h2>
          <p>
            On compare le plus souvent le contrat luxembourgeois au contrat français. Au moment de
            décider, d'autres hésitations apparaissent : assurance-vie ou
            contrat de capitalisation luxembourgeois, contrat français haut de gamme ou
            luxembourgeois, assurance-vie ou simple compte-titres. Les deux
            tableaux qui suivent les passent en revue.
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
                    Strictement identique : mêmes taux, mêmes abattements. La neutralité fiscale
                    luxembourgeoise ne joue qu'en cas de changement futur de résidence fiscale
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
                    selon les assureurs. Accès aux fonds dédiés ou spécialisés à un seuil plus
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
                  <td>Gestion de titres en direct, hors assurance-vie</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le traitement
            fiscal d'un contrat de capitalisation détenu par une société obéit à
            des règles propres, à examiner avec votre expert-comptable.
          </p>
          <p>
            Un même contrat luxembourgeois peut aussi se remplir de plusieurs façons : avec des
            fonds externes (ceux que vous trouveriez dans un contrat français), un fonds
            interne collectif, un fonds d'assurance spécialisé où vous choisissez vos lignes, ou un
            ou plusieurs fonds dédiés confiés à un gestionnaire. La gestion sous mandat en fonds
            dédié est la formule la plus personnalisée et la plus chère ; la gestion libre en fonds
            externes est la plus simple et la moins coûteuse. Le raisonnement est le
            même que pour un contrat français : voir{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>.
          </p>

          <p>
            Pour savoir par qui passer et comment l'intermédiaire est rémunéré, lisez notre guide{" "}
            <a href="/guide/choisir-intermediaire-assurance-vie-luxembourgeoise">assurance-vie luxembourgeoise : par qui passer, quel coût ?</a>
          </p>

          <h2 id="comment-choisir">Comment choisir une assurance-vie luxembourgeoise ?</h2>
          <p>
            Pour deux contrats en ligne français, il suffit presque de comparer deux grilles
            tarifaires publiques. Ici, les conditions se négocient, les offres ne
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
              organise ce qui se passe en cas de défaillance, mais mieux vaut ne jamais avoir à s'en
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
              <strong>Le coût total, par écrit.</strong> Additionnez les frais sur versement, de
              gestion du contrat, de mandat, des supports, de dépositaire et de transaction, et la
              rémunération de l'intermédiaire. Le chiffre à comparer est leur somme annuelle
              rapportée à votre encours. Un exemple figure plus bas.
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
              <strong>Souscrire pour l'impôt.</strong> Un résident français n'a rien à y gagner.
            </li>
            <li>
              <strong>Racheter un vieux contrat français pour financer le nouveau.</strong> Vous
              perdez l'antériorité fiscale acquise et, souvent, un régime de transmission plus
              favorable attaché aux versements anciens. Calculez d'abord ce que coûte le rachat.
            </li>
            <li>
              <strong>Croire que la protection couvre la baisse des marchés.</strong> Le
              super-privilège joue si l'assureur fait défaut. Il ne compense pas la perte de
              valeur d'un support.
            </li>
            <li>
              <strong>Payer une gestion sur mesure pour une allocation standard.</strong> Un fonds
              dédié rempli de fonds indiciels est facturé au prix du sur-mesure, alors que ces
              mêmes fonds se trouvent ailleurs pour moins cher.
            </li>
            <li>
              <strong>Loger des actifs peu liquides sans mesurer la sortie.</strong> Un rachat peut
              être retardé, ou réglé en titres plutôt qu'en espèces, si le support ne peut pas être
              vendu.
            </li>
            <li>
              <strong>Oublier la déclaration annuelle.</strong> L'amende est de 1 500 € par contrat non déclaré et par année (CGI, art. 1766), même si vous n'avez fait aucun rachat.
            </li>
          </ul>

          <h2 id="meilleure">Quelle est la meilleure assurance-vie luxembourgeoise ?</h2>
          <p>
            Il n'y en a pas une, et tout classement qui prétend le contraire mérite la méfiance.
            Les tarifs ne sont pas publics et se négocient selon le montant :
            deux clients du même contrat ne paient pas la même chose. Les contrats sont en grande
            partie des structures vides, que l'on remplit avec un dépositaire, un gestionnaire et
            des supports choisis au cas par cas, ce qui rend la comparaison difficile.
            Enfin, un palmarès publié par un distributeur porte par construction sur les contrats
            qu'il distribue. Nous sommes dans le même cas, et c'est la raison pour laquelle nous ne
            publions pas de classement.
          </p>
          <p>
            On peut en revanche dire quelle formule regarder selon l'usage. Le tableau décrit des
            situations types ; les montants indiquent un ordre de grandeur du patrimoine financier.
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
                  <td>Comparer vraiment les deux solutions : la seconde est souvent moins chère</td>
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
            Pour départager plusieurs propositions, nous regarderions d'abord l'adéquation au
            besoin, puis le coût annuel total,
            la solidité de l'assureur et du dépositaire, et enfin la qualité du service
            à un résident français. Le rendement passé d'un mandat de gestion vient en dernier : il
            ne dit rien de l'avenir, et il se compare mal d'un profil de risque à l'autre. Pour les
            contrats français, voir{" "}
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
            ans). À ce niveau de frais, le surcoût de la protection renforcée reste limité, sous réserve que votre devis réel s'en approche. Le fonds
            dédié sous mandat, lui, coûte {euros(totalEur(EX.luxDedie) - totalEur(EX.luxLibre))} de
            plus que la gestion libre sur la même durée. L'essentiel du surcoût vient donc de la
            gestion déléguée et de l'empilement des frais, plus que du Luxembourg lui-même. Ces
            chiffres ne décrivent aucune
            offre réelle ; ils montrent quelles lignes demander sur votre devis. Pour mesurer l'effet d'un point de frais sur une longue durée, voir{" "}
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
            Le cadre luxembourgeois réduit un seul risque, celui de la défaillance de l'assureur.
            Tous les autres demeurent, et quelques-uns s'ajoutent.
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
            Avant de signer, regardez ce que vous obtiendriez autrement. Chacune des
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
                  <td>Vous cherchez la gestion sur mesure, sans besoin particulier de protection ni de mobilité</td>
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
                  <td>Vous êtes fortement imposé, vous préparez la retraite et vous n'aurez pas besoin de l'argent avant</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Vous pouvez combiner ces solutions. Un patrimoine financier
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
            Côté assureurs, on trouve les filiales luxembourgeoises de grands
            groupes d'assurance ou de banque, français et européens, et des compagnies
            indépendantes spécialisées dans la clientèle internationale. Toutes sont agréées et
            contrôlées par le Commissariat aux Assurances, et vendent en France en libre prestation
            de services. Côté distribution, vous pouvez passer par :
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
            Aucun de ces canaux n'est meilleur par nature. Comparez le nombre
            d'assureurs étudiés, la façon dont l'intermédiaire est payé et ce que cela vous coûte.
            Le comparatif détaillé se trouve dans{" "}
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
            Il faut en général plusieurs semaines entre le premier échange et l'investissement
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
            Quel que soit votre interlocuteur, vérifiez son immatriculation sur le
            registre de l'Orias et demandez-lui par écrit comment il est rémunéré. Demandez-lui aussi
            dans quels cas il déconseille le contrat luxembourgeois : s'il n'en trouve
            aucun, c'est qu'il cherche à vendre.
          </p>
          <p>
            Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance immatriculé à
            l'Orias sous le n° 25005915. Nous pouvons être rémunérés lorsqu'un contrat est souscrit
            par notre intermédiaire : nous sommes donc juge et partie, et vous devez lire ce guide
            en le sachant. Notre façon de travailler et d'être rémunérés est décrite sur la page{" "}
            <a href="/comment-nous-travaillons">comment nous travaillons</a>. Si vous souhaitez un
            premier avis, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a> permet de faire le point en
            quelques minutes, et la page <a href="/contact">contact</a> de demander un rendez-vous.
            La conclusion de ce premier échange peut être qu'un contrat français
            suffit.
          </p>

          <h2 id="retraite">Comment utiliser un contrat luxembourgeois pour sa retraite ?</h2>
          <p>
            Comme n'importe quelle assurance-vie. Pendant la vie active, vous laissez le contrat
            capitaliser : les gains ne sont pas imposés tant qu'ils restent dedans. À la
            retraite, vous y puisez par rachats partiels, ponctuels ou
            programmés. Chaque rachat n'est imposé que sur la part de gains qu'il contient. Après{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans, l'abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} ou {euros(FISCALITE.avAbattementAnnuelCouple)}{" "}
            s'applique, et le taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} vaut pour les
            gains correspondant aux {euros(AV_RACHAT.seuilPrimesTauxReduit)} premiers euros de
            versements, tous contrats confondus ; au-delà, le taux est de {pct(FISCALITE.pfuIR)}.
            Avec les montants habituellement logés dans un contrat luxembourgeois, ce seuil est
            vite dépassé : tenez-en compte dans le calcul de votre revenu net.
          </p>
          <p>
            Si vous envisagez de
            passer votre retraite hors de France, le contrat vous suit, et c'est la fiscalité de
            votre nouveau pays de résidence qui s'appliquera aux rachats, sous réserve de la
            convention fiscale. Préparez ce départ plusieurs années à l'avance, avec notre guide{" "}
            <a href="/guide/retraite-a-l-etranger-pension-impot-demarches">
              prendre sa retraite à l'étranger
            </a>. Détenir plusieurs devises a alors un sens, si une partie
            de vos dépenses futures se fera dans une autre monnaie.
          </p>
          <p>
            Pour la transmission, l'abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)}{" "}
            par bénéficiaire ne concerne que les sommes versées avant 70 ans. Après, c'est un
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
            Non. Tant que vous êtes résident fiscal français, un contrat
            luxembourgeois est imposé comme un contrat français : mêmes
            taux, mêmes abattements, mêmes règles de transmission. La neutralité fiscale
            luxembourgeoise ne devient un avantage que si vous changez de résidence fiscale.
          </p>

          <h3>Le triangle de sécurité rend-il un contrat luxembourgeois totalement sans risque ?</h3>
          <p>
            Non. Il renforce la protection de vos actifs en cas de défaillance de l'assureur, mais
            vous restez titulaire d'une créance envers lui, sans être propriétaire direct des
            actifs. Les supports en unités de compte peuvent toujours perdre de la valeur avec les
            marchés.
          </p>

          <h3>Un contrat luxembourgeois protège-t-il contre la loi Sapin 2 ?</h3>
          <p>
            Pas nécessairement. Une partie significative des fonds en euros proposés par des
            assureurs luxembourgeois est réassurée auprès d'acteurs français, et peut donc rester
            soumise aux mêmes mécanismes de limitation temporaire des rachats en cas de crise
            systémique qu'un contrat français. N'ouvrez pas un contrat au Luxembourg dans le seul
            but de contourner ce dispositif.
          </p>

          <h3>Peut-on loger toutes les classes d'actifs dans un contrat luxembourgeois ?</h3>
          <p>
            Non. Les assureurs luxembourgeois resserrent progressivement la liste des actifs
            éligibles et excluent notamment certains actifs jugés trop illiquides. C'est l'assureur
            qui décide des supports admis, dans le cadre de son propre contrôle des
            risques.
          </p>

          <h3>Faut-il un montant minimum pour ouvrir une assurance-vie luxembourgeoise ?</h3>
          <p>
            Il n'existe pas de seuil réglementaire fixe : le montant minimal exigé varie selon les
            assureurs et les distributeurs, et évolue dans le temps. Le contrat n'a d'intérêt
            économique qu'à partir d'un patrimoine financier
            significatif ; en dessous, les frais et contraintes l'emportent généralement sur les
            bénéfices.
          </p>

          <h3>Un contrat luxembourgeois est-il utile si je n'envisage pas de m'expatrier ?</h3>
          <p>
            Oui, pour le triangle de sécurité ou pour l'accès à des supports
            élargis, mais seulement si votre patrimoine est assez important pour en profiter.
            Sans projet de départ ni besoin de gestion sur
            mesure, un bon contrat français reste, dans la plupart des cas, la
            solution la plus simple et la plus économique.
          </p>

          <h3>Peut-on transférer un contrat français vers un contrat luxembourgeois ?</h3>
          <p>
            Non, aucun mécanisme de transfert ne conserve l'antériorité fiscale entre un
            contrat français et un contrat luxembourgeois : ce sont deux contrats juridiquement
            distincts. Il faut en souscrire un nouveau, dont l'antériorité fiscale repart de zéro.
            Mettez cette perte en balance avec l'ancienneté déjà acquise sur votre contrat
            français.
          </p>

          <h3>Faut-il être accompagné pour ouvrir ce type de contrat ?</h3>
          <p>
            En pratique, oui, presque toujours. Choisir l'assureur, monter
            un fonds dédié le cas échéant, et surtout analyser votre situation fiscale
            (résidence actuelle, projet de départ, famille) demande une
            expertise que peu d'épargnants maîtrisent seuls. Pour savoir ce qu'un
            accompagnement change, lisez notre guide{" "}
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

          <h2 id="synthese">Contrat français ou luxembourgeois : notre avis</h2>
          <p>
            Si vous comptez rester résident français et que vous n'avez besoin ni de gestion sur
            mesure ni de plusieurs devises, commencez par un bon contrat français. Si la protection
            vous préoccupe, comparez d'abord avec une répartition entre plusieurs assureurs : pour
            quelques centaines de milliers d'euros, c'est souvent moins cher. Le contrat
            luxembourgeois devient intéressant quand le capital est trop élevé pour être réparti
            facilement, quand un départ à l'étranger se précise, ou quand vous avez l'usage d'un
            fonds dédié.
          </p>
          <p>
            Vérifiez aussi que le reste est en place : un
            contrat d'assurance-vie adapté à votre profil (voir notre guide{" "}
            <a href="/strategies/assurance-vie-retraite">assurance-vie et préparation de la retraite</a>),
            des frais que vous connaissez (voir{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>)
            et des risques que vous acceptez sur les unités de compte (voir{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>). Si votre
            priorité est de transmettre, lisez aussi{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie pour transmettre</a>.
          </p>
          <p>
            Ne rien décider a aussi un coût. Si vous laissez plusieurs centaines de
            milliers d'euros chez un seul assureur français, une petite part
            seulement est couverte par le fonds de garantie. À l'inverse, un contrat luxembourgeois
            dont vous n'avez pas l'usage vous fait payer pendant des années des frais et des
            formalités pour rien.
          </p>
          <p>
            Nous pouvons vous aider à trancher : vérifier d'abord si un
            contrat français bien choisi suffit puis, si le contrat luxembourgeois se justifie,
            comparer les propositions ligne par ligne. Vous pouvez{" "}
            <a href="/contact">nous écrire</a> ou commencer par le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>, qui passe en revue l'ensemble de
            vos contrats existants.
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
            À lire aussi : la <a href="/retraite-par-capitalisation">retraite par capitalisation</a> dans son ensemble, le <a href="/simulateur-retraite">simulateur de retraite</a> pour tester vos propres hypothèses, et nos pages pour les <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Contrat luxembourgeois ou français ? Faisons le point."
        button="Demander un bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
