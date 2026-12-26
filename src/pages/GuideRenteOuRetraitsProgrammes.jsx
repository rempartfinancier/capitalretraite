import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { TableRenteVsRetraits } from "../components/Simulateurs.jsx";
import {
  DECUMULATION,
  HYPOTHESES_MAJ,
  RENTE_VIAGERE,
  euros,
  pct,
} from "../components/hypotheses.js";

const capitalExemple = RENTE_VIAGERE.capitalIllustratif;
const renteExemple = (capitalExemple * DECUMULATION.tauxConversionRente65.defaut) / 100;
const inflation = RENTE_VIAGERE.tauxInflationIllustratif;
const horizonInflation = RENTE_VIAGERE.horizonsErosion[1];
// Pouvoir d'achat résiduel d'une rente nominale constante après N ans d'inflation
const pouvoirAchatResiduel = 100 / Math.pow(1 + inflation / 100, horizonInflation);

export default function GuideRenteOuRetraitsProgrammes() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">À la retraite</span>
          <h1>Rente viagère ou retraits programmés : comment choisir ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> avec la rente viagère, vous cédez votre capital à un assureur en échange
              d'un revenu garanti jusqu'au décès. Vous êtes protégé si vous vivez longtemps, mais rien ne
              revient aux héritiers en cas de décès prématuré, sauf option de réversion ou d'annuités
              garanties. Avec les retraits programmés, le capital reste investi et transmissible, et vous
              gardez toute la souplesse. Vous risquez en revanche de l'épuiser si vous retirez trop, ou si
              les marchés baissent en début de retraite. Le choix dépend surtout de deux choses : votre
              crainte de manquer d'argent si vous vivez très vieux, et votre envie de transmettre.
            </p>
          </div>

          <p>
            Quand vous cessez d'épargner pour commencer à vivre de votre capital, vous pouvez en convertir
            tout ou partie en rente viagère, un revenu garanti par un assureur jusqu'au décès. Vous pouvez
            aussi le garder investi et en retirer une fraction chaque année, au rythme choisi. Mieux vaut
            y réfléchir avant : une fois engagées, ces décisions sont difficiles à annuler, surtout la
            rente. Nous expliquons le fonctionnement des deux solutions, puis nous les comparons chiffres
            à l'appui.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#rente">La rente viagère : un revenu à vie, un capital cédé</a></li>
              <li><a href="#retraits">Les retraits programmés : un capital conservé, sans garantie</a></li>
              <li><a href="#comparatif-chiffre">Le comparatif chiffré selon votre longévité</a></li>
              <li><a href="#comparatif-qualitatif">Rente et retraits, critère par critère</a></li>
              <li><a href="#mix">Combiner les deux</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#conclusion">Notre avis</a></li>
            </ol>
          </div>

          <p>Pour situer le revenu à compenser d'un professionnel libéral, voir <Link to="/professions-liberales/pension-moyenne-taux-remplacement-liberaux">pension moyenne et taux de remplacement des libéraux</Link>.</p>
          <h2 id="rente">La rente viagère : un revenu à vie, un capital cédé</h2>
          <p>
            Vous cédez un capital à un assureur, qui s'engage à vous verser un revenu régulier jusqu'à votre
            décès, que vous viviez encore dix ans ou quarante. Le montant de ce revenu dépend
            du <strong>taux de conversion</strong>, c'est-à-dire le pourcentage du capital que
            l'assureur transforme chaque année en rente. À 65 ans, sans option, l'ordre de
            grandeur constaté sur le marché va de {pct(DECUMULATION.tauxConversionRente65.min)}{" "}
            à {pct(DECUMULATION.tauxConversionRente65.max)} (barèmes de conversion des
            assureurs, fondés sur les tables de mortalité réglementaires, c'est-à-dire les statistiques de
            durée de vie utilisées pour calculer les rentes ; hypothèses révisées en{" "}
            {HYPOTHESES_MAJ}, à vérifier contrat par contrat, car le taux varie aussi selon
            l'âge et les options choisies). Un capital de {euros(capitalExemple)}{" "}
            converti au taux médian de {pct(DECUMULATION.tauxConversionRente65.defaut)}{" "}
            produirait une rente théorique d'environ {euros(renteExemple)} par an, avant fiscalité. C'est une illustration, votre contrat donnera un
            autre chiffre.
          </p>
          <p>
            Deux options existent. Chacune abaisse le taux de conversion de départ, puisque l'assureur prend
            un engagement supplémentaire. La <strong>réversion</strong> prévoit qu'après votre décès, tout ou
            partie de la rente continue d'être versée à un bénéficiaire désigné, le conjoint le
            plus souvent. Les <strong>annuités garanties</strong> assurent que la rente sera
            versée pendant un nombre minimal d'années même en cas de décès précoce, au profit de
            vos bénéficiaires.
          </p>
          <p>
            La rente viagère protège contre le{" "}
            <strong>risque de longévité</strong>, c'est-à-dire le risque de vivre plus longtemps
            que ne le prévoyait votre capital. D'après l'INSEE, à 65 ans un homme peut encore espérer vivre en moyenne{" "}
            {DECUMULATION.esperanceVie65.hommes} ans et une femme{" "}
            {DECUMULATION.esperanceVie65.femmes} ans (espérance de vie à 65 ans, données INSEE
            2023-2024). Ce sont des moyennes, qu'une partie non négligeable des retraités dépassera
            largement. Avec une rente, le revenu continue quel que soit l'âge atteint, tant que l'assureur
            reste solvable.
          </p>
          <p>
            La rente a aussi des défauts. D'abord, une rente à montant
            constant perd du pouvoir d'achat : avec une inflation de {inflation} % par an
            (hypothèse illustrative, cible de la BCE, {RENTE_VIAGERE.maj}), elle ne représente plus
            qu'environ {Math.round(pouvoirAchatResiduel)} % de sa valeur d'achat initiale après{" "}
            {horizonInflation} ans ; certains contrats proposent une revalorisation, au prix d'un
            taux de départ plus faible. Ensuite, la rente est fiscalisée : selon son origine, elle
            relève du régime des rentes viagères à titre onéreux (fraction imposable fixée selon
            l'âge au premier versement) ou de celui des pensions.
          </p>
          <p>
            Enfin, et c'est l'inconvénient le plus lourd, le capital est aliéné, c'est-à-dire
            définitivement cédé à l'assureur. Rien ne revient aux héritiers en cas de décès précoce, y
            compris le lendemain de la conversion, sauf réversion ou annuités garanties, qui réduisent le
            revenu perçu. Pour savoir ce qui se passe en cas de décès rapide ou de besoin d'argent imprévu, lisez{" "}
            <a href="/guide/inconvenients-rente-viagere">
              les inconvénients de la rente viagère
            </a>.
          </p>

          <h2 id="retraits">Les retraits programmés : un capital conservé, sans garantie</h2>
          <p>
            Ici, vous ne cédez rien. Le capital reste investi, et vous en retirez régulièrement un montant,
            chaque mois, chaque trimestre ou chaque année, pour financer vos dépenses. L'assureur ou le
            teneur de compte vend automatiquement les parts nécessaires à chaque retrait. Le solde demeure
            exposé aux marchés selon les supports choisis (fonds en euros, unités de compte, ou un mélange
            des deux), et continue de produire, ou non, un rendement.
          </p>
          <p>
            Le danger propre à cette solution s'appelle le <strong>risque de séquence des
            rendements</strong> : l'ordre dans lequel surviennent les bonnes et les mauvaises années compte, en plus de la performance moyenne. Un krach boursier au tout début de la retraite fait
            beaucoup plus de dégâts que le même krach quinze ans plus tard. Quand vous retirez de l'argent
            en période de baisse, vous vendez des parts dépréciées pour vivre, et ces parts ne profiteront
            jamais du rebond qui suit généralement un krach. À rendement moyen identique, deux successions
            d'années différentes peuvent ainsi mener l'une à un capital préservé jusqu'à un âge avancé,
            l'autre à un capital épuisé prématurément.
          </p>
          <p>
            Le capital reste transmissible à tout moment, selon les règles successorales du contrat qui le
            contient. Vous pouvez ajuster le montant retiré, faire une pause, ou tout arrêter. En
            contrepartie, le risque d'épuisement repose entièrement sur vous. Si vous retirez trop, ou si
            les marchés traversent une période durablement défavorable, en particulier en début de
            retraite, le capital peut s'éteindre avant la fin de vie. Il ne vous reste alors que vos pensions de retraite obligatoires. C'est pourquoi le rythme de
            retrait se fixe avec prudence au départ, puis se revoit selon ce que donnent réellement les
            marchés.
          </p>

          <h2 id="comparatif-chiffre">Le comparatif chiffré selon votre longévité</h2>
          <p>
            Le résultat dépend d'une variable que personne ne connaît à l'avance : l'âge auquel vous
            mourrez. Le simulateur ci-dessous compare les deux solutions à revenu annuel identique : la
            rente et les retraits programmés servent le même montant chaque année, tant que le capital le
            permet. Il calcule, selon l'âge de décès simulé, ce que chacune aura versé au total et ce qu'il
            reste à transmettre à ce moment-là. Modifiez le capital de départ, le taux de conversion ou le
            rythme de retrait pour trouver votre point de bascule : l'âge à partir duquel la rente devient
            plus avantageuse en cumul, et celui en deçà duquel les retraits programmés l'emportent, capital
            transmissible inclus. Essayez plusieurs âges de décès, y compris très avancés : c'est là que
            les deux solutions s'écartent le plus.
          </p>
          <TableRenteVsRetraits />
          <p>
            Quels que soient les paramètres choisis, plus la durée de vie simulée s'allonge, plus la rente
            viagère rattrape puis dépasse le cumul des retraits programmés en euros versés. En cas de décès
            prématuré, à l'inverse, les retraits programmés laissent un capital transmissible substantiel,
            quand la rente ne laisse rien, sauf réversion ou annuités garanties actives. Les montants
            affichés sont bruts, avant fiscalité, et le taux de conversion réel dépend de votre âge, du
            contrat et des options retenues.
          </p>

          <h2 id="comparatif-qualitatif">Rente et retraits, critère par critère</h2>
          <p>
            Les montants versés ne sont pas seuls en cause. Le tableau compare aussi la sécurité du revenu, la
            souplesse, la fiscalité et le profil auquel chaque solution convient le mieux.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Rente viagère</th>
                  <th>Retraits programmés</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sécurité du revenu</td>
                  <td>
                    Maximale : versement à vie garanti par l'assureur, hors défaillance de
                    celui-ci
                  </td>
                  <td>
                    Non garantie : dépend du rythme de retrait choisi et de l'évolution des
                    marchés
                  </td>
                </tr>
                <tr>
                  <td>Capital transmissible</td>
                  <td>
                    Aucun, sauf option de réversion ou annuités garanties (qui réduisent la
                    rente perçue)
                  </td>
                  <td>Oui, le solde se transmet selon les règles de l'enveloppe qui le contient</td>
                </tr>
                <tr>
                  <td>Souplesse</td>
                  <td>Nulle : la conversion en rente est irréversible</td>
                  <td>Totale : montant, fréquence et arrêt restent modulables</td>
                </tr>
                <tr>
                  <td>Fiscalité</td>
                  <td>
                    Variable selon l'origine de la rente (PER, assurance-vie, PEA, capital à
                    titre onéreux) : voir notre page{" "}
                    <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a>
                  </td>
                  <td>
                    Variable selon le contrat d'où proviennent les retraits (même page pour la sortie du PER)
                  </td>
                </tr>
                <tr>
                  <td>Risque principal</td>
                  <td>Aliénation définitive du capital, taux figé à la conversion</td>
                  <td>Risque de séquence des rendements et d'épuisement du capital</td>
                </tr>
                <tr>
                  <td>Pour quel profil ? (repères généraux)</td>
                  <td>
                    Faible tolérance au risque de longévité, besoin d'un plancher de revenu
                    garanti par l'assureur
                  </td>
                  <td>
                    Pensions obligatoires couvrant l'essentiel du train de vie, priorité donnée
                    à la transmission
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'ordre dans lequel vous videz vos différents contrats pèse lui aussi sur le résultat final, car chacun a sa fiscalité au retrait et ses règles au
            décès. Voyez
            notre guide <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>,
            et plus largement notre page{" "}
            <a href="/strategies/decumulation">stratégie de décumulation</a>.
          </p>

          <h2 id="mix">Combiner les deux</h2>
          <p>
            Certains contrats permettent de convertir une fraction du capital en rente viagère et de garder le
            reste en retraits programmés. La rente assure alors un socle de revenus pour les dépenses
            vitales, et le reste garde de la souplesse pour les dépenses variables ou les projets de transmission. Vous renoncez en échange à une partie du
            capital transmissible, et la part gardée investie reste exposée aux marchés.
          </p>
          <p>
            Pour savoir quelle part convertir, comparez vos dépenses incompressibles (logement, santé,
            alimentation) aux pensions obligatoires déjà prévues. S'il manque quelque chose, la rente peut
            le couvrir en partie, et le reste du capital demeure disponible. Si vos pensions suffisent
            déjà à ces dépenses, la rente perd une bonne part de son intérêt. L'âge au moment de la
            conversion et le taux proposé comptent aussi. Prenez le temps du calcul, par exemple lors d'un
            bilan retraite : la conversion partielle se décide à une date donnée et ne se révise pas
            ensuite.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on revenir sur son choix après avoir converti son capital en rente viagère ?</h3>
          <p>
            Non, la conversion en rente viagère est en principe irréversible : le capital est
            définitivement cédé à l'assureur en échange du revenu. Faites donc vos calculs, et comparez
            plusieurs taux de conversion, avant de signer. Si vous hésitez, vous pouvez aussi ne convertir
            qu'une partie du capital, quand le contrat le permet.
          </p>
          <h3>Peut-on convertir seulement une partie de son capital en rente viagère ?</h3>
          <p>
            Oui, si votre contrat le permet. Vous convertissez une fraction du capital pour obtenir un socle de
            revenu garanti, et vous laissez le reste en retraits programmés, disponible et transmissible.
          </p>
          <h3>Les retraits programmés peuvent-ils s'épuiser avant la fin de vie ?</h3>
          <p>
            Oui, c'est le risque principal de cette option, si vous retirez trop ou si les marchés traversent
            une période durablement défavorable, en particulier en début de retraite. Fixez donc un rythme
            de retrait prudent, et revoyez-le régulièrement.
          </p>
          <h3>La rente viagère est-elle réversible au conjoint par défaut ?</h3>
          <p>
            Non, la réversion est une option à choisir explicitement à la conversion, et elle a un
            coût : elle abaisse le taux de conversion de départ puisque l'assureur prend un
            engagement supplémentaire envers un second bénéficiaire.
          </p>
          <h3>Toutes les enveloppes permettent-elles à la fois la rente et les retraits programmés ?</h3>
          <p>
            Non, pas toutes. Certains produits ne proposent qu'une sortie en rente, d'autres qu'en capital ou en
            retraits, et d'autres encore les deux options, voire un mélange. Vérifiez les modalités de
            sortie de votre contrat avant même de commencer à verser.
          </p>
          <h3>Faut-il décider entre rente et retraits programmés dès l'ouverture du contrat ?</h3>
          <p>
            Non, cette décision se prend en principe au moment du départ à la retraite, quand la
            situation personnelle, familiale et patrimoniale est mieux connue qu'au moment de
            l'ouverture du contrat, parfois des décennies plus tôt.
          </p>

          <h2 id="conclusion">Notre avis</h2>
          <p>
            Méfiez-vous de quiconque annonce une règle universelle entre rente viagère et retraits programmés.
            Si l'idée de manquer d'argent à un âge avancé vous inquiète plus que tout, et si vos pensions ne
            couvrent pas vos dépenses vitales, étudiez la rente, au moins pour une part du capital. Si vos
            pensions couvrent déjà l'essentiel et que vous tenez à transmettre, les retraits programmés
            conviennent mieux, à condition de retirer à un rythme prudent et de vous protéger contre une
            baisse des marchés en début de retraite. Entre les deux, combiner rente et retraits est
            souvent la piste à chiffrer.
          </p>
          <p>
            Ne rien décider a aussi un coût. Un contrat peut basculer par défaut en gestion prudente, une
            conversion en rente se faire dans la précipitation, à un âge ou dans des conditions de marché
            défavorables, ou des retraits programmés être fixés une fois et jamais revus. Une baisse des marchés en début de retraite touche plus durement ceux qui n'ont rien anticipé.
            Regardez donc la question avant la date de départ, quand vous pouvez encore choisir.
          </p>
          <p>
            Si vous avez plusieurs contrats, notre guide{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement à la retraite</a>{" "}
            explique lequel vider en premier.
          </p>
          <p>
            Lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>, nous reprenons la question avec vos
            chiffres, votre âge et la composition de votre patrimoine. Pour situer le revenu à compléter,
            le <a href="/simulateur-retraite">simulateur de retraite</a>{" "}
            donne un premier ordre de grandeur, et la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> explique comment se
            constituer un capital (sans garantie de résultat, avec un risque de perte en capital). Pour les
            règles propres à votre statut, voyez les espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a>{" "}
            et <a href="/professions-liberales">professions libérales</a>.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              taux de conversion et hypothèses de rendement cités sont des ordres de grandeur en
              vigueur en {HYPOTHESES_MAJ}, susceptibles d'évoluer selon les contrats et les
              barèmes ; les performances passées ne préjugent pas des performances futures.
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
