import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
    FISCALITE,
  HYPOTHESES_MAJ,
  TRANSMISSION,
  euros,
  pct,
} from "../components/hypotheses.js";

// Taux marginal combiné le plus élevé (TMI la plus haute du barème + prélèvements
// sociaux sur les revenus fonciers), calculé depuis les hypothèses centralisées,
// jamais écrit en dur.
const tmiLaPlusHaute = Math.max(...FISCALITE.tmiOptions);
const tauxMarginalImmobilierMax = tmiLaPlusHaute + FISCALITE.prelevementsSociaux.immobilier;

export default function GuideImmobilierOuAv() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparaison</span>
          <h1>Immobilier locatif ou assurance-vie pour préparer sa retraite ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> l'immobilier locatif convient plutôt à la vie
              active, quand vous pouvez encore emprunter et que vous acceptez de gérer un bien.
              Le crédit permet d'investir avec l'argent de la banque, et l'assurance emprunteur
              protège vos proches. En contrepartie, un logement se revend lentement.
              L'assurance-vie se passe d'emprunt, reste disponible et se verse au rythme que vous
              voulez, ce qui la rend plus commode à l'approche de la retraite. Beaucoup de
              ménages finissent par avoir les deux. Attention aux rendements affichés : celui
              d'un bien locatif est brut, celui d'un fonds euros est net de frais de gestion.
            </p>
          </div>

          <p>
            On oppose souvent ces deux solutions, comme s'il fallait trancher une bonne fois pour
            toutes. Elles fonctionnent pourtant très différemment. L'immobilier locatif s'achète
            à crédit, avec un effet de levier : vous investissez avec l'argent de la banque et
            financez un bien bien plus cher que l'apport sorti de votre poche. L'assurance-vie ne
            fait travailler que l'argent que vous versez, mais avec une souplesse que le crédit
            immobilier n'offre pas.
          </p>
          <p>
            Pour choisir, regardez trois choses : votre âge (donc votre capacité à emprunter), le
            temps que vous voulez consacrer à la gestion, et le délai dans lequel vous pourriez
            avoir besoin de l'argent.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#immobilier">L'immobilier locatif à crédit : atouts et risques</a></li>
              <li><a href="#assurance-vie">L'assurance-vie : souple, mais sans crédit</a></li>
              <li><a href="#tableau">Le comparatif en un tableau</a></li>
              <li><a href="#critere">Que choisir avant et après la retraite</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#conclusion">Avant de vous décider</a></li>
            </ol>
          </div>

          <h2 id="immobilier">L'immobilier locatif à crédit : atouts et risques</h2>
          <p>
            Vous empruntez pour acheter un bien, et les loyers remboursent tout ou partie du
            crédit. Avec un apport de quelques dizaines de milliers d'euros, vous devenez
            propriétaire d'un actif qui peut en valoir plusieurs centaines de milliers. Ni
            l'assurance-vie, ni le PEA, ni le PER ne permettent d'investir de cette manière avec
            l'argent d'une banque. C'est le grand avantage de l'immobilier pendant la vie active.
            Le crédit amplifie aussi les pertes : les mensualités restent dues même si le bien est
            vacant ou si sa valeur baisse.
          </p>
          <p>
            L'assurance emprunteur, exigée par la banque pour accorder le crédit, protège
            également la famille, et on oublie souvent de la compter dans la comparaison. Si
            l'emprunteur décède avant la fin du remboursement, elle solde le capital restant dû,
            selon la quotité assurée retenue à la souscription. Les proches héritent alors du bien
            libre de crédit pour la part couverte, sans avoir nécessairement à financer le reste.
            Cette protection joue dès la signature du prêt, alors qu'une épargne financière met
            des années à se constituer. La fiche{" "}
            <a href="https://www.service-public.fr/particuliers/vosdroits/F2469" target="_blank" rel="noopener noreferrer">
              service-public.fr sur l'assurance emprunteur
            </a>{" "}
            détaille les garanties, exclusions et plafonds propres à ce type de contrat.
          </p>
          <p>
            Côté rendement, méfiez-vous du chiffre de l'annonce. En location nue, le rendement
            direct brut va, selon les villes, de {pct(RENDEMENTS.locatifDirect.min)} à{" "}
            {pct(RENDEMENTS.locatifDirect.max)} (ordre de grandeur {RENDEMENTS.locatifDirect.periode},
            hors vacance locative, travaux et fiscalité ; {RENDEMENTS.locatifDirect.source}). Ce
            chiffre ne dit pas ce qui vous restera, ni ce que le crédit change à la rentabilité de
            votre apport : cela dépend du taux d'emprunt et de la durée. Il décrit le passé et ne
            garantit rien pour la suite.
          </p>
          <h3>La gestion et la revente</h3>
          <p>
            Il faut trouver le bien, choisir le locataire, suivre les travaux, gérer les
            incidents. Vous pouvez déléguer ce travail contre rémunération, mais il ne disparaît
            jamais complètement. Un logement met aussi du temps à se revendre : entre la recherche
            d'acquéreur, les diagnostics et les délais notariés, il faut plusieurs mois dans le
            meilleur des cas, contre quelques jours pour un rachat sur un contrat financier.
          </p>
          <h3>L'impôt sur les loyers</h3>
          <p>
            Les revenus fonciers, c'est-à-dire les loyers d'une location nue, sont lourdement
            taxés. Ils sont soumis au barème progressif de l'impôt sur le revenu, donc à votre
            tranche marginale d'imposition (TMI), et
            à {pct(FISCALITE.prelevementsSociaux.immobilier)}{" "}
            de prélèvements sociaux. La hausse de la LFSS 2026 n'a pas concerné ce taux,
            contrairement à celui du PER, du PEA et du compte-titres. Pour un
            contribuable à la tranche marginale la plus élevée du barème ({pct(tmiLaPlusHaute)}),
            le taux combiné atteint {pct(tauxMarginalImmobilierMax)} sur les loyers nets de
            charges. La fiche{" "}
            <a href="https://www.anil.org/lois-fiscalite/fiscalite-du-logement/imposition-des-revenus-fonciers/" target="_blank" rel="noopener noreferrer">
              ANIL sur l'imposition des revenus fonciers
            </a>{" "}
            détaille les régimes d'imposition applicables (micro-foncier ou réel). Pour passer du
            rendement affiché au rendement net, poste par poste, lisez{" "}
            <a href="/guide/combien-coute-un-investissement-locatif">
              combien coûte réellement un investissement locatif
            </a>.
          </p>

          <h2 id="assurance-vie">L'assurance-vie : souple, mais sans crédit</h2>
          <p>
            Vous versez ce que vous voulez, quand vous voulez. Rien ne vous engage sur une
            mensualité fixe pendant vingt ans, contrairement au crédit immobilier. Vous
            n'investissez en revanche que votre propre argent. Il reste disponible : malgré ce
            qu'on entend souvent, un rachat, partiel ou total, est possible à tout moment, sauf en
            présence de supports illiquides. L'ancienneté du contrat ne joue que sur la fiscalité.
          </p>
          <p>
            Un contrat peut contenir deux familles de supports. Le fonds en euros a un capital
            garanti par l'assureur. Cette garantie repose sur la solidité de l'assureur et, en cas de défaillance, sur le plafond du fonds de garantie des assurances de personnes (voir notre guide sur la <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie en cas de faillite de l'assureur</a>).
            Son rendement est limité, de l'ordre de {pct(RENDEMENTS.fondsEuros.min)}{" "}
            à {pct(RENDEMENTS.fondsEuros.max)} selon les contrats ({pct(RENDEMENTS.fondsEuros.moyen)}{" "}
            en moyenne en {RENDEMENTS.fondsEuros.periode}, avant prélèvements sociaux ;{" "}
            {RENDEMENTS.fondsEuros.source}). Les unités de compte (UC) ne sont pas garanties :
            leur valeur suit les marchés, à la baisse comme à la hausse. On les choisit pour
            espérer un gain supérieur sur la durée, sans aucune assurance de l'obtenir.
          </p>
          <p>
            Après huit ans, la fiscalité devient nettement plus douce : un abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ou{" "}
            {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à imposition
            commune s'applique sur les gains rachetés, avant un taux réduit sous conditions de
            versements (barème en vigueur en {HYPOTHESES_MAJ}). Les prélèvements sociaux
            restent à {pct(FISCALITE.prelevementsSociaux.assuranceVie)}. Comme pour l'immobilier,
            la hausse de la LFSS 2026 n'a pas touché ce taux, alors
            qu'elle a porté celui du PER, du PEA et du compte-titres à{" "}
            {pct(FISCALITE.prelevementsSociaux.per)}.
          </p>
          <p>
            Au décès, les capitaux issus des versements
            effectués avant 70 ans sont transmis à chaque bénéficiaire désigné avec un abattement
            de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)}, hors droits de succession classiques (CGI, art. 990 I) ; au-delà, un prélèvement spécifique s'applique. Le régime est moins favorable pour les versements effectués après 70 ans.
          </p>
          <p>
            Sans crédit, la performance vient entièrement de ce que vous mettez dans le contrat :
            les marchés pour les UC, le rendement servi par l'assureur pour le fonds en euros. Notre page{" "}
            <a href="/strategies/assurance-vie-retraite">l'assurance-vie pour la retraite</a>{" "}
            explique comment s'en servir dans cet objectif.
          </p>

          <h2 id="tableau">Le comparatif en un tableau</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Immobilier locatif à crédit</th>
                  <th>Assurance-vie</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Financement</td>
                  <td>Effet de levier possible : emprunt bancaire remboursé par les loyers</td>
                  <td>Aucun levier : capitalisation sur les seuls versements effectués</td>
                </tr>
                <tr>
                  <td>Liquidité</td>
                  <td>Faible : une revente prend généralement plusieurs mois</td>
                  <td>Élevée : rachat partiel ou total possible à tout moment</td>
                </tr>
                <tr>
                  <td>Gestion requise</td>
                  <td>Active : recherche du bien, locataire, travaux, suivi (délégable contre rémunération)</td>
                  <td>Faible à modérée : choix des supports et arbitrages ponctuels</td>
                </tr>
                <tr>
                  <td>Fiscalité des revenus</td>
                  <td>
                    Revenus fonciers au barème de l'IR + {pct(FISCALITE.prelevementsSociaux.immobilier)} de
                    prélèvements sociaux
                  </td>
                  <td>
                    Après 8 ans : abattement annuel puis taux réduit + {pct(FISCALITE.prelevementsSociaux.assuranceVie)}{" "}
                    de prélèvements sociaux
                  </td>
                </tr>
                <tr>
                  <td>Protection familiale intégrée</td>
                  <td>Assurance emprunteur : le capital restant dû est soldé en cas de décès</td>
                  <td>Aucune protection automatique liée au versement lui-même</td>
                </tr>
                <tr>
                  <td>Rendement indicatif (non comparable terme à terme, natures différentes)</td>
                  <td>
                    {pct(RENDEMENTS.locatifDirect.min)} à {pct(RENDEMENTS.locatifDirect.max)}{" "}
                    <strong>brut</strong>, avant charges, vacance locative et fiscalité (
                    {RENDEMENTS.locatifDirect.periode})
                  </td>
                  <td>
                    {pct(RENDEMENTS.fondsEuros.min)} à {pct(RENDEMENTS.fondsEuros.max)}{" "}
                    <strong>net</strong> de frais de gestion sur fonds euros (
                    {RENDEMENTS.fondsEuros.periode}), avant prélèvements sociaux ; UC sans
                    rendement garanti
                  </td>
                </tr>
                <tr>
                  <td>Transmission</td>
                  <td>Succession classique ; anticipation possible par société civile ou démembrement</td>
                  <td>Abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire (versements avant 70 ans)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Montants et taux en vigueur, rendements constatés en {HYPOTHESES_MAJ} ; chaque loi de
            finances peut modifier les barèmes. Ne lisez pas la ligne « rendement indicatif »
            comme un classement : le chiffre locatif est brut, avant charges et fiscalité, celui
            du fonds euros est net de frais de gestion.
          </p>

          <h2 id="critere">Que choisir avant et après la retraite</h2>
          <p>
            Pendant la vie active, vos revenus sont stables et votre capacité d'endettement est
            intacte. C'est le bon moment pour emprunter : un apport limité finance un bien plus
            important, le crédit a le temps de produire ses effets et l'assurance emprunteur
            protège votre famille dès la signature. L'assurance-vie n'offre rien d'équivalent.
          </p>
          <p>
            À la retraite, la balance penche souvent de l'autre côté. Sans revenus d'activité, un
            nouveau crédit est plus difficile à obtenir. La gestion locative devient une charge
            qu'on préfère alléger, et l'on veut pouvoir ajuster ses revenus d'une année à l'autre,
            ce qu'un logement permet mal. Notre page sur{" "}
            <a href="/strategies/decumulation">la décumulation</a> explique comment
            transformer un capital en revenus réguliers. Pour le rôle des loyers et des SCPI à cet
            âge, voyez{" "}
            <a href="/strategies/immobilier-retraite">l'immobilier dans la stratégie retraite</a>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on comparer directement le rendement locatif et celui du fonds euros ?</h3>
          <p>
            Non. Le rendement locatif habituellement cité est brut, avant
            charges, vacance locative et fiscalité, quand le rendement du fonds euros est net des
            frais de gestion (mais avant prélèvements sociaux). Il faut d'abord retirer du
            rendement locatif les charges et l'impôt. Notre page{" "}
            <a href="/guide/combien-coute-un-investissement-locatif">
              combien coûte réellement un investissement locatif
            </a>{" "}
            montre comment faire.
          </p>
          <h3>L'assurance emprunteur couvre-t-elle toujours 100 % du capital restant dû ?</h3>
          <p>
            Pas nécessairement : la quotité assurée se choisit à la souscription, en particulier
            entre coemprunteurs, et peut être inférieure à 100 % du capital emprunté. Il existe
            aussi des exclusions médicales et des plafonds de capital assurable, selon
            l'âge et l'état de santé au moment de la souscription.
          </p>
          <h3>Peut-on retirer de l'argent d'une assurance-vie avant huit ans ?</h3>
          <p>
            Oui, un rachat partiel ou total reste possible à tout moment, quelle que soit
            l'ancienneté du contrat, sauf supports illiquides. Le cap des huit ans ne change que
            l'imposition des gains rachetés.
          </p>
          <h3>Un effet de levier est-il possible sur une assurance-vie ?</h3>
          <p>
            Non, pas directement au sein du contrat : vous n'investissez que ce que vous avez
            versé. Certains investisseurs empruntent par ailleurs pour alimenter un contrat
            (crédit lombard ou prêt personnel). Ce montage sort du cadre de l'assurance-vie
            elle-même et comporte ses propres risques, distincts de ceux du crédit immobilier.
          </p>
          <h3>Faut-il choisir entre immobilier locatif et assurance-vie, ou les deux ?</h3>
          <p>
            Les deux coexistent dans de nombreux cas, à des âges différents : l'immobilier à
            crédit pendant la vie active, l'assurance-vie en complément ou à l'approche de la
            retraite, pour sa souplesse et sa liquidité.
          </p>
          <h3>Que se passe-t-il si je revends mon bien locatif avant la fin du crédit ?</h3>
          <p>
            Le capital restant dû est remboursé par le produit de la vente, et l'assurance
            emprunteur cesse de s'appliquer puisque le prêt est soldé. D'éventuelles pénalités de
            remboursement anticipé peuvent s'ajouter, encadrées par la loi et généralement
            plafonnées.
          </p>

          <h2 id="conclusion">Avant de vous décider</h2>
          <p>
            Notre avis : si vous êtes loin de la retraite, que la banque vous suit et que la
            gestion ne vous rebute pas, l'achat locatif à crédit mérite d'être étudié. Si vous
            approchez du départ, si vous ne voulez pas de locataire ou si vous pouvez avoir besoin
            de l'argent rapidement, l'assurance-vie sera plus adaptée. Et rien n'interdit de
            verser sur un contrat pendant que les loyers remboursent un crédit.
          </p>
          <p>
            Avec le PER et le PEA en plus dans la comparaison, notre guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">
              quelle est la meilleure enveloppe pour préparer sa retraite ?
            </a>{" "}
            raisonne par objectif. La page <a href="/retraite-par-capitalisation">retraite par capitalisation</a> présente le cadre général, et le <a href="/simulateur-retraite">simulateur de retraite</a> donne un ordre de grandeur du capital à constituer. Pour chiffrer votre cas avec votre
            capacité d'emprunt et votre TMI, demandez un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              montants, abattements et taux cités sont les barèmes en vigueur en{" "}
              {HYPOTHESES_MAJ}, susceptibles d'évoluer à chaque loi de finances ; les rendements
              mentionnés sont des constats passés datés, et les performances passées ne
              préjugent pas des performances futures.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/immobilier-et-retraite-guide-complet">Immobilier et retraite : le guide complet</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
