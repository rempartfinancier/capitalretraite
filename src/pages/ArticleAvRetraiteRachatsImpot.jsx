import Article, { Table } from "../components/ArticleKit.jsx";
import { FAQ } from "../lib/articles-comp-faq-av.js";

const toc = [
  ["mecanique", "Seuls les gains sont taxés"],
  ["cas-chiffres", "Cinq rachats chiffrés"],
  ["abattement", "L'abattement annuel : jusqu'à 345 € d'impôt évité"],
  ["huit-ans", "Avant huit ans, un rachat coûte plus cher"],
  ["seuil", "Au-delà de 150 000 € de primes"],
  ["fonds-euros", "Fonds en euros et unités de compte : ce qui change au rachat"],
  ["profils", "Trois profils de retraités"],
  ["ordre", "Assurance-vie, PER, PEA : que vider en premier ?"],
  ["actualite", "Actualité 2026"],
];

export default function ArticleAvRetraiteRachatsImpot() {
  return (
    <Article
      h1="Assurance-vie à la retraite : combien d'impôt sur vos rachats ? Cinq cas chiffrés"
      toc={toc}
      faq={FAQ}
      ctaTitle="Combien vos rachats vous coûteront-ils d'impôt ? Parlons-en."
      resume={
        <p>
          <strong>L'essentiel :</strong> un rachat d'assurance-vie n'est taxé que sur sa part de gains. Dans nos
          cas chiffrés, retirer 30 000 € d'un contrat de 200 000 € (120 000 € de primes) coûte 2 619 € à une
          personne seule, soit 8,7 % du rachat, et 2 274 € à un couple (7,6 %). Si le contrat a moins de huit ans,
          la note monte à 3 600 € (12 %). Quatre erreurs coûtent cher : laisser perdre l'abattement annuel (jusqu'à
          345 € par an et par personne), racheter avant huit ans, oublier le seuil de 150 000 € de primes, croire
          que vendre un support en perte allège l'impôt du rachat.
        </p>
      }
    >
      <>
        <p>
          Vous avez une assurance-vie de 100 000, 200 000 ou 400 000 €, et vous comptez y puiser pour compléter
          votre pension. On vous a sans doute dit que « c'est très avantageux après huit ans ». C'est vrai, mais
          cela ne vous donne pas le montant de l'impôt. Entre 0 € et 12 % de la somme retirée, le résultat dépend
          de quatre éléments : la part de gains dans le contrat, son âge, votre situation familiale et le total de
          vos primes.
        </p>
        <p>
          Cet article calcule le coût de la sortie. Pour choisir un contrat, voyez notre{" "}
          <a href="/guide/meilleure-assurance-vie-retraite">guide d'achat de l'assurance-vie pour la
          retraite</a> ; pour les règles générales, le{" "}
          <a href="/guide/rachat-partiel-assurance-vie-imposition">rachat partiel et son imposition</a> ; pour
          mettre en place un revenu régulier,{" "}
          <a href="/guide/rachats-programmes-assurance-vie-retraite">les rachats programmés</a>. Mis à jour le 22
          décembre 2026.
        </p>
      </>

      <div>
        <h2 id="mecanique">Seuls les gains sont taxés</h2>
        <p>
          Chaque retrait contient du capital et des gains, dans la même proportion que le contrat au moment du
          rachat. L'impôt ne porte que sur les gains. La formule : part de gains = rachat − (primes non
          remboursées × rachat ÷ valeur du contrat). Un contrat de 200 000 € contenant 120 000 € de primes est
          composé à 40 % de gains : un rachat de 30 000 € contient donc 12 000 € de gains, et 18 000 € de capital
          non taxé.
        </p>
        <p>
          Après huit ans, le calcul se fait en trois temps. On retire d'abord des gains un abattement annuel de
          4 600 € pour une personne seule, 9 200 € pour un couple soumis à imposition commune. Le reste est imposé
          à 7,5 % si les primes nettes n'excèdent pas 150 000 €. Enfin, des prélèvements sociaux de 17,2 %
          s'appliquent à toute la part de gains (selon nos sources, à vérifier, la hausse à 18,6 % de 2026 ne vise
          pas l'assurance-vie). Ces règles figurent dans l'article 125-0 A du Code général des impôts et dans la
          doctrine fiscale citée sur notre page consacrée au{" "}
          <a href="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente">régime après huit ans</a>.
        </p>
      </div>

      <div>
        <h2 id="cas-chiffres">Cinq rachats chiffrés</h2>
        <p>
          Les cas sont fictifs. Nous supposons des primes versées après le 27 septembre 2017 et des gains qui n'ont
          pas encore supporté les prélèvements sociaux (unités de compte).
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
          Le coût effectif va de 5 % à 12 % du montant retiré, très en dessous du prélèvement forfaitaire de 31,4 %
          (12,8 % plus 18,6 %) appliqué aux gains d'un compte-titres ordinaire. La part de gains et l'âge du
          contrat pèsent plus que le montant.
        </p>
        <p>
          Dans les petits rachats (cas 4 et 5), l'abattement fait disparaître l'impôt sur le revenu : il ne reste
          que les prélèvements sociaux. C'est pour cela que des retraits réguliers coûtent souvent moins cher qu'un
          gros retrait. Pour fixer leur montant, lisez{" "}
          <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois de son capital
          retraite</a>.
        </p>
      </div>

      <div>
        <h2 id="abattement">L'abattement annuel : jusqu'à 345 € d'impôt évité</h2>
        <p>
          L'abattement de 4 600 € vaut par personne et par an, et il ne se reporte pas. Un retraité qui ne rachète
          rien pendant dix ans perd dix abattements. Au taux de 7,5 %, chacun vaut jusqu'à 345 € d'impôt évité
          (690 € pour un couple), soit 3 450 € sur dix ans (6 900 € pour un couple). Pour atteindre ce chiffre, il
          faut avoir assez de gains à racheter dans l'année. Le mieux est donc d'utiliser l'abattement chaque
          année, même en partie, quitte à replacer sur le même contrat ou un autre ce dont vous n'avez pas besoin.
        </p>
        <p>
          Ce « rachat puis reversement » transforme des gains en capital, qui ne sera plus imposé lors des retraits
          futurs. L'opération n'a d'intérêt que si les frais sur versement sont nuls, et elle a un prix immédiat :
          les prélèvements sociaux restent dus sur les gains retirés. Après 70 ans, méfiance : la somme reversée
          est une nouvelle prime, soumise au régime successoral moins favorable de l'article 757 B du CGI. Faites
          le calcul avec l'état de votre contrat avant de vous lancer.
        </p>
      </div>

      <div>
        <h2 id="huit-ans">Avant huit ans, un rachat coûte plus cher</h2>
        <p>
          Avant huit ans, il n'y a ni abattement ni taux réduit. Les gains sont imposés au prélèvement forfaitaire
          unique de 12,8 % (ou, sur option, au barème), plus 17,2 % de prélèvements sociaux. Notre cas 3 coûte
          3 600 € contre 2 619 € à huit ans, soit 981 € de plus pour le même retrait. Un contrat ouvert en 2020
          atteint ses huit ans en 2028. Si le besoin est urgent, regardez d'abord ce que vous pouvez prendre sur un
          livret ou un PEA.
        </p>
        <p>
          L'ancienneté se compte depuis la date d'ouverture. On ne peut transférer un contrat en gardant cette date
          qu'au sein du même assureur ; changer d'assureur oblige à racheter et à repartir de zéro. Tout est
          expliqué dans{" "}
          <a href="/guide/transferer-assurance-vie-sans-perdre-anteriorite">transférer son assurance-vie sans
          perdre l'antériorité</a> et dans{" "}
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
          Exemple fictif : une personne seule retire 40 000 € d'un contrat de 300 000 €, dont 200 000 € de primes. Le
          rachat contient 13 333 € de gains. La fraction rattachée aux 150 000 € de primes est de 75 %, soit
          10 000 €, taxée à 7,5 % après abattement de 4 600 € (405 €). Les 3 333 € restants sont taxés à 12,8 %
          (427 €). L'impôt sur le revenu atteint environ 832 €, auxquels s'ajoutent 2 293 € de prélèvements
          sociaux : environ 3 125 € au total, soit 7,8 % du rachat. C'est votre assureur qui fait ce calcul au
          moment du rachat, en tant qu'établissement payeur ; demandez-lui le chiffre exact. Pour les fortes
          sommes, notre page{" "}
          <a href="/guide/investir-200000-euros-pour-la-retraite">investir 200 000 € pour la retraite</a>{" "}
          propose une répartition entre plusieurs placements.
        </p>
      </div>

      <div>
        <h2 id="fonds-euros">Fonds en euros et unités de compte : ce qui change au rachat</h2>
        <p>
          Les gains du fonds en euros supportent les prélèvements sociaux chaque année, quand ils sont inscrits au
          contrat. Au rachat, il ne reste que l'impôt sur le revenu. Les gains des unités de compte, eux, ne sont
          taxés qu'au rachat. Un contrat surtout investi en fonds en euros coûte donc moins cher à la sortie que
          ne l'indiquent nos tableaux.
        </p>
        <p>
          En revanche, la part de gains se calcule sur l'ensemble du contrat, quel que soit le support vendu. Céder
          des unités de compte en moins-value pour financer un rachat ne réduit pas l'impôt, et fige la perte.
        </p>
        <p>
          Quel support vendre ? Une règle prudente consiste à garder en fonds en euros, à l'approche de la retraite,
          de quoi couvrir deux à cinq ans de retraits. Vous n'avez alors pas à vendre d'unités de compte pendant
          une baisse. Voyez{" "}
          <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : que faire</a> et{" "}
          <a href="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif">sécuriser son capital avant la
          retraite</a>.
        </p>
      </div>

      <div>
        <h2 id="profils">Trois profils de retraités</h2>
        <Table
          head={["Profil fictif", "Besoin", "Contrat", "Stratégie", "Coût estimé"]}
          rows={[
            ["Solange, 66 ans, seule", "600 € par mois (7 200 €/an)", "120 000 €, 90 000 € de primes, ouvert depuis 12 ans", "Rachats programmés, fonds en euros d'abord", "Gains annuels de 1 800 €, sous l'abattement : environ 310 € de prélèvements sociaux par an (4,3 %)"],
            ["Jacques et Monique, 64 ans", "1 000 € par mois (12 000 €/an)", "250 000 €, 150 000 € de primes, ouvert depuis 15 ans", "Rachat annuel de 12 000 €, abattement de 9 200 €", "Environ 826 € par an (6,9 %), aucun impôt sur le revenu"],
            ["Bernard, 63 ans, seul", "Rachat ponctuel de 40 000 € (travaux)", "300 000 €, 200 000 € de primes, ouvert depuis 9 ans", "Fractionner sur deux années civiles", "Environ 3 125 € en une fois ; fractionner double l'abattement utilisé"],
          ]}
        />
        <p>
          Nous supposons que le contrat ne prend pas de frais de rachat, ce qui est la règle, et que vous restez au
          prélèvement à taux fixe : votre TMI ne joue alors aucun rôle. Elle compte si vous optez pour le barème,
          ce qui est possible mais rarement avantageux. Pour la transmission, lisez{" "}
          <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">assurance-vie après 70 ans</a>.
        </p>
      </div>

      <div>
        <h2 id="ordre">Assurance-vie, PER, PEA : que vider en premier ?</h2>
        <p>
          Tout dépend de votre TMI et des abattements qu'il vous reste. En règle générale, nous commençons par ce
          qui ne coûte presque rien : les retraits d'assurance-vie sous l'abattement et les retraits de PEA après
          cinq ans, qui ne supportent que des prélèvements sociaux. Vient ensuite le choix entre le PER, taxé à la
          sortie, et les rachats d'assurance-vie au-delà de l'abattement. La grille complète est dans notre guide
          sur l'{" "}
          <a href="/guide/ordre-de-decaissement-retraite">ordre de décaissement</a> et la page{" "}
          <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>. Si vous
          en êtes encore à épargner, lisez plutôt{" "}
          <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>.
        </p>
      </div>

      <div>
        <h2 id="actualite">Actualité 2026</h2>
        <p>
          Les prélèvements sociaux sur les revenus du capital sont passés à 18,6 % en 2026. Selon nos sources,
          l'assurance-vie y échappe et reste à 17,2 %, ce qui creuse l'écart en sa faveur face au PER, au PEA et au
          compte-titres. Par ailleurs, l'idée de taxer davantage l'assurance-vie revient dans les débats
          budgétaires ; notre page sur les{" "}
          <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">risques fiscaux et
          réglementaires</a> en fait le point. Avant un rachat, vérifiez sur impots.gouv.fr ou
          service-public.gouv.fr le taux des prélèvements sociaux, les abattements et le seuil de 150 000 € de
          primes.
        </p>
      </div>

      <div>
        <h2 id="conclusion">Ce qu'il faut retenir</h2>
        <p>
          Après huit ans, un rachat coûte entre 5 % et 9 % du montant retiré dans nos cas, surtout en prélèvements
          sociaux. Si votre contrat a dépassé cet âge, des rachats réguliers calés sur l'abattement valent mieux
          qu'un retrait massif. Avant de signer l'ordre, demandez à votre assureur de chiffrer le rachat et gardez
          sa simulation.
        </p>
        <p>
          Pour construire votre calendrier de retraits, <a href="/bilan-retraite">réservez un rendez-vous gratuit de
          quinze minutes</a> avec vos relevés de contrats et votre dernier avis d'imposition. Si votre contrat vous
          paraît chargé en frais, lisez aussi <a href="/guide/pourquoi-votre-assurance-vie-rapporte-peu">pourquoi
          votre assurance-vie rapporte peu</a>.
        </p>
      </div>
    </Article>
  );
}
