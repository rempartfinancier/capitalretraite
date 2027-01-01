import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { TRANSMISSION, HYPOTHESES_MAJ, euros } from "../components/hypotheses.js";

// Abattement cumulé donation (un parent, un enfant) sur deux générations de
// renouvellement, pour situer un ordre de grandeur sur trente ans.
const abattementDonationDeuxCycles = TRANSMISSION.abattementDonationParEnfant * 2;

// Abattement cumulé assurance-vie pour un couple de parents vers un même
// enfant (deux contrats, un par parent, versements avant 70 ans).
const abattementAvDeuxParents = TRANSMISSION.abattementSuccessionAvParBeneficiaire * 2;

export default function GuideDonationOuAssuranceVie() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Transmission</span>
          <h1>Donation ou assurance-vie : comment transmettre à ses enfants ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> pour aider un enfant maintenant, faites une donation.
              Elle ouvre un abattement de {euros(TRANSMISSION.abattementDonationParEnfant)}{" "}
              par parent et par enfant, renouvelable tous les{" "}
              {TRANSMISSION.renouvellementDonationAnnees} ans, mais l'argent ou le bien donné ne
              vous appartient plus. Pour transmettre plus tard en gardant votre épargne sous la
              main, l'assurance-vie est mieux adaptée : abattement de{" "}
              {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire pour les
              versements effectués avant 70 ans, capital hors succession et clause bénéficiaire
              modifiable jusqu'au décès. Les deux abattements peuvent en général se cumuler.
            </p>
          </div>

          <p>
            Faut-il aider ses enfants tout de suite avec une donation, ou ouvrir une assurance-vie
            à leur profit ? Les deux permettent de faire passer un capital à la génération suivante
            en dehors, ou en marge, du droit commun des successions. Mais ils ne prennent pas
            effet au même moment, et l'un des deux seulement permet de changer d'avis.
          </p>
          <p>
            Une donation est un acte civil : elle transfère la propriété d'un bien ou d'une somme
            d'argent de votre vivant, et ce transfert est en principe définitif. Avec une
            assurance-vie, l'épargne reste à vous tant que vous êtes en vie. Elle n'est transmise
            qu'à votre décès, aux personnes désignées dans la clause bénéficiaire, que vous pouvez
            modifier autant de fois que vous le souhaitez d'ici là.
          </p>
          <p>
            Ce guide compare les règles des deux solutions, explique comment cumuler leurs
            abattements et donne des repères pour répartir. Pour la mise en œuvre, l'aide d'un
            notaire ou d'un conseiller reste indispensable : une donation mal préparée ne se
            rattrape pas.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#deux-logiques">Ce qui distingue une donation d'une assurance-vie</a></li>
              <li><a href="#donation">La donation : {euros(TRANSMISSION.abattementDonationParEnfant)} d'abattement tous les {TRANSMISSION.renouvellementDonationAnnees} ans, sans retour possible</a></li>
              <li><a href="#assurance-vie">L'assurance-vie : hors succession et modifiable jusqu'au décès</a></li>
              <li><a href="#cumul">Peut-on cumuler les deux abattements ?</a></li>
              <li><a href="#tableau">Le comparatif donation / assurance-vie en un tableau</a></li>
              <li><a href="#dosage">Comment répartir entre les deux</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant de donner ou de verser</a></li>
            </ol>
          </div>

          <h2 id="deux-logiques">Ce qui distingue une donation d'une assurance-vie</h2>
          <p>
            La donation relève du droit
            civil. C'est un contrat entre le donateur (celui qui donne) et le donataire (celui qui
            reçoit), qui doit en principe l'accepter. La propriété du bien ou de la somme change
            immédiatement de mains. L'acte se passe devant notaire ou, selon la nature du bien,
            par un simple don manuel. Ensuite, le donateur ne
            peut plus reprendre ce qu'il a donné, sauf exceptions très encadrées par la loi (comme
            l'ingratitude du donataire ou certaines clauses de retour).
          </p>
          <p>
            L'assurance-vie relève du droit des assurances et du droit des contrats. Le
            souscripteur (celui qui ouvre et alimente le contrat) garde la main sur
            son épargne de son vivant : il peut retirer son argent, changer de supports et
            modifier à tout moment la clause bénéficiaire, qui désigne qui recevra le capital au
            décès. Il n'a pas à en informer les bénéficiaires, ni à se justifier auprès d'eux. Le
            capital ne leur revient qu'à son décès, en
            dehors du cadre classique de la succession et avec une fiscalité qui lui est propre.
          </p>
          <p>
            La donation sert donc à aider maintenant : financer des études, un
            premier achat immobilier, un projet professionnel. Le donateur s'appauvrit d'autant,
            tout de suite, et cet argent ne l'aidera plus à financer sa propre retraite. L'assurance-vie convient à celui qui veut continuer à épargner, garder
            son argent disponible et préparer la transmission en même temps. Pour savoir combien vous pouvez donner sans manquer plus tard, lisez{" "}
            <a href="/guide/aider-ses-enfants-sans-abimer-sa-retraite">aider ses enfants sans abîmer sa retraite</a>.
          </p>

          <h2 id="donation">La donation : {euros(TRANSMISSION.abattementDonationParEnfant)} d'abattement tous les {TRANSMISSION.renouvellementDonationAnnees} ans, sans retour possible</h2>
          <p>
            Chaque parent peut donner
            jusqu'à {euros(TRANSMISSION.abattementDonationParEnfant)} à chacun de ses enfants sans
            aucun droit de donation à payer. Ce montant se compte par parent et par enfant : un
            couple avec deux enfants dispose ainsi, en théorie, de quatre abattements distincts
            (chaque parent vers chaque enfant). Au-delà de l'abattement, la donation reste
            possible, mais elle est soumise
            au barème progressif des droits de donation en ligne directe.
          </p>
          <p>
            On l'ignore souvent, mais cet abattement se reconstitue intégralement tous les{" "}
            {TRANSMISSION.renouvellementDonationAnnees} ans. Un parent qui donne{" "}
            {euros(TRANSMISSION.abattementDonationParEnfant)} à son enfant aujourd'hui pourra, une
            fois ce délai écoulé, lui donner à nouveau jusqu'à{" "}
            {euros(TRANSMISSION.abattementDonationParEnfant)} en franchise de droits. Sur deux
            cycles, cela représente un potentiel cumulé de l'ordre de{" "}
            {euros(abattementDonationDeuxCycles)} par parent et par enfant. Plus vous commencez
            tôt, plus vous avez de chances de pouvoir renouveler l'opération avant
            l'ouverture de la succession.
          </p>
          <p>
            Le risque, c'est de donner trop. Le bien ou la somme sort définitivement du patrimoine
            du donateur, un principe que le droit résume par
            l'adage « donner et retenir ne vaut ». Un parent dont la situation financière se
            dégrade ensuite ne peut pas revenir en arrière, qu'il s'agisse d'une perte de revenus,
            de dépenses de santé ou d'une fin de vie plus longue et plus coûteuse que prévu. Avant
            tout acte, vérifiez donc que vous n'aurez pas besoin de cet argent plus tard. En cas de
            doute, donnez moins : vous pourrez toujours compléter ensuite, alors que vous ne pourrez
            pas reprendre.
          </p>
          <p>
            Il est possible de donner un bien en conservant certains droits dessus, grâce au
            démembrement de propriété. Il sépare la nue-propriété (le droit de disposer du bien) de
            l'usufruit (le droit d'en percevoir les revenus ou de l'occuper). Pour
            certains actifs, la perte de contrôle est alors moins forte. Le calcul dépend
            notamment du barème de l'usufruit selon l'âge du donateur et de la façon dont il se
            combine avec les abattements de donation. Il se fait au
            cas par cas avec un notaire, et nous ne le détaillons pas ici.
          </p>
          <div className="note">
            <p>
              Don manuel, donation notariée, donation-partage entre plusieurs enfants,
              avec ou sans démembrement : chaque forme répond à des règles précises, qui dépassent
              le cadre de cet article. Seul un notaire peut sécuriser celle qui convient à votre
              famille et à votre patrimoine.
            </p>
          </div>

          <h2 id="assurance-vie">L'assurance-vie : hors succession et modifiable jusqu'au décès</h2>
          <h3>Versements avant 70 ans</h3>
          <p>
            La règle est fixée par l'article 990 I
            du Code général des impôts. Pour les sommes versées sur le contrat avant les 70 ans du
            souscripteur, chaque bénéficiaire désigné profite d'un
            abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} sur les capitaux
            qu'il reçoit au décès. Cet abattement s'ajoute
            aux abattements de droit commun applicables en matière
            de succession. Au-delà, la fraction excédentaire subit une taxation forfaitaire,
            à un taux qui reste, dans la plupart des configurations familiales,
            nettement plus favorable que le barème progressif des droits de succession (20 % jusqu'à un
            seuil de 700 000 € de capital taxable par bénéficiaire, 31,25 % au-delà, selon les
            taux en vigueur à la date de révision de cette page).
          </p>
          <h3>Versements après 70 ans</h3>
          <p>
            L'abattement
            tombe à {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)}, et il est global :
            tous les bénéficiaires du
            contrat se le partagent. Les intérêts et plus-values générés par ces versements échappent en
            revanche aux droits de succession, seul le capital versé étant concerné par cet
            abattement réduit. Pour transmettre, mieux vaut donc généralement verser avant 70 ans.
          </p>
          <h3>Qui contrôle l'argent</h3>
          <p>
            Tant que le
            souscripteur est vivant, l'argent placé sur le contrat lui appartient pleinement. Il peut
            le retirer, changer de supports et revoir la clause
            bénéficiaire à tout moment : ajouter un bénéficiaire, en retirer un, modifier la
            répartition entre plusieurs enfants. Les bénéficiaires pressentis n'ont pas à y
            consentir, ni même à en être informés. Notre page{" "}
            <a href="/strategies/assurance-vie-retraite">l'assurance-vie pour la retraite</a>{" "}
            explique le fonctionnement du contrat dans son ensemble.
          </p>
          <p>
            Le bénéficiaire pressenti, lui, n'a aucune garantie. Un enfant désigné dans la
            clause peut, en principe, en être retiré du jour au lendemain sans recours
            possible de sa part. L'exception : s'il a formellement accepté le
            bénéfice du contrat, son accord devient nécessaire pour modifier la clause. Si vous
            voulez donner à un proche une assurance ferme, la donation convient mieux.
          </p>
          <p>
            Soignez la rédaction de la clause bénéficiaire. Mal rédigée, ou
            jamais mise à jour après un changement de situation familiale, elle peut produire des effets
            très éloignés de ce que vous vouliez. Notre guide sur les{" "}
            <a href="/guide/risques-assurance-vie">risques de l'assurance-vie</a> revient sur ce
            point.
          </p>

          <h2 id="cumul">Peut-on cumuler les deux abattements ?</h2>
          <p>
            Dans les grandes lignes, oui. Donation et assurance-vie
            sont régies par des articles différents du Code général des impôts, et utiliser l'un
            des abattements n'entame pas l'autre. Un même parent peut, en théorie, transmettre à un
            même enfant jusqu'à {euros(TRANSMISSION.abattementDonationParEnfant)} par la donation et
            jusqu'à {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par l'assurance-vie.
            Pour un enfant qui reçoit de ses
            deux parents via deux contrats distincts, l'abattement
            assurance-vie cumulé peut ainsi atteindre {euros(abattementAvDeuxParents)}.
          </p>
          <p>
            Les deux solutions s'utilisent donc bien en parallèle : une donation pour transmettre
            maintenant une somme définie, une assurance-vie pour continuer à faire fructifier un
            capital dont vous gardez la main et qui ne sera transmis qu'au décès. La première est
            définitive dès l'acte. La seconde peut être revue à tout moment, clause bénéficiaire
            comprise, ce qui permet d'attendre de savoir ce dont vous aurez réellement besoin.
          </p>
          <p>
            Attention toutefois à l'abus de droit fiscal. L'administration peut requalifier une
            opération lorsqu'elle estime qu'un contrat d'assurance-vie a été
            souscrit dans le seul but de déguiser une donation. C'est le cas, par exemple, d'un
            versement massif réalisé par une personne très âgée ou gravement malade, sur un
            contrat dont elle ne peut plus, dans les faits, espérer profiter de son vivant. Les
            sommes versées peuvent alors être traitées comme une donation
            indirecte, avec application des droits de donation ou de succession de droit commun.
            Avant de cumuler les deux abattements, faites donc examiner l'opération par un
            professionnel, qui tiendra compte de votre âge, de votre état de santé et de
            l'ensemble de votre patrimoine.
          </p>

          <h2 id="tableau">Le comparatif donation / assurance-vie en un tableau</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Donation</th>
                  <th>Assurance-vie</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Moment du transfert</td>
                  <td>Immédiat, dès l'acte de donation</td>
                  <td>Différé au décès du souscripteur</td>
                </tr>
                <tr>
                  <td>Irrévocabilité</td>
                  <td>Définitive une fois l'acte passé (« donner et retenir ne vaut »)</td>
                  <td>Aucune : clause bénéficiaire modifiable à tout moment du vivant</td>
                </tr>
                <tr>
                  <td>Montant de l'abattement</td>
                  <td>{euros(TRANSMISSION.abattementDonationParEnfant)} par parent et par enfant</td>
                  <td>
                    {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire
                    (versements avant 70 ans) ; {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)}{" "}
                    collectif au-delà (barème en vigueur en {HYPOTHESES_MAJ})
                  </td>
                </tr>
                <tr>
                  <td>Renouvellement de l'abattement</td>
                  <td>Tous les {TRANSMISSION.renouvellementDonationAnnees} ans</td>
                  <td>Non applicable : l'abattement s'apprécie au décès, une seule fois</td>
                </tr>
                <tr>
                  <td>Contrôle conservé par le donateur / souscripteur</td>
                  <td>Aucun après l'acte : le bien quitte définitivement son patrimoine</td>
                  <td>Total de son vivant : retraits, arbitrages, changement de bénéficiaire possibles</td>
                </tr>
                <tr>
                  <td>Consentement du bénéficiaire</td>
                  <td>En principe requis (acceptation de la donation)</td>
                  <td>Aucun : le bénéficiaire n'a pas à être informé de son vivant</td>
                </tr>
                <tr>
                  <td>Utilité principale</td>
                  <td>Aider maintenant (études, achat, projet)</td>
                  <td>Préparer une transmission future tout en gardant l'épargne disponible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Montants et délais en vigueur en {HYPOTHESES_MAJ}. Chaque loi
            de finances peut les modifier : revérifiez-les avant toute décision.
          </p>

          <h2 id="dosage">Comment répartir entre les deux</h2>
          <p>
            Aucune proportion ne vaut pour tout le monde, mais quelques repères aident à décider.
            Pour un projet précis et daté (des études, un premier achat
            immobilier), la donation répond directement au besoin. Il faut que la somme donnée ne
            vous prive pas d'une réserve utile plus tard. Soyez prudent sur ce point : la retraite
            dure de plus en plus longtemps, et le coût d'une éventuelle dépendance est difficile à
            anticiper.
          </p>
          <p>
            Si vous préférez transmettre progressivement en gardant la
            main sur votre épargne, l'assurance-vie est plus souple. Vous pouvez faire face à un
            imprévu et ajuster vos choix quand la famille change. Rien n'empêche de
            combiner les deux dans le temps : une donation ponctuelle à un moment clé
            (installation professionnelle d'un enfant, par exemple), et des versements réguliers sur
            une ou plusieurs assurances-vie en parallèle, avec des bénéficiaires ajustés au fil des
            années.
          </p>
          <h3>Votre enfant a besoin d'argent maintenant</h3>
          <p>
            Donnez, dans la limite de l'abattement si c'est possible, et notez la date : le délai
            de {TRANSMISSION.renouvellementDonationAnnees} ans avant de retrouver un abattement
            complet part de là. Pour une somme d'argent, un don manuel peut suffire selon les cas.
            Pour un bien immobilier, il faut en pratique un acte notarié. Une assurance-vie dont
            il serait bénéficiaire ne l'aidera pas aujourd'hui, puisqu'il ne touchera rien avant
            votre décès.
          </p>
          <h3>Vous avez moins de 70 ans et vos enfants n'ont besoin de rien</h3>
          <p>
            L'assurance-vie passe devant. Les versements effectués avant cet âge profitent de
            l'abattement par bénéficiaire, qui est le plus généreux, et vous pouvez reprendre
            l'argent si vos projets changent. Rien ne presse pour donner, sauf si vous voulez faire
            courir tôt le délai de renouvellement de l'abattement.
          </p>
          <h3>Vous avez plus de 70 ans</h3>
          <p>
            Un contrat garde un intérêt, car les gains des nouveaux versements échappent aux droits
            de succession. L'abattement sur les sommes versées est en revanche bien plus faible et
            partagé entre tous les bénéficiaires. Une donation peut alors prendre le relais, à
            condition de garder de quoi vivre. Évitez surtout les gros versements tardifs quand la
            santé se dégrade, à cause du risque de requalification décrit plus haut.
          </p>
          <h3>Vous voulez transmettre à un petit-enfant, un neveu ou un concubin</h3>
          <p>
            L'assurance-vie est souvent la solution la plus simple. Son abattement est le même quel
            que soit le lien de parenté, alors que le régime de la donation favorise la ligne
            directe.
          </p>
          <h3>Vous avez plusieurs enfants</h3>
          <p>
            Regardez l'ensemble de ce que chacun recevra, donations et contrats compris. La
            donation-partage permet de donner à plusieurs enfants dans un même acte. Dans la clause
            d'une assurance-vie, vous pouvez prévoir des parts inégales, mais des primes
            manifestement excessives peuvent être contestées par les héritiers réservataires.
          </p>
          <h3>Les autres points à examiner</h3>
          <p>
            La bonne répartition change aussi avec le nombre d'enfants, l'écart d'âge entre eux,
            la présence d'un bien immobilier à transmettre, votre situation matrimoniale et le
            risque de mésentente entre héritiers. Comme une donation ne se reprend pas, prenez
            l'avis d'un professionnel avant de décider : un notaire pour l'acte, un conseiller pour
            la vue d'ensemble du patrimoine. Si vous hésitez à vous faire aider plus largement,
            lisez{" "}
            <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">
              faut-il se faire accompagner ou gérer seul sa retraite ?
            </a>
          </p>
          <p>
            Vous pensez plutôt transmettre par un PER ou un logement loué ? Notre guide{" "}
            <a href="/guide/per-ou-immobilier-locatif">
              PER ou immobilier locatif : lequel privilégier pour transmettre ?
            </a>{" "}
            compare ces deux solutions.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Faut-il l'accord de mes enfants pour ouvrir une assurance-vie à leur profit ?</h3>
          <p>
            Non. Vous pouvez désigner un enfant comme bénéficiaire, et modifier
            cette désignation par la suite, sans l'en informer ni recueillir son accord. En principe,
            le bénéficiaire n'acquiert un droit sur le capital qu'au décès du souscripteur, sauf
            s'il a formellement accepté le bénéfice du contrat du vivant de celui-ci.
          </p>
          <h3>Une donation faite il y a plus de {TRANSMISSION.renouvellementDonationAnnees} ans compte-t-elle encore lors de la succession ?</h3>
          <p>
            Non, sous réserve des règles en vigueur au moment des faits : une fois le délai de{" "}
            {TRANSMISSION.renouvellementDonationAnnees} ans écoulé depuis une donation, un nouvel
            abattement de {euros(TRANSMISSION.abattementDonationParEnfant)} redevient disponible entre
            le même donateur et le même donataire, sans tenir compte de la donation antérieure pour le
            calcul des droits.
          </p>
          <h3>Puis-je désigner mes petits-enfants comme bénéficiaires d'une assurance-vie ?</h3>
          <p>
            Oui. Petits-enfants,
            neveux, concubin ou toute autre personne peuvent être désignés dans la clause
            bénéficiaire. L'abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)}{" "}
            s'apprécie par bénéficiaire, quel que soit son lien de parenté avec le souscripteur.
            La donation, elle, est plus favorable en ligne directe.
          </p>
          <h3>Que se passe-t-il si je ne désigne aucun bénéficiaire particulier sur mon assurance-vie ?</h3>
          <p>
            En l'absence de clause bénéficiaire ou si celle-ci est jugée invalide, le capital réintègre
            en principe la succession classique du souscripteur, avec application des droits de
            succession de droit commun et perte de l'abattement dédié à l'assurance-vie. Relisez
            votre clause de temps en temps pour vérifier qu'elle est toujours à jour.
          </p>
          <h3>La donation d'un bien immobilier fonctionne-t-elle comme celle d'une somme d'argent ?</h3>
          <p>
            Les grands principes de l'abattement sont identiques, mais la donation d'un bien
            immobilier implique en pratique un acte notarié. Elle peut aussi s'accompagner de
            mécanismes spécifiques, comme le démembrement de propriété évoqué plus haut, à étudier
            au cas par cas avec un notaire.
          </p>
          <h3>Donner de son vivant est-il toujours plus avantageux fiscalement qu'attendre la succession ?</h3>
          <p>
            Souvent, car l'abattement se renouvelle tous les {TRANSMISSION.renouvellementDonationAnnees}{" "}
            ans, ce qu'une succession unique ne permet pas. Mais votre sécurité financière passe
            avant l'avantage fiscal : ne donnez pas une somme dont vous aurez besoin pour vivre.
          </p>
          <h3>L'assurance-vie permet-elle d'avantager un enfant par rapport à un autre ?</h3>
          <p>
            Oui, la clause peut répartir le capital de façon inégale. Mais si les primes versées
            paraissent manifestement excessives au regard du patrimoine, les règles de réserve
            héréditaire (part minimale garantie à chaque enfant) peuvent être invoquées : un avis
            notarial est utile avant toute répartition inégale.
          </p>

          <h2 id="synthese">Avant de donner ou de verser</h2>
          <p>
            Commencez par estimer ce dont vous aurez besoin pour vivre à la retraite, y compris
            avec des dépenses de santé plus lourdes. Demandez-vous ensuite si un enfant a besoin d'argent
            aujourd'hui. Si oui, ce qui dépasse votre réserve peut être donné, en tenant compte des
            donations déjà faites depuis moins de {TRANSMISSION.renouvellementDonationAnnees} ans,
            qui ont pu entamer l'abattement. Le reste a sa place sur une assurance-vie,
            alimentée de préférence avant 70 ans, avec une clause bénéficiaire relue à chaque
            changement familial.
          </p>
          <p>
            Ne donnez pas une somme importante uniquement pour réduire les droits à payer. L'impôt
            évité profite à vos enfants, alors que le manque éventuel d'argent sera pour vous. À
            l'inverse, si vous avez largement de quoi vivre, tout garder jusqu'au décès fait perdre
            la possibilité d'utiliser plusieurs fois l'abattement sur les donations, et vos enfants
            recevront l'argent plus tard, à un âge où ils en auront peut-être moins l'usage.
          </p>
          <p>
            Pour une opération importante, faites vérifier trois points par un professionnel : le
            risque d'abus de droit fiscal, la rédaction de la clause et l'équilibre
            entre les enfants. Nous pouvons aussi parler de transmission lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>, en partant de vos propres
            besoins de revenus.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et de nature pédagogique ; elle ne constitue pas un conseil
              juridique, fiscal ou notarial personnalisé. Une donation ou un démembrement de
              propriété obéissent à des règles propres à chaque situation familiale et
              patrimoniale : ils doivent
              impérativement être validés avec un notaire avant toute mise en œuvre. Les montants et
              abattements cités sont les barèmes en vigueur en {HYPOTHESES_MAJ}, susceptibles d'évoluer
              à chaque loi de finances. Les supports en unités de compte d'une assurance-vie
              présentent un risque de perte en capital, et les performances passées ne préjugent
              pas des performances futures.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/retraite-par-capitalisation">Retraite par capitalisation : le guide de départ</a></li>
            <li><a href="/simulateur-retraite">Simulateur de retraite</a> pour estimer vos besoins avant de donner</li>
            <li>Selon votre métier : <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a>, <a href="/professions-liberales">professions libérales</a></li>
            <li><a href="/guide/epargne-retraite-en-couple-et-transmission">Épargne retraite en couple et transmission</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Transmettre sans vous priver à la retraite : parlons-en"
        button="Réserver mon bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
