import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RETRAITE_PROGRESSIVE_CUMUL,
  V4_PROGRESSIVE_DEMARCHE,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const R = RETRAITE_PROGRESSIVE_CUMUL;
const P = V4_PROGRESSIVE_DEMARCHE;

const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 1 }) + " %";

// ---- Calendrier de l'exemple : tout est calculé depuis la date de début ----
const MOIS = [
  "janvier", "février", "mars", "avril", "mai", "juin",
  "juillet", "août", "septembre", "octobre", "novembre", "décembre",
];
const dateDebut = new Date(P.debutExemple.annee, P.debutExemple.mois - 1, 1);
const moisAvant = (n) => {
  const d = new Date(dateDebut.getFullYear(), dateDebut.getMonth() - n, 1);
  return `${MOIS[d.getMonth()]} ${d.getFullYear()}`;
};
const debutTexte = `1er ${MOIS[dateDebut.getMonth()]} ${dateDebut.getFullYear()}`;
const moisReponseLimite = P.moisLettreAvantDebutExemple - R.delaiReponseEmployeurMois; // 3

// ---- Exemple chiffré : fraction de pension = 100 % − quotité de travail ----
const q = P.quotiteExemple;
const salaire = (P.salaireBrutMensuelTempsPleinExemple * q) / 100;
const fraction = 100 - q;
const pension = (P.pensionProvisoireMensuelleExemple * fraction) / 100;
const total = salaire + pension;
const partSalaireInitial = (total / P.salaireBrutMensuelTempsPleinExemple) * 100;

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Retraite progressive du salarié, fiche F12842, vérifiée le 17 novembre 2025 : conditions, lettre à l'employeur, demande à la caisse, fraction de pension, fin du dispositif",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F12842",
  },
  {
    label:
      "Service-Public.gouv.fr — À partir de quel âge un salarié peut-il partir en retraite ? Fiche F14043, vérifiée le 14 août 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043",
  },
  {
    label:
      "Service-Public.gouv.fr — Comment faire sa demande de retraite lorsqu'on est salarié ? Fiche F13941",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13941",
  },
  {
    label: "L'Assurance retraite — Retraite progressive",
    url: "https://www.lassuranceretraite.fr/portail-info/home/actif/je-souhaite-partir-plus-tot/retraite-progressive.html",
  },
  {
    label:
      "Info Retraite — portail officiel inter-régimes : compte retraite, relevé de carrière, demande de retraite progressive en ligne",
    url: "https://www.info-retraite.fr",
  },
  {
    label: "Agirc-Arrco — Demander sa retraite complémentaire",
    url: "https://www.agirc-arrco.fr/particuliers/ma-retraite/demander-ma-retraite/faire-ma-demande-de-retraite/",
  },
  {
    label: "Légifrance — Code de la sécurité sociale et code du travail (textes en vigueur)",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideRetraiteProgressiveDemarche() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Démarches de fin de carrière</span>
          <h1>Retraite progressive : la démarche, l'accord de l'employeur et les délais</h1>
          <p className="sub">
            Qui doit demander quoi, à qui, dans quel ordre et avec quels délais pour passer à temps
            partiel tout en touchant une fraction de sa pension. Mis à jour en {P.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> la retraite progressive suppose d'avoir au moins{" "}
              {R.ageRetraiteProgressive} ans, {R.trimestresRetraiteProgressive} trimestres et un
              temps de travail compris entre {R.quotiteMin} % et {R.quotiteMax} % d'un temps
              complet. La démarche se déroule en deux temps : une lettre recommandée à l'employeur,
              envoyée au moins {P.lettreEmployeurMoisAvant} mois avant la date souhaitée (il a{" "}
              {R.delaiReponseEmployeurMois} mois pour répondre ; sans réponse écrite et motivée,
              son accord est réputé acquis), puis une demande en ligne à la caisse, déposable au plus
              tôt {R.delaiDemandeCaisseMois} mois avant la date de début. La fraction de pension
              versée est égale à 100 % moins la quotité travaillée.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#conditions">Quelles conditions remplir avant de commencer ?</a></li>
              <li><a href="#etapes">Comment demander sa retraite progressive, étape par étape ?</a></li>
              <li><a href="#employeur">L'employeur peut-il refuser, et dans quel délai répond-il ?</a></li>
              <li><a href="#caisse">Comment faire la demande auprès de la caisse ?</a></li>
              <li><a href="#calendrier">Quel calendrier suivre ? Un exemple daté</a></li>
              <li><a href="#montant">Comment est calculée la fraction de pension, et que deviennent les cotisations ?</a></li>
              <li><a href="#checklist">Check-list et documents à rassembler</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons Marc, un salarié de 61 ans (cas composite, sans lien avec une situation réelle).
            Il aimerait passer à trois jours par semaine à la rentrée, mais il hésite devant la
            marche à suivre : faut-il d'abord prévenir son employeur ou déposer un dossier à la
            caisse ? Que se passe-t-il si son responsable tarde à répondre ? Et à partir de quand
            la fraction de pension sera-t-elle versée ?
          </p>
          <p>
            Ce guide est volontairement centré sur la <strong>démarche</strong> : conditions,
            courriers, délais, pièges. La comparaison entre retraite progressive et cumul
            emploi-retraite, les règles de 2027 et un exemple de calcul à 60 % de quotité sont dans
            notre guide{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul emploi-retraite</a>.
            Nous traitons ici le salarié du secteur privé ; les agents publics relèvent de règles
            propres.
          </p>

          <h2 id="conditions">Quelles conditions remplir avant de commencer ?</h2>
          <p>
            Trois conditions doivent être réunies en même temps (service-public.gouv.fr, fiche
            F12842) :
          </p>
          <ul>
            <li>
              <strong>Âge :</strong> avoir au moins {R.ageRetraiteProgressive} ans, pour une pension
              prenant effet depuis le 1er septembre 2025.
            </li>
            <li>
              <strong>Durée d'assurance :</strong> justifier de {R.trimestresRetraiteProgressive}{" "}
              trimestres d'assurance et de périodes reconnues équivalentes, tous régimes de base
              confondus. Un relevé incomplet peut donc vous priver du dispositif : voir{" "}
              <a href="/guide/verifier-releve-de-carriere-retraite">comment vérifier son relevé de carrière</a>.
            </li>
            <li>
              <strong>Durée de travail :</strong> exercer à temps partiel ou à temps réduit, entre{" "}
              {R.quotiteMin} % et {R.quotiteMax} % d'un temps complet. Pour un forfait de{" "}
              {R.forfaitJoursReference} jours par an, l'Assurance retraite indique un équivalent
              d'environ {R.forfaitJoursMin} à {R.forfaitJoursMax} jours.
            </li>
          </ul>
          <p>
            Certaines situations sont exclues (préretraite, notamment) ; la fiche officielle en donne
            la liste. L'âge légal de départ de votre génération n'est pas une condition : la
            retraite progressive s'ouvre avant lui (
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">repères sur l'âge de départ</a>).
          </p>

          <h2 id="etapes">Comment demander sa retraite progressive, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Contrôler son relevé et simuler.</strong> Connectez-vous à info-retraite.fr,
              vérifiez le nombre de trimestres et demandez une estimation : la pension provisoire
              sert de base au calcul de la fraction versée.
            </li>
            <li>
              <strong>Fixer la quotité et la date de début avec l'employeur.</strong> Les
              conditions de travail (jours, horaires, charge) se définissent en concertation :
              mieux vaut en parler avant d'écrire.
            </li>
            <li>
              <strong>Envoyer la lettre recommandée avec accusé de réception.</strong> Elle précise
              la durée de travail souhaitée et la date de début ; elle part au moins{" "}
              {P.lettreEmployeurMoisAvant} mois avant cette date.
            </li>
            <li>
              <strong>Attendre la réponse écrite de l'employeur</strong> (au plus {R.delaiReponseEmployeurMois} mois)
              et obtenir son attestation.
            </li>
            <li>
              <strong>Déposer la demande en ligne à la caisse</strong>, avec l'attestation de
              l'employeur, à partir de {R.delaiDemandeCaisseMois} mois avant la date souhaitée.
            </li>
            <li>
              <strong>Signer l'avenant au contrat de travail</strong> fixant le temps partiel, si
              l'employeur l'accepte.
            </li>
            <li>
              <strong>Contrôler les notifications</strong> de la caisse et de l'Agirc-Arrco, puis
              vérifier le premier versement.
            </li>
          </ol>

          <h2 id="employeur">L'employeur peut-il refuser, et dans quel délai répond-il ?</h2>
          <p>
            L'employeur dispose de {R.delaiReponseEmployeurMois} mois à compter de la réception de
            la lettre. S'il ne répond pas par écrit de façon motivée dans ce délai, la demande est
            acceptée (service-public.gouv.fr, F12842). S'il refuse, il doit justifier que la durée
            de travail demandée est incompatible avec l'activité économique de l'entreprise : un
            refus non motivé ne tient pas.
          </p>
          <p>
            En pratique, le dialogue vaut mieux que la procédure. Proposer un planning précis
            (jours travaillés, transmission des dossiers, éventuel tutorat) rend l'accord plus
            facile. Gardez la preuve d'envoi et de réception de votre lettre : c'est elle qui fait
            courir le délai. Un désaccord persistant relève du conseil des prud'hommes ou de
            l'inspection du travail ; un professionnel du droit social vous orientera selon votre
            convention collective.
          </p>

          <h2 id="caisse">Comment faire la demande auprès de la caisse ?</h2>
          <p>
            La demande se fait en ligne sur le portail Info Retraite, rubrique « Demander ma retraite
            progressive », avec l'attestation de l'employeur. Elle peut être déposée au plus tôt{" "}
            {R.delaiDemandeCaisseMois} mois avant la date souhaitée. Le dossier peut être enregistré
            pendant {P.dossierEnregistreJours} jours pour être complété plus tard ; un formulaire
            papier existe pour ceux qui ne passent pas par le numérique.
          </p>
          <p>
            La demande est distincte de la demande de retraite définitive, qui interviendra plus
            tard, à l'arrêt complet de l'activité (voir{" "}
            <a href="/guide/demande-de-retraite-demarches-calendrier">notre guide sur la demande de retraite</a>).
            La retraite complémentaire Agirc-Arrco applique la même fraction, sur la base de la
            demande transmise.
          </p>

          <h2 id="calendrier">Quel calendrier suivre ? Un exemple daté</h2>
          <p>
            Imaginons un début de retraite progressive au {debutTexte}. Le tableau ci-dessous place
            chaque étape ; seuls les délais de {P.lettreEmployeurMoisAvant}, {R.delaiReponseEmployeurMois}{" "}
            et {R.delaiDemandeCaisseMois} mois viennent de la source officielle, les autres repères
            sont pratiques.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Échéance</th>
                  <th>Exemple (début au {debutTexte})</th>
                  <th>Ce qu'il y a à faire</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Quelques semaines avant la lettre</td>
                  <td>Début {moisAvant(P.moisLettreAvantDebutExemple + 1)}</td>
                  <td>Contrôler le relevé, simuler la pension, discuter du planning avec l'employeur</td>
                </tr>
                <tr>
                  <td>{P.moisLettreAvantDebutExemple} mois avant (au moins {P.lettreEmployeurMoisAvant} mois exigés)</td>
                  <td>{moisAvant(P.moisLettreAvantDebutExemple)}</td>
                  <td>Envoyer la lettre recommandée avec accusé de réception</td>
                </tr>
                <tr>
                  <td>Au plus tard {R.delaiReponseEmployeurMois} mois après la réception</td>
                  <td>{moisAvant(moisReponseLimite)}</td>
                  <td>Réponse écrite de l'employeur ; à défaut, accord réputé acquis</td>
                </tr>
                <tr>
                  <td>Dès l'attestation, dans la fenêtre des {R.delaiDemandeCaisseMois} mois</td>
                  <td>{moisAvant(moisReponseLimite)}</td>
                  <td>Déposer la demande en ligne avec l'attestation</td>
                </tr>
                <tr>
                  <td>Jour du début</td>
                  <td>{debutTexte}</td>
                  <td>Passage à temps partiel, fraction de pension due à partir de cette date</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La date d'effet exacte de la pension et le délai de traitement dépendent de la caisse :
            vérifiez-les dans votre espace personnel avant de poser votre calendrier.
          </p>

          <h2 id="montant">Comment est calculée la fraction de pension, et que deviennent les cotisations ?</h2>
          <div className="note">
            <p>
              Les montants ci-dessous sont des hypothèses d'illustration, sans lien avec un cas
              réel. Ils ne constituent ni une prévision ni un conseil personnalisé.
            </p>
          </div>
          <p>
            La pension versée est égale à 100 % de la pension provisoire moins la quotité de
            travail. Supposons un salaire brut de {euros(P.salaireBrutMensuelTempsPleinExemple)} par
            mois à temps complet, une pension provisoire entière estimée à{" "}
            {euros(P.pensionProvisoireMensuelleExemple)} par mois et une quotité de {q} %.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Calcul</th>
                  <th>Résultat mensuel brut</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Salaire à temps partiel</td>
                  <td>{euros(P.salaireBrutMensuelTempsPleinExemple)} × {q} %</td>
                  <td>{euros(salaire)}</td>
                </tr>
                <tr>
                  <td>Fraction de pension</td>
                  <td>{euros(P.pensionProvisoireMensuelleExemple)} × {fraction} %</td>
                  <td>{euros(pension)}</td>
                </tr>
                <tr>
                  <td><strong>Total</strong></td>
                  <td>{euros(salaire)} + {euros(pension)}</td>
                  <td><strong>{euros(total)}</strong>, soit {pct1(partSalaireInitial)} du salaire initial</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les cotisations continuent d'être prélevées sur le salaire à temps partiel, et vous
            pouvez choisir de surcotiser, c'est-à-dire cotiser sur la base d'un salaire à temps
            complet pour améliorer la pension définitive (F12842) ; les modalités et le coût sont à
            demander à l'employeur et à la caisse. À l'arrêt complet, la pension est recalculée en
            tenant compte de la période à temps partiel, sans pouvoir être inférieure au montant
            provisoire initial.
          </p>

          <h2 id="checklist">Check-list et documents à rassembler</h2>
          <ul>
            <li>Relevé de carrière contrôlé et estimation de la pension provisoire.</li>
            <li>Copie de la lettre recommandée et de l'accusé de réception.</li>
            <li>Réponse écrite de l'employeur, ou preuve du silence au-delà de {R.delaiReponseEmployeurMois} mois.</li>
            <li>Attestation de l'employeur à joindre à la demande en ligne.</li>
            <li>Pièce d'identité, relevé d'identité bancaire, justificatifs de situation familiale.</li>
            <li>Avenant au contrat de travail précisant la nouvelle durée de travail.</li>
          </ul>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Déposer la demande à la caisse sans l'attestation.</strong> Le dossier est
              incomplet ; l'enregistrement de {P.dossierEnregistreJours} jours laisse le temps de
              la compléter.
            </li>
            <li>
              <strong>Oublier la preuve d'envoi.</strong> Sans accusé de réception, le point de
              départ du délai de réponse est contestable.
            </li>
            <li>
              <strong>Sortir de la fourchette de {R.quotiteMin} % à {R.quotiteMax} %.</strong> En
              dehors, le versement est suspendu ; une reprise à temps plein y met fin
              définitivement.
            </li>
            <li>
              <strong>Gagner autant qu'avant.</strong> Si le revenu à temps partiel égale ou dépasse
              l'ancien revenu, la retraite progressive prend fin définitivement.
            </li>
            <li>
              <strong>Compter sur une indemnité de départ pour compenser.</strong> L'utiliser pour
              maintenir son salaire est une exclusion prévue par la fiche officielle ; renseignez-vous
              sur votre convention collective.
            </li>
            <li>
              <strong>Ignorer la suite.</strong> Poursuivre une activité après la retraite
              définitive relève du{" "}
              <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</a>.
            </li>
          </ul>

          <h2 id="quand">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ça vaut le coup quand…</th>
                  <th>À éviter ou à approfondir quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Les {R.trimestresRetraiteProgressive} trimestres sont acquis et l'employeur est ouvert à un planning précis</td>
                  <td>Il manque des trimestres : un rachat ou une régularisation peut d'abord s'imposer</td>
                </tr>
                <tr>
                  <td>Le budget tient avec le salaire réduit et la fraction de pension</td>
                  <td>Le budget exige l'ancien niveau de revenu</td>
                </tr>
                <tr>
                  <td>Vous souhaitez ralentir sans fermer la porte à une activité ensuite</td>
                  <td>Vous avez dépassé l'âge légal et préférez le cumul emploi-retraite</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Quelle est la démarche de retraite progressive auprès de l'employeur ?</h3>
          <p>
            Une lettre recommandée avec accusé de réception, au moins {P.lettreEmployeurMoisAvant}{" "}
            mois avant la date souhaitée, indiquant la durée de travail et la date de début.
            L'employeur répond dans les {R.delaiReponseEmployeurMois} mois ; sans réponse écrite et
            motivée, la demande est acceptée.
          </p>

          <h3>Quel est le délai pour une demande de retraite progressive ?</h3>
          <p>
            Deux délais s'enchaînent : {P.lettreEmployeurMoisAvant} mois minimum pour la lettre à
            l'employeur, et dépôt à la caisse au plus tôt {R.delaiDemandeCaisseMois} mois avant la
            date souhaitée. Le temps de traitement par la caisse n'est pas garanti : prévoyez de la
            marge.
          </p>

          <h3>L'employeur peut-il refuser la retraite progressive ?</h3>
          <p>
            Uniquement s'il justifie que la durée de travail demandée est incompatible avec
            l'activité économique de l'entreprise, par écrit et dans le délai de{" "}
            {R.delaiReponseEmployeurMois} mois.
          </p>

          <h3>Peut-on débloquer son PER ou son PERCO en retraite progressive ?</h3>
          {/* À VÉRIFIER : effet de la retraite progressive (pension liquidée à titre provisoire) sur la sortie d'un PER
              (CMF art. L224-1 : « au plus tôt à compter de la date de liquidation de sa pension ou de l'âge légal ») — non tranché
              par F12842 ; formulation neutre retenue. */}
          <p>
            La fiche officielle de la retraite progressive ne traite pas de l'épargne retraite. Un
            PER peut en tout cas être débloqué à partir de l'âge légal de départ ; avant, le fait
            de percevoir une fraction de pension à titre provisoire ne vaut pas forcément sortie
            du plan : interrogez le gestionnaire. Voir{" "}
            <a href="/guide/liquider-son-per-a-la-retraite-demarche">la liquidation du PER</a> et
            vérifiez le règlement de votre plan.
          </p>

          <h3>Que devient l'indemnité de départ à la retraite ?</h3>
          <p>
            Elle dépend de la convention collective et du moment où le contrat prend fin. Utilisée
            pour maintenir le salaire, elle exclut le dispositif selon la fiche officielle ; en cas
            de doute, interrogez l'employeur et un spécialiste du droit social.
          </p>

          <h3>Peut-on changer de quotité en cours de route ?</h3>
          <p>
            Oui, entre {R.quotiteMin} % et {R.quotiteMax} % : la modification se déclare à la
            Carsat, et la fraction de pension est révisée au premier jour du mois civil suivant.
          </p>

          <h3>Le prélèvement à la source s'applique-t-il à la fraction de pension ?</h3>
          <p>
            La pension est un revenu imposable ; son prélèvement relève des règles habituelles de
            l'impôt sur le revenu. Le taux applicable se règle sur impots.gouv.fr, cas par cas.
          </p>

          <h3>Que se passe-t-il à l'arrêt complet de l'activité ?</h3>
          <p>
            La fraction versée est remplacée par la pension complète, recalculée avec la période à
            temps partiel ; elle ne peut pas être inférieure au montant provisoire initial.
          </p>

          <h3>Un indépendant ou une profession libérale peut-il y prétendre ?</h3>
          <p>
            Le dispositif existe aussi pour des non-salariés, avec des modalités propres à leur
            régime et sans lettre à un employeur. Les conditions se vérifient auprès de la caisse
            concernée ; des repères figurent dans{" "}
            <a href="/independants">l'espace indépendants</a> et{" "}
            <a href="/professions-liberales">l'espace professions libérales</a>.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La retraite progressive repose sur une chronologie simple mais stricte : relevé vérifié,
            accord de l'employeur, demande à la caisse. L'essentiel des difficultés vient de la
            preuve (lettre, réponse, attestation) et du calendrier, pas de la règle de calcul.
          </p>
          <p>
            Côté épargne, la baisse de revenu peut se couvrir en partie par des retraits maîtrisés :
            notre guide sur{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a> et le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> aident à situer l'écart. Le{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>{" "}
            replace cette étape dans une stratégie d'ensemble. Si vous souhaitez caler le calendrier
            avec votre épargne, le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>{" "}
            pose le cadre, cas par cas. Pour comprendre comment un capital peut compléter la baisse de
            revenu, voir <a href="/retraite-par-capitalisation">la retraite par capitalisation</a>
            et, pour les salariés, <a href="/salaries">l'espace salariés</a>. Tout retrait sur un
            placement comporte un risque de perte en capital.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">Retraite progressive ou cumul emploi-retraite</a></li>
            <li><a href="/guide/demande-de-retraite-demarches-calendrier">Demande de retraite : démarches et calendrier</a></li>
            <li><a href="/guide/verifier-releve-de-carriere-retraite">Relevé de carrière : vérifier et corriger</a></li>
            <li><a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">Âge de départ, trimestres et durée d'assurance</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : votre caisse
              de retraite est seule compétente pour fixer vos droits et vos délais. Les règles
              citées sont celles en vigueur en novembre 2026 et peuvent évoluer ; la fiche officielle
              de référence date de novembre 2025. Le cas chiffré est une illustration
              pédagogique. Les placements en unités de compte présentent un risque de perte en
              capital ; les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Passer à temps partiel se prépare des mois à l'avance, côté employeur comme côté épargne." />
    </>
  );
}
