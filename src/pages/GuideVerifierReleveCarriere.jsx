import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  REGIME_GENERAL,
  ILLUSTRATIF,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

// Coût illustratif d'un trimestre manquant par le seul canal de la décote,
// calculé depuis les hypothèses centralisées (jamais de taux écrit en dur).
// N'intègre volontairement pas l'effet de proratisation, décrit en texte :
// il dépend de la durée d'assurance requise, propre à chaque génération.
const pensionMensuelle = ILLUSTRATIF.pensionMensuelleIllustrative;
const perteMensuelleUnTrimestre = Math.round(
  pensionMensuelle * (REGIME_GENERAL.decoteParTrimestre / 100)
);
const perteAnnuelleUnTrimestre = perteMensuelleUnTrimestre * 12;
const perteMensuelleQuatreTrimestres = pensionMensuelle * ((4 * REGIME_GENERAL.decoteParTrimestre) / 100);
const decoteMaximalePct = REGIME_GENERAL.decotePlafondTrimestres * REGIME_GENERAL.decoteParTrimestre;

export default function GuideVerifierReleveCarriere() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Relevé de carrière</span>
          <h1>Relevé de carrière : comment le vérifier et faire corriger les erreurs</h1>
          <p className="sub">
            Le montant de votre pension, la date de votre taux plein et l'intérêt d'un rachat de
            trimestres dépendent de ce document. Peu de gens l'ouvrent avant 60 ans.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> votre relevé de carrière recense les trimestres et les
              rémunérations retenus par chacun de vos régimes de retraite. Il est constitué à
              partir des déclarations de vos employeurs successifs, parfois sur plus de quarante ans.
              Il peut donc comporter des oublis, et c'est à vous de les repérer. Un trimestre
              manquant à tort se rétablit sur justificatifs, gratuitement, tant que les pièces
              existent encore. Découvert le jour de la liquidation, il ne se rétablit parfois plus,
              ou se rachète au prix fort. N'attendez pas 62 ans pour ouvrir ce document.
            </p>
          </div>

          <p>
            Faut-il racheter des trimestres ? Partir à 63 ou à 65 ans ? Viser la surcote, ou
            prolonger en cumul emploi-retraite ? Pour répondre, il faut d'abord savoir combien de
            trimestres sont réellement enregistrés à votre nom. Un relevé peut comporter des
            anomalies, surtout sur les débuts de carrière, les changements de statut et les employeurs
            disparus. Le contrôler prend peu de temps au regard de ce qui est en jeu, et pourtant on
            le remet souvent à plus tard.
          </p>
          <p>
            Nous expliquons ici où trouver ce document, comment le lire, ce qu'il faut y chercher et
            comment faire corriger ce qui est faux. Le calcul de la décote et de la surcote est dans{" "}
            <a href="/guide/surcote-decote-retraite">un guide séparé</a>.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#quoi">1. Ce que contient le relevé de carrière</a></li>
              <li><a href="#quand">2. Quand le vérifier : entre 45 et 55 ans</a></li>
              <li><a href="#erreurs">3. Les six périodes où les oublis se concentrent</a></li>
              <li><a href="#cout">4. Ce que coûte un trimestre manquant</a></li>
              <li><a href="#corriger">5. La procédure de rectification, étape par étape</a></li>
              <li><a href="#fonctionnaires">6. Le cas des fonctionnaires</a></li>
              <li><a href="#checklist">Check-list : votre vérification en une heure</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
            </ol>
          </div>

          <h2 id="quoi">1. Ce que contient le relevé de carrière</h2>
          <p>
            Le relevé de carrière est le récapitulatif, année par année, des droits enregistrés à
            votre nom : les trimestres validés et les rémunérations portées au compte pour la
            retraite de base, les points acquis pour les régimes complémentaires. Il est alimenté
            par les déclarations sociales de vos employeurs successifs, auxquelles s'ajoutent les
            périodes assimilées transmises par d'autres organismes (chômage indemnisé, maladie,
            maternité). Il se consulte en ligne sur{" "}
            <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">
              info-retraite.fr
            </a>
            , le portail qui réunit les droits de tous les régimes auxquels vous avez cotisé. Passez
            par lui si vous avez changé de statut au cours de votre carrière.
          </p>
          <p>
            Le relevé recense vos droits, mais ne calcule pas le montant de votre pension. Il compte
            en trimestres, et un trimestre de retraite ne correspond pas à trois mois de présence dans
            l'entreprise : il se valide à partir d'un montant de rémunération soumise à cotisation.
            On peut donc valider quatre trimestres en travaillant une partie de l'année, ou n'en
            valider qu'un ou deux sur une année entière de temps très partiel. Enfin, une période vide
            n'est pas toujours une erreur, car certaines n'ouvrent aucun droit. Tout le travail de
            vérification consiste à distinguer les deux.
          </p>
          <p>
            Vous recevrez aussi deux documents plus complets. Le relevé de situation individuelle est
            adressé périodiquement à partir du milieu de carrière. L'estimation indicative globale,
            envoyée à l'approche de l'âge de départ, y ajoute une projection de pension selon
            plusieurs âges de liquidation. Vous n'avez pas à les attendre pour consulter votre compte
            en ligne.
          </p>

          <h2 id="quand">2. Quand le vérifier : entre 45 et 55 ans</h2>
          <p>
            Pour corriger un relevé, il faut des justificatifs : bulletins de salaire, contrats,
            attestations d'employeur ou d'organismes sociaux. Avec les années, ces pièces se perdent,
            des entreprises disparaissent et on oublie les dates. Une période ancienne devient chaque
            année un peu plus difficile à reconstituer.
          </p>
          <p>
            À 50 ans, vous avez aussi le temps de réagir. Vous pouvez encore cotiser, racheter des
            trimestres, décaler votre départ de quelques mois ou épargner davantage. Chacune de ces
            décisions demande des mois, parfois des années, pour produire son effet. Si vous découvrez
            la même anomalie en déposant votre dossier de liquidation, la date est fixée, le dossier
            est en cours, et il ne reste guère qu'à repousser le départ.
          </p>
          <p>
            Nous vous suggérons une vérification sérieuse entre 45 et 55 ans, puis un contrôle
            rapide tous les trois à cinq ans. Refaites-la après chaque changement de statut
            (passage du privé au public, création d'entreprise, expatriation, longue interruption).
            Vous aurez besoin de ce nombre de trimestres pour estimer votre besoin d'épargne : c'est
            de là que part notre{" "}
            <a href="/guide/combien-faut-il-epargner-pour-la-retraite">guide sur le montant à
            épargner pour la retraite</a>.
          </p>

          <h2 id="erreurs">3. Les six périodes où les oublis se concentrent</h2>
          <p>
            Les anomalies ne sont pas réparties au hasard sur une carrière. Commencez par ces six
            périodes, celles où les déclarations avaient le plus de chances de se perdre.
          </p>
          <ol>
            <li>
              <strong>Les débuts de carrière.</strong> Jobs d'été, contrats courts, apprentissage,
              stages rémunérés, premiers emplois chez un employeur qui n'existe plus. C'est là que
              les oublis sont les plus fréquents, et que les justificatifs sont les plus difficiles à
              retrouver.
            </li>
            <li>
              <strong>Les périodes non travaillées assimilées.</strong> Chômage indemnisé, arrêts
              maladie longs, congé maternité, invalidité : ces périodes peuvent ouvrir des droits
              sans cotisation, à condition d'avoir été correctement transmises par l'organisme
              payeur au régime de retraite. Ce n'est pas toujours le cas.
            </li>
            <li>
              <strong>Les changements de régime.</strong> Passage du privé au public ou l'inverse,
              installation à son compte, statut de conjoint collaborateur, périodes en tant que
              travailleur indépendant : à chaque passage d'un régime à l'autre, une information peut
              se perdre.
            </li>
            <li>
              <strong>Les années à l'étranger.</strong> Expatriation, détachement, carrière partielle
              dans un autre pays de l'Union européenne ou dans un pays lié par une convention : ces
              droits existent mais n'apparaissent pas d'eux-mêmes sur un relevé français. À vous de
              les déclarer et de les justifier.
            </li>
            <li>
              <strong>Le service national, pour les générations concernées.</strong> Régulièrement
              absent des relevés alors qu'il ouvre des droits.
            </li>
            <li>
              <strong>Les majorations liées aux enfants.</strong> Trimestres au titre de la
              maternité, de l'éducation ou de l'adoption, périodes de congé parental : leur
              attribution obéit à des règles précises, et on pense rarement à vérifier qu'ils
              figurent sur le relevé.
            </li>
          </ol>
          <p>
            Plus rare, mais plus grave : l'employeur qui a prélevé les cotisations sur le bulletin de
            salaire sans jamais les reverser. Dans ce cas, le bulletin de salaire fait foi.
            Conservez-les tous, sans limite de durée, jusqu'à la liquidation de la pension.
          </p>

          <h2 id="cout">4. Ce que coûte un trimestre manquant</h2>
          <p>
            Un trimestre absent du relevé peut vous pénaliser deux fois. Il y a d'abord la décote. Si
            vous partez sans la durée d'assurance requise et
            avant l'âge du taux plein automatique ({REGIME_GENERAL.ageTauxPleinAutomatique} ans au
            régime général), chaque trimestre manquant minore définitivement la pension de base
            de {pct(REGIME_GENERAL.decoteParTrimestre)}, dans la limite de{" "}
            {REGIME_GENERAL.decotePlafondTrimestres} trimestres, soit {pct(decoteMaximalePct)} au
            maximum. Le calcul est détaillé dans{" "}
            <a href="/guide/surcote-decote-retraite">notre guide sur la surcote et la décote</a>.
          </p>
          <p>
            Il y a ensuite la proratisation : la pension de base est calculée au prorata de la durée
            d'assurance effectivement validée, rapportée à la durée requise. Le trimestre manquant
            pèse alors une seconde fois, indépendamment de la décote.
          </p>
          <div className="note">
            <p>
              Le calcul qui suit part d'une pension de base fictive de {euros(pensionMensuelle)} par
              mois (valeur d'illustration du site, révisée en {HYPOTHESES_MAJ}). Il ne mesure que la
              décote, sans la proratisation ni les règles propres aux régimes complémentaires.
            </p>
          </div>
          <p>
            Sur cette base, un seul trimestre manquant à tort représenterait de l'ordre de{" "}
            {euros(perteMensuelleUnTrimestre)} de pension mensuelle en moins, soit environ{" "}
            {euros(perteAnnuelleUnTrimestre)} chaque année, pendant
            toute la retraite. Une année entière oubliée, soit quatre trimestres, porte
            l'écart à environ {euros(perteMensuelleQuatreTrimestres)} par mois. Pour corriger, il faut
            seulement prendre le temps de retrouver des bulletins de salaire et d'envoyer un courrier.
            Peu de décisions de préparation à la retraite rapportent autant pour si peu d'effort.
          </p>
          <p>
            N'achetez donc jamais un trimestre avant d'avoir vérifié votre relevé. Le rachat est
            possible dans la limite de {REGIME_GENERAL.rachatTrimestresPlafond} trimestres, mais il
            coûte parfois plusieurs milliers d'euros l'unité selon l'âge et les revenus (voir{" "}
            <a href="/guide/combien-coute-rachat-trimestres-retraite">
              notre guide sur le coût du rachat de trimestres
            </a>
            ). Un trimestre manquant à tort doit être rétabli, et c'est gratuit.
          </p>

          <h2 id="corriger">5. La procédure de rectification, étape par étape</h2>
          <ol>
            <li>
              <strong>Rassemblez le relevé complet.</strong> Connectez-vous à votre compte sur{" "}
              <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">
                info-retraite.fr
              </a>{" "}
              et téléchargez le relevé tous régimes. Travaillez sur le document intégral : l'écran de
              synthèse ne suffit pas.
            </li>
            <li>
              <strong>Reconstituez votre chronologie en parallèle.</strong> Sur une feuille, listez
              vos années d'activité, employeur par employeur, avec les dates de début et de fin,
              y compris les contrats courts et les périodes non travaillées. C'est à cette liste que
              vous comparerez le relevé.
            </li>
            <li>
              <strong>Comparez ligne à ligne et marquez les écarts.</strong> Année manquante,
              nombre de trimestres inférieur à ce que la période justifie, employeur absent,
              rémunération manifestement erronée, période à l'étranger non reprise.
            </li>
            <li>
              <strong>Réunissez les justificatifs de chaque écart.</strong> Bulletins de salaire
              (les plus probants), contrat de travail, certificat de travail, attestation
              d'employeur, attestations de l'organisme d'indemnisation pour les périodes de chômage
              ou de maladie, livret militaire, actes de naissance pour les majorations liées aux
              enfants.
            </li>
            <li>
              <strong>Adressez la demande de rectification au régime concerné</strong>, en
              privilégiant la messagerie sécurisée de votre compte retraite, qui conserve une trace
              horodatée. Faites une demande par anomalie, avec les pièces correspondantes : les
              dossiers groupés et non documentés se traitent mal.
            </li>
            <li>
              <strong>Conservez tout et relancez.</strong> Gardez copie des envois et des accusés
              de réception, et vérifiez sur le relevé actualisé que la correction a bien été
              intégrée. Tant qu'elle n'y figure pas, elle n'est pas acquise.
            </li>
          </ol>
          <p>
            Une pièce peut être définitivement introuvable, parce que l'employeur a été liquidé ou les
            archives détruites. Tout n'est pas forcément perdu : des voies de régularisation existent
            dans certains cas. Adressez-vous au régime concerné ou à un professionnel de la retraite,
            vous gagnerez du temps. Plus la période est ancienne, plus il faut s'y prendre tôt.
          </p>

          <h2 id="fonctionnaires">6. Le cas des fonctionnaires</h2>
          <p>
            Si vous êtes agent public, votre carrière est suivie par le régime de retraite de votre
            employeur. Les documents, les interlocuteurs et les points à contrôler ne sont pas tout à
            fait les mêmes qu'au régime général.
          </p>
          <p>
            Regardez d'abord les périodes passées hors de la fonction publique : contrats de droit
            privé avant titularisation, vacations, années comme agent contractuel. Elles relèvent
            d'un autre régime et sont une source classique d'écarts. Vérifiez ensuite les droits
            acquis sur vos primes et indemnités dans le régime additionnel de la fonction publique,
            distinct de la pension principale et souvent oublié.
          </p>
          <p>
            Si vous avez travaillé dans le public et dans le privé, le portail inter-régimes reste le
            plus simple pour tout voir au même endroit. Pour savoir comment compléter cette pension,
            lisez{" "}
            <a href="/guide/retraite-fonctionnaires-completer">
              notre guide sur la retraite des fonctionnaires
            </a>
            .
          </p>

          <h2 id="checklist">Check-list : votre vérification en une heure</h2>
          <ol>
            <li>
              <strong>Créez ou retrouvez votre accès</strong> au compte retraite sur le portail
              inter-régimes, et téléchargez le relevé tous régimes en PDF.
            </li>
            <li>
              <strong>Écrivez votre chronologie de carrière de mémoire</strong>, avant de lire le
              relevé en détail. Les oublis se voient mieux ainsi.
            </li>
            <li>
              <strong>Contrôlez en priorité les cinq premières années</strong> de votre vie active.
            </li>
            <li>
              <strong>Vérifiez chaque période non travaillée</strong> (chômage, maladie, maternité,
              service national) et chaque changement d'employeur ou de statut.
            </li>
            <li>
              <strong>Comptez les majorations liées aux enfants</strong> si vous êtes concerné.
            </li>
            <li>
              <strong>Notez le total de trimestres validés</strong> et confrontez-le à la durée
              requise pour votre génération. Vous saurez à quelle date vous aurez le taux plein.
            </li>
            <li>
              <strong>Ouvrez un dossier de justificatifs</strong> pour chaque écart constaté, et
              lancez la demande de rectification sans attendre l'envoi automatique suivant.
            </li>
          </ol>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>À partir de quel âge peut-on consulter son relevé de carrière ?</h3>
          <p>
            Dès l'entrée dans la vie active : le compte retraite en ligne est accessible à tout
            assuré ayant cotisé, sans condition d'âge. Les envois automatiques, eux, ne commencent
            qu'au milieu de la carrière, puis reviennent à intervalles réguliers.
          </p>
          <h3>Un trimestre manquant est-il toujours une erreur ?</h3>
          <p>
            Non. Une période peut n'ouvrir aucun droit, par exemple si la rémunération de l'année
            était trop faible ou si la période n'était pas soumise à cotisation. Pour le savoir,
            comparez le relevé, année par année, avec vos propres justificatifs.
          </p>
          <h3>Combien de temps faut-il conserver ses bulletins de salaire ?</h3>
          <p>
            Sans limite de durée, jusqu'à la liquidation de la retraite et même au-delà. C'est la
            pièce la plus probante en cas de contestation, notamment lorsqu'un employeur a
            disparu.
          </p>
          <h3>La correction d'un relevé est-elle payante ?</h3>
          <p>
            Non. Faire rectifier une anomalie sur justificatifs relève du fonctionnement normal du
            régime et ne se paie pas. Seul le rachat de trimestres est payant, puisqu'il sert à
            acquérir des droits que vous n'avez pas.
          </p>
          <h3>Faut-il attendre l'estimation indicative globale pour agir ?</h3>
          <p>
            Non, d'autant que votre relevé est déjà consultable en ligne. Ce document arrive à l'approche de l'âge de départ, quand il ne reste plus beaucoup
            de possibilités. Il est utile de le vérifier à ce moment-là, mais mieux vaut avoir fait un
            premier contrôle une dizaine d'années plus tôt.
          </p>
          <h3>Mon relevé est correct : que faire ensuite ?</h3>
          <p>
            Estimez l'écart entre la pension attendue et le niveau de vie que vous souhaitez, avec
            notre <a href="/simulateur-retraite">simulateur retraite</a> et{" "}
            <a href="/guide/combien-faut-il-epargner-pour-la-retraite">
              notre guide sur le montant à épargner
            </a>
            . Si vous pensez continuer à travailler après la liquidation, lisez d'abord les règles du{" "}
            <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</a>.
          </p>

          <p>
            Si votre pension ne suffira pas, la page sur la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> explique comment la
            compléter par l'épargne, et avec quels risques (aucun rendement n'est garanti). Vous
            pouvez aussi nous montrer votre relevé lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>, ou parcourir les
            guides selon votre statut :{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a>,{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les règles de
              validation des trimestres, les majorations et les procédures de régularisation varient
              selon la génération, le régime d'affiliation et la situation individuelle. Vérifiez-les
              auprès de vos régimes et sur les sources officielles :{" "}
              <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">
                info-retraite.fr
              </a>{" "}
              et{" "}
              <a href="https://www.service-public.fr" target="_blank" rel="noopener noreferrer">
                service-public.fr
              </a>
              . Les paramètres du régime général cités ici (décote de{" "}
              {pct(REGIME_GENERAL.decoteParTrimestre)} par trimestre, plafond de{" "}
              {REGIME_GENERAL.decotePlafondTrimestres} trimestres, âge du taux plein automatique à{" "}
              {REGIME_GENERAL.ageTauxPleinAutomatique} ans) sont ceux retenus par nos hypothèses,
              révisées en {HYPOTHESES_MAJ} et susceptibles d'évoluer par la loi.
            </p>
          </div>
          <h2 id="lire-aussi">À lire aussi</h2>
          <ul>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension de retraite et son taux de remplacement</a></li>
            <li><a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">Âge de départ, trimestres et durée d'assurance</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Votre relevé est vérifié ? Voyons ce qu'il faut épargner en plus." />
    </>
  );
}
