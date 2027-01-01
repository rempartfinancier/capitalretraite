import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { euros, FISCALITE, HYPOTHESES_MAJ, RETRAITE_PROGRESSIVE_CUMUL as R } from "../components/hypotheses.js";

const plafondNouvellePension = euros((R.pass2026 * R.tauxPassSecondePension) / 100);

export default function GuideCumulEmploiRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Pension et activité</span>
          <h1>Cumul emploi-retraite : comment ça marche et quelles limites ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le cumul emploi-retraite permet de toucher sa pension
              tout en continuant ou en reprenant une activité rémunérée. Le cumul intégral, sans
              limite de revenu, est réservé à qui a atteint le taux plein. Le cumul plafonné s'ouvre
              plus tôt, mais vos revenus sont limités. Depuis 2023, le
              cumul intégral peut donner droit à une nouvelle pension, plafonnée à{" "}
              {plafondNouvellePension} bruts par an. Le cumul plafonné n'en donne aucune. Pour les
              retraites qui commencent à partir du 1er janvier 2027, les règles changent.
            </p>
          </div>
          <p>
            « Je prends ma retraite, je continue à travailler à côté, et ça augmentera ma pension. »
            C'est en partie vrai depuis 2023. La pension déjà obtenue ne bouge pas. En revanche, si
            vous êtes en cumul intégral, votre activité peut vous ouvrir une nouvelle pension, au
            montant limité. En cumul plafonné, vous cotisez sans rien gagner de plus.
          </p>
          <p>
            Prenons un exemple fictif. Un cadre qui approche de l'âge de la retraite veut liquider
            sa pension de régime général tout en gardant une mission de conseil à temps partiel chez
            son ancien employeur. A-t-il intérêt à attendre son taux plein ? Combien peut-il gagner
            en plus de sa pension ? Les cotisations qu'il continuera de payer serviront-elles encore
            à quelque chose, et que faire de l'épargne qu'il a mise de côté ? Nous répondons à ces
            questions dans cet ordre.
          </p>
          <p>
            Le dispositif est légal, encadré et très répandu, mais ses règles sont techniques. Elles
            dépendent du régime de retraite et ont été nettement modifiées par la réforme de 2023.
            Une fois le mécanisme compris, vous saurez quoi demander à votre caisse de retraite ou à
            un conseiller avant de vous décider.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definition">Qu'est-ce que le cumul emploi-retraite ?</a></li>
              <li><a href="#integral-plafonne">Cumul intégral ou cumul plafonné : quelle différence ?</a></li>
              <li><a href="#nouveaux-droits">Le cumul emploi-retraite crée-t-il de nouveaux droits à la retraite ?</a></li>
              <li><a href="#conditions">Quelles conditions pour cumuler emploi et retraite ?</a></li>
              <li><a href="#fiscalite">Le cumul emploi-retraite est-il intéressant fiscalement ?</a></li>
              <li><a href="#epargne">Continuer à épargner pendant le cumul (PER, assurance-vie)</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant de vous décider</a></li>
            </ol>
          </div>

          <p>Les règles diffèrent selon la caisse d'un libéral : voir <Link to="/professions-liberales/cumul-emploi-retraite-liberal">le cumul emploi-retraite d'un libéral</Link>.</p>
          <h2 id="definition">Qu'est-ce que le cumul emploi-retraite ?</h2>
          <p>
            Le cumul emploi-retraite désigne la situation d'un assuré qui perçoit une pension de
            retraite (de base et/ou complémentaire) tout en exerçant une activité professionnelle
            rémunérée, salariée, indépendante ou libérale. Par choix, par nécessité financière ou
            parce qu'une occasion se présente, plusieurs centaines de milliers de retraités en
            France sont concernés chaque année.
          </p>
          <p>
            Le même terme sert souvent à désigner deux situations différentes. Les confondre fausse
            les calculs, puisque les cotisations, les droits et les limites de revenu ne sont pas
            les mêmes :
          </p>
          <ul>
            <li>
              <strong>La poursuite d'activité sans liquidation</strong> : vous continuez de
              travailler sans avoir demandé votre pension. Vous cotisez normalement et vous acquérez
              des droits, comme n'importe quel actif. Il ne s'agit pas encore de cumul
              emploi-retraite, mais c'est souvent l'étape qui le précède. Si vous réduisez votre
              temps de travail pendant cette période, un autre dispositif peut verser une fraction
              de pension dès 60 ans : voir notre
              comparaison{" "}
              <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">
                retraite progressive ou cumul emploi-retraite
              </a>
              .
            </li>
            <li>
              <strong>Le cumul emploi-retraite au sens strict</strong> : vous avez liquidé votre
              pension (demandé et obtenu son versement) et vous reprenez ou poursuivez une
              activité rémunérée après cette date. C'est la situation traitée dans cet article.
            </li>
          </ul>
          <p>
            Une condition commande tout le reste : le cumul emploi-retraite suppose d'avoir liquidé{" "}
            <em>l'ensemble</em> de ses pensions de retraite obligatoires, de base comme
            complémentaires, dans tous les régimes auxquels vous avez cotisé au cours de votre
            carrière. Un ancien salarié devenu indépendant en fin de carrière, par exemple, doit
            liquider à la fois son régime général et son régime de retraite complémentaire des
            indépendants. S'il ne liquide qu'un seul régime et poursuit une activité relevant d'un
            autre, il n'est pas dans les règles du cumul emploi-retraite.
          </p>

          <h2 id="integral-plafonne">Cumul intégral ou cumul plafonné : quelle différence ?</h2>
          <p>
            Tout se joue sur le taux plein. Selon que vous l'avez atteint ou non au moment de
            liquider, vous pouvez gagner autant que vous voulez à côté de votre pension, ou vos
            revenus d'activité sont limités.
          </p>
          <p>
            <strong>Le cumul intégral</strong> s'applique lorsque vous avez atteint le taux plein
            (le taux de calcul maximal de votre pension de base, obtenu soit en réunissant le
            nombre de trimestres requis pour votre génération, soit en atteignant l'âge du taux
            plein automatique) et que vous avez liquidé l'ensemble de vos pensions obligatoires.
            Dans ce cas, en principe, aucune limite de revenu ne s'applique : vous pouvez cumuler
            votre pension et vos revenus d'activité, quel qu'en soit le montant. C'est la situation
            la plus favorable, et la plupart des actifs qui envisagent de reprendre une activité ont
            intérêt à l'attendre. Regardez donc d'abord où vous en êtes du <a href="/guide/surcote-decote-retraite">taux
            plein, de la surcote et de la décote</a>.
          </p>
          <p>
            <strong>Le cumul plafonné</strong> s'applique lorsque vous liquidez votre pension
            avant d'avoir atteint le taux plein (ce qui reste possible dès l'âge légal de départ,
            mais avec une décote). Dans ce cas, le total de vos revenus d'activité et de vos
            pensions ne doit pas dépasser un plafond, qui dépend selon les régimes soit de votre
            dernier salaire d'activité, soit d'un montant de référence de la sécurité sociale. Il
            varie d'un régime à l'autre (général, complémentaire, indépendants, professions
            libérales) et évolue chaque année : demandez à votre caisse celui qui vous concerne. En
            cas de dépassement, c'est la pension qui est réduite, à due proportion du dépassement,
            voire suspendue si l'écart est important.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Condition d'accès</th>
                  <th>Limite de revenu</th>
                  <th>Conséquence en cas de dépassement</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Cumul intégral</td>
                  <td>Taux plein atteint (trimestres ou âge) et liquidation de tous les régimes</td>
                  <td>En principe aucune, à vérifier selon le régime</td>
                  <td>Sans objet</td>
                </tr>
                <tr>
                  <td>Cumul plafonné</td>
                  <td>Liquidation avant le taux plein</td>
                  <td>Plafond dépendant du régime (dernier salaire ou plafond de sécurité sociale),
                  à vérifier auprès de sa caisse</td>
                  <td>Réduction, voire suspension temporaire de la pension</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Faute d'avoir vérifié leur taux plein, certains découvrent après coup qu'ils sont en
            cumul plafonné et voient leur pension amputée le mois suivant la reprise d'activité.
            Vérifiez votre relevé de carrière et votre date de taux plein avant de négocier avec un
            futur employeur ou de choisir un statut d'indépendant : à quelques trimestres près, le
            même projet peut passer du cumul plafonné au cumul intégral.
          </p>

          <h2 id="nouveaux-droits">Le cumul emploi-retraite crée-t-il de nouveaux droits à la retraite ?</h2>
          <p>
            Oui en cumul intégral, non en cumul plafonné. C'est la règle depuis le 1er janvier 2023
            pour les salariés du privé dont la retraite commence avant 2027, selon la{" "}
            <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F13243" target="_blank" rel="noopener noreferrer">fiche
            de service-public.gouv.fr</a> vérifiée le 12 novembre 2026.
          </p>
          <p>
            <strong>En cumul intégral</strong>, votre première pension reste la même, mais votre
            activité vous donne droit à une nouvelle pension auprès de la caisse de base concernée :
          </p>
          <ul>
            <li>elle est calculée sans décote, et sans majoration (pour enfants, par exemple) ;</li>
            <li>elle ne peut pas dépasser {plafondNouvellePension} bruts par an en 2026 ;</li>
            <li>elle ne s'obtient qu'une seule fois auprès d'une même caisse de base ;</li>
            <li>
              si vous reprenez chez votre dernier employeur, il faut attendre au moins{" "}
              {R.delaiMemeEmployeurMois} mois après la retraite pour en bénéficier.
            </li>
          </ul>
          <p>
            Vous pouvez aussi acquérir des droits à la retraite complémentaire Agirc-Arrco. Cette
            nouvelle pension n'est pas automatique : il faut la demander, sur le site Info Retraite.
          </p>
          <p>
            <strong>En cumul plafonné</strong>, la reprise d'activité n'ouvre aucun nouveau droit.
          </p>
          <p>
            <strong>Si votre retraite commence à partir du 1er janvier 2027</strong>, tout dépend de
            votre âge. Entre l'âge légal et {R.ageCumulLibre} ans, vous pouvez gagner jusqu'à{" "}
            {euros(R.seuilCumul2027)} par an ; au-delà, la pension est réduite de la moitié du
            dépassement. À partir de {R.ageCumulLibre} ans, le cumul est libre, et c'est à partir de
            cet âge que l'activité ouvre de nouveaux droits. Notre comparaison{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou
            cumul</a> donne des exemples chiffrés, et notre page sur{" "}
            <a href="/guide/retraite-2027-ce-qui-change">la retraite en 2027</a> reprend les autres changements de l'année.
          </p>
          <p>
            Les fonctionnaires et les professions libérales ont leurs propres règles : demandez à
            votre caisse ce que vos cotisations vous rapporteront.
          </p>
          <div className="note">
            <p>
              Ces informations reflètent l'état du droit tel que nous le comprenons à la date de
              révision de cet article ({HYPOTHESES_MAJ}). Faites-les confirmer avant toute décision,
              notamment si vous relevez d'un régime spécifique (fonction publique, professions
              libérales, régimes spéciaux).
            </p>
          </div>

          <h2 id="conditions">Quelles conditions pour cumuler emploi et retraite ?</h2>
          <p>
            Quelle que soit la forme du cumul, trois conditions doivent toutes être réunies :
          </p>
          <ol>
            <li>
              <strong>Avoir liquidé l'ensemble de ses pensions de retraite obligatoires</strong>,
              de base et complémentaires, dans tous les régimes de retraite auxquels vous avez été
              affilié au cours de votre carrière, sans vous arrêter à celui de votre dernière
              activité.
            </li>
            <li>
              <strong>Respecter un délai de latence en cas de reprise chez le même employeur</strong> :
              lorsque l'on reprend une activité chez son dernier employeur (ou dans le même
              groupe), un délai minimal doit en général être respecté entre la date de liquidation
              et la date de reprise. Ce délai, ses exceptions et les activités qui y échappent
              (activités juridictionnelles, missions ponctuelles de faible ampleur, par exemple)
              sont précisés par votre caisse. Faites valider ce point avant de signer un nouveau
              contrat.
            </li>
            <li>
              <strong>Déclarer la reprise d'activité</strong> à sa caisse de retraite de base et à
              sa caisse complémentaire. Une reprise d'activité non déclarée expose à un rappel de cotisations et, en cas de cumul
              plafonné dépassé sans le savoir, à un indu (une pension versée à tort qu'il faudra
              rembourser).
            </li>
          </ol>
          <p>
            Le taux plein ne conditionne pas l'accès au cumul lui-même, puisqu'on peut cumuler avant
            de l'avoir atteint, en version plafonnée. Il détermine laquelle des deux formes
            s'applique à vous. Avant de fixer une date, calculez donc votre <a href="/guide/surcote-decote-retraite">surcote
            ou votre décote</a>. Et si vous approchez du taux plein sans l'avoir encore atteint,
            regardez aussi le <a href="/guide/combien-coute-rachat-trimestres-retraite">rachat de
            trimestres</a>, qui peut permettre d'accéder plus tôt au cumul intégral.
          </p>
          <p>
            Les indépendants et les professions libérales qui veulent poursuivre ou reprendre une
            activité après la liquidation de leur retraite ont leurs propres règles de calcul de la
            pension de base et leurs dispositifs complémentaires, à vérifier avant de déposer la
            demande. Pour la partie épargne retraite propre à ces statuts, voyez notre guide <a href="/guide/retraite-independants-per-ou-madelin">retraite
            des indépendants : PER ou Madelin</a>.
          </p>

          <h2 id="fiscalite">Le cumul emploi-retraite est-il intéressant fiscalement ?</h2>
          <p>
            Le cumul emploi-retraite n'a pas de régime fiscal particulier. Votre pension et vos
            revenus d'activité sont chacun imposés selon leurs règles habituelles, puis additionnés
            dans votre revenu global et soumis au barème progressif de l'impôt sur le revenu, où
            chaque tranche de revenu supplémentaire est imposée à un taux plus élevé que la
            précédente. Les taux marginaux (le taux appliqué à la dernière tranche de revenu, et non
            à l'ensemble) s'échelonnent en France entre {FISCALITE.tmiOptions[0]} % et{" "}
            {FISCALITE.tmiOptions[FISCALITE.tmiOptions.length - 1]} % selon le niveau de revenu
            total du foyer.
          </p>
          <p>
            Additionner une pension et un salaire peut faire passer une partie de vos revenus dans
            une tranche supérieure à celle que vous connaissiez en activité, ou à celle que vous
            auriez eue à la retraite sans reprendre de travail. Les bornes des tranches évoluent
            chaque année et l'impôt tient compte du nombre de parts fiscales du foyer. Le revenu net
            supplémentaire reste, presque toujours, positif, mais il peut être plus faible que
            prévu, en particulier si votre pension seule vous plaçait déjà dans une tranche
            intermédiaire.
          </p>
          <p>
            Les cotisations sociales restent dues sur les revenus d'activité selon le statut
            (salarié, indépendant, libéral), exactement comme avant la liquidation. En
            cumul plafonné, elles ne vous donnent aucun droit en échange. Avant de reprendre une activité, prenez donc le revenu
            attendu, puis retirez les cotisations sociales et l'impôt calculé à votre taux marginal
            réel. Ce qui reste est ce que la reprise vous rapporte en plus de votre pension seule.
            Nous pouvons faire ce calcul avec vous
            lors d'un <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <h2 id="epargne">Continuer à épargner pendant le cumul (PER, assurance-vie)</h2>
          <p>
            Puisque le cumul procure un revenu d'activité en plus de la pension, peut-on continuer à
            alimenter un PER (plan d'épargne retraite, dont les versements volontaires sont
            déductibles du revenu imposable, dans une certaine limite) pendant cette période ?
          </p>
          <p>
            Oui. Rien n'interdit juridiquement de verser sur un PER après avoir liquidé sa retraite,
            tant que vous percevez un revenu d'activité. La déduction des versements volontaires
            (dans la limite d'un plafond annuel propre à chaque foyer) reste possible tant qu'il
            existe un revenu professionnel sur lequel l'imputer. Elle peut même être plus
            intéressante que d'habitude : si l'addition de votre pension et de votre salaire vous
            fait passer, même partiellement, dans une tranche plus élevée, déduire une partie de ce
            revenu supplémentaire atténue la hausse d'impôt.
          </p>
          <p>
            Pensez en revanche à la sortie. Un PER alimenté pendant un cumul emploi-retraite suit
            les mêmes règles que tout autre PER : sortie en rente, en capital ou en mixte, selon les
            cas, avec une fiscalité qui dépend de la nature des versements (déduits ou non) et de
            leur origine (versements volontaires, épargne salariale, cotisations obligatoires).
            Un versement déduit aujourd'hui sera donc traité autrement, au moment du retrait, qu'un
            versement qui ne l'a pas été. Lisez notre page sur la <a href="/guide/fiscalite-sortie-per">fiscalité
            de sortie du PER</a> avant de verser.
          </p>
          <p>
            L'assurance-vie fonctionne exactement comme avant la liquidation, sans lien avec le
            statut d'activité de son titulaire. Elle sert souvent à loger l'épargne de précaution
            constituée grâce au supplément de revenu, à côté d'un PER déjà alimenté. Pour comparer
            les deux, voyez notre guide <a href="/guide/meilleure-assurance-vie-retraite">quelle
            assurance-vie pour préparer sa retraite</a> et notre page sur la <a href="/strategies/per">stratégie
            PER</a>.
          </p>
          <p>
            Si l'on vous présente une projection de gain sur un PER ou une assurance-vie, regardez
            les hypothèses de rendement sur lesquelles elle repose. Elles ne sont jamais garanties,
            et les performances passées ne préjugent en rien des performances futures. Comparez
            aussi ce que donnerait la même épargne avec un rendement plus faible.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on cumuler emploi et retraite dès l'âge légal de départ ?</h3>
          <p>
            Oui, mais uniquement en version plafonnée si le taux plein n'est pas encore atteint à
            cet âge. Le cumul intégral, sans limite de revenu, suppose d'avoir atteint le taux
            plein, par la durée de cotisation ou par l'âge du taux plein automatique.
          </p>
          <h3>Que se passe-t-il si mes revenus dépassent le plafond du cumul plafonné ?</h3>
          <p>
            Votre pension est réduite à due proportion du dépassement constaté par votre caisse,
            et peut être suspendue si l'écart est important. Le montant exact du plafond dépend du
            régime concerné et doit être vérifié auprès de votre caisse ou sur service-public.fr,
            car il varie selon les cas (dernier salaire d'activité ou plafond de la sécurité
            sociale).
          </p>
          <h3>Dois-je attendre mon taux plein avant de reprendre une activité ?</h3>
          <p>
            Rien ne vous y oblige, mais c'est souvent le plus simple : le taux plein ouvre le cumul
            intégral, sans plafond de revenu à surveiller ni risque de réduction de pension. S'il
            est proche, un rachat de trimestres peut parfois permettre d'y accéder plus tôt.
            Comparez alors son coût avec les revenus d'activité que le plafond vous ferait perdre.
          </p>
          <h3>Le cumul emploi-retraite fonctionne-t-il pareil pour un fonctionnaire ?</h3>
          <p>
            Les grands principes (liquidation préalable, cumul intégral ou plafonné selon le taux
            plein) s'appliquent, mais certaines règles diffèrent selon les régimes de la fonction
            publique. Voir notre guide{" "}
            <a href="/guide/retraite-fonctionnaires-completer">compléter sa retraite de
            fonctionnaire</a> et vérifier son cas précis auprès de sa caisse de retraite (par
            exemple la CNRACL ou le SRE selon le statut).
          </p>
          <h3>Puis-je cumuler ma retraite avec une activité d'indépendant après avoir été salarié ?</h3>
          <p>
            Oui, mais vous devez avoir liquidé l'ensemble de vos pensions obligatoires, y compris
            celle de votre ancien statut de salarié, avant de démarrer cette nouvelle activité en
            cumul. Voir notre guide{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">retraite des indépendants</a>{" "}
            pour la partie épargne propre à ce statut.
          </p>
          <h3>Le cumul emploi-retraite augmente-t-il ma pension une fois que j'arrête définitivement de travailler ?</h3>
          <p>
            La pension déjà obtenue ne change pas. En cumul intégral, vous pouvez toutefois demander
            une nouvelle pension pour l'activité exercée depuis 2023, dans la limite de{" "}
            {plafondNouvellePension} bruts par an. En cumul plafonné, il n'y a rien de plus.
          </p>
          <h3>Puis-je continuer à verser sur mon PER pendant le cumul emploi-retraite ?</h3>
          <p>
            Oui. L'avantage fiscal de la déduction des versements volontaires reste actif tant que
            vous percevez un revenu d'activité imposable, y compris pendant une période de cumul
            emploi-retraite. Réfléchissez surtout à la façon dont vous sortirez l'argent du PER.
          </p>

          <h2 id="synthese">Avant de vous décider</h2>
          <p>
            Jugez le cumul sur le complément de revenu net qu'il vous procure tout de suite, taxé au
            barème progressif comme n'importe quel autre revenu. Si ce complément suffit à justifier
            la reprise d'activité, le projet tient. S'il ne tient que grâce à une nouvelle pension
            espérée plus tard, refaites le calcul : elle est plafonnée à {plafondNouvellePension}{" "}
            bruts par an, et réservée au cumul intégral.
          </p>
          <p>
            Regardez ensuite votre situation vis-à-vis du taux plein au moment de la liquidation,
            puisqu'elle décide de la forme du cumul (intégral ou plafonné). Une fois la décision
            prise, il reste à savoir où placer le surplus de revenu et comment utiliser l'épargne
            déjà constituée. Nos pages sur la <a href="/strategies/per">stratégie PER</a> et sur la{" "}
            <a href="/strategies/decumulation">décumulation</a> (la phase où l'épargne accumulée
            devient un revenu régulier) traitent ces deux sujets.
          </p>
          <p>
            Reprenons le cadre du début. S'il liquide avant son taux plein, il sera en cumul
            plafonné : ses revenus de mission et ses pensions, additionnés, ne devront pas dépasser
            le plafond de son régime. S'il attend le taux plein, cette limite disparaît en principe.
            Dans les deux cas, il doit liquider toutes ses pensions obligatoires, respecter le délai
            prévu pour une reprise chez son ancien employeur et déclarer sa mission à ses caisses.
            Il demandera à sa caisse ce que deviennent ses cotisations, et le revenu de sa mission
            s'ajoutera à sa pension pour le calcul de l'impôt. Il pourra en déduire une
            partie en versant sur un PER.
          </p>
          <p>
            Trois documents permettent de trancher : votre
            relevé de carrière, une simulation de pension par votre caisse et le calcul du revenu
            net réel, une fois cotisations et impôt déduits. Nous les passons en revue avec vous
            lors d'un <a href="/bilan-retraite">bilan retraite gratuit</a>.
          </p>
          <div className="note">
            <p>
              Cet article décrit des mécanismes généraux du cumul emploi-retraite, encadrés par le
              Code de la sécurité sociale et récemment modifiés par la réforme des retraites de
              2023. Il ne constitue pas un conseil personnalisé et ne remplace pas une vérification
              auprès de service-public.fr, de l'Assurance retraite (info-retraite.fr) ou de votre
              caisse de retraite, seules habilitées à confirmer votre situation individuelle. Les
              informations réglementaires sont données à la date de révision de cet article
              ({HYPOTHESES_MAJ}) et sont susceptibles d'évoluer.
            </p>
          </div>
          <p>
            À lire aussi : le <a href="/retraite-par-capitalisation">panorama de la retraite par
            capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour
            tester vos propres hypothèses et l'<a href="/salaries">espace salariés</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Vous envisagez un cumul emploi-retraite ? Faites vérifier votre situation avant de décider"
        button="Demander mon bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
