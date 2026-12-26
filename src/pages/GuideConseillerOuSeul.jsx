import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FRAIS_TYPES,
  FISCALITE,
  TRANSMISSION,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

// Moyenne d'une fourchette { min, max } de hypotheses.js.
const moy = (fourchette) => (fourchette.min + fourchette.max) / 2;

// Capitalisation d'une somme unique à taux constant (hypothèse illustrative).
const croissance = (capital, tauxPct, annees) =>
  capital * Math.pow(1 + tauxPct / 100, annees);

// Coût d'opportunité illustratif d'une sortie paniquée puis d'un retour tardif
// sur le marché : on immobilise le capital pendant quelques années pendant que
// le support dynamique continue de progresser au taux bas de la fourchette
// actions long terme (hypothèse pédagogique, pas une prévision).
const capitalAvantChute = 50000;
const chuteMarche = 30; // recul illustratif d'un marché actions, en %
const capitalApresChute = capitalAvantChute * (1 - chuteMarche / 100);
const anneesHorsMarche = 3;
const capitalRestéInvesti = croissance(
  capitalApresChute,
  RENDEMENTS.ucActionsLongTerme.min,
  anneesHorsMarche
);
const capitalSortiPuisRentre = capitalApresChute; // reste en liquide, ne profite pas du rebond

export default function GuideConseillerOuSeul() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Faut-il un conseiller en gestion de patrimoine, ou peut-on tout gérer seul ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> gérer seul convient très bien quand la situation est simple, qu'on a un peu
              de temps et que le sujet intéresse. Ouvrir en ligne un PEA (plan d'épargne en actions) ou
              un PER (plan d'épargne retraite), choisir des ETF (des fonds cotés en bourse qui
              répliquent un indice à frais réduits) et verser chaque mois est à la portée de beaucoup
              de monde. Un conseiller devient utile quand il faut coordonner plusieurs contrats,
              organiser une transmission, ou quand on a du mal à garder la tête froide pendant une
              baisse des marchés. La question se repose à chaque étape : mariage, héritage, changement
              de métier, départ à la retraite.
            </p>
          </div>
          <p>
            Vous avez ouvert une assurance-vie il y a quelques années, peut-être un PEA, et vous
            versez avec régularité. Jusqu'ici, tout va bien : les plateformes en ligne sont simples, les
            frais sont lisibles, et dix minutes de recherche suffisent à comparer deux contrats. Puis
            arrive un héritage, un changement de statut professionnel, ou la retraite, quand il faut
            transformer un capital en revenu. Faut-il continuer seul ou se faire accompagner ?
          </p>
          <p>
            Répondre « oui, toujours » serait intéressé et faux. Répondre « non, jamais » reviendrait à
            ignorer ce que la régularité et l'organisation du patrimoine changent avec les années. Trois
            choses font la différence : la complexité de votre situation, le temps que vous êtes prêt
            à y consacrer, et votre réaction quand un placement perd 20 % en trois mois. Nous prenons
            les deux options l'une après l'autre.
          </p>
          <p>
            Les modes de rémunération d'un conseiller (rétrocessions, honoraires, ou un mélange des deux)
            ont leur propre guide :{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">
              combien coûte un conseiller en gestion de patrimoine
            </a>
            . Ici, nous cherchons à partir de quand cette dépense, quelle que soit sa forme, a des chances
            de valoir le coup.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#faire-seul">Ce qu'on peut faire seul</a></li>
              <li><a href="#difficile-seul">Ce qui devient difficile à faire seul</a></li>
              <li><a href="#cout-erreur">Combien coûte une erreur quand on gère seul ?</a></li>
              <li><a href="#signaux">Quand se faire accompagner</a></li>
              <li><a href="#combien-coute">Combien coûte l'accompagnement ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
            </ol>
          </div>

          <h2 id="faire-seul">Ce qu'on peut faire seul</h2>
          <p>
            Gérer son épargne soi-même n'a jamais été aussi simple, ni aussi peu coûteux. Ouvrir un PEA,
            une assurance-vie ou un PER se fait en ligne en une vingtaine de minutes, sans
            rendez-vous ni justificatif papier. Les contrats internet affichent des frais de gestion
            annuels de l'ordre de {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)}, sans frais d'entrée, contre{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} de frais de gestion
            plus {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} de frais d'entrée dans un
            réseau bancaire traditionnel. Vérifiez où se situe votre propre contrat avant de décider quoi que ce soit, car
            cet écart se répète chaque année.
          </p>
          <p>
            Sur ces contrats, les ETF (des fonds indiciels cotés qui se contentent de répliquer un
            marché, comme les grands indices actions mondiaux) sont accessibles pour des frais
            courants de {pct(FRAIS_TYPES.etf.fraisCourants.min)} à{" "}
            {pct(FRAIS_TYPES.etf.fraisCourants.max)} par an, très loin des{" "}
            {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à{" "}
            {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} des fonds actions de gestion
            active classiques. Construire un portefeuille diversifié à base d'ETF et l'alimenter chaque
            mois par prélèvement automatique est une stratégie raisonnable et documentée, qu'on peut
            mettre en place après quelques heures de lecture. Les simulateurs gratuits, dont les
            nôtres, permettent de projeter un capital, de comparer deux niveaux de frais ou d'estimer
            une future pension sans prendre rendez-vous.
          </p>
          <p>
            Vous pouvez très bien vous en tenir là si vous avez un ou deux contrats, un revenu stable, un
            horizon long et aucun projet de transmission compliqué à court terme. Il faut aussi que le
            sujet vous intéresse assez pour continuer à verser quand l'actualité économique est
            anxiogène, et c'est la condition qu'on oublie le plus souvent. Dans ce cas, rien ne vous oblige à payer un accompagnement. Vous pouvez en vouloir un quand
            même, pour le confort ou pour gagner du temps, et c'est un choix légitime.
          </p>

          <h2 id="difficile-seul">Ce qui devient difficile à faire seul</h2>
          <p>
            Tant que la situation reste simple, gérer seul fonctionne bien. Quand elle se complique, trois
            difficultés apparaissent, en général dans cet ordre.
          </p>
          <p>
            La première est fiscale : il faut coordonner plusieurs contrats. Un PEA, une assurance-vie, un
            PER, un compte-titres ordinaire (CTO) et parfois un investissement locatif ont chacun leur
            fiscalité de sortie, leur durée de détention idéale et leurs règles de déblocage. Le
            PER, par exemple, se dénoue en général à la retraite, avec une fiscalité qui dépend du
            mode de sortie choisi (rente ou capital) et des versements effectués, déductibles ou non à
            l'entrée. L'assurance-vie profite d'un abattement annuel sur les gains rachetés au-delà
            de huit ans ({euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule,{" "}
            {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à imposition commune,
            barème en vigueur en {HYPOTHESES_MAJ}). Le PEA exonère les plus-values d'impôt sur le
            revenu après {FISCALITE.peaExonerationIRApres} ans de détention, prélèvements sociaux
            restant dus. Pour décider dans quel ordre retirer, et depuis quel compte, il faut comparer ces
            règles entre elles. Avec trois ou quatre contrats, l'exercice devient vite compliqué.
          </p>
          <p>
            La deuxième est la transmission. La clause bénéficiaire d'une assurance-vie désigne qui
            recevra le capital au décès du souscripteur. Pour une famille recomposée, avec des enfants
            de plusieurs unions, ou pour protéger un conjoint sans léser les enfants, un modèle
            générique ne suffit pas. De même, choisir entre une donation (avec un
            abattement de {euros(TRANSMISSION.abattementDonationParEnfant)} par enfant et par
            parent, renouvelable tous les {TRANSMISSION.renouvellementDonationAnnees} ans) et le
            maintien de capital en assurance-vie (avec son propre abattement successoral de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire pour les
            versements avant 70 ans) a des conséquences qui se révèlent des décennies plus tard et se
            corrigent difficilement. Notre guide{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie pour
            transmettre</a> compare les deux.
          </p>
          <p>
            La troisième est sans doute la plus coûteuse dans la durée : tenir bon quand les marchés
            baissent. Tout le monde comprend qu'il ne faut pas vendre au plus bas. Mais quand un
            portefeuille recule de 20 ou 30 % en quelques semaines, ce qui s'est produit plusieurs fois
            au cours des dernières décennies sur les marchés actions, l'envie de « sécuriser ce qu'il
            reste » est une réaction humaine, y compris chez des gens qui connaissent bien le sujet.
            Même des investisseurs expérimentés, y compris des professionnels de la gestion de
            patrimoine pour leur propre épargne, reconnaissent qu'il est plus difficile de garder son
            sang-froid avec son argent qu'avec celui d'un client. Un conseiller ne supprime pas la
            baisse, et aucun accompagnement ne protège du risque de marché. Il est simplement moins pris que vous par l'émotion du moment. Il peut vous rappeler l'horizon
            que vous aviez fixé au départ, quand vous ne regardez plus que la variation de la semaine.
          </p>
          <div className="note">
            <p>
              Tout cela est bien étudié. La littérature sur la finance comportementale documente depuis longtemps l'écart entre la
              performance d'un placement et celle que perçoit l'épargnant qui le détient. Cet écart
              vient en grande partie d'entrées et de sorties faites au mauvais moment. Un conseiller qui
              choisit des supports sans jamais aborder ce sujet ne traite qu'une partie du problème.
            </p>
          </div>

          <h2 id="cout-erreur">Combien coûte une erreur quand on gère seul ?</h2>
          <p>
            Les trois scénarios qui suivent sont inventés pour l'illustration. Ils ne décrivent aucune
            personne réelle.
          </p>
          <p>
            <strong>Une clause bénéficiaire obsolète.</strong> Un contrat d'assurance-vie ouvert avant un
            remariage n'a jamais été mis à jour et désigne encore « mon conjoint », sans nom. Après une
            séparation puis un remariage, cette formulation peut désigner une personne qui n'est plus
            celle voulue, ou déclencher un litige entre héritiers. La corriger prend quelques minutes.
            Mais quand personne ne relit le contrat, on ne s'en aperçoit souvent qu'au moment du décès,
            trop tard.
          </p>
          <p>
            <strong>Une vente dans la panique.</strong> Après un recul de {chuteMarche} % sur un support
            dynamique, un épargnant vend toute sa position pour « arrêter l'hémorragie », puis reste
            en liquide plusieurs années par crainte de rentrer trop tôt. Prenons {euros(capitalAvantChute)} investis en actions avant la
            chute : après un recul de {chuteMarche} %, la position vaut{" "}
            {euros(capitalApresChute)}. Si ce capital reste en liquide pendant{" "}
            {anneesHorsMarche} ans le temps que la confiance revienne, il stagne autour de{" "}
            {euros(capitalSortiPuisRentre)}. S'il était resté investi et avait simplement suivi, sur
            cette période, le bas de la fourchette historique des marchés actions mondiaux (
            {pct(RENDEMENTS.ucActionsLongTerme.min)} annualisés, une moyenne de très long terme que rien ne
            garantit), il vaudrait plutôt environ{" "}
            {euros(capitalRestéInvesti)}. L'écart entre les deux scénarios, de l'ordre de{" "}
            {euros(capitalRestéInvesti - capitalSortiPuisRentre)} sur cette seule période, vient de la décision prise pendant la baisse plus que de la baisse
            elle-même. L'épargnant a figé sa perte et n'a rien récupéré ensuite. Le calcul suppose un taux
            constant et ne prévoit rien : un marché peut tout aussi bien continuer de
            baisser après un premier recul.
          </p>
          <p>
            <strong>Un déblocage anticipé mal utilisé.</strong> Le PER autorise un déblocage anticipé dans
            des cas limités (achat de la résidence principale, invalidité, décès du conjoint,
            surendettement, notamment). Décidé dans l'urgence, sans regarder l'impôt dû ni le reste du
            patrimoine, il peut coûter plus cher en impôt qu'il ne rapporte en argent disponible. On peut
            très bien connaître les placements et se tromper ici, faute d'avoir eu le temps de vérifier.
            Avant de
            demander un déblocage, vérifiez donc la fiscalité qui s'applique à votre motif, et regardez
            si un autre compte ne pourrait pas couvrir la dépense.
          </p>
          <p>
            Dans les trois cas, l'épargnant n'a manqué ni d'intelligence ni de sérieux. Quand on gère
            seul, on ne vérifie pas ce qu'on ignore devoir vérifier, et on décide sous le coup de
            l'émotion au moment où la décision pèse le plus lourd. Un point de contrôle régulier, même une
            fois de temps en temps, suffit souvent à repérer une clause périmée ou une répartition qui
            ne correspond plus à vos projets.
          </p>

          <h2 id="signaux">Quand se faire accompagner</h2>
          <p>
            Aucun montant de patrimoine ne rend un conseiller nécessaire, pas plus qu'une tranche
            marginale d'imposition ne rend un PER automatiquement intéressant. Regardez plutôt si
            plusieurs de ces situations vous concernent en même temps.
          </p>
          <ul>
            <li>
              <strong>Vous avez plusieurs contrats ouverts</strong> (PEA, assurance-vie, PER, CTO,
              immobilier locatif), et un retrait sur l'un change ce qu'il vaut mieux faire sur les
              autres.
            </li>
            <li>
              <strong>Votre famille change</strong> : mariage, séparation, recomposition familiale,
              naissance, décès d'un proche. Vos clauses bénéficiaires et votre répartition ont été pensées pour une autre situation, et
              personne ne vous préviendra qu'elles sont périmées.
            </li>
            <li>
              <strong>La retraite est à cinq ou dix ans.</strong> Il faut maintenant décider quand et
              comment transformer le capital en revenu régulier, ce qui demande d'autres choix que
              pendant les années d'épargne : l'ordre des retraits, leur rythme, la part à garder à l'abri
              des marchés.
            </li>
            <li>
              <strong>Votre patrimoine se complique</strong> : héritage reçu, vente d'entreprise, cumul
              emploi-retraite envisagé, passage en indépendant. De nouvelles règles s'appliquent, que
              vous n'avez jamais eu à manier.
            </li>
            <li>
              <strong>Vous avez déjà vendu dans une baisse et l'avez regretté.</strong> Ce signal est au
              moins aussi solide que n'importe quel critère de montant.
            </li>
          </ul>
          <p>
            Pris seul, aucun de ces points n'oblige à consulter. Ce qui doit vous alerter, c'est d'en
            cocher plusieurs, surtout si votre situation change vite. Une personne avec un seul contrat, un
            revenu stable et vingt ans devant elle n'a probablement pas besoin d'un conseiller
            aujourd'hui. La même personne, dix ans plus tard, avec un héritage à intégrer et une
            retraite qui approche, peut avoir intérêt à se reposer la question.
          </p>

          <h2 id="combien-coute">Combien coûte l'accompagnement ?</h2>
          <p>
            Un conseiller en gestion de patrimoine (CGP) est rémunéré soit par rétrocessions (une part
            des frais du produit reversée par son fournisseur), soit par honoraires facturés
            directement, soit par un mélange des deux. Aucun modèle n'est en soi plus vertueux que les
            autres ; ce qui compte davantage, c'est de savoir ce que le conseiller perçoit
            effectivement. Demandez-le avant de signer, contrat par contrat, et comparez la réponse à ce que
            vous attendez de l'accompagnement. Pour les montants de chaque modèle et les questions à poser avant de
            signer, lisez{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">
              combien coûte un conseiller en gestion de patrimoine
            </a>
            .
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Ai-je besoin d'un conseiller si je n'ai qu'une seule assurance-vie ?</h3>
          <p>
            Le plus souvent, non. Un seul contrat, un profil de risque stable et un horizon long se gèrent
            bien seul, à condition de vérifier de temps en temps les frais et le taux de rendement du
            fonds en euros par rapport à la moyenne de marché. L'accompagnement prend davantage de sens
            quand un deuxième ou un troisième contrat s'ajoute, ou quand un projet de transmission
            apparaît.
          </p>
          <h3>Est-ce que gérer seul revient toujours moins cher ?</h3>
          <p>
            En frais directs, oui, presque toujours : aucun honoraire ni rétrocession ne s'ajoute à la
            structure de frais du contrat. Mais une clause bénéficiaire obsolète, une vente de panique ou
            un déblocage anticipé mal préparé peuvent coûter bien plus qu'un accompagnement, sans
            apparaître sur aucun relevé de frais. Le montant facturé ne dit donc pas tout : comparez ce
            qu'il vous reste au bout du compte, erreurs comprises.
          </p>
          <h3>Un simulateur en ligne peut-il remplacer un conseiller ?</h3>
          <p>
            En partie. Il sait projeter un capital, comparer deux niveaux de frais, estimer une pension
            future. Il ne connaît ni votre situation familiale, ni vos autres contrats, ni la façon dont vous réagirez dans une vraie baisse de marché. Servez-vous-en pour faire vos
            calculs et préparer vos questions, sans y voir un diagnostic personnalisé.
          </p>
          <h3>Comment savoir si mon conseiller actuel m'apporte vraiment de la valeur ?</h3>
          <p>
            Regardez ce qu'il a changé chez vous : une répartition revue selon vos projets, une clause
            bénéficiaire mise à jour, un choix fiscal entre contrats expliqué par écrit, un appel
            pendant les phases de marché difficiles. Un accompagnement qui s'arrête à la souscription,
            sans jamais être revu depuis, ne remplit qu'une partie de ce rôle.
          </p>
          <h3>Existe-t-il un entre-deux entre le tout-seul et l'accompagnement complet ?</h3>
          <p>
            Oui. On peut gérer seul l'essentiel du temps et demander un avis ponctuel au moment d'un
            changement de statut, d'un héritage ou de l'approche de la retraite, sans suivi permanent. Cette
            formule convient si vous êtes à l'aise avec vos versements et vos supports, mais que vous
            voulez faire relire une clause bénéficiaire ou un projet de retrait avant de vous engager.
            Notre guide{" "}
            <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>{" "}
            traite la même question à l'échelle d'un contrat, produit par produit.
          </p>
          <h3>La gestion pilotée d'un contrat suffit-elle à remplacer un conseiller ?</h3>
          <p>
            Elle délègue les choix de supports à l'intérieur d'un contrat, moyennant un surcoût de
            l'ordre de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à{" "}
            {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an. En revanche, elle ne coordonne pas vos différents contrats, ne s'occupe pas de
            transmission et ne vous retiendra pas de vendre au mauvais moment. Elle est utile, mais ne
            remplace pas complètement un accompagnement patrimonial global.
          </p>
          <h3>À quel âge ou quel montant de patrimoine devient-il pertinent de consulter ?</h3>
          <p>
            Il n'existe pas de seuil universel, ni d'âge ni de montant, et nous ne voulons pas en fixer un.
            Ce qui compte, c'est la complexité de la situation : le nombre de contrats à coordonner, les
            enjeux de transmission et la proximité de la retraite.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Avec un ou deux contrats, un horizon long et un minimum de goût pour le sujet, gérer seul est
            souvent le choix le plus rationnel. Les outils existent, les frais sont bas, et vous
            comprenez ce que vous détenez. Il serait aussi faux de dire qu'un accompagnement est toujours
            préférable que de dire qu'il ne sert jamais.
          </p>
          <p>
            Prendre conseil se justifie davantage quand plusieurs des situations décrites plus haut se
            cumulent : des contrats à coordonner fiscalement, une transmission à organiser, une
            retraite qui approche, des ventes regrettées lors de baisses passées. L'âge et le montant du
            patrimoine comptent moins que ce cumul. Côté produits, nos
            guides détaillent{" "}
            <a href="/guide/meilleure-assurance-vie-retraite">la meilleure assurance-vie pour la
            retraite</a>, avec les contrats à gérer seul et ceux qui s'accompagnent, et{" "}
            <a href="/guide/quel-est-le-meilleur-per">quel est le meilleur PER</a> selon votre profil.
          </p>
          <p>
            Si vous hésitez encore, faites regarder votre situation une fois par quelqu'un d'extérieur,
            pour savoir si vous avez un réel besoin ou si un suivi serait seulement plus confortable.
            Notre <a href="/bilan-retraite">bilan retraite gratuit</a> sert à cela : quinze minutes, sans
            que cela vous engage à rien ensuite.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle. Les
              scénarios chiffrés de cet article sont des hypothèses illustratives et pédagogiques, pas
              des cas réels ni des prévisions ; les performances passées ne préjugent pas des
              performances futures. Les barèmes fiscaux cités sont ceux en vigueur à la date de
              révision de cet article ({HYPOTHESES_MAJ}) et doivent être vérifiés au moment de toute
              décision.
            </p>
          </div>
          <p>
            À lire aussi : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour faire le calcul avec vos propres hypothèses, et les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Seul ou accompagné ? Parlons-en 15 minutes, sans engagement."
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
