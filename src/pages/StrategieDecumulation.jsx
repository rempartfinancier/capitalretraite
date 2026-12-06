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
          <span className="eyebrow">Stratégie 04 — notre angle différenciant</span>
          <h1>La décumulation : convertir son capital en revenus sans se tromper</h1>
          <p className="sub">
            On passe trente ans à apprendre à épargner, et personne ne nous apprend à décaisser.
            C'est pourtant là que se gagnent — ou se perdent — les dernières années d'efforts.
          </p>
        </div>
      </section>
      <BriqueBandeau id="decumulation" />

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> la décumulation désigne la phase de la retraite où l'on
              consomme son épargne au lieu de la constituer. Trois voies existent : la rente
              viagère (revenu à vie, capital aliéné), les retraits programmés (capital conservé,
              risque de longévité à votre charge) ou une combinaison des deux. Trois leviers pèsent
              souvent plus que la performance des placements : le rythme de retrait, l'ordre dans
              lequel on puise dans les enveloppes (PEA, assurance-vie, PER) et le risque de
              séquence des rendements en début de retraite. Mis à jour en {HYPOTHESES_MAJ}.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definition">Qu'est-ce que la décumulation ?</a></li>
              <li><a href="#capitalisation-decumulation">Capitalisation et décumulation : ce qui change</a></li>
              <li><a href="#voies">Trois grandes voies pour créer un revenu</a></li>
              <li><a href="#rythme">Quel rythme de retrait ?</a></li>
              <li><a href="#timing">Le timing de sortie selon les enveloppes</a></li>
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
            La décumulation est la phase où votre patrimoine cesse de croître pour financer votre
            vie : vous transformez un stock (le capital constitué) en flux (des revenus réguliers).
            Cette phase obéit à des règles différentes de la constitution : la fiscalité des
            retraits, l'ordre dans lequel on puise dans les enveloppes et le rythme de décaissement
            comptent souvent plus que la performance des placements eux-mêmes.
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
            Vous cédez votre capital à un assureur en échange d'un revenu garanti jusqu'à votre
            décès. Avantage : le risque de longévité disparaît — vous ne pouvez pas « survivre à
            votre argent ». Contreparties : le capital est aliéné (rien ne revient aux héritiers,
            sauf option de réversion, c'est-à-dire le versement de tout ou partie de la rente au
            conjoint survivant) et le montant dépend de l'âge de conversion et des tables de
            mortalité — les statistiques de durée de vie utilisées par les assureurs pour calculer
            les rentes.
          </p>
          <p>
            Le mécanisme tient en un chiffre : le <strong>taux de conversion</strong>, c'est-à-dire le pourcentage du capital cédé que l'assureur s'engage à verser chaque année sous forme de rente — autrement dit, combien de rente annuelle pour 100 € de capital confié. À 65 ans, sans option, l'ordre de grandeur constaté va de {pct(DECUMULATION.tauxConversionRente65.min)} à {pct(DECUMULATION.tauxConversionRente65.max)} selon les contrats (barèmes de conversion des assureurs, fondés sur ces tables de mortalité ; hypothèses révisées en {HYPOTHESES_MAJ}, à vérifier contrat par contrat). Pour un capital de {euros(RENTE_VIAGERE.capitalIllustratif)} converti à 65 ans au taux médian de {pct(DECUMULATION.tauxConversionRente65.defaut)}, la rente serait ainsi d'environ {euros(renteAnnuelleDefaut)} par an, avant impôt. Plus la conversion intervient tard, plus le taux est élevé : l'assureur s'attend à verser moins longtemps.
          </p>
          <p>
            Deux options viennent moduler le contrat. La <strong>réversion</strong>, déjà évoquée, se paramètre ici : vous désignez le bénéficiaire — le conjoint le plus souvent — et la part de la rente qui lui sera reversée après votre décès. Les <strong>annuités garanties</strong> : l'assureur s'engage à verser la rente pendant un nombre minimal d'années, à vos bénéficiaires si vous décédez avant ce terme. Ces protections ont un coût implicite : à capital égal, elles abaissent le taux de conversion de départ. Quant à la fiscalité de la rente, elle dépend entièrement de son origine (PER, assurance-vie, PEA, capital personnel) — les régimes sont récapitulés plus bas dans la fiscalité comparative des sorties. Notre guide{" "}
            <Link to="/guide/inconvenients-rente-viagere">
              les inconvénients de la rente viagère
            </Link>{" "}
            détaille les limites de ce choix irréversible, souvent minimisées ailleurs.
          </p>
          <div className="note">
            Notre analyse : sur le PER, la sortie en rente est rarement la meilleure option dans les situations que nous rencontrons — la sortie en capital, le plus souvent fractionnée sur plusieurs années pour éviter de faire grimper la TMI (tranche marginale d'imposition : le taux d'impôt qui s'applique à la dernière partie de vos revenus), garde la main sur le capital et laisse subsister, pour la part non retirée, les atouts successoraux de l'enveloppe. Conclusion à réexaminer au cas par cas, jamais un automatisme. Pour une rente issue d'une assurance-vie ou d'un PEA, en revanche, il n'existe pas de verdict général : revenu à vie et simplicité d'un côté, capital aliéné et taux figé de l'autre — l'arbitrage se pèse situation par situation.
          </div>
          <h3>Le rachat progressif</h3>
          <p>
            Vous conservez votre capital investi et en retirez régulièrement une fraction (rachats
            programmés d'assurance-vie, retraits fractionnés de PER, ventes partielles sur PEA).
            Avantage : souplesse totale et capital transmissible. Contrepartie : le risque de
            longévité reste à votre charge — décaisser trop vite ou subir un marché baissier en
            début de retraite peut épuiser le capital prématurément.
          </p>
          <p>
            En pratique, vous fixez un montant et une fréquence, et l'assureur ou le teneur de compte vend automatiquement la fraction de parts nécessaire ; le reste du capital demeure investi. C'est ici qu'intervient le <strong>risque de séquence des rendements</strong> — l'ordre dans lequel les bonnes et les mauvaises années de marché se succèdent. Un krach survenant au tout début de la retraite fait beaucoup plus de dégâts que le même krach quinze ans plus tard, pour une raison mécanique : quand on décaisse, on vend des parts dépréciées pour financer son train de vie, et ces parts vendues au plus bas ne participeront jamais au rebond. À performance moyenne identique sur l'ensemble de la retraite, deux ordres d'années différents peuvent conduire l'un à un capital préservé, l'autre à un capital épuisé.
          </p>
          <p>
            La parade la plus simple est une poche sécurisée : conserver l'équivalent de deux à trois ans de retraits sur des supports garantis — typiquement le fonds en euros (support d'assurance-vie dont le capital est garanti par l'assureur, hors faillite de celui-ci), dont le rendement moyen a été de {pct(RENDEMENTS.fondsEuros.moyen)} (moyenne de marché France Assureurs / ACPR pour {RENDEMENTS.fondsEuros.periode}, nette de frais de gestion) — un constat passé qui ne préjuge pas des rendements futurs. Le reste du capital demeure en unités de compte (supports non garantis, dont la valeur fluctue à la hausse comme à la baisse), seuls capables de viser un rendement supérieur sur la durée — sans aucune certitude. En marché baissier, on puise dans la poche sécurisée au lieu de vendre des parts au pire moment, puis on la reconstitue une fois les marchés repris.
          </p>
          <h3 id="rythme">Quel rythme de retrait ?</h3>
          <p>
            Reste le rythme. Il n'existe aucun taux de retrait universel : le bon niveau dépend de l'âge, des pensions, de la composition du capital et des objectifs de transmission — il se calcule au cas par cas. Dans les simulations ci-dessous, l'hypothèse par défaut retenue pour un capital resté investi prudemment pendant les retraits est de {pct(DECUMULATION.rendementCapitalPendantRetraits)} par an : une hypothèse illustrative, révisée en {HYPOTHESES_MAJ}, en aucun cas une promesse de rendement.
          </p>
          <p>
            Pour visualiser l'arbitrage entre ces deux premières voies, le simulateur ci-dessous compare, à revenu annuel identique, ce que la rente viagère et les retraits programmés versent au total selon votre longévité — et ce qu'il reste à transmettre dans chaque scénario. La grille de lecture est simple : la rente protège contre la longévité extrême, les retraits préservent le capital transmissible.
          </p>
          <p>
            Pour fixer des ordres de grandeur : la « règle des 4 % », issue d'études historiques
            américaines (Bengen, 1994 ; étude dite « Trinity », 1998), consiste à retirer{" "}
            {RETRAIT_CAPITAL.tauxRegle4Pct} % du capital la première année puis à revaloriser ce montant de
            l'inflation. Sur un capital de {euros(RETRAIT_CAPITAL.capitalIllustratif)}, cela représente{" "}
            {euros(retraitMensuelRegle4)} par mois. C'est un repère de discussion, pas une garantie :
            construit sur des données américaines passées, il ne se transpose pas tel quel à la
            France ni à l'avenir. Notre guide{" "}
            <Link to="/guide/combien-retirer-par-mois-capital-retraite">
              combien retirer par mois d'un capital retraite
            </Link>{" "}
            en détaille les limites et teste plusieurs taux. À titre de comparaison, la même somme
            de {euros(RENTE_VIAGERE.capitalIllustratif)} convertie en rente à 65 ans donnerait environ{" "}
            {euros(renteAnnuelleDefaut)} par an au taux médian (voir{" "}
            <Link to="/guide/rente-viagere-calcul-montant-taux-de-conversion">le calcul du montant d'une rente</Link>
            ), avec un capital définitivement cédé.
          </p>
          <TableRenteVsRetraits />

          <h3>Rente, retraits programmés ou une combinaison des deux ?</h3>
          <p>
            Les deux logiques ne s'excluent pas : convertir une fraction du capital en rente pour sécuriser un socle de revenus, et piloter le reste en retraits programmés, est une combinaison possible, dont la pertinence s'évalue au cas par cas. Notre guide{" "}
            <Link to="/guide/rente-viagere-ou-retraits-programmes">
              rente viagère ou retraits programmés : comment choisir
            </Link>{" "}
            reprend ce comparatif chiffré en détail. Le tableau suivant résume l'arbitrage.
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
                <td>Maximale : rente versée jusqu'au décès — engagement de l'assureur, hors défaillance de celui-ci</td>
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
                <td>Situation intermédiaire — dosage à calculer au cas par cas</td>
              </tr>
            </tbody>
          </table>
          <h3>Le viager et la monétisation de l'immobilier</h3>
          <p>
            Vendre en viager, vendre la nue-propriété (détenir les murs sans en percevoir les
            revenus) en conservant l'usufruit (percevoir les revenus sans détenir les murs), ou
            arbitrer un bien locatif : l'immobilier peut lui aussi devenir un flux. Ces opérations sont lourdes et
            irréversibles — elles se préparent des années à l'avance, pas dans l'urgence.
          </p>

          <h2 id="timing">Le timing de sortie selon les enveloppes</h2>
          <p>
            Chaque enveloppe a son propre calendrier fiscal optimal : l'assurance-vie après 8 ans
            avec son abattement annuel (la fraction de revenus exonérée d'impôt), le PEA après{" "}
            {FISCALITE.peaExonerationIRApres} ans, le PER dont la sortie en capital peut
            se fractionner sur plusieurs années pour lisser l'impôt. Sortir de la mauvaise
            enveloppe en premier, ou tout sortir la même année, peut coûter plusieurs points de
            fiscalité — de manière parfaitement évitable. Notre guide{" "}
            <Link to="/guide/a-quel-age-recuperer-son-capital-retraite">
              à quel âge récupérer son capital retraite
            </Link>{" "}
            dresse le calendrier enveloppe par enveloppe.
          </p>

          <h2>La fiscalité comparative des sorties</h2>
          <ul>
            <li><strong>Assurance-vie (rachats)</strong> : seuls les gains sont imposés, abattement annuel après 8 ans ;</li>
            <li><strong>PEA (retraits)</strong> : plus-values exonérées d'IR après {FISCALITE.peaExonerationIRApres} ans, prélèvements sociaux (CSG, CRDS et contributions annexes sur les revenus du capital) dus ;</li>
            <li><strong>PER (capital)</strong> : part des versements déduits imposée au barème, gains au prélèvement forfaitaire (le PFU, taux global impôt + prélèvements sociaux) ;</li>
            <li><strong>Rentes viagères</strong> : régimes distincts selon l'origine (à titre onéreux, PER, PEA) — du plus taxé au totalement exonéré d'IR.</li>
          </ul>

          <h2 id="ordre">L'ordre de décaissement : par quelle enveloppe commencer ?</h2>
          <p>
            C'est la question la plus structurante de la décumulation — et la moins souvent posée. À patrimoine identique, l'ordre dans lequel on puise dans ses enveloppes peut sensiblement alourdir ou alléger la facture fiscale d'une retraite entière, et changer ce qui restera aux héritiers. Un ordre revient fréquemment dans nos analyses ; il est indicatif, jamais universel, et se vérifie au cas par cas. Notre guide{" "}
            <Link to="/guide/ordre-de-decaissement-retraite">
              l'ordre de décaissement : l'erreur qui coûte cher
            </Link>{" "}
            reprend ce raisonnement avec un scénario chiffré complet.
          </p>
          <h3>1. Le PEA d'abord : une enveloppe à consommer de son vivant</h3>
          <p>
            Le PEA ne survit pas à son titulaire : au décès, il est clôturé d'office, les prélèvements sociaux (prélevés au taux applicable au PEA, {pct(FISCALITE.prelevementsSociaux.pea)} depuis la LFSS 2026, en vigueur en {HYPOTHESES_MAJ}) sont dus sur l'ensemble des plus-values, et les titres entrent dans la succession sans abattement propre à l'enveloppe. Un plan patiemment rempli pendant vingt ans ne transmet donc aucun avantage. Notre analyse : autant le consommer soi-même, en premier, pour financer les premières années de retraite — d'autant que ses retraits sont exonérés d'impôt sur le revenu après {FISCALITE.peaExonerationIRApres} ans. Nous détaillons cette mécanique dans notre page <Link to="/strategies/pea-retraite">PEA et retraite</Link>.
          </p>
          <h3>2. L'assurance-vie ensuite : utiliser l'abattement annuel, chaque année</h3>
          <p>
            Après 8 ans, les gains compris dans vos rachats bénéficient chaque année d'un abattement de {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule et {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à imposition commune (barème en vigueur en {HYPOTHESES_MAJ}). Ce droit se renouvelle chaque année civile : étaler ses rachats sur dix ans, c'est utiliser l'abattement dix fois, là où un rachat unique ne le mobilise qu'une seule fois.
          </p>
          <p>
            Illustration : un couple retire 15 000 € par an d'un contrat de plus de 8 ans, dont 9 000 € de gains — le reste correspond aux versements, qui ne sont jamais imposés au rachat. Ces 9 000 € de gains tiennent sous l'abattement de {euros(FISCALITE.avAbattementAnnuelCouple)} : zéro impôt sur le revenu ; seuls les prélèvements sociaux restent dus sur les gains (pour la part qui n'a pas déjà été prélevée chaque année, comme c'est le cas des intérêts du fonds en euros), au taux de {pct(FISCALITE.prelevementsSociaux.assuranceVie)} propre à l'assurance-vie (non concerné par la hausse LFSS 2026), soit au plus {euros((9000 * FISCALITE.prelevementsSociaux.assuranceVie) / 100)} dans cet exemple. Répétée chaque année, l'opération produit un revenu régulier très faiblement fiscalisé. Notre page <Link to="/strategies/assurance-vie-retraite">assurance-vie et retraite</Link> approfondit cette stratégie de rachats étalés.
          </p>
          <h3>3. Le PER en dernier : une fiscalité qui n'expire pas, une transmission qui reste avantageuse</h3>
          {/* À VÉRIFIER : assiette exacte du régime après 70 ans pour le PER assurantiel (Service-Public F34982 : « épargne et gains » soumis après abattement de 30 500 €) vs art. 757 B classique (primes seules). */}
          <p>
            La fiscalité de sortie du PER ne s'éteint jamais : la part correspondant aux versements déduits reste imposée au barème de l'impôt sur le revenu, que vous sortiez à 65, 75 ou 85 ans — attendre ne coûte donc rien fiscalement. Sortir une somme importante en une seule année peut au contraire faire grimper la TMI et annuler une partie du bénéfice du report d'imposition (la déduction obtenue à l'entrée n'est pas un cadeau, mais un impôt différé). Au décès, en revanche, un PER assurantiel — souscrit auprès d'un assureur, par opposition au PER bancaire, simple compte-titres — se transmet avec des abattements successoraux comparables à ceux de l'assurance-vie, sans que la déduction d'entrée soit reprise. Attention toutefois : pour le PER, c'est l'âge au décès qui compte, et non l'âge des versements. Avant 70 ans, chaque bénéficiaire profite d'un abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} ; après 70 ans, les sommes sont soumises aux droits de succession après un abattement global de {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)}, partagé entre les bénéficiaires (fiche F34982 de Service-Public). Un PER gardé « pour la fin » sera souvent transmis après 70 ans, sous ce second régime, moins favorable. Notre analyse : le PER se garde volontiers pour la fin — il continue de faire travailler le capital, et c'est au décès qu'il déploie ses atouts successoraux, pleinement avant 70 ans, de façon plus limitée au-delà. Le détail figure dans nos pages <Link to="/strategies/per">PER</Link> et <Link to="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</Link>.
          </p>
          <div className="note">
            Cet ordre — PEA, puis assurance-vie, puis PER — est un ordre indicatif, fréquent dans nos analyses, jamais une règle. Une année de revenus exceptionnellement bas, un projet ponctuel, une succession à préparer ou une TMI durablement faible peuvent l'inverser en tout ou partie. Il n'existe pas de bon ordre dans l'absolu, seulement un ordre adapté à une situation : c'est précisément l'objet d'un calcul au cas par cas.
          </div>

          <h2 id="longevite">Le risque de longévité</h2>
          <p>
            Une retraite peut durer trente ans. Le vrai risque n'est pas de mourir trop tôt, c'est
            de vivre longtemps avec un capital dimensionné pour quinze ans. Toute stratégie de
            décumulation sérieuse commence par cette question : quel socle de revenus doit être
            assuré à vie (pensions, ou rente portée par un assureur — hors défaillance de
            celui-ci), et quelle part peut rester flexible ?
          </p>
          <p>
            Les données de l'INSEE ancrent ce risque : à 65 ans, un homme a encore {DECUMULATION.esperanceVie65.hommes} ans devant lui en moyenne, une femme {DECUMULATION.esperanceVie65.femmes} ans (espérance de vie à 65 ans, INSEE, données 2023-2024) — et ce sont des moyennes, qu'une partie des retraités dépassera largement. Dimensionner son capital sur quinze ans, c'est parier contre la statistique.
          </p>

          <h2 id="erreurs">Les erreurs fréquentes</h2>
          <ul>
            <li><strong>Décapitaliser trop vite</strong> les premières années, quand tout va bien ;</li>
            <li><strong>Puiser dans la mauvaise enveloppe en premier</strong> et gaspiller des abattements fiscaux ;</li>
            <li>Ignorer l'effet d'un marché baissier en début de retraite sur un capital en cours de retrait ;</li>
            <li>Convertir tout son capital en rente — ou refuser toute rente — par principe plutôt que par calcul ;</li>
            <li>Ne penser la décumulation qu'à 64 ans, alors qu'elle se prépare dès 55.</li>
          </ul>
          <p>
            La décumulation ne commence d'ailleurs pas toujours à l'arrêt complet d'activité :
            notre guide{" "}
            <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">
              cumul emploi-retraite
            </Link>{" "}
            explique comment continuer à travailler tout en percevant sa pension, et{" "}
            <Link to="/guide/surcote-decote-retraite">surcote ou décote</Link> détaille l'impact du
            moment exact de départ sur le montant de la pension elle-même — un paramètre à
            anticiper avant même de raisonner sur les enveloppes.
          </p>

          <h2 id="etapes">Par où commencer ? Cinq étapes</h2>
          <ol>
            <li><strong>Chiffrer le besoin de revenu</strong> : dépenses courantes et projets, net d'impôt.</li>
            <li><strong>Lister les revenus déjà acquis</strong> : pensions de base et complémentaires (relevé de carrière et estimation des caisses), éventuels loyers ; notre <Link to="/simulateur-retraite">simulateur de retraite</Link> donne un premier ordre de grandeur.</li>
            <li><strong>Mesurer l'écart</strong> à couvrir par l'épargne, puis estimer le capital correspondant (voir <Link to="/guide/capital-necessaire-completer-pension-retraite-65-ans">le capital nécessaire pour compléter sa pension</Link>).</li>
            <li><strong>Choisir la ou les voies</strong> : rente pour un socle, retraits ou <Link to="/guide/rachats-programmes-assurance-vie-retraite">rachats programmés</Link> pour le reste.</li>
            <li><strong>Fixer l'ordre de sortie et le calendrier fiscal</strong>, puis le revoir chaque année.</li>
          </ol>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Que veut dire « décumulation » ?</h3>
          <p>
            C'est le contraire de la capitalisation : au lieu d'épargner pour faire grossir un
            capital, on le consomme progressivement pour en tirer des revenus, typiquement à la
            retraite.
          </p>
          <h3>Quelle est la différence entre capitalisation et décumulation ?</h3>
          <p>
            La capitalisation vise à accumuler ; la décumulation à décaisser sans épuiser le
            capital trop tôt. Les risques et les règles fiscales ne sont pas les mêmes, comme le
            résume le tableau ci-dessus.
          </p>
          <h3>Quand commencer à décaisser son épargne retraite ?</h3>
          <p>
            Cela dépend des enveloppes (disponibilité immédiate pour l'assurance-vie, conditions de
            sortie propres au PER et au PEA) et du besoin de revenu. Voir notre guide{" "}
            <Link to="/guide/a-quel-age-recuperer-son-capital-retraite">à quel âge récupérer son capital retraite</Link>.
          </p>
          <h3>Rente viagère ou retraits : lequel choisir ?</h3>
          <p>
            Aucune réponse générale : la rente sécurise un revenu à vie au prix d'un capital
            aliéné, les retraits conservent le capital mais laissent le risque de longévité. Voir{" "}
            <Link to="/guide/rente-viagere-ou-retraits-programmes">le comparatif chiffré</Link> et{" "}
            <Link to="/guide/inconvenients-rente-viagere">les inconvénients de la rente viagère</Link>.
          </p>
          <h3>Comment décaisser une assurance-vie à la retraite ?</h3>
          <p>
            Par rachats, ponctuels ou programmés. Seule la part de gains comprise dans chaque
            rachat est imposée ; voir <Link to="/guide/rachat-partiel-assurance-vie-imposition">l'imposition d'un rachat partiel</Link>{" "}
            et <Link to="/guide/rachats-programmes-assurance-vie-retraite">la mise en place de rachats programmés</Link>.
          </p>
          <h3>Quelle fiscalité sur une rente viagère ?</h3>
          <p>
            Elle dépend de l'origine : pour une rente à titre onéreux, seule une fraction est
            imposée selon l'âge au premier versement. Détail dans{" "}
            <Link to="/guide/fiscalite-rente-viagere-titre-onereux">notre guide sur la fiscalité de la rente viagère</Link>.
          </p>
          <h3>Quel est le meilleur ordre pour puiser dans PEA, assurance-vie et PER ?</h3>
          <p>
            Un ordre fréquent dans nos analyses est PEA, puis assurance-vie, puis PER, mais il
            s'inverse selon les situations ; voir <Link to="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</Link>.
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

          <div className="note">
            Piste de réflexion : une stratégie de décaissement articule typiquement un socle de
            revenus sûrs (pensions, éventuellement une rente d'assureur — hors défaillance de
            celui-ci) et une part investie, décaissée avec souplesse. Le bon dosage dépend de votre
            espérance de dépenses, de votre patrimoine et de votre rapport au risque — c'est
            exactement ce qu'on regarde en bilan.
          </div>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><Link to="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</Link></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <CtaBanner title="À quoi ressemblerait votre plan de décaissement ?" button="Bilan retraite gratuit (15 min)" />
    </>
  );
}
