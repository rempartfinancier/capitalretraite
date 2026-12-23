import Article, { Table } from "../components/ArticleKit.jsx";
import { FAQ } from "../lib/articles-comp-faq-capi.js";

const toc = [
  ["difference", "La différence qui change tout : le décès"],
  ["cas-enfants", "Cas n° 1 : une veuve de 72 ans, deux enfants, 300 000 €"],
  ["cas-concubin", "Cas n° 2 : un partenaire non marié"],
  ["donation", "La donation : le vrai levier de la capitalisation"],
  ["rachats", "Et pendant la vie : la fiscalité des rachats"],
  ["societe", "Cas n° 3 : la trésorerie d'une société"],
  ["pieges", "Six erreurs à éviter"],
  ["decision", "Capitalisation, assurance-vie ou les deux : la grille de décision"],
  ["actualite", "Actualité 2026 et points à vérifier"],
];

export default function ArticleCapitalisationApres70Ans() {
  return (
    <Article
      h1="Contrat de capitalisation après 70 ans : droits de succession chiffrés face à l'assurance-vie"
      toc={toc}
      faq={FAQ}
      ctaTitle="Capitalisation ou assurance-vie pour votre transmission ? Chiffrons votre cas."
      resume={
        <p>
          <strong>L'essentiel :</strong> le contrat de capitalisation ne se dénoue pas au décès : sa valeur entre
          dans la succession. Dans notre cas chiffré (veuve de 72 ans, 300 000 €, deux enfants), la transmission au
          décès coûte environ 16 400 € de droits en capitalisation, contre environ 500 € en assurance-vie après 70
          ans et 0 € en assurance-vie avant 70 ans. La capitalisation reprend l'avantage par la donation de la
          nue-propriété de son vivant (environ 500 € de droits dans le même cas), ou quand le souscripteur est une
          société. Pour un partenaire non marié, l'écart avec une assurance-vie alimentée avant 70 ans approche 150 000 €. Chiffres fictifs, barèmes à
          vérifier.
        </p>
      }
    >
      <>
        <p>
          Vous avez 65, 72 ou 78 ans, un capital de 200 000 à 500 000 €, et vous voulez que votre épargne
          serve d'abord votre retraite, puis vos proches. Un conseiller vous parle de contrat de capitalisation,
          « l'outil de transmission qui ne dépend pas de la clause bénéficiaire ». Un autre vous dit que
          l'assurance-vie reste imbattable. Les deux ont raison, selon la situation, et l'écart se chiffre en
          dizaines de milliers d'euros.
        </p>
        <p>
          Notre <a href="/guide/comment-choisir-son-contrat-de-capitalisation">guide d'achat du contrat de
          capitalisation</a> explique ce qu'est le contrat, comment le choisir et le souscrire. Cet article le
          confronte à l'assurance-vie sur un seul terrain, la transmission après 70 ans, avec des calculs de droits.
          Pour le cadre général, voyez aussi <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">assurance-vie
          après 70 ans</a> et <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a>.
          Mis à jour le 22 décembre 2026.
        </p>
      </>

      <div>
        <h2 id="difference">La différence qui change tout : le décès</h2>
        <p>
          L'assurance-vie se dénoue au décès de l'assuré : le capital est versé aux bénéficiaires désignés hors
          succession, selon un régime fiscal spécifique. Pour les primes versées avant 70 ans, chaque bénéficiaire
          profite d'un abattement de 152 500 € (article 990 I du CGI), puis les sommes sont taxées à 20 % jusqu'à
          700 000 € et 31,25 % au-delà. Pour les primes versées à partir de 70 ans, un abattement global de 30 500 €
          s'applique (article 757 B) et les primes excédentaires rejoignent la succession ; les gains, eux, sont
          exonérés.
        </p>
        <p>
          Le contrat de capitalisation, lui, n'est pas dénoué au décès : il continue et fait partie du patrimoine
          du défunt. Sa valeur est donc incluse dans l'actif successoral, gains compris, et taxée selon le barème
          des droits de succession de la parenté. Les héritiers peuvent le poursuivre en gardant la date d'ouverture
          d'origine. Cette règle explique deux phénomènes opposés : la capitalisation est pénalisante quand on compte
          sur le décès pour transmettre, et utile quand on veut transmettre de son vivant ou conserver la maîtrise.
        </p>
      </div>

      <div>
        <h2 id="cas-enfants">Cas n° 1 : une veuve de 72 ans, deux enfants, 300 000 €</h2>
        <p>
          Hypothèses fictives : Mme B. a 72 ans, 300 000 € de contrat dont 240 000 € de primes et 60 000 € de
          gains, deux enfants, aucun autre bien, et chaque enfant dispose de son abattement de 100 000 € intact. Le
          barème en ligne directe (à vérifier) est de 5 % jusqu'à 8 072 €, 10 % jusqu'à 12 109 €, 15 % jusqu'à 15 932 €,
          20 % jusqu'à 552 324 €.
        </p>
        <Table
          head={["Solution", "Calcul", "Droits dus"]}
          rows={[
            ["Capitalisation, transmise au décès", "150 000 € par enfant, moins 100 000 € = 50 000 € taxables : 5 % + 10 % + 15 % + 20 % du solde = 8 194 € par enfant", "environ 16 390 €"],
            ["Assurance-vie, primes versées après 70 ans", "Primes de 240 000 €, moins 30 500 € = 209 500 € dans la succession, soit 104 750 € par enfant, moins 100 000 € = 4 750 € taxables à 5 % ; gains de 60 000 € exonérés", "environ 475 €"],
            ["Assurance-vie, primes versées avant 70 ans", "150 000 € par bénéficiaire, sous l'abattement de 152 500 €", "0 €"],
            ["Capitalisation, nue-propriété donnée à 72 ans", "Nue-propriété à 70 % = 210 000 €, soit 105 000 € par enfant, moins 100 000 € = 5 000 € taxables à 5 %", "environ 500 €"],
          ]}
        />
        <p>
          Lecture : à 72 ans, laisser un contrat de capitalisation se transmettre au décès coûte plus de trente fois
          plus cher que l'assurance-vie ou que la donation en nue-propriété. Le calcul suppose que les deux enfants
          n'ont rien reçu d'autre ni consommé leur abattement : si le patrimoine total est plus élevé, les tranches
          à 20 % puis 30 % s'appliquent et l'écart augmente. À l'inverse, si Mme B. avait versé ses primes avant ses
          70 ans, l'assurance-vie n'aurait donné lieu à aucun droit dans cet exemple.
        </p>
      </div>

      <div>
        <h2 id="cas-concubin">Cas n° 2 : un partenaire non marié</h2>
        <p>
          Si vous vivez en concubinage, sans mariage ni Pacs, votre partenaire n'est pas exonéré de droits de
          succession : les droits atteignent 60 % après un abattement de 1 594 € (montants à vérifier). Le conjoint
          marié et le partenaire de Pacs, eux, sont exonérés. Voici le même capital de 300 000 €, dont 240 000 € de
          primes, pour un partenaire non marié.
        </p>
        <Table
          head={["Solution", "Calcul", "Droits dus"]}
          rows={[
            ["Capitalisation transmise au décès", "(300 000 € − 1 594 €) × 60 %", "environ 179 000 €"],
            ["Assurance-vie, primes versées après 70 ans", "(240 000 € − 30 500 € − 1 594 €) × 60 %, gains exonérés", "environ 124 700 €"],
            ["Assurance-vie, primes versées avant 70 ans", "(300 000 € − 152 500 €) × 20 %", "29 500 €"],
          ]}
        />
        <p>
          Pour un concubin, la capitalisation est le pire choix pour transmettre : l'écart avec l'assurance-vie avant 70 ans approche 150 000 €. Si vous avez dépassé 70 ans, la bonne question devient : la
          donation est-elle possible ? Un don de somme d'argent à un tiers est lui aussi taxé à 60 %, mais le mariage
          ou le Pacs, qui exonèrent, méritent d'être discutés avec un notaire. Notre page{" "}
          <a href="/guide/epargne-retraite-en-couple-et-transmission">épargne retraite en couple et transmission</a>{" "}
          développe ces situations.
        </p>
      </div>

      <div>
        <h2 id="donation">La donation : le vrai levier de la capitalisation</h2>
        <p>
          Le contrat de capitalisation peut se donner de son vivant : le donataire en devient le titulaire et garde
          la date d'ouverture, donc l'ancienneté fiscale. La donation de la nue-propriété, avec réserve d'usufruit,
          est la formule la plus utilisée : vous conservez les revenus et la gestion (sous réserve de l'accord du
          donataire pour les actes importants, à prévoir dans l'acte), vos enfants reçoivent la nue-propriété à une
          valeur réduite par le barème de l'article 669 du CGI. À 72 ans, l'usufruit vaut 30 % et la
          nue-propriété 70 %. À 65 ans, la nue-propriété vaut 60 % et la base taxable baisse encore.
        </p>
        <p>
          Trois avantages. L'abattement de 100 000 € par parent et par enfant se renouvelle tous les quinze ans.
          Les droits portent sur la valeur de la nue-propriété à la date de la donation, et l'extinction de
          l'usufruit au décès n'entraîne aucune taxation supplémentaire. Et le contrat conserve sa date d'ouverture.
          Trois limites : la donation est en principe irrévocable ; certains assureurs refusent la nue-propriété ou
          imposent des conditions ; et vos rachats futurs demandent l'accord du nu-propriétaire selon les termes de
          l'acte, avec la question du quasi-usufruit, à régler chez le notaire. Notre page sur le{" "}
          <a href="/guide/demembrement-nue-propriete-retraite">démembrement et la retraite</a> détaille les
          mécanismes ; l'enjeu juridique de la donation d'un contrat est à valider contrat par contrat.
        </p>
        <p>
          Un exemple pratique : Mme B. donne à ses deux enfants la nue-propriété de son contrat de 300 000 € et
          conserve l'usufruit. Elle continue de décider des supports avec leur accord, perçoit les revenus et peut
          racheter une partie du capital pour ses besoins, dans les limites fixées par l'acte. Au décès, l'usufruit
          s'éteint et les enfants récupèrent la pleine propriété sans nouvelle taxation. Si la valeur du contrat a
          doublé entre-temps, cette plus-value n'est pas retaxée : c'est l'avantage d'avoir figé la base de calcul
          à la date de la donation. Elle n'est utile qu'à condition que Mme B. n'ait pas besoin de la pleine
          propriété du capital : un projet de dépense importante ou une dépendance future doit être anticipé avant.
        </p>
      </div>

      <div>
        <h2 id="rachats">Et pendant la vie : la fiscalité des rachats</h2>
        <p>
          Pour une personne physique, les rachats d'un contrat de capitalisation sont imposés comme ceux d'une
          assurance-vie : abattement annuel de 4 600 € (9 200 € pour un couple) après huit ans, taux de 7,5 % si les
          primes ne dépassent pas 150 000 €, 12,8 % au-delà, plus prélèvements sociaux. Le cas chiffré de notre
          article sur <a href="/guide/rachat-partiel-assurance-vie-imposition">le rachat partiel</a> s'applique donc
          au contrat de capitalisation : un rachat de 30 000 € sur un contrat de 200 000 € contenant 120 000 € de primes
          coûte environ 2 619 € à une personne seule. Les gains ne sont pas taxés tant que vous ne rachetez pas.
        </p>
        <p>
          La différence vient de la date et des intervenants : le contrat peut être donné, nanti, ou détenu en
          indivision, alors qu'une assurance-vie reste attachée à l'assuré. Sur la fiscalité générale, voyez{" "}
          <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">la fiscalité de la retraite
          par capitalisation</a>.
        </p>
      </div>

      <div>
        <h2 id="societe">Cas n° 3 : la trésorerie d'une société</h2>
        <p>
          Une société (SCI à l'IS, holding, société d'exercice) ne peut pas souscrire d'assurance-vie, mais peut détenir un contrat de capitalisation pour placer sa trésorerie excédentaire, sous réserve d'acceptation par l'assureur, qui réserve souvent cette souscription aux sociétés patrimoniales. Les produits s'inscrivent
          alors au résultat imposable à l'impôt sur les sociétés, avec des règles spécifiques d'évaluation à la
          clôture. Le sujet relève de l'expert-comptable et du commissaire aux comptes. Nous le mentionnons parce que
          beaucoup de dirigeants retraités et de professions libérales passent par une société : voir{" "}
          <a href="/guide/capitalisation-retraite-fonctionnaires-independants-cadres">capitalisation pour
          indépendants, cadres et fonctionnaires</a>.
        </p>
      </div>

      <div>
        <h2 id="pieges">Six erreurs à éviter</h2>
        <ul>
          <li>
            <strong>Placer 300 000 € en capitalisation à 72 ans « pour transmettre » sans donation.</strong> Dans notre cas,
            la facture dépasse 16 000 €.
          </li>
          <li>
            <strong>Oublier la date des primes en assurance-vie.</strong> Les primes avant 70 ans ouvrent l'abattement de
            152 500 €, celles après 70 ans seulement 30 500 € globaux.
          </li>
          <li>
            <strong>Transmettre à un concubin sans protection.</strong> Droits de 60 % en capitalisation ; assurance-vie
            avant 70 ans à privilégier, mariage ou Pacs à examiner.
          </li>
          <li>
            <strong>Donner sans clause adaptée.</strong> Prévoir clause de retour, réserve d'usufruit, gestion des rachats
            avec le notaire.
          </li>
          <li>
            <strong>Ignorer les frais.</strong> Un contrat de capitalisation bancaire peut cumuler plus de 2 % de frais
            annuels ; voyez{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">l'effet des frais sur vingt ans</a>.
          </li>
          <li>
            <strong>Confondre capitalisation et PER.</strong> Le PER est bloqué et déductible ; la capitalisation est
            disponible. Comparez avec <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">le PER ou
            l'assurance-vie selon l'âge</a>.
          </li>
        </ul>
      </div>

      <div>
        <h2 id="decision">Capitalisation, assurance-vie ou les deux : la grille de décision</h2>
        <Table
          head={["Votre situation", "Outil le plus adapté", "Pourquoi"]}
          rows={[
            ["Primes versées avant 70 ans, bénéficiaires proches", "Assurance-vie", "Abattement de 152 500 € par bénéficiaire"],
            ["Primes après 70 ans, enfants", "Assurance-vie, complétée de donations", "Gains exonérés, abattement de 30 500 €"],
            ["Volonté de donner de son vivant et de garder les revenus", "Capitalisation en nue-propriété", "Valeur réduite, ancienneté conservée"],
            ["Partenaire non marié", "Assurance-vie avant 70 ans, mariage ou Pacs à examiner", "Droits de 60 % sinon"],
            ["Société ou holding", "Capitalisation", "L'assurance-vie n'est pas ouverte aux personnes morales"],
          ]}
        />
        <p>
          Pour aller plus loin sur le choix global, lisez{" "}
          <a href="/guide/meilleure-enveloppe-retraite">la meilleure enveloppe pour la retraite</a> et la{" "}
          <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">rédaction de la clause
          bénéficiaire</a>.
        </p>
      </div>

      <div>
        <h2 id="actualite">Actualité 2026 et points à vérifier</h2>
        <p>
          Nous n'avons relevé, à la date de rédaction, aucune modification des abattements de succession de 100 000 €
          par enfant ni des abattements d'assurance-vie de 152 500 € et 30 500 € ; les débats budgétaires rappellent
          toutefois que ces montants peuvent évoluer. Les prélèvements sociaux de l'assurance-vie et du contrat de
          capitalisation sont restés à 17,2 %, alors que la plupart des autres revenus de placement passent à 18,6 % en 2026. À vérifier avant toute décision : barème des droits, valeur de l'usufruit, abattements,
          taux de prélèvements sociaux et conditions de donation de l'assureur choisi.
        </p>
      </div>

      <div>
        <h2 id="conclusion">Ce qu'il faut retenir</h2>
        <p>
          <strong>Retenir.</strong> La capitalisation ne se dénoue pas au décès : elle se transmet par la succession ou
          par la donation. <strong>Réfléchir.</strong> Calculez les droits dans chaque scénario avec l'âge de vos primes, vos
          bénéficiaires et votre souhait de garder le contrôle. <strong>Réagir.</strong> Si vous détenez déjà une
          capitalisation après 70 ans, étudiez la donation de la nue-propriété avec un notaire. <strong>Répondre.</strong>{" "}
          Choisissez la capitalisation pour une raison précise (donation, société, maîtrise), jamais par défaut.
        </p>
        <p>
          Pour faire chiffrer votre situation familiale et vos contrats, <a href="/bilan-retraite">réservez un
          rendez-vous gratuit de quinze minutes</a>. Nous travaillons avec votre notaire ; nous ne le remplaçons pas.
          Voyez aussi <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">les enveloppes de la
          retraite par capitalisation en France</a>.
        </p>
      </div>
    </Article>
  );
}
