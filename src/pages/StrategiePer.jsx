import { Link } from "react-router-dom";
import { BriqueBandeau } from "../components/Parcours.jsx";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { VIDEOS, VideoRempart } from "../components/VideoRempart.jsx";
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

// Illustration pédagogique : 10 000 € placés 10 ans, taux illustratif
// (ILLUSTRATIF.tauxDynamique) vs rendement moyen des fonds en euros —
// toutes les valeurs proviennent de hypotheses.js.
const TAUX_ILLUSTRATIF = ILLUSTRATIF.tauxDynamique; // % par an — hypothèse purement illustrative
const CAPITAL_ILLUSTRATIF = 10000 * Math.pow(1 + TAUX_ILLUSTRATIF / 100, 10);
const CAPITAL_FONDS_EUROS = 10000 * Math.pow(1 + RENDEMENTS.fondsEuros.moyen / 100, 10);

export default function StrategiePer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Épargne retraite</span>
          <h1>Le Plan Épargne Retraite : puissant, mais pas pour tout le monde</h1>
          <p className="sub">
            Ce que contient un PER, ce qu'il fait gagner en impôt, comment l'argent en ressort et à
            qui il convient.
          </p>
        </div>
      </section>
      <BriqueBandeau id="per" />

      <section className="section">
        <div className="container prose">
          <p>Vous exercez en libéral ? Voir <Link to="/professions-liberales/per-madelin-liberaux">PER ou Madelin pour un libéral</Link>.</p>
          <h2>Comment fonctionne un PER</h2>
          <p>
            Le PER individuel est un plan d'épargne bloqué jusqu'à la retraite. La loi prévoit
            des cas de déblocage anticipé, dont l'achat de la résidence principale et les
            accidents de la vie. Vous y versez librement, et les sommes sont investies sur un
            fonds en euros, sur des unités de compte, ou souvent via une gestion pilotée « à
            horizon » qui sécurise progressivement le capital à l'approche de la retraite.
          </p>
          <p>
            Lorsqu'un PER déçoit, la cause tient presque toujours aux placements qu'il
            contient, rarement au plan lui-même. Nous commençons donc par ces trois supports,
            avant de parler d'impôt.
          </p>

          <VideoRempart video={VIDEOS.perEnveloppe} />

          <h2>Ce qu'il y a à l'intérieur d'un PER : les trois supports</h2>
          <p>
            Le PER fixe un cadre fiscal. Votre épargne, elle, est répartie entre des supports
            d'investissement, et cette répartition pèse bien plus que l'avantage fiscal sur le
            capital dont vous disposerez à la retraite.
          </p>

          <h3>Le fonds en euros : pour l'argent dont vous aurez bientôt besoin</h3>
          <p>
            Le capital du fonds en euros est garanti par l'assureur. Les intérêts crédités
            chaque année sont définitivement acquis (c'est l'« effet cliquet ») et la valeur
            ne baisse pas au gré des marchés. Cette garantie a deux limites : elle vaut hors
            faillite de l'assureur, et elle s'entend le plus souvent avant déduction des frais
            de gestion du contrat. Une année où les frais dépassent les intérêts servis, la
            valeur peut donc légèrement reculer.
          </p>
          <p>
            Dans un PER, le fonds en euros sert à mettre à l'abri les sommes dont vous aurez
            besoin dans les trois ou quatre prochaines années, typiquement à l'approche de la
            liquidation du plan (le moment où vous débloquez votre épargne à la retraite). Y
            laisser son épargne à quinze ou vingt ans de l'échéance est l'erreur classique des
            épargnants prudents. Avec une inflation autour de la cible
            de {pct(RENDEMENTS.inflationLongTerme.moyen)} de la Banque centrale européenne, un
            rendement de l'ordre de {pct(RENDEMENTS.fondsEuros.moyen)} fait à peine mieux que
            maintenir le pouvoir d'achat. Or c'est sur un horizon long que la prise de risque
            a historiquement été la mieux rémunérée, sans garantie qu'elle le reste.
          </p>
          <p>
            En {RENDEMENTS.fondsEuros.periode}, les fonds en euros ont rapporté en moyenne
            autour de {pct(RENDEMENTS.fondsEuros.moyen)}, dans une fourchette
            d'environ {pct(RENDEMENTS.fondsEuros.min)} à {pct(RENDEMENTS.fondsEuros.max)} selon
            les contrats (moyenne de marché publiée par France Assureurs / ACPR
            pour {RENDEMENTS.fondsEuros.periode}, nette de frais de gestion, avant
            prélèvements sociaux). Prenons 10 000 € placés dix ans : avec une hypothèse
            de {pct(TAUX_ILLUSTRATIF)} par an, on atteindrait {euros(CAPITAL_ILLUSTRATIF)},
            contre {euros(CAPITAL_FONDS_EUROS)} au rendement moyen constaté
            en {RENDEMENTS.fondsEuros.periode}. L'écart est
            de {euros(CAPITAL_ILLUSTRATIF - CAPITAL_FONDS_EUROS)} avant impôt. Ce calcul est
            théorique : il montre l'effet du taux et ne prédit pas ce que ces placements
            rapporteront.
          </p>
          <p>
            Un point technique peu connu joue plutôt en faveur du PER. Dans une assurance-vie,
            les prélèvements sociaux ({pct(FISCALITE.prelevementsSociaux.assuranceVie)}) sont
            retenus chaque année sur les intérêts du fonds en euros, ce qui réduit d'autant
            les sommes qui continuent de produire des intérêts. Sur un PER assurantiel, ils ne
            sont en principe prélevés qu'à la sortie, au taux applicable au PER
            ({pct(FISCALITE.prelevementsSociaux.per)}). Dans l'intervalle, les intérêts bruts
            se recapitalisent. L'avantage est réel, mais il ne compense pas, sur un horizon
            long, la faiblesse du rendement.
          </p>

          <h3>Les unités de compte : pour faire grandir l'épargne sur quinze ou vingt ans</h3>
          <p>
            Les unités de compte (UC) désignent tous les supports dont le capital n'est pas
            garanti : fonds investis en actions, fonds obligataires (des paniers de dette
            d'États ou d'entreprises), ou supports immobiliers collectifs comme les SCPI
            (sociétés civiles de placement immobilier, traitées en détail sur notre site
            spécialisé <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>).
            L'assureur garantit le nombre de parts détenues, jamais leur valeur. Le capital
            fluctue à la hausse comme à la baisse, et une perte, y compris importante, est
            possible.
          </p>
          <p>
            Sur la durée d'un PER, c'est pourtant la part investie en actions qui pèse le plus
            sur le capital final. Il faut pour cela accepter la volatilité (l'ampleur des
            variations) en chemin et ne jamais y exposer des sommes dont on aura besoin à
            court terme. Les ETF (fonds indiciels cotés, qui répliquent un indice boursier
            pour des frais réduits) ont tout à fait leur place dans un PER. Ils demandent
            quand même de réfléchir : un ETF achète tout un indice, les entreprises qui créent
            de la valeur comme celles qui déclinent. Le choix de l'indice, la cohérence avec
            le reste de votre patrimoine et le sang-froid pendant les baisses restent à votre
            charge, ou à celle de la personne qui vous accompagne.
          </p>
          <p>
            Sur les grands indices d'actions mondiales (type MSCI World, dividendes
            réinvestis, en euros), les moyennes annualisées constatées sur 20 à 30 ans se
            situent dans une fourchette de l'ordre
            de {pct(RENDEMENTS.ucActionsLongTerme.min)} à {pct(RENDEMENTS.ucActionsLongTerme.max)} par
            an, avant frais et fiscalité. Cette moyenne cache des années très mauvaises : ces
            mêmes marchés ont connu des baisses de 30 à 50 % (éclatement de la bulle Internet
            en 2000-2002, crise financière de 2008), parfois longues à résorber. Rien ne
            garantit que ces fourchettes se reproduisent.
          </p>

          <h3>La gestion pilotée à horizon : simple, mais plus chère et rigide</h3>
          <p>
            Depuis la loi PACTE de 2019 (la réforme qui a créé le PER), la gestion pilotée à
            horizon s'applique par défaut : sauf choix contraire de votre part, votre épargne
            y est investie automatiquement. Une grille prudente, équilibrée (le profil retenu
            par défaut) ou dynamique fixe la part d'actifs risqués selon le nombre d'années
            restant avant votre retraite. Cette part diminue ensuite à l'approche de
            l'échéance, au profit de supports moins volatils : c'est la « désensibilisation ».
            Le principe est sain. Un épargnant averti ferait à peu près la même chose de son
            côté.
          </p>
          <p>
            Nos réserves portent sur la façon dont elle est vendue. La gestion pilotée ajoute
            une couche de frais : un surcoût de mandat de l'ordre
            de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par
            an selon les contrats, auquel s'ajoutent les frais des fonds logés dans la grille.
            Elle applique aussi un profil standard à un épargnant dont elle ignore le
            patrimoine hors PER, les projets, les autres placements et la situation familiale.
          </p>
          <p>
            Son principal défaut apparaît au moment des retraits. Vous ne choisissez pas ce
            que vous vendez : chaque rachat (retrait) ou arbitrage (déplacement d'un support
            vers un autre) est réparti proportionnellement entre toutes les lignes du profil.
            Si vous devez sortir des fonds pendant un marché baissier, vos actions sont
            vendues au plus bas en même temps que le reste, et une baisse passagère devient
            une perte définitive.
          </p>
          <p>
            L'autre possibilité est la gestion libre : vous choisissez vos supports et le
            moment de vos arbitrages, seul ou accompagné. Elle convient si vous êtes prêt à y
            consacrer du temps. Sinon, la gestion pilotée reste une solution acceptable, à
            condition d'en accepter le coût. Notre
            guide <Link to="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou
            gestion libre</Link> compare les deux au-delà du seul PER.
          </p>

          <h3>Simulateur : effort d'épargne, frais et fiscalité de sortie</h3>
          <p>
            Ce simulateur montre deux résultats que les discours commerciaux mettent rarement
            côte à côte. Le premier est l'effort d'épargne après déduction : pour 100 €
            versés, un contribuable dont la TMI (tranche marginale d'imposition : le taux
            d'impôt appliqué à la dernière tranche de ses revenus) est de 30 % ne débourse que
            70 €. Le second est le capital net estimé après une sortie en capital : la part
            des versements est réintégrée au barème de l'impôt sur le revenu, et les gains
            sont soumis au prélèvement forfaitaire (un impôt à taux fixe). Notre guide
            sur <Link to="/guide/fiscalite-sortie-per">la fiscalité de sortie du
            PER</Link> détaille ce calcul.
          </p>
          <p>
            Faites varier le rendement et les frais selon le support envisagé, puis votre TMI
            actuelle et celle que vous prévoyez à la retraite. L'intérêt d'un PER tient
            surtout à l'écart entre ces deux taux.
          </p>
          <SimulateurCapitalisation enveloppe="per" />

          <h3>Les trois supports du PER comparés</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Support</th>
                  <th>Garantie du capital</th>
                  <th>Rendement indicatif</th>
                  <th>Risque</th>
                  <th>Pour quel profil</th>
                  <th>Frais typiques</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Fonds en euros</td>
                  <td>
                    Oui, par l'assureur, hors faillite de celui-ci et le plus souvent avant frais du
                    contrat
                  </td>
                  <td>
                    {pct(RENDEMENTS.fondsEuros.min)} à {pct(RENDEMENTS.fondsEuros.max)} en{" "}
                    {RENDEMENTS.fondsEuros.periode}, net de frais de gestion
                  </td>
                  <td>
                    Très faible sur le capital ; érosion possible du pouvoir d'achat face à
                    l'inflation
                  </td>
                  <td>
                    Sécurisation des sommes nécessaires sous 3-4 ans, à l'approche de la
                    liquidation
                  </td>
                  <td>
                    Frais de gestion du contrat : {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} par an selon
                    les contrats
                  </td>
                </tr>
                <tr>
                  <td>Unités de compte</td>
                  <td>Non : le capital fluctue à la hausse comme à la baisse</td>
                  <td>
                    {pct(RENDEMENTS.ucActionsLongTerme.min)} à{" "}
                    {pct(RENDEMENTS.ucActionsLongTerme.max)} par an en moyenne annualisée sur
                    20-30 ans (actions mondiales, avant frais et fiscalité)
                  </td>
                  <td>Élevé à court terme : baisses de 30 à 50 % déjà observées (2000-2002, 2008)</td>
                  <td>La phase de capitalisation, tant que l'échéance reste lointaine</td>
                  <td>
                    Frais du contrat + frais propres à chaque support :{" "}
                    {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)} par an selon
                    supports et contrats
                  </td>
                </tr>
                <tr>
                  <td>Gestion pilotée à horizon</td>
                  <td>Dépend de la grille : mélange évolutif des deux familles ci-dessus</td>
                  <td>Fonction de la grille et des fonds retenus : pas de fourchette unique</td>
                  <td>Dégressif à l'approche de la retraite ; rigidité des sorties au prorata</td>
                  <td>
                    Épargnant qui ne veut pas s'en occuper du tout et en accepte le coût et la
                    standardisation
                  </td>
                  <td>
                    Surcoût de mandat : {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à{" "}
                    {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an, en plus des frais des
                    fonds sous-jacents
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Fourchettes indicatives, hypothèses révisées en {HYPOTHESES_MAJ}. Les frais exacts
            figurent dans votre contrat et dans le document d'informations clés (DIC) de
            chaque fonds : c'est là qu'il faut les lire, la plaquette commerciale ne suffit
            pas.
          </p>
          <p>
            Pour vérifier un plan déjà ouvert (frais réels, qualité des supports, grille à
            horizon), lisez <Link to="/guide/per-bancaire-frais-gestion-horizon">PER bancaire,
            frais et gestion à horizon</Link>. La grille de frais complète, poste par poste,
            est dans <Link to="/guide/combien-coute-un-per">combien coûte un PER</Link>. Et
            pour juger n'importe quel contrat sans se fier à un classement affilié,
            voyez <Link to="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</Link>.
          </p>

          <h2>L'avantage fiscal à l'entrée</h2>
          <p>
            Les versements volontaires sont déductibles de votre revenu imposable, dans la
            limite d'un plafond annuel indiqué sur votre avis d'imposition. L'économie d'impôt
            est proportionnelle à votre tranche marginale : plus votre TMI est élevée, moins
            le versement vous coûte réellement. Avec une TMI basse, la déduction pèse peu, et
            le blocage de l'argent se justifie plus difficilement.
          </p>
          <p>
            La TMI ne suffit pourtant pas à décider. Il faut aussi regarder l'épargne
            disponible que vous gardez à côté, votre impôt probable à la retraite et ce que
            vous voulez transmettre. Pour le calcul du plafond, sa lecture sur l'avis d'impôt
            et la date limite d'un versement de fin d'année,
            voir <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">notre guide
            sur le plafond du PER en 2026</Link>.
          </p>

          <h2>Les modes de sortie</h2>
          <p>À la retraite, vous avez le choix entre trois options :</p>
          <ul>
            <li><strong>Sortie en capital</strong> : en une fois ou de manière fractionnée sur plusieurs années ;</li>
            <li><strong>Sortie en rente viagère</strong> : un revenu versé à vie par l'assureur (garantie portée par celui-ci, hors faillite), en échange du capital, auquel vous renoncez définitivement ;</li>
            <li><strong>Sortie mixte</strong> : une partie en capital, une partie en rente.</li>
          </ul>
          <p>
            Ce choix détermine l'impôt que vous paierez et la souplesse dont vous disposerez
            ensuite. Notre guide sur <Link to="/guide/fiscalite-sortie-per">la fiscalité de
            sortie du PER</Link> entre dans le détail.
          </p>

          <h2>La fiscalité à la sortie</h2>
          <p>
            Le fisc reprend à la sortie une partie de ce qu'il a accordé à l'entrée. Si vous
            avez déduit vos versements, la part du capital retiré qui leur correspond est
            imposée au barème de l'impôt sur le revenu, et les gains subissent le prélèvement
            forfaitaire. La déduction est donc un <em>report</em> d'imposition. Vous y gagnez
            lorsque votre TMI à la retraite est inférieure à celle de votre vie active, ce qui
            est fréquent, mais pas systématique.
          </p>

          <h2>Pour qui le PER est-il adapté ?</h2>
          <ul>
            <li>Contribuables dont la tranche marginale rend la déduction significative, avec un horizon d'au moins 5 à 10 ans ;</li>
            <li>Épargnants disposant déjà d'une réserve disponible (le PER ne doit jamais être la seule épargne) ;</li>
            <li>Profils qui anticipent une baisse de leur TMI à la retraite.</li>
          </ul>
          <p>
            Ces trois conditions se regardent ensemble. Une tranche élevée ne suffit pas si
            vous n'avez aucune épargne disponible par ailleurs, ou si votre TMI doit rester la
            même à la retraite. La transmission peut aussi changer la réponse, comme on le
            voit plus bas.
          </p>
          <p>
            Notre guide <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un
            PER ?</Link> détaille les cas où la réponse est non,
            et <Link to="/guide/meilleure-enveloppe-retraite">quelle est la meilleure
            enveloppe pour préparer sa retraite</Link> le compare au PEA et à l'assurance-vie.
            Les travailleurs indépendants trouveront les règles propres à leur statut
            dans <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour
            les indépendants</Link>.
          </p>

          <h3>Protection de la famille et transmission</h3>
          <p>
            On présente souvent le PER comme le placement « pour payer moins d'impôts ». À
            notre avis, il faut le juger d'abord sur ce qu'il permet à long terme : protéger
            sa famille, capitaliser, transmettre. L'économie d'impôt vient après.
          </p>
          <p>
            C'est pour la transmission qu'il est le plus intéressant, à condition d'être un
            PER assurantiel, souscrit auprès d'un assureur. C'est le cas de la grande majorité
            des PER individuels. Un PER bancaire est un simple compte-titres (compte
            d'instruments financiers, sans contrat d'assurance) et n'offre pas ces avantages.
            Pour savoir ce que vous avez, regardez auprès de qui votre plan a été souscrit :
            un assureur, éventuellement via un courtier, ou une banque teneuse de
            compte-titres.
          </p>
          <p>
            En cas de décès avant 70 ans, les capitaux d'un PER assurantiel sont transmis aux
            bénéficiaires désignés avec un abattement de 152 500 € par bénéficiaire (barème en
            vigueur en juillet 2026). En cas de décès après 70 ans, l'abattement est de 30 500
            € pour l'ensemble des bénéficiaires. En assurance-vie, c'est la date des
            versements qui compte ; pour le PER, c'est l'âge atteint au moment du décès.
          </p>
          <p>
            La déduction obtenue à l'entrée change alors de portée. Si le décès survient avant
            la liquidation du plan, elle est définitivement acquise : les sommes déduites ne
            sont jamais réintégrées à l'impôt sur le revenu. Prenons, à barème constant, un
            épargnant qui aurait versé et déduit 300 000 € au fil des années. Si le décès
            survient avant tout retrait, il aurait définitivement écarté, selon sa TMI, de
            l'ordre de 90 000 € (TMI 30 %) à 135 000 € (TMI 45 %) d'impôt. De plus, les gains
            constatés sur le plan sont transmis sans prélèvements sociaux, que le décès
            intervienne avant ou après 70 ans, en l'état des textes en vigueur en juillet
            2026.
          </p>
          <p>
            Pour un cadre ou un fonctionnaire de 45 à 60 ans, tout dépend donc de l'usage
            prévu. Si vous êtes raisonnablement certain de ne pas avoir besoin de ce capital à
            la retraite, le PER est l'un des moyens les plus efficaces fiscalement de le
            transmettre. Si cet argent doit financer votre train de vie, il faut comparer,
            chiffres en main, avec l'assurance-vie et le PEA. Aucun de ces placements ne
            réunit à la fois un argent disponible tout de suite, le meilleur rendement net et
            une transmission avantageuse.
          </p>
          <p>
            Faut-il ouvrir tôt, et le PER garde-t-il un intérêt à quelques années de la
            retraite ? Nous y répondons dans <Link to="/guide/a-quel-age-commencer-per">à quel
            âge commencer un PER</Link>.
          </p>

          <h2>Les pièges à connaître</h2>
          <ul>
            <li>
              <strong>Le blocage.</strong> Hors cas légaux, les fonds sont indisponibles jusqu'à la
              retraite. L'erreur la plus courante est de verser plus que ce que l'on peut épargner sur
              une longue durée.
            </li>
            <li>
              <strong>La fiscalité de sortie sous-estimée.</strong> Une sortie en capital en une seule
              fois peut faire bondir votre TMI l'année du retrait.
            </li>
            <li>
              <strong>Le mauvais contrat.</strong> Avec des frais sur versements élevés, des supports
              pauvres ou une gestion pilotée opaque, l'écart de résultat sur 15 ans peut être
              considérable d'un contrat à l'autre.
            </li>
          </ul>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><Link to="/guide/completer-sa-retraite-sans-per">Compléter sa retraite sans PER</Link></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

            <CtaBanner title="Vous hésitez à ouvrir un PER, ou à garder le vôtre ?" button="Prendre rendez-vous" />
    </>
  );
}
