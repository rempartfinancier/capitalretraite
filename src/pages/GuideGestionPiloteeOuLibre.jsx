import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FRAIS_TYPES,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

// Moyenne d'une fourchette { min, max } de hypotheses.js.
const moy = (fourchette) => (fourchette.min + fourchette.max) / 2;

// Capitalisation d'une somme unique à taux constant (hypothèse illustrative).
const croissance = (capital, tauxPct, annees) =>
  capital * Math.pow(1 + tauxPct / 100, annees);

// Frais annuels cumulés typiques d'un contrat internet en gestion libre
// (contrat + supports ETF), milieu de fourchette.
const fraisLibreInternet =
  moy(FRAIS_TYPES.contratInternet.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratInternet.fraisSupports);

// Même contrat, en gestion pilotée : on ajoute le surcoût de mandat.
const fraisPiloteeInternet = fraisLibreInternet + moy(FRAIS_TYPES.gestionPiloteeSurcout);

// Frais annuels cumulés typiques d'un contrat bancaire traditionnel
// (contrat + fonds maison), milieu de fourchette.
const fraisLibreBancaire =
  moy(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle) +
  moy(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports);

const fraisPiloteeBancaire = fraisLibreBancaire + moy(FRAIS_TYPES.gestionPiloteeSurcout);

export default function GuideGestionPiloteeOuLibre() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparatif</span>
          <h1>Gestion pilotée ou gestion libre : que choisir pour son PER ou son assurance-vie ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> prenez la gestion pilotée si vous n'avez ni le temps ni
              l'envie de suivre vos placements : un gérant choisit pour vous, contre des frais de
              mandat supplémentaires. Préférez la gestion libre si vous êtes prêt à répartir votre
              épargne vous-même et à la revoir une ou deux fois par an. Vérifiez d'abord où vous en
              êtes. Sur un plan d'épargne retraite (PER), la gestion pilotée à horizon s'applique par
              défaut depuis la loi PACTE, et c'est à vous de demander à en sortir. Sur une
              assurance-vie classique, la gestion libre reste la norme et la gestion pilotée se
              souscrit par un mandat.
            </p>
          </div>
          <p>
            Quand on ouvre un PER chez son assureur ou à la banque, on coche rarement une case
            « gestion ». On répond à un questionnaire de risque, on signe, et l'épargne est gérée
            selon un profil, sans que l'on ait toujours compris qu'il existait une autre possibilité.
            Avec une assurance-vie, c'est souvent l'inverse : le capital dort depuis des années sur
            un ou deux supports choisis à la souscription, et personne n'a jamais parlé de gestion
            pilotée. Beaucoup d'épargnants ne savent donc pas quel mode de gestion s'applique à
            chacun de leurs contrats.
          </p>
          <p>
            Dans la gestion pilotée (aussi appelée gestion profilée ou gestion sous mandat), vous
            confiez à un professionnel la répartition de votre épargne entre grandes familles de
            placements. Dans la gestion libre, vous la décidez vous-même, support par support. Le
            choix se pose pour un PER, une assurance-vie, voire un compte-titres. Nous comparons ici
            les frais, la souplesse au moment des retraits et le travail que chaque formule vous
            demande.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definitions">Comment fonctionnent la gestion libre et la gestion pilotée ?</a></li>
              <li><a href="#per-defaut">Sur un PER, pourquoi la gestion pilotée à horizon est-elle le mode par défaut ?</a></li>
              <li><a href="#av-defaut">Sur une assurance-vie, pourquoi est-ce l'inverse ?</a></li>
              <li><a href="#cout">Combien coûte la gestion pilotée ?</a></li>
              <li><a href="#rigidite">Gestion pilotée et retraits : ce que vous ne pouvez plus choisir</a></li>
              <li><a href="#tableau">Gestion pilotée ou gestion libre : tableau comparatif</a></li>
              <li><a href="#choisir">Comment choisir selon votre profil ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
            </ol>
          </div>

          <h2 id="definitions">Comment fonctionnent la gestion libre et la gestion pilotée ?</h2>
          <p>
            En gestion libre, vous choisissez vous-même, dans la liste des supports
            proposés par votre contrat, où placer votre épargne et dans quelles proportions : fonds
            en euros (le support garanti en capital des contrats français), unités de compte (des
            supports d'investissement dont la valeur fluctue, non garantis), fonds actions, fonds
            obligataires, ETF (des fonds cotés en bourse qui répliquent un indice à frais réduits).
            Vous décidez seul de la répartition de départ et de ses ajustements. Personne
            n'intervient à votre place, et personne ne vous facture de frais supplémentaires. Si
            vous ne faites rien pendant dix ans, rien ne change, sauf le poids de chaque support :
            ceux qui montent prennent peu à peu plus de place que prévu.
          </p>
          <p>
            En gestion pilotée, vous répondez à un questionnaire (durée du placement, tolérance aux
            pertes, objectifs) et l'on vous classe dans un profil type : prudent, équilibré,
            dynamique, parfois décliné en cinq ou six paliers plus fins. Un gérant ou un algorithme
            répartit ensuite votre épargne entre les supports du contrat selon des règles définies à
            l'avance. Vous signez pour cela un mandat de gestion, qui autorise le gérant à acheter
            et à vendre sans vous demander votre accord à chaque mouvement. Le mandat a son propre
            coût, en plus des frais du contrat et des fonds.
          </p>
          <p>
            Dans la gestion pilotée « à horizon », le profil évolue tout seul à mesure que la
            retraite (ou l'échéance visée) approche. La part d'actifs risqués (actions, immobilier)
            diminue progressivement au profit d'actifs plus stables (fonds en euros, obligations),
            sans que vous ayez rien à faire. À l'inverse, un profil fixe, « équilibré » par exemple,
            garde la même répartition jusqu'à ce que vous en changiez. C'est la gestion à horizon
            qui s'applique par défaut sur les PER depuis la loi PACTE de 2019.
          </p>

          <h2 id="per-defaut">Sur un PER, pourquoi la gestion pilotée à horizon est-elle le mode par défaut ?</h2>
          <p>
            Parce que la loi PACTE l'a prévu ainsi, pour tout PER (plan d'épargne retraite), sauf si
            l'épargnant demande explicitement la gestion libre. Si vous ne cochez aucune case
            particulière à l'ouverture, votre épargne est gérée selon un profil « horizon
            retraite », dont le nom et les paliers varient d'un gestionnaire à l'autre et qui
            devient plus prudent avec le temps.
          </p>
          <p>
            Les paliers sont généralement définis par le nombre d'années restant avant l'âge de
            départ déclaré. Tant que l'échéance est lointaine (plus de dix ans, par exemple),
            l'épargne reste largement investie en supports dynamiques, actions notamment. Sur 20 à
            30 ans, les grands indices actions mondiaux ont rapporté entre{" "}
            {pct(RENDEMENTS.ucActionsLongTerme.min)} et {pct(RENDEMENTS.ucActionsLongTerme.max)}{" "}
            par an, dividendes réinvestis et avant frais. Cette moyenne comprend des années
            fortement négatives et ne préjuge pas des performances futures. À l'approche de
            l'échéance, les actions sont vendues par tranches au profit du fonds en euros ou de
            fonds obligataires, jusqu'à ce que l'épargne soit très majoritairement sécurisée dans les
            dernières années avant la retraite.
          </p>
          <p>
            Ce choix se défend. L'argent d'un PER est bloqué jusqu'à la retraite, sauf cas de
            déblocage anticipé prévus par la loi. Si les marchés chutent l'année précédant le
            départ, l'épargnant n'a plus le temps d'attendre que le capital se reconstitue. Or la
            plupart des gens ne rééquilibrent jamais leurs placements d'eux-mêmes en vieillissant.
            La gestion à horizon le fait pour eux, qu'ils ouvrent leur relevé ou non.
          </p>
          <p>
            Vous pouvez en sortir si vous souhaitez garder la main, ou si le calendrier vous paraît
            trop prudent ou trop tardif par rapport à votre date de départ. Le passage en gestion
            libre se demande généralement en quelques clics dans l'espace client ou par un courrier
            au gestionnaire. Pour les paliers d'âge et les frais observés sur ce type de contrat,
            lisez notre page sur{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">
              le PER bancaire et sa gestion pilotée à horizon
            </a>
            .
          </p>

          <h2 id="av-defaut">Sur une assurance-vie, pourquoi est-ce l'inverse ?</h2>
          <p>
            Aucune loi n'y impose de mode de gestion par défaut, et la gestion libre est restée la
            norme. À la souscription, vous répartissez vous-même votre versement entre fonds en
            euros et unités de compte. Cette répartition ne change que si vous en donnez
            l'instruction : l'assureur ne touche jamais de lui-même à un contrat en gestion libre.
            Pour passer en gestion pilotée, il faut signer un mandat de gestion en plus du contrat,
            et ce mandat est facturé à part.
          </p>
          <p>
            Sur un PER, demandez-vous donc si vous voulez reprendre la main. Sur une assurance-vie,
            demandez-vous si vous avez intérêt à la confier à quelqu'un. Faute de le savoir, on se
            retrouve facilement avec un PER géré sans l'avoir demandé et une assurance-vie dont
            personne ne s'occupe. Les pièges de la gestion pilotée en assurance-vie sont détaillés
            dans{" "}
            <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">
              pourquoi une assurance-vie rapporte parfois si peu
            </a>
            .
          </p>

          <h2 id="cout">Combien coûte la gestion pilotée ?</h2>
          <p>
            Entre {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} et{" "}
            {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} de l'encours géré par an (ordre de grandeur
            de marché, révisé en {HYPOTHESES_MAJ}). Ce surcoût de mandat s'ajoute à deux couches
            déjà présentes dans tout contrat : les frais de gestion annuels prélevés par l'assureur
            et les frais courants de chaque fonds que le gérant sélectionne.
          </p>
          <p>
            Le tableau compare deux contrats typiques, en prenant le milieu des fourchettes. Avec un
            contrat internet investi en supports indiciels (ETF), vous payez environ{" "}
            {pct(fraisLibreInternet)} par an en gestion libre et {pct(fraisPiloteeInternet)} avec un
            mandat. Avec un contrat bancaire traditionnel investi en fonds « maison », la gestion
            libre revient déjà à environ {pct(fraisLibreBancaire)} par an, et le total approche{" "}
            {pct(fraisPiloteeBancaire)} en gestion pilotée. Dans cet exemple, un contrat internet
            avec mandat coûte donc nettement moins cher qu'un contrat bancaire sans mandat : regardez
            le prix du contrat avant celui de la gestion.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Configuration (hypothèse illustrative)</th>
                  <th>Frais annuels cumulés en gestion libre</th>
                  <th>Frais annuels cumulés en gestion pilotée</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contrat internet, supports ETF</td>
                  <td>{pct(fraisLibreInternet)}</td>
                  <td>{pct(fraisPiloteeInternet)}</td>
                </tr>
                <tr>
                  <td>Contrat bancaire traditionnel, fonds « maison »</td>
                  <td>{pct(fraisLibreBancaire)}</td>
                  <td>{pct(fraisPiloteeBancaire)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Cet écart se cumule d'une année sur l'autre. Supposons le même rendement brut dans les
            deux cas, {pct(RENDEMENTS.ucActionsLongTerme.moyen)} par an, soit la moyenne annualisée
            historique des grands indices actions mondiaux, que rien ne garantit pour l'avenir.
            30 000 € placés 15 ans sur un contrat internet en gestion libre à{" "}
            {pct(fraisLibreInternet)} de frais deviendraient environ{" "}
            {euros(croissance(30000, RENDEMENTS.ucActionsLongTerme.moyen - fraisLibreInternet, 15))}
            , contre environ{" "}
            {euros(
              croissance(30000, RENDEMENTS.ucActionsLongTerme.moyen - fraisPiloteeInternet, 15)
            )}{" "}
            avec un mandat de gestion pilotée sur le même contrat. L'écart est de près de{" "}
            {euros(
              croissance(30000, RENDEMENTS.ucActionsLongTerme.moyen - fraisLibreInternet, 15) -
                croissance(30000, RENDEMENTS.ucActionsLongTerme.moyen - fraisPiloteeInternet, 15)
            )}
            . Les rendements réels ne sont jamais aussi réguliers, mais ce calcul donne une idée du
            prix de la délégation. À vous de le comparer au temps qu'elle vous fait gagner.
          </p>
          <p>
            À notre avis, ce prix se justifie si, livré à vous-même, vous laisseriez votre épargne
            dormir en fonds en euros pendant vingt ans. Une épargne à laquelle on ne touche pas
            pendant des décennies peut, selon les marchés, coûter plus cher qu'un mandat. Il se
            justifie beaucoup moins si vous connaissez les grandes catégories de supports et que
            vous acceptez d'y consacrer quelques dizaines de minutes par an. Avant de signer un
            mandat, demandez deux chiffres par écrit : son coût annuel, et les frais courants moyens
            des fonds utilisés dans votre profil. Le second est souvent oublié, alors qu'il peut
            dépasser le premier.
          </p>

          <h2 id="rigidite">Gestion pilotée et retraits : ce que vous ne pouvez plus choisir</h2>
          <p>
            Un profil piloté fonctionne d'un bloc, et l'on s'en aperçoit souvent le jour où l'on a
            besoin de l'argent. Vous ne pouvez pas y choisir une ligne plutôt qu'une autre. Chaque
            versement, chaque retrait, chaque mouvement décidé par le gérant s'applique en
            proportion à tous les supports du profil.
          </p>
          <p>
            Prenons un profil composé de 70 % d'actions et de 30 % de fonds en euros. Un retrait
            vend 70 % d'actions et 30 % de fonds en euros, quel que soit l'état des marchés ce jour-là. Si les actions viennent de baisser et que vous devez récupérer une somme pour
            une dépense imprévue ou pour vos premiers mois de retraite, vous ne pouvez pas puiser
            d'abord dans la partie sécurisée en attendant que les actions remontent. En gestion
            libre, c'est la première chose à faire. Dans un mandat qui traite le profil comme un
            tout, c'est en général impossible, même si les modalités exactes dépendent de chaque
            contrat.
          </p>
          <p>
            Le problème se pose surtout à la retraite, quand l'épargne sert à compléter la pension
            chaque mois. Les retraits tombent alors à date fixe, que les marchés soient hauts ou
            bas, et c'est là que pouvoir choisir ce que l'on vend compte le plus. Un profil réglé
            sur un questionnaire rempli des années plus tôt s'y adapte mal. L'inconvénient est
            moindre sur un profil à horizon arrivé à son terme, puisqu'il ne contient plus beaucoup
            d'actions. Il reste entier sur un profil fixe « dynamique » ou « équilibré » que l'on a
            oublié de revoir.
          </p>
          <p>
            En gestion libre, vous pouvez consommer d'abord le fonds en euros ou les obligations les
            années où les actions baissent, et prendre dans les actions les années où elles ont bien
            monté. Il faut pour cela suivre ses supports, prendre ces décisions au bon moment et
            garder son sang-froid : la tentation de vendre au pire moment, en pleine panique, existe
            aussi quand on gère seul.
          </p>

          <h2 id="tableau">Gestion pilotée ou gestion libre : tableau comparatif</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Gestion pilotée</th>
                  <th>Gestion libre</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Coût</td>
                  <td>
                    Surcoût de mandat de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à{" "}
                    {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an, en plus des frais du
                    contrat et des fonds sous-jacents
                  </td>
                  <td>Aucun frais de délégation, seulement les frais du contrat et des fonds</td>
                </tr>
                <tr>
                  <td>Temps requis</td>
                  <td>Minimal : questionnaire initial, puis suivi passif</td>
                  <td>Régulier : choix initial, suivi et rééquilibrages à faire soi-même</td>
                </tr>
                <tr>
                  <td>Connaissances nécessaires</td>
                  <td>Faibles : le gérant prend les décisions techniques</td>
                  <td>Comprendre les grandes classes d'actifs et leurs risques</td>
                </tr>
                <tr>
                  <td>Flexibilité des retraits</td>
                  <td>
                    Faible : retrait proportionnel sur l'ensemble des lignes du profil, quel que
                    soit l'état des marchés
                  </td>
                  <td>Totale : vous choisissez le support à vendre en premier</td>
                </tr>
                <tr>
                  <td>Sécurisation à l'approche de l'échéance</td>
                  <td>
                    Automatique et progressive sur les profils « à horizon »
                  </td>
                  <td>Manuelle : à vous de l'anticiper et de la faire</td>
                </tr>
                <tr>
                  <td>Mode par défaut sur un PER</td>
                  <td>Oui, depuis la loi PACTE (gestion pilotée à horizon)</td>
                  <td>Non, à demander explicitement</td>
                </tr>
                <tr>
                  <td>Mode par défaut sur une assurance-vie classique</td>
                  <td>Non, il faut signer un mandat de gestion</td>
                  <td>Oui</td>
                </tr>
                <tr>
                  <td>Adapté à qui</td>
                  <td>
                    Ceux qui n'ont ni le temps ni l'envie de suivre leurs placements, ou qui veulent
                    une sécurisation automatique avant la retraite
                  </td>
                  <td>
                    Ceux qui sont prêts à suivre leurs placements et à l'aise avec les grandes
                    classes d'actifs, ou qu'un conseiller aide à décider
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="choisir">Comment choisir selon votre profil ?</h2>
          <p>
            Regardez d'abord le temps que vous y consacrerez. En gestion libre, il faut revoir ses
            placements au moins une à deux fois par an, comprendre pourquoi un fonds obligataire
            baisse quand les taux montent et décider soi-même quand vendre une partie de ses
            actions. Si cela ne vous intéresse pas, et vous en avez parfaitement le droit, la gestion
            pilotée vous rendra service, à condition d'en connaître le coût.
          </p>
          <p>
            Regardez ensuite la date de votre retraite. Plus elle est proche, plus la sécurisation
            automatique d'un profil à horizon est utile, sauf si vous êtes assez rigoureux pour
            réduire vous-même la part des actions au bon moment. Vérifiez aussi l'âge de départ
            enregistré dans votre contrat. Le calendrier en dépend entièrement, et un âge déclaré à
            l'ouverture n'est pas forcément celui auquel vous partirez.
          </p>
          <p>
            Demandez-vous enfin si vous voulez de l'aide pour l'ensemble de votre retraite. La
            gestion pilotée applique la même recette à tous les épargnants d'un même profil. C'est
            une version standardisée de l'accompagnement, qui porte sur un seul contrat et ne remplace
            pas une réflexion sur votre impôt, vos autres placements et vos projets. Si c'est ce que
            vous cherchez, lisez{" "}
            <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">
              faut-il un conseiller, ou peut-on gérer seul sa retraite
            </a>
            .
          </p>
          <p>
            Vous pouvez aussi partager votre épargne, si le contrat le permet : gérer vous-même les
            supports que vous comprenez bien et confier le reste à un mandat. Si vous avez deux
            contrats, un PER piloté et une assurance-vie en gestion libre se complètent bien : le
            premier devient prudent tout seul à l'approche de la retraite, la seconde vous laisse
            choisir ce que vous vendez quand vous avez besoin d'argent.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on changer de mode de gestion en cours de contrat ?</h3>
          <p>
            Oui, en général. Pour passer de la gestion libre à la gestion pilotée, vous signez un
            mandat. Dans l'autre sens, une simple demande de résiliation du mandat suffit
            généralement, sans frais de sortie particuliers la plupart du temps. Vérifiez les
            conditions générales de votre contrat : certains établissements imposent un délai de
            préavis.
          </p>
          <h3>La gestion pilotée garantit-elle un meilleur rendement que la gestion libre ?</h3>
          <p>
            Non, aucune des deux formules ne garantit un rendement supérieur à l'autre. Avec un
            mandat, vous payez une méthode : une répartition décidée par un professionnel et, sur un
            profil à horizon, une baisse automatique de la part d'actions avant l'échéance. Les
            pertes éventuelles restent à votre charge.
          </p>
          <h3>Sur un PER, dois-je obligatoirement accepter la gestion pilotée à horizon ?</h3>
          <p>
            Non. Elle s'applique par défaut depuis la loi PACTE si vous ne demandez rien, mais vous
            pouvez réclamer la gestion libre au gestionnaire de votre PER. Le délai, le formulaire et
            les éventuels frais d'arbitrage figurent dans votre contrat.
          </p>
          <h3>Une gestion pilotée à horizon convient-elle à tous les profils de PER ?</h3>
          <p>
            Elle convient bien si vous partez à l'âge prévu et utilisez votre épargne à ce
            moment-là. Elle convient moins si vous comptez, par exemple, continuer à travailler
            après la liquidation de votre pension (voir notre guide sur{" "}
            <a href="/guide/cumul-emploi-retraite-comment-ca-marche">
              le cumul emploi-retraite
            </a>
            ). Vous aurez alors besoin du capital plus tard que la date retenue par le profil, qui
            aura vendu vos actions trop tôt.
          </p>
          <h3>La gestion pilotée coûte-t-elle le même prix sur tous les contrats ?</h3>
          <p>
            Non. Le surcoût de mandat varie sensiblement d'un établissement à l'autre, à peu près
            entre {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} et{" "}
            {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an. Il s'ajoute toujours aux frais du
            contrat et des fonds.
          </p>
          <h3>Peut-on avoir une gestion pilotée sur un PEA ou un compte-titres ?</h3>
          <p>
            Certains établissements proposent des offres de gestion sous mandat sur PEA (plan
            d'épargne en actions) ou compte-titres, mais c'est moins répandu et moins standardisé
            que sur le PER ou l'assurance-vie.
          </p>
          <h3>La gestion pilotée protège-t-elle vraiment contre une baisse des marchés juste avant la retraite ?</h3>
          <p>
            Elle réduit ce risque, puisqu'elle diminue la part d'actifs risqués à l'approche de
            l'échéance déclarée. Elle ne le supprime pas : le calendrier est le même pour tous et
            calé sur une date théorique. Si vous partez plus tôt que prévu, une part encore
            importante de votre épargne peut se trouver en actions.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Pendant les années d'épargne, la gestion pilotée est un bon choix pour qui ne s'occupera
            pas de son contrat, surtout si le mandat est dans le bas de la fourchette de prix. Au
            moment des retraits, nous préférons la gestion libre, parce qu'elle permet de choisir ce
            que l'on vend. Il est donc utile de reposer la question quelques années avant le départ,
            même si le mandat vous convenait jusque-là. Dans les deux cas, les unités de compte
            peuvent faire perdre une partie du capital investi.
          </p>
          <p>
            Avant tout, ouvrez vos contrats et regardez quel mode s'applique. Si vous n'avez rien
            demandé, votre PER est en gestion pilotée à horizon et votre assurance-vie classique en
            gestion libre.
          </p>
          <p>
            Pour choisir ou changer de contrat, voyez notre page sur{" "}
            <a href="/strategies/per">le PER</a>, notre comparatif{" "}
            <a href="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</a> et notre guide{" "}
            <a href="/strategies/assurance-vie-retraite">assurance-vie et retraite</a>. La page{" "}
            <a href="/strategies/decumulation">décumulation</a> traite de l'ordre et du rythme des
            retraits.
          </p>
          <p>
            Le <a href="/simulateur-retraite">simulateur de retraite</a> estime le capital que vous
            pourriez réunir. Vous trouverez aussi le reste de nos guides sur la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, et ceux qui
            s'adressent aux <a href="/salaries">salariés</a>, aux{" "}
            <a href="/independants">indépendants</a> et aux{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <div className="note">
            <p>
              Cette page décrit des mécanismes communs à la plupart des contrats du marché. Les frais
              de mandat, les paliers et les supports disponibles varient d'un établissement à l'autre
              et se vérifient dans les conditions générales du vôtre. Les chiffres sont des ordres de
              grandeur ou des hypothèses de calcul ({HYPOTHESES_MAJ}) ; les performances passées ne
              préjugent pas des performances futures. Cette page ne constitue pas un
              conseil en investissement personnalisé ; un{" "}
              <a href="/bilan-retraite">bilan retraite gratuit</a> permet d'examiner vos contrats
              et le mode de gestion qui s'y applique.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">Assurance-vie à 55 ans : fonds euros ou UC ?</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Vérifions ensemble le mode de gestion de vos contrats retraite"
        button="Demander mon bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
