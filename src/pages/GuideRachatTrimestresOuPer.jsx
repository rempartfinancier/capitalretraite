import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  REGIME_GENERAL,
  ILLUSTRATIF,
  FISCALITE,
  PER_PLAFOND,
  V4_RACHAT_TRIMESTRES,
  V4_RACHAT_OU_PER,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const X = V4_RACHAT_OU_PER;
const G = V4_RACHAT_TRIMESTRES;

const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 1 }) + " %";
const an1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + " ans";

// ---- Déduction à l'entrée ----
// PER : déduction du revenu global (dans la limite du plafond disponible) → versement × TMI.
// Rachat d'un salarié : déduction de la rémunération brute (CGI art. 83, 1°), avant l'abattement
// forfaitaire de 10 % → versement × 90 % × TMI pour un salarié au forfait.
const devis = X.devisHypothetiqueTotal;
const abattement = PER_PLAFOND.tauxAbattementFraisProfessionnels; // 10 %
const economiePer = (devis * X.tmiEntree) / 100;
const coutNetPer = devis - economiePer;
const economieEntree = (devis * (100 - abattement) * X.tmiEntree) / 10000;
const coutNet = devis - economieEntree;

// ---- Côté rachat (option 1 : seule la décote est effacée) ----
const gainMensuelBrut =
  (ILLUSTRATIF.pensionMensuelleIllustrative * REGIME_GENERAL.decoteParTrimestre * X.trimestresRachetesExemple) / 100;
const gainAnnuelBrut = gainMensuelBrut * 12;
const gainAnnuelApresIr = (gainAnnuelBrut * (100 - X.tmiRetraite)) / 100;
const seuilBrut = coutNet / gainAnnuelBrut; // années pour récupérer le coût net, avant impôt
const seuilApresIr = coutNet / gainAnnuelApresIr;
const horizon = X.ageDepartExemple - X.ageExemple;
const moisDecaissement = X.dureeDecaissementAns * 12;
const cumulRachat = gainMensuelBrut * moisDecaissement;

// ---- Côté PER : même versement brut, capital constitué sur l'horizon, converti sur la durée ----
const scenariosPer = X.rendementsScenarios.map((r) => {
  const capital = devis * Math.pow(1 + r / 100, horizon);
  return { r, capital, mensuel: capital / moisDecaissement };
});

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Retraite du salarié dans le secteur privé : rachat de trimestres. Fiche F32743, vérifiée le 1er janvier 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743",
  },
  {
    label:
      "Service-Public.gouv.fr — Plan d'épargne retraite : plafond de déduction. Fiche F34982, vérifiée le 12 octobre 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label: "L'Assurance retraite — Racheter des trimestres : simulateur et démarche",
    url: "https://www.lassuranceretraite.fr/portail-info/home/actif/ma-carriere/rachat-trimestres-retraite.html",
  },
  {
    label: "Info Retraite — portail officiel inter-régimes : relevé de carrière, estimation de la pension",
    url: "https://www.info-retraite.fr",
  },
  {
    label: "Impots.gouv.fr — déclaration de revenus et barème de l'impôt",
    url: "https://www.impots.gouv.fr",
  },
  {
    label: "AMF — Autorité des marchés financiers : épargne et risques des placements",
    url: "https://www.amf-france.org",
  },
  {
    label: "Légifrance — Code général des impôts, Code de la sécurité sociale (textes en vigueur)",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideRachatTrimestresOuPer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparatif · décision</span>
          <h1>Rachat de trimestres ou PER : que choisir pour compléter sa retraite ?</h1>
          <p className="sub">
            Deux déductions fiscales à l'entrée, deux logiques à la sortie : une pension viagère
            ou un capital. Comparaison chiffrée sur un cas fictif. Mis à jour en {X.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le rachat de trimestres achète un morceau de pension
              viagère du régime général, fixé par les règles de calcul en vigueur mais non
              transmissible et irréversible ; le PER constitue un capital (ou une rente) dont le
              montant dépend des supports et reste lié à un risque de perte en capital. Sur
              l'exemple fictif de ce guide, un versement de {euros(devis)} coûte, net de déduction,
              {" "}{euros(coutNet)} pour le rachat et {euros(coutNetPer)} pour le PER (la déduction
              du rachat passe par le salaire, avant l'abattement de {abattement} %) ; le rachat donne {euros(gainMensuelBrut)} bruts par mois à vie, le PER entre{" "}
              {euros(scenariosPer[0].mensuel)} et {euros(scenariosPer[scenariosPer.length - 1].mensuel)} par mois pendant{" "}
              {X.dureeDecaissementAns} ans selon un rendement hypothétique. Aucun des deux ne
              « gagne » en général : tout dépend de l'objectif, de l'âge, du devis réel et de la
              longévité.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#question">Pourquoi hésiter entre les deux ?</a></li>
              <li><a href="#criteres">Les critères de décision, un par un</a></li>
              <li><a href="#exemple">Exemple chiffré : {euros(devis)} dans l'un ou dans l'autre</a></li>
              <li><a href="#demarche">Comment décider, étape par étape ?</a></li>
              <li><a href="#cumuler">Peut-on cumuler les deux ?</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Quand privilégier l'un ou l'autre</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="question">Pourquoi hésiter entre les deux ?</h2>
          <p>
            Imaginons Paul, {X.ageExemple} ans, qui a identifié {X.trimestresRachetesExemple}{" "}
            trimestres manquants et souhaite partir à {X.ageDepartExemple} ans (cas composite, sans
            lien avec une situation réelle). Il dispose d'une somme à placer, il est assez imposé
            pour apprécier une déduction, et on lui présente deux options : racheter des
            trimestres ou verser sur un PER. Les deux réduisent l'impôt l'année du versement ; les
            deux préparent la retraite. Ressemblance trompeuse : ce qu'on obtient en échange n'a
            pas la même nature.
          </p>
          <p>
            Ce guide aide à <strong>trancher</strong>. La procédure détaillée du rachat est dans{" "}
            <a href="/guide/racheter-des-trimestres-demarche-option-deduction">notre guide sur la démarche de rachat</a>,
            le prix d'un trimestre dans{" "}
            <a href="/guide/combien-coute-rachat-trimestres-retraite">notre guide sur le coût</a>.
            Le fonctionnement du PER est présenté dans{" "}
            <a href="/strategies/per">la stratégie PER</a> et{" "}
            <a href="/guide/faut-il-ouvrir-un-per">« faut-il ouvrir un PER ? »</a>.
          </p>

          <h2 id="criteres">Les critères de décision, un par un</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Rachat de trimestres</th>
                  <th>PER</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ce qu'on obtient</td>
                  <td>Un supplément de pension viagère, via la décote réduite ou la durée d'assurance</td>
                  <td>Un capital ou une rente, selon les supports et leur performance</td>
                </tr>
                <tr>
                  <td>Rendement en euros</td>
                  <td>
                    Connu par la règle (une décote de {REGIME_GENERAL.decoteParTrimestre} % par
                    trimestre effacé), mais dépend de la durée de vie
                  </td>
                  <td>Inconnu à l'avance ; risque de perte en capital sur les unités de compte</td>
                </tr>
                <tr>
                  <td>Déductibilité</td>
                  <td>
                    Déductible sans plafond (F32743) : pour un salarié, du salaire brut de l'année
                    du versement, donc avant l'abattement de {abattement} % ; étalée si le paiement
                    l'est
                  </td>
                  <td>
                    Déductible du revenu global dans la limite d'un plafond lié aux revenus
                    d'activité ({PER_PLAFOND.tauxRevenusActivite} % du revenu de l'année précédente,
                    sous conditions), pour les versements effectués avant {PER_PLAFOND.ageFinDeduction} ans
                  </td>
                </tr>
                <tr>
                  <td>Liquidité</td>
                  <td>Aucune : somme versée définitivement</td>
                  <td>Bloqué jusqu'à la retraite, sauf cas de déblocage anticipé prévus</td>
                </tr>
                <tr>
                  <td>Réversibilité</td>
                  <td>Pas de retour en arrière ; effet éventuel sur la pension de réversion à confirmer auprès de la caisse</td>
                  <td>Supports arbitrables jusqu'à la sortie</td>
                </tr>
                <tr>
                  <td>Transmission</td>
                  <td>Aucun capital transmis</td>
                  <td>Capital transmissible selon le type de PER (voir nos guides sur la transmission)</td>
                </tr>
                <tr>
                  <td>Fiscalité à la sortie</td>
                  <td>La pension est imposable, comme les autres pensions</td>
                  <td>
                    Capital : versements déduits au barème, gains au prélèvement forfaitaire (
                    {FISCALITE.pfuIR} %) et prélèvements sociaux ({FISCALITE.prelevementsSociaux.per} %)
                  </td>
                </tr>
                <tr>
                  <td>Âge</td>
                  <td>Avant {G.ageMaxRachat} ans et avant toute demande de pension (F32743)</td>
                  <td>Tout âge d'ouverture ; plus de déduction à partir de {PER_PLAFOND.ageFinDeduction} ans</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Un point clé : le rachat répond à un manque précis (décote, durée d'assurance). S'il
            n'y a rien à racheter, la question ne se pose pas. À l'inverse, le PER n'a aucun
            objectif imposé : il sert un besoin de revenu complémentaire, à doser librement.
          </p>

          <h2 id="exemple">Exemple chiffré : {euros(devis)} dans l'un ou dans l'autre</h2>
          <div className="note">
            <p>
              <strong>Illustration fictive, sans promesse.</strong> Le devis de rachat est un
              montant inventé : le prix réel vient du simulateur officiel. Les rendements du PER
              sont des scénarios d'école, nets de frais, qui ne constituent ni une prévision ni une
              garantie. Tous les montants sont avant impôt et prélèvements sociaux à la sortie.
            </p>
          </div>
          <p>
            Paul verse {euros(devis)} (devis pour {X.trimestresRachetesExemple} trimestres, ou
            versement sur PER), avec une tranche marginale de {X.tmiEntree} %. Les deux
            déductions ne pèsent pas tout à fait pareil :
          </p>
          <ul>
            <li>
              <strong>PER</strong> : déduction du revenu global, à condition de disposer d'un
              plafond suffisant (reports des années précédentes compris) : {euros(devis)} ×{" "}
              {X.tmiEntree} % = {euros(economiePer)}, soit un coût net de {euros(coutNetPer)} ;
            </li>
            <li>
              <strong>Rachat</strong> : déduction du salaire brut, avant l'abattement forfaitaire de{" "}
              {abattement} % : {euros(devis)} × {100 - abattement} % × {X.tmiEntree} % ={" "}
              {euros(economieEntree)}, soit un coût net de {euros(coutNet)} (la déduction est entière
              aux frais réels).
            </li>
          </ul>
          <p>
            Dans les deux cas, on suppose que toute la somme déduite reste dans la tranche à{" "}
            {X.tmiEntree} % ; une déduction aussi importante peut en partie faire descendre dans la
            tranche inférieure.
          </p>
          <h3>Côté rachat (option 1, taux seul)</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Poste</th><th>Calcul</th><th>Résultat</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pension mensuelle de référence (illustrative)</td>
                  <td>Hypothèse</td>
                  <td>{euros(ILLUSTRATIF.pensionMensuelleIllustrative)}</td>
                </tr>
                <tr>
                  <td>Décote évitée</td>
                  <td>{REGIME_GENERAL.decoteParTrimestre} % × {X.trimestresRachetesExemple} trimestres</td>
                  <td>{pct1(REGIME_GENERAL.decoteParTrimestre * X.trimestresRachetesExemple)}</td>
                </tr>
                <tr>
                  <td>Gain mensuel brut</td>
                  <td>
                    {euros(ILLUSTRATIF.pensionMensuelleIllustrative)} × {pct1(REGIME_GENERAL.decoteParTrimestre * X.trimestresRachetesExemple)}
                  </td>
                  <td>{euros(gainMensuelBrut)}</td>
                </tr>
                <tr>
                  <td>Gain annuel brut</td>
                  <td>{euros(gainMensuelBrut)} × 12</td>
                  <td>{euros(gainAnnuelBrut)}</td>
                </tr>
                <tr>
                  <td>Gain annuel après impôt sur le revenu à {X.tmiRetraite} %</td>
                  <td>{euros(gainAnnuelBrut)} × (100 % − {X.tmiRetraite} %)</td>
                  <td>{euros(gainAnnuelApresIr)}</td>
                </tr>
                <tr>
                  <td>Temps pour récupérer le coût net</td>
                  <td>{euros(coutNet)} ÷ {euros(gainAnnuelApresIr)}</td>
                  <td>{an1(seuilApresIr)} de pension (avant impôt : {an1(seuilBrut)})</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Dans cet exemple, la pension supplémentaire doit être perçue pendant environ{" "}
            {an1(seuilApresIr)} pour rembourser le coût net, hors prélèvements sociaux sur pension
            (qui allongeraient encore ce délai). Si la durée de perception est plus courte, l'opération est perdante ; si elle
            est plus longue, le gain se poursuit tant que la pension est servie.
          </p>
          <h3>Côté PER</h3>
          <p>
            Le même versement de {euros(devis)} est placé {horizon} ans (de {X.ageExemple} à{" "}
            {X.ageDepartExemple} ans), puis converti en revenu mensuel étalé sur {X.dureeDecaissementAns}{" "}
            ans, sans rendement pendant la phase de retrait pour simplifier.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Scénario de rendement annuel net</th>
                  <th>Capital à {X.ageDepartExemple} ans</th>
                  <th>Revenu mensuel brut sur {X.dureeDecaissementAns} ans</th>
                </tr>
              </thead>
              <tbody>
                {scenariosPer.map((s) => (
                  <tr key={s.r}>
                    <td>{pct1(s.r)}</td>
                    <td>{euros(s.capital)}</td>
                    <td>{euros(s.mensuel)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>Ce que montre la comparaison</h3>
          <p>
            Sur {X.dureeDecaissementAns} ans, le rachat verse {euros(gainMensuelBrut)} × {moisDecaissement}{" "}
            mois = {euros(cumulRachat)} bruts, puis continue : c'est le seul des deux à se poursuivre
            au-delà. Le PER, lui, a épuisé son capital au bout de {X.dureeDecaissementAns} ans mais
            peut avoir été transmis en cas de décès avant, ou rapporter davantage (ou moins) selon
            les marchés. Dans un scénario à 0 %, le PER ne fait que restituer la somme versée,
            étalée ; avec un rendement positif, il la dépasse, avec un risque de perte en capital en
            sens inverse. Aucun de ces chiffres n'est un résultat à attendre : ils servent à voir
            ce qui fait basculer l'arbitrage (longévité, rendement, âge, transmission).
          </p>

          <h2 id="demarche">Comment décider, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Vérifier qu'il y a un trimestre à racheter</strong> : relevé de carrière,
              décote chiffrée (<a href="/guide/surcote-decote-retraite">surcote et décote</a>).
            </li>
            <li>
              <strong>Obtenir le devis réel</strong> sur le simulateur de l'Assurance retraite, pour
              chaque option.
            </li>
            <li>
              <strong>Calculer le coût net après déduction</strong> à votre tranche marginale.
            </li>
            <li>
              <strong>Estimer le gain mensuel de pension</strong> et le temps pour récupérer le
              coût, comme dans l'exemple ci-dessus.
            </li>
            <li>
              <strong>Comparer à un versement PER équivalent</strong> sur des scénarios prudents,
              sans retenir le plus favorable.
            </li>
            <li>
              <strong>Peser les critères non chiffrés</strong> : liquidité, transmission, besoin de
              revenu viager, tolérance au risque.
            </li>
            <li>
              <strong>Décider cas par cas</strong>, éventuellement avec un regard extérieur.
            </li>
          </ol>

          <h2 id="cumuler">Peut-on cumuler les deux ?</h2>
          <p>
            Oui, et c'est souvent la piste la plus naturelle : racheter les trimestres qui effacent
            une décote chiffrée, puis alimenter un PER pour le complément de revenu. Deux limites :
            l'économie d'impôt est calculée à votre tranche marginale, qui diminue à mesure que vous
            déduisez ; et chaque déduction a ses règles et ses plafonds. L'ordre de décaissement
            ensuite est traité dans{" "}
            <a href="/guide/ordre-de-decaissement-retraite">notre guide sur l'ordre de décaissement</a>.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li><strong>Comparer un devis à un rendement.</strong> Les deux ne sont pas du même ordre : un gain viager contre un capital risqué.</li>
            <li><strong>Prendre le scénario favorable.</strong> Un rendement hypothétique n'est pas une promesse.</li>
            <li><strong>Négliger la longévité.</strong> Elle fait basculer le rachat de perdant à gagnant, mais personne ne la connaît à l'avance.</li>
            <li><strong>Oublier la fiscalité de sortie du PER.</strong> Le capital déduit à l'entrée est imposé à la sortie ; voir <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie</a>.</li>
            <li><strong>Racheter pour la carrière longue.</strong> Les trimestres rachetés ne sont pas pris en compte pour ouvrir le droit à une retraite anticipée (F32743) ; faites confirmer votre cas par la caisse.</li>
            <li><strong>Négliger la transmission.</strong> Aucun capital ne se transmet avec le rachat.</li>
          </ul>

          <h2 id="quand">Quand privilégier l'un ou l'autre</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Le rachat tend à valoir le coup quand…</th><th>Le PER tend à valoir le coup quand…</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Une décote précise est évitée pour un coût net faible face au gain mensuel</td>
                  <td>Vous cherchez un complément souple, dosé chaque année, transmissible</td>
                </tr>
                <tr>
                  <td>Vous voulez un revenu viager et tolérez l'irréversibilité</td>
                  <td>Vous acceptez des fluctuations de valeur et visez un horizon long</td>
                </tr>
                <tr>
                  <td>Vous retenez l'hypothèse d'une retraite longue, que personne ne peut garantir</td>
                  <td>Vous avez un plafond de déduction disponible et un TMI élevé aujourd'hui, plus bas demain</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            À l'inverse, évitez le rachat si la durée d'assurance est déjà atteinte, et le PER si
            vous aurez besoin de la somme avant la retraite.
          </p>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Rachat de trimestres ou PER, lequel est le plus rentable ?</h3>
          <p>
            Cela dépend du devis réel, de la durée de perception de la pension et des rendements du
            PER, qui sont incertains. L'exemple de ce guide montre la méthode, pas un résultat.
          </p>

          <h3>Le rachat de trimestres est-il plus avantageux fiscalement qu'un PER ?</h3>
          <p>
            Les deux sont déductibles, selon des règles différentes : le rachat sans plafond, sur le
            salaire (avant l'abattement de {abattement} %) ; le PER sur le revenu global, dans la
            limite d'un plafond. À la sortie, la
            pension est imposable ; le capital du PER aussi, selon sa composition.
          </p>

          <h3>Peut-on faire un rachat de trimestres et alimenter un PER la même année ?</h3>
          <p>
            Oui, ce sont deux démarches indépendantes. L'économie d'impôt totale dépend de votre
            revenu imposable et des plafonds applicables.
          </p>

          <h3>Le rachat de trimestres est-il transmissible aux héritiers ?</h3>
          <p>
            Non : aucun capital n'est versé. Ce qui peut exister, selon les conditions, relève de la
            pension de réversion ; voir{" "}
            <a href="/guide/pension-de-reversion-conditions-demarche">le guide sur la réversion</a>.
          </p>

          <h3>Vaut-il mieux racheter des trimestres ou continuer à travailler ?</h3>
          <p>
            Travailler plus longtemps ajoute des trimestres et peut ouvrir une surcote, sans
            versement ; voir <a href="/guide/surcote-decote-retraite">surcote et décote</a>. Les deux
            options se comparent sur votre cas.
          </p>

          <h3>À partir de quel âge racheter des trimestres ?</h3>
          <p>
            À partir de {G.ageMinEtudesEtIncompletes} ans et avant {G.ageMaxRachat} ans, tant
            qu'aucune pension n'est demandée (F32743). Le prix dépend de l'âge ; voir{" "}
            <a href="/guide/combien-coute-rachat-trimestres-retraite">le coût du rachat</a>.
          </p>

          <h3>Un PER peut-il compenser des trimestres manquants ?</h3>
          <p>
            Il ne remplace pas les trimestres : il ne change pas la décote. Il peut seulement
            compenser en partie le manque de revenu par un capital ou une rente.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le rachat de trimestres est un outil ciblé : il ne vaut que s'il efface un manque réel,
            et son rendement se lit en années de pension. Le PER est un outil plus ouvert : il
            offre souplesse, transmission et un résultat incertain. La déduction à l'entrée, qui les
            rapproche, ne suffit pas à les départager.
          </p>
          <p>
            Pour poser vos propres chiffres, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> et lisez notre{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>.
            Un <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet de comparer
            les deux pistes cas par cas. Le choix varie selon le statut : voir les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>, ainsi que la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> pour situer le PER
            parmi les autres supports. Le PER comme les unités de compte comportent un risque de perte
            en capital, et les règles de rachat de trimestres peuvent évoluer.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/racheter-des-trimestres-demarche-option-deduction">Racheter des trimestres : la démarche</a></li>
            <li><a href="/guide/combien-coute-rachat-trimestres-retraite">Combien coûte le rachat de trimestres ?</a></li>
            <li><a href="/guide/faut-il-ouvrir-un-per">Faut-il ouvrir un PER ?</a></li>
            <li><a href="/guide/plafond-per-versement-avant-31-decembre-2026">Plafond PER : versement avant le 31 décembre 2026</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les règles
              citées sont celles en vigueur en novembre 2026 et peuvent évoluer. Les chiffres sont
              des illustrations composites ; aucun rendement n'est garanti. Les placements en
              unités de compte présentent un risque de perte en capital ; les performances passées
              ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Rachat de trimestres ou PER : on compare les deux sur votre situation, chiffres à l'appui." />
    </>
  );
}
