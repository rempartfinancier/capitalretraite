import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  COUPLE_TRANSMISSION,
  FISCALITE,
  PER_PLAFOND,
  TRANSMISSION,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const C = COUPLE_TRANSMISSION;
const F = FISCALITE;
const T = TRANSMISSION;
const P = PER_PLAFOND;

// ---- PER : plafond individuel et effet de la TMI ----
const plafondPlancher = (P.pass2025 * P.tauxPlancherPass) / 100;
const plafondMaximum = (P.pass2025 * P.multiplePassMaximum * P.tauxRevenusActivite) / 100;
const economieImpot = (versement, tmi) => (versement * tmi) / 100;
const ecartTmi =
  economieImpot(C.versementPerExemple, C.tmiConjointHaut) -
  economieImpot(C.versementPerExemple, C.tmiConjointBas);

// ---- Assurance-vie : abattement annuel sur les gains, contrats de plus de 8 ans ----
const gainsImposablesIR = (gains, abattement) => Math.max(gains - abattement, 0);
const irSurGains = (gains, abattement) =>
  (gainsImposablesIR(gains, abattement) * F.avTauxReduitApres8Ans) / 100;
const irSeul = irSurGains(C.gainsAnnuelsAvExemple, F.avAbattementAnnuelSeul);
const irCouple = irSurGains(C.gainsAnnuelsAvExemple, F.avAbattementAnnuelCouple);
const psSurGains = (C.gainsAnnuelsAvExemple * F.prelevementsSociaux.assuranceVie) / 100;

// ---- Transmission : deux contrats, deux parents ----
const avParEnfantDeuxContrats = 2 * T.abattementSuccessionAvParBeneficiaire;
const avTotalEnfants = C.nombreEnfantsExemple * avParEnfantDeuxContrats;
const donationParEnfantDeuxParents = 2 * T.abattementDonationParEnfant;
const donationTotal = C.nombreEnfantsExemple * donationParEnfantDeuxParents;

const sources = [
  {
    label: "Service-Public.gouv.fr — rubrique Retraite (pension de réversion, âge de départ, droits des conjoints)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits",
  },
  {
    label: "Service-Public.gouv.fr — Plan d'épargne retraite (PER) : plafond de déduction, fiche F34982",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label: "Légifrance — Code général des impôts, articles 125-0 A (fiscalité des produits d'assurance-vie), 163 quatervicies (PER), 779 (abattements de donation), 796-0 bis (exonération du conjoint et du partenaire de Pacs) et 990 I (assurance-vie en cas de décès)",
    url: "https://www.legifrance.gouv.fr",
  },
  {
    label: "BOFiP-Impôts — Doctrine fiscale : assurance-vie, successions et donations",
    url: "https://bofip.impots.gouv.fr",
  },
  {
    label: "impots.gouv.fr — Particulier : imposition commune, déclaration de revenus, succession",
    url: "https://www.impots.gouv.fr",
  },
  {
    label: "L'Assurance retraite — Réversion et droits du conjoint survivant (régime général)",
    url: "https://www.lassuranceretraite.fr",
  },
  {
    label: "Agirc-Arrco — Retraite complémentaire : pension de réversion",
    url: "https://www.agirc-arrco.fr",
  },
  {
    label: "info-retraite.fr — Espace commun des régimes de retraite (relevé de carrière, estimation)",
    url: "https://www.info-retraite.fr",
  },
  {
    label: "AMF — Épargner et investir : assurance-vie, risques et frais",
    url: "https://www.amf-france.org",
  },
];

export default function GuideRetraiteCoupleTransmission() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Couple · transmission</span>
          <h1>Épargne retraite en couple : comment l'organiser et la transmettre ?</h1>
          <p className="sub">
            Qui verse sur quel contrat, combien d'impôt à la sortie, et de quoi vivra celui des deux
            qui restera. Mis à jour en {C.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> époux et partenaires de Pacs partagent la même tranche
              marginale d'imposition. Un versement sur le PER économise donc le même impôt, quel que
              soit celui qui verse, et les plafonds de chacun peuvent être mutualisés. À la retraite,
              l'abattement annuel sur les gains d'une assurance-vie de plus de huit ans passe
              de {euros(F.avAbattementAnnuelSeul)} à {euros(F.avAbattementAnnuelCouple)} pour un
              couple. Au décès, la clause bénéficiaire, le régime matrimonial et la pension de
              réversion décident de qui reçoit quoi.
            </p>
          </div>

          <p>
            Prenons un couple inventé. Hélène et Marc, mariés, ont une cinquantaine d'années. Elle
            est cadre ; il travaille à temps partiel, avec des revenus et des droits à retraite plus
            modestes. Ils forment un seul foyer fiscal, donc une seule tranche marginale d'imposition.
            Ils ont deux enfants, un PER au nom d'Hélène et une assurance-vie chacun. Ils voudraient
            savoir qui doit épargner où, et ce que tout cela deviendra si l'un des deux meurt avant
            l'autre.
          </p>
          <p>
            Les guides généraux parlent souvent de l'épargnant comme d'une personne seule. À deux, il
            faut compter avec deux pensions, deux espérances de vie, un barème d'impôt commun et,
            souvent, un survivant qui devra vivre avec une seule pension. Nous nous limitons ici à ce
            qui change pour un couple, avec des liens vers les pages qui détaillent chaque placement.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#deux-retraites">Pourquoi raisonner à deux ?</a></li>
              <li><a href="#repartition">Comment répartir les versements PER et assurance-vie entre conjoints ?</a></li>
              <li><a href="#abattement">L'abattement de l'assurance-vie double-t-il vraiment en couple ?</a></li>
              <li><a href="#clause">Comment rédiger la clause bénéficiaire d'un couple ?</a></li>
              <li><a href="#reversion">Que devient la retraite au décès du premier conjoint ?</a></li>
              <li><a href="#donation">Donation ou assurance-vie : que changent deux parents ?</a></li>
              <li><a href="#regime">Quel rôle joue le régime matrimonial ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Trois vérifications à faire</a></li>
              <li><a href="#plus-loin">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>Si l'un des conjoints exerce en libéral, la cession du cabinet entre aussi en compte : voir <Link to="/professions-liberales/transmission-cabinet-patientele-retraite">céder son cabinet ou sa patientèle pour sa retraite</Link>.</p>
          <h2 id="deux-retraites">Pourquoi raisonner à deux ?</h2>
          <p>
            Chacun a ses propres droits : un relevé de carrière, des points Agirc-Arrco pour un
            ancien salarié du privé, une pension de fonctionnaire le cas échéant. Ces droits sont
            rarement égaux. Un temps partiel, une interruption pour les enfants ou un écart de
            salaire suffisent à creuser la différence. Tant que vous êtes deux, vous vivez sur les
            deux pensions. Si l'un meurt, le niveau de vie de l'autre dépend de ce qui reste.
          </p>
          <p>
            L'impôt, lui, se calcule au niveau du foyer, avec une tranche marginale d'imposition
            (TMI) commune au couple pour la part de revenu qui s'y rattache, et des mécanismes
            individuels ou communs selon les placements. Ce que vous fait gagner un versement
            déductible dépend donc de la TMI du foyer au moment où vous versez, et l'impôt à la sortie,
            de la situation de chacun au moment du retrait. Notre
            guide{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge
            et la TMI</a> détaille ce raisonnement pour une personne seule ; la suite l'adapte au
            couple.
          </p>
          <p>
            Commencez par récupérer vos deux relevés de carrière et vos deux estimations sur{" "}
            <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>,
            puis{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">vérifiez chaque relevé</a>.
            La somme à épargner correspond d'abord à l'écart entre le revenu que vous voulez à deux et
            le total des deux pensions. La méthode est dans{" "}
            <a href="/guide/combien-faut-il-epargner-pour-la-retraite">combien faut-il épargner pour
            la retraite</a>.
          </p>

          <h2 id="repartition">Comment répartir les versements PER et assurance-vie entre conjoints ?</h2>
          <p>
            Le plafond de déduction du PER est individuel : il correspond à {P.tauxRevenusActivite} %
            des revenus d'activité de l'année précédente, dans la limite de {P.multiplePassMaximum}{" "}
            fois le plafond de la sécurité sociale, avec un plancher de {P.tauxPlancherPass} % de ce
            plafond. Avec le plafond de la sécurité sociale de {euros(P.pass2025)} (versements de
            2026), cela donne un plancher de {euros(plafondPlancher)} et un maximum de{" "}
            {euros(plafondMaximum)} par personne, hors reports des années antérieures.
          </p>
          <p>
            Les couples mariés ou pacsés soumis à imposition commune peuvent, selon la rédaction du
            code général des impôts, mutualiser leurs plafonds : celui qui n'utilise pas tout le sien
            en laisse une partie à l'autre. L'option se vérifie sur l'avis d'impôt et à la
            déclaration.
          </p>
          <p>
            L'économie d'impôt à l'entrée est proportionnelle à la TMI du foyer fiscal. Un couple
            marié ou pacsé, imposé ensemble, n'en a qu'une : l'économie est la même quel que soit le
            conjoint qui verse. Seuls des concubins, imposés séparément, peuvent avoir deux TMI
            différentes. Pour un versement de {euros(C.versementPerExemple)} :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>TMI retenue</th>
                  <th>Réduction d'impôt à l'entrée</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Couple marié ou pacsé (foyer unique, TMI du foyer en exemple), quel que soit le conjoint qui verse</td>
                  <td>{pct(C.tmiConjointHaut)}</td>
                  <td>{euros(economieImpot(C.versementPerExemple, C.tmiConjointHaut))}</td>
                </tr>
                <tr>
                  <td>Concubin imposé séparément, faible TMI en exemple</td>
                  <td>{pct(C.tmiConjointBas)}</td>
                  <td>{euros(economieImpot(C.versementPerExemple, C.tmiConjointBas))}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour des concubins, l'écart entre une TMI de {pct(C.tmiConjointHaut)} et de {pct(C.tmiConjointBas)} est de {euros(ecartTmi)} pour {euros(C.versementPerExemple)} versés.
            Cette économie est un report d'impôt : la sortie, en capital comme en rente, est imposée selon les
            règles propres au PER (voir{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité à la sortie du PER</a>). Pour un couple marié
            ou pacsé, elle l'est aussi au niveau du foyer. Pour des concubins, un PER ouvert
            au nom de celui qui sera le moins imposé à la retraite peut être plus avantageux, si les
            revenus évoluent comme prévu, ce que personne ne peut garantir.
          </p>
          <p>
            Avec l'assurance-vie, vous ne déduisez rien à l'entrée, mais les gains sont moins taxés
            après huit ans et le régime successoral est favorable. Avoir deux contrats, un par
            conjoint, facilite les rachats comme la transmission. Regardez quand même les frais et
            la diversification de chacun (voir nos pages sur{" "}
            <a href="/strategies/assurance-vie-retraite">l'assurance-vie</a> et{" "}
            <a href="/strategies/per">le PER</a>).
          </p>
          <div className="note">
            <p>
              L'impôt n'est pas le seul critère pour décider qui verse. L'argent d'un PER est bloqué
              jusqu'à la retraite, sauf cas de{" "}
              <a href="/guide/deblocage-anticipe-per">déblocage anticipé</a>. Regardez donc aussi la
              durée d'investissement, les frais et la somme que vous voulez garder disponible.
            </p>
          </div>

          <h2 id="abattement">L'abattement de l'assurance-vie double-t-il vraiment en couple ?</h2>
          <p>
            Pour les rachats sur un contrat de plus de huit ans, les gains bénéficient d'un abattement
            annuel pour l'impôt sur le revenu : {euros(F.avAbattementAnnuelSeul)} pour une personne
            seule, {euros(F.avAbattementAnnuelCouple)} pour un couple soumis à imposition commune.
            Il est donc doublé, mais une seule fois pour tout le foyer fiscal, quel que soit le
            nombre de contrats. Un seul des deux contrats peut suffire à l'utiliser entièrement. Les
            prélèvements sociaux, eux, portent sur la totalité des gains.
          </p>
          <p>
            Prenons {euros(C.gainsAnnuelsAvExemple)} de gains rachetés dans l'année sur
            des contrats de plus de huit ans, en supposant que le taux réduit de{" "}
            {pct(F.avTauxReduitApres8Ans)} s'applique (ce qui dépend du montant des primes versées) :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Abattement</th>
                  <th>Gains soumis à l'IR</th>
                  <th>Impôt sur le revenu</th>
                  <th>Prélèvements sociaux ({pct(F.prelevementsSociaux.assuranceVie)})</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Personne seule</td>
                  <td>{euros(F.avAbattementAnnuelSeul)}</td>
                  <td>{euros(gainsImposablesIR(C.gainsAnnuelsAvExemple, F.avAbattementAnnuelSeul))}</td>
                  <td>{euros(irSeul)}</td>
                  <td>{euros(psSurGains)}</td>
                </tr>
                <tr>
                  <td>Couple (imposition commune)</td>
                  <td>{euros(F.avAbattementAnnuelCouple)}</td>
                  <td>{euros(gainsImposablesIR(C.gainsAnnuelsAvExemple, F.avAbattementAnnuelCouple))}</td>
                  <td>{euros(irCouple)}</td>
                  <td>{euros(psSurGains)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'écart d'impôt, {euros(irSeul - irCouple)}, est modeste. Vous pouvez aussi étaler
            vos rachats sur plusieurs années : la méthode est dans nos guides sur{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">le rachat partiel d'une
            assurance-vie</a> et sur{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>. Attention, un
            contrat ouvert depuis moins de huit ans ne donne pas droit à cet abattement. D'où
            l'intérêt d'en ouvrir un tôt.
          </p>

          <h2 id="clause">Comment rédiger la clause bénéficiaire d'un couple ?</h2>
          <p>
            La clause bénéficiaire désigne qui reçoit le capital d'une assurance-vie au décès de
            l'assuré. Le conjoint survivant, marié ou pacsé, est exonéré de droits de succession, ce
            qui explique le succès de la clause standard « mon conjoint, à défaut mes enfants ». Elle
            ne convient pas à tous les couples. Avant de la garder, regardez quatre points. Pour ce qui se passe
            au moment du décès, lisez{" "}
            <a href="/guide/deces-conjoint-avant-retraite-pension-epargne">perdre son conjoint à l'approche de la retraite</a>, ou, si vous n'êtes pas mariés,{" "}
            <a href="/guide/couple-non-marie-retraite-deces-reversion">ce que l'autre touchera</a>.
          </p>
          <ul>
            <li>
              <strong>Le conjoint a-t-il besoin du capital ?</strong> S'il dispose de revenus et d'un
              patrimoine suffisants, désigner directement les enfants peut utiliser leurs
              abattements, au lieu de faire passer le capital par le conjoint puis par sa
              succession.
            </li>
            <li>
              <strong>Chaque contrat a sa propre clause.</strong> Les deux conjoints ne sont pas
              obligés de choisir les mêmes bénéficiaires. Relisez les deux clauses ensemble.
            </li>
            <li>
              <strong>Qui voulez-vous protéger ?</strong> Des enfants d'une première union, des
              beaux-enfants, un concubin ou un partenaire de Pacs n'ont pas les mêmes droits qu'un
              conjoint marié.
            </li>
            <li>
              <strong>La clause est-elle précise et à jour ?</strong> Une formule trop vague (« mes
              héritiers ») peut produire un résultat non voulu. Relisez-la après un mariage, un
              divorce, une naissance ou un décès.
            </li>
          </ul>
          <p>
            Pour les versements effectués avant 70 ans, l'abattement prévu à l'article 990 I du
            code général des impôts est de {euros(T.abattementSuccessionAvParBeneficiaire)} par
            bénéficiaire et par assuré ; pour les versements après 70 ans, un abattement global de{" "}
            {euros(T.abattementSuccessionAvApres70Collectif)} s'applique à l'ensemble des
            bénéficiaires, sur les primes.
          </p>
          <p>
            Avec deux parents titulaires chacun d'un contrat et{" "}
            {C.nombreEnfantsExemple} enfants désignés, cela représente jusqu'à{" "}
            {euros(avParEnfantDeuxContrats)} par enfant ({euros(avTotalEnfants)} au total), sous
            réserve que les primes aient été versées avant 70 ans et que chaque contrat atteigne ce
            montant. Au-delà de ces seuils, un prélèvement spécifique s'applique ; ce barème est
            détaillé dans{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">notre guide donation ou
            assurance-vie</a>.
          </p>

          <h2 id="reversion">Que devient la retraite au décès du premier conjoint ?</h2>
          <p>
            Les pensions du défunt cessent, et le survivant peut, sous conditions, percevoir une
            pension de réversion. En principe, il faut avoir été marié : les concubins et, en règle
            générale, les partenaires de Pacs n'y ont pas droit.
          </p>
          <p>
            Chaque régime (régime général, Agirc-Arrco, fonction publique, régimes d'indépendants)
            fixe sa condition d'âge, un plafond de ressources dans certains cas et la part de la
            pension du défunt reversée au survivant. Comme ces règles diffèrent et sont révisées,
            nous ne donnons pas de chiffre ici. Demandez-le aux caisses concernées :{" "}
            <a href="https://www.lassuranceretraite.fr" target="_blank" rel="noopener noreferrer">l'Assurance retraite</a>,{" "}
            <a href="https://www.agirc-arrco.fr" target="_blank" rel="noopener noreferrer">l'Agirc-Arrco</a>{" "}
            ou la caisse de la fonction publique.
          </p>
          <p>
            Faites l'exercice ensemble : si l'un de vous mourait demain, de quoi vivrait l'autre ?
            Additionnez la réversion, l'épargne disponible et les éventuelles rentes viagères avec
            option de réversion. Comparez avec les charges fixes, qui ne baissent pas de moitié, le
            logement notamment (voir aussi{" "}
            <a href="/guide/inconvenients-rente-viagere">les inconvénients de la rente viagère</a>).
          </p>
          <p>
            Ce que devient un PER ou une assurance-vie au décès dépend du type de
            contrat, de la clause bénéficiaire, de l'âge au décès et, pour l'impôt, des règles
            en vigueur. Les PER assurantiels et les assurances-vie suivent des règles voisines mais
            non identiques : faites confirmer le détail par l'assureur et par un notaire.
          </p>

          <h2 id="donation">Donation ou assurance-vie : que changent deux parents ?</h2>
          <p>
            Deux parents disposent, chacun, d'un abattement de donation de{" "}
            {euros(T.abattementDonationParEnfant)} par enfant, renouvelable tous les{" "}
            {T.renouvellementDonationAnnees} ans. Pour {C.nombreEnfantsExemple} enfants, cela donne
            jusqu'à {euros(donationParEnfantDeuxParents)} par enfant et {euros(donationTotal)} au
            total, sans droits de donation, sous réserve de ne pas avoir déjà utilisé ces
            abattements au cours des {T.renouvellementDonationAnnees} dernières années.
          </p>
          <p>
            Une donation est irrévocable en principe : l'argent donné ne vous appartient plus.
            L'assurance-vie, elle, reste disponible jusqu'au décès. Si vous comptez sur cette somme
            pour financer votre retraite, ou celle du survivant, gardez-la en assurance-vie et ne
            donnez que ce dont vous êtes sûrs de ne pas avoir besoin. Le guide{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a>{" "}
            détaille les avantages et les limites des deux, qui peuvent se combiner.
          </p>

          <h2 id="regime">Quel rôle joue le régime matrimonial ?</h2>
          <p>
            Le régime matrimonial (communauté réduite aux acquêts, séparation de biens, communauté
            universelle, participation aux acquêts) détermine ce qui appartient à qui, et donc ce qui
            entre dans la succession. Il peut modifier le traitement d'un contrat d'assurance-vie ou
            d'un PER, par exemple selon l'origine des fonds versés.
          </p>
          <p>
            Vous pouvez l'aménager : changement de régime, avantages entre époux, donation entre
            époux. Les conséquences civiles et fiscales relèvent du notaire, à qui il faut montrer
            votre contrat de mariage si vous en avez un.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Faut-il un PER pour chaque conjoint ?</h3>
          <p>
            Pas nécessairement, puisque les plafonds sont mutualisables entre époux ou partenaires de
            Pacs imposés ensemble. Un PER pour chacun permet d'utiliser les deux plafonds et de garder
            la main sur son propre argent. Comparez les frais avant d'en ouvrir un second.
          </p>
          <h3>L'abattement de {euros(F.avAbattementAnnuelCouple)} s'applique-t-il à chaque contrat ?</h3>
          <p>
            Non. Il s'applique au foyer fiscal pour l'ensemble des gains rachetés dans l'année sur des
            contrats de plus de huit ans, quel que soit le nombre de contrats.
          </p>
          <h3>Le conjoint survivant paie-t-il des droits sur l'assurance-vie ?</h3>
          <p>
            Le conjoint marié ou le partenaire de Pacs est exonéré de droits de succession, y compris
            sur les capitaux d'assurance-vie qui lui sont attribués. Les autres bénéficiaires relèvent
            des abattements de l'article 990 I.
          </p>
          <h3>Un concubin a-t-il droit à une pension de réversion ?</h3>
          <p>
            En principe, non : il faut avoir été marié. Les partenaires de Pacs en sont exclus en
            règle générale. Faites confirmer les règles de chaque régime par les caisses.
          </p>
          <h3>Peut-on désigner ses enfants plutôt que son conjoint dans la clause ?</h3>
          <p>
            Oui, la clause est libre dans le respect de la loi. Vérifiez d'abord que votre conjoint
            aura de quoi vivre sans ce capital, et parlez-en à un notaire ou à un conseiller.
          </p>
          <h3>Que devient mon PER si je décède avant la retraite ?</h3>
          <p>
            Le capital est généralement transmis aux bénéficiaires désignés dans le contrat, avec une
            fiscalité qui dépend du type de PER et de l'âge au décès. Vérifiez la clause et les
            conditions générales du vôtre.
          </p>
          <h3>Qui doit épargner le plus pour la retraite dans un couple ?</h3>
          <p>
            Il n'y a pas de règle générale. Regardez l'écart entre vos deux pensions, ce que chacun
            peut mettre de côté et ce qu'il faudrait au survivant. Notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de tester plusieurs
            répartitions.
          </p>

          <h2 id="synthese">Trois vérifications à faire</h2>
          <ul>
            <li>Auprès des caisses : vos deux relevés de carrière et les droits de réversion.</li>
            <li>Dans vos contrats : la clause bénéficiaire de chacun.</li>
            <li>Chez un notaire : votre régime matrimonial.</li>
          </ul>
          <p>
            Occupez-vous de la protection du survivant avant de chercher à gagner sur l'impôt. Les
            avantages fiscaux décrits plus haut dépendent de vos revenus futurs et de lois qui
            peuvent changer. Les placements, eux, comportent un risque de perte en capital.
          </p>
          <p>
            Pour comprendre ce que votre épargne peut ajouter à vos deux pensions, lisez notre page
            sur <a href="/retraite-par-capitalisation">la retraite par capitalisation</a>. Vous pouvez
            aussi venir à deux au{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> : nous réunissons les
            données et repérons les points à vérifier. Les questions civiles restent du ressort du
            notaire.
          </p>

          <h2 id="plus-loin">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/donation-ou-assurance-vie-transmission">Donation ou assurance-vie : que choisir pour transmettre ?</a></li>
            <li><a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a></li>
            <li><a href="/guide/plafond-per-versement-avant-31-decembre-2026">Plafond de versement du PER avant le 31 décembre 2026</a></li>
            <li><a href="/guide/ordre-de-decaissement-retraite">Dans quel ordre décaisser ses placements à la retraite ?</a></li>
            <li><a href="/strategies/decumulation">La décumulation : convertir son capital en revenus</a></li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026 :</p>
          <ul>
            {sources.map((src) => (
              <li key={src.url + src.label}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé, ni un conseil
              juridique ou fiscal : seuls vos caisses de retraite, votre assureur et un notaire peuvent
              confirmer vos droits. Les règles citées sont celles publiées en {C.maj} et peuvent
              évoluer. Les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vous préparez votre retraite à deux ? Venez avec vos deux relevés de carrière." />
    </>
  );
}
