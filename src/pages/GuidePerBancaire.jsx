import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { SimulateurCapitalisation } from "../components/Simulateurs.jsx";
import {
  RENDEMENTS,
  FRAIS_TYPES,
  FISCALITE,
  ILLUSTRATIF,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

// Somme de deux pourcentages de frais, arrondie à une décimale (évite les
// artefacts de virgule flottante à l'affichage).
const sommeFrais = (a, b) => Math.round((a + b) * 10) / 10;

// Valeur future de versements annuels constants (en début d'année), à taux
// net constant — calcul purement illustratif, aucun rendement n'est linéaire.
const valeurFuture = (versementAnnuel, annees, tauxPct) => {
  const t = tauxPct / 100;
  if (t === 0) return versementAnnuel * annees;
  return versementAnnuel * ((Math.pow(1 + t, annees) - 1) / t) * (1 + t);
};

// Hypothèses de la simulation illustrative « épargne salariale vs PER
// individuel » (section frais) — explicites et recalculables.
const ILLU = {
  versementAnnuel: 5000,
  dureeAnnees: 20,
  tauxNetBas: 5,
  tauxNetHaut: RENDEMENTS.ucActionsLongTerme.max,
};

export default function GuidePerBancaire() {
  const tmi = FISCALITE.tmiOptions;
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide PER</span>
          <h1>PER bancaire : frais, gestion à horizon, fonds maison, ce qu'il faut vérifier</h1>
          <p className="sub">
            La déduction fiscale est la même partout. Les frais, les fonds et le sort de l'argent au décès, non. Voici comment vérifier votre contrat.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un PER bancaire (tenu en compte-titres, sans fonds en
              euros ni abattement successoral) convient à qui cherche des frais bas et un large choix de titres ; pour protéger ses proches, le PER assurantiel est mieux armé. Avant de vous fier à la seule déduction fiscale, vérifiez trois choses : le type de votre plan, le total des frais, et le mode de gestion appliqué par défaut (souvent une gestion pilotée à horizon que vous n'avez pas choisie).
            </p>
          </div>
          <p>
            Chaque fin d'année, les publicités pour le PER (plan d'épargne retraite, créé en 2019) reviennent : versez, déduisez, payez moins d'impôt. C'est exact, mais très incomplet.
          </p>
          <p>
            Pour les mêmes versements, deux PER peuvent donner des capitaux très différents à l'arrivée, à cause des frais, des supports proposés et du mode de gestion. Choisir un PER pour sa seule déduction, c'est choisir une voiture pour sa prime à l'achat sans regarder sa consommation.
          </p>
          <p>
            Nous passons en revue les trois types de PER, la gestion pilotée à horizon et les frais, avec une check-list pour vérifier votre propre plan en un quart d'heure.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#per-en-deux-phrases">Comment fonctionne un PER ?</a></li>
              <li><a href="#trois-familles">Quels sont les trois types de PER ?</a></li>
              <li><a href="#gestion-pilotee">La gestion pilotée à horizon : le réglage par défaut</a></li>
              <li><a href="#empilement-frais">Quels sont les frais réels d'un PER bancaire ?</a></li>
              <li><a href="#strategie">PER et succession : que devient l'argent en cas de décès ?</a></li>
              <li><a href="#audit">Comment vérifier si mon PER est un bon contrat ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#conclusion">À retenir</a></li>
            </ol>
          </div>

          <p>Si vous exercez en libéral, le PER se combine avec le contrat Madelin : voir <Link to="/professions-liberales/per-madelin-liberaux">PER ou Madelin pour un libéral</Link>.</p>
          <h2 id="per-en-deux-phrases">1. Comment fonctionne un PER ?</h2>
          <p>
            L'argent versé sur un PER est bloqué jusqu'à la retraite (hors cas de
            déblocage anticipé prévus par la loi, dont l'achat de la résidence principale et les accidents de la vie). En échange, vos versements volontaires sont déductibles de votre revenu imposable, dans la limite d'un plafond indiqué sur votre avis d'imposition.
          </p>
          <p>
            Cette déduction reporte l'impôt : les sommes déduites à l'entrée seront imposées à la sortie, au barème de l'impôt sur le revenu. L'économie immédiate dépend de votre TMI (tranche marginale d'imposition :
            le taux du barème qui s'applique à la dernière tranche de vos revenus, soit{" "}
            {tmi.slice(0, -1).join(", ")} ou {tmi[tmi.length - 1]} %, barème en vigueur en
            juillet 2026). On lit souvent que vous « gagnez » l'équivalent de cette TMI. C'est vrai l'année du versement. Sur toute la durée du plan, personne ne peut le dire : ni vos revenus futurs, ni le barème fiscal des quinze ou vingt prochaines années ne sont connus.
          </p>
          <p>
            Ce report reste intéressant : l'impôt que vous ne payez pas aujourd'hui peut fructifier pendant des décennies, à condition que le contrat ne soit pas trop cher. Les plafonds, les cas de déblocage et les modes de sortie sont détaillés dans{" "}
            <a href="/strategies/per">notre page dédiée au PER</a>, et la question du bon âge pour
            en ouvrir un a <a href="/guide/a-quel-age-commencer-per">sa réponse dédiée</a>.
          </p>

          <h2 id="trois-familles">2. Quels sont les trois types de PER ?</h2>
          <p>
            Le nom est le même, mais les supports, les frais et surtout ce qui arrive au capital en cas de décès changent d'un type à l'autre.
          </p>
          <p>
            Le <strong>PER assurantiel</strong> est souscrit auprès d'un assureur. C'est le cas de la majorité des PER individuels. Il donne accès au fonds en euros, dont le capital est garanti par l'assureur (hors faillite de celui-ci), pour un rendement modeste : {pct(RENDEMENTS.fondsEuros.moyen)} en moyenne en{" "}
            {RENDEMENTS.fondsEuros.periode} (moyenne de marché France Assureurs / ACPR, nette de frais de gestion et avant prélèvements sociaux ; un constat passé, qui ne préjuge pas des taux futurs). Il donne aussi accès aux unités de compte (fonds, actions ou immobilier), dont le capital n'est pas garanti et peut baisser. Surtout, il bénéficie d'un régime successoral
            proche de celui de l'assurance-vie : en cas de décès avant 70 ans, chaque bénéficiaire
            désigné profite d'un abattement de 152 500 € ; après 70 ans, l'abattement tombe à
            30 500 € pour l'ensemble des bénéficiaires (barèmes en vigueur en juillet 2026).
            Sur un PER, c'est l'âge au moment du décès qui compte ; en assurance-vie, c'est la date des versements.
          </p>
          <p>
            Le <strong>PER bancaire</strong> est tenu par une banque ou un courtier sous forme de
            compte-titres (un compte qui détient directement des titres financiers). Il n'a pas de fonds en euros, mais souvent des frais plus bas et un large choix de titres. En revanche, il n'a aucun abattement successoral spécifique : au décès, l'épargne intègre la succession et suit le barème des droits communs.
          </p>
          <p>
            Le <strong>PER d'entreprise collectif</strong> (successeur du PERCO, l'ancien plan
            d'épargne retraite mis en place par l'employeur) est celui dont vous héritez parfois
            sans l'avoir choisi. Son grand atout est l'abondement (le versement complémentaire de l'employeur qui s'ajoute aux vôtres). Mais il se limite souvent à une poignée de fonds et fonctionne, dans la plupart des cas, comme un compte-titres, donc sans les abattements du PER assurantiel.
          </p>
          <p>
            Un doute sur votre plan ? Vérifiez s'il est ouvert chez un assureur ou dans une banque. En cas de décès, la différence peut peser bien plus lourd que quelques dixièmes de point de frais, et on y pense rarement quand on souscrit « pour l'impôt ».
          </p>

          <table>
            <thead>
              <tr>
                <th>Critère</th>
                <th>PER assurantiel</th>
                <th>PER bancaire (compte-titres)</th>
                <th>PER d'entreprise (ex-PERCO)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Souscrit auprès de</td>
                <td>Un assureur (souvent via un conseiller ou un courtier)</td>
                <td>Une banque ou un courtier</td>
                <td>L'employeur</td>
              </tr>
              <tr>
                <td>Fonds en euros</td>
                <td>Oui</td>
                <td>Non</td>
                <td>Rarement</td>
              </tr>
              <tr>
                <td>Choix de supports</td>
                <td>Large (unités de compte, parfois titres)</td>
                <td>Large (titres, fonds indiciels)</td>
                <td>Limité (souvent une poignée de fonds)</td>
              </tr>
              <tr>
                <td>Succession</td>
                <td>Abattements type assurance-vie (152 500 € par bénéficiaire avant 70 ans)</td>
                <td>Intègre la succession, sans abattement spécifique</td>
                <td>Intègre le plus souvent la succession</td>
              </tr>
              <tr>
                <td>Vigilance principale</td>
                <td>Frais très variables selon le distributeur</td>
                <td>Pas de protection successorale</td>
                <td>Frais et qualité des fonds proposés</td>
              </tr>
            </tbody>
          </table>

          <h2 id="gestion-pilotee">3. La gestion pilotée à horizon : le réglage par défaut</h2>
          <p>
            Sauf choix explicite de votre part, la réglementation prévoit qu'un PER est investi en
            gestion pilotée à horizon : un mécanisme automatique qui répartit votre épargne selon
            une grille standard (prudente, équilibrée ou dynamique), puis réduit par paliers la part investie en actions à l'approche de la retraite, au profit de supports prudents (fonds en euros, obligations). La plupart des plans fonctionnent ainsi, et peu d'épargnants y regardent de près.
          </p>
          <p>
            Le problème : une grille standard ne sait rien de vous. Elle ignore votre TMI, vos autres placements, vos projets et la date réelle à laquelle vous toucherez à cet argent. Elle traite de la même façon un cadre de 52 ans qui détient trois contrats d'assurance-vie et un épargnant qui n'a que son PER. Elle a aussi un prix : un surcoût de mandat de l'ordre de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à{" "}
            {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an selon les contrats (ordre de
            grandeur révisé en {HYPOTHESES_MAJ}), auquel s'ajoutent les frais des fonds logés dans
            la grille. Enfin, vous ne pouvez pas déplacer votre épargne d'un support à l'autre comme vous le souhaitez : les mouvements suivent la grille, au prorata de tous les supports.
          </p>
          <div className="note">
            <p>
              Réduire le risque à l'approche de la retraite est une bonne précaution. Mais rien ne vous oblige à le faire au même rythme que tout le monde, ni à payer un mandat pour cela.
            </p>
          </div>

          <h2 id="empilement-frais">4. Quels sont les frais réels d'un PER bancaire ?</h2>
          <p>
            Un PER peut prélever des frais à quatre endroits : sur chaque versement, sur l'encours (frais de gestion annuels du contrat), à l'intérieur de chaque support (les frais courants du fonds, à lire dans son DIC, document d'informations clés) et lors des arbitrages. Ordres de grandeur constatés sur les grilles tarifaires publiques, révisés
            en {HYPOTHESES_MAJ} et à vérifier contrat par contrat :
          </p>
          <ul>
            <li>
              <strong>PER de réseau traditionnel :</strong>{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} prélevés sur chaque
              versement, {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} de gestion
              annuelle, {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
              {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)} de frais courants
              sur les fonds « maison », {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.min)}{" "}
              à {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.max)} par arbitrage, soit fréquemment{" "}
              {pct(
                sommeFrais(
                  FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min,
                  FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min
                )
              )}{" "}
              à{" "}
              {pct(
                sommeFrais(
                  FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max,
                  FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max
                )
              )}{" "}
              par an sur l'encours, avant même les frais d'entrée.
            </li>
            <li>
              <strong>PER individuel en ligne compétitif :</strong>{" "}
              {pct(FRAIS_TYPES.contratInternet.entree.min)} sur les versements,{" "}
              {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
              {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} de gestion annuelle,{" "}
              {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à{" "}
              {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)} sur des supports indiciels
              (ETF : fonds cotés en bourse qui répliquent un indice à bas coût), pour un total annuel de l'ordre de{" "}
              {pct(
                sommeFrais(
                  FRAIS_TYPES.contratInternet.gestionAnnuelle.min,
                  FRAIS_TYPES.contratInternet.fraisSupports.min
                )
              )}{" "}
              à{" "}
              {pct(
                sommeFrais(
                  FRAIS_TYPES.contratInternet.gestionAnnuelle.max,
                  FRAIS_TYPES.contratInternet.fraisSupports.max
                )
              )}
              .
            </li>
          </ul>
          <p>
            Le contrat le moins cher n'est pas toujours le meilleur : des frais peuvent se justifier si vous êtes vraiment accompagné. En revanche, rien ne justifie d'additionner des frais de réseau, une gestion standardisée et des fonds maison chargés, sans service en face.
          </p>
          <p>
            L'épargne salariale est trompeuse. Un PERCO paraît gratuit, car l'employeur prend souvent en charge les frais de tenue de compte. Mais vous payez dans les fonds : leurs frais courants des fonds proposés peuvent atteindre
            l'ordre de {pct(ILLUSTRATIF.fraisFondsEpargneSalariale)} par an (estimation à{" "}
            {HYPOTHESES_MAJ}, très variable d'un plan à l'autre ; à vérifier dans le DIC de vos
            propres supports), pour une gamme limitée à quelques choix.
            Exemple : 5 000 € versés chaque année pendant
            20 ans atteindraient environ{" "}
            {euros(valeurFuture(ILLU.versementAnnuel, ILLU.dureeAnnees, ILLU.tauxNetBas))} avec un
            rendement net de frais de {pct(ILLU.tauxNetBas)} par an, contre environ{" "}
            {euros(valeurFuture(ILLU.versementAnnuel, ILLU.dureeAnnees, ILLU.tauxNetHaut))} à{" "}
            {pct(ILLU.tauxNetHaut)} nets, soit{" "}
            {euros(
              valeurFuture(ILLU.versementAnnuel, ILLU.dureeAnnees, ILLU.tauxNetHaut) -
                valeurFuture(ILLU.versementAnnuel, ILLU.dureeAnnees, ILLU.tauxNetBas)
            )}{" "}
            d'écart. Ces deux taux sont des hypothèses : l'écart combine l'effet des frais et celui de supports plus performants, et un rendement net de{" "}
            {pct(ILLU.tauxNetHaut)} par an est une hypothèse haute, nullement garantie ; les performances passées ne préjugent pas des performances futures. Sur vingt ans, le choix du contrat peut tout de même peser davantage que l'avantage fiscal.
          </p>
          <div className="note">
            <p>
              À savoir : un PERCO/PER collectif peut, selon les conditions prévues par le plan et la
              réglementation, être transféré vers un PER individuel, y compris lorsque vous êtes
              toujours en poste. Les frais de transfert sont
              plafonnés à 1 % de l'encours si le plan a moins de cinq ans, et nuls au-delà (règles en vigueur en juillet 2026, à vérifier avant toute opération). Une solution souvent intéressante : versez sur le plan collectif de quoi obtenir l'abondement maximal de l'employeur, et placez le reste sur un plan individuel moins cher et mieux fourni.
            </p>
          </div>
          <p>
            Testez vos propres chiffres : le simulateur ci-dessous compare versements, capital brut
            et capital net estimé selon vos frais, votre TMI actuelle et votre TMI anticipée à la
            retraite.
          </p>

          <SimulateurCapitalisation enveloppe="per" />

          <p>
            Les frais s'additionnent de la même façon en assurance-vie : voyez{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">un article dédié</a>.
          </p>

          <h3>Les principaux supports d'un PER</h3>
          <table>
            <thead>
              <tr>
                <th>Support</th>
                <th>Nature</th>
                <th>Rendement indicatif, daté (non garanti)</th>
                <th>Risque sur le capital</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fonds en euros</td>
                <td>Capital garanti par l'assureur (hors faillite de celui-ci), PER assurantiels uniquement</td>
                <td>
                  {pct(RENDEMENTS.fondsEuros.moyen)} en moyenne en {RENDEMENTS.fondsEuros.periode},
                  avant prélèvements sociaux
                </td>
                <td>Très faible sur le capital, mais rendement pouvant rester sous l'inflation</td>
              </tr>
              <tr>
                <td>Fonds obligataires</td>
                <td>Unité de compte investie en obligations</td>
                <td>
                  {pct(RENDEMENTS.fondsObligataires.min)} à {pct(RENDEMENTS.fondsObligataires.max)}{" "}
                  ({RENDEMENTS.fondsObligataires.periode})
                </td>
                <td>Modéré, capital non garanti</td>
              </tr>
              <tr>
                <td>Unités de compte actions (fonds, ETF)</td>
                <td>Actions cotées, en direct ou via fonds</td>
                <td>
                  {pct(RENDEMENTS.ucActionsLongTerme.min)} à {pct(RENDEMENTS.ucActionsLongTerme.max)}{" "}
                  par an ({RENDEMENTS.ucActionsLongTerme.periode}, avant frais)
                </td>
                <td>Élevé : fortes fluctuations, années négatives incluses</td>
              </tr>
              <tr>
                <td>Immobilier collectif (SCPI et assimilés)</td>
                <td>
                  Pierre-papier en unité de compte ; analyse détaillée sur{" "}
                  <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">
                    scpirentable.fr
                  </a>
                </td>
                <td>
                  {pct(RENDEMENTS.scpi.min)} à {pct(RENDEMENTS.scpi.max)} de taux de distribution
                  en {RENDEMENTS.scpi.periode}
                </td>
                <td>Modéré à élevé : ni le revenu ni le capital ne sont garantis</td>
              </tr>
            </tbody>
          </table>
          <p>
            Rendements passés ou indicatifs, datés et non garantis : les performances passées ne
            préjugent pas des performances futures. Sources : France Assureurs / ACPR (fonds en
            euros, 2024), rendements à l'échéance des fonds obligataires investment grade euro
            (2024-2025), indices actions mondiaux type MSCI World (moyennes annualisées
            20-30 ans), ASPIM/IEIF (SCPI, 2024) ; hypothèses du site révisées en {HYPOTHESES_MAJ}.
          </p>

          <h2 id="strategie">5. PER et succession : que devient l'argent en cas de décès ?</h2>
          <p>
            On présente surtout le PER comme un moyen de payer moins d'impôt. Pour nous, son atout le plus solide est ailleurs : la protection de la famille.
          </p>
          <p>
            En cas de décès avant la liquidation du plan (le moment où vous le débloquez), les
            sommes déduites à l'entrée ne sont jamais réintégrées à l'impôt sur le revenu :
            l'économie d'impôt devient alors définitive. Sur un PER assurantiel s'ajoutent les abattements successoraux vus plus haut et, on l'ignore souvent, l'absence de prélèvements sociaux sur les gains transmis, quel que soit l'âge au décès (règles en
            vigueur en juillet 2026).
          </p>
          <p>
            Si vous sortez l'argent de votre vivant, choisissez à l'avance entre le capital et la rente viagère (un revenu versé à vie par l'assureur, en échange du capital), et entre une ou plusieurs années : l'impôt peut varier fortement. Voyez{" "}
            <a href="/guide/fiscalite-sortie-per">un guide complet sur la fiscalité de sortie</a>,
            ainsi qu'un <a href="/guide/per-vs-assurance-vie-retraite">comparatif PER / assurance-vie</a>{" "}
            et une page sur <a href="/strategies/decumulation">l'ordre dans lequel puiser dans vos placements</a>{" "}
            à la retraite.
          </p>

          <h2 id="audit">6. Comment vérifier si mon PER est un bon contrat ?</h2>
          <ol>
            <li>
              <strong>Identifiez le type de votre plan.</strong> Ouvert auprès d'un assureur :
              PER assurantiel, avec ses abattements successoraux. Auprès d'une banque ou d'un
              courtier en compte-titres : pas d'abattement. Via votre employeur : plan collectif,
              regardez d'abord l'abondement et les fonds proposés.
            </li>
            <li>
              <strong>Retrouvez les frais sur versement.</strong> Ils figurent dans les conditions
              générales et sur votre relevé annuel. En agence, le conseiller peut souvent les réduire, à condition de le demander.
            </li>
            <li>
              <strong>Vérifiez votre mode de gestion.</strong> Êtes-vous en gestion pilotée à
              horizon sans l'avoir choisie ? Quelle grille (prudente, équilibrée, dynamique) ? Quel
              surcoût de mandat ? La réponse figure sur votre relevé ou dans votre espace en ligne.
            </li>
            <li>
              <strong>Ouvrez le DIC de chaque support.</strong> La ligne « frais courants » de
              chaque fonds s'ajoute aux frais du contrat. Comparez-la aux fourchettes de la partie 4 : les écarts y sont importants.
            </li>
            <li>
              <strong>Relisez la clause bénéficiaire (PER assurantiel).</strong> C'est la clause
              qui désigne qui recevra le capital en cas de décès. Mariage, divorce, naissance : si votre famille a changé depuis l'ouverture, la clause est peut-être à revoir.
            </li>
            <li>
              <strong>Recensez les plans oubliés.</strong> L'onglet « Mon épargne retraite » du
              site officiel{" "}
              <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">
                info-retraite.fr
              </a>{" "}
              liste les vieux PERCO et contrats d'anciens employeurs. Vous y retrouverez peut-être de l'épargne oubliée.
            </li>
          </ol>
          <p>
            Quinze minutes suffisent pour savoir si votre plan mérite d'être conservé, renégocié ou transféré. Avant de décider, tenez compte aussi de vos impôts, de votre succession et de vos autres placements.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Un PER bancaire est-il moins bon qu'un PER assurantiel ?</h3>
          <p>
            Pas forcément. Le PER bancaire donne souvent accès à des frais plus bas et à un large choix de titres, mais il ne bénéficie
            d'aucun abattement successoral spécifique, contrairement au PER assurantiel. Préférez le bancaire pour réduire les frais, l'assurantiel pour protéger vos proches en cas de décès.
          </p>
          <h3>Comment savoir si mon PER est bancaire ou assurantiel ?</h3>
          <p>
            Regardez auprès de qui il est ouvert. Un contrat souscrit auprès d'un assureur, avec
            accès à un fonds en euros, est assurantiel. Un compte tenu par une banque ou un
            courtier, sous forme de compte-titres, sans fonds en euros, est bancaire.
          </p>
          <h3>Puis-je changer de gestion pilotée à horizon si je ne l'ai pas choisie ?</h3>
          <p>
            Oui, dans la plupart des contrats : vous pouvez généralement basculer vers une gestion
            libre ou choisir une autre grille de pilotage (prudente, équilibrée, dynamique) sur
            simple demande auprès de votre gestionnaire.
          </p>
          <h3>Que devient mon PER bancaire si je change d'établissement ?</h3>
          <p>
            Un PER se transfère d'un établissement à l'autre, y compris entre un PER bancaire et
            un PER assurantiel, moyennant des frais de transfert plafonnés par la loi et nuls
            au-delà de cinq ans de détention (règles en vigueur en {HYPOTHESES_MAJ}, à vérifier).
          </p>
          <h3>Un PER bancaire donne-t-il droit à la même déduction fiscale qu'un PER assurantiel ?</h3>
          <p>
            Oui. La déduction des versements volontaires du revenu imposable, dans la limite du
            plafond, s'applique de la même façon à tous les PER.
          </p>
          <h3>Faut-il transférer un vieux PERCO vers un PER bancaire en ligne pour réduire les frais ?</h3>
          <p>
            Souvent, oui, si les fonds du PERCO sont chers. Vérifiez d'abord que vous ne perdez pas un abondement de votre employeur ni un accès au fonds en euros dont vous auriez besoin.
          </p>

          <h2 id="conclusion">7. À retenir</h2>
          <p>
            <strong>La déduction est la même partout.</strong> Ce qui fera la différence à l'arrivée, c'est le contrat : son type, ses frais, ses supports, son mode de gestion et sa clause bénéficiaire.
          </p>
          <p>
            <strong>Des fonds trop chers se paient longtemps.</strong> Dans l'exemple donné plus haut, à effort d'épargne identique ({euros(ILLU.versementAnnuel)} par an pendant{" "}
            {ILLU.dureeAnnees} ans), l'écart entre un rendement net de {pct(ILLU.tauxNetBas)} et un
            rendement net de {pct(ILLU.tauxNetHaut)} atteint environ{" "}
            {euros(
              valeurFuture(ILLU.versementAnnuel, ILLU.dureeAnnees, ILLU.tauxNetHaut) -
                valeurFuture(ILLU.versementAnnuel, ILLU.dureeAnnees, ILLU.tauxNetBas)
            )}
            . C'est une hypothèse, pas une prévision, mais elle montre l'intérêt de vérifier son contrat.
          </p>
          <p>
            <strong>Besoin d'aide ?</strong> Lors d'un <a href="/bilan-retraite">bilan retraite gratuit</a>, nous regardons avec vous le type de votre plan, ses frais réels et son mode de gestion, sans engagement. Voyez aussi notre présentation de la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> et le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a> (estimation indicative) ; les
            enjeux diffèrent pour les <a href="/salaries">salariés</a>, les{" "}
            <a href="/independants">indépendants</a> et les{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <p>
            <strong>À lire ensuite :</strong> notre guide{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a> détaille comment
            préparer la sortie en capital ou en rente, et notre comparatif{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a> aide à choisir entre les deux.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation (TMI, patrimoine, objectifs, transmission) doit faire
              l'objet d'une étude individuelle. Les chiffres cités sont datés et révisés en{" "}
              {HYPOTHESES_MAJ} ; les hypothèses de rendement sont illustratives, et les
              performances passées ne préjugent pas des performances futures. Les unités de compte
              présentent un risque de perte en capital ; la garantie du fonds en euros est celle de
              l'assureur, hors faillite de celui-ci.
            </p>
          </div>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
