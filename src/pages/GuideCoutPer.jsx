import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  FRAIS_TYPES,
  FISCALITE,
  HYPOTHESES_MAJ,
  SIMU_DEFAUTS,
  euros,
  pct,
} from "../components/hypotheses.js";

// Moyenne d'une fourchette { min, max } de hypotheses.js.
const moy = (fourchette) => (fourchette.min + fourchette.max) / 2;

// Total annuel « tout compris » (frais de gestion + frais des supports +
// surcoût de gestion pilotée), milieu de fourchette — recalculé
// automatiquement depuis hypotheses.js, jamais écrit en dur.
const totalBancairePilote =
  moy(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports) +
  moy(FRAIS_TYPES.gestionPiloteeSurcout);
const totalInternetEtf =
  moy(FRAIS_TYPES.contratInternet.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratInternet.fraisSupports);

// Exemple illustratif unique du coût cumulé des frais, à hors performance :
// simule uniquement le montant prélevé par les frais annuels sur un
// versement mensuel constant, hors tout effet de rendement des marchés
// (qui viendrait s'ajouter ou se retrancher par ailleurs). Paramètres de
// durée et de versement issus de SIMU_DEFAUTS, jamais écrits en dur.
function fraisCumulesIllustratifs(tauxFraisAnnuel) {
  const versementAnnuel = SIMU_DEFAUTS.versementMensuel * 12;
  let encours = 0;
  let fraisCumules = 0;
  for (let annee = 0; annee < SIMU_DEFAUTS.dureeAnnees; annee += 1) {
    encours += versementAnnuel;
    const fraisAnnee = encours * (tauxFraisAnnuel / 100);
    fraisCumules += fraisAnnee;
    encours -= fraisAnnee;
  }
  return fraisCumules;
}

const fraisCumulesBancaire = fraisCumulesIllustratifs(totalBancairePilote);
const fraisCumulesInternet = fraisCumulesIllustratifs(totalInternetEtf);

export default function GuideCoutPer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide PER</span>
          <h1>Combien coûte un PER ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un PER coûte, tout compris (frais de gestion annuels,
              frais des supports et, le cas échéant, surcoût de gestion pilotée), de l'ordre de{" "}
              {pct(totalInternetEtf)} à {pct(totalBancairePilote)} par an selon le type de contrat et le mode de gestion. S'y ajoutent des frais sur versement et des frais d'arbitrage, variables selon le distributeur. Vous paierez ces frais chaque année pendant dix, vingt ou trente ans : comparez-les avec autant de soin que la déduction fiscale.
            </p>
          </div>

          <p>
            Quand on vous parle du PER (plan d'épargne retraite), on vous parle surtout de la déduction fiscale : elle se voit tout de suite sur l'avis d'imposition. Les frais, eux, sont prélevés chaque année et passent souvent inaperçus. Voici ce que vous payez, poste par poste. Pour le fonctionnement du PER, voyez <a href="/strategies/per">notre page dédiée</a>.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#entree">1. Les frais sur versement</a></li>
              <li><a href="#gestion">2. Les frais de gestion annuels du contrat</a></li>
              <li><a href="#supports">3. Les frais des supports</a></li>
              <li><a href="#arbitrage">4. Les frais d'arbitrage</a></li>
              <li><a href="#pilotee">5. Le surcoût de la gestion pilotée à horizon</a></li>
              <li><a href="#tableau">La grille récapitulative</a></li>
              <li><a href="#cumul">Combien coûtent ces frais au bout de vingt ou trente ans ?</a></li>
              <li><a href="#checklist">Où trouver les frais réels de votre PER</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
            </ol>
          </div>

          <p>Pour un professionnel libéral, la déductibilité des versements suit des règles propres : voir <Link to="/professions-liberales/deduction-fiscale-retraite-liberaux">déduire ses versements retraite quand on est libéral</Link>.</p>
          <h2 id="entree">1. Les frais sur versement</h2>
          <p>
            C'est le premier prélèvement, retenu sur chaque versement avant même qu'il ne soit
            investi. Dans les réseaux bancaires traditionnels, il se situe en ordre de grandeur
            entre {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} et{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} du montant versé (données{" "}
            {HYPOTHESES_MAJ}, à vérifier contrat par contrat) ; sur les contrats distribués en
            ligne, il est le plus souvent nul. En agence, ils se négocient souvent, à condition de le demander. Vous les payez une seule fois par euro versé, alors que les postes suivants reviennent chaque année sur l'encours total.
          </p>

          <h2 id="gestion">2. Les frais de gestion annuels du contrat</h2>
          <p>
            Prélevés chaque année par l'assureur ou le teneur de compte sur l'encours total du plan, que celui-ci progresse, stagne ou recule. En réseau bancaire traditionnel, comptez de{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} par an ; sur un
            contrat internet, il descend à{" "}
            {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} (grilles tarifaires{" "}
            {HYPOTHESES_MAJ}, à vérifier). Sur un PER, l'écart pèse longtemps, puisque l'argent est bloqué jusqu'à la retraite.
          </p>

          <h2 id="supports">3. Les frais des supports</h2>
          <p>
            Ces frais ne figurent jamais dans la grille tarifaire du contrat, mais dans le{" "}
            <a href="https://www.amf-france.org/fr/espace-epargnants/comprendre-les-produits-financiers/document-dinformations-cles-dic" target="_blank" rel="noopener noreferrer">
              DIC (document d'informations clés)
            </a>
            , la fiche standardisée européenne de deux ou trois pages que chaque fonds doit publier. Cherchez la ligne « frais courants ». Un fonds
            « maison » classique, proposé par la société de gestion du même groupe que
            l'établissement distributeur, facture en ordre de grandeur{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)} par an. Un ETF (un fonds coté en bourse qui réplique un indice plutôt que de tenter de le battre) facture {pct(FRAIS_TYPES.etf.fraisCourants.min)} à{" "}
            {pct(FRAIS_TYPES.etf.fraisCourants.max)}. La documentation commerciale ne le dit pas : ouvrez le DIC de chaque support détenu.
          </p>

          <h2 id="arbitrage">4. Les frais d'arbitrage</h2>
          <p>
            Arbitrer, c'est déplacer une partie de l'épargne d'un support vers un
            autre à l'intérieur du même plan, sans rachat ni fiscalité au passage. En réseau
            bancaire traditionnel, ce mouvement coûte encore parfois de{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.arbitrage.max)} du montant déplacé ; en
            ligne, il est le plus souvent gratuit et illimité. Sur un plan bloqué plusieurs
            décennies, un frais d'arbitrage même modeste dissuade de rééquilibrer au bon moment. C'est gênant, car vous devrez justement passer vers des supports plus prudents à l'approche de la retraite.
          </p>

          <h2 id="pilotee">5. Le surcoût de la gestion pilotée à horizon</h2>
          <p>
            Sauf choix contraire, la réglementation prévoit qu'un PER est investi par défaut en
            gestion pilotée à horizon : une allocation automatique qui se désensibilise
            progressivement vers des supports prudents à mesure que la retraite approche. Ce mode
            de gestion ajoute son propre surcoût de mandat, de l'ordre de{" "}
            {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)}{" "}
            par an (données {HYPOTHESES_MAJ}, à vérifier), en plus des frais des fonds. Ses avantages et ses limites sont expliqués dans{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">
              notre article sur le PER bancaire, la gestion pilotée et les frais
            </a>
            .
          </p>

          <h2 id="tableau">La grille récapitulative</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste de frais</th>
                  <th>Réseau traditionnel</th>
                  <th>Contrat en ligne (ETF)</th>
                  <th>Où le vérifier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais sur versement</td>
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
                    {pct(FRAIS_TYPES.etf.fraisCourants.min)} à {pct(FRAIS_TYPES.etf.fraisCourants.max)}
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
                  <td>Surcoût de gestion pilotée à horizon (en plus des frais des fonds)</td>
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
            Toutes ces fourchettes sont des ordres de grandeur de marché, révisés en{" "}
            {HYPOTHESES_MAJ}. Chaque assureur, banque et distributeur a sa propre grille : vérifiez la vôtre.
          </p>

          <h2 id="cumul">Combien coûtent ces frais au bout de vingt ou trente ans ?</h2>
          <p>
            Additionnez la gestion annuelle du contrat, les frais des supports, et le surcoût de
            gestion pilotée quand elle s'applique par défaut : un PER de réseau traditionnel investi
            en fonds maison et en gestion pilotée cumule couramment de l'ordre de{" "}
            {pct(totalBancairePilote)} de frais annuels tout compris, quand un PER en ligne investi
            en ETF, en gestion libre, revient autour de {pct(totalInternetEtf)}. Cet écart est prélevé tous les ans, tant que l'argent est bloqué.
          </p>
          <div className="note">
            <p>
              <strong>À savoir :</strong> l'exemple qui suit isole le seul effet des frais annuels, à l'exclusion de tout
              rendement des supports (positif ou négatif), sur un versement mensuel constant de{" "}
              {euros(SIMU_DEFAUTS.versementMensuel)} pendant {SIMU_DEFAUTS.dureeAnnees} ans. Ce n'est ni une projection ni une promesse de performance : dans la réalité, le rendement des supports s'ajoute à cet effet ou s'en retranche.
            </p>
          </div>
          <p>
            Sur cette base, un PER de réseau traditionnel investi en fonds maison et en gestion
            pilotée ({pct(totalBancairePilote)} de frais annuels tout compris) verrait environ{" "}
            {euros(fraisCumulesBancaire)} prélevés au titre des seuls frais sur la période, contre
            environ {euros(fraisCumulesInternet)} pour un PER en ligne investi en ETF, en gestion
            libre ({pct(totalInternetEtf)} de frais annuels). L'écart entre les deux est de l'ordre de{" "}
            {euros(fraisCumulesBancaire - fraisCumulesInternet)}. Comparez-le à ce que la déduction fiscale vous rapporte.
          </p>
          <p>
            Pour faire le calcul avec vos propres chiffres, essayez nos simulateurs sur <a href="/strategies/per">la page stratégie PER</a> et sur{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">
              notre article sur le PER bancaire
            </a>{" "} : montant, durée et hypothèse de rendement se règlent.
          </p>

          <h2 id="checklist">Où trouver les frais réels de votre PER</h2>
          <ol>
            <li>
              <strong>Sortez le relevé annuel de situation.</strong> L'assureur ou le teneur de
              compte est tenu de l'adresser chaque année ; il détaille en principe les frais
              prélevés sur la période.
            </li>
            <li>
              <strong>Ouvrez les conditions générales du contrat.</strong> Les frais sur versement,
              de gestion annuelle et d'arbitrage y figurent noir sur blanc, dans un tableau dédié.
            </li>
            <li>
              <strong>Ouvrez le DIC de chaque support détenu.</strong> C'est le seul endroit où trouver les « frais courants » de chaque fonds.
            </li>
            <li>
              <strong>Vérifiez si le plan est en gestion pilotée ou en gestion libre.</strong> La
              convention de gestion pilotée à horizon, quand elle s'applique, mentionne son
              surcoût séparément.
            </li>
            <li>
              <strong>Additionnez les postes</strong> et comparez le total à la grille ci-dessus, puis à la déduction obtenue à l'entrée.
            </li>
          </ol>

          <p>
            Pour choisir entre le plan de votre entreprise et un plan individuel, lisez notre comparatif{" "}
            <a href="/guide/per-entreprise-ou-per-individuel">PER d'entreprise ou PER individuel</a>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Le PER a-t-il des frais de sortie ou de transfert ?</h3>
          <p>
            Un transfert vers un autre PER peut être soumis à des frais, plafonnés par la loi et
            généralement nuls après cinq ans de détention ou lorsque le contrat a été ouvert depuis peu chez un même distributeur. Les conditions précises figurent dans les conditions générales du contrat. À la sortie, en capital ou en rente, c'est surtout l'impôt qui compte : voir <a href="/strategies/per">notre page dédiée au PER</a>.
          </p>
          <h3>Les frais d'un PER sont-ils négociables ?</h3>
          <p>
            Les frais sur versement le sont souvent, en particulier en réseau bancaire
            traditionnel, à condition de le demander. Les frais de gestion annuels du contrat et
            les frais des supports le sont beaucoup plus rarement, car ils relèvent de la grille
            tarifaire générale de l'assureur ou du distributeur.
          </p>
          <h3>Un PER moins cher est-il toujours préférable ?</h3>
          <p>
            Le plus souvent, oui, à supports comparables. Un contrat plus cher peut se justifier par un accompagnement ou une gestion pilotée qui vous sert vraiment. Demandez alors ce que vous obtenez en échange du surcoût.
          </p>
          <h3>Comment savoir si mon PER est en gestion pilotée ou en gestion libre ?</h3>
          <p>
            La convention de gestion signée à l'ouverture du plan l'indique explicitement ; à
            défaut de choix contraire du souscripteur, la réglementation prévoit une gestion
            pilotée à horizon par défaut. Le relevé annuel de situation ou l'espace client en ligne
            du contrat permet également de le vérifier.
          </p>
          <h3>Les frais d'un PER sont-ils les mêmes pour tous les distributeurs ?</h3>
          <p>
            Non, chaque assureur, banque ou courtier applique sa propre grille tarifaire, ce qui
            justifie de comparer les postes un par un plutôt que de se fier à un seul chiffre
            affiché en tête de plaquette commerciale.
          </p>
          <h3>Où trouver la synthèse des frais réellement prélevés sur mon PER l'année passée ?</h3>
          <p>
            Sur le relevé annuel de situation, que l'assureur ou le teneur de compte est tenu
            d'adresser chaque année : il détaille en principe les frais prélevés sur la période,
            en complément des conditions générales et du DIC de chaque support.
          </p>

          <p>
            Un mauvais contrat déductible reste un mauvais contrat. La déduction allège votre impôt une année ; les frais, eux, reviennent tous les ans jusqu'au déblocage. Notre guide sur{" "}
            <a href="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</a> et notre article
            sur{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">
              le coût d'un conseiller en gestion de patrimoine
            </a>{" "}
            vous aideront à choisir.
          </p>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque contrat doit être vérifié individuellement. Les fourchettes de
              frais citées sont des ordres de grandeur de marché, révisés en {HYPOTHESES_MAJ}, à
              confirmer poste par poste sur les documents contractuels propres à chaque plan. Les
              prélèvements sociaux applicables aux sorties de PER (
              {pct(FISCALITE.prelevementsSociaux.per)}, barème en vigueur en juillet 2026) s'ajoutent
              à ces frais de gestion et n'en font pas partie ; ils sont traités dans{" "}
              <a href="/strategies/per">notre page dédiée au PER</a>. Pour le développement complet
              sur la gestion pilotée à horizon,{" "}
              <a href="/guide/per-bancaire-frais-gestion-horizon">notre article dédié</a> complète
              cette grille.
            </p>
          </div>
          <p>
            Voir aussi le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour chiffrer un ordre de grandeur selon vos propres hypothèses, le <a href="/bilan-retraite">bilan retraite</a> pour faire le point sur votre situation et les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
