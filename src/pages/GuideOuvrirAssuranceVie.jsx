import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  AV_RACHAT,
  FISCALITE,
  FRAIS_TYPES,
  V3_AVA_OUVRIR,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const duree = AV_RACHAT.dureeTauxReduitAnnees; // 8 ans
const abattementSeul = FISCALITE.avAbattementAnnuelSeul;
const abattementCouple = FISCALITE.avAbattementAnnuelCouple;
const renonciation = V3_AVA_OUVRIR.delaiRenonciationJours; // 30 jours
const minMin = V3_AVA_OUVRIR.versementInitialOrdreGrandeur.min;
const minMax = V3_AVA_OUVRIR.versementInitialOrdreGrandeur.max;
const versement = V3_AVA_OUVRIR.versementExemple;
const annees = V3_AVA_OUVRIR.dureeExempleAnnees;

// ---- Exemple chiffré : coût des frais sur un versement (encours supposé constant) ----
// Frais annuels en % = frais de gestion du contrat + frais courants des supports.
const bq = FRAIS_TYPES.contratBancaireTraditionnel;
const net = FRAIS_TYPES.contratInternet;
const r2 = (n) => Math.round(n * 100) / 100;
const annuelBqMin = r2(bq.gestionAnnuelle.min + bq.fraisSupports.min); // 2,1 %
const annuelBqMax = r2(bq.gestionAnnuelle.max + bq.fraisSupports.max); // 3,2 %
const annuelNetMin = r2(net.gestionAnnuelle.min + net.fraisSupports.min); // 0,7 %
const annuelNetMax = r2(net.gestionAnnuelle.max + net.fraisSupports.max); // 1 %
const euroDe = (base, taux) => Math.round((base * taux) / 100);
const entreeBqMin = euroDe(versement, bq.entree.min);
const entreeBqMax = euroDe(versement, bq.entree.max);
const anBqMin = euroDe(versement, annuelBqMin);
const anBqMax = euroDe(versement, annuelBqMax);
const anNetMin = euroDe(versement, annuelNetMin);
const anNetMax = euroDe(versement, annuelNetMax);
const totBqMin = entreeBqMin + anBqMin * annees;
const totBqMax = entreeBqMax + anBqMax * annees;
const totNetMin = anNetMin * annees;
const totNetMax = anNetMax * annees;

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Contrat d'assurance-vie : fonctionnement (fiche F15274) : souscription, versements, clause bénéficiaire, renonciation",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15274",
  },
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : comment sont imposés les revenus d'un contrat d'assurance-vie ? (fiche F22414)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label:
      "BOFiP — BOI-RPPM-RCM-20-10-20-50 : produits des contrats d'assurance-vie, ancienneté du contrat, abattement annuel",
    url: "https://bofip.impots.gouv.fr/bofip/3951-PGP.html",
  },
  {
    label:
      "AMF — Autorité des marchés financiers : épargner et investir, unités de compte et risque de perte en capital",
    url: "https://www.amf-france.org",
  },
  {
    label:
      "FGAP — Fonds de garantie des assurances de personnes : protection des souscripteurs en cas de défaillance de l'assureur",
    url: "https://www.fgap.fr",
  },
  {
    label:
      "Légifrance — Code des assurances, art. L132-5-1 (renonciation) et L132-8 (clause bénéficiaire) ; Code général des impôts, art. 125-0 A",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideOuvrirAssuranceVie() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie</span>
          <h1>Comment ouvrir une assurance-vie : les étapes, de A à Z</h1>
          <p className="sub">
            Les conditions, les documents à fournir, le versement minimum, les frais à
            comparer, la clause bénéficiaire et les {renonciation} jours pour changer d'avis.
            Mis à jour en {V3_AVA_OUVRIR.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> il suffit de quelques minutes en ligne ou d'un
              rendez-vous en agence, d'un versement initial de l'ordre
              de {euros(minMin)} à {euros(minMax)} selon les contrats, de quelques pièces
              justificatives et d'un questionnaire sur votre profil. Le contrat s'ouvre en
              principe à partir de la majorité. Prenez surtout le temps de comparer les frais,
              de choisir le mode de gestion et de rédiger la clause bénéficiaire : ces choix
              vous suivront souvent pendant des années. Vous avez ensuite {renonciation} jours
              pour renoncer, et l'ancienneté fiscale ({duree} ans) court dès la souscription.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#conditions">Qui peut ouvrir une assurance-vie et à quelles conditions ?</a></li>
              <li><a href="#etapes">Quelles sont les étapes pour ouvrir une assurance-vie ?</a></li>
              <li><a href="#documents">Quels documents fournir ?</a></li>
              <li><a href="#minimum">Quel versement minimum pour ouvrir un contrat ?</a></li>
              <li><a href="#choix">Comment choisir son contrat et comparer les frais ?</a></li>
              <li><a href="#exemple">Que changent les frais sur {euros(versement)} versés ?</a></li>
              <li><a href="#gestion">Gestion libre ou gestion pilotée ?</a></li>
              <li><a href="#clause">Pourquoi soigner la clause bénéficiaire dès l'ouverture ?</a></li>
              <li><a href="#renonciation">Quel délai de renonciation de {renonciation} jours ?</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#tableau">Ouvrir maintenant ou attendre ?</a></li>
              <li><a href="#checklist">Check-list avant de signer</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Les trois décisions à prendre avant de signer</a></li>
              <li><a href="#lire-aussi">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons un cas fictif. Claire, 52 ans, cadre salariée, garde 30 000 € sur des
            comptes rémunérés presque à zéro. Ses collègues lui parlent d'assurance-vie. Elle
            cherche en ligne, tombe sur une dizaine de contrats aux noms similaires et ne sait
            pas par où commencer.
          </p>
          <p>
            Nous reprenons ici la souscription dans l'ordre, avec ce qu'il faut regarder avant
            de signer. Pour comparer les contrats entre eux,
            voyez <a href="/guide/meilleure-assurance-vie-retraite">notre guide sur le choix
            d'un contrat</a>. Pour le détail des
            coûts, <a href="/guide/combien-coute-une-assurance-vie">celui sur le prix d'une
            assurance-vie</a>.
          </p>

          <h2 id="conditions">Qui peut ouvrir une assurance-vie et à quelles conditions ?</h2>
          <p>
            Toute personne majeure et juridiquement capable peut ouvrir une assurance-vie,
            sans condition de revenu ni plafond de versement. La loi ne fixe pas d'âge
            maximum, mais l'âge auquel vous versez joue sur la fiscalité à la transmission
            (voir notre page
            sur <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">l'assurance-vie
            après 70 ans</a>). Un mineur peut être titulaire dans certaines conditions, avec
            l'accord de son représentant légal. Une personne sous tutelle ou curatelle suit
            des règles particulières, à voir avec l'assureur.
          </p>
          <p>
            La plupart des contrats grand public sont proposés aux résidents fiscaux français.
            Si vous résidez hors de France, ou si le contrat est souscrit dans un autre pays
            de l'Union européenne, les conditions sont différentes. Pour un contrat de droit
            luxembourgeois, le cadre et la fiscalité sont distincts de ceux d'un contrat
            français : lisez <a href="/guide/assurance-vie-luxembourgeoise">notre guide sur
            l'assurance-vie luxembourgeoise</a>, ou le
            site <a href="https://assurancevie.lu" target="_blank" rel="noopener noreferrer">assurancevie.lu</a>,
            qui lui est consacré (lien vers un site partenaire du réseau).
          </p>

          <h2 id="etapes">Quelles sont les étapes pour ouvrir une assurance-vie ?</h2>
          <p>
            En agence, chez un courtier ou en ligne, l'ordre est toujours le même.
          </p>
          <ol>
            <li>
              <strong>Définir l'objectif et l'horizon.</strong> Compléter la retraite,
              préparer une transmission, garder une épargne disponible : votre objectif
              détermine la part de fonds en euros, les baisses que vous pouvez accepter et le
              niveau de frais raisonnable. Raisonnez sur plusieurs années, l'ancienneté
              de {duree} ans étant un repère fiscal.
            </li>
            <li>
              <strong>Choisir un distributeur et un contrat.</strong> Banque, assureur, courtier
              ou plateforme en ligne : le même assureur peut être derrière plusieurs contrats
              commercialisés à des conditions différentes. Lisez la notice et le document
              d'informations clés avant de vous engager.
            </li>
            <li>
              <strong>Répondre au questionnaire de profil.</strong> Il porte sur votre
              connaissance des marchés, votre situation financière, vos objectifs et votre
              tolérance au risque. Vos réponses servent à vérifier que le contrat vous
              convient : répondez sincèrement.
            </li>
            <li>
              <strong>Fournir les pièces justificatives</strong> (voir plus bas) et déclarer votre
              résidence fiscale, obligation courante pour les établissements financiers.
            </li>
            <li>
              <strong>Choisir la répartition initiale et le mode de gestion :</strong> part de
              fonds en euros et d'unités de compte, gestion libre ou pilotée.
            </li>
            <li>
              <strong>Rédiger la clause bénéficiaire.</strong> Vous pourrez la modifier, mais
              ne la laissez pas vide, et n'acceptez pas la clause standard sans l'avoir lue.
            </li>
            <li>
              <strong>Signer et effectuer le premier versement.</strong> La signature est souvent
              électronique ; le versement se fait par virement ou prélèvement depuis un compte à
              votre nom.
            </li>
            <li>
              <strong>Conserver les documents et vérifier.</strong> Relisez les conditions
              générales, vérifiez la clause enregistrée et notez la date d'effet du contrat. Le
              délai de renonciation court à partir de la conclusion du contrat.
            </li>
          </ol>
          <p>
            Entre la demande et l'ouverture effective, il s'écoule couramment de quelques
            jours à quelques semaines, surtout si des pièces manquent ou si le premier
            versement est un chèque.
          </p>

          <h2 id="documents">Quels documents fournir pour ouvrir une assurance-vie ?</h2>
          <p>
            L'assureur est tenu de bien connaître ses clients. Il doit vérifier votre
            identité, votre domicile et, au-delà de certains montants, l'origine des fonds.
            Préparez :
          </p>
          <ul>
            <li>Une pièce d'identité en cours de validité (carte d'identité ou passeport).</li>
            <li>Un justificatif de domicile récent.</li>
            <li>Un relevé d'identité bancaire d'un compte à votre nom, d'où partira le versement.</li>
            <li>
              Pour un versement important : un justificatif de l'origine des fonds (relevé
              bancaire, acte de vente, attestation de donation ou d'héritage, par exemple).
            </li>
            <li>
              Parfois, votre dernier avis d'imposition ou une déclaration de résidence fiscale
              (formulaire d'auto-certification).
            </li>
            <li>Les coordonnées de la ou des personnes que vous désignez comme bénéficiaires.</li>
          </ul>
          <p>
            La liste est la même quel que soit le montant. Seul le niveau de justification de
            l'origine des fonds varie.
          </p>

          <h2 id="minimum">Quel versement minimum pour ouvrir un contrat d'assurance-vie ?</h2>
          <p>
            Le versement initial minimum est de l'ordre
            de {euros(minMin)} à {euros(minMax)} selon les contrats. Certains contrats en
            ligne l'abaissent, certains contrats de gestion plus sur-mesure le relèvent.
            Chaque assureur le fixe dans ses conditions générales et peut le faire évoluer :
            vérifiez-le dans la notice.
          </p>
          <p>
            Un faible minimum à l'ouverture ne dit rien du coût du contrat. Il permet en
            revanche de faire courir tôt l'ancienneté fiscale ({duree} ans) sans engager une
            grosse somme. Encore faut-il que le contrat vous convienne à long terme, car on ne
            change pas d'assureur facilement sans perdre cette ancienneté
            (voir <a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">notre
            guide sur le transfert</a>).
          </p>

          <h2 id="choix">Comment choisir son contrat et comparer les frais ?</h2>
          <p>
            Une assurance-vie comporte quatre familles de frais. Les frais d'entrée ne
            suffisent pas pour comparer deux contrats : additionnez tout.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type de frais</th>
                  <th>Ce que c'est</th>
                  <th>Ordre de grandeur constaté</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais sur versement</td>
                  <td>Prélevés à chaque versement</td>
                  <td>
                    {pct(net.entree.min)} sur contrats en ligne de référence ; {pct(bq.entree.min)} à{" "}
                    {pct(bq.entree.max)} sur contrats bancaires traditionnels
                  </td>
                </tr>
                <tr>
                  <td>Frais de gestion du contrat</td>
                  <td>Annuels, en % de l'encours</td>
                  <td>
                    {pct(net.gestionAnnuelle.min)} à {pct(net.gestionAnnuelle.max)} (en ligne) ;{" "}
                    {pct(bq.gestionAnnuelle.min)} à {pct(bq.gestionAnnuelle.max)} (bancaire)
                  </td>
                </tr>
                <tr>
                  <td>Frais des supports (unités de compte)</td>
                  <td>Frais courants des fonds ou ETF choisis</td>
                  <td>
                    {pct(net.fraisSupports.min)} à {pct(net.fraisSupports.max)} (supports peu
                    chargés) ; {pct(bq.fraisSupports.min)} à {pct(bq.fraisSupports.max)} (fonds
                    classiques)
                  </td>
                </tr>
                <tr>
                  <td>Frais d'arbitrage</td>
                  <td>Changement de supports</td>
                  <td>
                    {pct(net.arbitrage.min)} sur contrats en ligne ; {pct(bq.arbitrage.min)} à{" "}
                    {pct(bq.arbitrage.max)} sur contrats bancaires
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces fourchettes viennent de grilles tarifaires publiques. Pour un contrat donné,
            seule la notice fait foi. Comparez aussi la solidité de l'assureur, la gamme de
            supports, le rendement du fonds en euros (net de frais et sur plusieurs années) et
            la possibilité de racheter à tout moment sans pénalité de sortie.
          </p>

          <h2 id="exemple">Que changent les frais sur {euros(versement)} versés ?</h2>
          <p>
            Prenons {euros(versement)} versés une seule fois et laissés {annees} ans. Pour
            simplifier, nous supposons un encours constant, sans gain ni perte. Avec les
            fourchettes ci-dessus, on obtient :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Hypothèse de frais</th>
                  <th>Frais d'entrée</th>
                  <th>Frais annuels cumulés (gestion + supports)</th>
                  <th>Total sur {annees} ans</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contrat bancaire traditionnel ({pct(annuelBqMin)} à {pct(annuelBqMax)} par an)</td>
                  <td>{euros(entreeBqMin)} à {euros(entreeBqMax)}</td>
                  <td>
                    {euros(anBqMin)} à {euros(anBqMax)} par an
                  </td>
                  <td>{euros(totBqMin)} à {euros(totBqMax)}</td>
                </tr>
                <tr>
                  <td>Contrat en ligne, supports peu chargés ({pct(annuelNetMin)} à {pct(annuelNetMax)} par an)</td>
                  <td>{euros(0)}</td>
                  <td>
                    {euros(anNetMin)} à {euros(anNetMax)} par an
                  </td>
                  <td>{euros(totNetMin)} à {euros(totNetMax)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'écart se compte en milliers d'euros. Un contrat plus cher peut se défendre s'il
            vous apporte un conseil ou un service que vous utilisez vraiment. Sinon, vous
            payez ces frais pour rien. L'exemple isole l'effet des frais et ne prévoit aucun
            rendement : les unités de compte peuvent perdre de la valeur.
          </p>

          <h2 id="gestion">Gestion libre ou gestion pilotée ?</h2>
          <p>
            En gestion libre, vous choisissez vous-même la répartition entre fonds en euros et
            unités de compte, et vous l'ajustez. Cela demande d'y consacrer du temps. En
            gestion pilotée, vous déléguez cette répartition à un gérant selon un profil de
            risque (prudent, équilibré, dynamique). Il vous en coûte des frais de mandat, de
            l'ordre
            de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par
            an en plus des frais des fonds.
          </p>
          <p>
            Dans les deux cas, vous pouvez perdre une partie du capital placé en unités de
            compte. Notre comparatif <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion
            pilotée ou gestion libre</a> vous aide à choisir,
            et <a href="/guide/risques-assurance-vie">le guide sur les risques de
            l'assurance-vie</a> détaille ce que l'on peut perdre.
          </p>

          <h2 id="clause">Pourquoi soigner la clause bénéficiaire dès l'ouverture ?</h2>
          <p>
            La clause bénéficiaire désigne qui recevra le capital à votre décès. C'est la
            ligne du contrat dont l'oubli coûte le plus cher : absente, obsolète ou ambiguë,
            elle peut conduire à un résultat contraire à vos souhaits. Vérifiez-la dès
            l'ouverture, puis à chaque événement de vie. Vous pouvez la modifier librement
            tant que le bénéficiaire n'a pas accepté. Pour les formulations et les pièges,
            lisez <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">comment
            rédiger la clause bénéficiaire</a>.
          </p>

          <h2 id="renonciation">Quel délai de renonciation de {renonciation} jours ?</h2>
          <p>
            Après la souscription, vous disposez en principe de {renonciation} jours
            calendaires pour renoncer au contrat, sans motif ni pénalité, par lettre
            recommandée adressée à l'assureur ou au courtier selon les modalités prévues dans
            la notice (Code des assurances, art. L132-5-1). L'assureur doit alors vous
            rembourser les sommes versées. Le délai court à partir du jour où vous êtes
            informé que le contrat est conclu. Si vous avez un doute après avoir signé,
            relisez la notice tout de suite.
          </p>

          <h2 id="pieges">Quels pièges éviter à l'ouverture ?</h2>
          <ul>
            <li>
              <strong>Choisir sur la seule promesse de rendement.</strong> Le rendement passé d'un
              fonds en euros ne garantit rien pour l'avenir, et il se lit net de frais.
            </li>
            <li>
              <strong>Ignorer les frais d'entrée et de gestion.</strong> Sur longue durée, ils
              pèsent plus que la plupart des écarts de performance.
            </li>
            <li>
              <strong>Laisser la clause standard sans la lire</strong>, ou omettre de la mettre à
              jour après un divorce, une naissance ou un décès.
            </li>
            <li>
              <strong>Confondre disponibilité et absence de risque.</strong> Le capital est
              rachetable à tout moment, mais une unité de compte peut valoir moins que votre
              versement le jour du rachat.
            </li>
            <li>
              <strong>Choisir un contrat uniquement parce qu'un conseiller le propose</strong>{" "}
              sans demander ses frais totaux par écrit.
            </li>
            <li>
              <strong>Verser toute la somme d'un coup dans un seul contrat</strong> sans réfléchir
              à la garantie en cas de défaillance de l'assureur (voir notre guide sur{" "}
              <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">la garantie et la répartition entre contrats</a>
              ).
            </li>
            <li>
              <strong>Oublier que changer d'assureur fait perdre
              l'ancienneté.</strong> Les {duree} ans se comptent à partir de la souscription
              de chaque contrat.
            </li>
          </ul>

          <h2 id="tableau">Ouvrir maintenant ou attendre ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Quand ouvrir a du sens</th>
                  <th>Quand mieux vaut attendre ou comparer davantage</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Votre horizon dépasse plusieurs années et vous voulez faire courir l'ancienneté fiscale de {duree} ans</td>
                  <td>Vous aurez besoin de la somme à court terme</td>
                </tr>
                <tr>
                  <td>Vous avez comparé frais totaux, assureur et supports sur plusieurs contrats</td>
                  <td>Vous n'avez pas lu la notice ni demandé la grille complète des frais</td>
                </tr>
                <tr>
                  <td>Vous voulez organiser la transmission hors succession avec une clause rédigée</td>
                  <td>Votre situation familiale est complexe : mieux vaut un avis notarial avant de rédiger</td>
                </tr>
                <tr>
                  <td>Vous avez déjà un PER ou un PEA et voulez une épargne qui obéit à d'autres règles</td>
                  <td>Vous n'avez pas encore d'épargne de précaution disponible</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="checklist">Check-list avant de signer</h2>
          <ol>
            <li>J'ai identifié mon objectif et mon horizon.</li>
            <li>J'ai comparé au moins deux ou trois contrats, frais totaux compris.</li>
            <li>J'ai lu la notice et le document d'informations clés.</li>
            <li>Je connais le versement minimum initial et les versements ultérieurs.</li>
            <li>J'ai choisi la gestion (libre ou pilotée) en connaissance de ses coûts.</li>
            <li>J'ai rédigé la clause bénéficiaire et gardé une copie.</li>
            <li>J'ai noté la date d'effet et les {renonciation} jours de renonciation.</li>
            <li>J'ai conservé mes documents et mes identifiants d'accès.</li>
          </ol>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment ouvrir une assurance-vie en ligne ?</h3>
          <p>
            Les étapes sont les mêmes qu'en agence : création d'un espace client,
            questionnaire de profil, envoi des pièces justificatives, signature électronique,
            puis premier versement par virement. Cela prend en général peu de temps, mais le
            contrat n'est actif qu'une fois le dossier validé et les fonds reçus.
          </p>

          <h3>Quel est le montant minimum pour ouvrir une assurance-vie ?</h3>
          <p>
            De l'ordre de {euros(minMin)} à {euros(minMax)} selon les contrats. Le montant
            figure dans la notice et peut évoluer. Un faible minimum ne signifie pas de
            faibles frais : comparez-les séparément.
          </p>

          <h3>Faut-il aller en agence ou passer par un courtier ?</h3>
          <p>
            Si vous voulez être accompagné, l'agence ou le conseiller peut vous aider, avec
            des frais souvent plus élevés. Si vous êtes à l'aise seul, un courtier ou un
            contrat en ligne propose parfois des frais plus bas, avec moins d'accompagnement.
            Dans tous les cas, c'est vous qui signez.
          </p>

          <h3>Peut-on ouvrir une assurance-vie à plusieurs ?</h3>
          <p>
            Un contrat individuel est ouvert au nom d'une seule personne. Deux personnes,
            notamment des conjoints, peuvent aussi souscrire ensemble. Le dénouement obéit
            alors à des règles particulières, qui dépendent du contrat et de votre régime
            matrimonial : prenez l'avis d'un notaire.
          </p>

          <h3>Peut-on ouvrir plusieurs assurances-vie ?</h3>
          <p>
            Oui, rien ne l'interdit, et c'est parfois utile pour répartir les risques entre
            assureurs. Chaque contrat garde ses propres frais. L'abattement annuel
            de {euros(abattementSeul)} ou {euros(abattementCouple)} après {duree} ans, lui,
            vaut pour tous vos contrats réunis.
          </p>

          <h3>Que se passe-t-il si je change d'avis après avoir signé ?</h3>
          <p>
            Vous pouvez renoncer dans un délai de {renonciation} jours, par lettre recommandée,
            et obtenir le remboursement des sommes versées. Au-delà, vous pouvez toujours
            racheter votre contrat, avec la fiscalité qui s'applique à ce moment-là.
          </p>

          <h3>L'assurance-vie convient-elle à la retraite ?</h3>
          <p>
            Oui, si vous voulez compléter vos revenus en gardant l'argent disponible, ou
            préparer votre transmission. Selon votre âge et votre tranche d'imposition, un PER
            ou un PEA peut mieux répondre à certains besoins. Voyez notre
            comparatif <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou
            assurance-vie selon l'âge et la tranche</a> et notre guide
            sur <a href="/guide/assurance-vie-a-60-ans-ou-a-la-retraite">l'assurance-vie à 60
            ans ou à la retraite</a>.
          </p>

          <h3>Quelle est la fiscalité d'une assurance-vie ouverte pour la retraite ?</h3>
          <p>
            Les gains ne sont imposés qu'en cas de rachat. Après {duree} ans, un abattement annuel
            de {euros(abattementSeul)} (personne seule) ou {euros(abattementCouple)} (couple)
            s'applique sur la part de gains, hors prélèvements sociaux de{" "}
            {pct(FISCALITE.prelevementsSociaux.assuranceVie)} (barème {V3_AVA_OUVRIR.maj}, susceptible
            d'évoluer).
          </p>

          <h2 id="synthese">Les trois décisions à prendre avant de signer</h2>
          <p>
            Choisissez un contrat dont vous connaissez les frais totaux, un mode de gestion
            que vous pourrez tenir et une clause bénéficiaire que vous avez lue. Les frais et
            l'assureur sont les choix les plus coûteux à corriger, car changer de contrat fait
            en principe repartir l'ancienneté fiscale de zéro.
          </p>
          <p>
            L'assurance-vie peut compléter un PER ou un PEA. Si votre impôt est élevé et que
            vous pouvez bloquer l'argent jusqu'à la retraite, regardez
            aussi <a href="/guide/ouvrir-un-per-etapes-documents-delais">comment ouvrir un
            PER</a>. Pour la vue d'ensemble,
            voyez <a href="/strategies/assurance-vie-retraite">notre page sur l'assurance-vie
            pour la retraite</a> et <a href="/guide/preparer-sa-retraite-guide-complet">le
            guide complet pour préparer sa retraite</a>.
            Notre <a href="/simulateur-retraite">simulateur de retraite</a> vous permet de
            tester vos propres hypothèses.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/meilleure-assurance-vie-retraite">Choisir son assurance-vie pour la retraite</a></li>
            <li><a href="/guide/combien-coute-une-assurance-vie">Combien coûte une assurance-vie ?</a></li>
            <li><a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">Transférer son assurance-vie sans perdre l'antériorité</a></li>
            <li><a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">Clause bénéficiaire : comment la rédiger</a></li>
            <li><a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">Garantie et répartition entre contrats</a></li>
            <li><a href="/retraite-par-capitalisation">Retraite par capitalisation : le cadre général</a></li>
            <li><a href="/bilan-retraite">Bilan retraite gratuit de 15 minutes</a></li>
          </ul>
          <p>
            Nos autres guides sont classés par
            statut : <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et <a href="/professions-liberales">professions
            libérales</a>.
          </p>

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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : seuls
              les documents contractuels de l'assureur font foi. Les règles et ordres de
              grandeur cités sont ceux en vigueur en {V3_AVA_OUVRIR.maj} et peuvent évoluer.
              Les supports en unités de compte présentent un risque de perte en capital ; les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vous hésitez entre plusieurs contrats ? Comparons-les ensemble." />
    </>
  );
}
