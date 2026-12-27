import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  GARANTIES,
  TRANSMISSION,
  V3_AVA_GARANTIE,
  V3_AVA_GARANTIE_DEPOTS,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const plafond = GARANTIES.fgapPlafondParAssureParAssureur; // 70 000 €
const depots = V3_AVA_GARANTIE_DEPOTS.plafondDepotsParDeposantParEtablissement; // 100 000 €
const abatt990 = TRANSMISSION.abattementSuccessionAvParBeneficiaire; // 152 500 €
const somme = V3_AVA_GARANTIE.montantAPlacer; // 100 000 €
const nb = V3_AVA_GARANTIE.nombreAssureursExemple; // 3

// ---- Exemple : somme placée chez un seul assureur ou répartie ----
const auDessusUnSeul = Math.max(somme - plafond, 0);
const couvertUnSeul = Math.min(somme, plafond);
const partParAssureur = Math.round(somme / nb);
const auDessusReparti = Math.max(partParAssureur - plafond, 0);
// Somme à partir de laquelle un seul assureur dépasse le plafond, et nombre minimal d'assureurs pour tout couvrir.
const assureursMini = Math.ceil(somme / plafond);

const sources = [
  {
    label:
      "FGAP — Fonds de garantie des assurances de personnes : rôle, plafonds et conditions de la garantie en cas de défaillance d'un assureur",
    url: "https://www.fgap.fr",
  },
  {
    label:
      "FGDR — Fonds de garantie des dépôts et de résolution : garantie des dépôts bancaires (mécanisme distinct de celui des assurances de personnes)",
    url: "https://www.garantiedesdepots.fr",
  },
  {
    label:
      "Service-Public.gouv.fr — Contrat d'assurance-vie : fonctionnement (fiche F15274)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15274",
  },
  {
    label:
      "AMF — Autorité des marchés financiers : épargner et investir, risque de perte en capital sur les unités de compte",
    url: "https://www.amf-france.org",
  },
  {
    label:
      "Légifrance — Code des assurances, art. L423-1 et suivants (garantie des assurés) ; Code général des impôts, art. 990 I (abattement par bénéficiaire)",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideAvGarantieRepartir() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie</span>
          <h1>Assurance-vie : garantie et répartition entre contrats</h1>
          <p className="sub">
            Le plafond de la garantie en cas de défaillance de l'assureur, ce qu'il couvre (et ne
            couvre pas), et l'exemple de {euros(somme)} à placer. Mis à jour en{" "}
            {V3_AVA_GARANTIE.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> si un assureur vie fait défaut, le fonds de
              garantie des assurances de personnes (FGAP) intervient
              jusqu'à {euros(plafond)} par assuré et par assureur, tous contrats confondus. Ce
              n'est pas la garantie des dépôts bancaires, dont le plafond est
              de {euros(depots)}, et la baisse des marchés sur les unités de compte n'est pas
              couverte. Au-delà de {euros(plafond)}, ouvrir un contrat chez un deuxième
              assureur réduit la part exposée. En échange, vous avez plus de contrats, de
              frais et de formalités à suivre. Le plafond exact est à vérifier sur le site du
              FGAP.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#fgap">Que garantit exactement le FGAP en assurance-vie ?</a></li>
              <li><a href="#depots">Garantie des assurances et garantie des dépôts</a></li>
              <li><a href="#risques">Fonds euros, unités de compte : quels risques sont couverts ?</a></li>
              <li><a href="#exemple">Exemple : {euros(somme)} à placer en assurance-vie</a></li>
              <li><a href="#etapes">Comment répartir ses contrats ? Étapes</a></li>
              <li><a href="#frais">Ce que coûte la répartition</a></li>
              <li><a href="#transmission">Et la transmission ? L'abattement de {euros(abatt990)} par bénéficiaire</a></li>
              <li><a href="#tableau">Répartir ou concentrer : dans quels cas</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Par quoi commencer</a></li>
              <li><a href="#lire-aussi">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons un cas fictif. Hélène, 64 ans, vient de vendre un bien et dispose
            de {euros(somme)} à placer. Elle entend parler de « garantie à {euros(plafond)} »
            et de « garantie à {euros(depots)} » sans savoir laquelle s'applique à
            l'assurance-vie. Doit-elle ouvrir plusieurs contrats chez des assureurs
            différents ?
          </p>
          <p>
            La réponse dépend surtout de la somme placée sur le fonds en euros d'un même
            assureur. Pour les autres risques d'un contrat,
            voyez <a href="/guide/risques-assurance-vie">notre guide sur les risques de
            l'assurance-vie</a>.
          </p>

          <h2 id="fgap">Que garantit exactement le FGAP en assurance-vie ?</h2>
          <p>
            Le FGAP indemnise les souscripteurs si leur assureur de personnes devient
            défaillant. Il couvre jusqu'à {euros(plafond)} par assuré et par assureur, tous
            contrats confondus : posséder trois contrats chez le même assureur n'ouvre pas
            trois plafonds.
          </p>
            {/* À VÉRIFIER : plafond distinct de 90 000 € pour certaines rentes (prévoyance décès, incapacité, invalidité) selon des sources secondaires ; périmètre exact à confirmer sur fgap.fr / Code des assurances R423-7 avant de le chiffrer */}
          <p>
            Des règles distinctes peuvent s'appliquer à certains produits, comme les rentes.
            Vérifiez-les sur le site du FGAP (Code des assurances, art. L423-1 et suivants).
          </p>
          <p>
            La défaillance d'un assureur est un événement exceptionnel, que les autorités de
            contrôle cherchent d'abord à traiter autrement, par exemple en faisant reprendre
            ses contrats par un autre. Pour choisir un contrat, regardez donc d'abord la
            solidité de l'assureur : le plafond de garantie est le même partout.
          </p>

          <h2 id="depots">Garantie des assurances et garantie des dépôts</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Assurance-vie (FGAP)</th>
                  <th>Dépôts bancaires (FGDR)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Plafond indicatif</td>
                  <td>{euros(plafond)} par assuré et par assureur</td>
                  <td>{euros(depots)} par déposant et par établissement</td>
                </tr>
                <tr>
                  <td>Ce que protège la garantie</td>
                  <td>La défaillance de l'assureur</td>
                  <td>La défaillance de la banque (comptes, livrets)</td>
                </tr>
                <tr>
                  <td>Ce qu'elle ne couvre pas</td>
                  <td>La baisse de valeur des unités de compte</td>
                  <td>Les placements financiers et contrats d'assurance-vie</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Une assurance-vie souscrite à la banque reste un produit d'assurance : c'est la
            garantie des assurances de personnes qui s'applique. Les plafonds et leurs
            conditions sont fixés par les textes et peuvent évoluer. Vérifiez-les sur les
            sites du FGAP et du FGDR avant de décider.
          </p>

          <h2 id="risques">Fonds euros, unités de compte : quels risques sont couverts ?</h2>
          <p>
            Un contrat comporte deux risques : la défaillance de l'assureur, que le FGAP
            couvre jusqu'au plafond, et la baisse des marchés, que personne ne garantit.
          </p>
          <ul>
            <li>
              <strong>Fonds en euros.</strong> Le capital est en principe garanti par
              l'assureur (hors frais de gestion), et cette garantie vaut ce que vaut
              l'assureur. S'il fait défaut, le FGAP prend le relais, dans la limite du
              plafond.
            </li>
            <li>
              <strong>Unités de compte.</strong> Leur valeur fluctue : le capital n'est pas
              garanti et vous pouvez en perdre une partie. Le FGAP ne compense pas une baisse
              de marché. Voir <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">fonds
              euros ou unités de compte</a>.
            </li>
          </ul>
          <p>
            Répartir entre assureurs ne réduit donc que le risque de défaillance de l'un
            d'eux. Contre la baisse des marchés, c'est la diversification des supports à
            l'intérieur de chaque contrat qui compte.
          </p>

          <h2 id="exemple">Exemple : {euros(somme)} à placer en assurance-vie</h2>
          <p>
            Si Hélène place {euros(somme)} sur un contrat unique, le plafond
            de {euros(plafond)} couvre {euros(couvertUnSeul)}.
            Les {euros(auDessusUnSeul)} restants dépassent le plafond en cas de défaillance.
            Si elle répartit la même somme entre {nb} assureurs à parts égales, elle
            a {euros(partParAssureur)} chez chacun, sous le plafond de {euros(plafond)},
            et {euros(auDessusReparti)} au-dessus.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Hypothèse</th>
                  <th>Montant par assureur</th>
                  <th>Part au-dessus du plafond de {euros(plafond)}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1 assureur</td>
                  <td>{euros(somme)}</td>
                  <td>{euros(auDessusUnSeul)}</td>
                </tr>
                <tr>
                  <td>{nb} assureurs à parts égales</td>
                  <td>{euros(partParAssureur)}</td>
                  <td>{euros(auDessusReparti)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Avec {euros(somme)}, il faut au minimum {assureursMini} assureurs pour que chaque
            part reste sous le plafond. Le calcul est purement arithmétique : il ne dit pas
            qu'un assureur donné risque de faire défaut, ni qu'il faut répartir à tout prix.
          </p>

          <h2 id="etapes">Comment répartir ses contrats ? Étapes</h2>
          <ol>
            <li>
              <strong>Faire l'inventaire</strong> : contrats déjà détenus, assureurs, encours par
              assureur. Le plafond s'apprécie par assureur, tous contrats confondus.
            </li>
            <li>
              <strong>Vérifier l'assureur derrière chaque contrat.</strong> Deux contrats
              distribués par des banques ou courtiers différents peuvent dépendre du même assureur.
            </li>
            <li>
              <strong>Définir ce que l'on cherche à protéger</strong> : la garantie de
              l'assureur porte sur la part en fonds en euros. Les unités de compte relèvent
              d'un autre risque.
            </li>
            <li>
              <strong>Comparer les frais totaux</strong> de chaque contrat avant de multiplier
              les ouvertures (voir <a href="/guide/combien-coute-une-assurance-vie">le prix d'une assurance-vie</a>
              ).
            </li>
            <li>
              <strong>Ouvrir les contrats</strong> en suivant les étapes décrites dans{" "}
              <a href="/guide/comment-ouvrir-une-assurance-vie-etapes">comment ouvrir une assurance-vie</a>.
            </li>
            <li>
              <strong>Rédiger une clause bénéficiaire pour chaque contrat</strong> (voir{" "}
              <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">comment la rédiger</a>
              ).
            </li>
            <li>
              <strong>Réviser régulièrement</strong> : l'encours par assureur évolue avec les
              gains et les versements.
            </li>
          </ol>

          <h2 id="frais">Ce que coûte la répartition</h2>
          <p>
            Avoir plusieurs contrats n'augmente pas forcément les frais proportionnels,
            puisque les pourcentages restent les mêmes. Il peut en revanche y avoir des frais
            fixes ou des versements minimaux par contrat. Vous aurez aussi plusieurs notices à
            lire, des clauses à tenir à jour et des déclarations à vérifier. À votre décès,
            vos bénéficiaires devront retrouver chaque contrat et réclamer les capitaux un à
            un.
          </p>
          <p>
            Autre conséquence, l'ancienneté : chaque contrat démarre à sa date de
            souscription, qui compte pour le délai fiscal et l'abattement
            (voir <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">l'assurance-vie
            après 8 ans</a>). Un contrat ouvert aujourd'hui pour répartir n'a donc pas
            l'ancienneté du premier.
          </p>

          <h2 id="transmission">Et la transmission ? L'abattement de {euros(abatt990)} par bénéficiaire</h2>
          <p>
            Pour les primes versées avant 70 ans, un abattement
            de {euros(abatt990)} s'applique en principe par bénéficiaire, sur l'ensemble des
            capitaux décès qu'il reçoit des contrats du défunt (CGI, art. 990 I, à vérifier).
            Ouvrir plusieurs contrats ne multiplie donc pas l'abattement d'un même
            bénéficiaire. Pour le détail,
            voyez <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">notre
            guide sur la clause
            bénéficiaire</a> et <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">celui
            sur l'assurance-vie après 70 ans</a>.
          </p>

          <h2 id="tableau">Répartir ou concentrer : dans quels cas</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Répartir entre assureurs peut se justifier si…</th>
                  <th>Concentrer peut suffire si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Votre encours en fonds en euros dépasse nettement {euros(plafond)} chez un même assureur</td>
                  <td>Votre encours reste sous {euros(plafond)} chez chaque assureur</td>
                </tr>
                <tr>
                  <td>Une défaillance de l'assureur vous inquiète plus que des contrats à suivre</td>
                  <td>Vous privilégiez la simplicité et le suivi d'un seul contrat</td>
                </tr>
                <tr>
                  <td>Les contrats retenus ont des frais comparables</td>
                  <td>Chaque contrat supplémentaire ajouterait des frais fixes ou des minimums</td>
                </tr>
                <tr>
                  <td>Vous gérez des clauses bénéficiaires à jour sur chaque contrat</td>
                  <td>Votre situation familiale est complexe et gagne à rester lisible</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Confondre {euros(plafond)} et {euros(depots)}.</strong> Ce sont deux
              garanties différentes, pour deux types de produits.
            </li>
            <li>
              <strong>Croire que le plafond couvre la perte de marché</strong> sur les unités de
              compte.
            </li>
            <li>
              <strong>Ouvrir plusieurs contrats chez le même assureur</strong> en pensant
              multiplier le plafond.
            </li>
            <li>
              <strong>Choisir un contrat pour sa « garantie »</strong> sans regarder les
              frais, les supports et la solidité de l'assureur.
            </li>
            <li>
              <strong>Éparpiller sans suivi</strong> : on finit avec des contrats oubliés et
              des clauses obsolètes.
            </li>
            <li>
              <strong>Se fier à un plafond lu il y a longtemps</strong> : il peut évoluer,
              consultez le site du FGAP.
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Mon assurance-vie est-elle garantie à {euros(plafond)} ?</h3>
          <p>
            Oui, par le FGAP, jusqu'à {euros(plafond)} par assuré et par assureur, si
            l'assureur fait défaut (plafond en vigueur à vérifier sur le site du fonds). Cette
            garantie ne couvre pas la baisse de valeur des unités de compte.
          </p>

          <h3>La garantie de {euros(depots)} s'applique-t-elle à l'assurance-vie ?</h3>
          <p>
            Non. Les {euros(depots)} correspondent à la garantie des dépôts bancaires (comptes,
            livrets). L'assurance-vie relève d'un mécanisme distinct, celui des assurances de
            personnes.
          </p>

          <h3>Que faire pour {euros(somme)} à placer en assurance-vie ?</h3>
          <p>
            Avec un seul assureur, vous dépassez le plafond
            de {euros(plafond)} d'environ {euros(auDessusUnSeul)}. Avec {nb} assureurs, vous
            restez en dessous, mais vous avez plus de contrats à suivre. Répartir se justifie
            surtout si la plus grande partie va sur le fonds en euros et si les contrats ont
            des frais comparables.
          </p>

          <h3>Deux contrats chez le même assureur ouvrent-ils deux plafonds ?</h3>
          <p>
            Non : le plafond s'apprécie par assuré et par assureur, tous contrats confondus.
          </p>

          <h3>Les unités de compte sont-elles protégées ?</h3>
          <p>
            Pas contre les marchés : leur valeur peut baisser et le capital n'est pas garanti.
            Le FGAP intervient seulement si l'assureur est défaillant, dans les limites du
            plafond et de ses règles.
          </p>

          <h3>Faut-il plusieurs contrats pour réduire le risque ?</h3>
          <p>
            Cela réduit votre exposition à un assureur donné, mais pas aux marchés. Comparez
            ce gain de sécurité aux frais et au suivi supplémentaires.
          </p>

          <h3>Combien de contrats d'assurance-vie peut-on avoir ?</h3>
          <p>
            Autant que vous voulez : il n'y a aucune limite légale. Gardez simplement la liste
            des contrats, avec l'assureur, les frais, les relevés et la clause de chacun.
          </p>

          <h2 id="synthese">Par quoi commencer</h2>
          <p>
            Pour {euros(somme)}, commencez par vérifier la solidité de l'assureur et les frais
            du contrat. Si la part en fonds en euros dépasse nettement {euros(plafond)} et que
            ce risque vous préoccupe, ouvrez un contrat chez un deuxième assureur aux frais
            comparables. En dessous, un seul contrat bien choisi est plus simple à suivre.
          </p>
          <p>
            Sur les frais, lisez <a href="/guide/combien-coute-une-assurance-vie">le prix
            d'une assurance-vie</a>. Si vous voulez déplacer un contrat existant, voyez
            comment <a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">transférer
            son assurance-vie</a>. Le Luxembourg protège les souscripteurs autrement : nous
            l'expliquons dans <a href="/guide/assurance-vie-luxembourgeoise">notre guide de
            l'assurance-vie luxembourgeoise</a> (site partenaire du
            réseau : <a href="https://assurancevie.lu" target="_blank" rel="noopener noreferrer">assurancevie.lu</a>).
          </p>
          <p>
            Pour répartir la somme entre plusieurs types de placements,
            lisez <a href="/guide/investir-100000-euros-pour-la-retraite">investir 100 000 €
            pour la retraite</a>, ou parlons-en lors du <a href="/bilan-retraite">bilan
            retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/risques-assurance-vie">Les risques de l'assurance-vie</a></li>
            <li><a href="/guide/comment-ouvrir-une-assurance-vie-etapes">Comment ouvrir une assurance-vie</a></li>
            <li><a href="/guide/investir-100000-euros-pour-la-retraite">Investir 100 000 € pour la retraite</a></li>
            <li><a href="/guide/assurance-vie-a-60-ans-ou-a-la-retraite">Assurance-vie à 60 ans ou à la retraite</a></li>
            <li><a href="/strategies/assurance-vie-retraite">L'assurance-vie pour la retraite : vue d'ensemble</a></li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026 :</p>
          <ul>
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les
              plafonds de garantie sont cités en l'état des textes en {V3_AVA_GARANTIE.maj} et
              peuvent évoluer : seuls les sites du FGAP et du FGDR font foi. Les supports en
              unités de compte présentent un risque de perte en capital, et les performances
              passées ne préjugent pas des performances futures.
            </p>
          </div>
          <p>
            À lire aussi : le <a href="/retraite-par-capitalisation">panorama de la retraite
            par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de
            retraite</a> pour tester vos propres hypothèses, et les pages consacrées
            aux <a href="/salaries">salariés</a>,
            aux <a href="/independants">indépendants</a> et
            aux <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un ou plusieurs contrats ? Regardons vos montants et vos frais." />
    </>
  );
}
