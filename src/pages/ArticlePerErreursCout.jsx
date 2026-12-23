import Article, { Table } from "../components/ArticleKit.jsx";
import { FAQ } from "../lib/articles-comp-faq-per.js";

const toc = [
  ["erreur-tmi", "Erreur n° 1 : verser quand la déduction ne paie pas"],
  ["erreur-sortie", "Erreur n° 2 : tout sortir en capital la même année"],
  ["erreur-case", "Erreur n° 3 : la case 6NS et le choix déduire ou non"],
  ["erreur-frais", "Erreur n° 4 : garder un contrat aux frais cumulés élevés"],
  ["erreur-plafond", "Erreur n° 5 : ignorer plafonds reportables et âge de 70 ans"],
  ["erreur-deblocage", "Erreur n° 6 : bloquer ce qui servira avant la retraite"],
  ["erreur-transmission", "Erreur n° 7 : oublier la clause bénéficiaire"],
  ["profils", "Trois retraités, trois bilans"],
  ["actualite", "Ce qui change en 2026"],
];

export default function ArticlePerErreursCout() {
  return (
    <Article
      h1="PER : les 7 erreurs qui coûtent cher, chiffrées sur trois profils de retraités"
      toc={toc}
      faq={FAQ}
      ctaTitle="Votre PER a-t-il déjà coûté trop cher ? Faisons le calcul ensemble."
      resume={
        <p>
          <strong>L'essentiel :</strong> un PER se rate rarement à l'ouverture, il se rate à la sortie ou par
          inertie. Sept erreurs reviennent dans nos rendez-vous : verser avec une TMI trop basse, tout sortir
          en une fois, mal choisir entre déduire et ne pas déduire, garder des frais cumulés élevés, négliger
          plafonds reportables et âge de 70 ans, bloquer de l'argent dont on aura besoin, oublier la clause
          bénéficiaire. Dans notre cas chiffré, une sortie unique de 100 000 € de versements déduits coûte
          environ 32 100 € d'impôt contre environ 11 800 € étalée sur dix ans, soit plus de 20 000 € d'écart
          pour la même épargne. Les chiffres sont des exemples fictifs aux barèmes 2026, à revérifier.
        </p>
      }
    >
      <>
        <p>
          Vous avez un PER, vous en envisagez un, ou votre départ à la retraite approche et la question de la
          sortie se pose. Le contrat vous a été présenté comme « fiscalement avantageux », et il l'est parfois.
          Mais un avantage fiscal est un calcul, pas une propriété du produit : il dépend de la tranche
          marginale d'imposition (TMI) à l'entrée, de celle à la sortie, des frais, et du mode de sortie. Les
          erreurs naissent de là. Elles ne sont pas spectaculaires, elles sont silencieuses, et elles se
          chiffrent en milliers d'euros.
        </p>
        <p>
          Cet article ne reprend pas notre{" "}
          <a href="/guide/quel-est-le-meilleur-per">guide d'achat pour choisir son PER</a> : il part du principe
          que le contrat existe et regarde ce qui peut mal tourner. Pour la mécanique générale de la sortie,
          voyez la <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a> ; ici, nous chiffrons
          les mauvaises décisions. Contenu mis à jour le 22 décembre 2026.
        </p>
      </>

      <div>
        <h2 id="erreur-tmi">Erreur n° 1 : verser quand la déduction ne paie pas</h2>
        <p>
          Le PER est un report d'impôt : vous déduisez aujourd'hui, vous êtes imposé demain sur le capital
          retiré, au barème de l'impôt sur le revenu pour la part correspondant aux versements déduits. L'écart
          entre votre TMI d'entrée et votre TMI de sortie est le seul gain réel. Si elle est identique, vous
          avez décalé l'impôt sans l'alléger, et le PER vous a coûté de la liquidité. Si elle est plus élevée
          à la sortie, vous avez perdu.
        </p>
        <Table
          head={["Versement de 5 000 €", "TMI à l'entrée", "TMI à la sortie", "Économie d'impôt", "Impôt à la sortie", "Solde"]}
          rows={[
            ["Cas A", "11 %", "11 %", "550 €", "550 €", "0 €"],
            ["Cas B", "11 %", "30 %", "550 €", "1 500 €", "− 950 €"],
            ["Cas C", "30 %", "11 %", "1 500 €", "550 €", "+ 950 €"],
            ["Cas D", "41 %", "30 %", "2 050 €", "1 500 €", "+ 550 €"],
          ]}
        />
        <p>
          Le tableau ignore le rendement du capital, identique dans les deux mondes, et l'effet de placement de
          l'économie d'impôt, qui joue en faveur du PER dans les cas A, C et D. Le cas B est celui du jeune
          retraité qui, après une carrière modeste, hérite ou perçoit un loyer et se retrouve en tranche à
          30 % : il avait déduit à 11 %. Retenez la règle de bon sens : en dessous de 30 % de TMI, un PER doit
          se justifier autrement que par la déduction, par un abondement de l'employeur, par la rente, ou par
          un objectif de discipline d'épargne. Dans tous les autres cas, comparez avec l'
          <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">assurance-vie selon l'âge et la TMI</a> et
          avec le <a href="/guide/pea-ou-per-pour-la-retraite">PEA</a> avant de signer.
        </p>
        <p>
          Les barèmes évoluent. À titre indicatif, nous utilisons dans cet article le barème applicable aux
          revenus 2025 imposés en 2026 : 0 % jusqu'à 11 600 €, 11 % jusqu'à 29 579 €, 30 % jusqu'à 84 577 €, 41 %
          jusqu'à 181 917 €, 45 % au-delà, par part de quotient familial. Ces seuils sont à vérifier sur
          impots.gouv.fr avant de calculer votre propre cas.
        </p>
      </div>

      <div>
        <h2 id="erreur-sortie">Erreur n° 2 : tout sortir en capital la même année</h2>
        <p>
          C'est l'erreur la plus chère parce qu'elle semble innocente : à la retraite, on veut « récupérer son
          argent ». Or le capital d'un PER ne se compose pas d'un seul bloc fiscal. La part qui correspond aux
          versements déduits est ajoutée à vos autres revenus et imposée au barème, sans l'abattement de 10 %
          des pensions. La part qui correspond aux gains est soumise au prélèvement forfaitaire unique, soit
          12,8 % d'impôt plus 18,6 % de prélèvements sociaux selon nos hypothèses 2026 (taux à vérifier). Une
          sortie unique empile la première part sur une seule année et franchit donc les tranches.
        </p>
        <p>
          Prenons un retraité célibataire, une part, qui perçoit 20 000 € de revenus imposables par an. Son PER
          contient 140 000 € : 100 000 € de versements déduits et 40 000 € de gains. Les gains coûtent 12 560 €
          quel que soit le calendrier (31,4 % de 40 000 €). L'impôt sur la part des versements dépend, lui, du
          rythme de sortie.
        </p>
        <Table
          head={["Calendrier de sortie", "Versements déduits ajoutés par an", "Impôt sur les versements", "Gains (PFU + prélèvements)", "Total prélevé"]}
          rows={[
            ["En une fois", "100 000 €", "32 077 €", "12 560 €", "44 637 €"],
            ["Sur 2 ans", "50 000 €", "26 360 €", "12 560 €", "38 920 €"],
            ["Sur 5 ans", "20 000 €", "20 900 €", "12 560 €", "33 460 €"],
            ["Sur 10 ans", "10 000 €", "11 800 €", "12 560 €", "24 360 €"],
          ]}
        />
        <p>
          L'écart entre la première et la dernière ligne dépasse 20 000 €, pour un capital identique. Il
          reflète la progressivité du barème : dix retraits de 10 000 € se placent presque entièrement dans la
          tranche à 11 %, alors qu'un retrait unique de 100 000 € monte jusqu'à la tranche à 41 %. Ce calcul
          simplifié ignore la décote, le quotient familial et les effets de seuil sur la CSG des retraités et
          sur certaines aides, qui jouent dans le même sens : lisser est le plus souvent préférable. Il
          suppose aussi que les gains sortent au prorata des versements dans chaque retrait, ce que prévoit la
          règle de calcul des fractions de capital.
        </p>
        <p>
          Deux points pratiques. D'abord, votre contrat doit autoriser le capital fractionné : c'est un critère
          de choix que nous exigeons avant toute ouverture, comme le détaille notre guide pour{" "}
          <a href="/guide/liquider-son-per-a-la-retraite-demarche">liquider son PER à la retraite</a>. Ensuite,
          le choix entre capital, rente et mixte se prend à la liquidation, pas avant, et il est préférable de
          ne pas le trancher à 40 ans. La rente, elle, est imposée comme une pension (abattement de 10 % sur la
          part issue de versements déduits) : elle limite l'impôt mais ferme l'accès au capital.
        </p>
      </div>

      <div>
        <h2 id="erreur-case">Erreur n° 3 : la case 6NS et le choix déduire ou non</h2>
        <p>
          Vous pouvez renoncer à déduire un versement, mais cela ne se décide pas sur la déclaration de revenus : l'option se déclare au gestionnaire du plan, au plus tard au moment de chaque versement (service-public.gouv.fr, fiche F34982), et elle est irrévocable. La case 6NS sert à l'inverse à reporter les versements que vous déduisez. En contrepartie, le capital correspondant sera exonéré à la sortie,
          seuls les gains restant taxés. Pour un contribuable à 11 % de TMI qui sait qu'il sera imposé plus
          fortement à la retraite, ce peut être un choix cohérent. Pour un contribuable à 41 %, c'est souvent une erreur coûteuse : il abandonne 41 % d'économie immédiate pour éviter une taxation future qui sera
          probablement plus faible.
        </p>
        <p>
          L'erreur inverse existe aussi : déduire par défaut, parce que c'est le régime appliqué quand on ne demande rien, sans avoir regardé sa tranche réelle. Le choix doit être documenté et conservé. Pour la procédure,
          lisez <a href="/guide/declarer-versements-per-impots-case-6ns">déclarer ses versements PER, case 6NS</a>.
          Un point mal connu : c'est à vous de pouvoir prouver, à la sortie, qu'un versement n'a pas été déduit. Gardez le justificatif de l'option, la déclaration de l'année du versement et le relevé de compte.
        </p>
      </div>

      <div>
        <h2 id="erreur-frais">Erreur n° 4 : garder un contrat aux frais cumulés élevés</h2>
        <p>
          Les frais de gestion affichés ne disent pas tout : il faut y ajouter les frais d'entrée, les frais
          des supports et les frais d'arbitrage. Nos ordres de grandeur (à vérifier contrat par contrat) : de 0,5 à
          0,6 % de gestion par an et 0,2 à 0,4 % de frais de supports pour un contrat en ligne investi en ETF,
          contre 0,6 à 1,0 % de gestion, 1 à 3 % à l'entrée et 1,5 à 2,2 % de frais de supports pour un contrat
          de réseau traditionnel. Sur dix ans, la différence se compte en points de capital. Sur 100 000 €,
          un écart de 1,5 point par an représente environ 1 500 € la première année, et il se cumule avec
          les années suivantes.
        </p>
        <p>
          Le correctif est le transfert, gratuit après cinq ans de détention du plan, plafonné à 1 % avant, avec
          conservation de la date d'ouverture. Le coût réel d'un PER est détaillé dans{" "}
          <a href="/guide/combien-coute-un-per">combien coûte un PER</a> et le transfert dans{" "}
          <a href="/guide/transferer-son-per-frais-demarche">transférer son PER</a>. À 55 ou 60 ans, avec dix
          ans devant vous, un transfert bien conduit peut être l'une des décisions les plus utiles de votre dossier retraite : à supports comparables, l'économie de frais ne dépend pas d'une hypothèse de marché.
        </p>
      </div>

      <div>
        <h2 id="erreur-plafond">Erreur n° 5 : ignorer plafonds reportables et âge de 70 ans</h2>
        <p>
          Le plafond de déduction est de 10 % de vos revenus d'activité de l'année précédente, plafonné à huit
          fois le plafond annuel de la sécurité sociale (PASS), avec un minimum de 10 % du PASS. Avec un PASS
          2025 de 47 100 €, le plancher pour les versements de 2026 est de 4 710 € et le maximum de 37 680 € pour un salarié (la fiche de service-public.gouv.fr affiche 38 448 €, montant calculé sur le PASS 2026 ; le chiffre qui vous concerne est celui de votre avis d'impôt). Les plafonds non utilisés se reportent trois ans pour 2023 à 2025, et cinq ans à partir de
          celui de 2026. Deux erreurs en découlent : laisser expirer un plafond reportable sans l'avoir
          regardé, et continuer à verser après 70 ans en pensant déduire alors que, depuis le 1er janvier 2026,
          les versements après 70 ans ne sont plus déductibles (service-public.gouv.fr, fiche F34982).
        </p>
        <p>
          Le plafond figure sur votre avis d'impôt ; notre page sur le{" "}
          <a href="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER avant le 31 décembre 2026</a>{" "}
          reprend le calcul. À la veille du 31 décembre, un versement précipité sans vérification du plafond
          ni du produit est l'archétype de l'erreur de décembre : un contrat choisi en vingt minutes pour
          une économie d'impôt, et gardé vingt ans.
        </p>
      </div>

      <div>
        <h2 id="erreur-deblocage">Erreur n° 6 : bloquer ce qui servira avant la retraite</h2>
        <p>
          Le PER est bloqué jusqu'à la liquidation de la pension, sauf cas légaux : acquisition de la résidence principale, décès du conjoint ou partenaire de Pacs, invalidité, affection grave d'un enfant à charge, surendettement, expiration des droits au
          chômage, cessation d'activité non salariée après liquidation judiciaire. Tout autre besoin, une
          rénovation, un coup dur familial, un projet, ne permet pas de sortir. Le piège classique concerne les
          retraités de 62 ou 63 ans qui ont mis 80 % de leur épargne financière dans un PER, puis découvrent
          une dépense importante : ils n'ont plus de liquidités et doivent liquider le PER dans la tranche
          d'imposition la plus défavorable.
        </p>
        <p>
          Une règle de prudence que nous appliquons : un PER ne devrait pas dépasser la part de votre épargne
          dont vous n'aurez pas besoin avant la retraite, après constitution d'une épargne de précaution
          équivalente à plusieurs mois de dépenses. Les règles de{" "}
          <a href="/guide/deblocage-anticipe-per">déblocage anticipé</a> sont à connaître avant, pas après.
          L'
          <a href="/guide/ordre-de-decaissement-retraite">ordre de décaissement</a> entre PER, assurance-vie
          et PEA est lui aussi une décision qui se prépare plusieurs années avant le départ.
        </p>
      </div>

      <div>
        <h2 id="erreur-transmission">Erreur n° 7 : oublier la clause bénéficiaire</h2>
        <p>
          Si le titulaire décède avant la liquidation, un PER assurantiel est versé aux bénéficiaires désignés, avec une fiscalité proche de l'assurance-vie, mais c'est l'âge au décès qui compte, et non l'âge aux versements. Décès avant 70 ans : abattement de 152 500 € par bénéficiaire (article 990 I du CGI), puis 20 % jusqu'à 700 000 € et 31,25 % au-delà. Décès à partir de 70 ans : les sommes, gains compris, sont soumises aux droits de succession après un abattement global de 30 500 € (article 757 B).
          Une clause « mon conjoint, à défaut mes enfants » ne dit rien de la répartition, des enfants
          prédécédés ni des petits-enfants. Un PER bancaire, lui, entre dans la succession, sans ce régime.
        </p>
        <p>
          L'erreur la plus fréquente est de ne jamais relire la clause d'un contrat ouvert il y a des années, alors que la famille a changé. Sur ce sujet, notre guide sur la{" "}
          <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">clause bénéficiaire</a> donne
          la méthode ; et pour une transmission en couple, voir{" "}
          <a href="/guide/epargne-retraite-en-couple-et-transmission">épargne retraite en couple et transmission</a>.
        </p>
      </div>

      <div>
        <h2 id="profils">Trois retraités, trois bilans</h2>
        <p>
          Pour montrer l'effet cumulé, voici trois profils fictifs. Ils ne sont pas des recommandations : ils
          illustrent comment les erreurs s'additionnent.
        </p>
        <Table
          head={["Profil", "Situation", "Erreur principale", "Surcoût estimé", "Correctif"]}
          rows={[
            ["Marie, 63 ans", "PER de 140 000 € (100 000 € déduits), revenus imposables de 20 000 €", "Sortie en une fois", "environ 20 300 € par rapport à une sortie sur 10 ans", "Fractionner sur 5 à 10 ans, vérifier la clause de fractionnement"],
            ["Jean, 58 ans", "TMI de 11 %, a versé 5 000 € par an pendant 8 ans, hérite et passe à 30 %", "Déduction à 11 %, sortie à 30 %", "950 € par tranche de 5 000 € versée, soit environ 7 600 € sur 8 versements", "Étaler les sorties pour retomber à 11 % ; cesser de verser tant que la TMI est basse"],
            ["Sylvie, 66 ans", "PER ouvert en réseau il y a 6 ans, 90 000 €, frais cumulés de 2,5 % par an", "Frais élevés", "environ 1 350 € par an par rapport à un contrat à 1 % de frais cumulés", "Transférer, gratuit après cinq ans"],
          ]}
        />
        <p>
          Les surcoûts sont des ordres de grandeur d'un calcul simplifié, présentés pour fixer les idées. Votre
          cas se chiffre avec votre avis d'imposition, votre relevé PER et les conditions générales du contrat.
        </p>
      </div>

      <div>
        <h2 id="actualite">Ce qui change en 2026</h2>
        <p>
          Trois points d'actualité pèsent sur la décision. D'abord, la loi de finances pour 2026 a modifié le
          régime de déduction des versements au-delà de 70 ans et la durée de report des plafonds, comme nous
          le résumons ci-dessus. Ensuite, le taux des prélèvements sociaux sur les revenus du capital a été relevé à 18,6 % en 2026, avec notamment une exception pour l'assurance-vie qui reste à 17,2 % (service-public.gouv.fr, fiche F2329) : cela alourdit légèrement la sortie d'un PER par rapport à une assurance-vie. Enfin, les
          débats récurrents sur les plafonds et les niches fiscales rappellent que l'avantage d'aujourd'hui
          n'est pas garanti : le PER vaut surtout par ce qu'il permet de faire de l'argent après la retraite,
          pas par la promesse d'une niche. Pour comparer les enveloppes selon votre profil, voir notre guide
          sur la <a href="/guide/meilleure-enveloppe-retraite">meilleure enveloppe pour la retraite</a>.
        </p>
        <p>
          Points à vérifier avant toute décision : barème de l'impôt sur le revenu 2026, taux de prélèvements
          sociaux sur les gains de PER, durée de report des plafonds, régime de déduction après 70 ans. Nous
          les avons relus sur nos sources internes de novembre 2026, mais seul un texte officiel du jour fait
          foi.
        </p>
      </div>

      <div>
        <h2 id="conclusion">Ce qu'il faut retenir</h2>
        <p>
          <strong>Retenir.</strong> Un PER n'est avantageux que si l'écart de TMI entre l'entrée et la sortie
          est positif, et si la sortie est lissée. <strong>Réfléchir.</strong> Chiffrez avant de verser :
          TMI d'entrée, TMI de sortie probable, frais cumulés, besoin de liquidités. <strong>Réagir.</strong>
          Si un contrat existe déjà, vérifiez le fractionnement, la clause et les frais, et transférez si
          l'écart se compte en points. <strong>Répondre.</strong> Les erreurs de cet article coûtent plus
          cher que n'importe quel frais de gestion : elles se corrigent, mais plus tôt vaut mieux.
        </p>
        <p>
          Si vous souhaitez un chiffrage sur votre situation (avis d'imposition, relevé PER, projet de
          départ), nous vous proposons un échange de quinze minutes, gratuit et sans engagement : prenez{" "}
          <a href="/bilan-retraite">rendez-vous pour un bilan retraite</a>. Vous pouvez aussi commencer par le{" "}
          <a href="/simulateur-retraite">simulateur retraite</a> pour situer l'écart à financer, ou relire
          l'<a href="/guide/faut-il-ouvrir-un-per">arbitrage « faut-il ouvrir un PER »</a>.
        </p>
      </div>
    </Article>
  );
}
