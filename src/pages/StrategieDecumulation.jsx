import { Link } from "react-router-dom";
import { BriqueBandeau } from "../components/Parcours.jsx";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { TableRenteVsRetraits } from "../components/Simulateurs.jsx";
import {
  HYPOTHESES_MAJ,
  RENDEMENTS,
  FISCALITE,
  DECUMULATION,
  RETRAIT_CAPITAL,
  RENTE_VIAGERE,
  TRANSMISSION,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Repères chiffrés : tout vient de hypotheses.js ----
const retraitMensuelRegle4 = (RETRAIT_CAPITAL.capitalIllustratif * RETRAIT_CAPITAL.tauxRegle4Pct) / 100 / 12;
const renteAnnuelleDefaut = (RENTE_VIAGERE.capitalIllustratif * DECUMULATION.tauxConversionRente65.defaut) / 100;

export default function StrategieDecumulation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">À la retraite</span>
          <h1>La décumulation : convertir son capital en revenus sans se tromper</h1>
          <p className="sub">
            On apprend à épargner pendant trente ans, rarement à retirer. Pourtant, l'ordre et le
            rythme des retraits changent l'impôt à payer et la durée de vie du capital.
          </p>
        </div>
      </section>
      <BriqueBandeau id="decumulation" />

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> la décumulation désigne la phase de la retraite où l'on
              consomme son épargne au lieu de la constituer. Trois voies existent : la rente viagère
              (revenu à vie, capital aliéné), les retraits programmés (capital conservé, risque de
              longévité à votre charge) ou une combinaison des deux. Le rythme des retraits, l'ordre
              dans lequel on puise dans le PEA, l'assurance-vie et le PER, et les baisses de marché en
              début de retraite pèsent souvent plus que la performance des placements. Mis à jour
              en {HYPOTHESES_MAJ}.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definition">Qu'est-ce que la décumulation ?</a></li>
              <li><a href="#capitalisation-decumulation">Capitalisation et décumulation : ce qui change</a></li>
              <li><a href="#voies">Trois grandes voies pour créer un revenu</a></li>
              <li><a href="#rythme">Quel rythme de retrait ?</a></li>
              <li><a href="#timing">Quand sortir de chaque placement</a></li>
              <li><a href="#ordre">L'ordre de décaissement</a></li>
              <li><a href="#longevite">Le risque de longévité</a></li>
              <li><a href="#erreurs">Les erreurs fréquentes</a></li>
              <li><a href="#etapes">Par où commencer ? Cinq étapes</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#approfondir">Pour aller plus loin</a></li>
            </ol>
          </div>

          <p>Pour un libéral, les revenus de départ dépendent aussi de sa caisse : voir <Link to="/professions-liberales/cotisations-retraite-liberaux-regimes">cotisations et régimes de retraite des libéraux</Link>.</p>
          <h2 id="definition">Qu'est-ce que la décumulation ?</h2>
          <p>
            C'est la phase où votre patrimoine cesse de croître pour financer votre vie. Vous
            transformez un capital constitué en revenus réguliers. Les règles changent par
            rapport aux années d'épargne : la fiscalité des retraits, l'ordre dans lequel vous
            puisez dans vos placements et le rythme auquel vous le faites comptent souvent
            plus que leur performance.
          </p>

          <h2 id="capitalisation-decumulation">Capitalisation et décumulation : ce qui change</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Phase de constitution (capitalisation)</th>
                  <th>Phase de décumulation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Objectif</td>
                  <td>Faire croître le capital</td>
                  <td>Transformer le capital en revenus, sans l'épuiser trop tôt</td>
                </tr>
                <tr>
                  <td>Risque dominant</td>
                  <td>Rendement insuffisant, frais</td>
                  <td>Longévité, séquence des rendements, fiscalité des sorties</td>
                </tr>
                <tr>
                  <td>Effet d'un marché baissier</td>
                  <td>Souvent amorti par les versements réguliers</td>
                  <td>Aggravé : on vend des parts dépréciées pour vivre</td>
                </tr>
                <tr>
                  <td>Décision clé</td>
                  <td>Quelle enveloppe, combien verser</td>
                  <td>Par quelle enveloppe puiser, à quel rythme, avec ou sans rente</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="voies">Trois grandes voies pour créer un revenu</h2>
          <h3>La rente viagère</h3>
          <p>
            Vous cédez votre capital à un assureur en échange d'un revenu garanti jusqu'à
            votre décès. Vous ne risquez plus d'épuiser votre argent de votre vivant. En
            contrepartie, le capital est aliéné : rien ne revient aux héritiers, sauf option
            de réversion (le versement de tout ou partie de la rente au conjoint survivant).
            Le montant dépend de l'âge de conversion et des tables de mortalité, c'est-à-dire
            des statistiques de durée de vie utilisées par les assureurs pour calculer les
            rentes.
          </p>
          <p>
            Le chiffre à regarder est le <strong>taux de conversion</strong> : le pourcentage
            du capital cédé que l'assureur s'engage à verser chaque année sous forme de rente.
            À 65 ans, sans option, il va
            de {pct(DECUMULATION.tauxConversionRente65.min)} à {pct(DECUMULATION.tauxConversionRente65.max)} environ
            selon les contrats (barèmes de conversion des assureurs, fondés sur ces tables de
            mortalité ; hypothèses révisées en {HYPOTHESES_MAJ}, à vérifier contrat par
            contrat). Un capital de {euros(RENTE_VIAGERE.capitalIllustratif)} converti à 65
            ans au taux médian de {pct(DECUMULATION.tauxConversionRente65.defaut)} donnerait
            ainsi environ {euros(renteAnnuelleDefaut)} par an, avant impôt. Plus la conversion
            intervient tard, plus le taux est élevé, car l'assureur s'attend à verser moins
            longtemps.
          </p>
          <p>
            Deux options modifient le contrat. Avec la <strong>réversion</strong>, vous
            désignez un bénéficiaire, le conjoint le plus souvent, et la part de la rente qui
            lui sera versée après votre décès. Avec les <strong>annuités garanties</strong>,
            l'assureur s'engage à verser la rente pendant un nombre minimal d'années, à vos
            bénéficiaires si vous décédez avant ce terme. Ces protections ont un coût : à
            capital égal, elles abaissent le taux de conversion de départ. La fiscalité de la
            rente dépend de son origine (PER, assurance-vie, PEA, capital personnel) ; les
            régimes sont comparés plus bas. Notre
            guide <Link to="/guide/inconvenients-rente-viagere">les inconvénients de la rente
            viagère</Link> détaille les limites de ce choix irréversible.
          </p>
          <div className="note">
            Sur le PER, la sortie en rente est rarement la meilleure option à nos yeux. Une sortie en
            capital, le plus souvent fractionnée sur plusieurs années pour éviter de faire grimper la
            TMI (tranche marginale d'imposition : le taux d'impôt qui s'applique à la dernière partie de
            vos revenus), vous laisse la main sur l'argent. La part non retirée garde aussi ses atouts
            successoraux. La rente peut se défendre si vos pensions ne couvrent pas vos dépenses
            courantes et que vous ne cherchez pas à transmettre. Pour une assurance-vie ou un PEA, le
            choix est plus ouvert : un revenu à vie et de la simplicité d'un côté, un capital aliéné et
            un taux figé de l'autre.
          </div>
          <h3>Le rachat progressif</h3>
          <p>
            Vous conservez votre capital investi et vous en retirez régulièrement une
            fraction : rachats programmés d'assurance-vie, retraits fractionnés de PER, ventes
            partielles sur PEA. Vous gardez toute la souplesse, et le capital restant est
            transmissible. Mais le risque de longévité reste à votre charge : des retraits
            trop rapides ou un marché baissier en début de retraite peuvent épuiser le capital
            prématurément.
          </p>
          <p>
            Vous fixez un montant et une fréquence, et l'assureur ou le teneur de compte vend
            automatiquement la fraction de parts nécessaire. Le reste demeure investi. C'est
            ici qu'intervient le <strong>risque de séquence des rendements</strong>,
            c'est-à-dire l'ordre dans lequel les bonnes et les mauvaises années de marché se
            succèdent. Un krach au tout début de la retraite fait beaucoup plus de dégâts que
            le même krach quinze ans plus tard : vous vendez des parts dépréciées pour
            financer votre train de vie, et ces parts ne participeront jamais au rebond. À
            performance moyenne identique, deux ordres d'années différents peuvent conduire
            l'un à un capital préservé, l'autre à un capital épuisé.
          </p>
          <p>
            La parade la plus simple est de conserver l'équivalent de deux à trois ans de
            retraits sur des supports garantis, typiquement le fonds en euros (support
            d'assurance-vie dont le capital est garanti par l'assureur, hors faillite de
            celui-ci). Son rendement moyen a été
            de {pct(RENDEMENTS.fondsEuros.moyen)} (moyenne de marché France Assureurs / ACPR
            pour {RENDEMENTS.fondsEuros.periode}, nette de frais de gestion). Le reste demeure
            en unités de compte (supports non garantis, dont la valeur fluctue à la hausse
            comme à la baisse), qui peuvent viser un rendement supérieur sur la durée, sans
            aucune certitude. Quand les marchés baissent, vous puisez dans cette réserve au
            lieu de vendre des parts au pire moment. Vous la reconstituez une fois les marchés
            repris.
          </p>
          <h3 id="rythme">Quel rythme de retrait ?</h3>
          <p>
            Aucun taux de retrait ne convient à tout le monde. Le bon niveau dépend de votre
            âge, de vos pensions, de la composition de votre capital et de ce que vous voulez
            transmettre.
          </p>
          <p>
            Le repère le plus cité est la « règle des 4 % », issue d'études historiques
            américaines (Bengen, 1994 ; étude dite « Trinity », 1998). Elle consiste à
            retirer {RETRAIT_CAPITAL.tauxRegle4Pct} % du capital la première année, puis à
            revaloriser ce montant de l'inflation. Sur un capital
            de {euros(RETRAIT_CAPITAL.capitalIllustratif)}, cela
            représente {euros(retraitMensuelRegle4)} par mois. Cette règle est construite sur
            des données américaines passées et ne se transpose telle quelle ni à la France ni
            à l'avenir. Notre
            guide <Link to="/guide/combien-retirer-par-mois-capital-retraite">combien retirer
            par mois d'un capital retraite</Link> en détaille les limites et teste plusieurs
            taux.
          </p>
          <p>
            À titre de comparaison, {euros(RENTE_VIAGERE.capitalIllustratif)} convertis en
            rente à 65 ans donneraient environ {euros(renteAnnuelleDefaut)} par an au taux
            médian (voir <Link to="/guide/rente-viagere-calcul-montant-taux-de-conversion">le
            calcul du montant d'une rente</Link>), avec un capital définitivement cédé.
          </p>
          <p>
            Le simulateur ci-dessous compare, à revenu annuel identique, ce que la rente
            viagère et les retraits programmés versent au total selon votre longévité, et ce
            qu'il reste à transmettre dans chaque cas. Par défaut, il suppose que le capital,
            resté investi prudemment pendant les retraits,
            rapporte {pct(DECUMULATION.rendementCapitalPendantRetraits)} par an. C'est une
            hypothèse de calcul, révisée en {HYPOTHESES_MAJ}, sans promesse de rendement. Vous
            verrez que la rente protège ceux qui vivent très longtemps, tandis que les
            retraits préservent le capital transmissible.
          </p>
          <TableRenteVsRetraits />

          <h3>Rente, retraits programmés ou une combinaison des deux ?</h3>
          <p>
            Vous pouvez convertir une fraction du capital en rente, pour garantir une base de
            revenus, et garder le reste en retraits programmés. Cela a du sens si vos pensions
            laissent un manque sur les dépenses que vous ne pouvez pas réduire. Notre
            guide <Link to="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou
            retraits programmés : comment choisir</Link> reprend ce comparatif chiffré en
            détail.
          </p>
          <table>
            <thead>
              <tr>
                <th>Critère</th>
                <th>Rente viagère</th>
                <th>Retraits programmés</th>
                <th>Approche mixte</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Sécurité du revenu à vie</td>
                <td>Maximale : rente versée jusqu'au décès (engagement de l'assureur, hors défaillance de celui-ci)</td>
                <td>Non garantie : dépend du rythme choisi et des marchés ; le capital peut s'épuiser</td>
                <td>Socle viager assuré (mêmes limites), complément flexible</td>
              </tr>
              <tr>
                <td>Capital transmis au décès</td>
                <td>Aucun : capital aliéné, sauf réversion ou annuités garanties (qui réduisent la rente)</td>
                <td>Le capital restant se transmet, selon les règles de l'enveloppe</td>
                <td>Partiel : seule la part non convertie se transmet</td>
              </tr>
              <tr>
                <td>Souplesse</td>
                <td>Nulle : la conversion est irréversible</td>
                <td>Totale : montant modulable, pause ou arrêt possibles</td>
                <td>Intermédiaire : seule la part en retraits reste pilotable</td>
              </tr>
              <tr>
                <td>Fiscalité</td>
                <td>Selon l'origine de la rente (voir la fiscalité comparative plus bas)</td>
                <td>Selon l'enveloppe : assurance-vie, PEA ou PER</td>
                <td>Les deux régimes coexistent</td>
              </tr>
              <tr>
                <td>Pour quel profil ? (repères généraux)</td>
                <td>Recherche d'un plancher de revenu à vie, faible tolérance au risque de longévité</td>
                <td>Pensions couvrant l'essentiel, volonté de transmettre</td>
                <td>Situation intermédiaire : dosage à calculer selon le manque à couvrir</td>
              </tr>
            </tbody>
          </table>
          <h3>Le viager et la vente de biens immobiliers</h3>
          <p>
            L'immobilier peut lui aussi fournir un revenu. Vous pouvez vendre en viager,
            vendre la nue-propriété (détenir les murs sans en percevoir les revenus) en
            conservant l'usufruit (percevoir les revenus sans détenir les murs), ou vendre un
            bien locatif. Ces opérations sont lourdes et irréversibles : préparez-les des
            années à l'avance.
          </p>

          <h2 id="timing">Quand sortir de chaque placement</h2>
          <p>
            Chaque placement a son calendrier fiscal. L'assurance-vie devient plus
            intéressante après 8 ans, avec son abattement annuel (la fraction de revenus
            exonérée d'impôt), et le PEA après {FISCALITE.peaExonerationIRApres} ans. Pour le
            PER, la sortie en capital peut se fractionner sur plusieurs années afin de lisser
            l'impôt. Commencer par le mauvais compte, ou tout sortir la même année, peut
            coûter plusieurs points de fiscalité que l'on aurait pu éviter. Notre
            guide <Link to="/guide/a-quel-age-recuperer-son-capital-retraite">à quel âge
            récupérer son capital retraite</Link> dresse ce calendrier placement par
            placement.
          </p>

          <h2>La fiscalité comparée des sorties</h2>
          <ul>
            <li><strong>Assurance-vie (rachats)</strong> : seuls les gains sont imposés, abattement annuel après 8 ans ;</li>
            <li><strong>PEA (retraits)</strong> : plus-values exonérées d'IR après {FISCALITE.peaExonerationIRApres} ans, prélèvements sociaux (CSG, CRDS et contributions annexes sur les revenus du capital) dus ;</li>
            <li><strong>PER (capital)</strong> : part des versements déduits imposée au barème, gains au prélèvement forfaitaire (le PFU, taux global impôt + prélèvements sociaux) ;</li>
            <li><strong>Rentes viagères</strong> : régimes distincts selon l'origine (à titre onéreux, PER, PEA), du plus taxé au totalement exonéré d'IR.</li>
          </ul>

          <h2 id="ordre">L'ordre de décaissement : par quelle enveloppe commencer ?</h2>
          <p>
            À patrimoine identique, l'ordre dans lequel vous puisez dans vos placements peut
            sensiblement alourdir ou alléger l'impôt de toute une retraite, et changer ce qui
            restera aux héritiers. L'ordre ci-dessous est un bon point de départ. Une année de
            revenus exceptionnellement bas, un projet ponctuel, une succession à préparer ou
            une TMI durablement faible peuvent l'inverser en tout ou partie. Notre
            guide <Link to="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement :
            l'erreur qui coûte cher</Link> reprend ce raisonnement avec un scénario chiffré
            complet.
          </p>
          <h3>1. Le PEA d'abord, parce qu'il se transmet mal</h3>
          <p>
            Au décès du titulaire, le PEA est clôturé d'office. Les prélèvements sociaux
            (prélevés au taux applicable au
            PEA, {pct(FISCALITE.prelevementsSociaux.pea)} depuis la LFSS 2026, en vigueur
            en {HYPOTHESES_MAJ}) sont dus sur l'ensemble des plus-values, et les titres
            entrent dans la succession sans abattement propre au plan. Un PEA patiemment
            rempli pendant vingt ans ne transmet donc aucun avantage. Autant le dépenser
            soi-même, en premier, pour financer les premières années de retraite, d'autant que
            ses retraits sont exonérés d'impôt sur le revenu
            après {FISCALITE.peaExonerationIRApres} ans. Le détail est dans notre
            page <Link to="/strategies/pea-retraite">PEA et retraite</Link>.
          </p>
          <h3>2. L'assurance-vie ensuite, pour utiliser l'abattement chaque année</h3>
          <p>
            Après 8 ans, les gains compris dans vos rachats bénéficient chaque année d'un
            abattement de {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule
            et {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à imposition
            commune (barème en vigueur en {HYPOTHESES_MAJ}). Ce droit se renouvelle chaque
            année civile : en étalant vos rachats sur dix ans, vous utilisez l'abattement dix
            fois, contre une seule pour un rachat unique.
          </p>
          <p>
            Prenons un couple qui retire 15 000 € par an d'un contrat de plus de 8 ans, dont 9
            000 € de gains. Le reste correspond aux versements, qui ne sont jamais imposés au
            rachat. Ces 9 000 € de gains tiennent sous l'abattement
            de {euros(FISCALITE.avAbattementAnnuelCouple)} : le couple ne paie aucun impôt sur
            le revenu. Seuls les prélèvements sociaux restent dus sur les gains (pour la part
            qui n'a pas déjà été prélevée chaque année, comme c'est le cas des intérêts du
            fonds en euros), au taux
            de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} propre à l'assurance-vie, non
            concerné par la hausse de la LFSS 2026. Cela fait au
            plus {euros((9000 * FISCALITE.prelevementsSociaux.assuranceVie) / 100)} dans cet
            exemple. Répétée chaque année, l'opération produit un revenu régulier très peu
            imposé. Notre page <Link to="/strategies/assurance-vie-retraite">assurance-vie et
            retraite</Link> approfondit ces rachats étalés.
          </p>
          <h3>3. Le PER en dernier, parce qu'attendre ne coûte rien en impôt</h3>
          <h3>3. Le PER en dernier : une fiscalité qui n'expire pas, une transmission qui reste avantageuse</h3>
          {/* À VÉRIFIER : assiette exacte du régime après 70 ans pour le PER assurantiel (Service-Public F34982 : « épargne et gains » soumis après abattement de 30 500 €) vs art. 757 B classique (primes seules). */}
          <p>
            La part du PER correspondant aux versements déduits reste imposée au barème de
            l'impôt sur le revenu, que vous sortiez à 65, 75 ou 85 ans. Attendre ne coûte donc
            rien fiscalement. À l'inverse, sortir une somme importante en une seule année peut
            faire grimper la TMI et annuler une partie du bénéfice du report d'imposition (la
            déduction obtenue à l'entrée est un impôt différé).
          </p>
          <p>
            Au décès, un PER assurantiel, souscrit auprès d'un assureur, se transmet avec des
            abattements successoraux comparables à ceux de l'assurance-vie, sans que la
            déduction d'entrée soit reprise. Le PER bancaire, simple compte-titres, n'a pas
            cet avantage. Pour le PER, c'est l'âge au décès qui compte, et non l'âge des
            versements. Avant 70 ans, chaque bénéficiaire profite d'un abattement
            de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} ; après 70 ans, les
            sommes sont soumises aux droits de succession après un abattement global
            de {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)}, partagé entre les
            bénéficiaires (fiche F34982 de Service-Public).
          </p>
          <p>
            Un PER gardé « pour la fin » sera souvent transmis après 70 ans, sous ce second
            régime, moins favorable. Nous le gardons malgré tout en dernière position : il
            continue de faire travailler le capital, et ses atouts successoraux subsistent,
            même réduits. Le détail figure dans nos
            pages <Link to="/strategies/per">PER</Link> et <Link to="/guide/fiscalite-sortie-per">fiscalité
            de sortie du PER</Link>.
          </p>

          <h2 id="longevite">Le risque de longévité</h2>
          <p>
            Une retraite peut durer trente ans, et un capital calculé pour quinze ans n'y
            suffira pas. À 65 ans, un homme a encore {DECUMULATION.esperanceVie65.hommes} ans
            devant lui en moyenne, une femme {DECUMULATION.esperanceVie65.femmes} ans
            (espérance de vie à 65 ans, INSEE, données 2023-2024). Une partie des retraités
            dépassera largement ces moyennes.
          </p>
          <p>
            Commencez donc par séparer deux besoins : le revenu qui doit être assuré à vie,
            par les pensions ou par une rente (portée par un assureur, hors défaillance de
            celui-ci), et la part qui peut rester flexible. Si vos pensions paient déjà vos
            dépenses courantes, vous avez peu de raisons de convertir du capital en rente.
          </p>

          <h2 id="erreurs">Les erreurs fréquentes</h2>
          <ul>
            <li><strong>Retirer trop vite</strong> les premières années, quand tout va bien ;</li>
            <li><strong>Commencer par le mauvais placement</strong> et perdre des abattements fiscaux ;</li>
            <li>Ignorer l'effet d'un marché baissier en début de retraite sur un capital en cours de retrait ;</li>
            <li>Convertir tout son capital en rente, ou refuser toute rente, sans avoir fait le calcul ;</li>
            <li>Ne penser aux retraits qu'à 64 ans, alors qu'ils se préparent dès 55.</li>
          </ul>
          <p>
            Les retraits ne commencent pas toujours à l'arrêt complet d'activité. Notre
            guide <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul
            emploi-retraite</Link> explique comment continuer à travailler tout en percevant
            sa pension, et <Link to="/guide/surcote-decote-retraite">surcote ou
            décote</Link> détaille l'impact du moment exact de départ sur le montant de la
            pension. Regardez ce point avant de choisir dans quel placement puiser.
          </p>

          <h2 id="etapes">Par où commencer ? Cinq étapes</h2>
          <ol>
            <li><strong>Chiffrer le besoin de revenu</strong> : dépenses courantes et projets, net d'impôt.</li>
            <li><strong>Lister les revenus déjà acquis</strong> : pensions de base et complémentaires (relevé de carrière et estimation des caisses), éventuels loyers ; notre <Link to="/simulateur-retraite">simulateur de retraite</Link> donne un premier ordre de grandeur.</li>
            <li><strong>Mesurer l'écart</strong> à couvrir par l'épargne, puis estimer le capital correspondant (voir <Link to="/guide/capital-necessaire-completer-pension-retraite-65-ans">le capital nécessaire pour compléter sa pension</Link>).</li>
            <li><strong>Choisir la ou les voies</strong> : rente pour une base garantie, retraits ou <Link to="/guide/rachats-programmes-assurance-vie-retraite">rachats programmés</Link> pour le reste.</li>
            <li><strong>Fixer l'ordre de sortie et le calendrier fiscal</strong>, puis le revoir chaque année.</li>
          </ol>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Que veut dire « décumulation » ?</h3>
          <p>
            C'est le contraire de la capitalisation. Au lieu d'épargner pour faire grossir un
            capital, on le consomme progressivement pour en tirer des revenus, le plus souvent
            à la retraite.
          </p>
          <h3>Quelle est la différence entre capitalisation et décumulation ?</h3>
          <p>
            La capitalisation vise à accumuler, la décumulation à retirer sans épuiser le
            capital trop tôt. Les risques et les règles fiscales ne sont pas les mêmes, comme
            le résume le tableau en haut de page.
          </p>
          <h3>Quand commencer à décaisser son épargne retraite ?</h3>
          <p>
            Cela dépend de votre besoin de revenu et du placement : l'assurance-vie est
            disponible immédiatement, le PER et le PEA ont leurs propres conditions de sortie.
            Voir notre guide <Link to="/guide/a-quel-age-recuperer-son-capital-retraite">à
            quel âge récupérer son capital retraite</Link>.
          </p>
          <h3>Rente viagère ou retraits : lequel choisir ?</h3>
          <p>
            Il n'y a pas de réponse générale. La rente sécurise un revenu à vie au prix d'un
            capital aliéné. Les retraits conservent le capital mais vous laissent le risque de
            longévité. Voir <Link to="/guide/rente-viagere-ou-retraits-programmes">le
            comparatif chiffré</Link> et <Link to="/guide/inconvenients-rente-viagere">les
            inconvénients de la rente viagère</Link>.
          </p>
          <h3>Comment décaisser une assurance-vie à la retraite ?</h3>
          <p>
            Par rachats, ponctuels ou programmés. Seule la part de gains comprise dans chaque
            rachat est imposée.
            Voir <Link to="/guide/rachat-partiel-assurance-vie-imposition">l'imposition d'un
            rachat
            partiel</Link> et <Link to="/guide/rachats-programmes-assurance-vie-retraite">la
            mise en place de rachats programmés</Link>.
          </p>
          <h3>Quelle fiscalité sur une rente viagère ?</h3>
          <p>
            Elle dépend de l'origine de la rente. Pour une rente à titre onéreux, seule une
            fraction est imposée, selon l'âge au premier versement. Détail
            dans <Link to="/guide/fiscalite-rente-viagere-titre-onereux">notre guide sur la
            fiscalité de la rente viagère</Link>.
          </p>
          <h3>Quel est le meilleur ordre pour puiser dans PEA, assurance-vie et PER ?</h3>
          <p>
            Un ordre fréquent est PEA, puis assurance-vie, puis PER, mais il s'inverse dans
            certaines situations, par exemple une année de revenus très bas.
            Voir <Link to="/guide/ordre-de-decaissement-retraite">l'ordre de
            décaissement</Link>.
          </p>

          <h2 id="approfondir">Pour aller plus loin</h2>
          <ul>
            <li><Link to="/guide/combien-retirer-par-mois-capital-retraite">Combien retirer par mois d'un capital retraite ?</Link></li>
            <li><Link to="/guide/capital-necessaire-completer-pension-retraite-65-ans">Retraite à 65 ans : quel capital pour compléter sa pension ?</Link></li>
            <li><Link to="/guide/rente-viagere-calcul-montant-taux-de-conversion">Rente viagère : comment calcule-t-on le montant ?</Link></li>
            <li><Link to="/guide/fiscalite-rente-viagere-titre-onereux">Fiscalité de la rente viagère à titre onéreux</Link></li>
            <li><Link to="/guide/rachats-programmes-assurance-vie-retraite">Rachats programmés d'assurance-vie</Link></li>
            <li><Link to="/guide/a-quel-age-recuperer-son-capital-retraite">À quel âge récupérer son capital retraite ?</Link></li>
            <li><Link to="/guide/retraite-progressive-ou-cumul-emploi-retraite">Retraite progressive ou cumul emploi-retraite</Link></li>
          </ul>

          <h2 id="lire-aussi">Pour une vue d'ensemble</h2>
          <ul>
            <li><Link to="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</Link></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

            <CtaBanner title="Dans quel ordre retirer votre épargne ?" button="Bilan retraite gratuit (15 min)" />
    </>
  );
}
