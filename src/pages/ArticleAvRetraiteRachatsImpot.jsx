import Article, { Table } from "../components/ArticleKit.jsx";
import { FAQ } from "../lib/articles-comp-faq-av.js";

const toc = [
  ["mecanique", "La mécanique : on ne taxe que les gains"],
  ["cas-chiffres", "Cinq rachats chiffrés"],
  ["abattement", "L'abattement annuel : 345 € que beaucoup laissent filer"],
  ["huit-ans", "Le piège du contrat de moins de 8 ans"],
  ["seuil", "Au-delà de 150 000 € de primes"],
  ["fonds-euros", "Fonds en euros ou unités de compte : ce que contient le contrat change la note"],
  ["profils", "Trois retraités, trois stratégies de rachat"],
  ["ordre", "Assurance-vie, PER, PEA : qui décaisser en premier ?"],
  ["actualite", "Actualité 2026"],
];

export default function ArticleAvRetraiteRachatsImpot() {
  return (
    <Article
      h1="Assurance-vie à la retraite : combien d'impôt sur vos rachats ? Cinq cas chiffrés"
      toc={toc}
      faq={FAQ}
      ctaTitle="Combien vos rachats vous coûtent-ils d'impôt ? Optimisons-le ensemble."
      resume={
        <p>
          <strong>L'essentiel :</strong> l'assurance-vie est l'enveloppe la plus douce à la sortie, mais « douce »
          ne veut pas dire « gratuite ». Un rachat ne taxe que la part de gains. Dans nos cas chiffrés, retirer
          30 000 € d'un contrat de 200 000 € (120 000 € de primes) coûte 2 619 € à une personne seule, soit 8,7 % du
          rachat, et 2 274 € à un couple (7,6 %), contre 3 600 € (12 %) si le contrat a moins de huit ans. Quatre
          erreurs pèsent : gaspiller l'abattement annuel (jusqu'à 345 € par an et par personne), racheter avant
          huit ans, oublier le seuil de 150 000 € de primes, croire que vendre un support en perte allège l'impôt du rachat. Hypothèses fictives, barèmes à vérifier.
        </p>
      }
    >
      <>
        <p>
          Vous avez une assurance-vie de 100 000, 200 000 ou 400 000 €, et vous allez en faire votre source
          de revenus complémentaires. La première question que se posent les futurs retraités est
          « combien vais-je payer d'impôt si je retire de l'argent ? ». La réponse habituelle, « c'est très
          avantageux après huit ans », est exacte et vague. Entre 0 € et 12 % du montant retiré, le résultat
          dépend de quatre paramètres : la part de gains dans le contrat, l'âge du contrat, votre situation
          familiale et le total de vos primes.
        </p>
        <p>
          Notre <a href="/guide/meilleure-assurance-vie-retraite">guide d'achat de l'assurance-vie pour la
          retraite</a> traite du choix du contrat. Cet article calcule le coût de la sortie. Pour la mécanique
          générale, voyez le <a href="/guide/rachat-partiel-assurance-vie-imposition">rachat partiel et son
          imposition</a> ; pour la mise en place d'un revenu régulier,{" "}
          <a href="/guide/rachats-programmes-assurance-vie-retraite">les rachats programmés</a>. Mis à jour le 22
          décembre 2026.
        </p>
      </>

      <div>
        <h2 id="mecanique">La mécanique : on ne taxe que les gains</h2>
        <p>
          Un rachat partiel se compose de capital et de gains, dans la proportion que contient le contrat au
          moment du retrait. Seule la part de gains est imposable. La formule : part de gains = rachat − (primes
          non remboursées × rachat ÷ valeur du contrat). Un contrat de 200 000 € contenant 120 000 € de primes
          est composé à 40 % de gains : un rachat de 30 000 € contient 12 000 € de gains, et 18 000 € de capital
          non taxé.
        </p>
        <p>
          Sur cette part de gains, après huit ans d'ancienneté : un abattement annuel de 4 600 € pour une personne
          seule, 9 200 € pour un couple soumis à imposition commune ; puis un taux d'impôt de 7,5 % si les primes
          nettes n'excèdent pas 150 000 € ; enfin des prélèvements sociaux de 17,2 % sur toute la part de gains
          (nos sources, à vérifier : la hausse à 18,6 % de 2026 ne vise pas l'assurance-vie). Ces règles figurent
          dans l'article 125-0 A du Code général des impôts et la doctrine fiscale citée dans notre page sur le{" "}
          <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">régime après huit ans</a>.
        </p>
      </div>

      <div>
        <h2 id="cas-chiffres">Cinq rachats chiffrés</h2>
        <p>
          Les cas sont fictifs ; les gains sont supposés non encore soumis aux prélèvements sociaux (unités de
          compte), primes versées après le 27 septembre 2017.
        </p>
        <Table
          head={["Cas", "Contrat", "Rachat", "Part de gains", "Impôt sur le revenu", "Prélèvements sociaux", "Total", "Coût"]}
          rows={[
            ["1. Personne seule, plus de 8 ans", "200 000 € (120 000 € de primes)", "30 000 €", "12 000 €", "555 €", "2 064 €", "2 619 €", "8,7 %"],
            ["2. Couple, plus de 8 ans", "200 000 € (120 000 € de primes)", "30 000 €", "12 000 €", "210 €", "2 064 €", "2 274 €", "7,6 %"],
            ["3. Personne seule, moins de 8 ans", "200 000 € (120 000 € de primes)", "30 000 €", "12 000 €", "1 536 € (12,8 %)", "2 064 €", "3 600 €", "12,0 %"],
            ["4. Petit rachat, plus de 8 ans", "100 000 € (70 000 € de primes)", "12 000 €", "3 600 €", "0 € (sous l'abattement)", "619 €", "619 €", "5,2 %"],
            ["5. Couple, retrait annuel de 12 000 €", "250 000 € (150 000 € de primes)", "12 000 €", "4 800 €", "0 €", "826 €", "826 €", "6,9 %"],
          ]}
        />
        <p>
          Trois lectures. Le coût effectif varie de 5 % à 12 % du montant retiré, très en dessous du taux de
          prélèvement forfaitaire de 31,4 % (12,8 % plus 18,6 %) d'un compte-titres ordinaire. La part de gains,
          donc l'âge du contrat, pèse plus que le montant : un contrat jeune et très investi coûte
          cher à désinvestir. Et l'abattement fait disparaître l'impôt sur le revenu dans les petits rachats
          (cas 4 et 5) : seuls les prélèvements sociaux demeurent. C'est le moteur d'une stratégie de revenus
          réguliers, détaillée dans <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois de
          son capital retraite</a>.
        </p>
      </div>

      <div>
        <h2 id="abattement">L'abattement annuel : 345 € que beaucoup laissent filer</h2>
        <p>
          L'abattement de 4 600 € est annuel, par personne, et ne se reporte pas. Un retraité qui ne rachète
          rien pendant dix ans perd dix abattements. À 7,5 % de taux, chaque abattement non utilisé vaut jusqu'à
          345 € d'impôt évité (690 € pour un couple), soit 3 450 € sur dix ans (6 900 € pour un couple). Ce chiffre
          n'est atteint que si vous aviez des gains à racheter dans l'année : il dépend de la part de gains de
          votre contrat. Le principe de bon sens est de consommer l'abattement chaque année, même modestement,
          en rachetant et en réinvestissant si besoin le surplus sur le même contrat ou un autre.
        </p>
        <p>
          L'astuce du « rachat puis reversement » consiste à retirer des gains à hauteur de l'abattement pour
          les « purger » : la fraction de gains passe en capital, donc non imposable lors des retraits futurs.
          Elle n'a d'intérêt que si les frais sur versement sont nuls, et elle a un prix immédiat : les prélèvements sociaux restent dus sur les gains retirés. Attention après 70 ans : la somme reversée est une nouvelle prime, soumise au régime successoral moins favorable de l'article 757 B du CGI. Elle se décide avec l'état de votre contrat,
          pas par principe.
        </p>
      </div>

      <div>
        <h2 id="huit-ans">Le piège du contrat de moins de 8 ans</h2>
        <p>
          Avant huit ans d'ancienneté, il n'y a ni abattement ni taux réduit : les gains sont imposés au prélèvement
          forfaitaire unique de 12,8 % (ou, sur option, au barème), plus 17,2 % de prélèvements sociaux. Notre cas 3
          coûte 3 600 € contre 2 619 € à huit ans, soit 981 € de plus pour le même retrait. Un contrat ouvert
          en 2020 atteint les huit ans en 2028 : attendre est parfois payant, parfois impossible. Pour un besoin
          urgent, mieux vaut chercher du cash ailleurs (PEA, livret) que dilapider l'avantage.
        </p>
        <p>
          Le contrat « d'ancienneté » se calcule depuis la date d'ouverture. Le transfert qui conserve cette date n'existe qu'au sein du même assureur ; changer d'assureur suppose de racheter et de repartir de zéro : lisez{" "}
          <a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">transférer son assurance-vie sans
          perdre l'antériorité</a>. Les règles de l'âge du contrat sont rappelées dans{" "}
          <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">assurance-vie après 8 ans</a>.
        </p>
      </div>

      <div>
        <h2 id="seuil">Au-delà de 150 000 € de primes</h2>
        <p>
          Le taux de 7,5 % ne s'applique qu'à la fraction des gains correspondant aux premiers 150 000 € de
          primes nettes de remboursement, tous contrats confondus, au 31 décembre de l'année précédente. Au-delà,
          les gains sont taxés à 12,8 %. L'abattement s'impute d'abord sur la fraction taxée à 7,5 %.
        </p>
        <p>
          Exemple fictif : contrat de 300 000 € dont 200 000 € de primes, rachat de 40 000 € par une personne seule.
          Les gains contenus : 13 333 €. La fraction rattachée aux 150 000 € de primes est de 75 % soit 10 000 €,
          taxée à 7,5 % après abattement de 4 600 € (405 €) ; les 3 333 € restants sont taxés à 12,8 % (427 €). Impôt
          sur le revenu : environ 832 €, plus 2 293 € de prélèvements sociaux : environ 3 125 € au total, soit
          7,8 % du rachat. Ce calcul est un ordre de grandeur, à confirmer avec votre assureur, qui est
          l'établissement payeur chargé du calcul au moment du rachat. Pour les fortes sommes, notre page{" "}
          <a href="/guide/investir-200000-euros-pour-la-retraite">investir 200 000 € pour la retraite</a>{" "}
          propose une répartition entre enveloppes.
        </p>
      </div>

      <div>
        <h2 id="fonds-euros">Fonds en euros ou unités de compte : ce que contient le contrat change la note</h2>
        <p>
          Les gains du fonds en euros subissent les prélèvements sociaux chaque année, au moment de leur
          inscription au contrat. Au rachat, ils sont déjà passés par cette case et ne sont plus soumis qu'à
          l'impôt sur le revenu. Les gains des unités de compte, eux, ne sont taxés qu'au rachat. Un contrat
          surtout investi en fonds en euros affiche donc, dans nos tableaux, un coût réel inférieur au nôtre. En revanche, la part de gains d'un rachat se calcule sur l'ensemble du contrat, quel que soit le support vendu : céder des unités de compte en moins-value pour financer un rachat ne réduit pas l'impôt, et fige la perte.
        </p>
        <p>
          Quel support vendre ? Une règle prudente consiste à constituer à l'approche de la retraite un
          « fonds de sécurité » en fonds euros pour couvrir deux à cinq ans de retraits, et à ne pas vendre les
          unités de compte pendant une baisse. Voyez{" "}
          <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire</a> et{" "}
          <a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">sécuriser son capital avant la
          retraite</a>.
        </p>
      </div>

      <div>
        <h2 id="profils">Trois retraités, trois stratégies de rachat</h2>
        <Table
          head={["Profil fictif", "Besoin", "Contrat", "Stratégie", "Coût estimé"]}
          rows={[
            ["Solange, 66 ans, seule", "600 € par mois (7 200 €/an)", "120 000 €, 90 000 € de primes, ouvert depuis 12 ans", "Rachats programmés, fonds en euros d'abord", "Gains annuels de 1 800 €, sous l'abattement : environ 310 € de prélèvements sociaux par an (4,3 %)"],
            ["Jacques et Monique, 64 ans", "1 000 € par mois (12 000 €/an)", "250 000 €, 150 000 € de primes, ouvert depuis 15 ans", "Rachat annuel de 12 000 €, abattement de 9 200 €", "Environ 826 € par an (6,9 %), aucun impôt sur le revenu"],
            ["Bernard, 63 ans, seul", "Rachat ponctuel de 40 000 € (travaux)", "300 000 €, 200 000 € de primes, ouvert depuis 9 ans", "Fractionner sur deux années civiles", "Environ 3 125 € en une fois ; fractionner double l'abattement utilisé"],
          ]}
        />
        <p>
          Ces ordres de grandeur supposent que le contrat ne contienne pas d'autre frais de rachat, ce qui est
          la règle, et que la TMI soit sans incidence, ce qui est vrai tant que vous restez au prélèvement à
          taux fixe. À l'option barème (possible, rarement avantageuse), la TMI compte. La suite de la
          stratégie, côté transmission, est traitée dans{" "}
          <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">assurance-vie après 70 ans</a>.
        </p>
      </div>

      <div>
        <h2 id="ordre">Assurance-vie, PER, PEA : qui décaisser en premier ?</h2>
        <p>
          La réponse dépend de la TMI et des abattements disponibles. En règle générale, nous commençons par ce
          qui ne coûte presque rien (retraits d'assurance-vie sous l'abattement, retraits de PEA après cinq ans, qui
          ne supportent que des prélèvements sociaux), puis nous arbitrons entre le PER, taxé à la sortie, et les
          rachats d'assurance-vie au-delà de l'abattement. Notre guide sur l'{" "}
          <a href="/guide/ordre-de-decaissement-retraite">ordre de décaissement</a> et la page{" "}
          <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a> donnent
          la grille. Le choix de l'enveloppe à l'entrée est lui traité dans{" "}
          <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>.
        </p>
      </div>

      <div>
        <h2 id="actualite">Actualité 2026</h2>
        <p>
          Deux points méritent votre attention. Le relèvement des prélèvements sociaux à 18,6 % pour les revenus
          du capital en 2026 épargne, selon nos sources, l'assurance-vie qui reste à 17,2 % : l'écart avec le PER,
          le PEA et le compte-titres s'élargit, en faveur de l'assurance-vie. Ensuite, le sujet d'une taxation
          accrue de l'assurance-vie revient dans les débats budgétaires ; notre page sur les{" "}
          <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques fiscaux et
          réglementaires</a> en fait le point. À vérifier : taux de prélèvements sociaux, abattements, seuil de
          150 000 € de primes, tous publiés sur impots.gouv.fr et service-public.gouv.fr.
        </p>
      </div>

      <div>
        <h2 id="conclusion">Ce qu'il faut retenir</h2>
        <p>
          <strong>Retenir.</strong> Un rachat d'assurance-vie après huit ans coûte entre 5 % et 9 % du montant
          retiré dans nos cas, dont l'essentiel en prélèvements sociaux. <strong>Réfléchir.</strong> Regardez la part
          de gains, l'ancienneté, le seuil de primes, et l'abattement annuel que vous ne devez pas gaspiller.
          <strong> Réagir.</strong> Si vous avez un contrat de plus de huit ans, programmez des rachats réguliers
          autour de l'abattement plutôt qu'un retrait massif. <strong>Répondre.</strong> Faites chiffrer vos
          rachats par votre assureur avant de signer l'ordre, et conservez la simulation.
        </p>
        <p>
          Pour bâtir un calendrier de retraits sur mesure, <a href="/bilan-retraite">réservez un rendez-vous gratuit de
          quinze minutes</a> : apportez vos relevés de contrats et votre dernier avis d'imposition. Pour
          les contrats trop chargés, voyez aussi <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi votre
          assurance-vie rapporte peu</a>.
        </p>
      </div>
    </Article>
  );
}
