import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  CADRE_FONCTIONNAIRE,
  RENDEMENTS,
  FISCALITE,
  HYPOTHESES_MAJ,
  euros,
  pct,
} from "../components/hypotheses.js";

export default function GuideRetraiteFonctionnaires() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Fonction publique</span>
          <h1>Retraite des fonctionnaires : quelles spécificités, et comment la compléter ?</h1>
          <p className="sub">
            Ce qui entre dans le calcul de votre pension, ce que deviennent vos primes et comment
            compléter avec un PER, une assurance-vie ou un PEA. Règles citées au{" "}
            {CADRE_FONCTIONNAIRE.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> la pension d'un fonctionnaire se calcule sur le
              traitement indiciaire (le salaire de base lié à l'indice du poste, hors primes) des
              six derniers mois de carrière. Les primes, qui représentent souvent une part
              significative de la rémunération selon les corps, ne comptent que très partiellement,
              dans un régime distinct, le RAFP (retraite additionnelle de la fonction publique).
              Beaucoup d'agents publics découvrent donc au moment du départ un montant inférieur à
              ce qu'ils attendaient. Plus vos primes pèsent lourd, plus vous avez intérêt à épargner
              de votre côté, sur un PER (plan d'épargne retraite), une assurance-vie ou un PEA (plan
              d'épargne en actions).
            </p>
          </div>
          <p>
            Vous êtes enseignant, agent hospitalier, cadre territorial ou fonctionnaire d'État, et
            vous avez fait une simulation sur votre compte retraite en ligne. Le montant affiché est
            plus bas que prévu. Vous touchez pourtant des primes chaque mois, parfois conséquentes,
            et elles semblent à peine compter dans l'estimation. Avez-vous mal lu, ou le simulateur
            est-il incomplet ?
          </p>
          <p>
            Ni l'un ni l'autre. Le régime de retraite des fonctionnaires a été conçu à une époque où
            les primes étaient marginales dans la rémunération publique. Leur part a augmenté
            depuis, et les règles de calcul n'ont pas suivi dans les mêmes proportions.
          </p>
          <p>
            Le calcul exact d'une pension (taux de liquidation, durée de services, bonifications
            éventuelles) dépend de paramètres légaux qui évoluent et varient selon le corps et la
            génération. Nous expliquons ici le mécanisme et les repères stables, pour que vous
            puissiez décider combien épargner et où. Les durées et les âges exacts sont à lire sur
            votre compte individuel retraite (accessible sur info-retraite.fr). Vous pouvez aussi
            interroger votre service RH, votre caisse de retraite (SRE pour la fonction publique
            d'État, CNRACL pour les fonctions publiques territoriale et hospitalière) ou consulter
            le site rafp.fr.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#calcul-pension">Comment se calcule la pension d'un fonctionnaire ?</a></li>
              <li><a href="#rafp">Le RAFP, la retraite additionnelle sur les primes</a></li>
              <li><a href="#categorie-active">Catégorie active ou sédentaire : l'âge de départ</a></li>
              <li><a href="#decoit">Pourquoi la pension est-elle souvent plus basse que prévu ?</a></li>
              <li><a href="#completer">PER, assurance-vie, PEA : comment un fonctionnaire peut-il compléter sa retraite ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Par où commencer ?</a></li>
            </ol>
          </div>

          <h2 id="calcul-pension">Comment se calcule la pension d'un fonctionnaire ?</h2>
          <p>
            La fonction publique ne calcule pas les retraites comme le secteur privé. Dans le régime
            général (salariés du privé), la pension se
            calcule sur les 25 meilleures années de salaire, primes comprises, dans la limite du
            plafond de la Sécurité sociale. Dans la fonction publique, on retient le traitement
            indiciaire (le salaire de base, déterminé par l'indice correspondant au grade et à
            l'échelon détenus, hors primes et indemnités) des six derniers mois d'activité.
          </p>
          <p>
            On applique ensuite à ce traitement un taux de liquidation (le pourcentage retenu pour
            la pension). Il dépend de la durée de services et de bonifications effectivement
            accomplie par rapport à une durée de référence, qui augmente progressivement selon la
            génération de naissance, comme dans l'ensemble des régimes de retraite français. S'y
            ajoutent une décote (minoration si la durée requise n'est pas atteinte) ou une surcote
            (majoration en cas de trimestres supplémentaires au-delà du taux plein). Le principe est
            proche de celui du régime général, que nous expliquons dans le guide sur <a href="/guide/surcote-decote-retraite">la
            surcote et la décote</a>, mais les paramètres propres à la fonction publique (durées,
            plafonds, âges pivots) ne sont pas strictement identiques.
          </p>
          <p>
            Le taux de liquidation maximal est de {CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire} %
            du traitement de référence (code des pensions civiles et militaires de retraite,
            situation {CADRE_FONCTIONNAIRE.maj}). Ce taux n'est atteint que si la durée de services
            et de bonifications requise est remplie ; les durées en trimestres sont fixées par
            des textes qui évoluent au fil des réformes et diffèrent selon l'année de naissance.
            Un exemple chiffré avec ce taux figure dans notre{" "}
            <a href="/guide/retraite-cadre-ou-fonctionnaire-comparaison">comparaison cadre et
            fonctionnaire</a>. Pour les paramètres applicables à votre corps et à votre génération,
            consultez votre service des ressources humaines, votre espace personnel sur
            info-retraite.fr ou le site service-public.fr. Revérifiez-les de temps en temps : la
            réglementation a changé rapidement ces dernières années.
          </p>
          <div className="note">
            <p>
              Cette page explique un mécanisme et ne simule pas votre pension. Pour une estimation
              personnelle, partez de votre relevé de carrière et des simulateurs officiels
              (info-retraite.fr).
            </p>
          </div>

          <h2 id="rafp">Le RAFP, la retraite additionnelle sur les primes</h2>
          <p>
            Comme les primes échappent largement au calcul de la pension principale, le législateur
            a créé en 2005 un régime spécifique : le RAFP, retraite additionnelle de la fonction
            publique. C'est un régime obligatoire, par points. L'agent et son employeur versent
            chaque année des cotisations assises sur les primes et indemnités (dans une certaine
            limite). Elles sont converties en points, puis les points en rente (ou, sous certaines
            conditions de faible montant, en capital) au moment du départ à la retraite.
          </p>
          <p>
            Une part des primes contribue donc à la retraite, mais le RAFP ne donne qu'un
            complément. Le taux de cotisation et le plafond de primes pris en compte sont fixés par
            la réglementation et peuvent évoluer. Plutôt que de citer un chiffre qui serait vite
            daté, nous vous renvoyons au site rafp.fr, qui publie les paramètres à jour, votre
            relevé de points RAFP (consultable sur info-retraite.fr) et une estimation de rente en
            fonction des points accumulés.
          </p>
          <p>
            À nos yeux, le RAFP est utile mais ne peut pas combler l'écart entre la rémunération
            totale perçue pendant la carrière et la base de calcul de la pension principale. Les
            cotisations ne portent que sur une fraction plafonnée des primes, et les rentes RAFP,
            rapportées au nombre d'années de carrière, restent en général modestes comparées à
            l'écart en jeu. Pour le reste, il faut compter sur une épargne personnelle, dont nous
            parlons plus bas.
          </p>

          <h2 id="categorie-active">Catégorie active ou sédentaire : l'âge de départ</h2>
          <p>
            Tous les corps de la fonction publique ne partent pas au même âge. La catégorie
            sédentaire regroupe la majorité des emplois administratifs et de bureau. La catégorie
            active réunit des emplois classés ainsi en raison de risques particuliers ou de fatigue
            exceptionnelle : certains corps de la police, de l'administration pénitentiaire, des
            sapeurs-pompiers professionnels, ou une partie des personnels soignants et paramédicaux,
            par exemple. Ces agents bénéficient, en principe, d'un âge d'ouverture des droits à la
            retraite plus précoce, en contrepartie de la pénibilité ou de la spécificité de leurs
            fonctions.
          </p>
          <p>
            Cet âge diffère selon la catégorie, le corps d'appartenance et surtout la génération de
            naissance, puisque les réformes successives l'ont progressivement relevé, y compris pour
            la catégorie active. Le classement d'un emploi en catégorie active répond en outre à des
            critères réglementaires fixés statut par statut : un même métier peut, selon l'employeur
            ou le statut, ne pas être classé de la même façon. Ne vous fiez donc pas au cas d'un
            collègue ou d'un autre corps. Posez la question à votre service RH ou consultez
            service-public.fr.
          </p>
          <p>
            Partir plus tôt a une contrepartie. Sauf carrière commencée tôt, vous aurez cotisé moins
            d'années au moment du départ, ce qui peut jouer sur le taux de liquidation final selon
            les règles en vigueur pour votre génération. Un départ anticipé au titre de la catégorie
            active ne garantit donc pas une pension pleine. Demandez une estimation à la date visée
            avant de décider, et regardez ce que votre épargne devrait compléter.
          </p>

          <h2 id="decoit">Pourquoi la pension est-elle souvent plus basse que prévu ?</h2>
          <p>
            À cause des primes, le plus souvent. Dans de nombreux corps (enseignement, filière
            administrative, filière technique territoriale, certains corps hospitaliers), les primes
            et indemnités peuvent représenter une part non négligeable de la rémunération mensuelle
            nette : prime de fonctions et de résultats, indemnités de sujétions, heures
            supplémentaires, NBI, régimes indemnitaires divers selon l'employeur. Les disparités
            sont très fortes selon les corps, les grades et les employeurs. Cet argent fait partie
            de votre niveau de vie, mais il n'entre que très partiellement dans le calcul de la
            retraite, de façon indirecte et plafonnée, par le RAFP.
          </p>
          <p>
            Pour un salarié du privé, la règle est différente. Dans le régime général, la
            totalité du salaire brut (dans la limite du plafond de la Sécurité sociale, primes
            comprises) entre en compte dans le calcul des 25 meilleures années. Un cadre du privé
            qui perçoit une part variable importante la retrouve donc, pour l'essentiel, dans sa
            future pension. Un agent public dont la rémunération est comparable, primes incluses,
            n'en retrouvera qu'une fraction, puisque la référence reste le traitement indiciaire des
            six derniers mois.
          </p>
          <p>
            Beaucoup d'agents s'en aperçoivent tard, à la première simulation sérieuse. Personne ne
            s'est trompé, ni l'administration ni l'agent : la pension est calculée sur une partie
            seulement de la rémunération. Cet écart se connaît des années à l'avance. Prenez votre
            dernier bulletin de paie, séparez le traitement indiciaire des primes, et vous saurez
            quelle part de votre revenu ne comptera presque pas dans la pension principale. C'est
            cette part que l'épargne peut compenser, et plus vous vous y prenez tôt, plus l'effort
            mensuel est supportable. Refaites le calcul si vous changez de poste, de corps ou
            d'employeur, puisque le régime indemnitaire peut être très différent d'un endroit à
            l'autre.
          </p>

          <h2 id="completer">PER, assurance-vie, PEA : comment un fonctionnaire peut-il compléter sa retraite ?</h2>
          <p>
            Les placements disponibles sont les mêmes pour tous les Français, fonctionnaires
            compris. Il s'agit de financer la différence entre le niveau de vie souhaité à la
            retraite et la pension attendue. Pour un agent public, le dosage tient compte d'une
            pension de base stable d'un côté et de primes mal prises en compte de l'autre. La
            pension assure un revenu régulier à vie, sur lequel vous pouvez compter pour les
            dépenses courantes. L'épargne finance le reste : c'est elle qui remplace la part de
            votre revenu actuel versée en primes.
          </p>
          <p>
            <strong>Le PER (plan d'épargne retraite)</strong> permet de déduire les versements
            volontaires du revenu imposable, dans une certaine limite annuelle. L'avantage est
            d'autant plus net que la tranche marginale d'imposition (TMI, le taux d'imposition qui
            s'applique à la dernière tranche de revenu) est élevée au moment du versement. Il peut
            avoir du sens pour un agent dont la TMI baissera sensiblement à la retraite. Il en a
            moins si elle doit rester la même, puisque la sortie est elle aussi fiscalisée, en rente
            ou en capital. Pensez également au blocage : l'épargne du PER n'est pas disponible avant
            la retraite, sauf cas de déblocage anticipé prévus par la loi, dont l'achat de la
            résidence principale. Notre guide <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir
            un PER ?</a> passe en revue les questions à se poser avant de se décider.
          </p>
          <p>
            <strong>L'assurance-vie</strong> est plus souple : pas de plafond de versement, argent
            disponible à tout moment (voir notre article sur <a href="/guide/meilleure-assurance-vie-retraite">la
            meilleure assurance-vie pour préparer sa retraite</a>). Après huit ans de détention, la
            fiscalité s'allège, avec un abattement annuel sur les gains rachetés de{" "}
            {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule ou{" "}
            {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple soumis à imposition commune,
            et un taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} sous conditions (barème en
            vigueur en {HYPOTHESES_MAJ}). Elle complète bien un PER, car elle peut aussi servir
            avant la retraite, pour les études des enfants ou un projet immobilier.
          </p>
          <p>
            <strong>Le PEA (plan d'épargne en actions)</strong> est souvent sous-utilisé. Après cinq
            ans de détention, les plus-values des actions ou des ETF actions (fonds cotés en bourse
            répliquant un indice) sont exonérées d'impôt sur le revenu, seuls les prélèvements
            sociaux restant dus. Il convient à un horizon long, par exemple à un fonctionnaire à 15
            ou 20 ans de la retraite, qui a le temps de laisser passer une forte baisse avant
            d'avoir besoin de l'argent. Les grands indices actions mondiaux ont historiquement
            délivré
            des moyennes annualisées de l'ordre de {pct(RENDEMENTS.ucActionsLongTerme.min)} à{" "}
            {pct(RENDEMENTS.ucActionsLongTerme.max)} sur {RENDEMENTS.ucActionsLongTerme.periode}{" "}
            (indices type MSCI World, dividendes réinvestis, en euros, avant frais et fiscalité).
            Cette moyenne de très long terme a été obtenue au prix d'années fortement négatives, et
            les performances passées ne préjugent en rien des performances futures. N'y mettez pas
            votre épargne de sécurité : la valeur du plan peut varier fortement.
          </p>
          <p>
            Pour répartir entre les trois, regardez le nombre d'années avant votre départ, votre TMI
            actuelle et celle que vous aurez à la retraite, l'argent dont vous pourriez avoir besoin
            d'ici là et les baisses que vous supportez. Notre guide <a href="/guide/meilleure-enveloppe-retraite">quelle
            est la meilleure enveloppe pour préparer sa retraite</a> compare les cas un par un. Un
            agent proche du départ, qui aura besoin de son épargne rapidement, n'a pas intérêt à la
            placer comme un collègue qui a encore 20 ans devant lui. Les indépendants doivent eux
            aussi compléter leur retraite obligatoire, pour d'autres raisons : voyez notre article <a href="/guide/retraite-independants-per-ou-madelin">PER
            ou Madelin pour les indépendants</a>.
          </p>
          <p>
            Deux autres possibilités jouent sur la date de départ plutôt que sur l'épargne. Le
            rachat de trimestres (années d'études ou années incomplètes) peut, selon les cas, avoir
            un effet sur la décote ou permettre un départ plus tôt. Son coût et son intérêt se
            calculent avant de payer : voir notre guide <a href="/guide/combien-coute-rachat-trimestres-retraite">combien
            coûte le rachat de trimestres</a>. Et si vous souhaitez continuer à exercer après la
            liquidation de votre pension, le cumul emploi-retraite obéit, dans la fonction publique
            comme dans le privé, à des règles spécifiques que notre article <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul
            emploi-retraite, comment ça marche</a> explique pas à pas.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Les primes comptent-elles vraiment pour zéro dans le calcul de la pension ?</h3>
          <p>
            Elles n'entrent pas dans la pension principale, calculée sur le traitement indiciaire
            des six derniers mois. Elles alimentent en revanche, dans une limite fixée par
            règlement, le RAFP, qui verse un complément en rente (ou en capital pour de faibles
            montants). L'écart avec le niveau de vie vécu reste souvent significatif.
          </p>
          <h3>Comment savoir si mon corps relève de la catégorie active ?</h3>
          <p>
            Le classement répond à des critères réglementaires fixés statut par statut ; il ne se
            déduit pas de l'intitulé du métier. Interrogez votre service des ressources humaines
            et consultez votre relevé sur info-retraite.fr ; service-public.fr recense les
            grandes familles de corps concernées.
          </p>
          <h3>Le RAFP suffit-il à compenser la faible prise en compte des primes ?</h3>
          <p>
            Rarement en totalité : les cotisations RAFP portent sur une fraction plafonnée des
            primes, et la rente reste souvent modeste au regard de l'écart de rémunération. Une
            épargne personnelle peut prendre le relais, avec les risques propres à chaque placement.
          </p>
          <h3>Un fonctionnaire a-t-il intérêt à ouvrir un PER plutôt qu'une assurance-vie ?</h3>
          <p>
            Le PER est intéressant si votre tranche marginale d'imposition est élevée aujourd'hui et
            doit baisser à la retraite, mais il bloque l'épargne jusque-là, hors cas de déblocage
            prévus par la loi. Si vous pouvez avoir besoin de l'argent avant, l'assurance-vie reste
            disponible. Les deux sont souvent complémentaires ; notre guide <a href="/guide/faut-il-ouvrir-un-per">faut-il
            ouvrir un PER ?</a> détaille les critères de décision.
          </p>
          <h3>La réforme des retraites a-t-elle changé les règles pour la fonction publique ?</h3>
          <p>
            Les réformes successives ont relevé progressivement les âges et les durées requises
            dans tous les régimes, fonction publique comprise. Les paramètres applicables dépendent
            de votre génération et de votre situation : vérifiez-les sur info-retraite.fr ou
            auprès de votre service RH.
          </p>
          <h3>Est-il utile de faire un bilan retraite quand on est fonctionnaire ?</h3>
          <p>
            Oui, surtout si vos primes pèsent lourd dans votre rémunération. Le
            bilan croise votre relevé de carrière, votre situation RAFP, votre fiscalité et vos
            objectifs, pour situer l'écart à couvrir. Il ne constitue pas un conseil personnalisé.
          </p>
          <h3>Faut-il se méfier des simulateurs en ligne génériques ?</h3>
          <p>
            Les simulateurs officiels (info-retraite.fr) font référence : ils s'appuient sur votre
            relevé réel. Un simulateur générique, comme notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>, calcule à partir d'hypothèses
            affichées. Il sert à tester des scénarios, une fois votre estimation officielle en main.
          </p>

          <h2 id="synthese">Par où commencer ?</h2>
          <p>
            Téléchargez votre estimation officielle sur info-retraite.fr et votre relevé de points
            RAFP. Comparez leur total avec ce que vous gagnez aujourd'hui, primes comprises :
            l'écart sera d'autant plus grand que votre part indemnitaire est élevée. Vérifiez aussi
            l'âge auquel vous pouvez partir, qui varie selon que votre corps relève de la catégorie
            active ou sédentaire.
          </p>
          <p>
            Vous saurez alors combien il vous manque et de combien d'années vous disposez pour
            l'épargner. Répartissez ensuite l'effort entre PER, assurance-vie et PEA, car un seul de
            ces placements suffit rarement à tous les besoins. Pour fixer le montant et choisir un
            mode de gestion, lisez <a href="/guide/combien-faut-il-epargner-pour-la-retraite">combien
            faut-il épargner pour la retraite</a> et <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion
            pilotée ou gestion libre</a>.
          </p>
          <div className="note">
            <p>
              Cet article décrit des mécanismes généraux du régime de retraite de la fonction
              publique ; il ne constitue ni une simulation de votre pension, ni un conseil en
              investissement personnalisé. Les paramètres précis (taux de liquidation, durées de
              services, âges d'ouverture des droits, taux de cotisation RAFP) dépendent de votre
              corps, de votre génération et de votre carrière : vérifiez-les auprès de votre service
              des ressources humaines, sur info-retraite.fr ou sur rafp.fr avant toute décision. Les
              performances passées ne préjugent pas des performances futures. Pour faire le point à
              partir de vos chiffres officiels, vous pouvez demander un <a href="/bilan-retraite">bilan
              retraite gratuit</a>.
            </p>
          </div>
          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/retraite-par-capitalisation">La retraite par capitalisation : principes et limites</a></li>
            <li><a href="/salaries">Espace salariés : contenus dédiés</a> · <a href="/independants">espace indépendants</a> · <a href="/professions-liberales">professions libérales</a></li>
            <li><a href="/guide/capitalisation-retraite-fonctionnaires-independants-cadres">Capitaliser sa retraite : fonctionnaire, indépendant, cadre</a></li>
            <li><a href="/guide/retraite-cadre-ou-fonctionnaire-comparaison">Retraite de cadre ou de fonctionnaire : le calcul comparé</a></li>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension de retraite et son taux de remplacement</a></li>
          </ul>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Fonctionnaire, et vous voulez y voir clair sur votre retraite ?"
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
