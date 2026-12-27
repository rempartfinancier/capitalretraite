import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { RETRAITE_PROGRESSIVE_CUMUL, V4_CUMUL_DEMARCHES, euros, pct } from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const R = RETRAITE_PROGRESSIVE_CUMUL;
const C = V4_CUMUL_DEMARCHES;
const plafond160 = R.plafondCumulPlafonneMensuel; // 2 916,85 €
const tauxSmic = R.tauxSmicCumulPlafonne; // 160
const delaiEmployeur = R.delaiMemeEmployeurMois; // 6
const seuil2027 = R.seuilCumul2027; // 7 000 €
const tauxReduction = R.tauxReductionAuDela; // 50
const ageLibre = R.ageCumulLibre; // 67
const tauxRetenu = C.tauxRevenuRetenuPlafonne; // 98,25

// ---- Exemple A : cumul plafonné (pension avant 2027) ----
const revenuRetenuA = (C.revenuActiviteMensuelA * tauxRetenu) / 100;
const totalA = C.pensionBaseMensuelleA + C.complementaireMensuelleA + revenuRetenuA;
const plafondA = Math.max(plafond160, C.dernierSalaireMensuelA);
const depassementA = Math.max(0, totalA - plafondA);
const pensionBaseApresA = Math.max(0, C.pensionBaseMensuelleA - depassementA);

// ---- Exemple B : pension prenant effet à partir de 2027, entre âge légal et 67 ans ----
const depassementB = Math.max(0, C.revenusAnnuelsB - seuil2027);
const reductionAnnuelleB = (depassementB * tauxReduction) / 100;
const reductionMensuelleB = reductionAnnuelleB / 12;
const tiersPensionB = C.pensionBaseMensuelleB / 3;
const reductionAppliqueeB = Math.min(reductionMensuelleB, tiersPensionB);

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Cumul emploi-retraite du salarié. Fiche F13243, vérifiée le 12 novembre 2026 : conditions, plafond, délai de 6 mois, déclaration, règles applicables aux pensions à partir de 2027",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13243",
  },
  {
    label:
      "Service-Public.gouv.fr — Comment faire sa demande de retraite lorsqu'on est salarié ? Fiche F13941",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13941",
  },
  {
    label:
      "Service-Public.gouv.fr — À partir de quel âge un salarié peut-il partir en retraite ? Fiche F14043, vérifiée le 14 août 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043",
  },
  {
    label:
      "Info Retraite — portail officiel inter-régimes : demande de retraite, service dédié à la demande de nouvelle retraite après un cumul",
    url: "https://www.info-retraite.fr",
  },
  {
    label:
      "L'Assurance retraite — cumul emploi-retraite, déclaration de reprise d'activité auprès de la Carsat",
    url: "https://www.lassuranceretraite.fr",
  },
  {
    label:
      "Agirc-Arrco — retraite complémentaire : demande de retraite et situation de cumul",
    url: "https://www.agirc-arrco.fr/particuliers/",
  },
];

export default function GuideCumulEmploiRetraiteDemarches() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Cumul emploi-retraite</span>
          <h1>Cumul emploi-retraite : démarches et déclarations pas à pas</h1>
          <p className="sub">
            Ce qu'il faut vérifier avant de reprendre une activité, ce qu'il faut déclarer, à qui et
            dans quel délai. Avec les règles propres aux pensions prenant effet à partir de 2027.
            Mis à jour en {C.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> pour cumuler, il faut d'abord avoir demandé toutes ses
              pensions de base et complémentaires, françaises et étrangères. La reprise d'activité
              se déclare par écrit à la Carsat dans le mois qui suit, et une reprise chez le dernier
              employeur n'est possible qu'après un délai de {delaiEmployeur} mois sans pénalité. Le plafond
              et les droits nouveaux dépendent de la date d'effet de la pension (avant ou à
              partir du 1er janvier 2027). Source principale : service-public.gouv.fr, fiche F13243.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#conditions">Quelles conditions remplir avant de reprendre une activité ?</a></li>
              <li><a href="#etapes">Comment déclarer son cumul emploi-retraite, étape par étape ?</a></li>
              <li><a href="#employeur">Peut-on reprendre chez son dernier employeur ?</a></li>
              <li><a href="#plafond">Quel plafond et quelle retenue sur la pension ?</a></li>
              <li><a href="#droits">Les cotisations créent-elles encore des droits ?</a></li>
              <li><a href="#documents">Quels documents fournir, et quand ?</a></li>
              <li><a href="#exemple">Exemples chiffrés</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Cumul, retraite progressive ou arrêt complet : comment choisir ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant d'accepter</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons un cas inventé, celui de Marc, 63 ans, ancien responsable logistique, retraité
            depuis quelques mois. Son ancienne entreprise lui propose de revenir deux jours par
            semaine. Peut-il accepter tout de suite ? Que doit-il déclarer, et sa pension va-t-elle
            baisser ? Il craint surtout qu'on la lui suspende pour un oubli de déclaration.
          </p>
          <p>
            Notre guide sur <a href="/guide/cumul-emploi-retraite-comment-ca-marche">le cumul emploi-retraite : comment ça marche</a>{" "}
            explique le principe et les limites du dispositif, et celui sur{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">la retraite progressive ou le cumul</a>{" "}
            compare les deux formules. Ici, nous partons du moment où votre décision est prise :
            quelles formalités accomplir, et dans quel ordre. Ce guide s'adresse aux salariés du
            régime général ; les autres régimes ont leurs propres modalités.
          </p>

          <h2 id="conditions">Quelles conditions remplir avant de reprendre une activité ?</h2>
          <p>
            Dans tous les cas, il faut avoir demandé et obtenu toutes les pensions de base et
            complémentaires, françaises et étrangères, auxquelles vous avez droit à l'âge de la
            reprise (fiche F13243). Avant de signer un contrat, assurez-vous de trois points :
          </p>
          <ul>
            <li>
              Votre dossier de <a href="/guide/demande-de-retraite-demarches-calendrier">demande de retraite</a>{" "}
              est déposé auprès de tous vos régimes. Un régime oublié suspend la pension de
              base dans les cas concernés.
            </li>
            <li>
              Vous savez si vous relevez du cumul <strong>intégral</strong> (sans plafond de
              revenus) ou du cumul <strong>plafonné</strong>.
            </li>
            <li>
              Vous connaissez la date d'effet de votre pension. Les règles de cumul ne sont pas les
              mêmes avant le 1er janvier 2027 et à partir de cette date.
            </li>
          </ul>

          <h2 id="etapes">Comment déclarer son cumul emploi-retraite, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Vérifier que toutes les pensions sont liquidées.</strong> Dressez la liste
              des caisses (voir <a href="/guide/verifier-releve-de-carriere-retraite">le relevé de carrière</a>)
              et contrôlez qu'aucune n'a été oubliée.
            </li>
            <li>
              <strong>Savoir quelle règle s'applique.</strong> Pour une pension prenant effet avant 2027 :
              taux plein entre 62 et 67 ans (ou à 67 ans et plus) pour le cumul intégral, ou
              activité librement cumulable ; sinon, cumul plafonné. Pour 2027 et après :
              activité librement autorisée, ou règle des {euros(seuil2027)} par an entre l'âge légal
              et {ageLibre} ans.
            </li>
            <li>
              <strong>Vérifier le délai chez le dernier employeur</strong> (voir plus bas) avant de
              signer.
            </li>
            <li>
              <strong>Déclarer la reprise à la Carsat par écrit, dans le mois suivant son début</strong>,
              avec le nom et l'adresse de l'employeur et la date de reprise (fiche F13243).
            </li>
            <li>
              <strong>Joindre les pièces attendues</strong> : attestation sur l'honneur pour le
              cumul intégral, revenus et bulletins de paie pour le cumul plafonné.
            </li>
            <li>
              <strong>Signaler tout changement de revenus.</strong> Le plafond est contrôlé en
              continu, et une variation peut déclencher une retenue.
            </li>
            <li>
              <strong>Demander la nouvelle retraite le moment venu</strong>, si l'activité ouvre
              des droits, via le service dédié du portail Info Retraite.
            </li>
          </ol>

          <h2 id="employeur">Peut-on reprendre chez son dernier employeur ?</h2>
          <p>
            Oui, mais il faut attendre {delaiEmployeur} mois après la fin du contrat qui a précédé la
            retraite. Si vous reprenez plus tôt, votre pension de base peut être suspendue du 1er
            jour du mois de reprise jusqu'au dernier jour du mois de cessation, sans dépasser la fin
            du {delaiEmployeur}e mois suivant la retraite (fiche F13243). Chez un autre employeur, la
            reprise est possible dès la retraite ou à tout moment. Marc, qui retourne dans son
            entreprise, doit donc commencer par regarder la date de début du contrat proposé.
          </p>

          <h2 id="plafond">Quel plafond et quelle retenue sur la pension ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Règle de limitation</th>
                  <th>Effet</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pension avant le 1er janvier 2027, cumul intégral</td>
                  <td>Aucun plafond de revenus</td>
                  <td>Pas de retenue</td>
                </tr>
                <tr>
                  <td>Pension avant 2027, cumul plafonné</td>
                  <td>
                    Pensions + {pct(tauxRetenu)} du revenu d'activité ne doivent pas dépasser le plus
                    avantageux entre {tauxSmic} % du Smic ({euros(plafond160)} bruts par mois) et le
                    dernier salaire
                  </td>
                  <td>La pension de base est réduite du dépassement</td>
                </tr>
                <tr>
                  <td>Pension à partir de 2027, entre l'âge légal et {ageLibre} ans</td>
                  <td>Revenus d'activité et de remplacement au-delà de {euros(seuil2027)} par an</td>
                  <td>
                    Pension réduite de {tauxReduction} % du dépassement, sans réduire une échéance de
                    plus d'{R.limiteRetenueMensuelle}
                  </td>
                </tr>
                <tr>
                  <td>À partir de {ageLibre} ans</td>
                  <td>Aucune limite</td>
                  <td>Cumul intégral</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Déclarer à temps a un intérêt direct. Dans le cumul plafonné, si la reprise est déclarée
            dans le mois, la réduction s'applique au 1er jour du mois suivant la notification de la
            Carsat ; sinon, elle prend effet dès le mois du dépassement (fiche F13243). Pour les
            pensions à partir de 2027, la fiche indique qu'une reprise non déclarée entraîne une
            suspension conservatoire de la pension.
          </p>

          <h2 id="droits">Les cotisations créent-elles encore des droits ?</h2>
          <p>
            Dans le cumul plafonné, non : l'activité n'ouvre aucun nouveau droit et les pensions ne
            sont pas recalculées.
          </p>
          <p>
            Dans le cumul intégral, elle peut ouvrir droit à une nouvelle pension auprès de la caisse
            de base concernée. Cette pension est versée sans majoration pour enfants, plafonnée
            à {R.tauxPassSecondePension} % du PASS (soit{" "}
            {euros((R.pass2026 * R.tauxPassSecondePension) / 100)} bruts par an en 2026) et obtenue
            une seule fois par caisse. Chez le dernier employeur, le supplément n'est acquis que si
            la reprise intervient au moins {delaiEmployeur} mois après la retraite. Des droits
            Agirc-Arrco complémentaires peuvent aussi être acquis.
          </p>
          <p>
            Pour les pensions à partir de 2027, de nouveaux droits ne s'ouvrent qu'à partir de {ageLibre} ans.
            Les montants exacts se lisent sur la fiche F13243 et auprès de vos caisses.
          </p>

          <h2 id="documents">Quels documents fournir, et quand ?</h2>
          <ul>
            <li>Courrier ou formulaire de déclaration de reprise : nom, adresse de l'employeur, date de début, dans le mois.</li>
            <li>Cumul intégral : attestation sur l'honneur listant les caisses qui versent une pension et certifiant avoir demandé toutes les pensions.</li>
            <li>Cumul plafonné : nature et montant des revenus, caisse de cotisation, bulletins de paie des {C.moisDernieresPaiesBulletins} derniers mois, liste des autres caisses.</li>
            <li>Temps partiel : attestation de l'employeur, le cas échéant.</li>
            <li>Plus tard, pour une nouvelle retraite : demande via le service dédié du portail, ouvert {C.delaiOuvertureServiceNouvelleRetraiteMois} mois avant la date souhaitée.</li>
          </ul>
          <p>
            Il n'y a pas de frais de dossier. Ce que le cumul peut vous coûter, c'est la retenue
            éventuelle sur la pension et l'impôt sur le revenu d'activité, qui s'ajoute aux pensions
            dans votre déclaration.
          </p>

          <h2 id="exemple">Exemples chiffrés</h2>
          <div className="note">
            <p>
              Chiffres inventés pour montrer le calcul. Montants bruts.
            </p>
          </div>
          <p>
            <strong>Cumul plafonné, pension avant 2027.</strong> Marc perçoit {euros(C.pensionBaseMensuelleA)} de
            pension de base et {euros(C.complementaireMensuelleA)} de complémentaire par mois, et reprend une
            activité à {euros(C.revenuActiviteMensuelA)} par mois ; son dernier salaire était de{" "}
            {euros(C.dernierSalaireMensuelA)}.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Étape</th>
                  <th>Calcul</th>
                  <th>Résultat mensuel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Revenu d'activité retenu</td>
                  <td>{euros(C.revenuActiviteMensuelA)} × {pct(tauxRetenu)}</td>
                  <td>{euros(revenuRetenuA)}</td>
                </tr>
                <tr>
                  <td>Total pensions + revenu retenu</td>
                  <td>{euros(C.pensionBaseMensuelleA)} + {euros(C.complementaireMensuelleA)} + {euros(revenuRetenuA)}</td>
                  <td>{euros(totalA)}</td>
                </tr>
                <tr>
                  <td>Plafond applicable</td>
                  <td>Le plus élevé de {euros(plafond160)} et {euros(C.dernierSalaireMensuelA)}</td>
                  <td>{euros(plafondA)}</td>
                </tr>
                <tr>
                  <td>Dépassement retenu sur la pension de base</td>
                  <td>{euros(totalA)} − {euros(plafondA)}</td>
                  <td>{euros(depassementA)}</td>
                </tr>
                <tr>
                  <td>Pension de base après retenue</td>
                  <td>{euros(C.pensionBaseMensuelleA)} − {euros(depassementA)}</td>
                  <td>{euros(pensionBaseApresA)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les montants sont arrondis à l'euro ; la Carsat calcule la retenue au centime. Marc peut
            donc cumuler, mais une partie de ce qu'il gagne est absorbée par la baisse de sa pension.
            Avant d'accepter, il doit comparer le total de ses revenus avec et sans l'activité.
          </p>
          <p>
            <strong>Pension à partir de 2027, entre l'âge légal et {ageLibre} ans.</strong> Avec une pension de base de{" "}
            {euros(C.pensionBaseMensuelleB)} par mois et {euros(C.revenusAnnuelsB)} de revenus d'activité par
            an, le dépassement du seuil est de {euros(C.revenusAnnuelsB)} − {euros(seuil2027)} = {euros(depassementB)}.
            La réduction vaut {tauxReduction} % × {euros(depassementB)} = {euros(reductionAnnuelleB)} par an, soit environ{" "}
            {euros(reductionMensuelleB)} par mois, inférieure au tiers de la pension ({euros(tiersPensionB)}) :
            elle s'applique donc en totalité, étalée sur les 12 mois suivants.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Reprendre avant d'avoir demandé toutes ses pensions.</strong> La pension de base
              peut être suspendue.
            </li>
            <li>
              <strong>Oublier le délai de {delaiEmployeur} mois</strong> chez le dernier employeur.
            </li>
            <li>
              <strong>Déclarer trop tard.</strong> Au-delà du mois, la réduction prend effet dès le
              mois du dépassement.
            </li>
            <li>
              <strong>Ne pas signaler une hausse de revenus.</strong> La retenue peut être
              rétroactive.
            </li>
            <li>
              <strong>Compter sur de nouveaux droits.</strong> En cumul plafonné, il n'y en a aucun.
            </li>
            <li>
              <strong>Oublier l'impôt.</strong> Pensions et salaire s'additionnent au barème : voir{" "}
              <a href="/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations">revenus locatifs et retraite : impôts et cotisations</a>.
            </li>
          </ul>

          <h2 id="quand">Cumul, retraite progressive ou arrêt complet : comment choisir ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ça vaut le coup quand…</th>
                  <th>À éviter quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Toutes les pensions sont liquidées et la reprise se fait chez un autre employeur ou après {delaiEmployeur} mois</td>
                  <td>Un régime n'a pas encore été sollicité, ou la reprise est immédiate chez le dernier employeur</td>
                </tr>
                <tr>
                  <td>Les revenus restent sous le seuil de la règle applicable à votre date d'effet</td>
                  <td>Le revenu dépasse nettement le seuil et la retenue annule la plus grande partie du gain</td>
                </tr>
                <tr>
                  <td>Vous préférez une transition à temps partiel avec pension partielle : comparez la <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive</a></td>
                  <td>Vous n'avez pas simulé le total net après impôt</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment faire la demande de cumul emploi-retraite ?</h3>
          <p>
            Vous n'avez pas d'autorisation à demander. Déclarez la reprise à la Carsat par écrit,
            dans le mois, avec une attestation sur l'honneur pour le cumul intégral ou vos bulletins
            de paie pour le cumul plafonné.
          </p>

          <h3>Quelles démarches faire auprès de son employeur ?</h3>
          <p>
            Le contrat de travail est conclu normalement. Vous pouvez avoir besoin de lui demander
            une attestation (temps partiel) ou vos bulletins de paie. Chez le dernier employeur,
            respectez le délai de {delaiEmployeur} mois.
          </p>

          <h3>Faut-il déclarer son cumul emploi-retraite à l'Agirc-Arrco ?</h3>
          <p>
            La fiche de service-public.gouv.fr ne décrit que la déclaration à la Carsat, pour le
            régime de base. Pour la complémentaire, posez la question à l'Agirc-Arrco, qui a ses
            propres règles de cumul et de nouveaux droits.
          </p>

          <h3>Quel est le délai de carence pour reprendre chez son dernier employeur ?</h3>
          <p>
            {delaiEmployeur} mois après la fin du contrat précédant la retraite ; en deçà, la pension de
            base peut être suspendue.
          </p>

          <h3>Que se passe-t-il si l'on ne déclare pas sa reprise ?</h3>
          <p>
            La réduction peut s'appliquer dès le mois du dépassement. Si votre pension prend effet à
            partir de 2027, elle est suspendue à titre conservatoire (fiche F13243).
          </p>

          <h3>Peut-on cumuler sans limite après 67 ans ?</h3>
          <p>
            Oui pour les pensions concernées par la règle de 2027 : à partir de {ageLibre} ans, le cumul est
            intégral. Avant cet âge, la règle dépend de la date d'effet de la pension.
          </p>

          <h3>Le cumul emploi-retraite donne-t-il de nouveaux droits ?</h3>
          <p>
            Pas en cumul plafonné. En cumul intégral ou à partir de {ageLibre} ans selon les cas, une nouvelle
            pension est possible, plafonnée.
          </p>

          <h3>Faut-il refaire une demande de retraite à la fin du cumul ?</h3>
          <p>
            Oui, si l'activité a ouvert des droits : la demande se fait via le service dédié du
            portail Info Retraite, ouvert {C.delaiOuvertureServiceNouvelleRetraiteMois} mois avant la date souhaitée.
          </p>

          <h2 id="synthese">Avant d'accepter</h2>
          <p>
            Commencez par la date d'effet de votre pension : selon qu'elle tombe avant ou après le
            1er janvier 2027, ni le plafond ni les droits nouveaux ne sont les mêmes. Respectez
            ensuite l'ordre, c'est-à-dire les pensions liquidées d'abord, la reprise après.
          </p>
          <p>
            Pour savoir où en sont vos revenus sans cette activité, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Notre{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>{" "}
            couvre les autres décisions à prendre à cette période. Et si vous hésitez entre
            travailler encore et puiser dans votre épargne, parlons-en lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/cumul-emploi-retraite-comment-ca-marche">Cumul emploi-retraite : comment ça marche</a></li>
            <li><a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">Retraite progressive ou cumul emploi-retraite</a></li>
            <li><a href="/guide/demande-de-retraite-demarches-calendrier">Demande de retraite : démarches et calendrier</a></li>
            <li><a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">Âge de départ et trimestres</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : votre
              caisse de retraite est seule compétente pour apprécier votre situation. Les règles
              citées sont celles en vigueur en novembre 2026 et peuvent évoluer ; celles qui
              s'appliquent aux pensions à partir du 1er janvier 2027 sont récentes. Les placements
              en unités de compte présentent un risque de perte en capital ; les performances
              passées ne préjugent pas des performances futures.
            </p>
          </div>
          <p>
            À lire aussi : le <a href="/retraite-par-capitalisation">guide de la retraite par capitalisation</a> et l'<a href="/salaries">espace salariés</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Reprendre une activité en retraite se prépare. Votre épargne aussi : faisons le point." />
    </>
  );
}
