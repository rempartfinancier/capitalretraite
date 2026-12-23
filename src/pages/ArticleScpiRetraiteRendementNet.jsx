import Article, { Table } from "../components/ArticleKit.jsx";
import { FAQ } from "../lib/articles-comp-faq-scpi.js";

const toc = [
  ["taux-affiche", "Rendement affiché, rendement perçu, rendement réel"],
  ["cas-chiffre", "Cas chiffré : 100 000 € de SCPI pour un retraité"],
  ["micro-foncier", "Micro-foncier : le détail qui change le résultat"],
  ["frais-sortie", "Frais d'entrée et prix de sortie : le vrai coût"],
  ["effets-retraite", "Les effets de bord propres au retraité"],
  ["av-ou-direct", "SCPI en direct ou en assurance-vie : le calcul"],
  ["pieges", "Six pièges que nous voyons en rendez-vous"],
  ["profils", "Trois profils de retraités"],
  ["actualite", "Actualité 2026 : ce qu'il faut vérifier"],
];

export default function ArticleScpiRetraiteRendementNet() {
  return (
    <Article
      h1="SCPI à la retraite : combien vous reste-t-il vraiment après impôt ? Cas chiffrés"
      toc={toc}
      faq={FAQ}
      ctaTitle="Combien vos SCPI vous rapportent-elles vraiment ? Chiffrons-le ensemble."
      resume={
        <p>
          <strong>L'essentiel :</strong> un taux de distribution de 4,5 % ne signifie pas 4 500 € de revenu
          disponible pour 100 000 € investis. Dans notre cas chiffré, un retraité à 11 % de TMI conserve
          environ 3 230 € par an en régime réel (3,2 %), un retraité à 30 % environ 2 380 € (2,4 %), avant les
          effets sur la CSG et le revenu fiscal de référence. Si la part se revend ensuite à son prix de
          retrait net de frais d'entrée, le rendement annualisé sur dix ans tombe à environ 2,3 % puis 1,4 %.
          La SCPI peut rester un bon complément de revenus, à condition de la chiffrer avec les bons chiffres.
          Hypothèses fictives, barèmes 2026 à vérifier.
        </p>
      }
    >
      <>
        <p>
          Vous avez 60 ans, un capital de 100 000 € ou plus, et la perspective d'une pension qui ne suffira
          pas à maintenir votre niveau de vie. Un conseiller ou une publicité vous a montré un rendement
          de 4,5 %, 5 % parfois davantage, versé « chaque trimestre ». Le chiffre est exact, et il est
          trompeur : il décrit une distribution brute, calculée avant fiscalité, sur un prix de part qui inclut
          des frais d'entrée. Entre ce chiffre et ce que vous pouvez dépenser, il y a l'impôt, les
          prélèvements sociaux, parfois une part de capital, et un prix de sortie incertain.
        </p>
        <p>
          Cet article ne répète pas notre{" "}
          <a href="/guide/comment-choisir-une-scpi-checklist">guide d'achat pour choisir une SCPI</a>, qui
          traite de la sélection d'une société de gestion et des critères d'une part. Il chiffre ce qui reste
          dans votre poche, avec les barèmes de décembre 2026, pour trois profils de retraités. Pour les
          règles générales, voyez aussi{" "}
          <a href="/guide/scpi-fiscalite-revenus-plus-values">la fiscalité des SCPI</a> et{" "}
          <a href="/guide/scpi-preparer-sa-retraite">SCPI et préparation de la retraite</a>.
        </p>
      </>

      <div>
        <h2 id="taux-affiche">Rendement affiché, rendement perçu, rendement réel</h2>
        <p>
          Trois chiffres coexistent et se confondent. Le taux de distribution est le dividende brut versé sur
          l'année, rapporté au prix de souscription de la part, avant impôt. Il comprend parfois une fraction prélevée sur des réserves (report à nouveau), c'est-à-dire sur des bénéfices d'années antérieures et non sur les loyers de l'année : cette part varie fortement d'une société à l'autre. Le rendement perçu est ce qui vous reste après impôt et
          prélèvements sociaux. Le rendement réel est le taux de rentabilité de votre opération entière,
          entrée et sortie comprises, après impôt.
        </p>
        <p>
          Le premier se lit sur la plaquette. Le deuxième se calcule avec votre déclaration. Le troisième
          dépend de ce qu'on appelle en finance un taux de rentabilité interne : il intègre ce que vous avez
          payé pour entrer et ce que vous recevrez en sortant. Les trois peuvent différer de plus de deux points.
        </p>
      </div>

      <div>
        <h2 id="cas-chiffre">Cas chiffré : 100 000 € de SCPI pour un retraité</h2>
        <p>
          Hypothèses fictives : 100 000 € investis en parts de SCPI détenues en direct, taux de distribution de
          4,5 % soit 4 500 € de revenus fonciers bruts par an, frais de souscription de 10 % compris dans le prix
          (fourchette usuelle de 8 à 12 %, à vérifier). Le retraité est célibataire, imposé en revenus fonciers au
          barème de l'impôt sur le revenu, avec 17,2 % de prélèvements sociaux sur ces revenus.
        </p>
        <Table
          head={["Situation", "Impôt sur le revenu", "Prélèvements sociaux (17,2 %)", "Revenu net perçu", "Rendement perçu"]}
          rows={[
            ["TMI de 11 %, régime réel", "495 €", "774 €", "3 231 €", "3,23 %"],
            ["TMI de 30 %, régime réel", "1 350 €", "774 €", "2 376 €", "2,38 %"],
            ["TMI de 11 %, micro-foncier", "347 €", "542 €", "3 612 €", "3,61 %"],
            ["TMI de 30 %, micro-foncier", "945 €", "542 €", "3 013 €", "3,01 %"],
          ]}
        />
        <p>
          Lecture : la fiscalité absorbe de 20 % à 47 % de la distribution brute, selon la tranche et le régime.
          Une SCPI à 4,5 % brut rapporte donc entre 2,4 % et 3,6 % net dans notre exemple. Les lignes « micro-foncier » ne concernent que les retraités qui louent aussi un logement nu en direct (voir ci-dessous). La perte est
          mécanique : elle ne dit rien de la qualité de la SCPI, elle dit que le revenu foncier est le
          plus lourdement taxé des revenus du capital pour un contribuable à 30 % de TMI. Nous ne chiffrons pas
          ici la déductibilité d'une fraction de la CSG, ni les revenus d'origine étrangère, qui suivent un
          régime spécifique avec crédit d'impôt, à vérifier avec votre déclaration.
        </p>
      </div>

      <div>
        <h2 id="micro-foncier">Micro-foncier : le détail qui change le résultat</h2>
        <p>
          Si vos revenus fonciers bruts annuels ne dépassent pas 15 000 €, le régime micro-foncier applique un abattement forfaitaire de 30 % : seuls 70 % des loyers sont soumis au barème et aux prélèvements sociaux. Mais ce régime est fermé à celui qui ne perçoit que des revenus de SCPI : il faut aussi déclarer les loyers d'un immeuble loué nu dont vous êtes directement propriétaire (article 32 du CGI, brochure pratique 2026 d'impots.gouv.fr). Dans notre exemple à 30 % de TMI, et à cette condition, le gain est de 637 € par an (405 € d'impôt et 232 € de prélèvements sociaux), soit 0,6 point de rendement.
        </p>
        <p>
          Deux précautions. D'abord, le plafond de 15 000 € s'apprécie sur l'ensemble de vos revenus fonciers : les loyers de votre bien en direct et votre quote-part des recettes brutes de la SCPI se cumulent. Ensuite, une SCPI peut
          procurer des revenus d'autres natures (financiers, étrangers) qui n'entrent pas toutes dans le
          micro-foncier. L'administration fiscale l'indique sur le relevé fiscal annuel de la société de
          gestion, qui est la bonne pièce de départ pour votre déclaration. Notre hypothèse interne signale ce
          point comme à vérifier : demandez-le à votre conseiller avant d'investir, pas après.
        </p>
      </div>

      <div>
        <h2 id="frais-sortie">Frais d'entrée et prix de sortie : le vrai coût</h2>
        <p>
          Les frais de souscription (de 8 à 12 % pour les SCPI classiques, 0 % pour certaines SCPI récentes qui
          se rattrapent par des frais de gestion plus élevés) sont inclus dans le prix de la part. Si la valeur de
          retrait reste égale à celle de la souscription moins les frais, vous récupérez 90 000 € sur
          100 000 € investis : la SCPI doit donc d'abord rattraper 10 % avant de produire un rendement. Le
          tableau suivant calcule le rendement annualisé sur dix ans, loyers nets compris, selon le prix de sortie.
        </p>
        <Table
          head={["Situation", "Prix de sortie 90 000 € (frais perdus)", "Prix de sortie 100 000 € (revalorisation couvrant les frais)"]}
          rows={[
            ["TMI de 11 %, régime réel", "2,33 % par an", "3,23 % par an"],
            ["TMI de 30 %, régime réel", "1,44 % par an", "2,38 % par an"],
            ["TMI de 11 %, micro-foncier", "2,73 % par an", "3,61 % par an"],
            ["TMI de 30 %, micro-foncier", "2,10 % par an", "3,01 % par an"],
          ]}
        />
        <p>
          Ces calculs sont des taux de rentabilité internes simplifiés : loyers constants, aucune plus-value
          ni moins-value imposée, pas d'inflation. La perte de capital par rapport à un investissement sans
          frais est de 0,9 point par an environ sur dix ans, ce qui est la mesure honnête du « coût d'entrée ».
          Comparez avec un ETF en PEA, dont les frais courants sont d'environ 0,2 à 0,4 % par an, ou une
          assurance-vie en ligne. L'immobilier papier peut mériter sa place dans un plan de retraite, mais
          pas parce qu'il rapporte 4,5 % : parce qu'il diversifie et produit des revenus réguliers, et au prix
          d'une liquidité limitée.
        </p>
      </div>

      <div>
        <h2 id="effets-retraite">Les effets de bord propres au retraité</h2>
        <p>
          Un retraité ne se compare pas à un actif. Les revenus fonciers entrent dans le revenu fiscal de
          référence, lequel fixe le taux de CSG sur votre pension (exonération, 3,8 %, 6,6 % ou 8,3 % selon des
          seuils indexés chaque année, à lire dans notre page sur la{" "}
          <a href="/guide/csg-retraite-taux-selon-revenu-fiscal">CSG sur la retraite</a>). Un loyer
          de SCPI de 4 500 € peut vous faire franchir un seuil et alourdir le prélèvement sur toute votre
          pension : la rentabilité de la SCPI doit alors se mesurer en incluant ce surcoût. Le même revenu peut
          aussi réduire l'accès à certaines aides, notamment locales.
        </p>
        <p>
          Les revenus locatifs cumulés avec la pension relèvent des règles décrites dans{" "}
          <a href="/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations">revenus locatifs et retraite</a>.
          Et si vous voulez comparer avec la location meublée, lisez{" "}
          <a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</a>.
        </p>
      </div>

      <div>
        <h2 id="av-ou-direct">SCPI en direct ou en assurance-vie : le calcul</h2>
        <p>
          Dans un contrat d'assurance-vie, les loyers sont capitalisés dans le contrat et ne sont pas imposés
          tant que vous ne rachetez pas. En contrepartie, le contrat prélève des frais de gestion (hypothèse :
          0,85 % par an sur l'encours) et l'assureur conserve une part des loyers (hypothèse : 10 %, variable
          selon les contrats). Sur 100 000 € de SCPI à 4,5 % brut, on obtient 4 050 € de loyers crédités moins
          850 € de frais, soit environ 3 200 € capitalisés par an avant toute imposition.
        </p>
        <p>
          À TMI de 11 %, la détention directe fait presque aussi bien (3 231 € nets par an au régime réel) et vous
          verse du revenu sans avoir à racheter. À TMI de 30 %, le contrat prend l'avantage tant que les gains
          sont peu taxés : lors d'un rachat après huit ans, les gains sont imposés à 7,5 % (jusqu'à 150 000 € de
          primes) plus 17,2 % de prélèvements sociaux, après un abattement annuel de 4 600 € (9 200 € pour un
          couple). Dans le pire cas (aucun abattement utilisé), le revenu net revient à 3 200 € × 75,3 %, soit
          environ 2 410 € ; dans le meilleur, à 3 200 €. La réalité se situe entre les deux, selon vos
          rachats. L'arbitrage complet est dans <a href="/guide/scpi-assurance-vie-ou-per">SCPI en
          assurance-vie ou en PER</a>.
        </p>
      </div>

      <div>
        <h2 id="pieges">Six pièges que nous voyons en rendez-vous</h2>
        <ul>
          <li>
            <strong>Confondre taux de distribution et rendement.</strong> Le premier est brut et rapporté au prix
            de souscription ; seul le second tient compte de votre fiscalité et de vos frais.
          </li>
          <li>
            <strong>Acheter à crédit à 60 ans.</strong> Le crédit transforme une SCPI en pari sur le taux et sur
            le revenu, au moment où vos revenus d'activité s'arrêtent. Voyez{" "}
            <a href="/guide/scpi-a-credit-ou-comptant">SCPI à crédit ou comptant</a>.
          </li>
          <li>
            <strong>Concentrer trop.</strong> Mettre 60 % de son épargne financière dans l'immobilier papier,
            c'est cumuler risque de marché, de liquidité et de secteur.
          </li>
          <li>
            <strong>Ignorer le délai de retrait.</strong> En période de marché difficile, les retraits peuvent
            se faire attendre et le prix de retrait baisser. Lisez le bulletin trimestriel et le dernier
            rapport annuel de la SCPI avant d'investir.
          </li>
          <li>
            <strong>Oublier la fiscalité à la sortie.</strong> La revente d'une part peut générer une
            plus-value imposée au régime des plus-values immobilières des particuliers, avec abattements pour
            durée de détention : le détail figure dans notre page sur la{" "}
            <a href="/guide/scpi-fiscalite-revenus-plus-values">fiscalité des revenus et plus-values</a>.
          </li>
          <li>
            <strong>Ne pas prévoir la transmission.</strong> Les parts de SCPI en direct entrent dans la
            succession ; le démembrement ou l'assurance-vie changent l'équation. Voir{" "}
            <a href="/guide/scpi-demembrement-temporaire-retraite">le démembrement temporaire</a>.
          </li>
        </ul>
      </div>

      <div>
        <h2 id="profils">Trois profils de retraités</h2>
        <Table
          head={["Profil fictif", "Situation", "Choix qui tient la route", "Pourquoi"]}
          rows={[
            ["Denis, 64 ans, TMI de 11 %", "Pension de 22 000 €, 80 000 € d'épargne, besoin de 250 € par mois", "SCPI en direct, 30 000 à 40 000 €, au régime réel sauf s'il loue aussi un bien nu", "Faible fiscalité, revenu régulier, attention au seuil de CSG"],
            ["Christine, 60 ans, TMI de 30 %", "Encore en activité, 150 000 € disponibles, prépare la retraite", "SCPI plutôt en assurance-vie ou en démembrement, après PER selon la TMI", "Revenus fonciers taxés à 47,2 % dans la tranche à 30 %"],
            ["Paul et Anne, 68 ans, TMI de 30 %", "Patrimoine de 600 000 €, transmission à deux enfants", "SCPI en assurance-vie avec clause adaptée, part limitée du patrimoine", "Liquidité et transmission, abattements AV"],
          ]}
        />
        <p>
          Ces profils sont des exemples, pas des recommandations : le bon choix se vérifie avec votre avis
          d'imposition, votre patrimoine et vos besoins de liquidités.
        </p>
      </div>

      <div>
        <h2 id="actualite">Actualité 2026 : ce qu'il faut vérifier</h2>
        <p>
          Le marché des SCPI a connu depuis 2023 une période de correction des valeurs de parts et
          de baisse des collectes, ce qui a rendu les retraits plus lents pour certaines sociétés. L'association
          professionnelle ASPIM publie régulièrement des chiffres de collecte, de distribution et de capitalisation
          (communiqués consultés en 2026 pour nos hypothèses) : lisez le dernier avant d'investir, et ne prenez
          pas pour acquis un taux de distribution constaté en 2022. Le prélèvement social sur les revenus fonciers
          reste à 17,2 % après la loi de financement de la sécurité sociale pour 2026, qui relève à 18,6 % celui de la plupart des revenus financiers, hors assurance-vie notamment (service-public.gouv.fr, fiche F2329).
        </p>
      </div>

      <div>
        <h2 id="conclusion">Ce qu'il faut retenir</h2>
        <p>
          <strong>Retenir.</strong> Une SCPI à 4,5 % brut rapporte de 2,4 % à 3,6 % net dans notre exemple, et
          moins encore si le prix de sortie n'efface pas les frais d'entrée. <strong>Réfléchir.</strong>
          Posez-vous trois questions avant de signer : quelle est ma TMI, quel régime fiscal s'applique, et
          à quel prix pourrai-je sortir ? <strong>Réagir.</strong> Si vous détenez déjà des parts, calculez
          votre rendement perçu avec votre déclaration, et regardez l'effet sur votre CSG. <strong>Répondre.</strong>
          La SCPI a sa place dans un patrimoine retraite si sa part est mesurée, son support choisi (direct,
          assurance-vie ou démembrement) selon votre TMI et son prix de sortie évalué sans optimisme.
        </p>
        <p>
          Pour chiffrer votre cas avec votre avis d'imposition, <a href="/bilan-retraite">réservez un rendez-vous
          gratuit de quinze minutes</a>. Pour comparer les enveloppes, voyez aussi{" "}
          <a href="/guide/immobilier-et-retraite-guide-complet">immobilier et retraite : le guide complet</a>.
        </p>
      </div>
    </Article>
  );
}
