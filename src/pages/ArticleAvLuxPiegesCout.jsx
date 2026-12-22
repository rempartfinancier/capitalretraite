import Article, { Table } from "../components/ArticleKit.jsx";
import { FAQ } from "../lib/articles-comp-faq-lux.js";

const toc = [
  ["cout-reel", "Le coût réel sur dix ans, selon votre encours"],
  ["piege-fiscal", "Piège n° 1 : croire qu'on paie moins d'impôt"],
  ["piege-declaration", "Piège n° 2 : la déclaration annuelle et l'amende"],
  ["piege-seuil", "Piège n° 3 : souscrire sous le seuil de rentabilité"],
  ["piege-garantie", "Piège n° 4 : confondre super-privilège et garantie"],
  ["piege-frais", "Piège n° 5 : les frais qui ne figurent pas sur la plaquette"],
  ["piege-succession", "Piège n° 6 : la succession et les enfants à l'étranger"],
  ["profils", "Trois profils : qui a intérêt, qui n'en a pas"],
  ["actualite", "Actualité 2026 et points à vérifier"],
];

export default function ArticleAvLuxPiegesCout() {
  return (
    <Article
      h1="Assurance-vie luxembourgeoise : les 6 pièges, le coût réel et l'amende de la non-déclaration"
      toc={toc}
      faq={FAQ}
      ctaTitle="Un contrat luxembourgeois a-t-il du sens pour votre patrimoine ? Faisons le calcul."
      resume={
        <p>
          <strong>L'essentiel :</strong> pour un résident fiscal français, un contrat luxembourgeois n'est pas moins
          taxé qu'un contrat français : il se choisit pour sa protection et ses supports, et il coûte plus cher.
          Avec une grille fictive à 1 % à l'entrée et 0,8 % de gestion annuelle, dix ans coûtent 22 500 € sur
          250 000 € d'encours, 45 000 € sur 500 000 €, 90 000 € sur 1 000 000 €, contre 15 000, 30 000 et 60 000 € pour
          un contrat en ligne à 0,6 %. Le piège le plus brutal est administratif : un contrat non déclaré
          chaque année expose à une amende de 1 500 € par contrat et par an, voire 10 000 € (CGI art. 1766, à
          vérifier). Six pièges, des chiffres, et trois profils pour savoir si c'est pour vous.
        </p>
      }
    >
      <>
        <p>
          Votre conseiller ou un confrère vous a parlé d'assurance-vie luxembourgeoise : « le contrat des
          grands patrimoines », protégé, sur mesure, sans risque d'être « ponctionné par l'État ». Une partie de
          ces affirmations est exacte, une partie relève du marketing. Ce qui ne figure pas sur la plaquette,
          c'est le coût réel sur dix ans, la déclaration annuelle obligatoire et le seuil en dessous duquel le
          contrat n'a pas de sens.
        </p>
        <p>
          Notre <a href="/guide/assurance-vie-luxembourgeoise">guide d'achat de l'assurance-vie luxembourgeoise</a>{" "}
          explique le fonctionnement, les critères de choix et la souscription ; nous ne le répétons pas ici. Cet
          article se concentre sur ce qui coûte de l'argent ou expose à une sanction, avec des cas chiffrés. Pour
          l'étape d'après, voyez <a href="/guide/ouvrir-assurance-vie-luxembourgeoise-etapes">ouvrir une
          assurance-vie luxembourgeoise</a> et{" "}
          <a href="/guide/choisir-intermediaire-assurance-vie-luxembourgeoise">choisir son intermédiaire</a>. Mis à
          jour le 22 décembre 2026.
        </p>
      </>

      <div>
        <h2 id="cout-reel">Le coût réel sur dix ans, selon votre encours</h2>
        <p>
          Les contrats luxembourgeois prélèvent des frais sur versement et des frais de gestion annuels, parfois
          dégressifs avec l'encours, auxquels s'ajoutent les frais des supports et des mandats. Voici une grille
          purement fictive (1 % d'entrée, 0,8 % de gestion par an, encours supposé constant) comparée à un contrat
          français en ligne à 0,6 % de gestion, sans frais d'entrée (les ordres de grandeur de nos fiches
          internes vont jusqu'à 0,6 % de gestion et 0,4 % de frais de supports pour un contrat en ligne en ETF).
        </p>
        <Table
          head={["Encours", "Contrat luxembourgeois (grille fictive)", "Contrat français en ligne", "Écart sur 10 ans"]}
          rows={[
            ["250 000 €", "2 500 € d'entrée + 20 000 € de gestion = 22 500 €", "15 000 €", "7 500 €"],
            ["500 000 €", "5 000 € + 40 000 € = 45 000 €", "30 000 €", "15 000 €"],
            ["1 000 000 €", "10 000 € + 80 000 € = 90 000 €", "60 000 €", "30 000 €"],
          ]}
        />
        <p>
          L'écart, de 1,5 % à 3 % de l'encours sur dix ans, est le prix de la structure de protection, de l'accès
          à des supports institutionnels et de la multidevise. Il est négociable : sur 500 000 €, un dixième de
          point de gestion en moins vaut 500 € par an, soit 5 000 € sur dix ans. Les grilles réelles sont dégressives et
          propres à chaque assureur : demandez toujours le devis écrit et comparez à encours égal. Pour l'effet
          cumulé des frais, lisez{" "}
          <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a> et{" "}
          <a href="/guide/combien-coute-une-assurance-vie">combien coûte une assurance-vie</a>. Cette grille est une
          hypothèse de travail, non un tarif de marché : à vérifier.
        </p>
      </div>

      <div>
        <h2 id="piege-fiscal">Piège n° 1 : croire qu'on paie moins d'impôt</h2>
        <p>
          C'est le malentendu le plus courant. Un résident fiscal français qui rachète son contrat luxembourgeois
          est imposé comme pour un contrat français : mêmes taux de 12,8 % ou 7,5 % après huit ans, même abattement
          de 4 600 € ou 9 200 €, mêmes prélèvements sociaux (article 125-0 A du CGI). À la transmission, les articles
          990 I (152 500 € par bénéficiaire pour les primes versées avant 70 ans) et 757 B (30 500 € globaux après
          70 ans) s'appliquent de la même façon. Les différences se situent ailleurs : la protection, les supports,
          la possibilité de changer de pays de résidence.
        </p>
        <p>
          Si on vous promet un avantage fiscal, demandez la référence du texte. Si elle n'existe pas, c'est de
          l'argumentaire commercial. Le plus ancien « avantage », celui de la fiscalité des non-résidents, ne vous
          concerne que si vous quittez la France, auquel cas votre situation se traite avec la convention fiscale
          du nouveau pays : voir <a href="/guide/retraite-a-l-etranger-pension-impot-demarches">retraite à l'étranger</a>.
        </p>
      </div>

      <div>
        <h2 id="piege-declaration">Piège n° 2 : la déclaration annuelle et l'amende</h2>
        <p>
          Un contrat d'assurance-vie souscrit auprès d'un assureur établi hors de France se déclare chaque année
          avec la déclaration de revenus, sur l'imprimé n° 3916-3916 bis (cadre 7), même s'il n'a généré aucun
          revenu (article 1649 AA du CGI). L'omission est sanctionnée par l'article 1766 du CGI : notre lecture
          retient 1 500 € par contrat non déclaré et par déclaration, 10 000 € si l'État n'a pas d'accord
          d'assistance administrative avec la France, avec des montants réduits pour les petits contrats. Ces
          montants sont à vérifier sur impots.gouv.fr au moment de votre déclaration.
        </p>
        <Table
          head={["Situation fictive", "Amende théorique", "Commentaire"]}
          rows={[
            ["1 contrat oublié 1 an", "1 500 €", "Régularisable, souvent par déclaration rectificative"],
            ["1 contrat oublié 3 ans", "4 500 €", "Une amende par déclaration non conforme"],
            ["2 contrats (couple) oubliés 3 ans", "9 000 €", "Chacun déclare ses contrats"],
            ["1 contrat dans un État sans accord, oublié 1 an", "10 000 €", "Cas rare pour l'Union européenne"],
          ]}
        />
        <p>
          L'amende n'est pas le seul risque : l'administration peut aussi remettre en cause la fiscalité des
          revenus non déclarés sur une période longue (le délai de reprise est plus long en matière de contrats à
          l'étranger, à vérifier). Le réflexe est simple : à la souscription, demandez à votre intermédiaire ou à
          l'assureur de vous remettre un document rappelant les références du contrat à reporter, et inscrivez la
          déclaration à votre calendrier fiscal. Au rachat, l'assureur peut vous demander de régler un acompte
          ou de déposer une déclaration spécifique (formulaire n° 2778-SD) selon l'organisation du contrat : posez
          la question avant, pas après. La démarche est décrite pas à pas dans notre{" "}
          <a href="/guide/declarer-rachat-assurance-vie-sortie-per">guide sur la déclaration d'un rachat</a>.
        </p>
      </div>

      <div>
        <h2 id="piege-seuil">Piège n° 3 : souscrire sous le seuil de rentabilité</h2>
        <p>
          Le ticket d'entrée usuel des contrats luxembourgeois va de 100 000 à 250 000 €. Mais l'entrée possible n'est
          pas l'entrée raisonnable. Dans notre grille, le surcoût de 7 500 € sur dix ans pour 250 000 € n'est
          compensé que si le contrat apporte au moins 0,3 point de rendement ou de protection par an. Pour
          100 000 €, le surcoût de 3 000 € sur dix ans est rarement justifié si vos besoins sont couverts par un
          contrat français en ligne.
        </p>
        <p>
          La question est : qu'est-ce que je ne peux pas faire dans un contrat français ? Si la réponse est
          « rien de précis », le contrat luxembourgeois est un luxe. Si elle est « investir en devises, détenir
          des fonds institutionnels ou des actifs non cotés, loger un patrimoine de 500 000 € et plus avec un
          privilège de souscripteur », il commence à avoir du sens. Pour comparer sur 100 000 € ou 200 000 €,
          reportez-vous à <a href="/guide/investir-200000-euros-pour-la-retraite">investir 200 000 € pour la retraite</a>.
        </p>
      </div>

      <div>
        <h2 id="piege-garantie">Piège n° 4 : confondre super-privilège et garantie</h2>
        <p>
          En France, le fonds de garantie des assurances de personnes (FGAP) couvre jusqu'à 70 000 € par assuré et
          par assureur en cas de défaillance. Au Luxembourg, il n'existe pas d'équivalent : la protection repose
          sur le « triangle de sécurité ». Les actifs représentatifs des engagements sont déposés chez une banque
          dépositaire distincte de l'assureur, sous le contrôle du Commissariat aux assurances, et les
          souscripteurs bénéficient d'un privilège sur ces actifs (loi du 7 décembre 2015). En cas de faillite de
          l'assureur, ils sont payés avant les autres créanciers.
        </p>
        <p>
          Deux nuances. D'abord, ce privilège protège contre la défaillance de l'assureur, pas contre la
          baisse des supports : si votre fonds perd 20 %, votre contrat perd 20 %. Ensuite, il ne protège pas
          contre une panne de la banque dépositaire si les actifs ne sont pas ségrégués : vérifiez sa solidité et
          la structure des comptes. Notre page sur la{" "}
          <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie en cas de faillite de
          l'assureur</a> compare les deux régimes, et celle sur la{" "}
          <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">répartition entre plusieurs
          contrats</a> propose des alternatives sans passer à l'étranger.
        </p>
      </div>

      <div>
        <h2 id="piege-frais">Piège n° 5 : les frais qui ne figurent pas sur la plaquette</h2>
        <p>
          Au-delà des frais d'entrée et de gestion, quatre lignes se cachent souvent : les frais de la banque
          dépositaire, les frais d'arbitrage ou de mandat de gestion, les frais des fonds dédiés ou internes, et
          les frais de sortie (rachat, transfert). Un fonds interne peut afficher des frais de 1 % à 2 % par an
          qui ne figurent pas dans la grille du contrat. Les frais sur versement versés à l'intermédiaire
          s'ajoutent à ceux de l'assureur. La seule méthode fiable : un devis écrit qui totalise les coûts
          annuels pour votre profil, et la comparaison à un contrat français à encours égal.
        </p>
        <p>
          Demandez aussi à l'intermédiaire comment il est rémunéré. Nous sommes mandataire d'intermédiaire
          d'assurance et rémunérés sur les contrats que nous distribuons : nous le disons parce que vous avez le
          droit de le savoir, et parce que cela explique pourquoi nous recommandons d'abord de vérifier si le
          contrat est utile.
        </p>
      </div>

      <div>
        <h2 id="piege-succession">Piège n° 6 : la succession et les enfants à l'étranger</h2>
        <p>
          La transmission suit les articles 990 I et 757 B quand le bénéficiaire ou le défunt est résident fiscal
          français. Si un enfant vit à l'étranger, la clause bénéficiaire peut déclencher des règles locales, des
          délais et des frais supplémentaires. Une clause mal rédigée dans une langue étrangère complique
          davantage encore. Rédigez-la avec soin en suivant notre guide sur la{" "}
          <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">clause bénéficiaire</a>, et
          comparez avec <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a> avant de
          loger 300 000 € dans un seul contrat.
        </p>
      </div>

      <div>
        <h2 id="profils">Trois profils : qui a intérêt, qui n'en a pas</h2>
        <Table
          head={["Profil fictif", "Patrimoine concerné", "Contrat luxembourgeois ?", "Raison"]}
          rows={[
            ["Michel, 62 ans, vend son entreprise", "800 000 € de liquidités à placer", "À étudier", "Encours élevé, supports institutionnels utiles, frais négociables"],
            ["Isabelle, 58 ans, cadre", "120 000 € d'épargne disponible", "Non, en principe", "Surcoût de 4 000 € à 5 000 € sur dix ans sans besoin spécifique"],
            ["Philippe et Laure, 55 ans, expatriation prévue dans 3 ans", "400 000 €", "À étudier", "Contrat qui suit le titulaire, fiscalité du futur pays à vérifier"],
          ]}
        />
        <p>
          Ces profils servent à illustrer un raisonnement, pas à prescrire. La décision se prend avec un chiffrage
          sur devis réel, un calendrier de souscription (comptez trois à huit semaines selon l'assureur et
          l'origine des fonds) et trente jours de renonciation après la signature.
        </p>
      </div>

      <div>
        <h2 id="actualite">Actualité 2026 et points à vérifier</h2>
        <p>
          Les prélèvements sociaux de 17,2 % sur l'assurance-vie ne sont pas concernés, selon nos sources, par le
          relèvement à 18,6 % des revenus du capital en 2026 : cela vaut pour un contrat luxembourgeois comme
          pour un contrat français. Le débat sur une taxation accrue de l'assurance-vie, brandi comme argument
          pour partir à l'étranger, concerne tous les contrats d'un résident français quel que soit le pays de
          l'assureur : un contrat luxembourgeois n'y échapperait pas. Nous vous invitons à lire la page sur les{" "}
          <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques fiscaux et
          réglementaires</a>. À vérifier : montants de l'amende de l'article 1766, délai de reprise, formulaire
          n° 3916-3916 bis du millésime en cours, taux de prélèvements sociaux.
        </p>
      </div>

      <div>
        <h2 id="conclusion">Ce qu'il faut retenir</h2>
        <p>
          <strong>Retenir.</strong> Un contrat luxembourgeois n'allège pas l'impôt d'un résident français, il coûte
          de 1,5 % à 3 % de l'encours de plus sur dix ans dans notre grille, et il se déclare chaque année.
          <strong> Réfléchir.</strong> Qu'est-ce que je ne peux pas faire dans un contrat français ? Mon encours
          dépasse-t-il 250 000 à 500 000 € ? <strong>Réagir.</strong> Exigez un devis écrit, négociez les frais,
          inscrivez la déclaration à votre calendrier. <strong>Répondre.</strong> Si les réponses sont « rien
          de précis » et « non », restez en France.
        </p>
        <p>
          Si vous hésitez, nous comparons gratuitement les deux options sur vos chiffres lors d'un{" "}
          <a href="/bilan-retraite">rendez-vous de quinze minutes</a>. Vous pouvez aussi lire notre{" "}
          <a href="/guide/meilleure-assurance-vie-retraite">guide de l'assurance-vie pour la retraite</a> pour
          vérifier ce qu'un contrat français vous offre déjà.
        </p>
      </div>
    </Article>
  );
}
