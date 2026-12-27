import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  PER_PLAFOND,
  V4_INDEMNITE_DEPART,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const I = V4_INDEMNITE_DEPART;
const nb = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 2 });
const indemnite = I.indemniteExemple;
const tmi = I.tmiExemple;

// Cas 1 : départ volontaire, indemnité imposable en totalité comme un salaire
const impotSupplementaire = (indemnite * tmi) / 100;
const netApresImpot = indemnite - impotSupplementaire;

// Cas 2 : mise à la retraite par l'employeur, exonération partielle
const plafondExo = I.multiplePassPlafondExoneration * PER_PLAFOND.pass2026;
const seuilLegal = I.indemniteLegaleMiseRetraiteExemple;
const seuilMoitie = Math.min(indemnite / 2, plafondExo);
const seuilSalaire = Math.min(
  I.multipleSalaireExoneration * I.salaireBrutAnneePrecedenteExemple,
  plafondExo
);
const exoMax = Math.max(seuilLegal, seuilMoitie, seuilSalaire);
const exonere = Math.min(indemnite, exoMax);
const imposableMiseRetraite = indemnite - exonere;

// Cas 3 : versement sur PER financé par l'indemnité (départ volontaire)
const plafondBase = (I.revenuActiviteAnneePrecedenteExemple * PER_PLAFOND.tauxRevenusActivite) / 100;
const plafondTotal = plafondBase + I.reportPlafondExemple;
const deductible = Math.min(I.versementPerExemple, plafondTotal);
const economiePer = (deductible * tmi) / 100;
const impotApresPer = impotSupplementaire - economiePer;

const sources = [
  {
    label:
      "Impots.gouv.fr — Indemnités de retraite : départ volontaire, mise à la retraite, déclaration et système du quotient",
    url: "https://www.impots.gouv.fr/particulier/indemnites-de-retraite",
  },
  {
    label:
      "Service-Public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : cotisations d'épargne retraite (déduction), fiche F14709",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14709",
  },
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : déclarer les pensions de retraite, fiche F415",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F415",
  },
  {
    label: "Légifrance — Code du travail, indemnité de départ et de mise à la retraite (articles L. 1237-5 et suivants)",
    url: "https://www.legifrance.gouv.fr",
  },
  {
    label: "AMF — Autorité des marchés financiers : épargne et placements, mises en garde",
    url: "https://www.amf-france.org",
  },
];

export default function GuideIndemniteDepartRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Départ à la retraite</span>
          <h1>Indemnité de départ à la retraite : quel impôt, que faire de la somme ?</h1>
          <p className="sub">
            Ce que vous paierez selon que vous partez de vous-même ou que l'employeur décide, comment
            déclarer la somme, et s'il faut en verser une partie sur un PER. Mis à
            jour le {I.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> tout dépend de qui décide du départ. Si vous partez de
              vous-même, l'indemnité est imposable en totalité, comme un salaire, l'année où elle
              est versée. Si l'employeur vous met à la retraite, elle est exonérée dans la limite du
              plus élevé de trois montants, et seul le surplus est imposé (impots.gouv.fr). La part
              imposable s'ajoute à vos autres revenus de l'année et peut vous faire changer de
              tranche. Décidez donc de son usage avant de la recevoir.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#types">Départ volontaire ou mise à la retraite, indemnité légale ou conventionnelle</a></li>
              <li><a href="#fiscalite">Quelle fiscalité selon le type de départ ?</a></li>
              <li><a href="#etapes">Que faire de l'indemnité, étape par étape ?</a></li>
              <li><a href="#declaration">Comment la déclarer ?</a></li>
              <li><a href="#quotient">Étalement et quotient : peut-on lisser l'impôt ?</a></li>
              <li><a href="#per">Verser l'indemnité sur un PER : la déduction</a></li>
              <li><a href="#exemple">Exemples chiffrés : départ volontaire, mise à la retraite, PER</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Quand placer la somme, quand la garder disponible ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Bernard, personnage fictif, a 63 ans et travaille comme cadre dans l'industrie. Il partira
            au 1er janvier et son employeur lui annonce une indemnité de {euros(indemnite)}. Est-ce
            brut ou net ? Sera-t-elle imposée en entier ? Et vaut-il mieux la placer ou la garder
            pour vivre en attendant la première pension ?
          </p>
          <p>
            Nous répondons à ces questions dans l'ordre. Pour demander votre pension, puis pour la
            déclarer, deux autres guides prennent le relais :{" "}
            <a href="/guide/demande-de-retraite-demarches-calendrier">le calendrier de la demande de retraite</a>{" "}
            et{" "}
            <a href="/guide/declarer-pension-de-retraite-impots-abattement">la déclaration de pension de retraite</a>.
          </p>

          <h2 id="types">Départ volontaire ou mise à la retraite, indemnité légale ou conventionnelle</h2>
          <p>
            Le Code du travail fixe un montant minimal, qui dépend de l'ancienneté : c'est l'indemnité
            légale. Le contrat ou la convention collective peuvent prévoir davantage. Quand le
            barème plus favorable vient de la convention ou d'un accord d'entreprise, on parle
            d'indemnité conventionnelle.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Qui décide du départ ?</th>
                  <th>Particularité</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Départ volontaire à la retraite</td>
                  <td>Le salarié</td>
                  <td>Indemnité légale ou conventionnelle selon l'ancienneté et la convention</td>
                </tr>
                <tr>
                  <td>Mise à la retraite</td>
                  <td>L'employeur, sous conditions d'âge</td>
                  <td>Indemnité souvent plus favorable ; régime fiscal différent</td>
                </tr>
                <tr>
                  <td>Départ dans le cadre d'un plan de sauvegarde de l'emploi</td>
                  <td>Accord collectif</td>
                  <td>Régime fiscal propre : se renseigner sur les conditions</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour un départ volontaire, le minimum légal augmente avec l'ancienneté : de l'ordre d'un
            demi-mois de salaire à partir de 10 ans, un mois à partir de 15 ans, un mois et demi à
            partir de 20 ans et deux mois à partir de 30 ans (Code du travail, art. D. 1237-1). En
            cas de mise à la retraite, le minimum correspond à l'indemnité légale de licenciement.
            De nombreuses conventions collectives prévoient davantage, et c'est le texte le plus
            favorable qui s'applique. Les barèmes à jour sont sur Légifrance.
          </p>
          <p>
            Demandez à l'employeur le calcul détaillé par écrit, en précisant si le montant est brut
            ou net. Lors d'un départ volontaire, l'indemnité est en principe soumise aux cotisations
            sociales, à la CSG et à la CRDS. La somme que vous recevez est donc nette de ces
            prélèvements, mais il reste l'impôt sur le revenu à payer dessus.
          </p>

          <h2 id="fiscalite">Quelle fiscalité selon le type de départ ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type de départ</th>
                  <th>Régime fiscal (impots.gouv.fr)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Départ volontaire, hors plan social</td>
                  <td>Imposable en totalité, à déclarer avec les salaires</td>
                </tr>
                <tr>
                  <td>Mise à la retraite par l'employeur</td>
                  <td>
                    Exonérée dans la limite du plus élevé de trois montants (indemnité légale ou
                    conventionnelle, moitié de l'indemnité, deux fois la rémunération brute de
                    l'année précédente), les deux derniers étant plafonnés à {I.multiplePassPlafondExoneration}{" "}
                    fois le plafond de la sécurité sociale
                  </td>
                </tr>
                <tr>
                  <td>Plan de sauvegarde de l'emploi</td>
                  <td>Régime propre aux indemnités de rupture, avec des limites d'exonération spécifiques : à vérifier sur la page officielle selon votre accord</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les plafonds en euros sont revalorisés chaque année avec le plafond de la sécurité
            sociale : {I.multiplePassPlafondExoneration} fois le plafond 2026 de{" "}
            {euros(PER_PLAFOND.pass2026)} représente {euros(plafondExo)}. La page officielle cite
            encore les montants de l'année précédente.
          </p>

          <h2 id="etapes">Que faire de l'indemnité, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Faire chiffrer l'indemnité</strong> : montant légal, conventionnel, brut et
              net, date de versement. Demandez-le par écrit.
            </li>
            <li>
              <strong>Identifier le type de départ</strong> (volontaire ou mise à la retraite), dont
              dépend l'impôt.
            </li>
            <li>
              <strong>Estimer l'impôt</strong> de l'année du versement : salaires de l'année,
              indemnité, autres revenus. Le simulateur de impots.gouv.fr permet de tester
              plusieurs hypothèses.
            </li>
            <li>
              <strong>Constituer la réserve de transition</strong> : dernier salaire et première
              pension ne se suivent pas immédiatement (voir notre guide sur{" "}
              <a href="/guide/demande-de-retraite-demarches-calendrier">la demande de retraite</a>).
            </li>
            <li>
              <strong>Décider de l'usage du solde avant le versement</strong> : réserve de
              précaution, versement sur PER, assurance-vie, désendettement, projet personnel.
            </li>
            <li>
              <strong>Contrôler le prélèvement à la source</strong> retenu sur l'indemnité, puis
              ajuster le taux si votre revenu change après le départ.
            </li>
            <li>
              <strong>Déclarer l'indemnité l'année suivante</strong> et conserver le bulletin de
              paie de sortie.
            </li>
          </ol>

          <h2 id="declaration">Comment la déclarer ?</h2>
          <p>
            L'indemnité de départ volontaire se déclare avec les salaires, l'année qui suit son
            versement ; elle est en général pré-remplie. Pour une mise à la retraite, la déclaration
            pré-remplie peut afficher la totalité : si une partie est exonérée, c'est à vous de
            corriger la ligne pour ne faire figurer que la fraction imposable (impots.gouv.fr).
            Conservez le bulletin de paie et le calcul de l'indemnité pour justifier la correction.
          </p>
          <p>
            Vos premières pensions figurent dans la même déclaration. Pour les vérifier, lisez notre
            guide sur{" "}
            <a href="/guide/declarer-pension-de-retraite-impots-abattement">la déclaration de pension et l'abattement de 10 %</a>.
          </p>

          <h2 id="quotient">Étalement et quotient : peut-on lisser l'impôt ?</h2>
          <p>
            Oui, avec le système dit « du quotient ». Vous déclarez la part imposable de l'indemnité
            dans une case distincte des salaires. L'administration n'ajoute alors qu'un quart de
            cette somme à votre revenu habituel, calcule le supplément d'impôt et le multiplie par
            quatre. Une plus petite part de l'indemnité risque ainsi d'atteindre une tranche
            supérieure. Ce calcul est optionnel : c'est à vous de le demander.
          </p>
          <ul>
            <li>
              <strong>Conditions :</strong> selon impots.gouv.fr, le quotient peut être demandé pour
              la fraction imposable d'une indemnité de départ volontaire ou de mise à la retraite,
              sans condition de montant ; elle se déclare alors en case 0XX, et non dans les cases
              de salaires 1AJ ou 1BJ. Relisez la notice de l'année avant de valider.
            </li>
            <li>
              <strong>Gain variable :</strong> il est faible, voire nul, si votre revenu est déjà
              dans une tranche basse ou si l'indemnité est modeste.
            </li>
            <li>
              <strong>Effet de seuil :</strong> la case dédiée réduit aussi le revenu fiscal de
              référence pris en compte pour certaines prestations, selon l'administration.
            </li>
          </ul>

          <h2 id="per">Verser l'indemnité sur un PER : la déduction</h2>
          <p>
            Vous pouvez en verser une partie sur un plan d'épargne retraite et la déduire de votre
            revenu imposable, dans la limite de{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">votre plafond de déduction PER</a>.
            Ce plafond se calcule en principe sur les revenus d'activité de l'année précédente.
            L'année du départ est donc favorable, puisque la précédente est encore une année de
            salaire complet. L'année d'après, le calcul portera sur une année d'activité
            incomplète : le plafond sera souvent plus bas, sans descendre sous le plancher de {nb(PER_PLAFOND.tauxPlancherPass)} % du plafond de la
            sécurité sociale.
          </p>
          <ul>
            <li>
              <strong>Avantage :</strong> une économie d'impôt immédiate, proportionnelle à la
              tranche marginale de l'année du versement.
            </li>
            <li>
              <strong>Contrepartie :</strong> les sommes versées sont bloquées jusqu'à la retraite
              (sauf cas de déblocage anticipé) et imposées à la sortie : voir{" "}
              <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a>. Les unités de
              compte comportent un risque de perte en capital.
            </li>
            <li>
              <strong>Quand c'est intéressant :</strong> si votre tranche baisse après le départ, ce qui
              est fréquent. Vous déduisez alors à un taux élevé et vous êtes imposé à la sortie à un
              taux plus bas. Rien ne garantit cette baisse : vérifiez-la avec vos revenus futurs.
            </li>
          </ul>
          <p>
            Pour la procédure, voir{" "}
            <a href="/guide/ouvrir-un-per-etapes-documents-delais">l'ouverture d'un PER</a> et{" "}
            <a href="/guide/declarer-versements-per-impots-case-6ns">la déclaration des versements</a>.
          </p>

          <h2 id="exemple">Exemples chiffrés : départ volontaire, mise à la retraite, PER</h2>
          <div className="note">
            <p>
              Exemple fictif et simplifié : nous appliquons la tranche marginale indiquée, alors que
              l'impôt réel dépend du barème et de l'ensemble des revenus. Nous laissons aussi de
              côté la déduction forfaitaire
              de {nb(PER_PLAFOND.tauxAbattementFraisProfessionnels)} % pour frais professionnels
              (plafonnée), dont l'indemnité peut bénéficier quand elle est déclarée avec les
              salaires.
            </p>
          </div>
          <p>
            Indemnité nette de cotisations de {euros(indemnite)}, tranche marginale de l'année
            estimée à {nb(tmi)} %.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Cas</th>
                  <th>Calcul</th>
                  <th>Résultat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1. Départ volontaire : impôt supplémentaire</td>
                  <td>{euros(indemnite)} × {nb(tmi)} %</td>
                  <td>{euros(impotSupplementaire)} ; reste {euros(netApresImpot)}</td>
                </tr>
                <tr>
                  <td>2. Mise à la retraite : plus élevé des trois seuils</td>
                  <td>
                    max({euros(seuilLegal)} ; {euros(seuilMoitie)} ; {euros(seuilSalaire)})
                  </td>
                  <td>
                    {euros(exoMax)} d'exonération possible, soit {euros(exonere)} exonérés et{" "}
                    {euros(imposableMiseRetraite)} imposables
                  </td>
                </tr>
                <tr>
                  <td>3. Départ volontaire avec versement sur PER de {euros(I.versementPerExemple)}</td>
                  <td>
                    Plafond : {euros(I.revenuActiviteAnneePrecedenteExemple)} × {nb(PER_PLAFOND.tauxRevenusActivite)} % ={" "}
                    {euros(plafondBase)}, plus report {euros(I.reportPlafondExemple)} = {euros(plafondTotal)} ;
                    déduction {euros(deductible)} × {nb(tmi)} %
                  </td>
                  <td>
                    Économie {euros(economiePer)} ; impôt résiduel sur l'indemnité{" "}
                    {euros(impotApresPer)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Dans le cas 2, le seuil le plus élevé est ici de deux fois le salaire brut de l'année
            précédente. Il couvre toute l'indemnité, comme souvent quand elle reste modérée. Dans le
            cas 3, la déduction réduit l'impôt de l'année, mais les {euros(deductible)} resteront
            bloqués et seront imposés à la sortie : une partie de l'économie sera donc reprise plus
            tard. Au-delà du plafond, le versement n'est plus déductible.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Confondre départ volontaire et mise à la retraite.</strong> L'impôt n'est pas du
              tout le même ; faites écrire le type de départ dans les documents.
            </li>
            <li>
              <strong>Laisser la totalité pré-remplie</strong> alors qu'une fraction est exonérée.
            </li>
            <li>
              <strong>Ignorer l'effet sur la tranche marginale</strong> de l'année du départ, qui
              cumule salaires, indemnité et parfois des rachats de contrats.
            </li>
            <li>
              <strong>Placer sans réserve de précaution.</strong> Un PER est bloqué ; gardez de
              quoi couvrir la transition avant la première pension.
            </li>
            <li>
              <strong>Compter sur le quotient sans faire le calcul.</strong> Testez les deux options
              avant de valider la déclaration.
            </li>
            <li>
              <strong>Oublier le plafond PER</strong> : un versement supérieur n'est pas déductible.
            </li>
          </ul>

          <h2 id="quand">Quand placer la somme, quand la garder disponible ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Verser sur un PER peut se justifier si…</th>
                  <th>À éviter ou à différer si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Votre tranche marginale de l'année est élevée et le plafond disponible suffisant</td>
                  <td>Votre tranche est faible ou le plafond limité : le gain fiscal serait mince</td>
                </tr>
                <tr>
                  <td>La réserve de transition est déjà constituée</td>
                  <td>Vous avez besoin de la somme pour vivre avant la première pension</td>
                </tr>
                <tr>
                  <td>Vous acceptez un blocage jusqu'à la retraite et l'imposition à la sortie</td>
                  <td>Un projet proche (travaux, aide familiale) exige de la liquidité</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>L'indemnité de départ à la retraite est-elle imposable ?</h3>
          <p>
            Oui en totalité lors d'un départ volontaire à la retraite, comme un salaire, au titre de
            l'année du versement. En cas de mise à la retraite par l'employeur, elle est exonérée
            dans la limite du plus élevé de trois montants, et seule la fraction excédentaire est
            imposée (impots.gouv.fr).
          </p>

          <h3>L'indemnité de départ à la retraite est-elle brute ou nette ?</h3>
          <p>
            Le montant légal ou conventionnel est calculé en brut ; la somme versée est nette de
            cotisations, de CSG et de CRDS, mais pas de l'impôt sur le revenu, qui est réglé
            ensuite. Demandez le détail à l'employeur.
          </p>

          <h3>Comment déclarer sa prime de départ à la retraite aux impôts ?</h3>
          <p>
            Avec les salaires, l'année suivant le versement. Si une fraction est exonérée,
            corrigez la ligne pré-remplie pour ne déclarer que la partie imposable.
          </p>

          <h3>Quelle différence entre départ volontaire et mise à la retraite ?</h3>
          <p>
            Dans le premier cas, c'est le salarié qui décide ; dans le second, l'employeur, sous
            conditions d'âge. L'indemnité de départ volontaire est imposée en totalité, celle de
            mise à la retraite est en partie exonérée.
          </p>

          <h3>Indemnité légale ou conventionnelle : laquelle s'applique ?</h3>
          <p>
            Le salarié perçoit en principe le montant le plus favorable entre le minimum légal et
            la convention collective ou le contrat. Faites vérifier le calcul.
          </p>

          <h3>Peut-on étaler l'imposition de l'indemnité ?</h3>
          <p>
            Oui, par le système du quotient, optionnel : selon impots.gouv.fr, il vaut pour la
            fraction imposable de l'indemnité, sans condition de montant, à déclarer en case 0XX.
            Il apporte peu, voire rien, si votre tranche est déjà basse.
          </p>

          <h3>Peut-on verser son indemnité de départ sur un PER ?</h3>
          <p>
            Oui, dans la limite du plafond de déduction de l'année. Le versement est déductible
            mais bloqué jusqu'à la retraite et imposé à la sortie.
          </p>

          <h3>Que faire de sa prime de départ à la retraite ?</h3>
          <p>
            Gardez d'abord de quoi vivre jusqu'à la première pension. Regardez ensuite le PER si votre
            tranche marginale est élevée. Le reste peut aller vers une assurance-vie, le
            remboursement d'un crédit ou un projet personnel. L'ordre change si vous avez un besoin
            d'argent proche. Notre guide sur{" "}
            <a href="/guide/investir-100000-euros-pour-la-retraite">le placement d'une somme importante</a>{" "}
            compare les possibilités.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Mettez de côté l'impôt et de quoi vivre jusqu'à la première pension avant de placer
            quoi que ce soit. Le PER vient après, et surtout si votre tranche est élevée l'année du
            départ et doit baisser ensuite. Avec une tranche faible ou un projet proche, mieux vaut
            garder l'argent disponible.
          </p>
          <p>
            Pour aller plus loin, le <a href="/simulateur-retraite">simulateur de retraite</a> vous
            permet de tester plusieurs scénarios,{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">notre guide complet pour préparer sa retraite</a>{" "}
            reprend les étapes une à une, et la page sur la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> présente les
            placements possibles. Nous avons aussi des pages pour les{" "}
            <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <p>
            Vous hésitez sur l'usage de la somme ? Un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> avant la signature
            permet d'en discuter.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/declarer-pension-de-retraite-impots-abattement">Déclarer sa pension de retraite aux impôts</a></li>
            <li><a href="/guide/plafond-per-versement-avant-31-decembre-2026">Plafond PER : verser avant le 31 décembre</a></li>
            <li><a href="/guide/ouvrir-un-per-etapes-documents-delais">Ouvrir un PER : étapes, documents, délais</a></li>
            <li><a href="/guide/investir-100000-euros-pour-la-retraite">Investir une somme importante pour la retraite</a></li>
            <li><a href="/guide/demande-de-retraite-demarches-calendrier">Demande de retraite : démarches et calendrier</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : le régime de
              votre indemnité dépend de votre contrat, de votre convention collective et de votre
              situation fiscale. Les règles citées sont celles en vigueur en novembre 2026 ; les
              plafonds d'exonération en euros et les modalités du système du quotient sont à confirmer sur
              la page officielle et sur la notice de la déclaration.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Une indemnité à recevoir ? Voyons ensemble quoi en faire avant son versement." />
    </>
  );
}
