import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { GARANTIES, HYPOTHESES_MAJ, euros } from "../components/hypotheses.js";

export default function GuideChoisirIntermediaireAvLuxembourgeoise() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie luxembourgeoise</span>
          <h1>Assurance-vie luxembourgeoise : par qui passer, et combien cela coûte-t-il ?</h1>
          <p className="sub">Courtier, conseiller en gestion de patrimoine, banque privée, plateforme en ligne : la rémunération de chacun, les questions à poser et les pièges. Mis à jour le 21 décembre 2026.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un contrat d'assurance-vie luxembourgeois passe presque toujours
              par un intermédiaire. Celui-ci est payé par vous (frais d'entrée, honoraires) ou par
              l'assureur (une part des frais de gestion), et sa rémunération pèse sur le coût total du
              contrat autant que la grille de l'assureur. Avant de signer, demandez par écrit la totalité
              des frais, qui est payé et combien, et vérifiez l'immatriculation de l'intermédiaire sur le
              registre officiel.
            </p>
          </div>

          <p>
            Vous avez plusieurs centaines de milliers d'euros à placer et on vous a parlé du Luxembourg : son
            « triangle de sécurité », sa neutralité fiscale, sa gamme de supports élargie. Reste à savoir
            à qui s'adresser et ce que vous paierez, une fois additionnés les frais de l'assureur et la
            rémunération de celui qui vous propose le contrat. Peu de comparatifs en parlent. Vous
            craignez peut-être de payer deux fois, ou de recevoir une recommandation qui sert d'abord
            celui qui la fait, et cette crainte est raisonnable. Cet article donne des ordres de grandeur,
            dit ce que nous ne savons pas et liste les questions à poser.
          </p>
          <p>
            Pour comprendre ce que le contrat apporte, lisez d'abord notre guide sur{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a>. Pour la
            souscription elle-même, voyez{" "}
            <a href="/guide/ouvrir-assurance-vie-luxembourgeoise-etapes">l'ouverture étape par étape</a>.
            Ici, nous parlons de ce qui se passe avant la signature : le choix de la personne ou de la
            structure qui vous accompagne.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#pourquoi">Pourquoi ne peut-on pas souscrire seul, comme un contrat en ligne français ?</a></li>
              <li><a href="#qui">Qui peut vous proposer un contrat luxembourgeois ?</a></li>
              <li><a href="#remuneration">Comment l'intermédiaire est-il payé ?</a></li>
              <li><a href="#couts">Combien cela coûte-t-il, tout compris ?</a></li>
              <li><a href="#exemple">Un exemple chiffré sur dix ans</a></li>
              <li><a href="#comparatif">Courtier, conseiller indépendant, banque privée, plateforme : le comparatif</a></li>
              <li><a href="#conflits">Les conflits d'intérêts à connaître</a></li>
              <li><a href="#verifier">Comment vérifier un intermédiaire ?</a></li>
              <li><a href="#questions">Les dix questions à poser avant de signer</a></li>
              <li><a href="#securite">Ce que l'intermédiaire ne change pas à la sécurité du contrat</a></li>
              <li><a href="#quand-eviter">Quand éviter le contrat luxembourgeois ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant de signer</a></li>
            </ol>
          </div>

          <h2 id="pourquoi">Pourquoi ne peut-on pas souscrire seul, comme un contrat en ligne français ?</h2>
          <p>
            Les assureurs luxembourgeois s'adressent aux clients français en libre prestation de services
            (LPS), c'est-à-dire depuis le Luxembourg. Le Commissariat aux assurances (CAA) contrôle leur
            solvabilité, et l'administration française la fiscalité applicable en France. Dans la
            pratique, la quasi-totalité de ces contrats est distribuée par des intermédiaires.
          </p>
          <p>
            Il y a deux raisons à cela. Ces contrats visent des patrimoines importants, avec un montant
            minimal d'entrée élevé (de l'ordre de plusieurs dizaines à plusieurs centaines de milliers
            d'euros selon l'assureur et la formule, à vérifier auprès de chaque distributeur). Et la
            souscription demande un dossier de connaissance du client plus lourd. Un particulier qui
            s'adresserait directement à un assureur luxembourgeois trouverait rarement un guichet ouvert.
          </p>
          <p>
            La grille de l'assureur ne suffit donc pas pour connaître le prix que vous paierez : il faut y
            ajouter la rémunération de l'intermédiaire, que les comparatifs de contrats omettent. Notre
            guide{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a> décrit
            les quatre couches de frais d'un contrat. Elles existent ici aussi, et cette rémunération en
            forme parfois une cinquième, moins visible.
          </p>

          <h2 id="qui">Qui peut vous proposer un contrat luxembourgeois ?</h2>
          <p>
            Quatre types d'acteurs vendent ces contrats à des résidents français. Regardez surtout comment
            chacun est payé.
          </p>
          <ul>
            <li>
              <strong>Les cabinets de courtage et de conseil en gestion de patrimoine</strong>, indépendants ou
              adossés à un réseau, immatriculés auprès de l'ORIAS (le registre des intermédiaires en
              assurance, banque et finance). Ils proposent en général plusieurs assureurs luxembourgeois.
            </li>
            <li>
              <strong>Les banques privées</strong>, qui distribuent le contrat d'un assureur partenaire ou de leur
              propre filiale, parfois pour fidéliser un client dont elles gèrent déjà le portefeuille.
            </li>
            <li>
              <strong>Les plateformes et courtiers en ligne spécialisés</strong>, qui proposent un
              parcours plus automatisé, souvent pour des montants d'entrée plus accessibles.
            </li>
            <li>
              <strong>Les mandataires d'assureurs ou d'intermédiaires</strong>, qui agissent pour le compte
              d'une structure elle-même immatriculée. C'est le cas de notre cabinet : EXP Capital est
              mandataire d'intermédiaire d'assurance (ORIAS n° 25005915).
            </li>
          </ul>
          <p>
            Un intermédiaire qui ne présente qu'un seul assureur ne peut pas vous dire que c'est le meilleur du
            marché, seulement que c'est le meilleur de ceux qu'il distribue. Demandez donc très tôt combien
            d'assureurs il propose.
          </p>

          <h2 id="remuneration">Comment l'intermédiaire est-il payé ?</h2>
          <p>
            Il existe trois modes de rémunération, et un même cabinet peut en combiner plusieurs.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Mode de rémunération</th>
                  <th>Comment cela fonctionne</th>
                  <th>Qui paie, en pratique</th>
                  <th>Point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais sur versement</td>
                  <td>Un pourcentage prélevé sur chaque somme versée, en partie reversé à l'intermédiaire</td>
                  <td>Vous, dès l'entrée</td>
                  <td>Négociable ; certains contrats l'affichent à 0 % et se rémunèrent autrement</td>
                </tr>
                <tr>
                  <td>Commissions de gestion récurrentes</td>
                  <td>Une part des frais de gestion annuels de l'assureur est reversée chaque année à l'intermédiaire</td>
                  <td>Vous, indirectement, via les frais du contrat</td>
                  <td>Peu visible sur le relevé ; se cumule sur toute la durée</td>
                </tr>
                <tr>
                  <td>Honoraires de conseil</td>
                  <td>Une facturation forfaitaire ou au temps passé, convenue par écrit</td>
                  <td>Vous, directement</td>
                  <td>Vérifier qu'ils ne s'ajoutent pas à des commissions déjà reçues de l'assureur</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Aucun de ces modes n'est illégitime. Un intermédiaire qui suit votre contrat pendant des années,
            ajuste vos supports et vous aide à déclarer ce contrat étranger fournit un service qui a un
            coût. Encore faut-il que ce coût soit connu. Avant de signer, vous devez savoir ce qu'il
            représente en euros par an, et pour quel service.
          </p>

          <h2 id="couts">Combien cela coûte-t-il, tout compris ?</h2>
          <p>
            Les grilles des assureurs luxembourgeois ne sont pas publiques comme celles d'un contrat en ligne
            français. Nous n'en publions aucune ici : une telle liste serait périmée en quelques mois et ne
            tiendrait pas compte de ce qui se négocie selon le montant. Nous pouvons en revanche donner des
            ordres de grandeur, et une méthode pour reconstituer le coût réel.
          </p>
          <p>
            Pour un contrat luxembourgeois distribué par un intermédiaire, les frais sur versement vont en
            général de zéro à quelques points. Les frais de gestion annuels sur les unités de compte
            s'étendent d'un peu moins à un peu plus d'un point. S'y ajoutent les frais des fonds et ETF
            choisis, et parfois des frais de gestion sous mandat si vous déléguez la gestion. La proposition
            écrite que vous recevrez vous donnera les vrais chiffres.
          </p>
          <p>
            À titre de comparaison, les contrats français en ligne affichent couramment des frais de gestion
            annuels de l'ordre de 0,5 % à 0,6 % et des frais d'entrée nuls. Les contrats de réseaux bancaires
            traditionnels prennent 1 % à 3 % à l'entrée et 0,6 % à 1 % de gestion (sources : grilles
            tarifaires publiques consultées, ordres de grandeur à confirmer).
          </p>
          <p>
            Pour reconstituer le coût total, demandez cinq lignes par écrit :
            frais sur versement, frais de gestion annuels, frais de gestion sous mandat éventuels, frais des
            supports choisis (pourcentage annuel total), honoraires de l'intermédiaire. Leur somme,
            rapportée à l'encours, est le seul chiffre comparable d'une proposition à l'autre.
          </p>

          <h2 id="exemple">Un exemple chiffré sur dix ans</h2>
          <p>
            Les frais de cet exemple ont été choisis pour la démonstration et ne correspondent à aucun assureur
            ni à aucun intermédiaire. Supposons un versement de {euros(200000)} laissé en place dix ans, sans
            nouveau versement et sans rendement, pour isoler l'effet des frais.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Hypothèse fictive</th>
                  <th>Frais d'entrée</th>
                  <th>Frais annuels tout compris</th>
                  <th>Frais cumulés sur 10 ans</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contrat A, entrée 1 %, frais annuels 1,2 %</td>
                  <td>{euros(2000)}</td>
                  <td>{euros(2400)} par an</td>
                  <td>{euros(26000)}</td>
                </tr>
                <tr>
                  <td>Contrat B, entrée 0 %, frais annuels 1,8 %</td>
                  <td>{euros(0)}</td>
                  <td>{euros(3600)} par an</td>
                  <td>{euros(36000)}</td>
                </tr>
                <tr>
                  <td>Contrat C, entrée 3 %, frais annuels 0,8 %</td>
                  <td>{euros(6000)}</td>
                  <td>{euros(1600)} par an</td>
                  <td>{euros(22000)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le contrat B, vendu avec l'argument « zéro frais d'entrée », est le plus cher : sur dix ans, il
            coûte 14 000 € de plus que le contrat C, qui affiche pourtant l'entrée la plus élevée. Mais si
            vous sortez après deux ans seulement, C devient moins avantageux (frais cumulés de 9 200 €,
            contre 7 200 € pour B). Le classement change donc avec la durée de détention. Il bouge encore
            si vous changez de supports ou si l'intermédiaire facture des honoraires en plus.
          </p>
          <div className="note">
            <p>
              Demandez à chaque intermédiaire de remplir la même grille, sur le même montant, la même durée et
              les mêmes supports. Sans cela, vous comparerez des offres présentées chacune à leur façon.
            </p>
          </div>

          <h2 id="comparatif">Courtier, conseiller indépendant, banque privée, plateforme : le comparatif</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Cabinet de courtage ou de gestion de patrimoine</th>
                  <th>Banque privée</th>
                  <th>Plateforme en ligne spécialisée</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gamme d'assureurs</td>
                  <td>Souvent plusieurs, selon les accords du cabinet</td>
                  <td>Le plus souvent un assureur partenaire ou filiale</td>
                  <td>Un ou quelques assureurs</td>
                </tr>
                <tr>
                  <td>Accompagnement</td>
                  <td>Personnalisé, avec suivi</td>
                  <td>Personnalisé, lié à la relation bancaire</td>
                  <td>Souvent limité, parfois en autonomie</td>
                </tr>
                <tr>
                  <td>Mode de rémunération le plus courant</td>
                  <td>Commissions sur versement et récurrentes, parfois honoraires</td>
                  <td>Frais du contrat et frais de gestion de portefeuille</td>
                  <td>Commissions, frais réduits à l'entrée</td>
                </tr>
                <tr>
                  <td>Montant d'entrée usuel</td>
                  <td>Élevé, avec exceptions</td>
                  <td>Élevé</td>
                  <td>Parfois plus accessible</td>
                </tr>
                <tr>
                  <td>Risque principal</td>
                  <td>Commissions peu visibles ; recommandation orientée par les accords du cabinet</td>
                  <td>Produit lié à la banque ; frais cumulés avec la gestion de portefeuille</td>
                  <td>Moins de conseil ; décision laissée au client</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ce tableau décrit des tendances de marché. Certains cabinets sont très transparents, certaines
            banques très compétitives : il sert à savoir où regarder en priorité, et ne suffit pas à écarter
            une famille d'office.
          </p>

          <h2 id="conflits">Les conflits d'intérêts à connaître</h2>
          <p>
            Tout intermédiaire rémunéré à la commission a intérêt à ce que vous souscriviez. Cela ne disqualifie
            personne, mais la loi l'encadre : le Code des assurances, issu de la directive sur la
            distribution d'assurances, impose un devoir de conseil, une information sur la nature de la
            rémunération et la prise en compte de vos exigences et besoins. Méfiez-vous dans quatre
            situations.
          </p>
          <ul>
            <li>
              Le contrat est recommandé parce qu'il verse la commission la plus élevée. Demandez pourquoi cet
              assureur plutôt qu'un autre de la même gamme.
            </li>
            <li>
              Des supports maison ou des fonds à frais élevés sont mis en avant sans comparaison avec des ETF
              à frais réduits, alors que le contrat permet les deux.
            </li>
            <li>
              On vous propose souvent de changer de supports sans nécessité, alors que ces arbitrages génèrent
              des frais ou des commissions de mouvement.
            </li>
            <li>
              On vous promet un rendement, ou l'on présente des performances passées comme un engagement. La
              réglementation impose une information claire, exacte et non trompeuse, et les performances
              passées ne préjugent pas des performances futures.
            </li>
          </ul>

          <h2 id="verifier">Comment vérifier un intermédiaire ?</h2>
          <p>
            La vérification prend dix minutes et elle est gratuite. Sur le site officiel de l'ORIAS
            (orias.fr), recherchez le nom de la structure ou son numéro d'immatriculation. Vous y lirez
            la catégorie (courtier, mandataire, agent), la date d'inscription, les activités autorisées
            et les éventuelles radiations. Un intermédiaire sérieux affiche son numéro ORIAS dans ses
            mentions légales, sur ses courriers et dans ses documents précontractuels. S'il se dérobe,
            passez votre chemin.
          </p>
          <p>
            Vérifiez ensuite l'assureur, à deux endroits : le registre du Commissariat aux assurances
            luxembourgeois (caa.lu), et la liste des organismes habilités à exercer en France en libre
            prestation de services, publiée par l'Autorité de contrôle prudentiel et de résolution (ACPR).
            Repérez enfin la banque dépositaire désignée dans le contrat : c'est un des trois sommets du
            triangle de sécurité. Notre guide sur{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">la garantie de l'assurance-vie en cas de faillite</a>{" "}
            explique ce que couvre le fonds de garantie français (plafond de {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré
            et par assureur pour les contrats français) et quelles protections s'y substituent au Luxembourg.
          </p>

          <h2 id="questions">Les dix questions à poser avant de signer</h2>
          <ol>
            <li>Quel est votre numéro ORIAS et quelle est votre catégorie d'immatriculation ?</li>
            <li>Combien d'assureurs luxembourgeois pouvez-vous me proposer, et pourquoi celui-ci ?</li>
            <li>Quelle est votre rémunération, en pourcentage et en euros, à l'entrée et chaque année ?</li>
            <li>Les frais de gestion sont-ils partagés avec vous, et dans quelle proportion ?</li>
            <li>Puis-je avoir par écrit le coût annuel total (contrat, supports, mandat éventuel, honoraires) ?</li>
            <li>Quels frais de sortie ou d'arbitrage s'appliquent si je change d'avis ou de supports ?</li>
            <li>Qui est la banque dépositaire, et comment les actifs sont-ils cantonnés ?</li>
            <li>Qui m'aide pour la déclaration du contrat à l'administration fiscale française chaque année ?</li>
            <li>Que se passe-t-il si vous cessez votre activité, ou si je souhaite changer d'intermédiaire ?</li>
            <li>Puis-je transférer mon contrat plus tard vers un autre intermédiaire sans perdre l'antériorité fiscale ?</li>
          </ol>
          <p>
            La dernière question est la plus délicate. Contrairement au transfert d'un PER, il n'existe pas
            toujours de transfert d'un contrat d'assurance-vie à un autre. On change souvent de
            « courtier » en gardant le même contrat, ce qui est possible dans certains cas. Notre guide sur le{" "}
            <a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">transfert d'assurance-vie</a>{" "}
            précise ce qui est possible aujourd'hui, et ce qui fait perdre l'antériorité fiscale.
          </p>

          <h2 id="securite">Ce que l'intermédiaire ne change pas à la sécurité du contrat</h2>
          <p>
            Les protections du contrat luxembourgeois viennent de sa structure légale. Les actifs sont cantonnés
            auprès d'une banque dépositaire, l'assuré bénéficie d'un super-privilège sur ces actifs en cas de
            défaillance de l'assureur, et le Commissariat aux assurances contrôle l'ensemble. La personne qui
            vous vend le contrat n'y change rien, en bien ou en mal.
          </p>
          <p>
            Elle peut en revanche vous orienter vers un contrat ou des supports trop risqués pour vous, et
            cela relève de sa responsabilité de conseil. Car ces protections ne suppriment ni le risque de
            marché des unités de compte, ni le risque de perte en capital : la valeur de vos placements
            n'est pas garantie.
          </p>

          <h2 id="quand-eviter">Quand éviter le contrat luxembourgeois ?</h2>
          <p>
            Si votre patrimoine financier est modeste, ou si vous cherchez avant tout des frais très bas et que
            vous êtes à l'aise pour gérer seul vos supports, un contrat français en ligne sera souvent plus
            économique. De même si vous n'avez aucun besoin des fonctions propres au contrat luxembourgeois
            (supports élargis, multidevises, gestion dédiée, cadre de protection spécifique) : vous paieriez
            pour des services dont vous ne vous servez pas.
          </p>
          <p>
            Pensez aussi à la déclaration annuelle d'un contrat détenu à l'étranger (formulaire 3916-3916 bis,
            joint à la déclaration de revenus). Elle est obligatoire : l'oublier expose à une amende de 1 500 €
            par contrat non déclaré et par année, portée à 10 000 € si l'État concerné n'a pas d'accord
            d'assistance administrative avec la France (article 1766 du Code général des impôts). Notre guide
            sur l'ouverture détaille ce point.
          </p>
          <p>
            Le contrat luxembourgeois a des avantages réels pour certains patrimoines, mais il ne garantit aucune
            performance. Avant de choisir, faites chiffrer un contrat français équivalent.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Un intermédiaire peut-il m'imposer des honoraires en plus des commissions ?</h3>
          <p>
            Il peut vous en proposer, mais ils doivent être convenus par écrit et vous devez connaître les
            commissions éventuellement reçues de l'assureur. Demandez toujours le total.
          </p>
          <h3>Puis-je négocier les frais sur versement ?</h3>
          <p>
            Souvent oui, surtout au-delà d'un certain montant. L'intermédiaire a une marge sur ces frais, et
            plus le versement est élevé, plus elle est négociable. La décision lui revient.
          </p>
          <h3>Faut-il passer par une banque privée pour plus de sécurité ?</h3>
          <p>
            Non. La sécurité tient à la structure du contrat (banque dépositaire, super-privilège,
            contrôle du CAA), quel que soit le vendeur. Une banque privée peut en revanche offrir
            d'autres services utiles, à comparer à leur coût.
          </p>
          <h3>Un contrat luxembourgeois est-il imposé différemment en France ?</h3>
          <p>
            Pour un résident fiscal français, la fiscalité des produits et de la transmission suit les règles
            françaises de l'assurance-vie, avec les mêmes durées et abattements. Le contrat doit être déclaré chaque année. Les
            détails figurent dans notre guide sur l'ouverture, avec un exemple calculé.
          </p>
          <h3>Que se passe-t-il si mon intermédiaire disparaît ?</h3>
          <p>
            Votre contrat reste auprès de l'assureur, avec vos actifs cantonnés. Vous pouvez désigner un nouvel
            intermédiaire, sous réserve des règles de l'assureur. Demandez cette possibilité à la
            souscription.
          </p>
          <h3>Y a-t-il un montant minimal pour que ce soit intéressant ?</h3>
          <p>
            Il n'existe pas de seuil légal. Mais avec les frais fixes et les minimums d'entrée, le contrat
            devient en général intéressant pour des patrimoines importants. Notre guide sur l'assurance-vie
            luxembourgeoise détaille la question du seuil.
          </p>
          <h3>Peut-on cumuler un contrat luxembourgeois et un contrat français ?</h3>
          <p>
            Oui, et cela permet de diversifier les assureurs et les usages. Voir notre guide sur la{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">répartition
            entre contrats</a>.
          </p>

          <h2 id="synthese">Avant de signer</h2>
          <p>
            Comparez toujours le coût annuel total, tout compris, sur le même montant et la même durée : un
            « zéro frais d'entrée » peut cacher un contrat plus cher au bout de quelques années. Vérifiez
            l'immatriculation de votre interlocuteur sur orias.fr, puis relisez nos guides sur{" "}
            <a href="/guide/ouvrir-assurance-vie-luxembourgeoise-etapes">l'ouverture</a> et sur{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">le coût d'un conseiller en
            gestion de patrimoine</a>. Notre rôle : EXP Capital, mandataire d'intermédiaire d'assurance
            (ORIAS n° 25005915), peut vous présenter ce qu'il distribue et sa rémunération, lors d'un échange
            gratuit et sans engagement, pour que vous puissiez comparer avec d'autres offres.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les ordres de grandeur
              de frais sont indicatifs et à vérifier sur chaque proposition écrite ; les règles citées sont
              celles connues en {HYPOTHESES_MAJ}. Source de la vérification des intermédiaires : orias.fr.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Comparer plusieurs offres d'assurance-vie luxembourgeoise ?" button="Réserver mon bilan retraite gratuit" to="/bilan-retraite" />
    </>
  );
}
