import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  DECUMULATION,
  HYPOTHESES_MAJ,
  RENTE_VIAGERE,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Exemples chiffrés : tout est calculé depuis hypotheses.js ----
const TAUX = DECUMULATION.tauxConversionRente65;
const capitalExemple = RENTE_VIAGERE.capitalIllustratif;
const renteAnnuelleDefaut = (capitalExemple * TAUX.defaut) / 100;
const renteMensuelleDefaut = renteAnnuelleDefaut / 12;
const anneesPourRecupererCapital = 100 / TAUX.defaut; // non actualisé, avant impôt
const infl = RENTE_VIAGERE.tauxInflationIllustratif;
const pouvoirAchat = (annees) => 1 / Math.pow(1 + infl / 100, annees);
const renteEnPouvoirAchat = (annees) => renteAnnuelleDefaut * pouvoirAchat(annees);

export default function GuideInconvenientsRenteViagere() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Rente viagère</span>
          <h1>Rente viagère : les inconvénients à connaître avant de signer</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> convertir un capital en rente viagère, c'est le céder
              définitivement à l'assureur. Vous ne pourrez plus le récupérer, quelle que soit la
              raison, et sans option vos héritiers ne toucheront rien. Le taux de conversion est figé
              le jour de la signature et ne profite pas d'une remontée ultérieure des taux de marché.
              La réversion et les annuités garanties protègent vos proches, mais réduisent la rente.
              En échange, vous recevez un revenu à vie, même si vous vivez bien plus longtemps que
              prévu.
            </p>
          </div>
          <p>
            « Un revenu garanti à vie » : l'argument est vrai, et il fait vendre. Ce qu'il coûte est
            moins souvent expliqué, alors que rien ne se négocie plus une fois la conversion faite.
            Ce guide passe en revue les limites de la rente, que l'argent vienne d'un PER, d'une
            assurance-vie ou d'un capital personnel. Le PER fait l'objet d'une partie à part, car
            notre cabinet a sur ce point une position plus tranchée.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#alienation">Peut-on récupérer l'argent d'une rente viagère ?</a></li>
              <li><a href="#taux-fige">Un taux de conversion figé à la signature</a></li>
              <li><a href="#transmission">Que devient une rente viagère en cas de décès ?</a></li>
              <li><a href="#irreversible">Un montant impossible à ajuster</a></li>
              <li><a href="#comparatif-options">Sans option, avec réversion, avec annuités garanties : que choisir ?</a></li>
              <li><a href="#chiffres">Combien verse une rente viagère ? Un exemple chiffré</a></li>
              <li><a href="#inflation">Une rente non indexée perd-elle de la valeur ?</a></li>
              <li><a href="#longevite">À quoi sert la rente : le risque de vivre longtemps</a></li>
              <li><a href="#fiscalite">Une rente viagère est-elle imposable ?</a></li>
              <li><a href="#per">Le cas particulier du PER</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Rente ou retraits : comment décider ?</a></li>
            </ol>
          </div>

          <h2 id="alienation">Peut-on récupérer l'argent d'une rente viagère ?</h2>
          <p>
            Non. Convertir un capital en rente viagère, c'est l'<strong>aliéner</strong> : vous en
            cédez définitivement la propriété à l'assureur. Dès la conversion, l'argent ne vous
            appartient plus. Un besoin ponctuel, un projet, un changement de situation n'y feront
            rien : aucun mécanisme ne permet de reprendre ce capital. En échange, l'assureur vous
            verse un revenu jusqu'à votre décès. Que vous viviez encore dix ans ou quarante ans, le
            montant périodique ne change pas.
          </p>
          <p>
            C'est l'assureur qui doit cette rente. Ni l'État ni un fonds public ne s'y engagent à sa
            place. Les versements continuent donc tant que l'assureur n'est pas défaillant. Une
            défaillance est rare chez les acteurs établis, mais la « garantie à vie » reste un
            engagement contractuel, qui vaut ce que vaut l'entreprise qui l'a signé.
          </p>

          <h2 id="taux-fige">Un taux de conversion figé à la signature</h2>
          <p>
            Le montant de la rente se calcule à partir d'un <strong>taux de conversion</strong> :
            le pourcentage du capital cédé que l'assureur s'engage à reverser chaque année.
            Il vous dit combien de rente vous touchez par an pour 100 € confiés. À 65 ans, sans option,
            l'ordre de grandeur va de {pct(DECUMULATION.tauxConversionRente65.min)} à{" "}
            {pct(DECUMULATION.tauxConversionRente65.max)} selon les contrats. Cette fourchette
            s'appuie sur les barèmes de conversion des assureurs (hypothèses révisées
            en {HYPOTHESES_MAJ}). Demandez le taux exact de votre contrat, car il diffère d'un
            assureur à l'autre.
          </p>
          <p>
            Trois éléments le déterminent le jour de la conversion :
          </p>
          <ul>
            <li>
              votre âge : plus vous convertissez tard, plus le taux est élevé, car l'assureur
              s'attend à verser moins longtemps ;
            </li>
            <li>
              les tables de mortalité du contrat, c'est-à-dire les statistiques réglementaires de
              durée de vie dont l'assureur se sert pour estimer combien de temps il vous paiera ;
            </li>
            <li>les options choisies, détaillées plus bas.</li>
          </ul>
          <p>
            Ensuite, le taux ne bouge plus de toute la durée de la rente. Si les taux de marché
            remontent nettement dans les années qui suivent, vous n'en profitez pas directement,
            alors qu'un placement resté investi pourrait en bénéficier. Seule exception : une
            revalorisation prévue au contrat, par exemple au titre de la participation aux
            bénéfices, dont l'ampleur n'est pas garantie.
          </p>

          <h2 id="transmission">Que devient une rente viagère en cas de décès ?</h2>
          <p>
            Sans option, elle s'arrête et vos héritiers ne reçoivent rien. Le capital appartient à
            l'assureur depuis la conversion, et il le garde même si vous avez perçu très peu : un
            décès un an après la signature ne donne lieu à aucun remboursement.
          </p>
          <p>
            Deux options permettent de protéger vos proches. Avec la{" "}
            <strong>réversion</strong>, vous désignez un bénéficiaire, le conjoint le plus
            souvent, à qui une part de la rente continuera d'être versée après votre décès. Avec les{" "}
            <strong>annuités garanties</strong>, l'assureur s'engage à verser la rente pendant
            une durée minimale, à vos bénéficiaires si vous décédez avant ce terme. Les deux se
            paient : à capital identique, elles abaissent le taux de conversion de départ, donc la
            rente que vous touchez de votre vivant.
          </p>

          <h2 id="irreversible">Un montant impossible à ajuster</h2>
          <p>
            Vous ne pouvez ni annuler la rente, ni la suspendre, ni en changer le montant : il est
            fixé pour le reste de votre vie. Les retraits programmés fonctionnent à l'inverse. Vous
            gardez votre capital investi et vous en retirez régulièrement une fraction, que vous
            pouvez augmenter, baisser ou suspendre à tout moment, puisque l'argent est toujours à
            vous. Notre page{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">
              rente viagère ou retraits programmés
            </a>{" "}
            compare les deux solutions.
          </p>

          <h2 id="comparatif-options">Sans option, avec réversion, avec annuités garanties : que choisir ?</h2>
          <p>
            Chaque option modifie deux choses : le taux de conversion de départ, donc ce que vous touchez
            de votre vivant, et ce que recevront vos proches ensuite. Votre situation familiale guide
            largement le choix. Si personne ne dépend de vos revenus, la rente sans option est celle qui rapporte le plus
            de votre vivant. Avec un conjoint qui aurait du mal à vivre sans elle, regardez d'abord la
            réversion. Les annuités garanties répondent à une autre crainte, celle d'un décès dans
            les premières années.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Configuration</th>
                  <th>Effet sur le taux de conversion</th>
                  <th>Transmission au décès</th>
                  <th>Pour qui c'est adapté</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Sans option</td>
                  <td>
                    Taux le plus élevé de la fourchette, de l'ordre de{" "}
                    {pct(DECUMULATION.tauxConversionRente65.min)} à{" "}
                    {pct(DECUMULATION.tauxConversionRente65.max)} à 65 ans selon les contrats
                  </td>
                  <td>Rien par défaut : le capital restant est conservé par l'assureur</td>
                  <td>Qui n'a pas de conjoint ou d'héritier à protéger par ce biais, et privilégie le revenu maximal de son vivant</td>
                </tr>
                <tr>
                  <td>Avec réversion</td>
                  <td>Taux abaissé par rapport à la même rente sans option, l'ampleur de la baisse dépendant du taux de réversion choisi et de l'écart d'âge entre les conjoints</td>
                  <td>Une part de la rente continue d'être versée au bénéficiaire désigné jusqu'à son propre décès</td>
                  <td>Qui a un conjoint ou un proche financièrement dépendant à protéger après son décès</td>
                </tr>
                <tr>
                  <td>Avec annuités garanties</td>
                  <td>Taux abaissé également, dans une proportion qui dépend de la durée de garantie retenue</td>
                  <td>La rente continue d'être versée aux bénéficiaires jusqu'au terme de la durée garantie, si le décès survient avant celle-ci</td>
                  <td>Qui veut se prémunir contre le scénario d'un décès précoce, sans viser une protection à vie du bénéficiaire</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Nous ne donnons pas de fourchette pour la réversion et les annuités garanties : leurs
            barèmes varient sensiblement d'un assureur à l'autre et nous n'en connaissons pas de
            relevé unique fiable. Faites chiffrer la même rente avec et sans option pour voir ce que
            chacune vous coûte.
          </p>

          <h2 id="chiffres">Combien verse une rente viagère ? Un exemple chiffré</h2>
          <p>
            Prenons un capital de {euros(capitalExemple)} converti à 65 ans, sans
            option, au taux médian de {pct(TAUX.defaut)} (hypothèse révisée en {HYPOTHESES_MAJ}).
            La rente s'élèverait à environ {euros(renteAnnuelleDefaut)} par
            an, soit {euros(renteMensuelleDefaut)} par mois, avant impôt. Dans la fourchette de{" "}
            {pct(TAUX.min)} à {pct(TAUX.max)}, le même capital donnerait de{" "}
            {euros((capitalExemple * TAUX.min) / 100)} à {euros((capitalExemple * TAUX.max) / 100)}{" "}
            par an. D'une offre à l'autre, l'écart peut donc atteindre plusieurs centaines d'euros par
            an.
          </p>
          <p>
            À ce taux, il faut environ {Math.round(anneesPourRecupererCapital)} ans
            (100 ÷ {pct(TAUX.defaut).replace(" %", "")}) pour que les versements cumulés égalent le
            capital converti, sans tenir compte ni de l'actualisation ni de l'impôt. C'est plus que l'espérance de vie moyenne à 65 ans d'un homme (
            {DECUMULATION.esperanceVie65.hommes} ans) et proche de celle d'une femme (
            {DECUMULATION.esperanceVie65.femmes} ans). Ces moyennes ne disent rien de votre propre
            longévité. La rente fonctionne comme une assurance : elle paie davantage à ceux qui vivent
            longtemps, et moins à ceux qui décèdent tôt. Notre guide sur{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">
              le calcul du montant d'une rente viagère
            </a>{" "}
            détaille ce qui fait varier le taux.
          </p>

          <h2 id="inflation">Une rente non indexée perd-elle de la valeur ?</h2>
          <p>
            Oui, en pouvoir d'achat, si le contrat n'est pas indexé. Avec l'hypothèse d'une inflation
            de {pct(infl)} par an (la cible de la Banque centrale européenne), la rente de {euros(renteAnnuelleDefaut)} de l'exemple précédent
            conserverait, en euros d'aujourd'hui, une valeur d'environ{" "}
            {euros(renteEnPouvoirAchat(RENTE_VIAGERE.horizonsErosion[0]))} par an après{" "}
            {RENTE_VIAGERE.horizonsErosion[0]} ans, {euros(renteEnPouvoirAchat(RENTE_VIAGERE.horizonsErosion[1]))}{" "}
            après {RENTE_VIAGERE.horizonsErosion[1]} ans et{" "}
            {euros(renteEnPouvoirAchat(RENTE_VIAGERE.horizonsErosion[2]))} après{" "}
            {RENTE_VIAGERE.horizonsErosion[2]} ans. L'inflation réelle sera différente, mais toute
            rente à montant fixe subit cette érosion. Une
            indexation contractuelle ou une rente à capital croissant l'atténue, en échange d'un
            montant de départ plus bas. Demandez les deux chiffrages avant de signer.
          </p>

          <h2 id="longevite">À quoi sert la rente : le risque de vivre longtemps</h2>
          <p>
            Tous ces inconvénients paient une protection contre le{" "}
            <strong>risque de longévité</strong>, celui de vivre plus longtemps que votre épargne.
            À 65 ans, un homme a encore {DECUMULATION.esperanceVie65.hommes} ans
            d'espérance de vie en moyenne, une femme {DECUMULATION.esperanceVie65.femmes} ans
            (INSEE, données 2023-2024), et une partie des retraités dépassera largement ces
            moyennes. Si vous prévoyez quinze ans de retraits alors que l'espérance de vie à 65 ans
            en dépasse déjà dix-neuf, vous risquez fort de manquer d'argent.
          </p>
          <p>
            La rente règle ce problème : elle est versée aussi longtemps que vous vivez. Elle ne
            règle que celui-là. Elle ne vous aide pas face à une grosse dépense imprévue, elle ne
            profite pas d'une remontée des taux de marché après la conversion et, sans
            option, elle ne laisse rien à vos héritiers. Ne lui confiez donc que la part de vos
            revenus que vous voulez voir tomber chaque mois quoi qu'il arrive.
          </p>

          <h2 id="fiscalite">Une rente viagère est-elle imposable ?</h2>
          <p>
            Oui, mais la règle dépend de l'origine de la rente. Pour une rente viagère « à titre
            onéreux » (issue d'un capital que l'on a cédé à un assureur), seule une fraction de la
            rente est soumise à l'impôt sur le revenu : de {RENTE_VIAGERE.fractionImposableRvto[0].partImposable} % avant 50 ans à{" "}
            {RENTE_VIAGERE.fractionImposableRvto[3].partImposable} % à partir de 70 ans, fixée une fois pour
            toutes selon l'âge au premier versement. Les prélèvements sociaux s'appliquent sur cette
            même fraction. Le régime d'une rente issue d'un PER est distinct. Notre guide{" "}
            <a href="/guide/fiscalite-rente-viagere-titre-onereux">
              la fiscalité de la rente viagère à titre onéreux
            </a>{" "}
            détaille le calcul avec un exemple ; la rente de PER est abordée dans la page{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a>.
          </p>

          <h2 id="per">Le cas particulier du PER</h2>
          <p>
            Pour un plan d'épargne retraite (PER), la sortie en rente est, selon notre
            cabinet, rarement le choix le plus adapté. Nous lui préférons en général une sortie en
            capital ou une sortie mixte (une partie en capital, une partie en rente).
          </p>
          <p>
            La raison est d'abord fiscale. Les versements volontaires déduits à l'entrée sont
            réintégrés au barème de l'impôt sur le revenu à la sortie, que vous choisissiez la rente
            ou le capital. La rente ne vous évite donc pas cet impôt. Elle vous prive en plus de la
            souplesse du capital : vous ne pouvez plus ajuster le montant perçu, transmettre le solde
            ou puiser dans la somme convertie en cas de besoin. Le calcul est détaillé dans notre
            page <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a>.
          </p>
          <div className="note">
            <p>
              Cet avis ne vaut que pour le PER. Avec une assurance-vie ou un capital personnel, le
              choix entre un revenu sûr et un capital disponible reste ouvert. Notre page{" "}
              <a href="/strategies/decumulation">la décumulation</a> présente l'ordre de
              décaissement que nous recommandons généralement, et notre guide{" "}
              <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>{" "}
              le détaille.
            </p>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on annuler une rente viagère une fois signée ?</h3>
          <p>
            Non. Une fois le contrat de rente mis en place, il n'existe en principe pas de
            procédure pour « annuler » la conversion et récupérer le capital, quelle que soit la
            raison invoquée. Avant de signer, vérifiez les conditions d'information et de renonciation
            prévues par votre contrat et sa notice. Un placement resté investi vous laisse au
            contraire la possibilité de changer d'avis.
          </p>
          <h3>Que devient l'argent si je meurs un an après la conversion ?</h3>
          <p>
            Sans option de protection, l'assureur garde tout et vos héritiers ne reçoivent rien. Avec
            une réversion ou des annuités garanties, une part de la rente ou sa totalité continue
            d'être versée, selon les modalités prévues au contrat. Ces options se choisissent à la
            conversion ; après, il est trop tard.
          </p>
          <h3>Puis-je récupérer mon capital si j'ai besoin d'argent plus tard ?</h3>
          <p>
            Non. Aucun rachat, même partiel, n'est possible après la conversion, que ce soit pour des
            travaux ou pour un problème de santé. Voilà pourquoi nous recommandons généralement de ne
            pas convertir la totalité d'un capital, et de garder une réserve disponible à côté.
          </p>
          <h3>Le montant de la rente peut-il baisser dans le temps ?</h3>
          <p>
            Non, pour une rente classique à montant fixe : la somme déterminée à la conversion ne
            baisse pas et n'augmente pas non plus jusqu'au décès. Son pouvoir d'achat, lui, diminue
            avec l'inflation. Certains contrats prévoient une indexation (une revalorisation annuelle
            fixée à l'avance). Elle n'est pas systématique : posez la question avant de signer.
          </p>
          <h3>La rente viagère est-elle plus intéressante en cas de mauvaise santé ?</h3>
          <p>
            En général, non. L'assureur calcule la rente sur une espérance de vie moyenne, sans
            regarder votre état de santé. Une personne malade obtient donc le même taux de conversion
            qu'une personne en bonne santé, alors qu'elle risque de percevoir la rente moins
            longtemps. Des contrats dits « à espérance de vie réduite » existent, mais ils restent
            marginaux.
          </p>
          <h3>Quel capital faut-il pour une rente viagère de 1 000 € par mois ?</h3>
          <p>
            On inverse la formule : capital = rente annuelle ÷ taux de conversion. Pour
            une rente de {euros(12000)} par an, il faudrait environ{" "}
            {euros((12000 * 100) / TAUX.max)} au taux de {pct(TAUX.max)} et{" "}
            {euros((12000 * 100) / TAUX.min)} au taux de {pct(TAUX.min)}, soit les deux bornes de notre
            fourchette à 65 ans (hypothèses de {HYPOTHESES_MAJ}).
          </p>
          <h3>Rente viagère ou assurance-vie : que choisir ?</h3>
          <p>
            L'assurance-vie laisse le capital disponible et transmissible, la rente le transforme en
            revenu à vie. On peut combiner les deux. Notre comparatif{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">
              rente viagère ou retraits programmés
            </a>{" "}
            donne les chiffres, et notre guide sur les{" "}
            <a href="/guide/rachats-programmes-assurance-vie-retraite">rachats programmés</a>{" "}
            explique comment tirer un revenu régulier de son contrat sans le convertir.
          </p>
          <h3>Une rente viagère est-elle réversible au conjoint ?</h3>
          <p>
            Seulement si l'option de réversion a été choisie à la conversion, avec un taux de
            réversion fixé au contrat. Elle abaisse la rente de départ ; son niveau exact dépend de
            l'assureur et de l'écart d'âge entre les deux personnes.
          </p>
          <h3>Peut-on convertir seulement une partie de son capital en rente ?</h3>
          <p>
            Oui, la sortie mixte (une partie en rente, une partie conservée en capital ou en
            retraits programmés) est possible sur la plupart des contrats et plans, y compris le PER.
            La rente couvre alors les dépenses fixes, et le reste demeure disponible et transmissible.
            Nous recommandons souvent d'étudier ce compromis.
          </p>
          <h3>Qui verse la rente si l'assureur fait faillite ?</h3>
          <p>
            Un mécanisme de garantie des assurés, encadré par le Code des assurances, peut intervenir.
            Il est plafonné par bénéficiaire et n'équivaut pas à une garantie de l'État. Ce cas est
            rare chez les acteurs établis, mais renseignez-vous sur la solidité financière de
            l'assureur avant de lui confier un capital important.
          </p>
          <h3>Existe-t-il un âge minimum ou maximum pour convertir un capital en rente viagère ?</h3>
          <p>
            Il n'y a pas de règle unique : chaque PER ou contrat d'assurance-vie fixe généralement ses
            propres conditions d'âge à la sortie. La conversion a lieu le plus souvent au moment du
            départ à la retraite. Elle est théoriquement possible plus tôt ou plus tard, selon les
            clauses du contrat.
          </p>

          <h2 id="synthese">Rente ou retraits : comment décider ?</h2>
          <p>
            Comparez vos pensions à vos dépenses courantes. Si elles ne les couvrent pas, si vous
            craignez de vivre plus longtemps que votre épargne et si vous ne cherchez pas à
            transmettre ce capital, convertir une partie de la somme peut se défendre. Si vous
            voulez pouvoir puiser dans votre argent ou le laisser à vos enfants, les retraits
            programmés vous conviendront mieux, à condition de surveiller leur rythme.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé. Les
              taux de conversion et données d'espérance de vie cités sont des ordres de grandeur
              en vigueur en {HYPOTHESES_MAJ} ; ils ne préjugent en
              rien des taux ou barèmes qui s'appliqueront à votre conversion.
            </p>
          </div>
          <p>
            À lire ensuite :{" "}
            <a href="/strategies/decumulation">la décumulation, vue d'ensemble</a>,{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois d'un capital</a>,{" "}
            <a href="/guide/capital-necessaire-completer-pension-retraite-65-ans">le capital nécessaire pour compléter sa pension</a>{" "}
            et <a href="/guide/a-quel-age-recuperer-son-capital-retraite">à quel âge récupérer son capital retraite</a>.
          </p>
          <p>
            Le <a href="/simulateur-retraite">simulateur retraite</a> et le{" "}
            <a href="/bilan-retraite">bilan retraite</a> vous aident à chiffrer ce qui manquera à vos
            pensions. Le principe général est exposé dans notre page sur la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>. Les règles
            diffèrent aussi selon votre métier : voir nos pages <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Rente, retraits programmés ou combinaison des deux ?" button="Bilan retraite gratuit (15 min)" />
    </>
  );
}
