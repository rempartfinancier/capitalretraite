import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { VIDEOS, VideoRempart } from "../components/VideoRempart.jsx";
import { FISCALITE, PER_PLAFOND, HYPOTHESES_MAJ, euros } from "../components/hypotheses.js";

export default function GuidePerEntrepriseOuIndividuel() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">PER</span>
          <h1>PER d'entreprise ou PER individuel : lequel choisir, et que faire quand on quitte son employeur ?</h1>
          <p className="sub">Frais, abondement, déblocage, transfert : la comparaison, avec les inconvénients de chaque formule. Mis à jour le 21 décembre 2026.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> si votre employeur propose un PER d'entreprise avec abondement,
              c'est le plus souvent la première enveloppe à examiner, car l'abondement est un apport
              qu'aucun PER individuel n'offre. Au-delà de l'abondement, ou si les frais du plan d'entreprise
              sont élevés ou les supports pauvres, un PER individuel choisi librement peut être plus adapté.
              Les deux peuvent coexister, et les droits acquis se transfèrent d'un plan à l'autre, avec des
              frais encadrés par la loi.
            </p>
          </div>

          <p>
            Vous venez de recevoir un message de votre service des ressources humaines : le plan d'épargne
            retraite de l'entreprise est ouvert, avec peut-être une somme versée par l'employeur si vous
            y placez la vôtre. Dans le même temps, votre banque, un courtier en ligne et un conseiller
            vous proposent chacun un PER individuel. Vous hésitez, et vous craignez deux erreurs : passer à côté
            d'une aide de l'employeur, ou enfermer votre épargne dans un plan aux frais élevés que vous
            ne pourrez plus quitter facilement. Ces deux craintes sont fondées, et la réponse tient en
            quelques critères que l'on peut vérifier sur pièces.
          </p>
          <p>
            Le plan d'épargne retraite (PER) est né de la loi Pacte de 2019. Il existe en trois familles :
            le PER individuel, que vous ouvrez de votre propre initiative, le PER d'entreprise collectif
            (souvent appelé PER collectif ou PERECO ; il a succédé à l'ancien PERCO), ouvert à tous les
            salariés de l'entreprise, et le PER d'entreprise obligatoire, qui couvre l'ensemble des
            salariés ou une catégorie définie selon des critères objectifs, et pour lequel l'employeur a prévu des cotisations obligatoires. Cet article compare surtout
            les deux premiers, qui sont ceux entre lesquels hésite la plupart des salariés, et traite
            ensuite le cas fréquent du départ de l'entreprise. Pour le cadre général, vous pouvez commencer par
            notre guide <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER</a>.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#differences">Quelles différences concrètes entre PER d'entreprise et PER individuel ?</a></li>
              <li><a href="#abondement">L'abondement de l'employeur change-t-il la réponse ?</a></li>
              <li><a href="#frais">Quels frais comparer, et où les trouver ?</a></li>
              <li><a href="#supports">Les supports : choix restreint ou choix libre ?</a></li>
              <li><a href="#fiscalite">Que change la fiscalité entre les deux plans ?</a></li>
              <li><a href="#deblocage">Peut-on récupérer son argent avant la retraite ?</a></li>
              <li><a href="#depart">Que devient le PER d'entreprise quand on quitte son employeur ?</a></li>
              <li><a href="#transfert">Comment transférer, et à quel prix ?</a></li>
              <li><a href="#cas">Quatre situations types</a></li>
              <li><a href="#inconvenients">Les inconvénients de chaque formule</a></li>
              <li><a href="#verifier">Les documents à demander avant de choisir</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
            </ol>
          </div>

          <h2 id="differences">Quelles différences concrètes entre PER d'entreprise et PER individuel ?</h2>
          <p>
            Sur le papier, les deux plans partagent les mêmes règles de fond : l'épargne est bloquée
            jusqu'à la retraite, sauf cas de déblocage anticipé prévus par la loi, et la sortie se fait en
            capital, en rente viagère ou en mélange des deux. Les différences portent sur quatre points :
            qui ouvre le plan, qui paie quoi, d'où vient l'argent, et qui choisit les supports.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>PER d'entreprise (collectif)</th>
                  <th>PER individuel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Qui l'ouvre</td>
                  <td>L'employeur, par accord collectif ou décision unilatérale ; vous y adhérez</td>
                  <td>Vous, auprès de l'établissement de votre choix</td>
                </tr>
                <tr>
                  <td>D'où vient l'argent</td>
                  <td>Versements volontaires, intéressement, participation, jours de repos non pris, abondement</td>
                  <td>Versements volontaires, transferts d'autres plans</td>
                </tr>
                <tr>
                  <td>Aide de l'employeur</td>
                  <td>Possible (abondement), dans les limites fixées par la loi et par l'accord</td>
                  <td>Aucune</td>
                </tr>
                <tr>
                  <td>Choix de l'organisme et des supports</td>
                  <td>Imposé par l'entreprise, avec une gamme de fonds souvent limitée</td>
                  <td>Libre : assureur, banque, courtier, gestionnaire d'actifs</td>
                </tr>
                <tr>
                  <td>Frais</td>
                  <td>Négociés pour l'ensemble des salariés ; en partie pris en charge par l'employeur pendant votre présence</td>
                  <td>À votre charge, très variables d'un contrat à l'autre</td>
                </tr>
                <tr>
                  <td>Après un départ de l'entreprise</td>
                  <td>Le plan est conservé, mais les frais de tenue de compte peuvent revenir à votre charge</td>
                  <td>Aucun changement</td>
                </tr>
                <tr>
                  <td>Déduction des versements volontaires</td>
                  <td>Oui, dans le plafond de déduction personnel</td>
                  <td>Oui, dans le même plafond</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Retenez surtout deux faits. Premièrement, le plafond de déduction est personnel : il ne se
            double pas parce que vous avez deux plans. Il se partage entre eux. Deuxièmement, un PER n'est jamais
            « mauvais » par nature : c'est la grille de frais, la qualité des supports et la présence
            d'un abondement qui font la différence. Le même plan peut être un excellent choix pour un salarié et un
            mauvais choix pour un autre.
          </p>

          <h2 id="abondement">L'abondement de l'employeur change-t-il la réponse ?</h2>
          <p>
            Oui, et c'est le critère le plus puissant. L'abondement est une somme que l'employeur ajoute à
            votre versement, selon une règle que l'entreprise fixe : par exemple un euro versé pour un euro
            placé, jusqu'à un plafond annuel, ou un pourcentage de votre versement. La loi encadre le
            montant maximal de l'abondement : il ne peut pas dépasser le triple de votre propre versement,
            ni 16 % du plafond annuel de la sécurité sociale (PASS), soit environ 7 690 € en 2026 selon
            service-public.gouv.fr. Le plafond propre à votre entreprise, souvent plus bas, figure dans
            votre accord ou règlement de plan.
          </p>
          <p>
            Pour mesurer ce que cela représente, prenons un exemple volontairement simple, purement
            illustratif et hypothétique : l'employeur abonde à 100 % jusqu'à 1 000 € par an. Vous versez 1 000 €, il ajoute
            1 000 € : votre capital passe immédiatement à 2 000 €, soit un apport égal à 100 % de votre versement avant tout
            rendement (un peu moins après CSG-CRDS). Peu de placements offrent un apport de cet ordre
            sans risque, et des frais annuels un peu plus élevés que ceux d'un PER individuel mettent
            en général de nombreuses années à l'effacer. Tant que l'abondement est réellement disponible,
            le plan d'entreprise part donc avec une avance importante, ce qui ne dispense pas de vérifier
            les supports, qui restent soumis au risque de marché.
          </p>
          <p>
            Trois précautions s'imposent. D'abord, vérifiez les conditions : ancienneté minimale,
            versement minimal, plafond annuel, et surtout le sort de l'abondement si vous quittez
            l'entreprise. Ensuite, l'abondement n'est pas totalement « net » : il supporte la CSG et la CRDS
            côté salarié, et l'employeur paie en principe un forfait social dont le taux dépend de la
            taille de l'entreprise et de l'orientation de la gestion ; votre teneur de compte peut
            détailler le montant réellement crédité. Enfin, ne
            confondez pas l'abondement avec l'intéressement ou la participation : ces deux dispositifs
            vous reviennent de droit (selon les accords) et peuvent aussi être placés sur le PER, mais
            ils ne constituent pas une aide supplémentaire de l'employeur à votre propre effort d'épargne.
          </p>
          <div className="note">
            <p>
              <strong>Piste de réflexion.</strong> Si votre entreprise abonde, la question n'est plus
              « PER d'entreprise ou PER individuel ? » mais « jusqu'où remplir le PER d'entreprise
              avant d'ouvrir un autre plan ? ». La réponse la plus courante, dans les situations que nous
              rencontrons : jusqu'au versement qui déclenche l'abondement maximal, puis seulement ensuite
              arbitrer avec les autres solutions (voir notre comparatif{" "}
              <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>).
            </p>
          </div>

          <VideoRempart video={VIDEOS.percoAbondement} />

          <h2 id="frais">Quels frais comparer, et où les trouver ?</h2>
          <p>
            Les frais d'un PER se lisent sur quatre lignes, et il faut les additionner pour comparer :
            les frais sur versement, les frais de gestion annuels du plan, les frais des supports (les fonds
            dans lesquels vous êtes investi) et les frais de transfert ou d'arbitrage. Notre guide{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a> détaille chaque ligne. Pour le
            sujet qui nous occupe, retenez les différences structurelles.
          </p>
          <p>
            Dans un plan d'entreprise, les frais sont négociés pour l'ensemble des salariés, ce qui donne
            souvent un pouvoir de négociation que vous n'avez pas seul. En contrepartie, la gamme de fonds
            proposée est parfois étroite et certains fonds d'entreprise affichent des frais courants
            supérieurs à ceux d'un fonds indiciel (ETF) disponible dans un PER individuel en ligne. Les ordres de
            grandeur publics des grilles que nous suivons montrent des écarts importants : de l'ordre de
            0,5 % à 0,6 % de frais de gestion annuels pour un contrat en ligne, et de 0,6 % à 1 % pour un
            contrat bancaire traditionnel, auxquels s'ajoutent les frais des supports (ces ordres de grandeur sont
            indicatifs et à vérifier sur les grilles tarifaires en vigueur).
          </p>
          <p>
            Sur 25 ans, un point de frais annuels d'écart pèse lourd : à rendement brut identique, il
            réduit le capital final de plusieurs points de pourcentage de façon cumulative. C'est pourquoi la
            comparaison doit porter sur les frais totaux annuels, et non sur les seuls frais de gestion
            affichés en première page. Le document d'information clé (DIC) du plan et le
            relevé annuel d'information indiquent ces frais : demandez-les à votre service des ressources
            humaines ou au teneur de compte. Voir aussi notre guide sur{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">le PER bancaire</a> pour savoir quoi vérifier
            dans une offre de réseau.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ligne de frais</th>
                  <th>Où la trouver</th>
                  <th>Question à poser</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais sur versement</td>
                  <td>Notice d'information du plan</td>
                  <td>Y a-t-il des frais d'entrée sur mes versements, et sur l'abondement ?</td>
                </tr>
                <tr>
                  <td>Frais de gestion annuels</td>
                  <td>Document d'information clé, relevé annuel</td>
                  <td>Combien en pourcentage de l'encours, et qui les paie quand je serai parti ?</td>
                </tr>
                <tr>
                  <td>Frais des supports</td>
                  <td>Fiche de chaque fonds (frais courants)</td>
                  <td>Quel est le coût total de ma répartition, tout compris ?</td>
                </tr>
                <tr>
                  <td>Frais d'arbitrage ou de transfert</td>
                  <td>Grille tarifaire, règlement du plan</td>
                  <td>Combien me coûte un changement de fonds, une sortie du plan ?</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="supports">Les supports : choix restreint ou choix libre ?</h2>
          <p>
            Dans un PER d'entreprise, la gamme de fonds est choisie par l'employeur et le teneur de compte,
            sous le contrôle d'un conseil de surveillance pour les fonds d'épargne salariale. Vous trouvez
            généralement une dizaine de fonds, du monétaire à l'actions, et une gestion pilotée par défaut qui
            réduit progressivement le risque à l'approche de votre âge de départ. La gestion pilotée est une
            solution commode, mais elle impose une trajectoire qui n'est pas forcément la vôtre : si vous
            savez déjà que vous partirez plus tôt ou plus tard que l'âge cible, relisez les règles de
            désensibilisation. Notre guide sur la{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou libre</a> aide à
            trancher.
          </p>
          <p>
            Dans un PER individuel, la gamme dépend de l'organisme : un PER bancaire se limite
            souvent à la gamme maison, un PER chez un assureur en ligne ou un courtier ouvre des centaines de supports,
            dont des ETF à frais réduits. L'étendue du choix est un avantage seulement si vous savez
            l'utiliser : une gamme large mal exploitée ne vaut pas mieux qu'une gamme courte bien conçue. Il
            faut aussi vérifier le profil de risque : un PER investi en actions pendant 20 ans accepte
            des variations importantes de valeur, y compris des baisses temporaires de 30 % ou plus lors
            d'un krach, et ne garantit jamais le capital sur les supports en unités de compte.
          </p>

          <VideoRempart video={VIDEOS.percoPieges} />

          <h2 id="fiscalite">Que change la fiscalité entre les deux plans ?</h2>
          <p>
            Pour les versements volontaires, rien ne change : ils sont déductibles de votre revenu
            imposable dans la limite du plafond personnel (en principe 10 % de vos revenus professionnels
            de l'année précédente, avec un plancher et un plafond exprimés en fonction du PASS, soit pour
            les versements de 2026 un plancher de {euros(PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass / 100)}
            et un plafond de {euros(PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite / 100)},
            calculés sur le PASS 2025, à contrôler sur votre avis d'imposition). La déduction
            réduit l'impôt à proportion de votre tranche marginale d'imposition, et elle se paie à la sortie :
            le capital correspondant aux versements déduits est imposé au barème de l'impôt sur le revenu,
            tandis que la part de gains est soumise au prélèvement forfaitaire unique ({FISCALITE.pfuIR} %
            d'impôt sur le revenu) et aux prélèvements sociaux ({FISCALITE.prelevementsSociaux.per} %
            depuis le 1er janvier 2026).
          </p>
          <p>
            Pour l'épargne salariale placée sur un PER d'entreprise (intéressement, participation), le
            traitement est différent : les sommes sont en principe exonérées d'impôt sur le revenu à
            l'entrée, dans les limites prévues par la loi, mais elles ne sont pas déduites de votre revenu,
            car elles n'y ont jamais été incluses. À la sortie en capital, la part de versements est exonérée
            d'impôt sur le revenu et de prélèvements sociaux, tandis que les gains supportent les
            prélèvements sociaux ; vérifiez la ventilation exacte sur le relevé de votre teneur de compte. Cette distinction explique pourquoi un même
            plan peut contenir plusieurs « compartiments » aux règles de sortie différentes :
            versements volontaires, épargne salariale, versements obligatoires de l'employeur. Votre relevé
            les distingue, et il faut les lire séparément. Pour le détail de la sortie, voir notre guide sur la{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a>.
          </p>
          <div className="note">
            <p>
              Un point souvent oublié : la déduction fiscale n'est pas un cadeau, c'est un report.
              Si votre tranche d'imposition à la retraite est proche de celle d'aujourd'hui, l'avantage
              se réduit à la différence entre les deux, plus les gains de la période. Ce n'est
              pas une raison de renoncer au PER, c'est une raison de ne pas verser mécaniquement le plafond.
              Chiffres et taux en vigueur en {HYPOTHESES_MAJ}, à revérifier chaque année.
            </p>
          </div>

          <h2 id="deblocage">Peut-on récupérer son argent avant la retraite ?</h2>
          <p>
            Dans les deux cas, le blocage est la règle et le déblocage anticipé l'exception. La loi prévoit
            des situations précises : décès du conjoint ou du partenaire de PACS, invalidité, surendettement,
            expiration des droits à l'assurance chômage, cessation d'activité non salariée à la suite d'une
            liquidation judiciaire, affection grave d'un enfant à charge, et l'achat de la résidence principale.
            Ce dernier cas est le plus utilisé, mais il ne s'applique pas à toutes les sommes : les versements obligatoires de
            l'employeur en sont en principe exclus. C'est une raison de plus de lire les compartiments de
            votre plan. Le détail est dans notre guide sur le{" "}
            <a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a>.
          </p>
          <p>
            Il existe une nuance utile pour le PER d'entreprise : le PEE (qui existe toujours, avec un
            blocage de cinq ans) et l'ancien PERCO, prédécesseur du PER collectif, ont leurs propres cas de déblocage. Si vous avez encore un ancien plan, notre guide sur{" "}
            <a href="/guide/debloquer-pee-perco-depart-retraite">le déblocage du PEE et du PERCO au départ
            à la retraite</a> explique ce qui s'applique aujourd'hui.
          </p>

          <h2 id="depart">Que devient le PER d'entreprise quand on quitte son employeur ?</h2>
          <p>
            C'est la question que posent le plus souvent les salariés au moment d'une démission, d'une
            rupture conventionnelle ou d'un licenciement. La réponse est rassurante sur le principal :
            votre épargne vous appartient et reste investie, vous ne la perdez pas. Le plan
            d'entreprise est conservé, vous ne pouvez simplement plus y verser (sauf si le règlement le
            permet) et vous ne bénéficiez plus de l'abondement.
          </p>
          <p>
            Le point sensible est le coût. Pendant que vous êtes salarié, l'employeur prend souvent en
            charge tout ou partie des frais de tenue de compte. Après votre départ, ces frais peuvent
            revenir à votre charge, selon le règlement du plan et la législation en vigueur. Ils sont
            généralement modestes en euros, mais ils s'appliquent chaque année, quelle que soit la valeur de
            votre épargne : sur un petit encours, ils pèsent proportionnellement plus. C'est le moment
            de comparer le coût du plan conservé avec celui d'un transfert.
          </p>
          <p>
            Trois options s'offrent à vous. Conserver le plan, si ses frais restent faibles et ses supports
            satisfaisants. Le transférer vers un PER individuel, pour choisir librement l'organisme et les
            supports. Ou le transférer vers le plan du nouvel employeur, s'il en propose un, afin de
            regrouper votre épargne et de profiter de l'abondement du nouvel employeur. Dans les trois
            cas, ne décidez pas sous la pression des premières semaines : votre épargne ne se déprécie pas à
            cause du délai, alors qu'un transfert mal choisi peut vous coûter plusieurs années de frais.
          </p>

          <h2 id="transfert">Comment transférer, et à quel prix ?</h2>
          <p>
            Le transfert d'un PER vers un autre est un droit. La demande se fait auprès du nouvel
            organisme, qui se charge de la procédure auprès de l'ancien. Les frais de transfert sont plafonnés par
            la loi : au maximum 1 % de l'épargne accumulée si le plan est détenu depuis moins de cinq ans, et
            aucun frais au-delà. L'ancien gestionnaire d'un PER individuel dispose de deux mois pour transmettre
            les fonds ; pour un PER d'entreprise collectif, le délai maximal est de trois mois. Attention :
            tant que vous êtes salarié de l'entreprise, le PER collectif ne peut être transféré qu'une fois
            tous les trois ans ; après votre départ, cette limite ne s'applique plus (source : fiche PER de
            service-public.gouv.fr, à relire au moment du transfert). Notre guide{" "}
            <a href="/guide/transferer-son-per-frais-demarche">transférer son PER</a> détaille la
            démarche pas à pas.
          </p>
          <p>
            Avant de transférer, faites un calcul simple : frais annuels actuels, frais annuels du nouveau plan,
            frais de transfert éventuels, et durée avant la retraite. Un transfert qui économise 0,5 point
            de frais annuels et coûte 1 % une fois est amorti en deux ans environ, à rendement égal des supports. Sur 15 ans
            restants, l'économie de frais dépasse nettement le coût du transfert. En revanche, un transfert qui économise 0,1 point sur un encours très faible n'a pas
            d'intérêt, et fait perdre du temps. Autre précaution : si une partie de votre épargne figure
            dans un compartiment à règles particulières, vérifiez que le plan d'accueil les reprend
            sans les dénaturer (par exemple le caractère obligatoire de certaines sorties).
          </p>

          <h2 id="cas">Quatre situations types</h2>
          <p>
            Les cas suivants sont des illustrations pédagogiques, pas des recommandations personnelles.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Piste la plus courante</th>
                  <th>Point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Salarié, employeur qui abonde, frais du plan raisonnables</td>
                  <td>Remplir le plan d'entreprise jusqu'à l'abondement maximal</td>
                  <td>Conditions de l'abondement en cas de départ</td>
                </tr>
                <tr>
                  <td>Salarié, plan d'entreprise sans abondement, supports chers</td>
                  <td>Comparer avec un PER individuel à frais réduits</td>
                  <td>Frais de transfert, perte éventuelle d'avantages tarifaires</td>
                </tr>
                <tr>
                  <td>Salarié qui change d'employeur</td>
                  <td>Comparer conservation, transfert vers le nouveau plan ou PER individuel</td>
                  <td>Frais de tenue de compte après le départ</td>
                </tr>
                <tr>
                  <td>Cadre à forte tranche d'imposition avec plafond non utilisé</td>
                  <td>Mobiliser plan d'entreprise et PER individuel dans le plafond personnel</td>
                  <td>Imposition à la sortie, cohérence avec le reste du patrimoine</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="inconvenients">Les inconvénients de chaque formule</h2>
          <p>
            Un article honnête dit aussi ce qui coûte. Le PER d'entreprise peut imposer des supports
            limités, des frais de tenue de compte à votre charge après le départ et un règlement que
            vous ne contrôlez pas. L'abondement peut être conditionné à une ancienneté ou supprimé par
            l'employeur lors d'une renégociation. Le PER individuel, lui, n'offre aucune aide de
            l'employeur, expose à des frais élevés si on le souscrit au guichet d'une banque sans
            comparer, et demande de choisir soi-même ses supports, ce qui est un avantage pour certains et une
            source d'erreurs pour d'autres.
          </p>
          <p>
            Dans les deux cas, l'argent est bloqué jusqu'à la retraite hors cas exceptionnels, le capital n'est
            pas garanti sur les unités de compte, la fiscalité de sortie peut être lourde pour un
            retraité à forte tranche, et la réglementation peut évoluer (voir notre guide sur les{" "}
            <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques fiscaux
            et réglementaires</a>). Le PER n'est donc pas la réponse à tout : pour certains profils,
            l'assurance-vie ou un autre placement conviennent mieux, ce que nous expliquons dans
            notre guide sur <a href="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</a>.
          </p>

          <h2 id="verifier">Les documents à demander avant de choisir</h2>
          <ul>
            <li>Le règlement ou la notice du plan d'entreprise, avec les règles d'abondement et de sortie.</li>
            <li>Le document d'information clé et la grille de frais, y compris après un départ de l'entreprise.</li>
            <li>La liste des supports avec leurs frais courants et la règle de la gestion pilotée.</li>
            <li>Pour un PER individuel, la même documentation, et la liste des supports accessibles.</li>
            <li>Votre dernier avis d'imposition, qui indique le plafond de déduction disponible.</li>
            <li>La confirmation écrite des frais de transfert et des délais, avant toute signature.</li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on avoir un PER d'entreprise et un PER individuel en même temps ?</h3>
          <p>
            Oui, rien ne l'interdit. Le plafond de déduction est personnel et se partage entre vos
            plans ; pour un salarié, il est aussi diminué de l'abondement et des cotisations
            d'entreprise versées sur les plans retraite. Tenir deux plans a un coût de gestion et demande plus de suivi, ce qui ne se justifie que
            si chacun apporte quelque chose : l'abondement pour l'un, la liberté de choix pour l'autre.
          </p>
          <h3>L'abondement est-il perdu si je quitte l'entreprise ?</h3>
          <p>
            L'abondement déjà versé sur votre plan vous appartient, il est investi avec le reste de
            votre épargne. Ce que vous perdez en partant, c'est la possibilité d'en recevoir de nouveaux.
            Les conditions précises dépendent du règlement du plan.
          </p>
          <h3>Mon employeur doit-il continuer à payer les frais après mon départ ?</h3>
          <p>
            Pas nécessairement. Selon le règlement du plan, les frais de tenue de compte peuvent
            être mis à votre charge après votre départ. Demandez la grille applicable aux anciens salariés
            avant de décider de conserver le plan.
          </p>
          <h3>Un transfert fait-il perdre la déduction fiscale déjà obtenue ?</h3>
          <p>
            Non. La déduction est acquise l'année du versement. Le transfert entre PER ne constitue pas
            une sortie et ne déclenche pas d'imposition, à condition d'être fait de plan à plan, sans que
            l'argent passe par votre compte.
          </p>
          <h3>Le PER d'entreprise est-il plus sûr qu'un PER individuel ?</h3>
          <p>
            Pas en soi. La sécurité dépend des supports choisis et de la solidité de l'organisme teneur de
            compte, pas du caractère collectif ou individuel du plan. Dans les deux cas, les unités de
            compte portent un risque de perte en capital.
          </p>
          <h3>Que faire d'un ancien PERCO ou PEE ?</h3>
          <p>
            Le PEE existe toujours ; le PERCO n'est plus proposé depuis le 1er octobre 2020, mais les
            plans existants continuent de fonctionner et peuvent être transférés vers un PER, qui a ses
            propres règles de déblocage. Relisez votre dernier relevé et consultez notre guide
            sur le PEE et le PERCO avant toute décision.
          </p>
          <h3>À partir de quel âge faut-il se poser ces questions ?</h3>
          <p>
            Dès que vous avez un plan d'entreprise ouvert, car l'abondement s'obtient dès les premiers
            versements. Voir notre guide sur <a href="/guide/a-quel-age-commencer-per">l'âge auquel
            commencer un PER</a>.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Résolution : un abondement de l'employeur l'emporte le plus souvent sur la différence de
            frais entre un plan collectif et un plan individuel, donc le plan d'entreprise passe en
            premier tant qu'il abonde. Sans abondement, la comparaison porte sur les frais totaux, la
            qualité des supports et la souplesse. Rappel : ne rien décider, c'est laisser un plan
            ouvert dont les frais peuvent changer après votre départ, ou passer à côté d'une aide que l'on ne
            retrouvera pas. Étape suivante : lire votre notice, demander la grille de frais, puis comparer ligne
            à ligne avec notre guide sur <a href="/guide/combien-coute-un-per">le coût d'un PER</a>. Notre
            rôle : EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), peut vous
            aider à lire ces documents lors d'un échange gratuit, sans engagement.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas
              compte de votre situation, de vos objectifs ni de votre horizon. Les règles et seuils cités
              sont ceux connus en {HYPOTHESES_MAJ} ; vérifiez-les sur service-public.gouv.fr et dans
              les documents de votre plan avant toute décision.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un plan d'entreprise et un PER individuel à comparer ?" button="Réserver mon bilan retraite gratuit" to="/bilan-retraite" />
    </>
  );
}
