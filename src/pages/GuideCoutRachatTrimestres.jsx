import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  REGIME_GENERAL,
  ILLUSTRATIF,
  HYPOTHESES_MAJ,
  V4_RACHAT_TRIMESTRES as RT,
  V4_RACHAT_OU_PER,
  PER_PLAFOND,
  FISCALITE,
  AV_RACHAT,
  euros,
  pct,
} from "../components/hypotheses.js";

// Gain de pension mensuelle illustratif pour un trimestre validé : on part
// d'une pension mensuelle illustrative (ILLUSTRATIF.pensionMensuelleIllustrative)
// et on applique le taux de décote/surcote par trimestre du régime général.
// Purement pédagogique — aucun lien avec un prix de rachat réel.
const gainMensuelIllustratifParTrimestre =
  (ILLUSTRATIF.pensionMensuelleIllustrative * REGIME_GENERAL.decoteParTrimestre) / 100;

// Exemple de coût complet : devis FICTIF repris de V4_RACHAT_OU_PER (aucun tarif réel).
// Salarié au forfait : le rachat se déduit de la rémunération brute, donc avant l'abattement
// de 10 % ; l'économie d'impôt vaut environ versement × 90 % × TMI.
const devisFictif = V4_RACHAT_OU_PER.devisHypothetiqueTotal;
const trimestresFictifs = V4_RACHAT_OU_PER.trimestresRachetesExemple;
const tmiFictive = V4_RACHAT_OU_PER.tmiEntree;
const abattementFrais = PER_PLAFOND.tauxAbattementFraisProfessionnels;
const economieFictive = Math.round(devisFictif * (1 - abattementFrais / 100) * (tmiFictive / 100));
const coutNetFictif = devisFictif - economieFictive;
const gainMensuelFictif = trimestresFictifs * gainMensuelIllustratifParTrimestre;
const pointMortFictif = (coutNetFictif / (gainMensuelFictif * 12)).toLocaleString("fr-FR", {
  maximumFractionDigits: 1,
});

export default function GuideCoutRachatTrimestres() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Le coût que personne ne détaille</span>
          <h1>Combien coûte le rachat de trimestres pour la retraite ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> il n'existe pas de prix fixe pour un trimestre
              racheté (le nom officiel est « versement pour la retraite », parfois encore appelé
              « rachat Fillon » par habitude). Le montant dépend de trois paramètres propres à
              votre situation — l'âge que vous avez au moment de la demande, votre revenu des
              dernières années, et l'option choisie (taux seul, ou taux et durée
              d'assurance) — et il évolue chaque année selon un barème publié par l'administration.
              Seul le simulateur officiel sur{" "}
              <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">
                info-retraite.fr
              </a>{" "}
              ou{" "}
              <a href="https://www.service-public.fr" target="_blank" rel="noopener noreferrer">
                service-public.fr
              </a>{" "}
              peut vous donner un montant réel. Ce que l'on peut en revanche établir sans
              simulateur : vous ne pouvez pas racheter plus de{" "}
              {REGIME_GENERAL.rachatTrimestresPlafond} trimestres au total, et la rentabilité de
              l'opération se juge en comparant ce que vous payez au gain de pension mensuelle que
              vous toucherez ensuite, multiplié par le nombre d'années où vous percevrez cette
              pension.
            </p>
          </div>

          <p>
            « Combien ça va me coûter, racheter mes trimestres manquants ? » C'est la première
            question que pose presque tout le monde en découvrant ce dispositif — et c'est
            précisément la question à laquelle aucun article sérieux ne peut répondre par un
            chiffre unique, malgré ce que laissent parfois entendre certains titres racoleurs en
            ligne. Prenons une situation composite, illustrative, construite à partir de profils
            que nous croisons régulièrement en rendez-vous : un cadre de 58 ans découvre, en
            consultant son relevé de carrière, qu'il lui manque six trimestres pour partir à taux
            plein à 64 ans. Il cherche un prix. Il tombe sur des exemples chiffrés très différents
            les uns des autres, sans comprendre pourquoi le rachat d'un collègue du même âge
            coûterait un montant totalement différent du sien.
          </p>
          <p>
            La réponse tient en une phrase, et elle mérite d'être comprise avant d'aller plus
            loin : le prix d'un trimestre n'est pas un tarif catalogue, c'est le résultat d'un
            calcul actuariel (une évaluation financière qui tient compte de la probabilité et de
            la durée du versement futur d'une pension) mené par la Caisse nationale d'assurance
            vieillesse, individuellement, pour chaque demandeur. Deux personnes du même âge peuvent
            payer des montants très différents parce que leurs revenus, et donc leurs futures
            pensions, ne sont pas les mêmes.
          </p>
          <p>
            Cet article ne vous donnera donc aucun prix en euros — ce serait vous induire en
            erreur, et nous nous l'interdisons. Il vous donnera en revanche ce qu'aucun simulateur
            ne fait à votre place : comprendre le mécanisme, savoir quels facteurs font varier la
            facture, connaître le plafond légal de trimestres rachetables, et disposer d'une
            méthode pour juger, une fois le devis officiel en main, si l'opération est rentable
            pour vous.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definition">Qu'est-ce que le rachat de trimestres (versement pour la retraite) ?</a></li>
              <li><a href="#options">Les deux options de rachat : taux seul, ou taux et durée d'assurance</a></li>
              <li><a href="#facteurs">Qu'est-ce qui fait varier le prix d'un trimestre racheté ?</a></li>
              <li><a href="#plafond">Combien de trimestres peut-on racheter au maximum ?</a></li>
              <li><a href="#rentabilite">Le rachat de trimestres est-il rentable ? La méthode du seuil de rentabilité</a></li>
              <li><a href="#per-ou-rachat">Rachat de trimestres ou épargne sur un PER : lequel privilégier ?</a></li>
              <li><a href="#comment-choisir">Comment choisir entre racheter des trimestres et épargner autrement ?</a></li>
              <li><a href="#meilleur-choix">Quel est le meilleur choix : rachat de trimestres, PER ou assurance-vie ?</a></li>
              <li><a href="#differences">Quelle est la différence entre le rachat de trimestres, le PER et l'assurance-vie ?</a></li>
              <li><a href="#alternatives">Quelles sont les alternatives au rachat de trimestres ?</a></li>
              <li><a href="#passer-a-l-acte">Quelles sont les solutions possibles, et comment passer à l'acte ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
            </ol>
          </div>

          <p>Pour un professionnel libéral, le rachat passe par la caisse de la profession : voir <Link to="/professions-liberales/rachat-trimestres-points-liberaux">racheter des trimestres ou des points</Link>.</p>
          <h2 id="definition">Qu'est-ce que le rachat de trimestres (versement pour la retraite) ?</h2>
          <p>
            Le rachat de trimestres, dont le nom administratif exact est « versement pour la
            retraite » (VPLR), est une démarche volontaire qui consiste à payer une somme d'argent
            à votre régime de retraite de base pour faire valider des trimestres qui, sans ce
            versement, ne compteraient pas — ou compteraient moins — dans le calcul de votre
            pension. On l'appelle encore souvent « rachat Fillon », du nom de la loi de 2003 qui a
            créé ce dispositif ; l'appellation officielle a changé depuis, pas le principe.
          </p>
          <p>
            Deux catégories de périodes peuvent faire l'objet d'un rachat. D'une part, les années
            d'études supérieures validées par un diplôme (dans la limite de 12 trimestres, tous
            régimes confondus). D'autre part, dans certaines conditions, des années
            incomplètes — typiquement des années où vous avez travaillé, mais où le nombre de
            trimestres validés au titre de vos revenus (un trimestre est validé dès qu'un salaire
            plancher a été cotisé, indépendamment du nombre de mois réellement travaillés) est
            resté inférieur à quatre.
          </p>
          <p>
            Le principe reste toujours le même : vous payez aujourd'hui pour combler, plus tard,
            un manque de trimestres qui, sinon, se traduirait par une décote (une réduction
            définitive de votre pension si vous partez avant d'avoir la durée d'assurance requise
            ou l'âge du taux plein automatique) ou par un départ plus tardif que souhaité. Le
            rachat ne rapporte jamais de trimestres « en plus » de ce qui vous manque réellement :
            il ne fait que combler un vide identifié sur votre relevé de carrière.
          </p>
          <p>
            D'où un préalable qui vaut d'être posé avant tout chiffrage : un trimestre absent du
            relevé par erreur de report n'a pas à être racheté, il doit être rétabli sur
            justificatifs — et cette rectification, elle, est gratuite. Contrôler son relevé avant
            d'envisager un versement est donc le premier réflexe, décrit pas à pas dans{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">
              notre guide sur la vérification du relevé de carrière
            </a>
            .
          </p>

          <h2 id="options">Les deux options de rachat : taux seul, ou taux et durée d'assurance</h2>
          <p>
            C'est le premier choix à faire, et il a un impact direct sur le prix : la Caisse
            nationale d'assurance vieillesse propose deux options, qui ne rachètent pas tout à fait
            la même chose.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Option</th>
                  <th>Ce qu'elle améliore</th>
                  <th>Effet concret</th>
                  <th>Coût relatif</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Taux seul</strong></td>
                  <td>Le taux de liquidation de la pension (le pourcentage appliqué à votre salaire annuel moyen)</td>
                  <td>Réduit ou supprime la décote, mais n'augmente pas la durée d'assurance retenue pour proratiser la pension de base</td>
                  <td>Moins coûteuse</td>
                </tr>
                <tr>
                  <td><strong>Taux et durée d'assurance</strong></td>
                  <td>Le taux de liquidation <em>et</em> le nombre de trimestres comptés dans la durée d'assurance totale</td>
                  <td>Augmente aussi la pension de base par la durée d'assurance (proratisation) ; ne permet pas, en revanche, d'ouvrir une retraite anticipée pour carrière longue</td>
                  <td>Plus coûteuse</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Concrètement : si votre seul objectif est d'éviter une décote au régime général sans
            chercher à jouer sur la durée d'assurance globale, l'option « taux seul » suffit et
            coûte moins cher. Si vous visez aussi une pension de base plus élevée grâce à une
            durée d'assurance plus longue, l'option « taux et durée d'assurance » est nécessaire —
            mais elle a un prix plus élevé, car elle achète davantage de droits. Aucune des deux
            n'ajoute de points Agirc-Arrco, et les trimestres rachetés ne sont pas pris en compte
            pour ouvrir le droit à une retraite anticipée (service-public.gouv.fr, F32743). Le simulateur officiel demande de préciser
            l'option choisie avant de calculer un montant : c'est la première décision à
            trancher, avant même de simuler quoi que ce soit.
          </p>

          <h2 id="facteurs">Qu'est-ce qui fait varier le prix d'un trimestre racheté ?</h2>
          <p>
            Voici le cœur du sujet, et la raison pour laquelle aucun article — y compris
            celui-ci — ne peut légitimement vous donner un montant en euros. Le prix est recalculé
            individuellement pour chaque demande, en fonction de trois facteurs principaux.
          </p>
          <ul>
            <li>
              <strong>Votre âge au moment du rachat.</strong> Plus vous rachetez tôt, moins le
              trimestre coûte cher. La logique est actuarielle : racheter à 30 ans revient moins
              cher qu'à 58 ans, parce que la caisse de retraite capitalise implicitement votre
              versement sur une durée plus longue avant de vous verser la pension correspondante.
              C'est souvent l'inverse de l'intuition : on pense au rachat de trimestres en fin de
              carrière, au moment où le manque devient visible sur le relevé, alors que le
              rachat aurait été nettement moins coûteux quinze ou vingt ans plus tôt.
            </li>
            <li>
              <strong>Vos revenus d'activité récents.</strong> Le barème officiel comporte trois tranches, selon que votre revenu moyen est inférieur à 75 % du plafond de la sécurité sociale, compris entre 75 % et 100 %, ou supérieur ; la période retenue vous est précisée par le simulateur et le formulaire. Plus vos
              revenus sont élevés, plus le trimestre racheté est cher — car la future pension que
              ce trimestre contribue à financer sera elle-même plus élevée.
            </li>
            <li>
              <strong>L'option choisie</strong> (taux seul, ou taux et durée d'assurance) — détaillée
              plus haut, elle fait varier le prix pour un même âge et un même revenu.
            </li>
          </ul>
          <p>
            À cela s'ajoute un paramètre collectif : le barème est révisé chaque année par arrêté
            ministériel. Le montant obtenu aujourd'hui pour un trimestre ne sera pas
            nécessairement identique à celui obtenu l'an prochain, pour une situation en apparence
            comparable.
          </p>
          <div className="note">
            <p>
              Conséquence pratique : ignorez tout article, forum ou vidéo qui affiche un prix « au
              trimestre » sans préciser l'âge, le revenu et l'option retenus — ce chiffre ne vous
              concerne pas. La seule démarche fiable consiste à demander une évaluation
              personnalisée sur{" "}
              <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">
                info-retraite.fr
              </a>{" "}
              (espace personnel, rubrique dédiée au rachat de trimestres) ou auprès de votre
              caisse de retraite, en précisant votre situation exacte. Cette évaluation est
              gratuite et sans engagement ; elle seule vaut un montant réel, valable pour l'année
              en cours.
            </p>
          </div>

          <h2 id="plafond">Combien de trimestres peut-on racheter au maximum ?</h2>
          <p>
            C'est l'un des rares chiffres stables du dispositif, fixé par la loi et non par un
            barème annuel : vous pouvez racheter au maximum{" "}
            <strong>{REGIME_GENERAL.rachatTrimestresPlafond} trimestres</strong>, soit l'équivalent
            de trois années, tous régimes d'affiliation confondus. Ce plafond s'applique
            globalement, que vous rachetiez des trimestres d'études, des années incomplètes, ou
            un mélange des deux.
          </p>
          <p>
            Douze trimestres, c'est significatif mais cela reste borné : si votre relevé de
            carrière affiche vingt trimestres manquants pour le taux plein, le rachat ne pourra
            en combler qu'une partie. Les autres devront s'obtenir autrement — en travaillant plus
            longtemps, en jouant sur l'âge de départ, ou en acceptant une décote partielle. C'est
            pourquoi la première étape, avant même de songer au rachat, consiste à obtenir un
            relevé de situation individuelle précis et à identifier l'écart réel entre votre durée
            d'assurance actuelle et celle exigée pour votre génération.
          </p>
          <p>
            Ce plafond de {REGIME_GENERAL.rachatTrimestresPlafond} trimestres est aussi une bonne
            raison de ne pas attendre le dernier moment pour se poser la question : plus l'écart à
            combler est identifié tôt, plus vous avez de marge pour arbitrer entre rachat partiel,
            poursuite d'activité, ou{" "}
            <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</a>{" "}
            si le rachat total ne suffit pas à atteindre le taux plein.
          </p>

          <h2 id="rentabilite">Le rachat de trimestres est-il rentable ? La méthode du seuil de rentabilité</h2>
          <p>
            Une fois le devis officiel obtenu, la vraie question devient : cette somme
            vaut-elle le coup ? La méthode de raisonnement est simple dans son principe, même si
            le montant à y injecter (le prix réel du rachat) ne peut venir que du simulateur
            officiel. Il s'agit de comparer :
          </p>
          <ul>
            <li>ce que vous payez aujourd'hui (le prix du rachat, donné par info-retraite.fr) ;</li>
            <li>
              au gain de pension mensuelle que ce rachat vous procure une fois à la retraite,
              multiplié par le nombre d'années pendant lesquelles vous percevrez cette pension.
            </li>
          </ul>
          <p>
            Le nombre d'années pendant lequel une pension est perçue détermine directement combien
            de temps il faut pour que le gain cumulé dépasse le prix payé — c'est ce qu'on appelle
            le seuil de rentabilité, ou point mort.
          </p>
          <div className="note">
            <p>
              <strong>Avertissement avant les chiffres qui suivent :</strong> l'exemple ci-dessous
              est entièrement illustratif. Il utilise une pension mensuelle hypothétique
              ({euros(ILLUSTRATIF.pensionMensuelleIllustrative)} par mois) et un taux de
              décote/surcote par trimestre issu du barème légal du régime général
              ({pct(REGIME_GENERAL.decoteParTrimestre)} par trimestre manquant ou excédentaire),
              uniquement pour illustrer la méthode de calcul. Il n'a strictement aucun lien avec un
              tarif de rachat réel, qui dépend de votre âge, de votre revenu et de l'option
              choisie, et que seul le simulateur officiel peut établir.
            </p>
          </div>
          <p>
            Reprenons notre cadre fictif de 58 ans, avec une pension de base illustrative de{" "}
            {euros(ILLUSTRATIF.pensionMensuelleIllustrative)} par mois à taux plein. Un trimestre
            manquant qui resterait non racheté entraînerait, dans cet exemple, une décote de{" "}
            {pct(REGIME_GENERAL.decoteParTrimestre)} appliquée à cette pension — soit, à l'inverse,
            un gain d'environ{" "}
            {euros(gainMensuelIllustratifParTrimestre)} par mois si ce trimestre est racheté et
            validé, dans la limite du plafond de {REGIME_GENERAL.decotePlafondTrimestres}{" "}
            trimestres de décote maximale prévu par le régime général. Ce gain mensuel, une fois
            connu, se compare ensuite au prix réel du rachat obtenu via le simulateur : divisez ce
            prix par le gain mensuel pour obtenir, en mois, le délai à partir duquel l'opération
            devient rentable. Si ce délai est très inférieur à votre espérance de perception de la
            pension, l'opération tend à être rentable ; s'il l'approche ou le dépasse, la prudence
            s'impose.
          </p>
          <p>
            Notre analyse : cette logique de seuil de rentabilité doit systématiquement intégrer
            deux nuances. D'abord, la déductibilité fiscale : les sommes versées au titre du
            rachat de trimestres sont déductibles du revenu imposable de l'année du versement,
            ce qui réduit le coût réel pour les foyers fortement imposés — un avantage à intégrer
            au calcul, en parallèle du prix affiché par le simulateur. Ensuite, l'incertitude sur
            la durée de perception : personne ne connaît sa propre espérance de vie, et le
            rachat de trimestres a, de ce point de vue, la nature d'un pari sur la longévité —
            un pari qui devient d'autant plus favorable que la pension est perçue longtemps. Ce
            n'est jamais une certitude absolue, contrairement à ce qu'affichent certains
            comparatifs simplistes.
          </p>

          <h2 id="per-ou-rachat">Rachat de trimestres ou épargne sur un PER : lequel privilégier ?</h2>
          <p>
            La question revient souvent, car les deux dispositifs partagent un point commun : une
            déduction fiscale à l'entrée. Le versement pour la retraite comme les versements
            volontaires sur un{" "}
            <a href="/strategies/per">PER (plan d'épargne retraite)</a> viennent réduire le revenu
            imposable de l'année, dans des plafonds différents. Au-delà de ce point commun, leur
            nature est très différente.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Rachat de trimestres</th>
                  <th>Versements volontaires sur un PER</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Déduction fiscale</td>
                  <td>Oui, du revenu imposable de l'année du versement</td>
                  <td>Oui, dans la limite du plafond annuel de déduction</td>
                </tr>
                <tr>
                  <td>Nature du gain futur</td>
                  <td>
                    Une pension viagère (versée jusqu'au décès) garantie par le régime général,
                    revalorisée selon les règles du régime
                  </td>
                  <td>
                    Un capital ou une rente dont le montant dépend des supports choisis et de leur
                    performance — sans garantie sur les supports en unités de compte
                  </td>
                </tr>
                <tr>
                  <td>Réversibilité</td>
                  <td>
                    Aucune. Un rachat de trimestres est définitif : impossible de se rétracter ou
                    de récupérer la somme versée
                  </td>
                  <td>
                    Relative : les supports peuvent être arbitrés, et l'épargne reste identifiable
                    jusqu'à la liquidation (hors cas de déblocage anticipé)
                  </td>
                </tr>
                <tr>
                  <td>Certitude du gain</td>
                  <td>
                    Élevée sur le principe (le gain de pension est défini par un barème légal
                    stable), mais dépend de la durée de vie effective
                  </td>
                  <td>
                    Variable selon les supports ; les performances passées ne préjugent pas des
                    performances futures
                  </td>
                </tr>
                <tr>
                  <td>Transmission en cas de décès</td>
                  <td>Aucun capital transmis aux héritiers au titre du rachat lui-même</td>
                  <td>
                    Capital transmissible aux bénéficiaires désignés, selon les règles propres au
                    PER (assurantiel ou compte-titres)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Notre analyse : les deux ne sont pas substituables, ils répondent à des besoins
            différents. Le rachat de trimestres a du sens quand l'objectif est précis et daté —
            atteindre le taux plein à un âge donné, éviter une décote identifiée — et que le calcul de seuil de rentabilité, une fois le
            devis officiel obtenu, se révèle favorable compte tenu de votre situation personnelle
            et familiale. Le PER a davantage vocation à constituer un complément de revenu
            disponible et piloté, avec plus de souplesse mais sans la garantie viagère d'une
            pension de régime général. Nombre de situations gagnent d'ailleurs à combiner les
            deux plutôt qu'à choisir l'un contre l'autre — c'est un arbitrage qui mérite d'être
            posé avec un{" "}
            <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">regard extérieur</a>, tant les
            paramètres (âge, carrière, fiscalité, situation familiale) sont propres à chacun. Pour
            les indépendants, la question se pose différemment compte tenu de l'existence du{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">PER ou Madelin</a>, avec ses
            propres règles de déduction.
          </p>

          <h2 id="comment-choisir">Comment choisir entre racheter des trimestres et épargner autrement ?</h2>
          <p>
            Avant de comparer des produits, il faut savoir ce que l'on cherche à acheter. Un rachat
            de trimestres achète une pension plus élevée, versée à vie, ou la possibilité de partir
            plus tôt sans minoration. Une épargne achète un capital dont vous restez maître. Les
            deux répondent rarement au même besoin. Nous examinons les critères dans cet ordre en
            rendez-vous, du plus déterminant au plus secondaire.
          </p>
          <ol>
            <li>
              <strong>Le manque est-il réel ?</strong> Un trimestre oublié sur le relevé se
              rétablit gratuitement sur justificatifs. Un trimestre qui sera de toute façon acquis
              en travaillant jusqu'à la date de départ prévue n'a pas à être payé. Seul l'écart qui
              subsiste à la date de départ visée mérite un chiffrage.
            </li>
            <li>
              <strong>La date de départ est-elle arrêtée ?</strong> Le rachat est définitif. Si
              vous travaillez finalement plus longtemps que prévu, les trimestres rachetés peuvent
              devenir inutiles, et la somme versée ne vous est pas rendue. Plus la date de départ
              est incertaine, plus la prudence s'impose.
            </li>
            <li>
              <strong>Combien d'années faut-il pour rentrer dans ses frais ?</strong> C'est le
              calcul du point mort présenté plus haut, mené sur le coût net d'impôt et non sur le
              montant du devis.
            </li>
            <li>
              <strong>Quelle est votre tranche marginale d'imposition ?</strong> La déduction pèse
              lourd à 30 % et au-delà, peu à 11 %, et rien pour un foyer non imposable. Un rachat
              étalé sur plusieurs années peut répartir la déduction sur plusieurs déclarations.
            </li>
            <li>
              <strong>Qui dépend de vous ?</strong> Le rachat ne laisse aucun capital à vos
              proches. Il peut toutefois relever la pension de réversion du conjoint marié, sous
              les conditions propres à chaque régime (voir{" "}
              <a href="/guide/pension-de-reversion-conditions-demarche">
                les conditions de la pension de réversion
              </a>
              ). Un partenaire de Pacs ou un concubin n'y a pas droit dans les régimes de base.
            </li>
            <li>
              <strong>Que reste-t-il comme épargne disponible après le versement ?</strong> Une
              somme versée à la caisse de retraite ne se récupère pas en cas de coup dur. Le rachat
              ne devrait pas entamer l'épargne de précaution.
            </li>
            <li>
              <strong>Quel est votre état de santé, et quelle longévité observe-t-on dans votre
              famille ?</strong> Personne ne connaît la durée de sa retraite, mais c'est elle qui
              décide de la rentabilité. Ce critère est personnel, et il ne se délègue pas.
            </li>
          </ol>
          <h3>Les vérifications à faire avant de demander un devis</h3>
          <ul>
            <li>Télécharger le relevé de carrière et le contrôler année par année.</li>
            <li>Noter la durée d'assurance exigée pour votre génération et le nombre de trimestres qui manqueront à la date de départ visée.</li>
            <li>Vérifier l'âge : la demande est ouverte à partir de {RT.ageMinEtudesEtIncompletes} ans et avant {RT.ageMaxRachat} ans, tant qu'aucune pension n'a été demandée.</li>
            <li>Vérifier que les périodes visées sont rachetables (études supérieures validées par un diplôme, années incomplètes) et que chaque année ne dépasse pas {RT.trimestresMaxParAnneeCivile} trimestres au total.</li>
            <li>Relever la tranche marginale d'imposition sur le dernier avis d'impôt.</li>
            <li>Demander l'évaluation pour les deux options, afin de comparer deux prix et deux gains.</li>
          </ul>
          <h3>Les pièges que nous rencontrons le plus souvent</h3>
          <ul>
            <li>
              <strong>Racheter pour une carrière longue.</strong> Les trimestres rachetés au titre
              des études ou des années incomplètes ne comptent pas pour ouvrir une{" "}
              <a href="/guide/retraite-anticipee-carriere-longue-conditions">
                retraite anticipée pour carrière longue
              </a>
              . C'est l'erreur la plus coûteuse, parce qu'elle ne se découvre qu'au moment du
              départ.
            </li>
            <li>
              <strong>Racheter plus que le manque.</strong> Un trimestre au-delà de la durée exigée
              n'apporte rien au taux, et un trimestre racheté n'ouvre pas droit à la surcote.
            </li>
            <li>
              <strong>Raisonner sur le prix affiché.</strong> Le montant du devis n'est ni le coût
              net d'impôt, ni le coût total en cas d'étalement, puisque les échéances étalées sont
              majorées.
            </li>
            <li>
              <strong>Oublier que la pension est imposable.</strong> Le supplément de pension
              obtenu supporte l'impôt sur le revenu et les prélèvements sociaux applicables aux
              retraites. Le gain net est inférieur au gain brut.
            </li>
            <li>
              <strong>Attendre la dernière année.</strong> Le barème augmente avec l'âge, et un
              dossier déposé trop tard laisse peu de temps pour comparer.
            </li>
          </ul>

          <h2 id="meilleur-choix">Quel est le meilleur choix : rachat de trimestres, PER ou assurance-vie ?</h2>
          <p>
            Il n'y a pas de meilleur choix dans l'absolu, et un classement général serait
            trompeur. Le résultat dépend de quatre données : le nombre de trimestres manquants,
            le temps qui vous sépare du départ, votre tranche d'imposition et ce que vous voulez
            laisser à vos proches. Les profils qui suivent sont des cas d'école, construits pour
            montrer le raisonnement. Ils ne décrivent aucun client réel et ne valent pas
            recommandation.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Profil type</th>
                  <th>Piste à étudier en premier</th>
                  <th>Raison</th>
                  <th>Point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Salarié de 58 à 62 ans, quelques trimestres manquants, date de départ arrêtée, imposé à 30 % ou plus</td>
                  <td>Rachat de trimestres, option « taux seul »</td>
                  <td>Le manque est précis, la déduction est forte et la décote évitée s'applique à toute la retraite</td>
                  <td>Vérifier le point mort sur le coût net et la solidité de la date de départ</td>
                </tr>
                <tr>
                  <td>Actif de 35 à 45 ans, années d'études non validées, départ lointain</td>
                  <td>Épargne de long terme (PER ou assurance-vie)</td>
                  <td>Les règles de retraite peuvent encore changer plusieurs fois, et une épargne reste adaptable</td>
                  <td>Le rachat coûte moins cher à cet âge : demander tout de même une évaluation pour comparer</td>
                </tr>
                <tr>
                  <td>Personne qui prévoit de travailler jusqu'à l'âge du taux plein automatique ({REGIME_GENERAL.ageTauxPleinAutomatique} ans)</td>
                  <td>Aucun rachat « taux seul »</td>
                  <td>La décote disparaît d'elle-même à cet âge</td>
                  <td>L'option « taux et durée » peut garder un intérêt si la pension est proratisée</td>
                </tr>
                <tr>
                  <td>Foyer peu ou pas imposé</td>
                  <td>Assurance-vie, ou rachat si le point mort reste court</td>
                  <td>La déduction du rachat comme celle du PER apportent peu</td>
                  <td>Comparer sur le coût brut, sans compter sur l'avantage fiscal</td>
                </tr>
                <tr>
                  <td>Personne dont l'objectif premier est de transmettre un capital</td>
                  <td>Assurance-vie</td>
                  <td>Le rachat de trimestres ne laisse aucun capital</td>
                  <td>Une pension plus élevée profite aussi au conjoint marié par la réversion</td>
                </tr>
                <tr>
                  <td>Plus de {REGIME_GENERAL.rachatTrimestresPlafond} trimestres manquants</td>
                  <td>Combinaison : rachat partiel, épargne et date de départ ajustée</td>
                  <td>Le plafond légal empêche de tout combler</td>
                  <td>Chiffrer la décote résiduelle avant de payer quoi que ce soit</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour départager deux pistes, nous retenons toujours les mêmes critères : le coût net
            d'impôt, la durée nécessaire pour récupérer la mise, la part de l'effort que vous
            pouvez reprendre en cas de besoin, le degré de certitude du résultat et ce qui revient
            à vos proches. Le rachat l'emporte sur la certitude et sur la durée, puisque la pension
            est versée à vie. L'épargne l'emporte sur la souplesse et sur la transmission. Aucun
            contrat d'épargne ne valide de trimestres, et aucun rachat ne constitue un capital.
            Pour le choix du contrat lui-même, voir{" "}
            <a href="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</a> et{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">
              quelle assurance-vie choisir pour la retraite
            </a>
            .
          </p>

          <h2 id="differences">Quelle est la différence entre le rachat de trimestres, le PER et l'assurance-vie ?</h2>
          <p>
            Le tableau de la section précédente opposait le rachat au seul PER. Celui-ci ajoute
            l'assurance-vie et porte sur les points pratiques : qui reçoit l'argent, quand il
            redevient disponible, ce qu'il coûte et ce que l'on peut encore changer après coup.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Rachat de trimestres</th>
                  <th>PER individuel</th>
                  <th>Assurance-vie</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>À qui verse-t-on ?</td>
                  <td>À la caisse de retraite de base</td>
                  <td>À un assureur ou à un gestionnaire d'actifs</td>
                  <td>À un assureur</td>
                </tr>
                <tr>
                  <td>Ce que l'on obtient</td>
                  <td>Des trimestres, donc une pension plus élevée ou un départ plus tôt à taux plein</td>
                  <td>Un capital, une rente ou les deux à la retraite</td>
                  <td>Un capital disponible, des retraits libres ou une rente</td>
                </tr>
                <tr>
                  <td>Disponibilité de l'argent</td>
                  <td>Aucune : la somme est définitivement acquise au régime</td>
                  <td>Bloqué jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi (dont l'achat de la résidence principale)</td>
                  <td>Disponible à tout moment par rachat partiel ou total</td>
                </tr>
                <tr>
                  <td>Avantage fiscal à l'entrée</td>
                  <td>Déduction sans plafond (rémunération brute pour un salarié)</td>
                  <td>Déduction du revenu global dans la limite d'un plafond ({PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité de l'année précédente, avec plancher et plafond)</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Fiscalité à la sortie</td>
                  <td>Le supplément de pension est imposé comme une pension de retraite</td>
                  <td>Le capital issu de versements déduits est imposé au barème, les gains à part ; la rente est imposée comme une pension</td>
                  <td>Seuls les gains sont imposés, avec un abattement annuel après {AV_RACHAT.dureeTauxReduitAnnees} ans ({euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule, {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple imposé en commun)</td>
                </tr>
                <tr>
                  <td>Risque porté</td>
                  <td>Longévité (une retraite courte rend l'opération perdante) et évolution des règles du régime</td>
                  <td>Marchés financiers sur les unités de compte, avec un risque de perte en capital</td>
                  <td>Marchés financiers sur les unités de compte ; le fonds en euros est garanti par l'assureur, souvent brut de frais de gestion</td>
                </tr>
                <tr>
                  <td>Frais</td>
                  <td>Aucuns frais de dossier ni de gestion ; majoration des échéances en cas d'étalement</td>
                  <td>Frais sur versements, de gestion, des supports et d'arbitrage selon le contrat</td>
                  <td>Frais sur versements, de gestion, des supports et d'arbitrage selon le contrat</td>
                </tr>
                <tr>
                  <td>En cas de décès</td>
                  <td>Rien au titre du rachat ; réversion possible pour le conjoint marié</td>
                  <td>Capital transmis aux bénéficiaires selon les règles du PER</td>
                  <td>Capital transmis aux bénéficiaires désignés, avec la fiscalité propre à l'assurance-vie</td>
                </tr>
                <tr>
                  <td>Possibilité de revenir en arrière</td>
                  <td>Aucune après le paiement</td>
                  <td>Renonciation dans les 30 jours pour un PER assurantiel, puis arbitrages et transfert vers un autre PER</td>
                  <td>Renonciation dans les 30 jours, puis arbitrages et rachats</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Deux lignes décident souvent de tout : la disponibilité et la possibilité de revenir
            en arrière. Le rachat est le seul des trois où l'argent ne revient jamais sous forme de
            capital. C'est aussi le seul qui ne dépend ni des marchés ni d'un niveau de frais. Sur
            le détail des deux contrats d'épargne, voir{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">
              notre comparaison du PER et de l'assurance-vie
            </a>{" "}
            et, pour le traitement fiscal du PER au moment de la retraite,{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a>.
          </p>

          <h2 id="alternatives">Quelles sont les alternatives au rachat de trimestres ?</h2>
          <p>
            Le rachat n'est qu'une des façons de traiter un manque de trimestres, et ce n'est pas
            toujours la première à étudier. Les solutions gratuites passent avant les solutions
            payantes.
          </p>
          <ul>
            <li>
              <strong>Faire rectifier le relevé de carrière.</strong> Avantage : c'est gratuit et
              cela peut suffire. Limite : il faut des justificatifs (bulletins de salaire,
              attestations), parfois anciens. La marche à suivre est décrite dans{" "}
              <a href="/guide/reconstitution-de-carriere-demande-justificatifs">
                notre guide de la reconstitution de carrière
              </a>
              .
            </li>
            <li>
              <strong>Faire le compte des trimestres qui ne se rachètent pas mais se
              déclarent.</strong> Majorations pour enfants, service national, chômage indemnisé,
              maladie, périodes à l'étranger : ces trimestres sont validés sans versement
              lorsqu'ils figurent au dossier.
            </li>
            <li>
              <strong>Travailler quelques trimestres de plus.</strong> Avantage : vous validez des
              trimestres, vous acquérez des points de retraite complémentaire et vous percevez un
              salaire. Limite : cela suppose de pouvoir et de vouloir rester en poste.
            </li>
            <li>
              <strong>Passer en retraite progressive.</strong> Vous réduisez votre temps de
              travail, percevez une fraction de votre pension et continuez à valider des
              trimestres. Limite : l'accord de l'employeur et des conditions d'âge et de durée
              d'assurance. Voir{" "}
              <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">
                retraite progressive ou cumul emploi-retraite
              </a>
              .
            </li>
            <li>
              <strong>Accepter une décote partielle.</strong> Avantage : aucun versement, et un
              départ à la date souhaitée. Limite : la minoration est définitive et touche aussi la
              retraite complémentaire. Pour un ou deux trimestres manquants, le calcul mérite
              d'être fait avant d'écarter cette voie.
            </li>
            <li>
              <strong>Compenser par une épargne.</strong> PER, assurance-vie ou plan d'épargne en
              actions ne valident aucun trimestre, mais ils peuvent financer la différence de
              revenu ou les mois qui séparent l'arrêt du travail de la retraite à taux plein.
              Limite : le résultat dépend des versements, de la durée, des frais et des marchés,
              avec un risque de perte en capital sur les supports non garantis. Voir{" "}
              <a href="/guide/meilleure-enveloppe-retraite">
                quelle enveloppe choisir pour la retraite
              </a>
              .
            </li>
            <li>
              <strong>Racheter des points de retraite complémentaire.</strong> Possible auprès de
              l'Agirc-Arrco pour des périodes déjà rachetées au régime général. Limite : c'est un
              second versement, avec son propre barème.
            </li>
          </ul>
          <h3>Dans quels cas vaut-il mieux ne pas racheter ?</h3>
          <ul>
            <li>La date de départ n'est pas arrêtée, ou votre poste est menacé avant cette date.</li>
            <li>Vous visez un départ anticipé pour carrière longue : les trimestres rachetés n'y ouvrent pas droit.</li>
            <li>Vous travaillerez de toute façon jusqu'à {REGIME_GENERAL.ageTauxPleinAutomatique} ans, et seule la décote vous préoccupait.</li>
            <li>Le point mort, calculé sur le coût net, dépasse une durée de retraite que vous jugez raisonnable pour vous.</li>
            <li>Le versement absorberait votre épargne de précaution ou vous obligerait à emprunter.</li>
            <li>Les trimestres manquants figurent peut-être déjà dans votre carrière, et le relevé n'a pas été vérifié.</li>
          </ul>

          <h2 id="passer-a-l-acte">Quelles sont les solutions possibles, et comment passer à l'acte ?</h2>
          <p>
            Le rachat de trimestres ne s'achète pas chez un intermédiaire. Il se demande à la
            caisse de retraite dont vous relevez, et à elle seule. Aucun courtier, aucune banque,
            aucun cabinet ne peut le vendre à sa place, et l'évaluation de la caisse est gratuite.
            Trois types d'acteurs interviennent, chacun dans son rôle.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Acteur</th>
                  <th>Ce qu'il fait</th>
                  <th>Ce qu'il ne fait pas</th>
                  <th>Coût pour vous</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Caisse de retraite de base (Carsat ou Cnav pour les salariés, MSA, caisse de la profession pour les libéraux, service des pensions pour les fonctionnaires)</td>
                  <td>Vérifie les conditions, chiffre le rachat, encaisse le versement, valide les trimestres</td>
                  <td>Ne compare pas le rachat à une épargne et ne tient pas compte de votre patrimoine</td>
                  <td>Gratuit ; vous ne payez que le rachat lui-même</td>
                </tr>
                <tr>
                  <td>Assureurs, banques et courtiers en ligne</td>
                  <td>Proposent des PER et des contrats d'assurance-vie</td>
                  <td>Ne valident aucun trimestre</td>
                  <td>Les frais du contrat, détaillés dans sa notice</td>
                </tr>
                <tr>
                  <td>Conseiller en gestion de patrimoine, courtier ou mandataire en assurance, expert en retraite</td>
                  <td>Relit le relevé, compare les pistes, accompagne la souscription d'un contrat le cas échéant</td>
                  <td>Ne dépose pas la demande de rachat à votre place et ne fixe pas son prix</td>
                  <td>Honoraires, ou rémunération versée par l'assureur sur les contrats souscrits, selon le professionnel : à demander par écrit</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Combien coûte réellement un rachat, une fois tout compté ?</h3>
          <p>
            Le tableau qui suit applique la méthode à un devis inventé pour l'exemple. Le montant
            de {euros(devisFictif)} pour {trimestresFictifs} trimestres est une hypothèse de
            calcul et non un tarif : il ne correspond à aucun barème. La pension de{" "}
            {euros(ILLUSTRATIF.pensionMensuelleIllustrative)} par mois et la tranche à {tmiFictive} %
            sont également des hypothèses. Remplacez-les par votre devis, votre estimation de
            pension et votre tranche.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Exemple fictif</th>
                  <th>Où trouver votre chiffre</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Montant du devis pour {trimestresFictifs} trimestres</td>
                  <td>{euros(devisFictif)} (hypothèse)</td>
                  <td>Évaluation de votre caisse de retraite</td>
                </tr>
                <tr>
                  <td>Frais de dossier</td>
                  <td>0 €</td>
                  <td>Aucuns frais à prévoir auprès de la caisse</td>
                </tr>
                <tr>
                  <td>Majoration en cas d'étalement</td>
                  <td>Non chiffrée ici (paiement comptant supposé)</td>
                  <td>Échéancier joint à la proposition de la caisse</td>
                </tr>
                <tr>
                  <td>Économie d'impôt, salarié au forfait de {abattementFrais} %, tranche à {tmiFictive} %</td>
                  <td>Environ {euros(economieFictive)}</td>
                  <td>Votre avis d'impôt (tranche marginale)</td>
                </tr>
                <tr>
                  <td>Coût net d'impôt</td>
                  <td>Environ {euros(coutNetFictif)}</td>
                  <td>Devis moins économie d'impôt</td>
                </tr>
                <tr>
                  <td>Supplément de pension de base, avant impôt et prélèvements</td>
                  <td>Environ {euros(gainMensuelFictif)} par mois</td>
                  <td>Estimation de pension avec et sans rachat, sur votre compte retraite</td>
                </tr>
                <tr>
                  <td>Durée pour récupérer le coût net</td>
                  <td>Environ {pointMortFictif} ans de retraite</td>
                  <td>Coût net divisé par le supplément annuel</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Cet exemple ne tient compte ni de la revalorisation des pensions, ni de l'impôt sur le
            supplément de pension, ni d'un éventuel effet sur la retraite complémentaire, ni de ce
            qu'aurait rapporté ou perdu la même somme placée ailleurs. Il donne un ordre de
            raisonnement, pas un résultat. La comparaison complète avec un PER, à montant égal,
            figure dans{" "}
            <a href="/guide/rachat-de-trimestres-ou-per-que-choisir">notre guide « rachat de trimestres ou PER »</a>.
          </p>
          <h3>Les étapes, les documents et les délais</h3>
          <ol>
            <li>
              <strong>Contrôler le relevé de carrière</strong> sur votre compte retraite, et faire
              corriger ce qui doit l'être.
            </li>
            <li>
              <strong>Utiliser le simulateur officiel</strong> pour obtenir un premier ordre de
              grandeur, option par option.
            </li>
            <li>
              <strong>Déposer la demande d'évaluation</strong> auprès de la caisse, avec les
              justificatifs : pièce d'identité, diplôme ou attestation de scolarité pour les années
              d'études, justificatifs de revenus demandés par le formulaire, relevé d'identité
              bancaire. La liste exacte figure sur le formulaire de votre caisse.
            </li>
            <li>
              <strong>Attendre la réponse.</strong> Une absence de réponse dans les{" "}
              {RT.delaiReponseCaisseMois} mois qui suivent la réception de la demande vaut rejet ;
              il faut alors relancer la caisse ou contester.
            </li>
            <li>
              <strong>Comparer avant d'accepter.</strong> La proposition chiffrée ne vous engage
              pas tant que vous ne l'avez pas acceptée. C'est à ce moment que le calcul du point
              mort et la comparaison avec une épargne doivent être faits. Le courrier de la caisse
              indique le délai dont vous disposez pour répondre.
            </li>
            <li>
              <strong>Choisir le mode de paiement.</strong> Comptant, ou échelonné sur{" "}
              {RT.echelonnement2a8Trimestres.join(" ou ")} ans de 2 à 8 trimestres, et sur{" "}
              {RT.echelonnement9aPlusTrimestres.join(", ").replace(/, (\d+)$/, " ou $1")} ans à
              partir de 9 trimestres, avec une majoration des échéances étalées.
            </li>
            <li>
              <strong>Conserver les attestations de paiement</strong> pour la déclaration de
              revenus, puis vérifier que les trimestres apparaissent sur le relevé.
            </li>
          </ol>
          <p>
            Sur la renonciation, les règles s'opposent. Un rachat de trimestres payé ne se rétracte
            pas et ne se rembourse pas. Un contrat d'assurance-vie ou un PER assurantiel ouvre un
            délai de renonciation de 30 jours calendaires à compter du moment où vous êtes informé
            de la conclusion du contrat (article L. 132-5-1 du Code des assurances). La prudence
            n'a donc pas le même prix des deux côtés : une erreur sur un contrat se corrige, une
            erreur sur un rachat se conserve. Le détail de la procédure, formulaire par formulaire,
            est décrit dans{" "}
            <a href="/guide/racheter-des-trimestres-demarche-option-deduction">
              notre guide de la démarche de rachat
            </a>
            .
          </p>
          <h3>Où demander un avis avant de vous engager ?</h3>
          <p>
            Votre caisse de retraite répond gratuitement sur les règles et sur le prix ; un
            entretien avec un conseiller de la caisse peut être demandé depuis votre compte
            retraite. Pour la comparaison avec une épargne, il faut quelqu'un qui regarde aussi vos
            impôts, votre patrimoine et votre situation familiale.
          </p>
          <p>
            Précisons notre place. Notre cabinet, EXP Capital, est mandataire d'intermédiaire
            d'assurance (ORIAS n° 25005915). Nous ne vendons pas de rachat de trimestres, et
            personne ne le peut. Nous pouvons en revanche présenter des contrats d'assurance-vie
            et des PER : dans la comparaison « rachat ou épargne », nous sommes donc juge et
            partie, et vous devez le savoir avant de nous écouter. Lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>, nous reprenons avec vous le
            relevé de carrière et le devis de la caisse, nous refaisons le calcul du point mort
            sur votre coût net, et nous vous disons quand le rachat nous paraît préférable à un
            contrat. La décision vous revient, et la demande de rachat se fait directement auprès
            de votre caisse.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Le rachat de trimestres est-il remboursable si je change d'avis ?</h3>
          <p>
            Non. Une fois le versement effectué et les trimestres validés, l'opération est
            définitive. Il n'existe pas de droit de rétractation ni de remboursement, y compris si
            votre situation professionnelle ou personnelle change ensuite. C'est précisément
            pourquoi le calcul de seuil de rentabilité doit être fait avant de payer, jamais après.
          </p>
          <h3>Peut-on payer le rachat de trimestres en plusieurs fois ?</h3>
          <p>
            Un paiement échelonné est possible dans certains cas, sur une durée qui dépend du
            nombre de trimestres rachetés, mais les modalités précises (durée, majoration
            éventuelle en cas d'étalement) doivent être vérifiées directement auprès de votre
            caisse de retraite ou sur info-retraite.fr au moment de la demande, car elles peuvent
            évoluer.
          </p>
          <h3>Le rachat de trimestres d'études coûte-t-il le même prix que le rachat d'années incomplètes ?</h3>
          <p>
            Le mode de calcul du prix repose sur les mêmes facteurs (âge, revenu, option), que le
            trimestre racheté corresponde à une année d'études ou à une année incomplète. En
            revanche, un tarif réduit existe pour le rachat d'années d'études supérieures demandé au plus tard le 31 décembre de l'année des 40 ans, dans la limite d'un nombre de trimestres — un point à
            vérifier explicitement lors de la simulation, car il peut réduire sensiblement le
            montant.
          </p>
          <h3>Le rachat de trimestres améliore-t-il aussi ma retraite complémentaire Agirc-Arrco ?</h3>
          <p>
            Le rachat au régime général n'ajoute aucun point Agirc-Arrco, quelle que soit l'option.
            Il agit indirectement : si les trimestres rachetés vous permettent d'atteindre le taux
            plein au régime de base, la minoration de la complémentaire liée aux trimestres
            manquants ne s'applique plus. Pour des points supplémentaires, un rachat de points
            distinct, réservé aux périodes déjà rachetées au régime général, se demande à
            l'Agirc-Arrco (service-public.gouv.fr, F32743).
          </p>
          <h3>À quel âge faut-il envisager un rachat de trimestres ?</h3>
          <p>
            Il n'y a pas d'âge unique, mais un principe : plus vous rachetez tôt, moins le
            trimestre coûte cher, car le calcul actuariel est plus favorable à distance de la
            retraite. Dans la pratique, la plupart des demandes se concentrent entre 50 et 60 ans,
            au moment où l'écart de trimestres devient visible et où le projet de départ se
            précise — mais rien n'empêche, sur le plan des règles, une demande plus précoce si le
            manque est déjà identifié.
          </p>
          <h3>Le rachat de trimestres évite-t-il automatiquement toute décote ?</h3>
          <p>
            Non, seulement à hauteur des trimestres effectivement rachetés, dans la limite de{" "}
            {REGIME_GENERAL.rachatTrimestresPlafond} trimestres. Si l'écart entre votre durée
            d'assurance et celle exigée dépasse ce plafond, une décote partielle peut subsister
            malgré le rachat maximal. Voir notre guide sur{" "}
            <a href="/guide/surcote-decote-retraite">le calcul de la surcote et de la décote</a>{" "}
            pour le détail du mécanisme.
          </p>
          <h3>Un fonctionnaire peut-il aussi racheter des trimestres ?</h3>
          <p>
            Oui, un dispositif de rachat existe également dans la fonction publique, avec ses
            propres règles de calcul et sa propre caisse de gestion (la CNRACL notamment). Les
            grands principes — âge, revenu, option, plafond de trimestres — restent comparables,
            mais les montants et certaines conditions diffèrent du régime général des salariés du
            privé. Voir notre guide dédié à{" "}
            <a href="/guide/retraite-fonctionnaires-completer">la retraite des fonctionnaires</a>.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Reprenons le fil. Le rachat de trimestres n'a pas de prix universel, et c'est
            précisément ce qui en fait un sujet mal traité en ligne : on cherche un tarif, on ne
            trouve que des exemples qui ne correspondent jamais tout à fait à sa propre situation.
            Ce que l'on peut établir sans simulateur, en revanche, structure déjà une bonne partie
            de la décision : le prix dépend de l'âge, du revenu et de l'option choisie ; le
            plafond légal est de {REGIME_GENERAL.rachatTrimestresPlafond} trimestres ; et la
            rentabilité se juge en comparant le prix payé (une fois connu) au gain de pension
            mensuelle, multiplié par la durée probable de perception.
          </p>
          <p>
            La démarche que nous recommandons, dans l'ordre : obtenir d'abord un relevé de
            situation individuelle précis pour quantifier l'écart réel de trimestres ; demander
            ensuite une évaluation chiffrée personnalisée sur info-retraite.fr, pour les deux
            options si le doute persiste ; appliquer alors la méthode de seuil de rentabilité à ce
            montant réel, en tenant compte de la déduction fiscale et de votre situation
            familiale ; et enfin, si l'écart dépasse ce que le rachat peut combler, explorer les
            compléments — décalage du départ, <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</a>,
            ou renforcement de l'épargne via un{" "}
            <a href="/guide/faut-il-ouvrir-un-per">PER</a>. Le mécanisme de décote lui-même, et la
            façon dont il s'articule avec l'âge du taux plein automatique
            ({REGIME_GENERAL.ageTauxPleinAutomatique} ans), fait l'objet de notre guide sur{" "}
            <a href="/guide/surcote-decote-retraite">la surcote et la décote</a>, complémentaire de
            celui-ci.
          </p>
          <p>
            Cette décision engage une somme définitive et non récupérable : elle mérite d'être
            posée avec l'ensemble de votre relevé de carrière sous les yeux, pas isolément. C'est
            exactement l'objet de notre{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a> : nous reprenons avec vous votre
            relevé de situation individuelle, le devis officiel une fois obtenu, et le comparons
            aux autres leviers disponibles pour votre horizon de départ.
          </p>
          <div className="note">
            <p>
              Cet article décrit un mécanisme légal et ses facteurs de variation ; il ne constitue
              ni un devis ni un conseil personnalisé. Aucun montant en euros cité ici ne
              correspond à un prix de rachat réel — seuls le simulateur officiel d'info-retraite.fr
              et votre caisse de retraite peuvent établir un chiffre valable pour votre situation,
              à la date de votre demande. Les exemples chiffrés de cet article reposent sur des
              hypothèses illustratives et sur les barèmes légaux en vigueur en {HYPOTHESES_MAJ},
              susceptibles d'évoluer.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">Âge de départ, trimestres et durée d'assurance</a></li>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension de retraite et son taux de remplacement</a></li>
          </ul>

          <p>
            Pour prolonger cette lecture : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour chiffrer un ordre de grandeur selon vos propres hypothèses et l'<a href="/salaries">espace salariés</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Un rachat de trimestres à évaluer avant de vous décider ?"
        button="Réserver mon bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
