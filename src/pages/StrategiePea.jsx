import { Link } from "react-router-dom";
import { BriqueBandeau } from "../components/Parcours.jsx";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { SimulateurCapitalisation } from "../components/Simulateurs.jsx";
import { RENDEMENTS, FRAIS_TYPES, FISCALITE, HYPOTHESES_MAJ, pct } from "../components/hypotheses.js";

export default function StrategiePea() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Plan d'épargne en actions</span>
          <h1>Le PEA pour préparer sa retraite : atouts et limites</h1>
          <p className="sub">
            On pense rarement au PEA pour la retraite. C'est pourtant l'un des placements les moins
            imposés pour qui investit en actions sur longue durée.
          </p>
        </div>
      </section>
      <BriqueBandeau id="pea" />

      <section className="section">
        <div className="container prose">
          <h2>Pourquoi le PEA convient au long terme</h2>
          <p>
            Le PEA permet d'investir en actions européennes, en direct ou via des fonds et des
            ETF éligibles (fonds indiciels cotés en bourse). Tant que vous ne retirez rien,
            les gains se capitalisent sans impôt. Quand on commence à préparer sa retraite à
            45-50 ans, on a 10 à 20 ans devant soi, et c'est sur cette durée que l'absence
            d'imposition intermédiaire se fait le plus sentir.
          </p>

          <h2>L'exonération après 5 ans</h2>
          <p>
            Passé le cinquième anniversaire du plan, les plus-values retirées sont exonérées
            d'impôt sur le revenu. Seuls les prélèvements sociaux restent dus. Un PEA ouvert à
            47 ans atteint donc ce cap bien avant la retraite. Si vous hésitez encore à
            investir, vous pouvez déjà « prendre date » : ouvrir le plan au plus tôt, même
            avec un versement modeste, pour faire courir le délai fiscal de cinq ans.
          </p>

          <h2>Comment investir à l'intérieur d'un PEA</h2>
          <p>
            Le résultat d'un PEA vient de ce que vous y mettez. Un particulier qui prépare sa
            retraite a deux possibilités principales : acheter des actions une à une, ou
            passer par des ETF. Beaucoup de portefeuilles bien construits combinent les deux,
            dans des proportions qui dépendent du temps disponible et de l'expérience de
            chacun.
          </p>

          <h3>Première possibilité : les actions en direct</h3>
          <p>
            Vous achetez vous-même des titres d'entreprises européennes éligibles au plan, en
            choisissant chaque société (une action représente une fraction du capital d'une
            entreprise). Les dividendes, c'est-à-dire la part du bénéfice qu'une entreprise
            décide de verser à ses actionnaires, sont encaissés à l'intérieur du plan et
            peuvent y être réinvestis : tant que l'argent reste dans le PEA, ni impôt sur le
            revenu ni prélèvements sociaux ne sont retenus.
          </p>
          <p>
            Il y a une exception peu connue. Certaines grandes valeurs cotées à Paris ont leur
            siège social à l'étranger. Leurs dividendes subissent alors une retenue à la
            source étrangère, souvent entre 15 et 35 % selon les conventions fiscales entre
            États, et cette retenue est définitivement perdue dans un PEA.
          </p>
          <p>
            Choisir ses actions demande du temps, régulièrement, pour suivre les résultats des
            sociétés, leurs valorisations et leur actualité. Il faut aussi une méthode
            d'analyse et de décision, définie avant d'acheter, et une diversification
            suffisante. En dessous d'une dizaine de positions, le portefeuille reste dominé
            par le risque spécifique : une déconvenue sur une seule entreprise suffit à peser
            lourdement sur l'ensemble. On admet couramment qu'il faut dix à vingt lignes au
            minimum, réparties sur plusieurs secteurs d'activité.
          </p>
          <p>
            On lit souvent sur les réseaux que choisir ses titres soi-même est une pratique
            dépassée, condamnée d'avance face aux indices. Sans temps, sans méthode et sans
            diversification, c'est en effet plus proche du casino que de l'investissement.
            Avec les trois, la sélection de titres reste praticable. Pour la plupart des
            épargnants qui préparent leur retraite, nous la limiterions toutefois à une part
            secondaire du portefeuille, de taille maîtrisée.
          </p>
          <p>
            Méfiez-vous enfin des « actions de bon père de famille ». Aussi ancienne et solide
            qu'une société paraisse, son cours peut baisser durablement, et un capital investi
            en actions n'est jamais garanti.
          </p>
          <p>
            Quant au rendement, le seul repère disponible est celui des marchés dans leur
            ensemble : les indices actions mondiaux ont historiquement dégagé
            entre {pct(RENDEMENTS.ucActionsLongTerme.min)} et {pct(RENDEMENTS.ucActionsLongTerme.max)} par
            an ({RENDEMENTS.ucActionsLongTerme.periode}, dividendes réinvestis, avant frais et
            fiscalité). Un portefeuille concentré sur quelques titres peut s'en écarter très
            fortement, à la hausse comme à la baisse.
          </p>

          <h3>Seconde possibilité : les ETF actions</h3>
          <p>
            Un ETF est un fonds coté en bourse qui réplique un indice, c'est-à-dire un panier
            d'actions représentatif d'un marché entier, comme le CAC 40 pour les grandes
            valeurs françaises. Il n'a pas à rémunérer une équipe de gérants pour sélectionner
            des titres. Vous détenez des centaines d'entreprises en un seul achat, et les
            frais sont réduits : de l'ordre
            de {pct(FRAIS_TYPES.etf.fraisCourants.min)} à {pct(FRAIS_TYPES.etf.fraisCourants.max)} par
            an pour les ETF les plus courants,
            contre {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} par
            an pour les fonds d'actions classiques en gestion active (constats à la date de
            révision de nos hypothèses, {HYPOTHESES_MAJ}, à comparer support par support). Des
            frais faibles sont un avantage mesurable. Ils ne garantissent pas, à eux seuls,
            une meilleure performance nette.
          </p>
          <p>
            Pour la plupart des épargnants qui préparent leur retraite, un ETF largement
            diversifié fait une bonne base de portefeuille : simple, peu coûteuse, efficace
            sur longue durée. Il reste à choisir l'indice, et c'est une vraie décision
            d'investissement. Le MSCI World, malgré son nom, ne couvre que les pays développés
            et est aujourd'hui composé d'environ 70 % d'actions américaines (composition
            constatée à la révision de {HYPOTHESES_MAJ} des hypothèses du site), avec une
            forte concentration sur quelques géants technologiques. Le S&P 500 est
            exclusivement américain. En empilant plusieurs de ces ETF pour se diversifier, on
            achète souvent plusieurs fois les mêmes actions.
          </p>
          <p>
            Le PEA ajoute une particularité : la réplication synthétique. La réglementation
            impose au plan un quota de 75 % de titres d'entreprises européennes. Les ETF
            « monde » ou américains éligibles au PEA respectent cette règle en détenant
            réellement un panier d'actions européennes, dont ils échangent la performance
            contre celle de l'indice visé grâce à un contrat conclu avec une banque. Le
            mécanisme est éprouvé et encadré. Il introduit cependant un risque de contrepartie
            (la défaillance de la banque partenaire du contrat, un risque réel quoique limité
            et réglementé), et il repose sur une tolérance réglementaire qui pourrait, en
            théorie, évoluer.
          </p>
          <p>
            Par prudence, mieux vaut donc ne pas bâtir la totalité de son PEA sur des indices
            non européens par ce biais, et en garder une part sur un indice européen large, où
            l'on trouve aussi des leaders mondiaux. Pour comparer ETF et gestion active
            au-delà du PEA, lisez notre guide <Link to="/guide/etf-ou-fonds-actifs">ETF ou
            fonds de gestion active</Link>.
          </p>
          <p>
            Le repère de rendement est le même que pour les actions en direct :
            entre {pct(RENDEMENTS.ucActionsLongTerme.min)} et {pct(RENDEMENTS.ucActionsLongTerme.max)} par
            an pour les indices actions mondiaux, avant frais et fiscalité. Cette moyenne
            lisse des années très contrastées, dont certaines fortement négatives : là non
            plus, le capital n'est jamais garanti.
          </p>

          <h3>Simulateur : l'effet de la durée et des frais</h3>
          <p>
            Le simulateur ci-dessous reproduit la vie d'un PEA : des versements réguliers, des
            gains qui se recapitalisent sans imposition intermédiaire, puis une sortie après 5
            ans où seuls les prélèvements sociaux restent dus
            ({pct(FISCALITE.prelevementsSociaux.pea)} sur les gains, taux applicable au PEA
            depuis la LFSS 2026, en vigueur en {HYPOTHESES_MAJ}). Modifiez le versement, la
            durée, l'hypothèse de rendement et surtout les frais annuels : vous verrez ce que
            des supports chargés en frais coûtent sur vingt ans.
          </p>
          <SimulateurCapitalisation enveloppe="pea" />

          <h3>Actions en direct ou ETF : le comparatif</h3>
          <table>
            <thead>
              <tr>
                <th>Critère</th>
                <th>Actions en direct</th>
                <th>ETF actions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Temps à y consacrer</td>
                <td>Important et régulier : suivi des sociétés, des résultats, arbitrages</td>
                <td>Réduit : quelques points de contrôle par an</td>
              </tr>
              <tr>
                <td>Diversification</td>
                <td>À construire soi-même : dix à vingt lignes au minimum</td>
                <td>Immédiate : des centaines de valeurs en un seul achat</td>
              </tr>
              <tr>
                <td>Frais des supports</td>
                <td>Pas de frais de gestion annuels ; frais de courtage à chaque ordre, droits de garde éventuels selon l'établissement</td>
                <td>
                  {pct(FRAIS_TYPES.etf.fraisCourants.min)} à{" "}
                  {pct(FRAIS_TYPES.etf.fraisCourants.max)} par an pour les ETF courants
                  (vs {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à{" "}
                  {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} pour les fonds
                  classiques)
                </td>
              </tr>
              <tr>
                <td>Risque principal</td>
                <td>Risque spécifique à chaque entreprise, erreurs de sélection</td>
                <td>Risque de marché sur l'ensemble de l'indice, concentration de l'indice choisi</td>
              </tr>
              <tr>
                <td>Pour quel profil</td>
                <td>Épargnant impliqué et disponible, en poche satellite</td>
                <td>Cœur de portefeuille pour la plupart des profils de long terme</td>
              </tr>
            </tbody>
          </table>
          <p>
            Dans les deux cas, vous pouvez perdre une partie de votre capital. Les actions en
            direct ne s'adressent qu'à ceux qui ont le temps de les suivre ; les autres
            peuvent s'en tenir aux ETF. Et les deux se combinent bien. Une base d'ETF
            diversifiés, complétée par quelques titres choisis, est une construction fréquente
            chez les épargnants qui veulent garder la main sur leur plan.
          </p>

          <div className="note">
            À supports identiques, le même PEA peut coûter plusieurs fois plus cher selon
            l'établissement où il est ouvert. Notre guide{" "}
            <Link to="/guide/pea-banque-ou-courtier">PEA : banque ou courtier ?</Link> compare ces
            écarts poste par poste.
          </div>

          <h2>La sortie en rente viagère, exonérée d'impôt sur le revenu</h2>
          <p>
            Peu d'épargnants le savent : après 5 ans, un PEA peut être converti en rente
            viagère (un revenu versé jusqu'au décès, en contrepartie de l'abandon définitif du
            capital), <strong>exonérée d'impôt sur le revenu</strong>. Les prélèvements
            sociaux s'appliquent sur une fraction de la rente, dégressive avec l'âge. Pour qui
            recherche un revenu à vie, c'est une sortie fiscalement très favorable. Mais le
            choix est irréversible et vos héritiers ne recevront rien de ce capital : si vous
            tenez à transmettre, elle n'est pas faite pour vous.
          </p>

          <h2>Le PEA et la succession</h2>
          <p>
            Au décès de son titulaire, le PEA est automatiquement clôturé, sans option ni
            exception. Les titres ne sont pas vendus d'office : ils sont transférés sur un
            compte-titres ordinaire (un compte d'investissement classique, sans avantage
            fiscal) au profit des héritiers. L'avantage fiscal, lui, disparaît, avec deux
            conséquences. Les prélèvements sociaux ({pct(FISCALITE.prelevementsSociaux.pea)},
            taux applicable au PEA, en vigueur en {HYPOTHESES_MAJ}) deviennent exigibles sur
            les gains accumulés depuis l'ouverture du plan. Et le capital entre dans la
            succession, où il supporte les droits dans les conditions de droit commun, sans
            abattement spécifique comparable à celui de l'assurance-vie (152 500 € par
            bénéficiaire pour les versements effectués avant 70 ans, barème en vigueur
            en {HYPOTHESES_MAJ}).
          </p>
          <p>
            L'exonération après 5 ans et la rente ne profitent donc qu'au titulaire, de son
            vivant. Pour transmettre un capital, le PEA est un mauvais choix : d'autres
            placements sont nettement mieux traités. Il est fait pour être dépensé,
            c'est-à-dire alimenté pendant la vie active, puis utilisé pour produire des
            revenus de retraite.
          </p>
          <p>
            Une fois à la retraite, on peut par exemple puiser d'abord dans le PEA et
            préserver plus longtemps les placements mieux traités à la transmission, comme
            l'<Link to="/strategies/assurance-vie-retraite">assurance-vie</Link>. Cet ordre
            peut changer selon vos autres avoirs, votre impôt et ce que vous voulez laisser à
            vos proches. Nos guides <Link to="/guide/pea-ou-assurance-vie">PEA ou
            assurance-vie</Link> et <Link to="/guide/pea-ou-per-pour-la-retraite">PEA ou
            PER</Link> comparent ces placements deux à deux, y compris face à l'abattement
            successoral du PER.
          </p>

          <h2>Le plafond</h2>
          <p>
            Les versements sur un PEA sont plafonnés à 150 000 € par personne, soit 300 000 €
            pour un couple avec deux plans. On peut aller au-delà avec le PEA-PME, un plan
            jumeau réservé aux titres de petites et moyennes entreprises, qui a son propre
            plafond. La limite porte sur les versements : la valeur du plan, elle, peut
            croître au-delà sans limite.
          </p>

          <h2>À qui le PEA convient-il ?</h2>
          <ul>
            <li>Aux épargnants à horizon long (8 ans et plus), capables de tolérer les fluctuations ;</li>
            <li>À ceux qui ont déjà une épargne de précaution et une base sécurisée ;</li>
            <li>
              Aux contribuables dont la TMI (tranche marginale d'imposition, c'est-à-dire le taux
              d'impôt qui s'applique à la dernière tranche de leurs revenus) rend la déduction du PER
              peu intéressante, et qui cherchent un autre placement fiscalement efficace.
            </li>
          </ul>

          <h2>Les limites du PEA</h2>
          <ul>
            <li>
              <strong>Aucune garantie du capital</strong> : un PEA est investi en actions. Sa valeur
              fluctue, parfois fortement, et peut être en baisse au moment où vous auriez besoin des
              fonds ;
            </li>
            <li>
              <strong>Une sortie à préparer</strong> : à cause de cette volatilité, il faut sécuriser
              progressivement à l'approche de la retraite, pour ne pas avoir à vendre en urgence au
              pire moment ;
            </li>
            <li>L'univers d'investissement est restreint aux titres européens éligibles ;</li>
            <li>Un retrait avant 5 ans entraîne en principe la clôture du plan ;</li>
            <li>La clôture automatique au décès en fait un outil mal adapté à la transmission.</li>
          </ul>
          <p>
            Notre guide <Link to="/guide/inconvenients-du-pea">les inconvénients du PEA</Link> reprend
            chacun de ces points en détail.
          </p>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

            <CtaBanner title="Le PEA a-t-il sa place dans votre épargne retraite ?" button="Prendre rendez-vous" />
    </>
  );
}
