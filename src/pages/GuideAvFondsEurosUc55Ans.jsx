import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  AV55_FONDS_EUROS_UC,
  AV_RACHAT,
  EPARGNE_RETRAITE_EXEMPLES,
  FISCALITE,
  FRAIS_TYPES,
  GARANTIES,
  RENDEMENTS,
  RETRAIT_CAPITAL,
  TRANSMISSION,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const A = AV55_FONDS_EUROS_UC;
const E = EPARGNE_RETRAITE_EXEMPLES;
const RC = RETRAIT_CAPITAL;

const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 1 }) + " %";

// ---- Horizon : constitution jusqu'au départ, puis décaissement ----
const horizonConstitution = E.ageDepart - A.ageActuel;
const horizonTotal = horizonConstitution + E.dureeRetraiteAnnees;
const ageFinHorizon = E.ageDepart + E.dureeRetraiteAnnees;

// ---- Fonds euros face à l'inflation : valeur nominale puis en euros d'aujourd'hui ----
const inflation = RENDEMENTS.inflationLongTerme.moyen;
const valeurNominale = (taux, annees) => A.capitalIllustratif * Math.pow(1 + taux / 100, annees);
const valeurReelle = (taux, annees) => valeurNominale(taux, annees) / Math.pow(1 + inflation / 100, annees);
const lignesFondsEuros = [
  { libelle: "bas de fourchette", taux: RENDEMENTS.fondsEuros.min },
  { libelle: "milieu de fourchette", taux: RENDEMENTS.fondsEuros.moyen },
  { libelle: "haut de fourchette", taux: RENDEMENTS.fondsEuros.max },
];

// ---- Risque de séquence : mêmes rendements annuels, ordre inversé, retrait annuel fixe ----
const simuler = (rendements) =>
  rendements.reduce((capital, r) => Math.max(capital - RC.retraitAnnuelSequence, 0) * (1 + r / 100), RC.capitalIllustratif);
const finDefavorable = simuler(RC.sequenceDefavorable);
const finFavorable = simuler(RC.sequenceFavorable);

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Assurance-vie : rubrique fiscalité (fiche à confirmer)",
    url: "https://www.service-public.gouv.fr/",
  },
  {
    label: "Service-Public.gouv.fr — Âge légal de départ à la retraite, fiche F14043, vérifiée le 14 août 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043",
  },
  {
    label: "Autorité des marchés financiers (AMF) — Épargnants : assurance-vie et unités de compte",
    url: "https://www.amf-france.org/fr",
  },
  {
    label: "Bulletin officiel des finances publiques (BOFiP) — Revenus de capitaux mobiliers, contrats d'assurance-vie",
    url: "https://bofip.impots.gouv.fr/",
  },
  {
    label: "impots.gouv.fr — Les revenus mobiliers, mise à jour du 8 avril 2026",
    url: "https://www.impots.gouv.fr/",
  },
  {
    label: "Légifrance — Code des assurances (garantie des assurances de personnes) et Code général des impôts, art. 990 I",
    url: "https://www.legifrance.gouv.fr/",
  },
  {
    label: "Info-retraite.fr — Relevé de situation individuelle et estimations de pension",
    url: "https://www.info-retraite.fr/",
  },
];

export default function GuideAvFondsEurosUc55Ans() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie · dix ans avant la retraite</span>
          <h1>Assurance-vie à 55 ans : fonds euros ou unités de compte ?</h1>
          <p className="sub">
            La retraite approche, mais l'argent devra peut-être durer trente ans. Voici comment répartir votre contrat. Mis à jour en novembre 2026.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> à 55 ans, l'horizon d'un contrat d'assurance-vie n'est pas
              celui des {horizonConstitution} ans qui séparent d'un départ à {E.ageDepart} ans, mais celui de
              la dernière somme qui sera retirée, parfois {horizonTotal} ans plus tard. Le fonds en euros
              garantit le capital (net de frais) mais pas son rendement, et son rendement passé n'a
              pas toujours suffi à compenser l'inflation. Les unités de compte n'offrent aucune
              garantie en capital. Gardez donc en fonds en euros ce que vous retirerez dans les premières années, et réservez les unités de compte à l'argent dont vous n'aurez pas besoin avant longtemps.
            </p>
          </div>

          <p>
            Passé la cinquantaine, certains sécurisent tout « puisque la retraite approche », d'autres restent investis comme à 40 ans. Les deux oublient que la retraite est le début de la période où l'on dépense son épargne, et qu'elle peut durer longtemps.
          </p>
          <p>
            Prenons un cas fictif : Hélène, {A.ageActuel} ans, a placé presque tout son contrat d'assurance-vie sur le fonds en euros
            depuis des années, par prudence. Elle envisage de partir vers {E.ageDepart} ans et se demande s'il est
            trop tard pour introduire des unités de compte, ou s'il faut au contraire en retirer le peu
            qu'elle détient. Nous donnons ici des repères, sans pourcentage tout fait : la bonne répartition dépend de votre tolérance au risque et de vos autres revenus.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#garantie">Garantie en capital ou risque de perte : que change le choix ?</a></li>
              <li><a href="#horizon">Combien de temps l'argent restera-t-il placé à 55 ans ?</a></li>
              <li><a href="#inflation">Un fonds en euros suffit-il à préserver le pouvoir d'achat ?</a></li>
              <li><a href="#sequence">Pourquoi le risque se concentre-t-il autour du départ en retraite ?</a></li>
              <li><a href="#repartition">Comment répartir selon la date des retraits ?</a></li>
              <li><a href="#pilotee">La gestion pilotée à horizon est-elle une réponse ?</a></li>
              <li><a href="#frais">Quels frais comparer avant d'arbitrer ?</a></li>
              <li><a href="#fiscalite">Quelle fiscalité à 8 ans de contrat ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#plus-loin">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="garantie">Garantie en capital ou risque de perte : que change le choix ?</h2>
          <p>
            Sur le fonds en euros, l'assureur s'engage sur le capital : les sommes versées, nettes des
            frais de gestion du contrat, ne baissent pas, et les intérêts de chaque année sont en principe
            acquis ensuite (les modalités se lisent dans la notice du contrat). Ce qui n'est pas garanti,
            c'est le rendement futur : il est annoncé après coup, chaque année, et peut varier d'un
            exercice à l'autre. Les fourchettes retenues sur ce site pour le fonds en euros vont de{" "}
            {pct1(RENDEMENTS.fondsEuros.min)} à {pct1(RENDEMENTS.fondsEuros.max)} par an (rendement constaté sur la
            période {RENDEMENTS.fondsEuros.periode}), sans garantie pour la suite.
          </p>
          <p>
            Cette garantie repose sur la solidité de l'assureur. En cas de défaillance, le fonds de
            garantie des assurances de personnes intervient, dans la limite de{" "}
            {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur ; le plafond en
            vigueur se vérifie auprès du fonds de garantie. Si vous avez de grosses sommes à placer, répartissez-les entre plusieurs assureurs.
          </p>
          <p>
            Sur les unités de compte, l'assureur ne garantit que le nombre de parts, pas leur valeur : le
            capital peut être inférieur au montant versé, y compris à l'approche de la retraite. En
            contrepartie, les supports investis en actions ont, sur de très longues périodes passées, donné
            des résultats supérieurs, mais avec des années négatives.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Fonds en euros</th>
                  <th>Unités de compte</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Capital</td>
                  <td>Garanti par l'assureur, net de frais de gestion du contrat</td>
                  <td>Non garanti : perte en capital possible</td>
                </tr>
                <tr>
                  <td>Rendement</td>
                  <td>Variable d'une année à l'autre, annoncé après coup</td>
                  <td>Dépend des marchés ; rendements passés ne préjugent pas des rendements futurs</td>
                </tr>
                <tr>
                  <td>Volatilité</td>
                  <td>Faible (valeur lissée par l'assureur)</td>
                  <td>Élevée pour les supports actions, plus modérée pour les supports obligataires</td>
                </tr>
                <tr>
                  <td>Risque principal</td>
                  <td>Rendement inférieur à l'inflation sur longue période, solidité de l'assureur</td>
                  <td>Moins-value au moment où l'on a besoin des fonds</td>
                </tr>
                <tr>
                  <td>Liquidité</td>
                  <td>Rachat possible à tout moment, selon les conditions du contrat</td>
                  <td>Idem, mais à la valeur du jour : vendre après une baisse fige la perte</td>
                </tr>
                <tr>
                  <td>Plus adapté à</td>
                  <td>Sommes qui seront utilisées à court ou moyen terme</td>
                  <td>Sommes qui ne seront utilisées que dans de nombreuses années</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="horizon">Combien de temps l'argent restera-t-il placé à 55 ans ?</h2>
          <p>
            On croit souvent que tout l'argent sera utilisé à la date du départ. Or, avec un départ à {E.ageDepart} ans, la phase de constitution dure{" "}
            {horizonConstitution} ans. Si la retraite dure ensuite, comme dans nos exemples,{" "}
            {E.dureeRetraiteAnnees} ans, les derniers euros du contrat ne seront consommés que vers{" "}
            {ageFinHorizon} ans, soit dans {horizonTotal} ans. Selon l'âge légal de votre génération (rappelé
            dans <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">notre article sur l'âge de
            départ et la durée d'assurance</a>), le départ peut se situer un peu avant ou après cet âge.
          </p>
          <p>
            À {A.ageActuel} ans, votre contrat devra donc financer des dépenses étalées dans le temps : les premières années de retraite, le milieu de la retraite, puis la fin de vie et une éventuelle transmission. Répartissez votre épargne en fonction de ces échéances.
          </p>

          <h2 id="inflation">Un fonds en euros suffit-il à préserver le pouvoir d'achat ?</h2>
          <p>
            Le capital est garanti en euros courants, pas en pouvoir d'achat. Pour mesurer l'écart,
            appliquons à {euros(A.capitalIllustratif)} sur {horizonTotal} ans, sans retrait, les trois points de la
            fourchette retenue pour le fonds en euros, puis déflatons par une inflation de {pct1(inflation)} par an
            (cible de la Banque centrale européenne). Les montants sont avant prélèvements sociaux et impôt.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Hypothèse de rendement annuel net de frais de gestion</th>
                  <th>Valeur après {horizonTotal} ans (euros courants)</th>
                  <th>Valeur après {horizonTotal} ans (euros d'aujourd'hui)</th>
                </tr>
              </thead>
              <tbody>
                {lignesFondsEuros.map((l) => (
                  <tr key={l.libelle}>
                    <td>{pct1(l.taux)} ({l.libelle})</td>
                    <td>{euros(valeurNominale(l.taux, horizonTotal))}</td>
                    <td>{euros(valeurReelle(l.taux, horizonTotal))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="note">
            <p>
              Ce n'est pas une prévision : un même taux est supposé constant pendant {horizonTotal} ans, ce qui n'arrive jamais. Un rendement proche ou inférieur à l'inflation laisse le
              pouvoir d'achat stable ou en baisse, tandis qu'un rendement supérieur le fait progresser
              modérément. Le capital en euros reste garanti dans tous les cas.
            </p>
          </div>

          <h2 id="sequence">Pourquoi le risque se concentre-t-il autour du départ en retraite ?</h2>
          <p>
            Tant qu'on verse, une baisse de marché peut même être digérée, puisque les versements suivants
            achètent à bas prix. Une fois qu'on retire, le calcul s'inverse : vendre des parts après une baisse
            consomme davantage de parts, qui ne profiteront pas du rebond. C'est le « risque de séquence » :
            à rendements annuels identiques, l'ordre dans lequel ils surviennent change le capital final.
          </p>
          <p>
            Prenons {euros(RC.capitalIllustratif)} avec un retrait annuel fixe de{" "}
            {euros(RC.retraitAnnuelSequence)} pendant {RC.sequenceDefavorable.length} ans. Les deux séries
            de rendements sont les mêmes, mais inversées : la première débute par les mauvaises années, la
            seconde les subit à la fin.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Séquence de rendements annuels (supposée, non historique)</th>
                  <th>Capital restant après {RC.sequenceDefavorable.length} ans</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mauvaises années au début : {RC.sequenceDefavorable.map((r) => pct(r)).join(" ; ")}</td>
                  <td>{euros(finDefavorable)}</td>
                </tr>
                <tr>
                  <td>Mêmes années, ordre inversé : {RC.sequenceFavorable.map((r) => pct(r)).join(" ; ")}</td>
                  <td>{euros(finFavorable)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les rendements sont les mêmes, et pourtant l'écart est net. Inutile pour autant de tout sécuriser : mettez à l'abri les sommes que vous retirerez dans les premières années, pour ne pas dépendre des marchés à ce moment-là.
          </p>

          <h2 id="repartition">Comment répartir selon la date des retraits ?</h2>
          <p>
            Aucune proportion ne convient à tous. Partez plutôt de la date à laquelle vous utiliserez chaque somme, puis demandez-vous quelle baisse elle pourrait subir sans vous gêner à ce moment-là.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Usage prévu</th>
                  <th>Horizon</th>
                  <th>Repère</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Premières années de retraite, imprévus, projets proches</td>
                  <td>Court (quelques années)</td>
                  <td>Privilégier la stabilité de la valeur : fonds en euros ou supports peu volatils</td>
                </tr>
                <tr>
                  <td>Complément de revenu en milieu de retraite</td>
                  <td>Moyen</td>
                  <td>Mélange possible, avec des supports diversifiés et une exposition aux marchés limitée</td>
                </tr>
                <tr>
                  <td>Dépenses de fin de vie, transmission aux proches</td>
                  <td>Long ({horizonTotal} ans et davantage pour les derniers euros)</td>
                  <td>Les fluctuations ont le temps d'être absorbées ; le risque de perte en capital reste réel</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Si vous avez une pension confortable et d'autres placements, vous pouvez prendre plus de risque. Si l'assurance-vie constitue l'essentiel de votre complément, soyez plus prudent. Pour convertir ce capital en revenus, voir notre guide sur{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois d'un capital de retraite</a>{" "}
            et celui sur{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement de vos placements</a>.
          </p>

          <h2 id="pilotee">La gestion pilotée à horizon est-elle une réponse ?</h2>
          <p>
            La gestion pilotée, ou gestion à horizon, confie à un gérant le soin de faire évoluer
            l'allocation du contrat. Dans sa version « horizon », la part exposée aux marchés est en principe
            réduite à mesure que la date cible approche. C'est pratique, avec deux limites : l'horizon du mandat est choisi à la souscription et peut ne pas correspondre à la date réelle de vos retraits ; et le mandat a un coût propre, qui s'ajoute aux frais du contrat et des supports.
          </p>
          <p>
            Avant de signer, lisez l'allocation prévue à chaque étape : le nom commercial du profil ne dit pas grand-chose. Notre comparatif{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>{" "}
            détaille les critères de choix.
          </p>

          <h2 id="frais">Quels frais comparer avant d'arbitrer ?</h2>
          <p>
            Les frais pèsent d'autant plus que l'horizon est long. Les ordres de grandeur observés, à vérifier
            contrat par contrat, sont les suivants : frais de gestion annuels de {pct1(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
            {pct1(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} pour les contrats en ligne, de{" "}
            {pct1(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
            {pct1(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} pour les contrats de réseaux
            bancaires traditionnels, avec parfois des frais d'entrée de{" "}
            {pct1(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à {pct1(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)}.
            S'y ajoutent les frais courants des supports et, en gestion pilotée, un surcoût de mandat de{" "}
            {pct1(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct1(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an
            environ. Sur le fonds en euros, les frais de gestion sont déjà déduits du rendement annoncé.
            Avant de transférer ou d'arbitrer, regardez aussi les frais d'arbitrage et la
            transférabilité du contrat ; notre article{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a> en donne le détail.
          </p>

          <h2 id="fiscalite">Quelle fiscalité à 8 ans de contrat ?</h2>
          <p>
            L'ancienneté du contrat, comptée depuis la souscription, compte autant que le choix des supports. Au-delà de{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans, les gains inclus dans un rachat bénéficient d'un abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule, ou {euros(FISCALITE.avAbattementAnnuelCouple)} pour
            un couple soumis à imposition commune. L'impôt sur le revenu porte ensuite sur la part de gains
            excédant cet abattement, au taux de {pct1(FISCALITE.avTauxReduitApres8Ans)} lorsque les primes non remboursées du
            titulaire n'excèdent pas {euros(AV_RACHAT.seuilPrimesTauxReduit)}, à {pct1(FISCALITE.pfuIR)} au-delà pour la fraction
            concernée (barème progressif possible sur option dans certains cas). Les prélèvements sociaux, au taux de{" "}
            {pct1(FISCALITE.prelevementsSociaux.assuranceVie)} pour l'assurance-vie selon les hypothèses du site, sont dus sur
            les gains.
          </p>
          <p>
            Arbitrer entre fonds en euros et unités de compte à
            l'intérieur du contrat ne déclenche pas d'impôt, alors qu'un rachat suivi d'un réinvestissement hors
            contrat en déclenche. Pour la transmission, les capitaux versés avant 70 ans bénéficient en principe d'un
            abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire (art. 990 I du code
            général des impôts), à vérifier selon les clauses bénéficiaires. Le détail, avec exemples, est dans notre
            guide <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">assurance-vie après 8 ans : fiscalité et rente</a>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Faut-il passer son assurance-vie en fonds euros à 55 ans ?</h3>
          <p>
            Pas en totalité. Les sommes
            qui financeront les premières années de retraite justifient plutôt de la stabilité ; celles qui ne
            serviront que dans vingt ou trente ans peuvent supporter des fluctuations. Un passage intégral en
            fonds en euros supprime le risque de perte en capital, mais expose à un rendement potentiellement
            inférieur à l'inflation.
          </p>
          <h3>Peut-on perdre de l'argent sur une assurance-vie à 55 ans ?</h3>
          <p>
            Oui sur les unités de compte, dont la valeur peut baisser, y compris à l'approche de la retraite.
            Sur le fonds en euros, le capital versé est garanti net de frais de gestion, dans les limites du
            contrat et de la garantie des assureurs. Notre article sur{" "}
            <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a> détaille chaque cas.
          </p>
          <h3>Quelle part d'unités de compte à 55 ans ?</h3>
          <p>
            Aucun pourcentage ne vaut pour tous. Partez de la somme que vous comptez retirer dans les premières années de retraite et gardez-la à l'abri. Pour le reste, la part dépend de vos autres revenus, de votre capacité à subir une baisse sans devoir vendre et de votre tolérance au risque. Un professionnel agréé peut vous aider à la fixer.
          </p>
          <h3>Un fonds en euros bat-il l'inflation ?</h3>
          <p>
            Cela dépend des années. Avec les fourchettes observées retenues sur ce site (de{" "}
            {pct1(RENDEMENTS.fondsEuros.min)} à {pct1(RENDEMENTS.fondsEuros.max)} par an) et une inflation de{" "}
            {pct1(inflation)}, le pouvoir d'achat peut baisser, rester stable ou progresser. Les rendements passés
            ne préjugent pas des rendements futurs.
          </p>
          <h3>La gestion pilotée à horizon est-elle adaptée à 55 ans ?</h3>
          <p>
            Elle automatise la réduction progressive du risque, ce qui peut convenir si l'on ne souhaite pas
            arbitrer soi-même. Elle a un coût et un horizon fixé à l'avance. Regardez l'allocation réelle à chaque
            étape et les frais cumulés avant de signer le mandat.
          </p>
          <h3>Faut-il attendre 8 ans de contrat avant de modifier la répartition ?</h3>
          <p>
            Non : les arbitrages à l'intérieur du contrat ne sont pas imposés. L'ancienneté compte pour les
            rachats, pas pour les arbitrages. Un nouveau contrat, en revanche, repart de zéro pour le calcul des
            huit ans : transférer ou ouvrir un autre contrat n'est pas neutre.
          </p>
          <h3>Que faire si le contrat a moins de 8 ans à 55 ans ?</h3>
          <p>
            Les gains éventuellement retirés avant huit ans sont imposés selon le régime applicable à l'ancienneté
            du contrat, sans l'abattement annuel. Attendez la huitième année pour vos rachats si vous le pouvez, mais ne vous privez pas d'un argent dont vous avez besoin.
          </p>
          <h3>Comment l'assurance-vie s'articule-t-elle avec les autres enveloppes à la retraite ?</h3>
          <p>
            Elle sert souvent de réserve de liquidités et d'outil de transmission, à côté du PER et du PEA.
            Voir notre comparatif de <a href="/guide/meilleure-enveloppe-retraite">la meilleure enveloppe pour la retraite</a>.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            À {A.ageActuel} ans, gardez les deux, chacun pour un usage. Le fonds en euros pour les sommes que vous retirerez dans les premières années : elles ne baisseront pas. Les unités de compte pour l'argent dont vous n'aurez pas besoin avant longtemps : elles peuvent compenser l'inflation, au prix d'une perte en capital possible.
          </p>
          <p>
            Pour fixer la répartition, notez trois choses : le montant que vous voulez pouvoir retirer dans les premières années, vos autres ressources à ce moment-là, et la baisse que vous supporteriez sans changer vos dépenses. Notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> aide à chiffrer l'écart à combler, et le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet de regarder l'ensemble de vos placements. Notre page{" "}
            <a href="/strategies/assurance-vie-retraite">stratégie assurance-vie pour la retraite</a> va plus loin.
          </p>

          <h2 id="plus-loin">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/risques-assurance-vie">Les risques de l'assurance-vie</a></li>
            <li><a href="/guide/gestion-pilotee-ou-gestion-libre">Gestion pilotée ou gestion libre</a></li>
            <li><a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">Assurance-vie après 8 ans : fiscalité et rente</a></li>
            <li><a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">Pourquoi votre assurance-vie rapporte peu</a></li>
            <li><a href="/guide/capital-retraite-objectif-et-construction">Capital retraite : objectif et construction</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : aucune allocation n'est
              recommandée, et seule une étude de votre situation peut déterminer la répartition adaptée. Les unités
              de compte supportent un risque de perte en capital ; les performances passées ne préjugent pas des
              performances futures. Les exemples chiffrés sont des illustrations pédagogiques établies sur des
              hypothèses affichées, qui ne préjugent ni de votre situation ni des règles futures.
            </p>
          </div>
          <p>
            Voir aussi le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a> et les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Votre assurance-vie est-elle bien répartie ? Parlons-en." />
    </>
  );
}
