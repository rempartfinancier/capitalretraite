import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { REGIME_GENERAL, ILLUSTRATIF, euros, pct } from "../components/hypotheses.js";

// Pension mensuelle après application d'une décote ou d'une surcote, en
// pourcentage du taux plein — calcul illustratif uniquement.
const pensionAvecCoefficient = (pensionTauxPlein, coefficientPct) =>
  pensionTauxPlein * (1 + coefficientPct / 100);

// Décote maximale possible, en pourcentage de la pension (plafonnée à
// REGIME_GENERAL.decotePlafondTrimestres trimestres).
const decoteMaximalePct =
  REGIME_GENERAL.decoteParTrimestre * REGIME_GENERAL.decotePlafondTrimestres;

export default function GuideSurcoteDecote() {
  // Exemple illustratif : trimestres manquants / trimestres travaillés en plus.
  const trimestresManquantsExemple = 6;
  const trimestresSurcoteExemple = 8;

  const decotePctExemple =
    REGIME_GENERAL.decoteParTrimestre * trimestresManquantsExemple;
  const surcotePctExemple =
    REGIME_GENERAL.surcoteParTrimestre * trimestresSurcoteExemple;

  const pensionAvecDecoteExemple = pensionAvecCoefficient(
    ILLUSTRATIF.pensionMensuelleIllustrative,
    -decotePctExemple
  );
  const pensionAvecSurcoteExemple = pensionAvecCoefficient(
    ILLUSTRATIF.pensionMensuelleIllustrative,
    surcotePctExemple
  );

  const ecartMensuelDecote =
    ILLUSTRATIF.pensionMensuelleIllustrative - pensionAvecDecoteExemple;
  const ecartMensuelSurcote =
    pensionAvecSurcoteExemple - ILLUSTRATIF.pensionMensuelleIllustrative;

  const pensionAvecDecoteMax = pensionAvecCoefficient(
    ILLUSTRATIF.pensionMensuelleIllustrative,
    -decoteMaximalePct
  );
  const ecartMensuelDecoteMax =
    ILLUSTRATIF.pensionMensuelleIllustrative - pensionAvecDecoteMax;

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Calcul de la pension</span>
          <h1>Surcote ou décote à la retraite : comment ça se calcule, et comment l'anticiper ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> la décote réduit votre pension de{" "}
              {pct(REGIME_GENERAL.decoteParTrimestre)} par trimestre manquant par rapport à la
              durée d'assurance requise pour le taux plein, avec un plafond de{" "}
              {REGIME_GENERAL.decotePlafondTrimestres} trimestres (soit {pct(decoteMaximalePct)}{" "}
              de réduction maximale). La surcote fait l'inverse : elle augmente la pension de{" "}
              {pct(REGIME_GENERAL.surcoteParTrimestre)} par trimestre travaillé au-delà du taux
              plein et de l'âge légal, sans plafond. Dans l'exemple de cette page, l'écart entre les
              deux peut atteindre plusieurs centaines d'euros par mois, pendant toute la retraite.
              Vérifiez votre nombre de trimestres plusieurs années avant de partir.
            </p>
          </div>
          <p>
            « Il vous manque sept trimestres pour le taux plein. » On l'apprend souvent en demandant
            son relevé de situation individuelle ou en faisant une simulation sur info-retraite.fr,
            parfois à un ou deux ans du départ souhaité. À ce moment-là, il ne reste plus beaucoup de
            moyens de corriger. Le relevé, lui, se consulte bien avant, et le calcul n'est pas
            compliqué une fois que l'on connaît sa durée d'assurance et son âge de départ.
          </p>
          <p>
            Imaginez quelqu'un qui a commencé à travailler tard et connu une interruption de
            carrière. Il veut partir à 63 ans, alors que sa durée d'assurance ne sera complète qu'à 64
            ans et demi. S'il ne fait rien, sa pension sera calculée avec une décote. À l'inverse,
            une personne qui a validé tous ses trimestres à 62 ans mais choisit de continuer à
            travailler jusqu'à 64 ans verra sa pension majorée par la surcote.
          </p>
          <p>
            La décote est une minoration définitive de la pension, la surcote une majoration
            définitive. Les deux se calculent à l'avance, à partir du relevé de carrière. Nous
            expliquons les règles du régime général, avec un exemple chiffré, puis ce que vous pouvez
            faire si des trimestres vous manquent.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#decote">Qu'est-ce que la décote, et comment se calcule-t-elle ?</a></li>
              <li><a href="#surcote">Qu'est-ce que la surcote, et comment se calcule-t-elle ?</a></li>
              <li><a href="#age-taux-plein">À partir de quel âge la décote disparaît-elle automatiquement ?</a></li>
              <li><a href="#exemple-chiffre">Un exemple chiffré</a></li>
              <li><a href="#eviter-decote">Comment éviter ou limiter la décote ?</a></li>
              <li><a href="#viser-surcote">Faut-il viser la surcote ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Ce que vous pouvez faire dès maintenant</a></li>
            </ol>
          </div>

          <h2 id="decote">Qu'est-ce que la décote, et comment se calcule-t-elle ?</h2>
          <p>
            La décote s'applique quand vous partez à la retraite sans avoir réuni votre durée
            d'assurance (le nombre de trimestres nécessaires pour le taux plein, un chiffre qui
            dépend de votre année de naissance) et avant d'avoir atteint l'âge du taux plein
            automatique. Chaque trimestre manquant réduit alors votre pension de base de{" "}
            {pct(REGIME_GENERAL.decoteParTrimestre)}.
          </p>
          <p>
            La décote est plafonnée : le nombre de trimestres manquants pris
            en compte pour son calcul ne peut pas dépasser{" "}
            {REGIME_GENERAL.decotePlafondTrimestres} trimestres, soit une décote maximale de{" "}
            {pct(decoteMaximalePct)} de la pension de base, même si l'écart réel avec la durée
            requise est supérieur à {REGIME_GENERAL.decotePlafondTrimestres} trimestres.
            Avec {trimestresManquantsExemple} trimestres manquants, par exemple, la réduction est
            de {pct(decotePctExemple)}. Elle s'applique pendant toute la retraite : la pension ne
            remonte pas au taux plein quand vous atteignez, plus tard, l'âge du taux plein
            automatique.
          </p>
          <p>
            La caisse compare deux nombres : les trimestres qui vous manquent pour atteindre la durée
            d'assurance requise, et ceux qui vous séparent de l'âge du taux plein automatique
            (voir plus bas). Elle retient le plus petit des deux, donc le plus favorable pour
            vous. Quelqu'un à qui il manque beaucoup de trimestres, mais qui part peu de temps avant
            cet âge, n'est ainsi pénalisé que pour les trimestres qui l'en séparent.
          </p>
          <p>
            Cette décote ne s'applique qu'à la pension de base du régime général. Les régimes
            complémentaires (Agirc-Arrco pour les salariés du privé) ont leurs propres règles de
            minoration, parfois temporaires. Si vous êtes salarié du privé, il faut donc faire deux
            vérifications, une par pension. Le calcul des points et les coefficients de minoration
            sont détaillés dans{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">
              notre guide sur la retraite Agirc-Arrco des cadres
            </a>
            .
          </p>

          <h2 id="surcote">Qu'est-ce que la surcote, et comment se calcule-t-elle ?</h2>
          <p>
            Chaque trimestre cotisé en plus majore votre pension de base
            de {pct(REGIME_GENERAL.surcoteParTrimestre)}, à deux conditions : vous avez dépassé l'âge
            légal de départ, et vous avez déjà tous les trimestres requis pour le taux plein.
            Contrairement à la décote, la surcote n'est pas plafonnée. Elle continue d'augmenter tant
            que vous travaillez dans ces conditions : {trimestresSurcoteExemple} trimestres de plus
            représentent une majoration de {pct(surcotePctExemple)}, acquise elle aussi pour toute la
            retraite.
          </p>
          <p>
            Un trimestre cotisé avant l'âge légal ne donne pas de surcote, même si votre durée
            d'assurance est déjà complète. Il ne suffit donc pas d'avoir beaucoup cotisé. Prenez
            une personne qui a commencé très jeune et validé tous ses trimestres dès 60 ans : elle
            peut gagner plusieurs trimestres de surcote, mais seulement si elle continue au-delà de
            l'âge légal. Une autre, qui n'atteint le taux plein qu'à l'âge légal, commencera à en
            gagner en travaillant après cette date.
          </p>

          <h2 id="age-taux-plein">À partir de quel âge la décote disparaît-elle automatiquement ?</h2>
          <p>
            À {REGIME_GENERAL.ageTauxPleinAutomatique} ans, quel que soit le nombre de trimestres
            validés. C'est l'âge du taux plein automatique, parfois appelé « âge d'annulation de la
            décote ». À partir de là, votre pension de base est calculée au taux plein même s'il vous
            manque des trimestres.
          </p>
          <p>
            Cette règle protège les carrières incomplètes, marquées par des interruptions ou une
            entrée tardive sur le marché du travail. Mais si vous atteignez l'âge légal plus tôt,
            attendre {REGIME_GENERAL.ageTauxPleinAutomatique} ans suppose souvent de continuer à
            travailler, ou de vivre sur autre chose, pendant plusieurs années. Avant de choisir cette
            solution, comparez-la à un départ plus tôt avec une décote, en regardant ce que vous
            toucheriez au total dans chaque cas et de quoi vous vivriez en attendant.
          </p>
          <div className="note">
            <p>
              Cet âge de {REGIME_GENERAL.ageTauxPleinAutomatique} ans, comme les taux de{" "}
              {pct(REGIME_GENERAL.decoteParTrimestre)} et {pct(REGIME_GENERAL.surcoteParTrimestre)}{" "}
              par trimestre, correspond aux règles du régime général telles que publiées par
              service-public.fr et info-retraite.fr. La loi peut les modifier : vérifiez le chiffre
              applicable à votre génération sur votre relevé de situation individuelle ou auprès de
              votre caisse de retraite.
            </p>
          </div>

          <h2 id="exemple-chiffre">Un exemple chiffré</h2>
          <p>
            Nous partons d'une pension fictive de {euros(ILLUSTRATIF.pensionMensuelleIllustrative)}{" "}
            par mois à taux plein, choisie pour rendre le calcul lisible. Pour refaire le calcul avec
            la vôtre, il vous faut votre relevé de carrière et une estimation de votre pension de base
            au taux plein. Appliquez ensuite {pct(REGIME_GENERAL.decoteParTrimestre)} de moins par
            trimestre manquant, ou {pct(REGIME_GENERAL.surcoteParTrimestre)} de plus par trimestre
            travaillé au-delà du taux plein et de l'âge légal.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Trimestres concernés</th>
                  <th>Coefficient appliqué</th>
                  <th>Pension mensuelle</th>
                  <th>Écart mensuel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pension à taux plein (référence)</td>
                  <td>—</td>
                  <td>0 %</td>
                  <td>{euros(ILLUSTRATIF.pensionMensuelleIllustrative)}</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>Avec décote</td>
                  <td>{trimestresManquantsExemple} trimestres manquants</td>
                  <td>-{pct(decotePctExemple)}</td>
                  <td>{euros(pensionAvecDecoteExemple)}</td>
                  <td>-{euros(ecartMensuelDecote)} par mois</td>
                </tr>
                <tr>
                  <td>Avec décote maximale</td>
                  <td>{REGIME_GENERAL.decotePlafondTrimestres} trimestres manquants (plafond)</td>
                  <td>-{pct(decoteMaximalePct)}</td>
                  <td>{euros(pensionAvecDecoteMax)}</td>
                  <td>-{euros(ecartMensuelDecoteMax)} par mois</td>
                </tr>
                <tr>
                  <td>Avec surcote</td>
                  <td>{trimestresSurcoteExemple} trimestres travaillés en plus</td>
                  <td>+{pct(surcotePctExemple)}</td>
                  <td>{euros(pensionAvecSurcoteExemple)}</td>
                  <td>+{euros(ecartMensuelSurcote)} par mois</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Avec {trimestresManquantsExemple} trimestres manquants, la pension
            perd {euros(ecartMensuelDecote)} par mois. Au plafond de la décote, elle en
            perd {euros(ecartMensuelDecoteMax)}. Dans l'autre sens, {trimestresSurcoteExemple}{" "}
            trimestres travaillés après le taux plein
            ajoutent {euros(ecartMensuelSurcote)} par mois. Le tableau ne porte que sur la pension de
            base : la complémentaire s'y ajoute, avec ses propres règles.
          </p>
          <p>
            Entre {trimestresManquantsExemple} trimestres manquants et {trimestresSurcoteExemple}{" "}
            trimestres en plus, l'écart atteint{" "}
            {euros(ecartMensuelDecote + ecartMensuelSurcote)} par mois. Les pourcentages paraissent
            petits, mais cette différence se répète chaque mois, potentiellement pendant vingt à
            trente ans de retraite.
          </p>

          <h2 id="eviter-decote">Comment éviter ou limiter la décote ?</h2>
          <p>
            Vous avez trois solutions, à envisager dans cet ordre.
          </p>
          <p>
            <strong>Vérifier son relevé de carrière tôt.</strong> Demandez votre relevé de situation
            individuelle à 50 ou 55 ans plutôt qu'à 61 ou 62. Vous aurez le temps de faire corriger
            les anomalies (trimestres de stage non reportés, période d'apprentissage mal
            comptabilisée, erreur d'employeur) et de vous organiser sur plusieurs années. Où trouver
            le relevé, quelles périodes contrôler en priorité, comment faire rectifier une anomalie
            sur justificatifs : tout est dans{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">
              notre guide sur la vérification du relevé de carrière
            </a>
            .
          </p>
          <p>
            <strong>Racheter des trimestres manquants.</strong> Le rachat de trimestres (verser
            une somme pour valider des trimestres au titre d'années d'études supérieures ou
            d'années incomplètes) est l'un des rares moyens directs de combler un manque avant le
            départ. Son coût varie fortement selon l'âge au moment du rachat et l'option
            choisie. Notre guide sur{" "}
            <a href="/guide/combien-coute-rachat-trimestres-retraite">le coût du rachat de trimestres</a>{" "}
            montre comment le comparer à la perte de pension que vous évitez.
          </p>
          <p>
            <strong>Décaler la date de départ.</strong> Travailler quelques trimestres de plus
            avant de demander sa pension réduit l'écart à la durée requise, et peut l'annuler. Vous
            n'avez rien à payer, contrairement au rachat, mais vous partez plus tard. La même solution
            sert à sortir d'une décote puis, une fois le taux plein atteint, à obtenir une surcote.
          </p>
          <p>
            On peut combiner les trois. Un rachat partiel et un report de quelques mois peuvent
            suffire à passer d'une décote significative à une pension à taux plein, sans attendre
            l'âge du taux plein automatique.
          </p>

          <h2 id="viser-surcote">Faut-il viser la surcote ?</h2>
          <p>
            Une fois le taux plein atteint, vous pouvez demander votre pension tout de suite ou
            continuer à travailler pour l'augmenter. Le gain se calcule facilement :{" "}
            {pct(REGIME_GENERAL.surcoteParTrimestre)}{" "}
            de plus par trimestre travaillé, sans plafond, à vie. Sur plusieurs années de retraite,
            le total peut devenir important, comme le montre l'exemple plus haut.
          </p>
          <p>
            En face, chaque trimestre travaillé en plus est un trimestre de retraite en moins. Votre
            santé, vos proches et votre envie de profiter de votre temps comptent autant que le
            pourcentage. Regardez aussi ce que vous toucherez pendant ces mois-là : les revenus
            d'activité sont souvent proches de la pension que vous auriez perçue en partant, voire
            supérieurs, mais ils ne supportent ni les mêmes impôts ni les mêmes cotisations.
          </p>
          <p>
            Il existe une autre possibilité : demander sa pension et continuer à travailler. Ce cumul
            emploi-retraite n'est possible sans aucun plafond de revenu qu'après avoir atteint le
            taux plein, c'est-à-dire
            après avoir soit réuni la durée d'assurance requise, soit atteint l'âge du taux plein
            automatique, soit généré de la surcote. Avant le taux plein, il reste possible
            mais plafonné. Voyez notre guide sur{" "}
            <a href="/guide/cumul-emploi-retraite-comment-ca-marche">le cumul emploi-retraite</a>.
            Si vous préférez réduire votre activité avant d'avoir demandé votre retraite, un autre
            dispositif s'applique : notre comparaison{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">
              retraite progressive ou cumul emploi-retraite
            </a>{" "}
            montre ce qui les distingue.
          </p>
          <p>
            Travailler plus longtemps ne rapporte pas forcément plus. Avant de décider, faites le
            calcul avec votre pension de base réelle, le nombre de trimestres que vous êtes prêt à
            ajouter et la durée de retraite que vous envisagez. Plus cette durée est longue, plus la
            surcote a le temps de compenser les mois de pension auxquels vous avez renoncé en
            restant au travail. Si elle est courte, partir dès le taux plein est souvent le choix le
            plus raisonnable. Nous pouvons faire ce calcul avec vous lors
            d'un bilan retraite.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>La décote s'applique-t-elle aussi aux régimes complémentaires (Agirc-Arrco) ?</h3>
          <p>
            Non, pas celle qui est décrite ici. Les régimes complémentaires ont leurs propres règles
            de minoration, parfois temporaires et non définitives. Vérifiez celles de votre caisse
            complémentaire en plus de celles du régime général.
          </p>
          <h3>Peut-on cumuler décote et surcote sur une même carrière ?</h3>
          <p>
            Non. Selon votre durée d'assurance et votre âge au départ, votre pension est minorée,
            majorée, ou ni l'un ni l'autre si vous partez pile au taux plein, sans trimestre
            supplémentaire. Le calcul se fait une fois, sur votre situation à la date où la pension
            est liquidée.
          </p>
          <h3>La décote et la surcote s'appliquent-elles au montant brut ou net de la pension ?</h3>
          <p>
            Les coefficients de décote et de surcote s'appliquent au calcul de la pension de base
            avant les prélèvements sociaux (CSG, CRDS) qui interviennent ensuite sur le montant
            obtenu, comme sur toute pension de retraite.
          </p>
          <h3>Un trimestre « manquant » racheté efface-t-il totalement la décote correspondante ?</h3>
          <p>
            En principe oui, selon l'option choisie lors du rachat : un trimestre racheté au
            titre du taux compte dans le calcul de la durée d'assurance, ce qui réduit d'autant
            le nombre de trimestres manquants retenus pour la décote. Comparez quand même le prix au
            gain de pension, avec notre guide sur{" "}
            <a href="/guide/combien-coute-rachat-trimestres-retraite">le coût du rachat de trimestres</a>.
          </p>
          <h3>La décote est-elle définitive, ou peut-elle être corrigée après la liquidation ?</h3>
          <p>
            Le coefficient de décote (ou de surcote) est en principe fixé définitivement au
            moment de la liquidation de la pension de base et ne se recalcule pas ensuite, sauf
            cas particuliers de révision liés à une erreur ou à un droit non pris en compte à
            tort. Vérifiez donc votre relevé avant de demander votre pension.
          </p>
          <h3>Les indépendants et les fonctionnaires sont-ils soumis aux mêmes règles de décote et de surcote ?</h3>
          <p>
            Le principe se retrouve dans plusieurs régimes, mais les taux, les plafonds et les âges
            de référence peuvent différer. Les indépendants relèvent, pour leur retraite de base, de
            règles proches du régime général (voir{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">la retraite des indépendants</a>).
            Les fonctionnaires ont un régime distinct, présenté dans notre guide sur{" "}
            <a href="/guide/retraite-fonctionnaires-completer">compléter sa retraite de fonctionnaire</a>.
          </p>
          <h3>À quel âge dois-je commencer à me préoccuper de la décote ou de la surcote ?</h3>
          <p>
            Faites un premier contrôle sérieux entre 50 et 55 ans, ou avant si vous le pouvez. Il vous
            restera le temps de corriger une anomalie, de racheter des trimestres ou de changer votre
            date de départ. À l'approche de l'âge légal, ces possibilités se réduisent.
          </p>

          <h2 id="synthese">Ce que vous pouvez faire dès maintenant</h2>
          <p>
            Téléchargez votre relevé de carrière et comptez vos trimestres. Comparez le total à la
            durée requise pour votre année de naissance, puis à l'âge auquel vous voulez partir. Vous
            saurez alors si vous risquez une décote de {pct(REGIME_GENERAL.decoteParTrimestre)} par
            trimestre manquant, ou si vous pouvez prétendre à une surcote.
          </p>
          <p>
            À 52 ans, vous pouvez
            encore choisir entre racheter, partir un peu plus tard ou accepter une décote que vous
            aurez chiffrée. À 61 ans, une partie de ces possibilités a disparu. Et si vous avez déjà
            le taux plein, rien ne vous oblige à chercher la surcote : partir tout de suite est
            aussi un bon choix si votre pension vous suffit. Vous pouvez également la percevoir tout en
            gardant une activité, grâce au{" "}
            <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</a>.
          </p>
          <p>
            Si elle ne suffit pas, il faut regarder du côté de l'épargne. Le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> donne un premier ordre de
            grandeur de ce que votre pension remplacera, et notre guide explique{" "}
            <a href="/guide/combien-faut-il-epargner-pour-la-retraite">combien épargner pour la retraite</a>.
            La <a href="/retraite-par-capitalisation">retraite par capitalisation</a> est aussi
            présentée par métier : <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>. Tout placement comporte un
            risque de perte en capital et aucun rendement n'est garanti.
          </p>
          <div className="note">
            <p>
              Cette analyse décrit les règles de calcul du régime général telles que publiées par
              service-public.fr et info-retraite.fr ; elle ne constitue pas un conseil
              personnalisé et ne remplace pas un relevé de situation individuelle. Pour un calcul
              sur votre carrière réelle, un{" "}
              <a href="/bilan-retraite">bilan retraite gratuit</a> permet de reprendre votre relevé
              et de chiffrer vos options.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">Âge de départ, trimestres et durée d'assurance</a></li>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension de retraite et son taux de remplacement</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Décote ou surcote : calculons l'effet sur votre pension"
        button="Demander mon bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
