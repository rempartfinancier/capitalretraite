import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Contenu.jsx";
import {
  RETRAIT_CAPITAL,
  RETRAITE_PROGRESSIVE_CUMUL as RPC,
  V6_KRACH,
  V7_PROTEGER,
  euros,
  pct,
} from "../components/hypotheses.js";
import { CALC, FAQ } from "../lib/proteger-faq/securiser.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const V = V7_PROTEGER;
const { E, HORIZON, INFL, lignes, prudent, offensif } = CALC;
const RETRAIT = RETRAIT_CAPITAL.retraitAnnuelSequence;
const RESERVES = V6_KRACH.anneesReserveGrille.map((a) => ({ a, montant: RETRAIT * a, part: ((RETRAIT * a) / E.capital) * 100 }));
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const milieu = lignes[1];

const sources = [
  V.sources.spAv,
  V.sources.inseeInflation,
  V.sources.inseeIpcNov2026,
  V.sources.spLivretA,
  V.sources.amfEpargnants,
];

export default function GuideSecuriserCapitalRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Sécuriser son capital avant la retraite : le glissement progressif</h1>
          <p className="sub">
            Publié le {V.maj} · mis à jour le {V.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            le glissement progressif consiste à réduire peu à peu la part d'actions d'un capital à l'approche du départ.
            Dans notre exemple de {euros(E.capital)}, une baisse de {pct(E.baissePct)} des actions coûte {pct(offensif.perte)} du
            capital avec {pct(offensif.part)} en actions, {pct(milieu.perte)} avec {pct(milieu.part)} et {pct(prudent.perte)} avec{" "}
            {pct(prudent.part)}. En contrepartie, le rendement attendu baisse et l'inflation reste un risque. La bonne part
            d'actions dépend de vos autres revenus, de vos dépenses et de la date du départ.
          </EnBref>

          <p>
            Quelques années avant le départ, votre capital est important et il vous reste peu de temps pour rattraper une baisse.
            Sécuriser paraît alors évident, mais la prudence a aussi un prix. Nous chiffrons les deux : ce que coûte une baisse
            selon la part en actions, et ce que vous abandonnez en réduisant cette part. Si les marchés ont déjà chuté, lisez plutôt{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach juste avant la retraite : que faire</a>. Pour choisir entre
            les supports d'un contrat, voyez{" "}
            <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">assurance-vie : fonds en euros ou UC à 55 ans</a>.
            Nos autres guides sur le sujet sont réunis dans{" "}
            <a href="/proteger-son-epargne">protéger son épargne</a>, et les bases dans le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["principe", "Qu'est-ce que le glissement progressif ?"],
              ["sequence", "Pourquoi le risque est-il le plus fort juste avant la retraite ?"],
              ["effet", "Que change la part en actions face à une baisse ?"],
              ["prix", "Combien coûte la prudence ?"],
              ["inflation", "Un capital sécurisé est-il protégé de l'inflation ?"],
              ["reserve", "Une réserve de retraits aide-t-elle ?"],
              ["quand", "Quand commencer à sécuriser ?"],
              ["marge", "Peut-on aussi reporter le départ ou cumuler emploi et retraite ?"],
              ["pour-qui", "Quand sécuriser a du sens, et quand moins"],
              ["erreurs", "Erreurs fréquentes et limites"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
            ]}
          />

          <h2 id="principe">Qu'est-ce que le glissement progressif ?</h2>
          <Reponse>
            Le glissement progressif, ou désensibilisation, consiste à transférer par étapes une partie du capital
            investi en actions vers des supports plus stables, comme les fonds en euros, à mesure que la retraite approche.
            Il réduit l'exposition aux marchés au moment où une baisse serait le plus difficile à rattraper, sans l'éliminer.
          </Reponse>
          <Definition terme="Désensibilisation">
            réduction progressive de la part du capital exposée aux marchés d'actions avant une échéance, en plusieurs
            arbitrages (des transferts d'un support à l'autre) étalés dans le temps.
          </Definition>
          <p>
            Certains contrats et plans d'épargne retraite le proposent de façon automatique sous le nom de gestion à
            horizon ; vous pouvez aussi le faire vous-même. Ce guide traite des pertes de marché. La défaillance d'une banque ou d'un
            assureur est un autre risque, couvert dans la limite de plafonds que nous expliquons dans nos guides sur la{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie de l'assurance-vie</a> et la{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>.
          </p>

          <h2 id="sequence">Pourquoi le risque est-il le plus fort juste avant la retraite ?</h2>
          <Reponse>
            Pendant la phase d'épargne, une baisse peut être compensée par les versements suivants, achetés à bas prix.
            Au départ, le capital est au plus haut et les retraits commencent : vendre pendant la baisse fige la perte.
            Ce risque de séquence des rendements dépend de l'ordre des années plus que de leur moyenne.
          </Reponse>
          <p>
            Une perte demande un gain plus grand pour être effacée : après une baisse de {pct(E.baissePct)}, il faut environ{" "}
            {pct(Math.round((1 / (1 - E.baissePct / 100) - 1) * 100))} de hausse pour revenir au point de départ. Si vous
            retirez de l'argent en même temps, le rattrapage devient encore plus difficile. Nous comparons deux séquences de
            rendements de même moyenne dans le guide{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach juste avant la retraite</a> et dans l'analyse des{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la retraite par capitalisation</a>.
          </p>

          <h2 id="effet">Que change la part en actions face à une baisse ?</h2>
          <Reponse>
            Elle change l'ampleur de la perte. Sur {euros(E.capital)}, une baisse de {pct(E.baissePct)} des actions retire{" "}
            {euros(offensif.perteEuros)} avec {pct(offensif.part)} en actions, {euros(milieu.perteEuros)} avec{" "}
            {pct(milieu.part)} et {euros(prudent.perteEuros)} avec {pct(prudent.part)}, en supposant que le reste du
            capital ne bouge pas.
          </Reponse>
          <Tableau
            legende={`Effet d'une baisse de ${pct(E.baissePct)} des actions sur un capital de ${euros(E.capital)}, selon la part en actions (le reste est supposé stable)`}
            colonnes={["Part en actions", "Baisse du capital", "Perte en euros", "Capital après la baisse", "Hausse nécessaire pour revenir au départ"]}
            lignes={lignes.map((l) => [
              pct(l.part),
              pct(l.perte),
              euros(l.perteEuros),
              euros(l.apres),
              `${dec(l.rebond)} %`,
            ])}
          />
          <p>
            <strong>Hypothèses.</strong> Capital de {euros(E.capital)}, partie hors actions supposée stable
            (aucune baisse), baisse de {pct(E.baissePct)} appliquée une fois aux seules actions. Une baisse plus forte reste
            possible, tout comme une baisse des supports dits « stables ». Sur un fonds en euros, la garantie du capital tient à la solvabilité de l'assureur et aux plafonds
            de garantie ; une unité de compte n'en offre aucune.
          </p>

          <h2 id="prix">Combien coûte la prudence ?</h2>
          <Reponse>
            Réduire la part d'actions limite la perte en cas de baisse, mais abaisse aussi le rendement attendu en cas de
            hausse, ce qu'on appelle le coût d'opportunité. Avec nos hypothèses, {euros(E.capital)} laissent {euros(prudent.reel)} après{" "}
            {HORIZON} ans avec {pct(prudent.part)} en actions, contre {euros(offensif.reel)} avec {pct(offensif.part)}, en euros d'aujourd'hui.
          </Reponse>
          <Tableau
            legende={`Rendement réel supposé et capital après ${HORIZON} ans, sans baisse ni retrait, selon la part en actions (euros constants)`}
            colonnes={["Part en actions", "Rendement réel annuel supposé", `Capital après ${HORIZON} ans`, "Écart avec la part la plus prudente"]}
            lignes={lignes.map((l) => [
              pct(l.part),
              `${dec(l.rendement, 2)} %`,
              euros(l.reel),
              l === prudent ? "—" : `+ ${euros(l.reel - prudent.reel)}`,
            ])}
          />
          <p>
            <strong>Hypothèses.</strong> Rendement réel (après inflation) de {pct(E.rendementReelActions)} par an pour les
            actions et de {pct(E.rendementReelEuros)} pour les supports en euros, constants, sans frais détaillés ni
            rééquilibrage. Nous avons choisi ces taux pour le calcul et rien ne les garantit. Sur une période donnée, les actions
            peuvent faire moins bien que les supports prudents, et l'écart de{" "}
            {euros(offensif.reel - prudent.reel)} peut alors disparaître ou s'inverser. Les frais comptent aussi : voir{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">frais de gestion : effet sur 20 ans</a>.
          </p>

          <h2 id="inflation">Un capital sécurisé est-il protégé de l'inflation ?</h2>
          <Reponse>
            Non. Un support prudent dont le rendement est inférieur à
            la hausse des prix perd du pouvoir d'achat. Avec {pct(INFL)} d'inflation annuelle constante, {euros(E.capital)}{" "}
            qui ne rapporteraient rien ne vaudraient plus que {euros(CALC.valeurInflation)} d'aujourd'hui après {HORIZON} ans.
          </Reponse>
          <p>
            Le chiffre de {pct(INFL)} est le glissement annuel de novembre 2026, résultat provisoire de l'INSEE (définitif
            attendu en décembre) ; l'inflation moyenne de 2025 était de {pct(V.inflation[2025])}. Les prix évoluent de manière
            irrégulière : supposer une inflation constante sur {HORIZON} ans est une simplification. Le rendement
            des fonds en euros en 2025 ({pct(V.fondsEurosRendement2025)}, net de frais de gestion, avant impôts et
            prélèvements sociaux) ne préjuge pas de celui des années suivantes. Le sujet est détaillé dans{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h2 id="reserve">Une réserve de retraits aide-t-elle ?</h2>
          <Reponse>
            Oui, en complément du glissement. Quelques années de retraits gardées sur un support stable peuvent vous
            éviter de vendre des actions en pleine baisse. Pour {euros(RETRAIT)} retirés chaque année, prévoir{" "}
            {V6_KRACH.anneesReserveGrille[0]} à {V6_KRACH.anneesReserveGrille[V6_KRACH.anneesReserveGrille.length - 1]} ans
            de réserve revient à immobiliser de {euros(RESERVES[0].montant)} à{" "}
            {euros(RESERVES[RESERVES.length - 1].montant)}.
          </Reponse>
          <p>
            Une réserve vous fait gagner du temps, sans supprimer le risque. Plus elle est grande, moins votre capital est exposé aux
            marchés, avec le coût d'opportunité vu plus haut. Le montant à prévoir selon le nombre d'années couvertes, et la façon
            de moduler vos retraits, sont détaillés dans{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : réserve de liquidité et parades</a>.
            Vous pouvez la placer sur des livrets ou un fonds en euros. Vérifiez alors les plafonds de
            la <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a> et la{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie de l'assurance-vie</a>.
          </p>

          <h2 id="quand">Quand commencer à sécuriser ?</h2>
          <Reponse>
            Plusieurs années avant le départ, sans qu'il existe d'âge idéal. Avancez la date si votre capital doit fournir une
            grande partie de vos revenus. Commencer très tôt coûte du rendement attendu ; attendre le dernier moment laisse tout le
            capital exposé à une baisse tardive.
          </Reponse>
          <ul>
            <li><strong>Plusieurs années avant le départ :</strong> faire le point sur la part en actions et sur les besoins de revenu.</li>
            <li><strong>Par étapes :</strong> vendre en plusieurs fois, pour ne pas tout jouer sur le cours d'un seul jour.</li>
            <li><strong>Au départ :</strong> décider de la réserve de retraits et du mode de sortie (capital, retraits ou rente).</li>
            <li><strong>Chaque année :</strong> réexaminer le plan, les frais et les règles applicables.</li>
          </ul>
          <p>
            Vous pouvez garder davantage d'actions si vous avez d'autres revenus à la retraite, si vous pouvez réduire vos dépenses
            en cas de coup dur ou si une partie du capital est destinée à vos héritiers. Testez ces hypothèses dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Pour la forme de sortie, voyez{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>. Si vous avez encore
            du temps devant vous, commencez par{" "}
            <a href="/guide/preparer-sa-retraite-a-50-ans">préparer sa retraite à 50 ans</a>.
          </p>

          <h2 id="marge">Peut-on aussi reporter le départ ou cumuler emploi et retraite ?</h2>
          <Reponse>
            Oui. Reporter de quelques mois le départ peut laisser au capital le temps de se redresser,
            sans certitude, et réduit la durée des retraits. Le cumul emploi-retraite ou la retraite progressive permettent aussi de
            retarder les retraits sur le capital, sous conditions et dans le respect des règles du régime.
          </Reponse>
          <p>
            La retraite progressive est ouverte, pour les pensions prenant effet depuis le 1er septembre 2025, à partir de{" "}
            {RPC.ageRetraiteProgressive} ans, avec une quotité de travail de {RPC.quotiteMin} % à {RPC.quotiteMax} % d'un
            temps complet pour un salarié du privé. Les règles du cumul emploi-retraite changent pour les pensions prenant
            effet à partir du 1er janvier 2027. Ces dispositifs dépendent de la carrière, de l'employeur et du régime : ils
            ne sont ni automatiques ni garantis. Voir{" "}
            <a href="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul emploi-retraite</a>{" "}
            et <a href="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite : comment ça marche</a>.
          </p>

          <h2 id="pour-qui">Quand sécuriser a du sens, et quand moins</h2>
          <PourQui
            pour={[
              "Votre départ est proche et le capital financera une part importante de vos revenus.",
              "Vous supporteriez mal une forte baisse, financièrement ou psychologiquement.",
              "Vos autres revenus (pensions, loyers) ne suffiraient pas à couvrir vos dépenses.",
              "Vous avez fixé à l'avance les étapes et la réserve de retraits.",
            ]}
            pasPour={[
              "Votre capital n'est qu'un complément et le départ est lointain : sécuriser tôt coûte du rendement attendu.",
              "Votre épargne est surtout destinée à être transmise, dans longtemps, et vous pouvez supporter une baisse.",
              "Vous vous apprêtez à tout vendre d'un coup après une baisse, sous le coup de l'émotion.",
              "Vous n'avez pas encore regardé l'effet de l'inflation, des frais et de la fiscalité du contrat.",
            ]}
          />

          <h2 id="erreurs">Erreurs fréquentes et limites</h2>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Tout sécuriser d'un coup, au pire moment, après une baisse déjà subie.</li>
            <li>Confondre « capital garanti » et « sans risque » : la garantie du capital dépend de l'assureur et de ses limites, et ne couvre ni l'inflation ni une défaillance au-delà des plafonds.</li>
            <li>Ignorer les frais et la fiscalité des arbitrages, qui peuvent varier d'un contrat à l'autre.</li>
            <li>Oublier l'inflation : un capital stable en euros n'est pas stable en pouvoir d'achat.</li>
            <li>Garder tout le capital sur un seul établissement ou un seul assureur sans regarder les plafonds de garantie (voir <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">diversifier son épargne</a>).</li>
          </ul>
          <h3>Limites</h3>
          <ul>
            <li>Les exemples reposent sur des hypothèses simples (poche stable, rendements constants) qui ne se vérifieront pas à l'identique.</li>
            <li>Une baisse peut aussi toucher les supports réputés prudents, notamment en cas de hausse brutale des taux.</li>
            <li>Les règles fiscales et celles des contrats peuvent changer : voir <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">ce qui peut changer, ce qui protège</a>.</li>
            <li>Le calcul ne tient pas compte de vos autres revenus, de vos impôts ni de vos dépenses.</li>
          </ul>

          <ARetenir
            points={[
              `Une baisse de ${pct(E.baissePct)} des actions coûte de ${pct(prudent.perte)} à ${pct(offensif.perte)} du capital selon la part en actions (${pct(prudent.part)} à ${pct(offensif.part)}), dans notre exemple.`,
              "Sécuriser réduit le risque de séquence mais a un coût : un rendement attendu plus faible.",
              "L'inflation et les plafonds de garantie par établissement restent à surveiller.",
              "Procédez par étapes, avec une réserve de retraits et, si besoin, un départ reporté ou un cumul emploi-retraite.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Si votre capital doit payer une bonne partie de vos dépenses, réduisez les actions par étapes et gardez quelques
            années de retraits à l'abri des marchés. N'allez pas pour autant jusqu'à tout mettre en fonds en euros sans y
            réfléchir : votre retraite peut durer longtemps et l'inflation continuera de jouer. Si votre pension couvre déjà
            la plupart de vos besoins, vous avez moins de raisons de vous presser. Aucune répartition ne met à l'abri d'une
            perte en capital. Le niveau de la pension varie beaucoup selon le statut :
            voir les espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <p>
            Faites une première estimation dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>, ou parlons-en lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pensez aussi à passer vos contrats en revue avec la{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list sur la protection de l'épargne</a>. Tous nos guides
            sont classés sur la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : tous nos guides"],
              ["/guide/krach-avant-la-retraite-que-faire", "Krach juste avant la retraite : que faire"],
              ["/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans", "Assurance-vie : fonds en euros ou UC à 55 ans"],
              ["/guide/proteger-son-epargne-de-l-inflation", "Protéger son épargne de l'inflation"],
              ["/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque", "Fonds en euros ou unités de compte : où est le risque"],
              ["/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition", "Diversifier son épargne"],
              ["/guide/retraite-progressive-ou-cumul-emploi-retraite", "Retraite progressive ou cumul emploi-retraite"],
              ["/guide/rente-viagere-ou-retraits-programmes", "Rente viagère ou retraits programmés"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          {/* À VÉRIFIER : rendements réels de l'exemple (4 % actions, 0,5 % euros) = hypothèses d'illustration de V7_PROTEGER.exempleSecurisation ; aucune source de marché. */}
          {/* À VÉRIFIER : règles du cumul emploi-retraite pour les pensions à compter du 1er janvier 2027 (RETRAITE_PROGRESSIVE_CUMUL, source service-public) */}
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont fictifs et reposent sur les
              hypothèses affichées. Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
              en capital. Les garanties citées ont des plafonds et des conditions. Les règles citées sont celles connues au{" "}
              {V.maj} et susceptibles d'évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Faire le point sur la protection de votre épargne : un point de départ pour votre bilan retraite." />
    </>
  );
}
