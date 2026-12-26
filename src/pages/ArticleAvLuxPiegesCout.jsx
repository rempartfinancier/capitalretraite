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
          <strong>L'essentiel :</strong> pour un résident fiscal français, un contrat
          luxembourgeois est taxé comme un contrat français, et il coûte plus cher. On le
          choisit pour sa protection et ses supports. Avec une grille fictive à 1 % à l'entrée
          et 0,8 % de gestion annuelle, dix ans coûtent 22 500 € sur 250 000 € d'encours, 45
          000 € sur 500 000 € et 90 000 € sur 1 000 000 €, contre 15 000, 30 000 et 60 000 €
          pour un contrat en ligne à 0,6 %. L'oubli le plus cher est administratif : un
          contrat non déclaré expose à une amende de 1 500 € par contrat et par an, voire 10
          000 € (CGI art. 1766).
        </p>
      }
    >
      <>
        <p>
          On vous a parlé de l'assurance-vie luxembourgeoise comme du « contrat des grands
          patrimoines », protégé, sur mesure, à l'abri de toute « ponction de l'État ». Une
          partie est exacte, une autre relève du marketing. La plaquette parle rarement du
          coût sur dix ans, de la déclaration annuelle obligatoire et du montant en dessous
          duquel le contrat n'a pas de sens.
        </p>
        <p>
          Cet article traite uniquement de ce qui coûte de l'argent ou expose à une sanction.
          Pour le fonctionnement et les critères de choix, lisez
          notre <a href="/guide/assurance-vie-luxembourgeoise">guide d'achat de
          l'assurance-vie luxembourgeoise</a>. Pour passer à l'action, voyez
          comment <a href="/guide/ouvrir-assurance-vie-luxembourgeoise-etapes">ouvrir une
          assurance-vie
          luxembourgeoise</a> et <a href="/guide/choisir-intermediaire-assurance-vie-luxembourgeoise">choisir
          son intermédiaire</a>. Mis à jour le 22 décembre 2026.
        </p>
      </>

      <div>
        <h2 id="cout-reel">Le coût réel sur dix ans, selon votre encours</h2>
        <p>
          Les contrats luxembourgeois prélèvent des frais sur versement et des frais de
          gestion annuels, parfois dégressifs avec l'encours. Les frais des supports et des
          mandats s'y ajoutent. La grille ci-dessous est fictive : 1 % d'entrée, 0,8 % de
          gestion par an, encours supposé constant. Nous la comparons à un contrat français en
          ligne à 0,6 % de gestion, sans frais d'entrée (pour un contrat en ligne en ETF, nous
          retenons jusqu'à 0,6 % de gestion et 0,4 % de frais de supports).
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
          L'écart représente 3 % de l'encours sur dix ans. C'est ce que vous payez pour la
          structure de protection, l'accès à des supports institutionnels et la multidevise.
          Il se négocie : sur 500 000 €, un dixième de point de gestion en moins vaut 500 €
          par an, soit 5 000 € sur dix ans.
        </p>
        <p>
          Les vraies grilles sont dégressives et propres à chaque assureur, alors que la nôtre
          est une hypothèse de travail. Demandez un devis écrit et comparez à encours égal.
          Pour l'effet cumulé des frais,
          lisez <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet
          des frais sur vingt
          ans</a> et <a href="/guide/combien-coute-une-assurance-vie">combien coûte une
          assurance-vie</a>.
        </p>
      </div>

      <div>
        <h2 id="piege-fiscal">Piège n° 1 : croire qu'on paie moins d'impôt</h2>
        <p>
          Un résident fiscal français qui rachète son contrat luxembourgeois est imposé comme
          pour un contrat français : mêmes taux de 12,8 % ou 7,5 % après huit ans, même
          abattement de 4 600 € ou 9 200 €, mêmes prélèvements sociaux (article 125-0 A du
          CGI). À la transmission, les articles 990 I (152 500 € par bénéficiaire pour les
          primes versées avant 70 ans) et 757 B (30 500 € globaux après 70 ans) s'appliquent
          de la même façon. Ce qui change, ce sont la protection, les supports et la
          possibilité de garder le contrat en changeant de pays.
        </p>
        <p>
          Si on vous promet un avantage fiscal, demandez la référence du texte. La fiscalité
          des non-résidents, souvent mise en avant, ne vous concerne que si vous quittez la
          France. Votre cas dépend alors de la convention fiscale signée avec le nouveau
          pays : voir <a href="/guide/retraite-a-l-etranger-pension-impot-demarches">retraite
          à l'étranger</a>.
        </p>
      </div>

      <div>
        <h2 id="piege-declaration">Piège n° 2 : la déclaration annuelle et l'amende</h2>
        <p>
          Un contrat d'assurance-vie souscrit auprès d'un assureur établi hors de France se déclare chaque année
          avec la déclaration de revenus, sur l'imprimé n° 3916-3916 bis (cadre 7), même s'il n'a généré aucun
          revenu (article 1649 AA du CGI). L'omission est sanctionnée par l'article 1766 du CGI : 1 500 € par contrat non déclaré, pour chaque année non prescrite, et 10 000 € si l'État n'a pas conclu avec la France d'accord d'assistance administrative (BOFiP, BOI-CF-INF-20-10-50). Si des droits sont rappelés, une majoration pouvant atteindre 80 % s'y ajoute. L'ancienne amende proportionnelle de 5 % de la valeur du contrat n'existe plus.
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
          L'administration peut aussi revoir la fiscalité des revenus non déclarés sur une
          période longue (le délai de reprise est plus long pour les contrats à l'étranger, à
          vérifier). À la souscription, demandez à votre intermédiaire ou à l'assureur un
          document qui rappelle les références à reporter, et notez la déclaration dans votre
          calendrier fiscal.
        </p>
        <p>
          Au rachat, l'assureur peut vous demander de régler un acompte ou de déposer une
          déclaration spécifique (formulaire n° 2778-SD), selon l'organisation du contrat.
          Posez la question avant de demander les fonds.
          Notre <a href="/guide/declarer-rachat-assurance-vie-sortie-per">guide sur la
          déclaration d'un rachat</a> détaille chaque étape.
        </p>
      </div>

      <div>
        <h2 id="piege-seuil">Piège n° 3 : souscrire sous le seuil de rentabilité</h2>
        <p>
          Le ticket d'entrée usuel des contrats luxembourgeois va de 100 000 à 250 000 €.
          Pouvoir entrer ne veut pas dire que le calcul est bon. Dans notre grille, le surcoût
          de 7 500 € sur dix ans pour 250 000 € n'est compensé que si le contrat apporte au
          moins 0,3 point de rendement ou de protection par an. Pour 100 000 €, le surcoût de
          3 000 € sur dix ans est rarement justifié si un contrat français en ligne couvre vos
          besoins.
        </p>
        <p>
          Demandez-vous ce que vous ne pouvez pas faire dans un contrat français. Si vous ne
          trouvez rien de précis, restez-y. Le contrat luxembourgeois commence à avoir du sens
          pour investir en devises, détenir des fonds institutionnels ou des actifs non cotés,
          ou loger un patrimoine de 500 000 € et plus avec un privilège de souscripteur. Pour
          un exemple de placement de 100 000 € ou 200 000 €,
          voyez <a href="/guide/investir-200000-euros-pour-la-retraite">investir 200 000 €
          pour la retraite</a>.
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
          Ce privilège joue si l'assureur fait défaut. Il ne couvre pas la baisse des
          supports : si votre fonds perd 20 %, votre contrat perd 20 %. Il ne protège pas non
          plus d'une panne de la banque dépositaire si les actifs ne sont pas ségrégués,
          c'est-à-dire séparés des siens. Vérifiez donc la solidité de cette banque et la
          structure des comptes.
        </p>
        <p>
          Notre page sur
          la <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie en cas de
          faillite de l'assureur</a> compare les deux régimes. Celle sur
          la <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">répartition
          entre plusieurs contrats</a> montre comment réduire ce risque sans passer par
          l'étranger.
        </p>
      </div>

      <div>
        <h2 id="piege-frais">Piège n° 5 : les frais qui ne figurent pas sur la plaquette</h2>
        <p>
          Quatre lignes s'ajoutent souvent aux frais d'entrée et de gestion : les frais de la
          banque dépositaire, les frais d'arbitrage ou de mandat de gestion, les frais des
          fonds dédiés ou internes, et les frais de sortie (rachat, transfert). Un fonds
          interne peut afficher de 1 % à 2 % par an de frais qui ne figurent pas dans la
          grille du contrat. Les frais sur versement versés à l'intermédiaire s'ajoutent à
          ceux de l'assureur. Demandez un devis écrit qui totalise les coûts annuels pour
          votre profil, puis comparez-le à un contrat français à encours égal.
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
          La transmission suit les articles 990 I et 757 B quand le bénéficiaire ou le défunt
          est résident fiscal français. Si un enfant vit à l'étranger, la clause bénéficiaire
          peut déclencher des règles locales, des délais et des frais supplémentaires, et une
          clause mal rédigée dans une langue étrangère complique encore les choses. Avant de
          loger 300 000 € dans un seul contrat, lisez notre guide sur
          la <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">clause
          bénéficiaire</a> et
          comparez <a href="/guide/donation-ou-assurance-vie-transmission">donation et
          assurance-vie</a>.
        </p>
      </div>

      <div>
        <h2 id="profils">Trois profils : qui a intérêt, qui n'en a pas</h2>
        <Table
          head={["Profil fictif", "Patrimoine concerné", "Contrat luxembourgeois ?", "Raison"]}
          rows={[
            ["Michel, 62 ans, vend son entreprise", "800 000 € de liquidités à placer", "À étudier", "Encours élevé, supports institutionnels utiles, frais négociables"],
            ["Isabelle, 58 ans, cadre", "120 000 € d'épargne disponible", "Non, en principe", "Surcoût d'environ 3 600 € sur dix ans dans notre grille sans besoin spécifique"],
            ["Philippe et Laure, 55 ans, expatriation prévue dans 3 ans", "400 000 €", "À étudier", "Contrat qui suit le titulaire, fiscalité du futur pays à vérifier"],
          ]}
        />
        <p>
          Décidez sur un devis réel plutôt que sur ces profils. La souscription prend trois à
          huit semaines selon l'assureur et l'origine des fonds, et vous avez trente jours
          pour renoncer après la signature.
        </p>
      </div>

      <div>
        <h2 id="actualite">Actualité 2026 et points à vérifier</h2>
        <p>
          Les prélèvements sociaux restent à 17,2 % sur l'assurance-vie, luxembourgeoise ou
          française : elle échappe au relèvement à 18,6 % des revenus du capital en 2026. On
          entend aussi qu'il faudrait partir à l'étranger pour éviter une future taxe sur
          l'assurance-vie. L'argument ne tient pas, car une telle taxe viserait tous les
          contrats d'un résident français, quel que soit le pays de l'assureur. Notre page sur
          les <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques
          fiscaux et réglementaires</a> revient sur ce débat.
        </p>
        <p>
          À vérifier au moment de votre déclaration : le délai de reprise, le formulaire n°
          3916-3916 bis du millésime en cours et le taux des prélèvements sociaux.
        </p>
      </div>

      <div>
        <h2 id="conclusion">Ce qu'il faut retenir</h2>
        <p>
          Pour un résident français, le contrat luxembourgeois n'allège pas l'impôt, coûte 3 %
          de l'encours de plus sur dix ans dans notre grille et se déclare chaque année. En
          dessous de 250 000 à 500 000 € d'encours, et sans besoin précis qu'un contrat
          français ne couvre pas, restez en France. Au-delà, exigez un devis écrit et négociez
          les frais.
        </p>
        <p>
          Si vous hésitez, nous comparons gratuitement les deux options sur vos chiffres lors
          d'un <a href="/bilan-retraite">rendez-vous de quinze minutes</a>. Pour savoir ce
          qu'un contrat français vous offre déjà, lisez
          notre <a href="/guide/meilleure-assurance-vie-retraite">guide de l'assurance-vie
          pour la retraite</a>.
        </p>
      </div>
    </Article>
  );
}
