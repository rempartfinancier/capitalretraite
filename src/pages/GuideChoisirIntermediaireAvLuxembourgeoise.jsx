import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { GARANTIES, HYPOTHESES_MAJ, euros } from "../components/hypotheses.js";

export default function GuideChoisirIntermediaireAvLuxembourgeoise() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie luxembourgeoise</span>
          <h1>Assurance-vie luxembourgeoise : par qui passer, et combien cela coûte-t-il vraiment ?</h1>
          <p className="sub">Courtier, conseiller en gestion de patrimoine, banque privée, plateforme en ligne : la rémunération de chacun, les questions à poser et les pièges. Mis à jour le 21 décembre 2026.</p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un contrat d'assurance-vie luxembourgeois ne se souscrit pas
              en direct sur Internet comme un contrat français en ligne : il passe presque toujours par
              un intermédiaire. Cet intermédiaire est payé par vous (frais d'entrée, honoraires) ou par
              l'assureur (une part des frais de gestion), et ce mode de rémunération pèse sur le coût total
              du contrat autant que la grille de l'assureur. Avant de signer, exigez par écrit la
              totalité des frais, qui est payé et combien, et vérifiez l'immatriculation de l'intermédiaire
              sur le registre officiel.
            </p>
          </div>

          <p>
            Vous disposez d'un capital de plusieurs centaines de milliers d'euros, vous avez entendu parler
            du « triangle de sécurité » luxembourgeois, de la neutralité fiscale et de la gamme de supports
            élargie. Vous voulez ouvrir un contrat, et vous butez sur une question que presque aucun
            comparatif ne traite : à qui s'adresser, et combien cela vous coûtera-t-il vraiment, une fois
            additionnés les frais de l'assureur et la rémunération de celui qui vous le propose ? Vous
            craignez de payer deux fois, ou de recevoir une recommandation qui sert d'abord celui qui la
            fait. Cette crainte est raisonnable. Cet article répond à la question du prix et du choix
            de l'intermédiaire, avec les ordres de grandeur, les limites de ce que nous savons et la liste de
            questions à poser.
          </p>
          <p>
            Pour comprendre ce que le contrat apporte lui-même, lisez d'abord notre guide sur{" "}
            <a href="/guide/assurance-vie-luxembourgeoise">l'assurance-vie luxembourgeoise</a>. Pour les
            démarches de souscription, celui sur{" "}
            <a href="/guide/ouvrir-assurance-vie-luxembourgeoise-etapes">l'ouverture étape par étape</a>.
            Ici, nous nous concentrons sur ce qui se passe avant la signature : le choix de la personne
            ou de la structure qui vous accompagne.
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
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
            </ol>
          </div>

          <h2 id="pourquoi">Pourquoi ne peut-on pas souscrire seul, comme un contrat en ligne français ?</h2>
          <p>
            Les assureurs luxembourgeois ouvrent leurs contrats à des clientèles françaises en libre
            prestation de services (LPS), c'est-à-dire depuis le Luxembourg, sous le contrôle du
            Commissariat aux assurances (CAA) pour la solvabilité et de l'administration française pour la
            fiscalité applicable en France. Dans la pratique, la quasi-totalité de ces contrats
            est distribuée par des intermédiaires. Les raisons sont commerciales et opérationnelles :
            ces contrats visent des patrimoines importants, le montant minimal d'entrée est élevé (de l'ordre de
            plusieurs dizaines à plusieurs centaines de milliers d'euros selon l'assureur et la formule,
            à vérifier auprès de chaque distributeur), et la souscription demande un dossier de
            connaissance du client plus lourd. Un particulier qui chercherait à s'adresser directement à un
            assureur luxembourgeois trouverait rarement un guichet ouvert.
          </p>
          <p>
            Conséquence directe : le prix que vous payez n'est jamais celui de la seule grille de
            l'assureur. Il comprend la façon dont votre intermédiaire est rémunéré, et c'est précisément
            ce que les comparatifs de contrats omettent. Notre guide{" "}
            <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a> décrit
            les quatre couches de frais d'un contrat ; elles valent ici aussi, et une cinquième, la rémunération
            de l'intermédiaire, s'y ajoute parfois de façon moins visible.
          </p>

          <h2 id="qui">Qui peut vous proposer un contrat luxembourgeois ?</h2>
          <p>
            Quatre familles d'acteurs commercialisent ces contrats auprès de résidents français. Chacune a ses
            avantages, ses limites et surtout son propre mode de rémunération.
          </p>
          <ul>
            <li>
              <strong>Les cabinets de courtage et de conseil en gestion de patrimoine</strong>, indépendants ou
              adossés à un réseau, immatriculés auprès de l'ORIAS (le registre des intermédiaires en
              assurance, banque et finance). Ils proposent en général plusieurs assureurs luxembourgeois.
            </li>
            <li>
              <strong>Les banques privées</strong>, qui distribuent le contrat d'un assureur partenaire ou de leur
              propre filiale, parfois dans une logique de fidélisation d'un portefeuille déjà détenu chez elles.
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
            Cette diversité de statuts explique des offres très différentes. Un intermédiaire qui ne
            présente qu'un seul assureur ne peut pas vous dire que c'est le meilleur du marché : il peut
            seulement vous dire que c'est le meilleur de ceux qu'il distribue. La question de la gamme
            proposée est donc une des premières à poser.
          </p>

          <h2 id="remuneration">Comment l'intermédiaire est-il payé ?</h2>
          <p>
            Il existe, schématiquement, trois modes de rémunération. Ils ne sont pas exclusifs, et un même
            cabinet peut en combiner plusieurs.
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
            Aucun de ces modes n'est illégitime. Un intermédiaire qui vous accompagne pendant des années, qui
            suit votre contrat, arbitre vos supports et vous aide pour la déclaration fiscale du contrat
            étranger, fournit un service qui a un coût. Le problème n'est pas la rémunération, c'est son
            opacité. Vous devez savoir, avant de signer, ce qu'elle représente en euros par an, et pour quel service.
          </p>

          <h2 id="couts">Combien cela coûte-t-il, tout compris ?</h2>
          <p>
            Les grilles des assureurs luxembourgeois ne sont pas publiques comme celles d'un contrat en ligne
            français, et nous ne publions aucune grille réelle d'assureur dans cet article : une telle
            liste serait périmée en quelques mois et ne tiendrait pas compte de ce qui se négocie selon
            le montant. Ce que l'on peut dire de façon honnête, ce sont des ordres de grandeur
            et une méthode pour reconstituer le coût réel.
          </p>
          <p>
            Pour un contrat luxembourgeois distribué par un intermédiaire, on rencontre en général des frais
            sur versement qui vont de zéro à quelques points selon les cas, des frais de gestion
            annuels sur les supports en unités de compte de l'ordre de moins d'un point à un peu plus d'un
            point, auxquels s'ajoutent les frais des fonds et ETF choisis, et parfois des frais de
            gestion sous mandat si vous déléguez la gestion. Ces ordres de grandeur sont
            indicatifs, vous les vérifierez sur la proposition écrite que vous recevrez. À titre de comparaison,
            les contrats français en ligne affichent couramment des frais de gestion annuels de l'ordre
            de 0,5 % à 0,6 % et des frais d'entrée nuls, et les contrats de réseaux bancaires traditionnels
            des frais d'entrée de 1 % à 3 % et des frais de gestion de 0,6 % à 1 % (sources : grilles
            tarifaires publiques consultées, ordres de grandeur à confirmer).
          </p>
          <p>
            La méthode pour reconstituer le coût total tient en cinq lignes à demander par écrit :
            frais sur versement, frais de gestion annuels, frais de gestion sous mandat éventuels, frais des
            supports choisis (pourcentage annuel total), honoraires de l'intermédiaire. L'addition de ces
            lignes, rapportée à l'encours, est le seul chiffre comparable d'une proposition à l'autre.
          </p>

          <h2 id="exemple">Un exemple chiffré sur dix ans</h2>
          <p>
            L'exemple suivant est une illustration pédagogique, avec des frais choisis pour la démonstration
            et qui ne correspondent à aucun assureur ni à aucun intermédiaire. Supposons un versement
            de {euros(200000)} laissé en place dix ans, sans nouveau versement, avec un encours supposé constant
            pour simplifier (sans rendement, pour isoler l'effet des frais).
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
            Ce que montre cet exemple : le contrat B, qui affiche « zéro frais d'entrée » comme argument
            commercial, est le plus cher sur dix ans de 14 000 € par rapport au contrat C, qui affiche
            pourtant l'entrée la plus élevée. Le contrat C, lui, devient moins avantageux si vous sortez après deux ans
            seulement (frais cumulés de 9 200 €, contre 7 200 € pour B). La durée de détention change donc
            le classement. Et si vous arbitrez ou cédez, ou si l'intermédiaire facture des honoraires
            en plus, les écarts bougent encore.
          </p>
          <div className="note">
            <p>
              <strong>Piste de réflexion.</strong> Demandez à chaque intermédiaire de remplir la même
              grille, sur le même montant, la même durée et les mêmes supports. C'est la seule
              manière de comparer des offres qui ne se présentent jamais de la même façon.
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
            Ce tableau décrit des tendances de marché, pas des certitudes : il existe des cabinets très
            transparents et des banques très compétitives. Il sert à savoir où regarder en priorité, pas à
            écarter une famille d'office.
          </p>

          <h2 id="conflits">Les conflits d'intérêts à connaître</h2>
          <p>
            Tout intermédiaire rémunéré à la commission a un intérêt à la souscription. Cela ne
            disqualifie personne, mais cela impose de la transparence : le Code des assurances, issu de la directive sur la distribution d'assurances, impose
            un devoir de conseil, une information sur la nature de la rémunération et la prise en compte
            de vos exigences et besoins. Quatre situations méritent
            une attention particulière.
          </p>
          <ul>
            <li>
              Un contrat recommandé parce qu'il verse la commission la plus élevée, et non parce qu'il
              vous convient le mieux. Demandez pourquoi cet assureur plutôt qu'un autre de la même gamme.
            </li>
            <li>
              Des supports maison ou des fonds à frais élevés mis en avant sans comparaison avec des ETF
              à frais réduits, alors que le contrat permet les deux.
            </li>
            <li>
              Un arbitrage fréquent proposé sans nécessité, alors qu'il génère des frais ou des
              commissions de mouvement.
            </li>
            <li>
              Une promesse de rendement, ou des performances passées présentées comme un engagement. La
            réglementation impose une information claire, exacte et non trompeuse, et les performances
            passées ne préjugent pas des performances futures.
            </li>
          </ul>

          <h2 id="verifier">Comment vérifier un intermédiaire ?</h2>
          <p>
            La vérification prend dix minutes et elle est gratuite. Sur le site officiel de l'ORIAS
            (orias.fr), recherchez le nom de la structure ou son numéro d'immatriculation : vous y lisez
            la catégorie (courtier, mandataire, agent), la date d'inscription, les activités autorisées
            et les éventuelles radiations. Un intermédiaire sérieux affiche son numéro ORIAS dans ses
            mentions légales, sur ses courriers et dans ses documents précontractuels. S'il se dérobe,
            c'est un signal.
          </p>
          <p>
            Vérifiez aussi l'identité de l'assureur sur le registre du Commissariat aux assurances luxembourgeois (caa.lu)
            et vérifiez qu'il figure parmi les organismes habilités à exercer en France en libre prestation de
            services, sur la liste publiée par l'Autorité de contrôle prudentiel et de résolution (ACPR). Enfin, repérez la banque
            dépositaire désignée dans le contrat : c'est un des trois sommets du triangle de sécurité. Notre
            guide sur{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">la garantie de l'assurance-vie en cas de faillite</a>{" "}
            explique ce que couvrent le fonds de garantie français (plafond de {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré
            et par assureur pour les contrats français) et, à la place, les protections luxembourgeoises.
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
            La dernière question mérite un mot. Contrairement au transfert d'un PER, il n'existe pas
            toujours de transfert d'un contrat d'assurance-vie à un autre : on change souvent de
            « courtier » en gardant le même contrat, ce qui est possible dans certains cas. Notre guide sur le{" "}
            <a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">transfert d'assurance-vie</a>{" "}
            précise ce qui est réellement possible aujourd'hui, et ce qui fait perdre l'antériorité fiscale.
          </p>

          <h2 id="securite">Ce que l'intermédiaire ne change pas à la sécurité du contrat</h2>
          <p>
            Les protections du contrat luxembourgeois tiennent à sa structure légale, pas à la personne qui
            vous l'a vendu : les actifs sont cantonnés auprès d'une banque dépositaire, l'assuré bénéficie
            d'un super-privilège sur ces actifs en cas de défaillance de l'assureur, et le Commissariat aux
            assurances contrôle l'ensemble. Un bon intermédiaire ne rend pas le contrat plus sûr, un
            mauvais ne le rend pas moins sûr non plus. En revanche, il peut vous orienter vers un contrat ou des
            supports dont le risque ne correspond pas à votre profil, et cela relève de sa responsabilité
            de conseil. Ces protections ne suppriment ni le risque de marché des unités de compte, ni
            le risque de perte en capital. Elles ne garantissent pas la valeur de vos placements.
          </p>

          <h2 id="quand-eviter">Quand éviter le contrat luxembourgeois ?</h2>
          <p>
            Un article honnête sur ce sujet doit aussi dire quand ne pas y aller. Si votre patrimoine
            financier est modeste, si vous cherchez avant tout des frais très bas et que vous êtes à l'aise
            pour gérer seul vos supports, un contrat français en ligne sera souvent plus économique. Si
            vous n'avez aucun besoin des fonctions propres au contrat luxembourgeois (supports élargis,
            multidevises, gestion dédiée, cadre de protection spécifique), vous paieriez pour des
            services dont vous ne vous servez pas. Enfin, la déclaration annuelle d'un contrat détenu à l'étranger (formulaire 3916-3916 bis,
            joint à la déclaration de revenus) est une obligation : l'oublier expose à une amende de 1 500 €
            par contrat non déclaré et par année, portée à 10 000 € si l'État concerné n'a pas d'accord d'assistance administrative avec la France (article 1766 du Code général des impôts). Notre guide sur l'ouverture détaille ce point.
          </p>
          <p>
            Le contrat luxembourgeois a des avantages réels pour certains patrimoines. Il reste un outil, pas
            une garantie de performance, et son intérêt se juge au cas par cas, après comparaison chiffrée
            avec un contrat français équivalent.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Un intermédiaire peut-il m'imposer des honoraires en plus des commissions ?</h3>
          <p>
            Il peut vous en proposer, mais ils doivent être convenus par écrit et vous devez connaître les
            commissions éventuellement reçues de l'assureur. Demandez le total, et non la ligne
            isolée.
          </p>
          <h3>Puis-je négocier les frais sur versement ?</h3>
          <p>
            Souvent oui, surtout au-delà d'un certain montant. L'intermédiaire a une marge sur ces frais, et
            plus le versement est élevé, plus elle est négociable. Cela reste à son appréciation.
          </p>
          <h3>Faut-il passer par une banque privée pour plus de sécurité ?</h3>
          <p>
            Non. La sécurité tient à la structure du contrat (banque dépositaire, super-privilège,
            contrôle du CAA), et non au canal de distribution. Une banque privée peut en revanche offrir
            d'autres services utiles, à comparer au coût.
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
            Il n'existe pas de seuil légal, mais les frais fixes et les minimums d'entrée font que
            l'intérêt apparaît en général pour des patrimoines importants. Notre guide sur l'assurance-vie
            luxembourgeoise détaille la question du seuil.
          </p>
          <h3>Peut-on cumuler un contrat luxembourgeois et un contrat français ?</h3>
          <p>
            Oui. Beaucoup de foyers répartissent leur épargne entre plusieurs contrats pour diversifier les
            assureurs et les usages. Voir notre guide sur la{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">répartition
            entre contrats</a>.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Résolution : le coût d'un contrat luxembourgeois dépend autant de la rémunération de
            l'intermédiaire que de la grille de l'assureur, et un « zéro frais d'entrée » peut cacher un
            contrat plus cher sur la durée. Comparez toujours le coût annuel total, tout compris, sur le même
            montant et la même durée. Rappel : ne pas poser ces questions, c'est signer sans savoir qui est payé
            et combien, avec des frais qui se cumulent pendant des années. Étape suivante : vérifiez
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
