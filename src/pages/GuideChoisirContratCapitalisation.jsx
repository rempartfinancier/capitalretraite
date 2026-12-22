import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { AV_RACHAT, FISCALITE, GARANTIES, HYPOTHESES_MAJ, TRANSMISSION, euros } from "../components/hypotheses.js";

const pct = (n) => String(n).replace(".", ",");
const PS_CAPI = FISCALITE.prelevementsSociaux.assuranceVie;
const PS_AUTRES = FISCALITE.prelevementsSociaux.cto;

export default function GuideChoisirContratCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide d'achat</span>
          <h1>Contrat de capitalisation : comment le choisir, à qui il convient et combien il coûte</h1>
          <p className="sub">
            Critères de choix, comparaison avec l'assurance-vie, le PER, le PEA et le compte-titres, coût réel,
            transmission, étapes de souscription. Mis à jour le 22 décembre 2026.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le contrat de capitalisation se gère et s'impose, de votre vivant,
              comme une assurance-vie : mêmes supports, mêmes rachats, même fiscalité après {AV_RACHAT.dureeTauxReduitAnnees} ans.
              La différence se joue au décès et à la donation. Il n'a pas de bénéficiaire désigné : il entre
              dans votre succession, mais il peut être donné de votre vivant ou recueilli par vos héritiers
              sans être dénoué, en conservant sa date d'ouverture. Il convient surtout à ceux qui ont déjà
              utilisé les abattements de l'assurance-vie, qui veulent donner en conservant, si la convention
              le prévoit, un droit de retrait, ou qui placent la trésorerie d'une société patrimoniale. Pour
              une première épargne retraite, l'assurance-vie reste presque toujours à ouvrir d'abord.
            </p>
          </div>

          <p>
            Votre conseiller ou votre banquier vous a parlé d'un contrat de capitalisation, et vous vous
            demandez s'il s'agit d'une assurance-vie rebaptisée ou d'un placement à part. Vous avez peut-être
            70 ans passés, un contrat d'assurance-vie déjà bien garni, le produit d'une vente immobilière à
            replacer, et l'envie d'aider vos enfants sans vous démunir. Vous craignez de signer un produit
            que vous comprenez mal, de payer des frais pour rien, ou de découvrir trop tard que vos héritiers
            paieront plus de droits que prévu. Ces craintes sont fondées : le contrat de capitalisation est
            un bon outil dans quelques situations précises, et un mauvais choix dans beaucoup d'autres.
          </p>
          <p>
            Un contrat de capitalisation est un contrat d'épargne souscrit auprès d'un assureur, régi par le
            Code des assurances, sur lequel vous versez un capital investi en fonds en euros et en unités de
            compte. À la différence de l'assurance-vie, il ne repose sur la vie de personne : aucun assuré,
            aucun bénéficiaire en cas de décès. C'est ce détail juridique qui change tout pour la transmission.
            Ce guide répond aux cinq questions que l'on nous pose avant de souscrire : comment choisir,
            lequel est le meilleur, quelles différences avec les placements voisins, quelles autres solutions
            existent, et comment passer à l'acte en connaissant le coût réel.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definition">Qu'est-ce qu'un contrat de capitalisation, concrètement ?</a></li>
              <li><a href="#pour-qui">À qui le contrat de capitalisation rend-il service ?</a></li>
              <li><a href="#choisir">Comment choisir son contrat de capitalisation ?</a></li>
              <li><a href="#meilleur">Quel est le meilleur contrat de capitalisation ?</a></li>
              <li><a href="#difference">Quelle est la différence entre un contrat de capitalisation et une assurance-vie, un PER, un PEA ou un compte-titres ?</a></li>
              <li><a href="#fiscalite">Comment un contrat de capitalisation est-il imposé ?</a></li>
              <li><a href="#transmission">Que devient le contrat en cas de donation ou de décès ?</a></li>
              <li><a href="#couts">Combien coûte un contrat de capitalisation ?</a></li>
              <li><a href="#alternatives">Quelles sont les alternatives au contrat de capitalisation ?</a></li>
              <li><a href="#solutions">Quelles sont les solutions du marché et comment souscrire ?</a></li>
              <li><a href="#risques">Quels sont les risques d'un contrat de capitalisation ?</a></li>
              <li><a href="#societe">Une société peut-elle souscrire un contrat de capitalisation ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
            </ol>
          </div>

          <h2 id="definition">Qu'est-ce qu'un contrat de capitalisation, concrètement ?</h2>
          <p>
            Vu de l'épargnant, le contrat de capitalisation ressemble trait pour trait à une assurance-vie.
            Vous signez un bulletin de souscription chez un assureur, vous versez une somme en une ou plusieurs
            fois, vous répartissez cette somme entre un fonds en euros (dont le capital est garanti par
            l'assureur, net de frais de gestion) et des unités de compte (fonds actions, obligations, ETF,
            immobilier, dont la valeur varie et peut baisser). Vous pouvez arbitrer entre les supports, opter
            pour une gestion libre ou pilotée, retirer de l'argent à tout moment par un rachat partiel ou total,
            ou demander une avance.
          </p>
          <p>
            Trois différences méritent d'être retenues dès maintenant.
          </p>
          <ul>
            <li>
              <strong>Il n'y a ni assuré ni bénéficiaire.</strong> L'assurance-vie se dénoue au décès de
              l'assuré et le capital est versé aux bénéficiaires désignés, hors succession. Le contrat de
              capitalisation, lui, ne se dénoue pas au décès : c'est un bien de votre patrimoine, comme un
              portefeuille de titres. Il figure dans votre succession et revient à vos héritiers selon la
              loi ou votre testament.
            </li>
            <li>
              <strong>Il a une durée fixée à la souscription.</strong> Le contrat est conclu pour une durée
              déterminée, souvent de 8 à 30 ans selon les assureurs, généralement prorogeable. Cette durée
              ne vous empêche pas de racheter avant le terme. Vérifiez dans les conditions générales ce qui
              se passe à l'échéance : prorogation automatique ou versement du capital.
            </li>
            <li>
              <strong>Il peut être donné et détenu par une société.</strong> On ne donne pas une assurance-vie :
              on ne peut que la racheter et donner l'argent. Un contrat de capitalisation se donne tel quel,
              en pleine propriété ou en nue-propriété. Il peut aussi être souscrit par certaines personnes
              morales, ce que l'assurance-vie d'épargne ne permet pas en pratique.
            </li>
          </ul>
          <p>
            Un mot sur le vocabulaire. Le « bon de capitalisation » désignait autrefois un titre parfois
            anonyme ; l'anonymat fiscal a été supprimé pour les bons souscrits depuis 2018 et ce format n'a
            plus d'intérêt aujourd'hui. Les contrats proposés de nos jours sont nominatifs. Ne confondez pas non
            plus le contrat de capitalisation avec la{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">retraite par capitalisation</a>, qui
            désigne une façon de financer sa retraite par l'épargne, quelle que soit l'enveloppe utilisée.
          </p>

          <h2 id="pour-qui">À qui le contrat de capitalisation rend-il service ?</h2>
          <p>
            La question à se poser n'est pas « ce contrat est-il bon ? » mais « qu'est-ce qu'il m'apporte que
            mon assurance-vie ne m'apporte pas ? ». Si la réponse est « rien », il est inutile d'en ouvrir un.
            Dans notre pratique, six situations justifient de s'y intéresser.
          </p>
          <ul>
            <li>
              <strong>Vous avez plus de 70 ans et de nouveaux capitaux à placer.</strong> Passé cet âge, les
              versements sur une assurance-vie ne bénéficient plus que d'un abattement global de{" "}
              {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)}, tous bénéficiaires confondus
              (les gains, eux, restent exonérés de droits). Le contrat de capitalisation n'offre aucun
              avantage au décès, mais il permet de donner de son vivant en utilisant les abattements de
              donation. Les deux outils se complètent ; notre guide sur{" "}
              <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">l'assurance-vie après 70 ans</a>{" "}
              détaille le calcul côté assurance-vie.
            </li>
            <li>
              <strong>Vous voulez donner tout en gardant la possibilité de retirer des sommes.</strong> Le
              contrat se donne en nue-propriété : vous conservez l'usufruit, vos enfants deviennent
              nus-propriétaires, et les droits de donation ne sont calculés que sur la valeur de la
              nue-propriété. Ce contrat ne verse pas de revenus par lui-même : vos retraits passent par des
              rachats, que la convention de démembrement doit autoriser et encadrer.
            </li>
            <li>
              <strong>Vous avez déjà rempli les abattements de l'assurance-vie.</strong> Au-delà de{" "}
              {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire pour les versements
              effectués avant 70 ans, l'assurance-vie est taxée. Un patrimoine financier important gagne alors à
              répartir entre plusieurs outils de transmission.
            </li>
            <li>
              <strong>Vous devez replacer des fonds démembrés.</strong> Après la vente d'un bien dont vous
              n'avez que l'usufruit, ou dans une succession où le conjoint reçoit l'usufruit, le contrat de
              capitalisation peut être souscrit en démembrement : l'usufruitier et les nus-propriétaires
              cosignent, chacun conserve ses droits.
            </li>
            <li>
              <strong>Vous voulez que vos héritiers gardent le contrat.</strong> Au décès, le contrat n'est
              pas dénoué. Vos héritiers peuvent le conserver avec sa date d'ouverture, donc avec une fiscalité
              des rachats déjà allégée s'il a plus de {AV_RACHAT.dureeTauxReduitAnnees} ans.
            </li>
            <li>
              <strong>Vous placez la trésorerie d'une société patrimoniale.</strong> Une holding ou une société
              civile ne peut pas, en pratique, souscrire d'assurance-vie d'épargne. Nous y revenons{" "}
              <a href="#societe">plus bas</a>.
            </li>
          </ul>
          <p>
            À l'inverse, le contrat de capitalisation est rarement le bon premier choix dans les cas suivants.
            Vous commencez à épargner pour la retraite et vous n'avez pas encore d'assurance-vie : ouvrez
            d'abord celle-ci, pour faire courir le délai fiscal et profiter de son régime au décès. Vous
            souhaitez avantager une personne qui n'est pas votre héritier (un concubin, un neveu, un ami) : la
            clause bénéficiaire de l'assurance-vie est faite pour cela, alors qu'un legs sur un contrat de
            capitalisation serait taxé jusqu'à 60 %. Vous êtes fortement imposé et vous avez encore dix ans
            d'activité devant vous : comparez d'abord avec le PER, dont les versements sont déductibles (voir{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la tranche d'imposition</a>).
          </p>

          <h2 id="choisir">Comment choisir son contrat de capitalisation ?</h2>
          <p>
            Les critères ne se valent pas. Nous les classons ici par ordre d'importance, tel que nous les
            examinons en rendez-vous. Les trois premiers décident de l'utilité du contrat ; les suivants
            décident de son coût et de son confort.
          </p>
          <h3>1. L'objectif que vous lui donnez</h3>
          <p>
            Un contrat ouvert « pour diversifier » sans but précis finit souvent en doublon coûteux de
            l'assurance-vie. Écrivez en une phrase ce que le contrat doit faire : financer un complément de
            revenu par des rachats réguliers, préparer une donation dans cinq ans, loger des fonds démembrés,
            placer la trésorerie d'une société. Cet objectif détermine la durée, les supports, et même le
            mode de souscription (seul, en couple, en démembrement).
          </p>
          <h3>2. Les frais, tous additionnés</h3>
          <p>
            Sur quinze ou vingt ans, un point de frais annuels en plus absorbe une part importante du résultat.
            Quatre lignes sont à demander par écrit : frais sur versement, frais de gestion annuels du
            contrat (sur le fonds en euros et sur les unités de compte, qui diffèrent souvent), frais courants
            des supports, frais d'arbitrage et de mandat si vous déléguez la gestion. Notre guide sur{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a>{" "}
            montre pourquoi l'addition compte plus que chaque ligne.
          </p>
          <h3>3. La qualité et la largeur de la gamme de supports</h3>
          <p>
            Regardez d'abord le fonds en euros : son rendement des dernières années (qui ne préjuge pas des
            suivantes), les conditions pour y accéder (beaucoup d'assureurs exigent une part minimale en unités
            de compte, parfois 30 % à 50 % du versement) et les éventuels frais sur versement propres à
            ce fonds. Regardez ensuite si le contrat donne accès à des ETF à frais réduits, à des fonds
            obligataires datés, à de l'immobilier (SCPI, SCI, OPCI) et à des titres vifs si vous en voulez.
            Un contrat qui ne propose que les fonds de la maison limite vos choix pour toute sa durée. Le
            partage entre sécurité et risque est traité dans notre guide{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte</a>.
          </p>
          <h3>4. La solidité de l'assureur</h3>
          <p>
            Vous confiez un capital pour longtemps. Renseignez-vous sur le groupe auquel appartient l'assureur,
            son ratio de solvabilité publié chaque année dans son rapport sur la solvabilité et la situation
            financière, et ses réserves (provision pour participation aux bénéfices), qui lui permettent de
            lisser le rendement du fonds en euros. Si vous placez plus que le plafond de la garantie légale,
            répartissez entre deux assureurs.
          </p>
          <h3>5. Les options de souscription et de transmission</h3>
          <p>
            C'est ici que les contrats de capitalisation diffèrent le plus entre eux. Tous n'acceptent pas la
            souscription démembrée, la co-souscription, la donation avec maintien du contrat ou le nantissement.
            Si votre objectif est de transmettre, posez la question avant de signer : « acceptez-vous la
            donation de la nue-propriété de ce contrat, et avec quelle convention de démembrement ? ». Une
            réponse floue est un motif suffisant pour regarder ailleurs.
          </p>
          <h3>6. Les modes de gestion et les options de rachat</h3>
          <p>
            Gestion libre, gestion pilotée ou sous mandat, options d'arbitrage automatique (sécurisation des
            gains, investissement progressif), rachats partiels programmés : vérifiez qu'ils existent, à quel
            prix, et avec quels montants minimaux. Pour un complément de revenu à la retraite, les rachats
            programmés doivent être gratuits et modifiables en ligne. Sur le choix du mode de gestion, lisez{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>.
          </p>
          <h3>7. Le service et l'accompagnement</h3>
          <p>
            Délais de traitement des rachats, qualité de l'espace en ligne, interlocuteur identifié, aide au
            moment de la donation ou de la succession : ces éléments ne figurent sur aucune grille, et ils
            comptent le jour où vous avez besoin de votre argent ou de transmettre.
          </p>
          <div className="note">
            <p>
              <strong>La liste de contrôle avant de signer.</strong> J'ai écrit l'objectif du contrat. J'ai le
              total des frais annuels par écrit. Je connais les conditions d'accès au fonds en euros. Je sais
              si le contrat accepte la donation et le démembrement. Je connais la durée du contrat et ce qui
              se passe à son terme. J'ai vérifié l'immatriculation ORIAS de mon interlocuteur. J'ai lu le
              document d'informations clés et les conditions générales. Je sais que je dispose de trente jours
              pour renoncer.
            </p>
          </div>
          <h3>Les pièges que nous rencontrons le plus souvent</h3>
          <ul>
            <li>
              Ouvrir un contrat de capitalisation alors que l'on n'a pas d'assurance-vie, parce que c'est le
              produit que le vendeur avait à proposer ce jour-là.
            </li>
            <li>
              Croire que le contrat « échappe à la succession ». C'est l'inverse : il y entre pour sa valeur de
              rachat.
            </li>
            <li>
              Accepter des frais sur versement de 3 % ou 4 % sans négocier, sur un versement de plusieurs
              centaines de milliers d'euros.
            </li>
            <li>
              Découvrir après coup que le fonds en euros n'est accessible qu'avec une forte part d'unités de
              compte, donc avec un risque de perte que l'on ne voulait pas.
            </li>
            <li>
              Souscrire seul un contrat avec des fonds communs sans en mesurer les conséquences au premier décès
              dans le couple : parlez-en à votre notaire.
            </li>
            <li>
              Oublier de vérifier l'échéance : un contrat arrivé à terme sans prorogation est remboursé, ce qui
              déclenche l'imposition des gains.
            </li>
          </ul>

          <h2 id="meilleur">Quel est le meilleur contrat de capitalisation ?</h2>
          <p>
            Il n'existe pas de meilleur contrat dans l'absolu, et nous ne publions pas de palmarès : un
            classement par rendement passé du fonds en euros serait périmé chaque année et ne dirait rien de
            ce que vous obtiendrez. Le meilleur contrat est celui dont les caractéristiques correspondent à
            votre objectif, au coût le plus bas pour ce service. Quatre profils types montrent comment le
            classement change.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Profil</th>
                  <th>Ce qui compte le plus</th>
                  <th>Ce qui compte moins</th>
                  <th>Type de contrat à regarder en premier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Épargnant autonome, 55 à 65 ans, qui veut un second contrat à côté de son assurance-vie</td>
                  <td>Frais très bas, ETF, rachats programmés gratuits</td>
                  <td>Accompagnement juridique</td>
                  <td>Contrat en ligne sans frais sur versement</td>
                </tr>
                <tr>
                  <td>Retraité de plus de 70 ans qui prépare une donation à ses enfants</td>
                  <td>Acceptation du démembrement, convention solide, fonds en euros accessible, conseil</td>
                  <td>Largeur extrême de la gamme</td>
                  <td>Contrat distribué par un cabinet de conseil ou une banque privée, avec le notaire</td>
                </tr>
                <tr>
                  <td>Patrimoine financier important, besoin de titres vifs, de devises ou de mobilité internationale</td>
                  <td>Supports sur mesure, protection des avoirs, souplesse juridique</td>
                  <td>Minimum d'entrée</td>
                  <td>Contrat de capitalisation luxembourgeois</td>
                </tr>
                <tr>
                  <td>Holding ou société civile qui place une trésorerie durable</td>
                  <td>Éligibilité de la société, accès au fonds en euros, traitement comptable</td>
                  <td>Options de transmission</td>
                  <td>Contrat « personne morale », avec l'expert-comptable</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour départager deux contrats qui répondent au même besoin, nous utilisons six critères, dans cet
            ordre : total des frais annuels sur vos supports, conditions d'accès et historique du fonds en
            euros, largeur de la gamme, options de transmission acceptées, solidité de l'assureur, qualité du
            service. Demandez à chaque distributeur de remplir la même grille pour le même montant : c'est le
            seul moyen de comparer des offres présentées différemment. La méthode est la même que celle de
            notre guide sur{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">la meilleure assurance-vie pour la retraite</a>,
            car la plupart des assureurs déclinent leur contrat d'assurance-vie en version capitalisation, avec
            la même grille et les mêmes supports.
          </p>
          <p>
            Nous sommes juge et partie : notre cabinet distribue des contrats et il est rémunéré lorsqu'un
            client souscrit par son intermédiaire. C'est une raison de plus pour vous inviter à comparer notre
            proposition avec au moins une autre, et à nous demander combien nous percevons.
          </p>

          <h2 id="difference">Quelle est la différence entre un contrat de capitalisation et une assurance-vie, un PER, un PEA ou un compte-titres ?</h2>
          <p>
            Le tableau qui suit compare les cinq enveloppes sur les points qui décident d'un choix. Les règles
            sont celles connues en décembre 2026 pour un résident fiscal français ; elles peuvent changer.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Contrat de capitalisation</th>
                  <th>Assurance-vie</th>
                  <th>PER individuel</th>
                  <th>PEA</th>
                  <th>Compte-titres</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Plafond de versement</td>
                  <td>Aucun</td>
                  <td>Aucun</td>
                  <td>Aucun (déduction plafonnée)</td>
                  <td>{euros(150000)}</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Disponibilité</td>
                  <td>À tout moment</td>
                  <td>À tout moment</td>
                  <td>À la retraite, sauf cas de déblocage</td>
                  <td>À tout moment, mais un retrait avant 5 ans entraîne en principe la clôture</td>
                  <td>À tout moment</td>
                </tr>
                <tr>
                  <td>Fonds en euros à capital garanti</td>
                  <td>Oui, selon les contrats</td>
                  <td>Oui</td>
                  <td>Oui (PER assurance)</td>
                  <td>Non</td>
                  <td>Non</td>
                </tr>
                <tr>
                  <td>Impôt sur les gains retirés</td>
                  <td>{pct(FISCALITE.pfuIR)} %, puis {pct(FISCALITE.avTauxReduitApres8Ans)} % après {AV_RACHAT.dureeTauxReduitAnnees} ans avec abattement</td>
                  <td>Identique</td>
                  <td>Capital au barème si versements déduits, gains à {pct(FISCALITE.pfuIR)} %</td>
                  <td>{pct(FISCALITE.pfuIR)} % avant {FISCALITE.peaExonerationIRApres} ans, exonéré ensuite</td>
                  <td>{pct(FISCALITE.pfuIR)} % sur les dividendes, les intérêts et les plus-values, l'année où ils sont perçus</td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux sur les gains</td>
                  <td>{pct(PS_CAPI)} %</td>
                  <td>{pct(PS_CAPI)} %</td>
                  <td>{pct(FISCALITE.prelevementsSociaux.per)} %</td>
                  <td>{pct(FISCALITE.prelevementsSociaux.pea)} %</td>
                  <td>{pct(PS_AUTRES)} %</td>
                </tr>
                <tr>
                  <td>Au décès</td>
                  <td>Entre dans la succession ; le contrat se poursuit chez les héritiers</td>
                  <td>Hors succession ; abattements propres ; contrat dénoué</td>
                  <td>Régime de l'assurance-vie selon l'âge au décès (PER assurance)</td>
                  <td>Clôturé ; entre dans la succession</td>
                  <td>Entre dans la succession ; plus-values effacées</td>
                </tr>
                <tr>
                  <td>Donation possible</td>
                  <td>Oui, y compris en nue-propriété, avec maintien de la date d'ouverture</td>
                  <td>Non</td>
                  <td>Non</td>
                  <td>Non (titres à sortir)</td>
                  <td>Oui, plus-values effacées</td>
                </tr>
                <tr>
                  <td>Souscription par une société</td>
                  <td>Oui, sous conditions</td>
                  <td>Non, en pratique</td>
                  <td>Non</td>
                  <td>Non</td>
                  <td>Oui</td>
                </tr>
                <tr>
                  <td>Avantage fiscal à l'entrée</td>
                  <td>Aucun</td>
                  <td>Aucun</td>
                  <td>Déduction des versements, jusqu'à 70 ans</td>
                  <td>Aucun</td>
                  <td>Aucun</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Trois enseignements se dégagent de cette comparaison.
          </p>
          <p>
            <strong>Face à l'assurance-vie</strong>, le contrat de capitalisation fait jeu égal de votre vivant
            et perd au décès, sauf si vous avez dépassé les abattements ou si vous comptez donner avant. Les
            deux ne s'excluent pas : on ouvre l'assurance-vie pour la clause bénéficiaire, le contrat de
            capitalisation pour la donation. Les deux partagent l'abattement annuel et le seuil de{" "}
            {euros(AV_RACHAT.seuilPrimesTauxReduit)} : ouvrir un contrat de capitalisation ne vous donne pas un
            second abattement.
          </p>
          <p>
            <strong>Face au compte-titres</strong>, qui se donne lui aussi avec effacement des plus-values, le
            contrat de capitalisation apporte le fonds en euros, l'absence d'impôt tant que vous ne retirez
            rien (les arbitrages internes ne sont pas imposés), et le taux réduit après{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans. Le compte-titres garde l'avantage des frais et du choix des
            titres.
          </p>
          <p>
            <strong>Face au PER et au PEA</strong>, la comparaison porte sur autre chose : le PER est un outil
            de déduction fiscale bloqué jusqu'à la retraite, le PEA une enveloppe actions plafonnée. Notre
            comparatif{" "}
            <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">PER, assurance-vie, PEA, SCPI : la matrice de décision</a>{" "}
            replace chaque enveloppe selon l'âge et l'horizon.
          </p>

          <h2 id="fiscalite">Comment un contrat de capitalisation est-il imposé ?</h2>
          <p>
            Tant que vous ne retirez rien, vous ne payez pas d'impôt sur le revenu. Seuls les intérêts du
            fonds en euros supportent chaque année les prélèvements sociaux, retenus par l'assureur. En cas de
            rachat, seule la part de gains comprise dans la somme retirée est imposée, jamais le capital
            versé. Les règles sont celles de l'assurance-vie (article 125-0 A du Code général des impôts).
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ancienneté du contrat au jour du rachat</th>
                  <th>Impôt sur le revenu sur les gains</th>
                  <th>Prélèvements sociaux</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Moins de {AV_RACHAT.dureeTauxReduitAnnees} ans</td>
                  <td>{pct(FISCALITE.pfuIR)} %, ou barème progressif sur option</td>
                  <td>{pct(PS_CAPI)} %</td>
                </tr>
                <tr>
                  <td>{AV_RACHAT.dureeTauxReduitAnnees} ans et plus, versements jusqu'à {euros(AV_RACHAT.seuilPrimesTauxReduit)}</td>
                  <td>
                    {pct(FISCALITE.avTauxReduitApres8Ans)} % après abattement annuel de {euros(FISCALITE.avAbattementAnnuelSeul)}{" "}
                    (personne seule) ou {euros(FISCALITE.avAbattementAnnuelCouple)} (couple)
                  </td>
                  <td>{pct(PS_CAPI)} %</td>
                </tr>
                <tr>
                  <td>{AV_RACHAT.dureeTauxReduitAnnees} ans et plus, fraction des versements au-delà de {euros(AV_RACHAT.seuilPrimesTauxReduit)}</td>
                  <td>{pct(FISCALITE.pfuIR)} % sur la part correspondante, après abattement</td>
                  <td>{pct(PS_CAPI)} %</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ce tableau vaut pour les versements effectués depuis le {AV_RACHAT.datePivotPrimes} ; les contrats
            plus anciens obéissent à des règles en partie différentes. Le seuil de{" "}
            {euros(AV_RACHAT.seuilPrimesTauxReduit)} porte sur les versements non encore remboursés au 31 décembre
            de l'année précédant le rachat, par personne, tous contrats d'assurance-vie et de capitalisation
            confondus. Concernant les prélèvements sociaux, la loi de financement de la
            sécurité sociale pour 2026 a porté le taux de {pct(PS_CAPI)} % à {pct(PS_AUTRES)} % sur la plupart
            des revenus du capital, en laissant à {pct(PS_CAPI)} % les produits de l'assurance-vie et des bons et
            contrats de capitalisation. Faites confirmer le taux appliqué par votre assureur au moment du rachat.
          </p>
          <h3>Un exemple de rachat, pour fixer les idées</h3>
          <p>
            Exemple fictif, à but pédagogique. Une personne seule a versé {euros(120000)} sur un contrat
            ouvert il y a dix ans, qui vaut aujourd'hui {euros(160000)}. Elle retire {euros(16000)}. La part
            de gains comprise dans ce rachat est de {euros(16000)} − {euros(120000)} × ({euros(16000)} ÷{" "}
            {euros(160000)}), soit {euros(4000)}. Ce montant est inférieur à l'abattement annuel de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} : aucun impôt sur le revenu n'est dû au final. L'assureur
            prélève toutefois un acompte de {pct(FISCALITE.avTauxReduitApres8Ans)} % au moment du rachat, soit{" "}
            {euros(300)}, restitué après votre déclaration de revenus, sauf si vous avez demandé à temps à en
            être dispensé. Restent les prélèvements sociaux, soit au plus {euros(688)} si aucun n'a déjà été
            prélevé sur le fonds en euros. Sur {euros(16000)} retirés, le coût fiscal définitif est donc de
            l'ordre de 4 %. C'est ce mécanisme qui fait du contrat, après {AV_RACHAT.dureeTauxReduitAnnees} ans,
            un outil adapté aux retraits réguliers ; le calcul complet figure dans notre guide sur{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">l'imposition du rachat partiel</a>, qui
            vaut aussi pour la capitalisation.
          </p>
          <h3>Et l'impôt sur la fortune immobilière ?</h3>
          <p>
            Seule la fraction du contrat investie en immobilier (parts de SCPI, de SCI, d'OPCI logées en
            unités de compte) entre dans l'assiette de l'impôt sur la fortune immobilière, comme pour
            l'assurance-vie. Le fonds en euros et les unités de compte financières n'y entrent pas.
          </p>

          <h2 id="transmission">Que devient le contrat en cas de donation ou de décès ?</h2>
          <p>
            C'est la raison d'être du contrat de capitalisation, et aussi la partie la plus mal comprise.
          </p>
          <h3>Au décès : le contrat entre dans la succession, mais il continue</h3>
          <p>
            La valeur de rachat au jour du décès s'ajoute à vos autres biens. Vos héritiers paient les droits
            de succession selon le barème de droit commun, après leurs abattements : le conjoint ou le
            partenaire de pacs est exonéré, chaque enfant dispose d'un abattement de{" "}
            {euros(TRANSMISSION.abattementDonationParEnfant)} par parent. Il n'y a ni l'abattement de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire, ni celui de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} propres à l'assurance-vie.
          </p>
          <p>
            En contrepartie, le contrat n'est pas dénoué. Vos héritiers peuvent le conserver, se le partager
            ou le racheter. S'ils le conservent, ils gardent sa date d'ouverture pour le calcul des{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans. Depuis une mise à jour de la doctrine fiscale du 20 décembre
            2019 (BOFiP, BOI-RPPM-RCM-20-10-20-50, version en vigueur du 30 juin 2022), les gains imposables
            lors de leurs rachats futurs se calculent à partir de la valeur du contrat retenue pour les droits
            au jour de la transmission, et non plus à partir de vos versements d'origine : les gains accumulés
            de votre vivant ne sont donc plus imposés à l'impôt sur le revenu entre leurs mains.
          </p>
          <h3>De votre vivant : la donation, en pleine propriété ou en nue-propriété</h3>
          <p>
            Le contrat se donne par acte notarié. Chaque parent peut donner à chaque enfant{" "}
            {euros(TRANSMISSION.abattementDonationParEnfant)} en franchise de droits tous les{" "}
            {TRANSMISSION.renouvellementDonationAnnees} ans. La même règle de calcul des gains s'applique à la
            donation en pleine propriété : le donataire repart de la valeur au jour de la donation, avec
            l'ancienneté du contrat.
          </p>
          <p>
            Exemple fictif. Vous avez versé {euros(100000)} sur un contrat qui vaut {euros(160000)} après douze
            ans. Vous le donnez en pleine propriété à votre fille. Les droits de donation se calculent sur{" "}
            {euros(160000)}, moins l'abattement de {euros(TRANSMISSION.abattementDonationParEnfant)} s'il est
            disponible. Trois ans plus tard, le contrat vaut {euros(175000)} et votre fille le rachète
            entièrement : son gain imposable est de {euros(15000)}, et non de {euros(75000)}, et il bénéficie
            du régime des contrats de plus de {AV_RACHAT.dureeTauxReduitAnnees} ans. Si vous aviez racheté le
            contrat pour donner l'argent, vous auriez d'abord été imposé sur {euros(60000)} de gains.
          </p>
          <p>
            La donation de la seule nue-propriété réduit les droits. Vous gardez l'usufruit, et les droits ne
            portent que sur la valeur de la nue-propriété, fixée par un barème légal selon votre âge
            (article 669 du Code général des impôts) : 60 % de la valeur du contrat si vous avez entre 61 et
            70 ans, 70 % entre 71 et 80 ans. En contrepartie, l'effacement des gains antérieurs peut n'être
            que partiel : la valeur de départ est celle retenue pour le calcul des droits, donc en principe
            celle de la seule nue-propriété. Faites confirmer ce calcul par le notaire et l'assureur.
          </p>
          <p>
            À votre décès, l'usufruit s'éteint et vos enfants deviennent pleins propriétaires de ce qui reste
            sur le contrat, en principe sans droits supplémentaires. En revanche, si vous avez retiré des
            sommes en quasi-usufruit, la dette envers vos enfants n'est en principe plus déductible de votre
            succession (article 774 bis du Code général des impôts) : faites chiffrer ce point par le notaire.
            La répartition des pouvoirs entre usufruitier et nus-propriétaires (qui décide des arbitrages, qui
            peut racheter, à qui reviennent les sommes) doit être fixée dans une convention de démembrement
            rédigée avec le notaire et acceptée par l'assureur. C'est le point technique à ne pas improviser.
            Pour comprendre le mécanisme, lisez notre guide sur{" "}
            <a href="/guide/demembrement-nue-propriete-retraite">le démembrement et la nue-propriété</a>, puis{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a> pour choisir
            entre les deux voies.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Assurance-vie</th>
                  <th>Contrat de capitalisation</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Transmettre au conjoint ou au partenaire de pacs</td>
                  <td>Exonéré</td>
                  <td>Exonéré</td>
                </tr>
                <tr>
                  <td>Transmettre aux enfants, versements avant 70 ans</td>
                  <td>{euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire, en plus des abattements successoraux</td>
                  <td>Abattement successoral de droit commun seulement</td>
                </tr>
                <tr>
                  <td>Transmettre aux enfants, versements après 70 ans</td>
                  <td>{euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} pour tous, gains exonérés</td>
                  <td>Donation possible de son vivant, avec les abattements de donation</td>
                </tr>
                <tr>
                  <td>Transmettre à une personne sans lien de parenté</td>
                  <td>Régime propre, bien plus favorable</td>
                  <td>Droits au taux de 60 %</td>
                </tr>
                <tr>
                  <td>Donner de son vivant en gardant un droit de retrait</td>
                  <td>Impossible</td>
                  <td>Possible (nue-propriété), si la convention autorise les rachats de l'usufruitier</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="couts">Combien coûte un contrat de capitalisation ?</h2>
          <p>
            Un contrat de capitalisation coûte le même prix que l'assurance-vie du même distributeur : la
            grille est en général identique. Quatre couches de frais se superposent, détaillées dans notre
            guide <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Nature des frais</th>
                  <th>Contrat de réseau bancaire traditionnel</th>
                  <th>Contrat en ligne</th>
                  <th>Ce qu'il faut demander</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais sur versement</td>
                  <td>1 % à 3 %, parfois davantage, négociables</td>
                  <td>0 %</td>
                  <td>Le taux appliqué à votre versement, par écrit</td>
                </tr>
                <tr>
                  <td>Frais de gestion annuels du contrat</td>
                  <td>0,6 % à 1 %</td>
                  <td>0,5 % à 0,6 %</td>
                  <td>Le taux sur le fonds en euros et celui sur les unités de compte</td>
                </tr>
                <tr>
                  <td>Frais courants des supports</td>
                  <td>1,5 % à 2,2 % pour des fonds de gestion active</td>
                  <td>0,2 % à 0,4 % pour des ETF</td>
                  <td>Le taux de chaque support retenu, et la part reversée au distributeur</td>
                </tr>
                <tr>
                  <td>Arbitrages</td>
                  <td>0,5 % à 1 % par opération</td>
                  <td>Gratuits le plus souvent</td>
                  <td>Le nombre d'arbitrages gratuits par an</td>
                </tr>
                <tr>
                  <td>Gestion pilotée ou sous mandat</td>
                  <td colSpan={2}>0,2 % à 1 % par an en plus, selon les offres</td>
                  <td>Le surcoût total, fonds compris</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces fourchettes sont des ordres de grandeur tirés de grilles tarifaires publiques, à vérifier sur
            chaque proposition. S'y ajoutent, pour une donation, les émoluments du notaire et les éventuels
            droits, et parfois les honoraires de conseil du cabinet qui vous accompagne (voir{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">combien coûte un conseiller en gestion de patrimoine</a>).
          </p>
          <h3>Un exemple chiffré sur quinze ans</h3>
          <p>
            Les trois contrats ci-dessous sont fictifs. Leurs frais ont été choisis pour la démonstration et
            ne correspondent à aucun assureur. Hypothèse : un versement de {euros(150000)} conservé quinze
            ans, sans rendement, avec un encours supposé constant, pour isoler le seul effet des frais. Par
            simplification, les frais annuels sont calculés sur la somme versée, sans déduire les frais
            d'entrée.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Hypothèse fictive</th>
                  <th>Frais sur versement</th>
                  <th>Frais annuels tout compris</th>
                  <th>Frais cumulés sur 15 ans</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contrat A : entrée 2 %, frais annuels 2,6 % (contrat et fonds de gestion active)</td>
                  <td>{euros(3000)}</td>
                  <td>{euros(3900)} par an</td>
                  <td>{euros(61500)}</td>
                </tr>
                <tr>
                  <td>Contrat B : entrée 0 %, frais annuels 0,9 % (contrat en ligne et ETF)</td>
                  <td>{euros(0)}</td>
                  <td>{euros(1350)} par an</td>
                  <td>{euros(20250)}</td>
                </tr>
                <tr>
                  <td>Contrat C : entrée 1 %, frais annuels 1,8 % (contrat accompagné, supports mixtes)</td>
                  <td>{euros(1500)}</td>
                  <td>{euros(2700)} par an</td>
                  <td>{euros(42000)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'écart entre A et B dépasse {euros(41000)} sur quinze ans, soit plus du quart du capital versé.
            Cet exemple ne dit pas que le contrat B est le bon choix pour tout le monde : il ne comprend ni
            conseil, ni montage de donation, ni convention de démembrement. Il dit qu'un accompagnement se
            paie, et qu'il faut savoir combien pour juger s'il vaut son prix dans votre situation. Dans cet
            exemple, l'accompagnement du contrat C coûte {euros(21750)} de plus que le contrat B sur quinze
            ans : il ne se justifie que s'il vous évite une erreur ou des droits d'un montant supérieur.
          </p>

          <h2 id="alternatives">Quelles sont les alternatives au contrat de capitalisation ?</h2>
          <p>
            Avant de souscrire, vérifiez qu'un autre outil ne répond pas mieux à votre objectif. Le tableau
            suivant part du besoin, non du produit.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Votre objectif</th>
                  <th>Alternative à étudier</th>
                  <th>Son avantage</th>
                  <th>Sa limite</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Constituer un capital pour la retraite, sans objectif de donation</td>
                  <td>Assurance-vie</td>
                  <td>Même fiscalité de votre vivant, régime favorable au décès, clause bénéficiaire libre</td>
                  <td>Ne se donne pas ; moins avantageuse pour les versements après 70 ans</td>
                </tr>
                <tr>
                  <td>Réduire votre impôt pendant la vie active</td>
                  <td>PER individuel</td>
                  <td>Versements déductibles du revenu imposable</td>
                  <td>Épargne bloquée jusqu'à la retraite ; imposition à la sortie</td>
                </tr>
                <tr>
                  <td>Investir en actions européennes à long terme</td>
                  <td>PEA</td>
                  <td>Gains exonérés d'impôt sur le revenu après {FISCALITE.peaExonerationIRApres} ans ; frais faibles</td>
                  <td>Plafond de versement ; pas de fonds en euros ; clôturé au décès</td>
                </tr>
                <tr>
                  <td>Donner un portefeuille à ses enfants</td>
                  <td>Compte-titres</td>
                  <td>Donation avec effacement des plus-values ; choix illimité de titres ; frais réduits</td>
                  <td>Imposition des dividendes et des cessions l'année où ils sont perçus ; pas de capital garanti</td>
                </tr>
                <tr>
                  <td>Donner une somme sans passer par un notaire</td>
                  <td>Don de sommes d'argent, puis assurance-vie au nom de l'enfant</td>
                  <td>Simple ; l'enfant est libre de ses fonds</td>
                  <td>Don à déclarer en ligne à l'administration fiscale ; vous ne conservez ni revenus ni contrôle</td>
                </tr>
                <tr>
                  <td>Percevoir des revenus réguliers</td>
                  <td>SCPI en direct ou immobilier locatif</td>
                  <td>Revenus distribués, actif tangible</td>
                  <td>Revenus fonciers imposés au barème ; liquidité réduite ; capital non garanti</td>
                </tr>
                <tr>
                  <td>Placer une trésorerie de société à court terme</td>
                  <td>Compte à terme, fonds monétaires</td>
                  <td>Simplicité, horizon court, pas de frais d'entrée</td>
                  <td>Souvent moins adapté au-delà de deux ou trois ans</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h3>Dans quels cas vaut-il mieux ne pas souscrire de contrat de capitalisation ?</h3>
          <ul>
            <li>Vous n'avez pas encore d'assurance-vie, ou vous êtes loin d'en avoir utilisé les abattements.</li>
            <li>Vous aurez besoin de la totalité de la somme dans moins de trois ou quatre ans : les frais et la fiscalité des premières années pèsent trop.</li>
            <li>Vous voulez avantager quelqu'un qui n'est pas votre héritier en ligne directe ou votre conjoint.</li>
            <li>Vous n'avez aucun projet de donation et aucune contrainte de démembrement.</li>
            <li>On vous le propose sans vous avoir interrogé sur votre famille, votre régime matrimonial et vos donations passées.</li>
          </ul>
          <p>
            Si vous hésitez encore entre les enveloppes, notre{" "}
            <a href="/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation">grille de notation</a>{" "}
            permet de les comparer avec vos propres critères.
          </p>

          <h2 id="solutions">Quelles sont les solutions du marché et comment souscrire ?</h2>
          <h3>Qui propose des contrats de capitalisation ?</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type d'acteur</th>
                  <th>Ce qu'il propose en général</th>
                  <th>Son intérêt</th>
                  <th>Point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Banques de réseau et banques privées</td>
                  <td>Le contrat de l'assureur du groupe</td>
                  <td>Interlocuteur connu, lien avec le notaire, crédit adossé possible</td>
                  <td>Frais sur versement, gamme de fonds maison</td>
                </tr>
                <tr>
                  <td>Courtiers et plateformes en ligne</td>
                  <td>Version capitalisation de leurs contrats d'assurance-vie</td>
                  <td>Frais réduits, ETF, souscription dématérialisée</td>
                  <td>Peu ou pas d'accompagnement pour la donation ou le démembrement</td>
                </tr>
                <tr>
                  <td>Cabinets de conseil en gestion de patrimoine et de courtage</td>
                  <td>Contrats de plusieurs assureurs, parfois sur mesure</td>
                  <td>Conseil, montage de la transmission, suivi</td>
                  <td>Rémunération à faire préciser en euros</td>
                </tr>
                <tr>
                  <td>Assureurs luxembourgeois, par un intermédiaire</td>
                  <td>Contrats haut de gamme, fonds dédiés</td>
                  <td>Gamme élargie, cadre de protection propre, mobilité</td>
                  <td>Minimum d'entrée élevé, déclaration annuelle du contrat détenu à l'étranger</td>
                </tr>
                <tr>
                  <td>Mutuelles et agents généraux d'assurance</td>
                  <td>Le contrat de leur compagnie</td>
                  <td>Proximité, fonds en euros parfois bien dotés</td>
                  <td>Gamme d'unités de compte plus étroite</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La version luxembourgeoise répond à des besoins particuliers ; notre guide sur{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a> explique à
            partir de quel patrimoine elle se justifie, et le raisonnement vaut pour la capitalisation.
          </p>
          <h3>Les étapes de la souscription</h3>
          <ol>
            <li>
              <strong>Le recueil de vos besoins.</strong> Le distributeur doit vous interroger sur votre
              situation familiale et patrimoniale, vos objectifs, votre horizon, votre connaissance des
              marchés et votre tolérance au risque. Un distributeur qui saute cette étape manque à son devoir
              de conseil.
            </li>
            <li>
              <strong>La proposition écrite.</strong> Vous recevez une recommandation motivée, le document
              d'informations clés du contrat, celui des supports proposés, les conditions générales et le
              détail des frais.
            </li>
            <li>
              <strong>La comparaison.</strong> Prenez le temps de demander une seconde proposition sur le même
              montant et la même répartition.
            </li>
            <li>
              <strong>La signature et le versement.</strong> Bulletin de souscription, choix du mode de
              gestion, répartition entre supports, virement depuis un compte à votre nom.
            </li>
            <li>
              <strong>Le délai de renonciation.</strong> Vous disposez de trente jours calendaires révolus, à
              compter du moment où vous êtes informé que le contrat est conclu, pour renoncer par lettre
              recommandée ou envoi recommandé électronique, avec demande d'avis de réception, et récupérer
              l'intégralité de votre versement (article L132-5-1 du Code des assurances).
            </li>
            <li>
              <strong>Le suivi.</strong> Relevé annuel, point régulier sur la répartition, et le moment venu,
              préparation de la donation avec le notaire.
            </li>
          </ol>
          <h3>Les documents demandés et les délais</h3>
          <p>
            Prévoyez une pièce d'identité en cours de validité, un justificatif de domicile récent, un relevé
            d'identité bancaire et, selon le montant, un justificatif de l'origine des fonds (acte de vente,
            attestation notariée, relevé d'épargne). Les assureurs y sont tenus par la réglementation contre
            le blanchiment. Pour une souscription démembrée, ajoutez l'acte qui établit le démembrement et la
            convention signée par l'usufruitier et les nus-propriétaires. Comptez quelques jours pour un
            contrat en ligne simple, deux à quatre semaines pour un dossier accompagné, et davantage pour un
            contrat démembré ou luxembourgeois. Un rachat est en général réglé en quelques jours à quelques
            semaines ; la loi laisse à l'assureur un délai maximal de deux mois. Les démarches ressemblent à
            celles décrites dans{" "}
            <a href="/guide/comment-ouvrir-une-assurance-vie-etapes">comment ouvrir une assurance-vie</a>.
          </p>
          <h3>Où demander un avis ?</h3>
          <p>
            Trois interlocuteurs se complètent. Le notaire, pour tout ce qui touche à la donation, au
            démembrement et au régime matrimonial. L'expert-comptable, si une société souscrit. Un
            intermédiaire en assurance immatriculé à l'ORIAS, pour le choix du contrat et des supports :
            vérifiez son numéro sur orias.fr avant le premier rendez-vous. Notre cabinet propose un premier
            échange gratuit de quinze minutes, <a href="/bilan-retraite">le bilan retraite</a>, pour situer
            votre besoin et vous dire si un contrat de capitalisation a du sens dans votre cas, ou si un
            autre outil vous servirait mieux. Notre façon de travailler et notre rémunération sont décrites sur
            la page <a href="/comment-nous-travaillons">comment nous travaillons</a>.
          </p>

          <h2 id="risques">Quels sont les risques d'un contrat de capitalisation ?</h2>
          <ul>
            <li>
              <strong>Le risque de perte en capital.</strong> Les unités de compte ne sont pas garanties :
              l'assureur s'engage sur un nombre de parts, pas sur leur valeur. Seul le fonds en euros garantit
              le capital, net des frais de gestion.
            </li>
            <li>
              <strong>Le risque de défaillance de l'assureur.</strong> Le Fonds de garantie des assurances de
              personnes couvre les contrats d'assurance-vie et de capitalisation jusqu'à{" "}
              {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par personne et par assureur. Au-delà, vous
              n'êtes pas couvert par ce fonds : voir{" "}
              <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">la garantie en cas de faillite de l'assureur</a>.
            </li>
            <li>
              <strong>Le risque de blocage temporaire.</strong> En cas de menace grave pour la stabilité
              financière, le Haut Conseil de stabilité financière peut limiter ou suspendre temporairement
              les rachats sur les contrats des assureurs (dispositif issu de la loi dite Sapin 2). Notre guide
              sur{" "}
              <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">les risques fiscaux et réglementaires</a>{" "}
              en précise la portée.
            </li>
            <li>
              <strong>Le risque fiscal.</strong> Les règles d'imposition des rachats et de calcul des gains
              après une donation reposent en partie sur la doctrine administrative, qui peut évoluer. Les
              taux de prélèvements sociaux ont déjà changé en 2026 pour d'autres placements.
            </li>
            <li>
              <strong>Le risque de frais excessifs.</strong> C'est le plus fréquent et le plus évitable.
            </li>
            <li>
              <strong>Le risque civil.</strong> Une donation est irrévocable. Un démembrement mal rédigé crée
              des conflits entre usufruitier et nus-propriétaires. Une donation qui avantage un enfant peut
              être remise en cause au règlement de la succession si elle entame la part réservée aux autres.
            </li>
          </ul>

          <h2 id="societe">Une société peut-elle souscrire un contrat de capitalisation ?</h2>
          <p>
            Oui, et c'est l'une des rares enveloppes d'assureur ouvertes aux personnes morales (le droit de
            renonciation de trente jours, lui, est réservé aux personnes physiques). Les assureurs
            français réservent toutefois l'accès aux structures patrimoniales (holdings sans activité
            commerciale ou industrielle, sociétés civiles) et, sous conditions, aux organismes sans but
            lucratif ; l'accès au fonds en euros est souvent limité ou refusé. Chaque assureur a ses propres
            règles d'éligibilité.
          </p>
          <p>
            La fiscalité diffère de celle des particuliers. Une société soumise à l'impôt sur les sociétés est
            imposée chaque année sur un gain forfaitaire, calculé sur la base de 105 % du dernier taux moyen
            d'emprunt d'État (TME) connu à la souscription, figé pour la durée du contrat, même si elle ne
            retire rien, avec une régularisation sur le gain réel au moment du rachat (article 238 septies E
            du Code général des impôts). Une société civile à l'impôt sur le revenu dont les associés sont des
            particuliers relève en principe du régime des particuliers, chaque associé étant imposé sur sa
            quote-part. Ces règles ont des conséquences comptables : la décision se prend avec
            l'expert-comptable de la société, sur la base d'une simulation, et nous ne la traitons ici que
            pour mémoire.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on détenir à la fois une assurance-vie et un contrat de capitalisation ?</h3>
          <p>
            Oui, c'est même la configuration la plus courante. Les deux contrats partagent le même abattement
            annuel sur les gains et le même seuil de {euros(AV_RACHAT.seuilPrimesTauxReduit)}, mais ils
            répondent à deux besoins de transmission différents. Sur le nombre de contrats à détenir, voir{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">combien de contrats et quelle répartition</a>.
          </p>
          <h3>Peut-on transformer une assurance-vie en contrat de capitalisation ?</h3>
          <p>
            Non. Il faut racheter l'assurance-vie, ce qui déclenche l'imposition des gains, puis verser la
            somme sur un contrat de capitalisation, qui démarre avec une nouvelle date d'ouverture. L'opération
            n'a de sens que dans des cas précis, à chiffrer avant.
          </p>
          <h3>Y a-t-il un montant minimal pour ouvrir un contrat de capitalisation ?</h3>
          <p>
            Il dépend du distributeur : quelques centaines ou milliers d'euros pour un contrat en ligne,
            plusieurs dizaines de milliers d'euros pour certains contrats de banque privée, davantage pour un
            contrat luxembourgeois. Il n'existe aucun plafond.
          </p>
          <h3>Le contrat de capitalisation convient-il pour compléter sa retraite ?</h3>
          <p>
            Oui, par des rachats partiels programmés, exactement comme une assurance-vie. Après{" "}
            {AV_RACHAT.dureeTauxReduitAnnees} ans, la part de gains de chaque retrait profite de l'abattement
            annuel. La méthode est décrite dans{" "}
            <a href="/guide/rachats-programmes-assurance-vie-retraite">les rachats programmés à la retraite</a>{" "}
            et la place de chaque enveloppe dans{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>
          <h3>Faut-il déclarer son contrat de capitalisation aux impôts ?</h3>
          <p>
            Vous n'avez rien à déclarer tant que vous ne rachetez pas, sauf, si vous êtes redevable de l'impôt
            sur la fortune immobilière, la part du contrat investie en immobilier. L'année qui suit un rachat,
            l'assureur vous adresse un imprimé fiscal et les montants sont en principe préremplis sur votre
            déclaration de revenus ; vérifiez-les. Un contrat souscrit auprès d'un assureur étranger doit en
            revanche être déclaré chaque année.
          </p>
          <h3>Un contrat de capitalisation peut-il servir de garantie pour un prêt ?</h3>
          <p>
            Oui, par un nantissement au profit de la banque, sous réserve de l'accord de l'assureur. C'est une
            pratique courante pour un crédit remboursable à terme. Le contrat reste investi, donc exposé aux
            variations de ses supports.
          </p>
          <h3>Que se passe-t-il à l'échéance du contrat ?</h3>
          <p>
            Selon les conditions générales, le contrat est prorogé d'année en année ou remboursé. Un
            remboursement déclenche l'imposition des gains. Vérifiez cette clause à la souscription et notez la
            date d'échéance.
          </p>
          <h3>Le contrat de capitalisation est-il plus risqué qu'une assurance-vie ?</h3>
          <p>
            Non. Les supports, l'assureur, la garantie légale et le cadre réglementaire sont les mêmes. Le
            risque dépend de la répartition entre fonds en euros et unités de compte, non de la nature du
            contrat.
          </p>
          <h3>Mes enfants peuvent-ils se partager le contrat à mon décès ?</h3>
          <p>
            Oui, selon les modalités prévues par l'assureur : le contrat peut être attribué à l'un d'eux dans
            le partage, scindé en plusieurs contrats lorsque l'assureur l'accepte, ou racheté pour répartir
            les fonds. Posez la question à la souscription si ce point compte pour vous.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le contrat de capitalisation est une assurance-vie sans clause bénéficiaire, que l'on peut donner
            et que les héritiers peuvent conserver. Il se choisit d'abord sur l'objectif de transmission, puis
            sur le total des frais et sur les options acceptées par l'assureur (donation, démembrement). Il
            vient en complément de l'assurance-vie, rarement à sa place.
          </p>
          <p>
            Souscrire sans avoir vérifié ces points, c'est risquer de payer pendant quinze ans des frais pour
            un contrat qui n'apporte rien de plus que celui que vous aviez déjà, ou de laisser à vos enfants
            des droits de succession qu'une donation préparée aurait réduits.
          </p>
          <p>
            Avant tout rendez-vous, notez votre objectif en une phrase et faites le point sur vos abattements
            déjà utilisés (assurance-vie et donations des quinze dernières années). Lisez ensuite{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a> et{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a> pour préparer
            vos questions.
          </p>
          <p>
            EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), peut examiner avec vous
            si ce contrat répond à votre situation et vous présenter ce qu'il distribue, avec sa rémunération,
            lors d'un échange gratuit et sans engagement. Les questions de donation et de démembrement se
            traitent ensuite avec votre notaire.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue ni un conseil personnalisé, ni un conseil juridique ou
              fiscal. Les exemples chiffrés sont fictifs. Les fourchettes de frais sont des ordres de grandeur
              à vérifier sur chaque proposition écrite. Les règles citées sont celles connues en décembre 2026
              (hypothèses chiffrées du site révisées en {HYPOTHESES_MAJ}) : Code général des impôts,
              art. 125-0 A, 238 septies E, 669, 774 bis et 779 ; Code des assurances, art. L132-5-1 ; BOFiP,
              BOI-RPPM-RCM-20-10-20-50 ; loi de financement de la sécurité sociale pour 2026. Le calcul des
              gains après une donation en nue-propriété et le régime des personnes morales sont à confirmer
              auprès de votre notaire, de votre assureur ou de votre expert-comptable.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un contrat de capitalisation a-t-il du sens dans votre situation ?" button="Réserver mon bilan retraite gratuit" to="/bilan-retraite" />
    </>
  );
}
