import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  REGIME_GENERAL,
  ILLUSTRATIF,
  V3_REG_DEMANDE,
  V4_RECONSTITUTION_CARRIERE,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const C = V4_RECONSTITUTION_CARRIERE;
const moisReleve = V3_REG_DEMANDE.moisReleveEtSimulation;

const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 1 }) + " %";

// ---- Exemple : un an non validé, effet de la seule décote sur une pension type ----
const trimManquants = C.trimestresAnneeManquanteExemple;
const decotePct = REGIME_GENERAL.decoteParTrimestre * trimManquants;
const perteMensuelle = (ILLUSTRATIF.pensionMensuelleIllustrative * decotePct) / 100;
const perteAnnuelle = perteMensuelle * 12;
const perteCumulee = perteAnnuelle * C.dureeRetraiteExempleAns;

const sources = [
  {
    label:
      "L'Assurance retraite — Compléter ma carrière et déclarer mes enfants : service en ligne pour ajouter une période et transmettre les justificatifs",
    url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/annexe/services-en-ligne/completer-ma-carriere.html",
  },
  {
    label:
      "L'Assurance retraite — Mes démarches retraite : mise à jour du relevé, conservation des justificatifs",
    url: "https://www.lassuranceretraite.fr/portail-info/portail-info/home/actif/age-depart/demarches-retraite.html",
  },
  {
    label:
      "Info Retraite — portail officiel inter-régimes : compte retraite, relevé de carrière tous régimes",
    url: "https://www.info-retraite.fr",
  },
  {
    label: "Agirc-Arrco — Demander sa retraite complémentaire et mettre à jour sa carrière",
    url: "https://www.agirc-arrco.fr/particuliers/ma-retraite/demander-ma-retraite/faire-ma-demande-de-retraite/",
  },
  {
    label:
      "Service-Public.gouv.fr — Comment est calculée la retraite quand on a cotisé à plusieurs régimes ? Fiche F31666",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31666",
  },
  {
    label:
      "Service-Public.gouv.fr — Comment faire sa demande de retraite lorsqu'on est salarié ? Fiche F13941",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13941",
  },
  {
    label: "Légifrance — Code de la sécurité sociale (textes en vigueur)",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideReconstitutionCarriere() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Procédure de correction</span>
          <h1>Reconstitution de carrière : comment la demander et quels justificatifs fournir</h1>
          <p className="sub">
            Une période manque sur votre relevé ? Voici la marche à suivre pour la faire reconnaître :
            pièces à retrouver, démarche en ligne, interlocuteurs et délais. Mis à jour en{" "}
            {C.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> demander une « reconstitution » ou une « régularisation »
              de carrière consiste à faire ajouter à votre relevé une période absente ou
              incomplète, en la prouvant. La démarche se fait en ligne dans votre espace personnel
              (service « Compléter ma carrière » de l'Assurance retraite), avec des justificatifs :
              bulletins de salaire en priorité, à défaut attestation de l'employeur ou certificat de
              travail. Chaque régime (Assurance retraite, Agirc-Arrco, autres caisses) corrige ses
              propres données. Aucun délai de traitement n'est garanti : commencez environ{" "}
              {moisReleve} mois avant votre départ.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#quand">Quand faut-il demander une reconstitution ?</a></li>
              <li><a href="#etapes">Comment demander une reconstitution de carrière, étape par étape ?</a></li>
              <li><a href="#justificatifs">Quels justificatifs fournir, période par période ?</a></li>
              <li><a href="#introuvables">Que faire quand les bulletins sont introuvables ?</a></li>
              <li><a href="#interlocuteurs">Qui contacter selon le régime ?</a></li>
              <li><a href="#delais">Quels délais, et y a-t-il une prescription ?</a></li>
              <li><a href="#exemple">Exemple chiffré : ce que peut valoir une année retrouvée</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand-vaut">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons Karim, 60 ans, ancien salarié de plusieurs entreprises (cas composite, sans
            lien avec une situation réelle). En consultant son relevé, il constate qu'un employeur
            des années 1990 a disparu du document et qu'une année semble comptée à un seul
            trimestre. Il n'a gardé que quelques bulletins. Que faire, dans quel ordre, auprès de
            qui ?
          </p>
          <p>
            Ce guide traite la <strong>procédure de correction</strong>. Pour repérer les anomalies
            et comprendre pourquoi un relevé peut être incomplet, voir notre guide sur{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">la vérification du relevé de carrière</a>.
            Pour le calendrier de la demande de retraite elle-même, voir{" "}
            <a href="/guide/demande-de-retraite-demarches-calendrier">demande de retraite : démarches et calendrier</a>.
            Les trimestres qui comptent sont expliqués dans{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">notre guide âge de départ et trimestres</a>.
          </p>

          <h2 id="quand">Quand faut-il demander une reconstitution ?</h2>
          <p>
            Dès que le relevé ne reflète pas votre carrière : un employeur absent, une année avec
            moins de trimestres que prévu, un salaire manifestement erroné, une période de
            chômage, de maladie, de service national ou à l'étranger non reprise. Certaines
            périodes (trimestres pour enfants, chômage indemnisé, activité à l'étranger)
            n'apparaissent pas toujours automatiquement et se déclarent lors de la régularisation,
            selon l'Assurance retraite.
          </p>
          <p>
            Le bon moment est bien avant le départ : le dossier est parfois long à constituer, et
            une pièce ancienne est plus difficile à retrouver avec le temps. Un trimestre non
            reconnu pèse sur la décote, la durée d'assurance et parfois l'âge de départ : voir{" "}
            <a href="/guide/surcote-decote-retraite">surcote et décote</a>.
          </p>

          <h2 id="etapes">Comment demander une reconstitution de carrière, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Télécharger le relevé tous régimes</strong> sur info-retraite.fr et lister
              chaque anomalie (période, employeur, régime concerné).
            </li>
            <li>
              <strong>Retrouver les pièces</strong> pour chaque anomalie (voir la liste plus bas) :
              bulletins, contrats, attestations.
            </li>
            <li>
              <strong>Ouvrir le service en ligne</strong> « Compléter ma carrière et déclarer mes
              enfants » de l'espace personnel de l'Assurance retraite, ajouter la période manquante
              et indiquer l'employeur ou la nature de la période.
            </li>
            <li>
              <strong>Joindre les justificatifs</strong> : une demande par période, pièces nommées
              clairement, lisibles.
            </li>
            <li>
              <strong>Valider et conserver l'accusé</strong>. Un conseiller vérifie ; vous recevez
              un message quand le dossier est traité.
            </li>
            <li>
              <strong>Faire de même pour la retraite complémentaire</strong> si la période concerne
              l'Agirc-Arrco : ses bulletins sont réclamés lorsqu'une période salariée est absente
              ou incomplète.
            </li>
            <li>
              <strong>Vérifier le relevé actualisé.</strong> Une correction n'est acquise qu'une
              fois visible sur le relevé ; relancez par la messagerie sécurisée si besoin.
            </li>
          </ol>

          <h2 id="justificatifs">Quels justificatifs fournir, période par période ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Période</th>
                  <th>Justificatifs à privilégier</th>
                  <th>À défaut</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Activité salariée</td>
                  <td>Bulletins de salaire</td>
                  <td>Attestation conforme au livre de paie, puis certificat ou contrat de travail</td>
                </tr>
                <tr>
                  <td>Chômage indemnisé</td>
                  <td>Attestations de l'organisme d'indemnisation, notifications</td>
                  <td>Relevés de versement des allocations</td>
                </tr>
                <tr>
                  <td>Maladie, maternité, invalidité</td>
                  <td>Décomptes d'indemnités journalières, notifications</td>
                  <td>Attestations de la caisse d'assurance maladie</td>
                </tr>
                <tr>
                  <td>Service national</td>
                  <td>Livret militaire ou attestation de service</td>
                  <td>Demande auprès des archives compétentes</td>
                </tr>
                <tr>
                  <td>Enfants (majorations, trimestres)</td>
                  <td>Livret de famille, actes de naissance</td>
                  <td>Extraits d'acte de naissance</td>
                </tr>
                <tr>
                  <td>Activité à l'étranger</td>
                  <td>Contrats, attestations, relevés de l'organisme étranger</td>
                  <td>Contact avec la caisse étrangère ou le centre de liaison</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La liste exacte dépend de votre situation : l'outil « Mes justificatifs » du portail et
            les messages de la caisse font foi. Conservez désormais vos bulletins et attestations :
            le meilleur justificatif est celui qu'on a gardé.
          </p>

          <h2 id="introuvables">Que faire quand les bulletins sont introuvables ?</h2>
          <ul>
            <li>
              <strong>Demander une attestation à l'employeur.</strong> S'il n'a plus les bulletins,
              il peut délivrer une attestation de salaire ou de rémunération ; il n'est pas toujours
              tenu de fournir un duplicata.
            </li>
            <li>
              <strong>Prévenir la caisse de l'absence de bulletins.</strong> Elle peut effectuer ses
              propres recherches dans ses archives de déclarations employeur et auprès des organismes
              concernés.
            </li>
            <li>
              <strong>Rassembler des preuves indirectes</strong> : certificat de travail, contrat,
              relevés bancaires montrant des virements, avis d'imposition, attestation
              d'anciens collègues. Leur recevabilité est appréciée par la caisse.
            </li>
            <li>
              <strong>Employeur disparu :</strong> signalez-le ; des voies de régularisation
              existent selon la situation et l'ancienneté, à voir avec la caisse.
            </li>
          </ul>

          <h2 id="interlocuteurs">Qui contacter selon le régime ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Régime</th><th>Interlocuteur</th><th>Démarche</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Salariés du privé, retraite de base</td>
                  <td>Carsat (Assurance retraite)</td>
                  <td>Service « Compléter ma carrière », messagerie sécurisée</td>
                </tr>
                <tr>
                  <td>Salariés du privé, retraite complémentaire</td>
                  <td>Agirc-Arrco</td>
                  <td>Mise à jour de carrière avec bulletins sur l'espace personnel</td>
                </tr>
                <tr>
                  <td>Indépendants, agricoles, professions libérales, fonction publique</td>
                  <td>Caisse concernée (voir fiche F2504 de service-public.gouv.fr pour les identifier)</td>
                  <td>Espace personnel de la caisse ou formulaire</td>
                </tr>
                <tr>
                  <td>Carrière à l'étranger</td>
                  <td>Organisme étranger, via Info Retraite</td>
                  <td>Selon pays et accords</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Chaque régime calcule sa part (service-public.gouv.fr, F31666) : corriger l'un ne
            corrige pas automatiquement l'autre.
          </p>

          <h2 id="delais">Quels délais, et y a-t-il une prescription ?</h2>
          <p>
            Aucun délai de traitement garanti n'est publié pour la reconstitution : il varie avec
            la complexité du dossier et la charge de la caisse. D'où le conseil de s'y prendre
            environ {moisReleve} mois avant le départ, c'est-à-dire bien avant la demande de
            retraite elle-même (voir{" "}
            <a href="/guide/demande-de-retraite-demarches-calendrier">le calendrier de départ</a>).
          </p>
          <p>
            La question de la prescription (jusqu'à quand une période ou un salaire peut être
            réclamé) dépend de la nature de la période, de la responsabilité de l'employeur et de
            la règle applicable à la date des faits. Nous ne la chiffrons pas ici : demandez à votre
            caisse une réponse écrite pour votre cas, ou à un juriste en droit social. En pratique,
            plus la période est ancienne, plus la preuve se complique : agissez tôt.
          </p>

          <h2 id="exemple">Exemple chiffré : ce que peut valoir une année retrouvée</h2>
          <div className="note">
            <p>
              Illustration pédagogique, sans lien avec un cas réel. Elle isole le seul effet de la
              décote sur une pension type ; elle ne s'applique que si la durée d'assurance requise
              n'est pas atteinte, et ne prévoit pas le résultat d'un dossier.
            </p>
          </div>
          <p>
            Reprenons Karim. Une année (soit {trimManquants} trimestres) n'est pas validée sur son
            relevé. S'il part sans la durée requise et avant l'âge du taux plein automatique, la
            décote est de {REGIME_GENERAL.decoteParTrimestre} % par trimestre manquant.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Poste</th><th>Calcul</th><th>Résultat</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Décote liée à l'année manquante</td>
                  <td>{REGIME_GENERAL.decoteParTrimestre} % × {trimManquants} trimestres</td>
                  <td>{pct1(decotePct)}</td>
                </tr>
                <tr>
                  <td>Perte mensuelle brute</td>
                  <td>{euros(ILLUSTRATIF.pensionMensuelleIllustrative)} × {pct1(decotePct)}</td>
                  <td>{euros(perteMensuelle)}</td>
                </tr>
                <tr>
                  <td>Perte annuelle brute</td>
                  <td>{euros(perteMensuelle)} × 12</td>
                  <td>{euros(perteAnnuelle)}</td>
                </tr>
                <tr>
                  <td>Perte cumulée sur {C.dureeRetraiteExempleAns} ans de retraite</td>
                  <td>{euros(perteAnnuelle)} × {C.dureeRetraiteExempleAns}</td>
                  <td>{euros(perteCumulee)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'enjeu d'un dossier de reconstitution peut donc se compter en milliers d'euros de
            pension, alors que la démarche est gratuite, là où un rachat de trimestres se paie (voir{" "}
            <a href="/guide/racheter-des-trimestres-demarche-option-deduction">la démarche de rachat</a>).
            Rien n'assure que la période sera reconnue : tout dépend des preuves.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li><strong>Attendre la demande de retraite.</strong> Une correction tardive retarde la liquidation.</li>
            <li><strong>Envoyer un dossier groupé et brouillon.</strong> Une période, un envoi, des pièces lisibles.</li>
            <li><strong>Racheter ce qui est à corriger.</strong> Une période oubliée se rétablit gratuitement ; un rachat se paie.</li>
            <li><strong>Ne corriger qu'un régime.</strong> Base et complémentaire sont distinctes.</li>
            <li><strong>Jeter ses bulletins.</strong> Conservez-les jusqu'à la liquidation de la retraite, et au-delà par prudence.</li>
            <li><strong>Croire à une correction acquise sans la voir.</strong> Contrôlez le relevé actualisé.</li>
          </ul>

          <h2 id="quand-vaut">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Ça vaut le coup quand…</th><th>À éviter ou à repousser quand…</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Il manque des trimestres pour la durée requise, et vous avez des preuves</td>
                  <td>La durée d'assurance est déjà atteinte et le manque n'a aucun effet</td>
                </tr>
                <tr>
                  <td>Vous êtes à plusieurs années du départ</td>
                  <td>Vous n'avez aucune trace de la période et aucun employeur identifiable</td>
                </tr>
                <tr>
                  <td>Une carrière longue ou un départ anticipé est en jeu</td>
                  <td>Vous confondez erreur de report et trimestre réellement non cotisé (rachat)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment demander une reconstitution de carrière ?</h3>
          <p>
            Dans l'espace personnel de l'Assurance retraite, via le service « Compléter ma carrière
            et déclarer mes enfants » : ajoutez la période, joignez les justificatifs, validez.
          </p>

          <h3>Quels justificatifs pour une reconstitution de carrière ?</h3>
          <p>
            Les bulletins de salaire en priorité ; à défaut, une attestation de l'employeur conforme
            au livre de paie, puis un certificat ou un contrat de travail. D'autres pièces pour le
            chômage, la maladie, le service national.
          </p>

          <h3>Combien de temps prend une reconstitution de carrière ?</h3>
          <p>
            Aucun délai n'est garanti ; il dépend du dossier. Commencez environ {moisReleve} mois
            avant le départ.
          </p>

          <h3>Que faire si mon ancien employeur n'existe plus ?</h3>
          <p>
            Signalez-le à la caisse, qui peut chercher dans ses archives. Rassemblez vos preuves
            indirectes (contrat, certificat, relevés).
          </p>

          <h3>Faut-il payer pour reconstituer sa carrière ?</h3>
          <p>
            Non, la régularisation d'une période réellement travaillée est gratuite. Le rachat de
            trimestres, lui, est payant.
          </p>

          <h3>Y a-t-il une prescription pour réclamer des trimestres ?</h3>
          <p>
            Cela dépend de la nature de la période et de la règle applicable. Demandez une réponse
            écrite à la caisse pour votre cas.
          </p>

          <h3>Les périodes de chômage sont-elles reprises automatiquement ?</h3>
          <p>
            Pas toujours : certaines doivent être déclarées avec les attestations de l'organisme
            d'indemnisation.
          </p>

          <h3>Après une correction, que faire ?</h3>
          <p>
            Vérifiez le relevé actualisé, puis relancez le contrôle de l'estimation de pension.
            Voir <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension</a>.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La reconstitution de carrière est une démarche gratuite dont le succès tient à la
            preuve : mieux vaut un dossier propre, période par période, et lancé tôt. Elle précède
            toute décision de rachat, qui n'a de sens que pour un manque réel.
          </p>
          <p>
            Pour mesurer l'impact sur vos revenus de retraite, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> et notre{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>{" "}
            donnent le cadre ; le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>{" "}
            aide à articuler carrière et épargne, cas par cas. Si une pension du régime général
            laisse un écart de revenus, la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> est une piste
            parmi d'autres, avec un risque de perte en capital. Les <a href="/salaries">salariés</a>,
            les <a href="/independants">indépendants</a> et les{" "}
            <a href="/professions-liberales">professions libérales</a> relèvent de caisses
            différentes : chacun dispose d'un espace dédié.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/verifier-releve-de-carriere-retraite">Relevé de carrière : comment le vérifier</a></li>
            <li><a href="/guide/racheter-des-trimestres-demarche-option-deduction">Racheter des trimestres : la démarche</a></li>
            <li><a href="/guide/demande-de-retraite-demarches-calendrier">Demande de retraite : démarches et calendrier</a></li>
            <li><a href="/guide/retraite-anticipee-carriere-longue-conditions">Retraite anticipée pour carrière longue</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : seule la
              caisse concernée peut reconnaître une période et en fixer les effets. Les règles
              citées sont celles en vigueur en novembre 2026 et peuvent évoluer. Le cas chiffré est
              une illustration pédagogique. Les placements en unités de compte présentent un risque
              de perte en capital ; les performances passées ne préjugent pas des performances
              futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Une carrière corrigée à temps, c'est une pension calculée sur des bases justes. Faisons le point sur la vôtre." />
    </>
  );
}
