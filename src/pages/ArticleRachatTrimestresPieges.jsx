import Article, { Table } from "../components/ArticleKit.jsx";
import { FAQ } from "../lib/articles-comp-faq-rachat.js";

const toc = [
  ["rentabilite", "Combien de temps pour être remboursé ?"],
  ["piege-inutile", "Piège n° 1 : racheter ce que vous obtiendrez gratuitement"],
  ["piege-option", "Piège n° 2 : taux seul ou taux et durée"],
  ["piege-carriere-longue", "Piège n° 3 : le rachat ne rapproche pas toujours le départ"],
  ["piege-age", "Piège n° 4 : racheter trop tard"],
  ["piege-demande", "Piège n° 5 : les délais, le rejet implicite et le calendrier"],
  ["piege-fiscal", "Piège n° 6 : la déduction fiscale mal calculée"],
  ["alternatives", "Rachat, année de travail en plus ou PER : le comparatif chiffré"],
  ["profils", "Trois profils de futurs retraités"],
  ["actualite", "Actualité 2026"],
];

export default function ArticleRachatTrimestresPieges() {
  return (
    <Article
      h1="Rachat de trimestres : les 6 pièges qui font perdre des milliers d'euros (cas chiffrés)"
      toc={toc}
      faq={FAQ}
      ctaTitle="Votre rachat de trimestres est-il rentable ? Vérifions avant de payer."
      resume={
        <p>
          <strong>L'essentiel :</strong> un rachat de trimestres n'est pas un placement, c'est l'achat d'une
          pension plus haute, remboursée sur vingt ans ou plus. Avec les hypothèses fictives de cet article
          (4 trimestres pour 20 000 €, pension de base de 1 200 € par mois), la pension augmente de 720 € par an
          si la décote est effacée : il faut alors 28 ans pour amortir le prix brut, environ 20 ans avec la déduction fiscale à 30 % de TMI, hors effet éventuel sur la retraite complémentaire. Six pièges coûtent cher : racheter ce que l'on obtient gratuitement
          à 67 ans, se tromper d'option, croire que le rachat avance un départ en carrière longue, racheter
          trop tard, manquer le délai de réponse, mal calculer la déduction. Le prix réel vient toujours du
          simulateur officiel.
        </p>
      }
    >
      <>
        <p>
          Vous avez reçu votre relevé de carrière, il manque des trimestres, et on vous a conseillé de les
          racheter « pour partir à taux plein ». Le conseil n'est pas faux, il est incomplet. Un rachat de
          trimestres coûte plusieurs milliers d'euros par trimestre selon l'âge et le
          revenu, et ne se rembourse que sur la durée de votre retraite, à condition d'en jouir longtemps. Selon les situations, il peut être inutile, mal dimensionné ou mal choisi.
        </p>
        <p>
          Notre guide{" "}
          <a href="/guide/combien-coute-rachat-trimestres-retraite">combien coûte le rachat de trimestres</a>{" "}
          explique la décision et le prix. Cet article va plus loin sur les erreurs : il calcule le délai de
          remboursement, compare avec d'autres leviers et montre ce qui coûte réellement. Pour la mécanique du
          départ, voyez aussi <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ et
          durée d'assurance</a>. Mis à jour le 22 décembre 2026 ; les chiffres officiels sont à confirmer sur
          lassuranceretraite.fr.
        </p>
      </>

      <div>
        <h2 id="rentabilite">Combien de temps pour être remboursé ?</h2>
        <p>
          Chaque trimestre manquant par rapport à la durée requise entraîne une décote de 1,25 % de la pension de
          base du régime général (0,625 point sur le taux de 50 %, nombre plafonné à 20 trimestres). Un trimestre racheté efface donc 1,25 % de décote, à condition
          qu'il y ait une décote à effacer. Les trimestres supplémentaires au-delà de la durée requise ne
          donnent aucune majoration par eux-mêmes.
        </p>
        <p>
          Cas chiffré fictif : pension de base de 1 200 € par mois à taux plein, quatre trimestres rachetés
          pour 20 000 € (le vrai prix vient du simulateur officiel). Quatre trimestres effacés valent 5 % de
          pension, soit 60 € par mois ou 720 € par an, revalorisés avec l'inflation.
        </p>
        <Table
          head={["Hypothèse", "Coût net du rachat", "Gain annuel de pension", "Années pour amortir"]}
          rows={[
            ["Sans déduction fiscale", "20 000 €", "720 €", "environ 27,8 ans"],
            ["Déduction à 11 % (économie de 1 980 €)", "18 020 €", "720 €", "environ 25 ans"],
            ["Déduction à 30 % (économie de 5 400 €)", "14 600 €", "720 €", "environ 20,3 ans"],
            ["Déduction à 41 % (économie de 7 380 €)", "12 620 €", "720 €", "environ 17,5 ans"],
          ]}
        />
        <p>
          L'économie fiscale est calculée selon la règle de la doctrine : le rachat d'un salarié se déduit de la
          rémunération brute, avant l'abattement forfaitaire de 10 %, soit environ 90 % du versement multiplié
          par la TMI. La pension supplémentaire est elle aussi imposable, ce qui rallonge les durées. À l'inverse, si le rachat vous donne le taux plein au régime de base, la minoration de la retraite Agirc-Arrco liée aux trimestres manquants disparaît aussi : ce gain, non compté ici, peut les raccourcir nettement. À
          63 ans, avec une espérance de vie moyenne qui dépasse 20 ans, le rachat est un placement à rendement
          modeste : il gagne si vous vivez longtemps, il perd si vous ne vivez pas assez. C'est une assurance
          longévité, non un produit de rendement, et c'est précisément pourquoi il ne faut pas le choisir
          par défaut.
        </p>
      </div>

      <div>
        <h2 id="piege-inutile">Piège n° 1 : racheter ce que vous obtiendrez gratuitement</h2>
        <p>
          À 67 ans, la décote est annulée automatiquement dans le régime général : vous touchez le taux plein
          quelle que soit votre durée d'assurance. Si vous pouvez attendre cet âge, le rachat n'apporte rien sur
          la décote. De même, si vous atteignez la durée requise avant l'âge de départ souhaité (par exemple
          parce que vous cotisez jusqu'à 64 ans), les trimestres rachetés sont superflus : ils n'ouvrent pas
          de surcote. Le piège se rencontre chez les personnes qui rachètent « pour être tranquilles » alors
          que leur relevé de carrière n'a que deux trimestres de retard à cet âge.
        </p>
        <p>
          La première vérification est donc de lire son relevé : <a href="/guide/verifier-releve-de-carriere-retraite">vérifier
          son relevé de carrière</a>. Une partie des « trimestres manquants » peut se récupérer gratuitement,
          par un justificatif de salaire, une validation de périodes de chômage ou de maternité (voir{" "}
          <a href="/guide/majoration-pension-enfants-trimestres-maternite">la majoration pour enfants</a>). Notre
          page <a href="/guide/reconstitution-de-carriere-demande-justificatifs">reconstitution de carrière</a> détaille les
          démarches. Racheter ce que la loi vous accorde déjà est l'erreur la plus coûteuse, car elle est
          irréversible.
        </p>
      </div>

      <div>
        <h2 id="piege-option">Piège n° 2 : taux seul ou taux et durée</h2>
        <p>
          Le rachat des années d'études supérieures ou des années incomplètes se demande selon deux options :
          « taux seul » (les trimestres comptent pour calculer le taux de la pension, donc effacer la décote)
          ou « taux et durée » (ils comptent aussi pour la durée d'assurance utilisée dans le coefficient de
          proratisation). Le second est plus cher. Si le taux plein est déjà atteint ou si vous partez à 67 ans,
          l'option durée ne sert à rien ; si votre pension est proratisée (carrière courte), elle peut au
          contraire être décisive. Les barèmes de prix par option et par âge figurent dans le simulateur de
          l'Assurance retraite : demandez les deux devis et comparez le surcoût à l'écart de pension.
        </p>
        <p>
          La démarche, l'option de déduction et les justificatifs sont expliqués dans notre guide sur le{" "}
          <a href="/guide/racheter-des-trimestres-demarche-option-deduction">rachat de trimestres : démarche et
          option déduction</a>. Les périodes rachetables sont limitées : douze trimestres au plus au total pour
          les années d'études et incomplètes, et un maximum de quatre trimestres par année civile rachetée
          (fiche officielle F32743).
        </p>
      </div>

      <div>
        <h2 id="piege-carriere-longue">Piège n° 3 : le rachat ne rapproche pas toujours le départ</h2>
        <p>
          Beaucoup de gens rachètent pour partir plus tôt. Mais les trimestres rachetés au titre des études ou
          des années incomplètes ne sont pas retenus comme trimestres cotisés pour la retraite anticipée pour
          carrière longue, pour les versements demandés depuis le 13 octobre 2008 selon la circulaire de la
          Cnav citée dans nos fiches (à vérifier). Un assuré qui espère passer à un départ à 60 ou 62 ans grâce à
          un rachat peut donc découvrir que sa durée « cotisée » est insuffisante. Lisez la page{" "}
          <a href="/guide/retraite-anticipee-carriere-longue-conditions">retraite anticipée pour carrière longue</a>{" "}
          avant tout achat.
        </p>
        <p>
          Le rachat ne concerne que le régime de base. Pour le régime complémentaire, un rachat de points
          Agirc-Arrco est une démarche distincte, avec son propre barème. Le rachat de trimestres n'ajoute aucun point ; en revanche, s'il vous donne le taux plein au régime de base, la minoration de la complémentaire liée aux trimestres manquants ne s'applique plus : voir{" "}
          <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">calcul Agirc-Arrco pour les cadres</a>.
        </p>
      </div>

      <div>
        <h2 id="piege-age">Piège n° 4 : racheter trop tard</h2>
        <p>
          Le prix d'un trimestre racheté augmente avec l'âge au moment de la demande, parce que le barème
          tient compte de la durée restante avant la retraite et de vos revenus. Un rachat à 55 ans peut coûter moins cher qu'à 62 ans pour le même trimestre. Si l'on est certain d'en avoir besoin, le faire tôt a donc un intérêt. En sens inverse, la déduction fiscale pèse davantage les années où le revenu est au plus haut, souvent en fin de carrière, et un rachat précoce expose aux changements de règles. Cette tension se règle avec
          deux devis, l'un maintenant, l'autre à l'âge envisagé.
        </p>
        <p>
          Le plafond d'âge est de 67 ans : le rachat n'est plus possible une fois la pension demandée ou à partir de cet âge. À 66 ans, il reste ouvert, mais il n'a plus guère d'intérêt pour la décote, qui disparaît un an plus tard.
        </p>
      </div>

      <div>
        <h2 id="piege-demande">Piège n° 5 : les délais, le rejet implicite et le calendrier</h2>
        <p>
          La caisse dispose de deux mois : l'absence de réponse à la réception de la demande vaut rejet.
          Beaucoup d'assurés, dans l'attente, laissent filer le délai sans relancer, puis découvrent qu'il faut
          recommencer. Autre piège : le paiement. Le versement intervient dans un délai limité après l'accord,
          avec la possibilité d'un échelonnement d'un à trois ans pour 2 à 8 trimestres et jusqu'à cinq ans à
          partir de 9 trimestres, avec, au-delà d'un an, une majoration selon l'indice des prix. Le coût total augmente donc avec la
          durée d'étalement.
        </p>
        <p>
          Faites coïncider le calendrier : rachat, calcul de la pension, dossier de départ. Notre guide sur la{" "}
          <a href="/guide/demande-de-retraite-demarches-calendrier">demande de retraite</a> propose un
          rétroplanning. Le rachat se décide au moins douze à dix-huit mois avant le départ, de façon à pouvoir
          corriger si le devis change ou si le dossier est rejeté.
        </p>
      </div>

      <div>
        <h2 id="piege-fiscal">Piège n° 6 : la déduction fiscale mal calculée</h2>
        <p>
          Le rachat de trimestres est déductible : pour un salarié, de la rémunération brute de l'année du
          rachat ; à défaut, de la pension puis du revenu global (BOI-IR-BASE-20-60-10). Deux erreurs
          reviennent. D'abord, supposer que la déduction équivaut au versement multiplié par la TMI sans tenir
          compte de l'abattement de 10 %. Ensuite, ne pas dimensionner le rachat en fonction de la TMI de
          l'année : un rachat étalé sur trois ans peut mieux exploiter des tranches différentes, mais il est
          majoré. Si votre revenu baisse l'année suivante, la déduction vaut moins. Faites simuler avec votre
          avis d'imposition plutôt qu'avec une TMI moyenne.
        </p>
      </div>

      <div>
        <h2 id="alternatives">Rachat, année de travail en plus ou PER : le comparatif chiffré</h2>
        <p>
          Reprenons un assuré de 63 ans qui manque de quatre trimestres. Trois leviers existent.
        </p>
        <Table
          head={["Levier", "Coût", "Effet sur la pension de base", "Conditions"]}
          rows={[
            ["Racheter 4 trimestres", "20 000 € (fictif), 14 600 € nets à 30 % de TMI", "+ 720 € par an", "Avant 67 ans, avant la demande de pension"],
            ["Travailler un an de plus", "Aucun, rémunération perçue", "Quatre trimestres de plus, donc décote effacée, + 720 € par an environ", "Emploi disponible, santé"],
            ["Verser 14 600 € dans un PER", "14 600 € de capital, économie d'impôt immédiate", "Aucun effet sur la pension ; capital convertible en revenu", "Voir l'arbitrage rachat ou PER"],
          ]}
        />
        <p>
          Placer 14 600 € dans un PER qui rapporterait en moyenne 3 % net de frais sur vingt ans et que l'on consommerait progressivement dès maintenant donnerait environ 980 € par an pendant ces vingt ans, avant impôt de sortie. C'est plus que 720 €, mais le versement s'arrête une fois le capital épuisé, sans indexation ni garantie viagère.
          Le rachat, lui, offre un revenu viager indexé : sa valeur tient à la protection contre la longévité,
          pas au rendement. Les deux mondes sont détaillés dans{" "}
          <a href="/guide/rachat-de-trimestres-ou-per-que-choisir">rachat de trimestres ou PER : que choisir</a>{" "}
          et <a href="/guide/surcote-decote-retraite">surcote et décote</a>. L'hypothèse de rendement est
          illustrative et n'est pas une promesse.
        </p>
      </div>

      <div>
        <h2 id="profils">Trois profils de futurs retraités</h2>
        <Table
          head={["Profil fictif", "Situation", "Décision qui se défend", "Raison"]}
          rows={[
            ["Hélène, 62 ans", "4 trimestres manquants, en bonne santé, emploi stable", "Travailler un an de plus", "Gratuit, rémunéré, efface la décote"],
            ["Marc, 61 ans", "8 trimestres manquants, métier pénible, TMI de 30 %", "Racheter une partie, taux seul, étalé", "Santé et durée d'activité limitées, déduction utile"],
            ["Fatima, 65 ans", "2 trimestres manquants, départ possible à 67 ans", "Ne pas racheter, attendre le taux plein automatique", "Le rachat n'apporte rien si l'on part à 67 ans"],
          ]}
        />
      </div>

      <div>
        <h2 id="actualite">Actualité 2026</h2>
        <p>
          Les règles de durée requise et d'âge légal évoluent avec la réforme de 2023 (montée progressive de
          l'âge légal à 64 ans et de la durée à 172 trimestres selon la génération) et font régulièrement
          l'objet de débats. La loi de financement de la sécurité sociale pour 2026 a suspendu cette montée jusqu'en janvier 2028 : l'âge légal est de 62 ans et 9 mois pour les personnes nées en 1964 et au premier trimestre 1965, puis remonte par paliers jusqu'à 64 ans pour les générations 1969 et suivantes (service-public.gouv.fr, fiche F14043). Consultez le calendrier applicable à votre année de naissance sur lassuranceretraite.fr : toute
          décision de rachat dépend de l'âge légal et de la durée exacte qui vous concernent, que nous donnons ici
          à titre indicatif et à vérifier. Le barème de prix du rachat est révisé périodiquement : le
          simulateur officiel fait foi, à la date de votre demande.
        </p>
      </div>

      <div>
        <h2 id="conclusion">Ce qu'il faut retenir</h2>
        <p>
          <strong>Retenir.</strong> Le rachat efface la décote à un prix élevé, remboursé en vingt ans ou plus.
          <strong> Réfléchir.</strong> Avant d'acheter : lire son relevé, vérifier ce qui se récupère gratuitement,
          regarder la possibilité de travailler un an de plus, comparer taux seul et taux et durée.
          <strong> Réagir.</strong> Demandez deux devis, déduisez avec votre vraie TMI, surveillez le délai de
          deux mois. <strong>Répondre.</strong> Rachetez seulement si l'amortissement est cohérent avec votre
          espérance de vie et votre projet de départ.
        </p>
        <p>
          Nous vous proposons de passer votre relevé de carrière et votre devis en revue lors d'un{" "}
          <a href="/bilan-retraite">rendez-vous gratuit de quinze minutes</a>. Pour estimer votre pension avant
          de décider, utilisez aussi <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de pension et
          le taux de remplacement</a>.
        </p>
      </div>
    </Article>
  );
}
