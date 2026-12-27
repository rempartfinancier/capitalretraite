import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENTE_VIAGERE,
  V4_VENTE_RP,
  V4_VIAGER_PVH,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const P = V4_VIAGER_PVH;
const maj = P.maj;
const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " %";

// Prêt viager hypothécaire « classique » : intérêts capitalisés, tout est dû à la fin
const pret = (P.valeurBien * P.pretPctValeur) / 100;
const facteur = Math.pow(1 + P.tauxAnnuelCapitalise / 100, P.dureeAnnees);
const detteFinale = pret * facteur;
const interetsCumules = detteFinale - pret;
const detteSurValeur = (detteFinale / P.valeurBien) * 100;
const reste = P.valeurBien - detteFinale; // valeur du bien supposée inchangée

// Alternative : vendre et louer
const fraisVente = (P.valeurBien * V4_VENTE_RP.fraisAgenceVentePct) / 100;
const capitalVente = P.valeurBien - fraisVente;
const loyerAnnuel = P.loyerMensuelAlternative * 12;
const loyersCumules = loyerAnnuel * P.dureeAnnees;
const capitalApresLoyers = capitalVente - loyersCumules; // hors tout rendement du capital

// Fiscalité de la rente d'un viager (vendeur de 75 ans), illustration
const tranche = RENTE_VIAGERE.fractionImposableRvto.find(
  (t) => P.agePret >= t.ageMin && P.agePret <= t.ageMax
);
const renteAnnuelleExemple = P.renteAnnuelleViagerExemple;
const fractionImposable = (renteAnnuelleExemple * tranche.partImposable) / 100;

const sources = [
  {
    label: "Justice.fr — Prêt viager hypothécaire (fiche mise à jour le 26 août 2025)",
    url: "https://www.justice.fr/fiche/pret-viager-hypothecaire",
  },
  {
    label: "Service-Public.gouv.fr — Achat ou vente en viager : quelles sont les règles ? (fiche F2762)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2762",
  },
  {
    label: "Service-Public.gouv.fr — Impôt sur le revenu : plus-value immobilière (fiche F10864)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10864",
  },
  {
    label: "BOFiP — Exonération de la plus-value de cession de la résidence principale (BOI-RFPI-PVI-10-40-10)",
    url: "https://bofip.impots.gouv.fr/bofip/4307-PGP",
  },
  {
    label: "impots.gouv.fr — Portail des particuliers",
    url: "https://www.impots.gouv.fr",
  },
  {
    label: "Légifrance — Code de la consommation, art. L315-1 et suivants (prêt viager hypothécaire)",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuidePretViagerHypothecaire() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Immobilier</span>
          <h1>Prêt viager hypothécaire ou viager : que choisir pour sa retraite ?</h1>
          <p className="sub">
            Combien le prêteur avance, ce que devient la dette, ce qui se passe au décès, et ce qui
            change si vous vendez en viager. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le prêt viager hypothécaire permet de recevoir une
              somme en restant propriétaire de son logement, sans rembourser de son vivant : le
              capital et les intérêts sont dus au décès ou à la vente du bien. Le prêteur n'avance
              qu'une partie de la valeur (de {P.fourchettePretPctMin} % à {P.fourchettePretPctMax} %
              selon justice.fr). Mais les intérêts se capitalisent : dans l'exemple de cette page,
              {" "}{euros(pret)} empruntés pendant {P.dureeAnnees} ans à {pct1(P.tauxAnnuelCapitalise)}{" "}
              deviennent {euros(detteFinale)}, soit {pct1(detteSurValeur)} de la valeur du bien. En
              viager, vous vendez : la propriété passe à l'acheteur contre un bouquet et une rente.
              Ce guide ne constitue pas un conseil personnalisé.
            </p>
          </div>

          <p>
            Prenons Jeanne, 75 ans, veuve, propriétaire d'une maison de {euros(P.valeurBien)} sans
            crédit en cours. Sa pension couvre ses dépenses courantes, mais pas les travaux à
            venir ni une éventuelle aide à domicile. Elle ne veut pas quitter sa maison. Ses
            enfants lui parlent de « viager », sa banque de « prêt viager hypothécaire ». Les mots se
            ressemblent, mais dans un cas elle vend sa maison, dans l'autre elle emprunte. (Jeanne
            est un personnage fictif.)
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#principe">Prêt viager hypothécaire : comment ça marche ?</a></li>
              <li><a href="#conditions">Quelles conditions pour l'obtenir ?</a></li>
              <li><a href="#etapes">Comment faire la demande : les étapes</a></li>
              <li><a href="#couts">Quels frais et quels coûts ?</a></li>
              <li><a href="#exemple">Exemple chiffré : ce que devient la dette</a></li>
              <li><a href="#viager">Prêt viager hypothécaire ou vente en viager ?</a></li>
              <li><a href="#alternatives">Les autres solutions à regarder avant</a></li>
              <li><a href="#risques">Les risques</a></li>
              <li><a href="#tableau">Quand ça peut valoir le coup, quand l'éviter</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#lire-aussi">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="principe">Prêt viager hypothécaire : comment ça marche ?</h2>
          <p>
            C'est un crédit garanti par une hypothèque sur un logement d'habitation dont vous êtes
            propriétaire. Dans sa version « classique », vous ne remboursez rien de votre vivant :
            capital et intérêts sont dus au décès ou à la vente du bien. Les intérêts s'accumulent
            et la dette grossit chaque année. Il existe deux autres formes : le prêt avec paiement
            périodique des intérêts (le capital est dû à la fin) et l'avance mutation, plus
            particulière, détaillée dans la fiche officielle.
          </p>
          <p>
            Vous restez chez vous, et la maison reste à vous. Mais elle est hypothéquée : à votre
            décès, vos héritiers devront rembourser la dette ou laisser vendre le bien pour la solder. Si la vente ne couvre pas
            la dette, ils n'ont pas à payer la différence : selon justice.fr, leur responsabilité est
            limitée à la valeur du bien hypothéqué, et aucun autre bien ne peut être saisi. Ce produit n'est aujourd'hui
            proposé que par quelques établissements spécialisés.
          </p>

          <h2 id="conditions">Quelles conditions pour l'obtenir ?</h2>
          <ul>
            <li>
              <strong>Être majeur et propriétaire du logement</strong> donné en garantie. Selon
              justice.fr, ni questionnaire médical ni justificatif de revenus n'est exigé pour le
              prêt remboursable au décès.
            </li>
            <li>
              <strong>Un bien à usage exclusif d'habitation</strong> : résidence principale,
              secondaire ou bien loué ; un bien à usage mixte (habitation et professionnel) est exclu.
            </li>
            <li>
              <strong>Un montant plafonné par la valeur du bien.</strong> Il dépend de la valeur
              estimée par un expert (à vos frais), ainsi que de votre âge et de votre sexe, qui
              servent à estimer la durée probable du prêt. Le prêt varie en général de {P.fourchettePretPctMin} % à{" "}
              {P.fourchettePretPctMax} % de la valeur ; plus on est âgé, plus la part avancée est élevée.
            </li>
            <li>
              <strong>Le droit du prêteur de refuser</strong>, par exemple s'il craint une perte de valeur du bien.
            </li>
            <li>
              <strong>L'entretien du bien</strong> à votre charge ; en cas de mauvais entretien, le
              prêteur peut exiger le remboursement. Pour louer le bien, il faut son accord écrit.
            </li>
          </ul>

          <h2 id="etapes">Comment faire la demande : les étapes</h2>
          <ol>
            <li>
              <strong>Parlez-en à vos proches.</strong> Le prêt réduira votre succession : vos enfants
              et héritiers doivent le savoir avant que vous signiez.
            </li>
            <li>
              <strong>Faites estimer le bien.</strong> L'expert est choisi avec le prêteur ; les frais
              d'expertise sont en général à votre charge.
            </li>
            <li>
              <strong>Comparez plusieurs offres</strong> sur le montant avancé, le taux annuel effectif
              global (TAEG, qui inclut tous les frais), la durée, les cas de remboursement
              anticipé. Les prêteurs sont peu nombreux.
            </li>
            <li>
              <strong>Lisez l'offre de prêt.</strong> Elle doit détailler la nature du prêt, le TAEG,
              des exemples de coût total sur plusieurs durées, les conditions de remboursement anticipé
              et les droits des héritiers (rembourser et conserver le bien, ou vendre). Il
              s'écoule au moins {P.delaiReflexionJours} jours calendaires entre la réception de l'offre et la signature.
            </li>
            <li>
              <strong>Faites relire l'offre</strong> par un notaire ou un conseiller indépendant, et
              chiffrez ce que devient la dette sur 10, 15 et 20 ans.
            </li>
            <li>
              <strong>Signez devant notaire.</strong> L'acte est notarié, les frais sont à votre
              charge ; le notaire vérifie l'estimation du bien. Les fonds sont versés après acceptation
              de l'offre, en une fois ou par versements échelonnés.
            </li>
          </ol>

          <h2 id="couts">Quels frais et quels coûts ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Ce qu'il faut savoir</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Intérêts</td>
                  <td>
                    Taux fixé librement par le prêteur, généralement élevé, mais le TAEG ne peut
                    dépasser le taux de l'usure. Les intérêts sont capitalisés : ils produisent
                    eux-mêmes des intérêts.
                  </td>
                </tr>
                <tr>
                  <td>Expertise du bien</td>
                  <td>À votre charge dans la plupart des cas.</td>
                </tr>
                <tr>
                  <td>Notaire et hypothèque</td>
                  <td>Frais de l'acte et de la garantie, à votre charge.</td>
                </tr>
                <tr>
                  <td>Frais de dossier, assurance</td>
                  <td>Inclus dans le TAEG ; vérifiez leur détail dans l'offre.</td>
                </tr>
                <tr>
                  <td>Remboursement anticipé</td>
                  <td>
                    Possible, avec une indemnité éventuelle prévue par le contrat (exprimée en mois
                    d'intérêts selon l'ancienneté, d'après justice.fr) ; un remboursement partiel
                    inférieur à 10 % du capital peut être refusé.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="exemple">Exemple chiffré : ce que devient la dette</h2>
          <div className="note">
            <p>
              Exemple purement illustratif, sans lien avec un cas réel ni avec une offre.
              Hypothèses : maison de {euros(P.valeurBien)}, emprunteuse de {P.agePret} ans, prêt
              classique égal à {P.pretPctValeur} % de la valeur (dans la fourchette citée ci-dessus),
              taux annuel de {pct1(P.tauxAnnuelCapitalise)} avec capitalisation, durée de{" "}
              {P.dureeAnnees} ans, valeur du bien supposée inchangée. Un taux et une durée
              différents donneraient d'autres résultats.
            </p>
          </div>
          <ol>
            <li>
              Capital reçu : {euros(P.valeurBien)} × {P.pretPctValeur} % = <strong>{euros(pret)}</strong>.
            </li>
            <li>
              Dette après {P.dureeAnnees} ans : {euros(pret)} × (1 + {pct1(P.tauxAnnuelCapitalise)})
              <sup>{P.dureeAnnees}</sup> = <strong>{euros(detteFinale)}</strong>, soit{" "}
              {euros(interetsCumules)} d'intérêts.
            </li>
            <li>
              Part de la valeur du bien : {euros(detteFinale)} ÷ {euros(P.valeurBien)} ={" "}
              <strong>{pct1(detteSurValeur)}</strong>.
            </li>
            <li>
              Reste pour la succession si le bien est vendu au prix supposé : {euros(P.valeurBien)} −{" "}
              {euros(detteFinale)} = <strong>{euros(reste)}</strong>, avant frais de vente et de succession.
            </li>
          </ol>
          <p>
            Et si Jeanne vendait pour louer ? Hypothèses : vente à{" "}
            {euros(P.valeurBien)} avec {pct1(V4_VENTE_RP.fraisAgenceVentePct)} de frais d'agence
            ({euros(fraisVente)}), capital de {euros(capitalVente)}, location d'un logement équivalent à{" "}
            {euros(P.loyerMensuelAlternative)} par mois, soit {euros(loyerAnnuel)} par an, sans
            hausse de loyer ni rendement du capital. Au bout de{" "}
            {P.dureeAnnees} ans : {euros(capitalVente)} − {euros(loyersCumules)} de loyers ={" "}
            <strong>{euros(capitalApresLoyers)}</strong>. N'en déduisez pas que vendre est toujours
            préférable : dans le premier cas, Jeanne est restée chez elle, et le calcul ignore la
            hausse des loyers, le rendement du capital et l'évolution des prix de l'immobilier.
          </p>

          <h2 id="viager">Prêt viager hypothécaire ou vente en viager ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Prêt viager hypothécaire</th>
                  <th>Vente en viager occupé</th>
                  <th>Vente en viager libre</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Propriété du bien</td>
                  <td>Vous la conservez (hypothèque)</td>
                  <td>Transférée à l'acheteur</td>
                  <td>Transférée à l'acheteur</td>
                </tr>
                <tr>
                  <td>Ce que vous recevez</td>
                  <td>Un capital ou des versements échelonnés</td>
                  <td>Un bouquet et une rente à vie</td>
                  <td>Un bouquet et une rente à vie</td>
                </tr>
                <tr>
                  <td>Occupation</td>
                  <td>Vous restez dans le logement</td>
                  <td>Vous restez, avec un droit d'usage et d'habitation ou un usufruit</td>
                  <td>Vous libérez le logement</td>
                </tr>
                <tr>
                  <td>Prix</td>
                  <td>De {P.fourchettePretPctMin} % à {P.fourchettePretPctMax} % de la valeur avancée</td>
                  <td>Valeur du bien décotée du droit d'occuper, selon l'âge</td>
                  <td>Valeur du bien, avec bouquet et rente selon l'âge</td>
                </tr>
                <tr>
                  <td>À votre décès</td>
                  <td>Dette (capital + intérêts) à solder, dans la limite de la valeur du bien</td>
                  <td>Rien à rendre ; la rente s'arrête, le bien ne vous appartient plus</td>
                  <td>Idem</td>
                </tr>
                <tr>
                  <td>Transmission</td>
                  <td>Bien en succession, net de la dette</td>
                  <td>Bien sorti de la succession</td>
                  <td>Bien sorti de la succession</td>
                </tr>
                <tr>
                  <td>Fiscalité</td>
                  <td>Pas de revenu imposable (c'est un crédit)</td>
                  <td>Rente soumise à un régime spécifique ; plus-value de résidence principale exonérée en principe</td>
                  <td>Idem, sous réserve de la qualité de résidence principale</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour le viager, la fiche F2762 de Service-Public détaille les règles : le prix dépend de
            l'âge du vendeur et de l'occupation, et la rente, versée à vie, est prévue au contrat (son éventuelle indexation aussi). Fiscalement,
            la rente d'un viager relève du régime des rentes viagères à titre onéreux : pour un
            vendeur de {P.agePret} ans, la fraction imposable est de {tranche.partImposable} % (par
            exemple {euros(fractionImposable)} imposables pour une rente de {euros(renteAnnuelleExemple)}{" "}
            par an), plus prélèvements sociaux, selon les règles en vigueur à la date de la vente. Détails dans{" "}
            <a href="/guide/fiscalite-rente-viagere-titre-onereux">fiscalité de la rente viagère à titre onéreux</a>.
            L'exonération de plus-value suppose que le logement soit votre résidence principale au
            jour de la vente ; elle reste applicable si vous ne cédez que la nue-propriété en
            gardant l'usufruit (BOFiP, BOI-RFPI-PVI-10-40-10, § 90).
          </p>
          <p>
            En viager, vous renoncez définitivement à la maison et à toute hausse de sa valeur. Avec
            le prêt, vous la gardez, mais vous vous endettez. Les autres façons de tirer un revenu
            d'un bien sont dans{" "}
            <a href="/guide/immobilier-a-la-retraite-revenus-transmission">
              immobilier à la retraite : revenus et transmission
            </a>
            .
          </p>

          <h2 id="alternatives">Les autres solutions à regarder avant</h2>
          <ul>
            <li>
              <strong>Vendre et louer, ou vendre et racheter plus petit</strong> : voir{" "}
              <a href="/guide/vendre-sa-residence-principale-completer-retraite">
                vendre sa résidence principale pour compléter sa retraite
              </a>
              .
            </li>
            <li>
              <strong>Puiser d'abord dans votre épargne</strong> : par des{" "}
              <a href="/guide/rachats-programmes-assurance-vie-retraite">rachats programmés</a> sur une
              assurance-vie, ou en sortant l'argent du PER (<a href="/guide/liquider-son-per-a-la-retraite-demarche">liquider son PER</a>).
              L'<a href="/guide/ordre-de-decaissement-retraite">ordre de décaissement</a> compte aussi.
            </li>
            <li>
              <strong>Louer une partie du logement</strong> ou en céder la nue-propriété :{" "}
              <a href="/guide/demembrement-nue-propriete-retraite">démembrement et retraite</a>.
            </li>
            <li>
              <strong>Compléter la pension</strong> par la <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite
              progressive ou le cumul emploi-retraite</a>.
            </li>
            <li>
              <strong>Chercher les aides</strong> auxquelles vous avez droit (travaux, perte d'autonomie)
              avant d'emprunter : renseignez-vous auprès de votre mairie ou de votre caisse de retraite.
            </li>
          </ul>

          <h2 id="risques">Les risques</h2>
          <ul>
            <li>
              <strong>La dette grossit vite.</strong> Avec la capitalisation, elle double à peu près en{" "}
              {P.dureeAnnees} ans dans l'exemple, et progresse d'autant plus vite que le taux est
              élevé et que vous vivez longtemps.
            </li>
            <li>
              <strong>La succession se réduit.</strong> Vos héritiers reçoivent un bien net de la dette ;
              ils peuvent aussi devoir vendre dans de mauvaises conditions. Leur engagement reste
              toutefois limité à la valeur du bien.
            </li>
            <li>
              <strong>Le prix du bien peut baisser</strong>, tandis que la dette continue de monter.
            </li>
            <li>
              <strong>Vous n'êtes plus tout à fait libre</strong> : accord du prêteur pour louer,
              entretien obligatoire, indemnités en cas de remboursement anticipé.
            </li>
            <li>
              <strong>Il y a peu de prêteurs</strong> : la concurrence est faible, la comparaison difficile.
            </li>
            <li>
              <strong>Le viager est définitif</strong> : on ne revient pas sur la vente, même si le
              bien prend de la valeur ou si l'on décède bien plus tôt que prévu.
            </li>
          </ul>

          <h2 id="tableau">Quand ça peut valoir le coup, quand l'éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Solution</th>
                  <th>Peut avoir du sens si…</th>
                  <th>À éviter si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Prêt viager hypothécaire</td>
                  <td>
                    Vous voulez rester chez vous, avez un besoin ponctuel, peu d'autres
                    ressources, et la transmission du bien n'est pas une priorité.
                  </td>
                  <td>
                    Vous souhaitez transmettre le bien, avez d'autres liquidités, ou le besoin est
                    court et finançable autrement.
                  </td>
                </tr>
                <tr>
                  <td>Vente en viager occupé</td>
                  <td>
                    Vous voulez une rente à vie et un bouquet, sans enfants à protéger, et vous
                    acceptez de perdre la propriété.
                  </td>
                  <td>
                    Vous voulez conserver la propriété ou une revalorisation du bien, ou transmettre.
                  </td>
                </tr>
                <tr>
                  <td>Vente et location, ou rachat plus petit</td>
                  <td>Le logement est trop grand ou trop coûteux à entretenir.</td>
                  <td>Le logement vous est indispensable pour des raisons personnelles ou de santé.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Comment fonctionne un prêt viager hypothécaire ?</h3>
          <p>
            Un prêteur vous avance une part de la valeur de votre logement, garantie par une
            hypothèque. Dans la version classique, vous ne remboursez rien de votre vivant ;
            capital et intérêts sont dus au décès ou à la vente du bien.
          </p>
          <h3>Quelles sont les conditions pour obtenir un prêt viager hypothécaire ?</h3>
          <p>
            Être majeur et propriétaire d'un logement à usage d'habitation. Le prêteur fixe le
            montant selon la valeur du bien, votre âge et votre sexe, et peut refuser. Les conditions
            précises varient d'un établissement à l'autre.
          </p>
          <h3>Quel pourcentage de la valeur du bien peut-on emprunter ?</h3>
          <p>
            En général entre {P.fourchettePretPctMin} % et {P.fourchettePretPctMax} % de la valeur du
            bien, selon justice.fr, d'autant plus que l'emprunteur est âgé. Le montant exact est fixé
            par le prêteur.
          </p>
          <h3>Que se passe-t-il au décès de l'emprunteur ?</h3>
          <p>
            Les héritiers doivent rembourser la dette (capital et intérêts) s'ils veulent garder le
            bien, ou le laisser vendre pour la solder. Si le prix de vente est inférieur à la dette,
            ils n'ont pas à payer la différence ; s'il est supérieur, l'excédent revient à la
            succession. L'offre de prêt informe sur leurs droits ; lisez-la avec eux.
          </p>
          <h3>Un prêt viager hypothécaire est-il imposable ?</h3>
          <p>
            En principe, non : les sommes reçues sont un crédit, elles ne sont donc pas soumises à
            l'impôt sur le revenu. La dette vient en déduction de l'actif successoral ; demandez le
            détail à un notaire.
          </p>
          <h3>Quelle différence entre prêt viager hypothécaire et viager ?</h3>
          <p>
            Dans le prêt, vous restez propriétaire et la dette est remboursée par la
            succession. Dans la vente en viager, la propriété est transférée à l'acheteur contre un
            bouquet et une rente, et le bien sort de votre patrimoine.
          </p>
          <h3>Quels sont les frais d'un prêt viager hypothécaire ?</h3>
          <p>
            Intérêts capitalisés, expertise, frais de notaire et d'hypothèque, éventuels frais de
            dossier et indemnité de remboursement anticipé. Le TAEG de l'offre les regroupe pour
            comparer.
          </p>
          <h3>Vaut-il mieux un prêt viager hypothécaire ou vendre ?</h3>
          <p>
            Si vous tenez à rester chez vous et que transmettre la maison n'est pas une priorité, le
            prêt peut se défendre. Si le logement est trop grand, si vous voulez laisser quelque chose
            à vos enfants ou si vous avez d'autres ressources, regardez d'abord la vente ou votre
            épargne. Chiffrez les deux scénarios sur plusieurs durées avant de décider.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Le prêt viager hypothécaire coûte cher : dans l'exemple, la dette
            atteint {pct1(detteSurValeur)} de la valeur du bien en {P.dureeAnnees} ans. Nous le
            réserverions à ceux qui veulent à tout prix rester chez eux, ont un besoin ponctuel et ont
            déjà utilisé leurs autres ressources. Le viager convient mieux à qui cherche une rente à
            vie et n'a pas d'enfants à protéger. Avant de choisir, chiffrez la somme ou le revenu dont
            vous avez besoin, et pour combien de temps.
          </p>
          <p>
            Pour estimer votre pension, utilisez notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Vous pouvez aussi nous en
            parler lors d'un <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>, avant
            d'engager une maison qui représente souvent la plus grande part du patrimoine. Les règles
            de pension propres à chaque métier sont dans les espaces <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>. Si la retraite est encore
            loin, la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> explique comment
            une épargne constituée assez tôt (assurance-vie, PER) peut éviter de toucher au logement,
            avec un risque de perte en capital sur les unités de compte.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/immobilier-a-la-retraite-revenus-transmission">Immobilier à la retraite : revenus et transmission</a></li>
            <li><a href="/guide/vendre-sa-residence-principale-completer-retraite">Vendre sa résidence principale pour compléter sa retraite</a></li>
            <li><a href="/guide/demembrement-nue-propriete-retraite">Démembrement et nue-propriété à la retraite</a></li>
            <li><a href="/guide/rente-viagere-ou-retraits-programmes">Rente viagère ou retraits programmés</a></li>
            <li><a href="/guide/immobilier-et-retraite-guide-complet">Immobilier et retraite : le guide complet</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : examinez
              votre cas avec un notaire. Les règles citées sont celles publiées en {maj} et peuvent
              évoluer ; les taux et montants varient selon les prêteurs. Les exemples chiffrés sont
              fictifs, sans lien avec une offre réelle, et ne préjugent pas des conditions que vous
              obtiendrez. Un prêt garanti par votre logement vous expose à la perte de ce bien en cas de
              défaut des obligations prévues au contrat ; les prix de l'immobilier peuvent baisser.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Avant d'engager votre maison, faisons le point sur vos autres ressources" />
    </>
  );
}
