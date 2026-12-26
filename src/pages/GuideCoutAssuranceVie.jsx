import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { SimulateurCapitalisation } from "../components/Simulateurs.jsx";
import {
  FRAIS_TYPES,
  HYPOTHESES_MAJ,
  pct,
} from "../components/hypotheses.js";

// Moyenne d'une fourchette { min, max } de hypotheses.js.
const moy = (fourchette) => (fourchette.min + fourchette.max) / 2;

// Total annuel « tout compris » (frais de gestion + frais des supports),
// milieu de fourchette — recalculé automatiquement depuis hypotheses.js.
const totalBancairePilote =
  moy(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports) +
  moy(FRAIS_TYPES.gestionPiloteeSurcout);
const totalInternetEtf =
  moy(FRAIS_TYPES.contratInternet.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratInternet.fraisSupports);

export default function GuideCoutAssuranceVie() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide prix</span>
          <h1>Combien coûte une assurance-vie ? La grille poste par poste</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> une assurance-vie investie en actions coûte entre
              presque rien et près de {pct(totalBancairePilote)} par an, à produit identique.
              L'écart vient de cinq postes : l'entrée, la gestion annuelle du contrat, les frais
              des supports, l'arbitrage et le surcoût de la gestion pilotée. Le plus lourd, celui
              des supports, ne figure jamais dans la grille tarifaire du contrat. Il faut le
              chercher dans le document d'informations clés (DIC) de chaque fonds.
            </p>
          </div>

          <p>
            Presque personne ne lit ces frais en entier, parce qu'ils sont répartis entre plusieurs
            documents. Nous les prenons ici un par un, avec les fourchettes du marché et l'endroit
            où trouver chaque chiffre. En dix minutes, vous pouvez vérifier votre propre contrat.
            Si vous cherchez plutôt à comprendre pourquoi un contrat déçoit, lisez{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">
              pourquoi votre assurance-vie rapporte peu
            </a>
            .
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#entree">1. Les frais d'entrée, ou frais sur versement</a></li>
              <li><a href="#gestion">2. Les frais de gestion annuels du contrat</a></li>
              <li><a href="#supports">3. Les frais des supports</a></li>
              <li><a href="#arbitrage">4. Les frais d'arbitrage</a></li>
              <li><a href="#pilotee">5. Le surcoût de la gestion pilotée</a></li>
              <li><a href="#tableau">La grille récapitulative</a></li>
              <li><a href="#cumul">Le total : ce que 2 points d'écart font sur 15 ans</a></li>
              <li><a href="#nuance">Quand des frais élevés se justifient</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#checklist">Check-list : retrouver ses frais en 10 minutes</a></li>
            </ol>
          </div>

          <h2 id="entree">1. Les frais d'entrée, ou frais sur versement</h2>
          <p>
            C'est le prélèvement le plus visible : un pourcentage retenu sur chaque versement, avant
            que l'argent soit investi. Il va à l'assureur ou à l'intermédiaire qui distribue le
            contrat (banque, réseau de conseillers). Dans les réseaux bancaires traditionnels, il
            se situe entre{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} et{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} du montant versé (données{" "}
            {HYPOTHESES_MAJ}, à vérifier contrat par contrat) ; sur les contrats distribués en
            ligne, il est le plus souvent nul.
          </p>
          <p>
            En agence, ces frais se négocient fréquemment, surtout à partir de quelques dizaines de
            milliers d'euros versés. Demandez une réduction avant de signer : personne ne vous la
            proposera forcément, et sans demande vous payez le plein tarif.
          </p>

          <h2 id="gestion">2. Les frais de gestion annuels du contrat</h2>
          <p>
            L'assureur les prélève chaque année sur l'encours total du contrat (le capital présent,
            gains compris), que l'année soit bonne ou mauvaise et que vous versiez ou non. Ils
            paient la tenue de compte, l'accès à la plateforme et l'administration du contrat. En
            réseau bancaire traditionnel, ils vont
            de {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)}{" "}
            à {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} par an ; sur un
            contrat internet, de{" "}
            {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} (grilles tarifaires{" "}
            {HYPOTHESES_MAJ}).
          </p>

          <h2 id="supports">3. Les frais des supports</h2>
          <p>
            La plupart des épargnants ne les voient jamais. Ils sont prélevés à l'intérieur du
            fonds, avant le calcul de la performance affichée, et la grille tarifaire du contrat
            n'en dit rien. Il faut ouvrir un document séparé, le DIC (document d'informations
            clés) : une fiche européenne standardisée de deux ou trois pages que chaque fonds doit
            publier. Cherchez-y la ligne « frais courants ». Ce document est imposé par la
            réglementation européenne PRIIPs ; l'
            <a href="https://www.amf-france.org/fr/espace-epargnants/comprendre-nos-alertes/les-documents-dinformation-cles-dic" target="_blank" rel="noopener noreferrer">
              AMF publie un guide de lecture du document d'informations clés
            </a>{" "}
            à destination des épargnants.
          </p>
          <p>
            Un fonds « maison » classique, proposé par la société de gestion du même groupe que
            votre banque, facture environ{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)} par an. Un ETF (un
            fonds coté en bourse qui réplique un indice plutôt que de tenter de le battre) facture
            un travail comparable de {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à{" "}
            {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)}. Les documents commerciaux du
            contrat ne montrent pas cet écart : il faut lire le DIC de chaque support, un par un.
          </p>

          <h2 id="arbitrage">4. Les frais d'arbitrage</h2>
          <p>
            Arbitrer, c'est déplacer une partie de votre épargne d'un support vers un autre à
            l'intérieur du même contrat, sans rachat ni impôt au passage. En réseau bancaire traditionnel, ce mouvement coûte encore parfois de{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.max)} du montant déplacé ; sur
            un contrat en ligne, il est le plus souvent gratuit et illimité. Un frais de{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.max)} par mouvement peut sembler
            anodin, mais il dissuade de rééquilibrer son contrat au bon moment.
          </p>

          <h2 id="pilotee">5. Le surcoût de la gestion pilotée</h2>
          <p>
            En gestion pilotée, vous remplissez un questionnaire de profil et un gérant choisit les
            supports à votre place. Ce mandat coûte entre{" "}
            {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} et {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)}{" "}
            par an (données {HYPOTHESES_MAJ}), qui s'ajoutent aux frais des supports du poste 3.
          </p>

          <h2 id="tableau">La grille récapitulative</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste de frais</th>
                  <th>Réseau bancaire traditionnel</th>
                  <th>Contrat en ligne (ETF)</th>
                  <th>Où le vérifier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais d'entrée / versement</td>
                  <td>
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} (souvent négociables)
                  </td>
                  <td>{pct(FRAIS_TYPES.contratInternet.entree.max)}</td>
                  <td>Conditions générales, bulletin de versement</td>
                </tr>
                <tr>
                  <td>Frais de gestion annuels du contrat</td>
                  <td>
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)}
                  </td>
                  <td>
                    {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
                    {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)}
                  </td>
                  <td>Grille tarifaire du contrat, relevé annuel</td>
                </tr>
                <tr>
                  <td>Frais des supports (fonds / ETF)</td>
                  <td>
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)}
                  </td>
                  <td>
                    {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à{" "}
                    {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)}
                  </td>
                  <td>DIC de chaque fonds, ligne « frais courants »</td>
                </tr>
                <tr>
                  <td>Frais d'arbitrage (par mouvement)</td>
                  <td>
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.max)}
                  </td>
                  <td>{pct(FRAIS_TYPES.contratInternet.arbitrage.max)}</td>
                  <td>Grille tarifaire du contrat</td>
                </tr>
                <tr>
                  <td>Surcoût de gestion pilotée (en plus des frais des fonds)</td>
                  <td>
                    {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)}
                  </td>
                  <td>Généralement sans objet en gestion libre</td>
                  <td>Convention de gestion pilotée, notice du mandat</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces fourchettes de marché ont été révisées en {HYPOTHESES_MAJ}. Chaque assureur et chaque
            distributeur a sa propre grille : seuls vos documents donnent le chiffre exact de votre
            contrat.
          </p>

          <h2 id="cumul">Le total : ce que 2 points d'écart font sur 15 ans</h2>
          <p>
            Additionnez les postes 2 et 3, puis le poste 5 si vous êtes en gestion pilotée. Un
            contrat bancaire traditionnel investi en fonds maison et en gestion pilotée cumule
            couramment {pct(totalBancairePilote)} de frais annuels environ, tout compris. Un contrat
            en ligne investi en ETF, en gestion libre, revient autour de{" "}
            {pct(totalInternetEtf)}. Ces deux points d'écart environ ne changent rien au risque pris
            ni à la qualité de l'allocation. Ils changent ce qui vous reste.
          </p>
          <p>
            Un point de frais en moins, c'est un point de rendement en plus chaque année, et ces
            points se cumulent d'une année sur l'autre. Le simulateur ci-dessous compare deux
            niveaux de frais avec votre durée et vos versements. Essayez par exemple le total que
            vous payez aujourd'hui, puis celui d'un contrat en ligne investi en ETF.
          </p>
          <SimulateurCapitalisation enveloppe="av" />

          <h2 id="nuance">Quand des frais élevés se justifient</h2>
          <p>
            Le contrat le moins cher n'est pas toujours le meilleur choix. Il faut regarder ce que
            vous recevez en échange des frais : un rendement net, des retraits pensés pour réduire
            l'impôt, une allocation qui suit votre âge et vos projets, quelqu'un à qui parler avant
            une décision qui peut coûter cher (un rachat au mauvais moment, une clause bénéficiaire
            mal rédigée, une vente en pleine baisse).
          </p>
          <p>
            Payer plus que la moyenne du marché peut donc être un bon calcul si la stratégie est
            construite pour vous, puis revue et ajustée dans le temps. À l'inverse, un contrat peu
            chargé que personne ne relit jamais peut coûter en occasions manquées plus qu'il ne fait
            économiser. Le mauvais cas, ce sont des frais élevés sans aucun service en face. Notre
            guide sur{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">
              le coût d'un conseiller en gestion de patrimoine
            </a>{" "}
            explique comment faire la différence, et ce qu'un accompagnement rémunéré doit vous
            apporter pour justifier son prix.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Les frais d'une assurance-vie sont-ils prélevés même si le contrat ne rapporte rien ?</h3>
          <p>
            Oui, pour la plupart des postes. Les frais de gestion annuels du contrat et les frais
            des supports sont prélevés sur l'encours, qu'il progresse, stagne ou recule dans
            l'année. Seuls les frais d'entrée et d'arbitrage dépendent d'un mouvement que vous
            déclenchez vous-même.
          </p>
          <h3>Comment savoir si les frais de mon contrat sont dans la moyenne du marché ?</h3>
          <p>
            Comparez chaque poste (entrée, gestion annuelle, frais des supports, arbitrage, éventuel
            surcoût de gestion pilotée) à la grille récapitulative de cet article, puis le total à
            celui d'un contrat en ligne équivalent. Si un seul poste s'écarte nettement, demandez
            pourquoi à l'assureur ou au distributeur.
          </p>
          <h3>Le document d'informations clés (DIC) est-il obligatoire pour tous les supports ?</h3>
          <p>
            Oui, la réglementation européenne PRIIPs impose ce document standardisé pour
            l'ensemble des produits d'investissement packagés proposés aux particuliers, dont les
            unités de compte des contrats d'assurance-vie. Il doit être remis avant toute souscription.
          </p>
          <h3>Un contrat sans frais d'entrée est-il automatiquement le moins cher ?</h3>
          <p>
            Non. L'absence de frais d'entrée ne dit rien des frais de gestion annuels ni des frais des
            supports, qui pèsent davantage dans la durée. Le coût réel d'un contrat est le total des
            cinq postes de cet article.
          </p>
          <h3>Les frais de gestion pilotée sont-ils toujours justifiés ?</h3>
          <p>
            Non. Ils se justifient quand l'allocation est réellement construite et revue dans le
            temps, beaucoup moins quand le mandat a été mis en place une fois puis jamais ajusté :
            son coût, lui, est prélevé chaque année.
          </p>
          <h3>Peut-on faire baisser les frais d'un contrat déjà ouvert ?</h3>
          <p>
            Rarement de façon directe : les conditions générales fixent les frais de gestion annuels,
            qui se renégocient difficilement après la signature. En revanche, vous pouvez souvent
            passer à des supports moins coûteux (des ETF plutôt que des fonds actifs, par exemple)
            à l'intérieur du même contrat.
          </p>

          <h2 id="checklist">Check-list : retrouver ses frais en 10 minutes</h2>
          <ol>
            <li>
              <strong>Sortez votre relevé annuel de situation.</strong> L'assureur est tenu de vous
              l'adresser chaque année ; il détaille en principe les frais prélevés sur la période.
            </li>
            <li>
              <strong>Ouvrez les conditions générales du contrat.</strong> Les frais d'entrée, de
              gestion annuelle et d'arbitrage y figurent dans un tableau dédié.
            </li>
            <li>
              <strong>Ouvrez le DIC de chaque support détenu.</strong> Vous y trouverez les
              « frais courants » du poste 3, absents de la grille du contrat.
            </li>
            <li>
              <strong>Vérifiez si vous êtes en gestion pilotée ou en gestion libre.</strong> La
              convention de gestion pilotée, si elle existe, mentionne son surcoût séparément.
            </li>
            <li>
              <strong>Additionnez les cinq postes</strong>, comparez le total à la grille ci-dessus,
              puis mettez-le en face du service que vous recevez.
            </li>
          </ol>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé. Les fourchettes de frais citées sont des ordres de grandeur de marché,
              révisés en {HYPOTHESES_MAJ}, à confirmer poste par poste sur vos propres documents
              contractuels. Les unités de compte présentent un risque de perte en capital : voir{" "}
              <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
            </p>
          </div>
          <p>
            À lire ensuite : <a href="/strategies/assurance-vie-retraite">l'assurance-vie pour la retraite</a> et le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>. Le <a href="/simulateur-retraite">simulateur de retraite</a> calcule avec vos propres hypothèses, et le <a href="/bilan-retraite">bilan retraite</a> permet de faire le point avec nous. Nous avons aussi des guides pour les <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
