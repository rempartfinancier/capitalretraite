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
          <span className="eyebrow">Guide · Protéger son épargne · Avant la retraite</span>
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
            {pct(prudent.part)}. En contrepartie, le rendement attendu baisse et l'inflation reste un risque. Aucune répartition
            n'est recommandée ici : elle dépend de chaque situation.
          </EnBref>

          <p>
            Quelques années avant le départ, le capital constitué pèse lourd et le temps pour compenser une baisse diminue.
            Beaucoup d'épargnants cherchent alors à « sécuriser », sans toujours savoir ce que cela change vraiment. Ce guide
            explique le principe du glissement progressif, chiffre l'effet d'une baisse selon la part en actions, et pose
            aussi le prix de la prudence. Les scénarios détaillés d'un krach sont dans notre guide{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach juste avant la retraite : que faire</a>, et la question
            fonds en euros ou unités de compte est traitée dans{" "}
            <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">assurance-vie : fonds en euros ou UC à 55 ans</a>.
            Ce guide fait partie de l'espace <a href="/proteger-son-epargne">protéger son épargne</a> ; le cadre général
            figure dans le <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["principe", "Qu'est-ce que le glissement progressif ?"],
              ["sequence", "Pourquoi le risque est-il le plus fort juste avant la retraite ?"],
              ["effet", "Que change la part en actions face à une baisse ?"],
              ["prix", "Combien coûte la prudence ?"],
              ["inflation", "Et l'inflation dans tout cela ?"],
              ["reserve", "Une réserve de retraits aide-t-elle ?"],
              ["quand", "Quand commencer à sécuriser ?"],
              ["marge", "Reporter le départ ou cumuler emploi et retraite : une autre marge de manœuvre ?"],
              ["pour-qui", "Pour qui, et dans quels cas moins ?"],
              ["erreurs", "Erreurs fréquentes et limites"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="principe">Qu'est-ce que le glissement progressif ?</h2>
          <Reponse>
            Le glissement progressif, ou désensibilisation, consiste à transférer par étapes une partie du capital
            investi en actions vers des supports plus stables, comme les fonds en euros, à mesure que la retraite approche.
            Il réduit l'exposition aux marchés au moment où une baisse serait le plus difficile à rattraper, sans l'éliminer.
          </Reponse>
          <Definition terme="Désensibilisation">
            réduction progressive de la part du capital exposée aux marchés d'actions avant une échéance, par arbitrages
            successifs plutôt qu'en une seule fois.
          </Definition>
          <p>
            Certains contrats et plans d'épargne retraite le proposent de façon automatique sous le nom de gestion à
            horizon ; il peut aussi se faire à la main. Il faut distinguer deux choses : la protection contre une perte de
            marché, qui relève de ce guide, et la protection contre la défaillance d'un établissement, qui relève des
            plafonds de garantie présentés dans nos guides sur la{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie de l'assurance-vie</a> et la{" "}
            <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a>.
          </p>

          <h2 id="sequence">Pourquoi le risque est-il le plus fort juste avant la retraite ?</h2>
          <Reponse>
            Pendant la phase d'épargne, une baisse peut être compensée par les versements suivants, achetés à bas prix.
            Au départ, le capital est au plus haut et les retraits commencent : vendre pendant la baisse fige la perte.
            C'est le risque de séquence des rendements, qui dépend de l'ordre des années plus que de leur moyenne.
          </Reponse>
          <p>
            Une perte demande un gain plus grand pour être effacée : après une baisse de {pct(E.baissePct)}, il faut environ{" "}
            {pct(Math.round((1 / (1 - E.baissePct / 100) - 1) * 100))} de hausse pour revenir au point de départ. Plus la
            perte est importante au moment de commencer les retraits, plus il est difficile de la compenser. L'effet
            chiffré, avec deux séquences de rendements de même moyenne, est détaillé dans le guide{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach juste avant la retraite</a> et dans l'analyse des{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la retraite par capitalisation</a>.
          </p>

          <h2 id="effet">Que change la part en actions face à une baisse ?</h2>
          <Reponse>
            Elle change l'ampleur de la perte. Sur {euros(E.capital)}, une baisse de {pct(E.baissePct)} des actions retire{" "}
            {euros(offensif.perteEuros)} avec {pct(offensif.part)} en actions, {euros(milieu.perteEuros)} avec{" "}
            {pct(milieu.part)} et {euros(prudent.perteEuros)} avec {pct(prudent.part)}, si le reste du capital est supposé
            stable. Les montants sont illustratifs.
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
            <strong>Hypothèses affichées.</strong> Capital de {euros(E.capital)}, poche hors actions supposée stable
            (aucune baisse), baisse de {pct(E.baissePct)} appliquée une fois aux seules actions. Ce n'est ni une
            prévision ni un événement historique : une baisse plus forte, ou une baisse des supports « stables », reste
            possible. Sur un fonds en euros, la garantie du capital tient à la solvabilité de l'assureur et aux plafonds
            de garantie ; une unité de compte n'en offre aucune.
          </p>

          <h2 id="prix">Combien coûte la prudence ?</h2>
          <Reponse>
            Réduire la part d'actions limite la perte en cas de baisse, mais abaisse aussi le rendement attendu en cas de
            hausse : c'est le coût d'opportunité. Avec nos hypothèses, {euros(E.capital)} laissent {euros(prudent.reel)} après{" "}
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
            rééquilibrage. Ces taux sont des paramètres d'illustration, pas des promesses : les actions peuvent faire
            moins bien que les supports prudents sur une période donnée, et inversement. L'écart de{" "}
            {euros(offensif.reel - prudent.reel)} ne se réalise que si les hypothèses se vérifient, ce qui n'est jamais
            acquis. Pour mesurer l'effet des frais sur la même durée, voir{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">frais de gestion : effet sur 20 ans</a>.
          </p>

          <h2 id="inflation">Et l'inflation dans tout cela ?</h2>
          <Reponse>
            Sécuriser un capital ne le protège pas de l'inflation : un support prudent dont le rendement est inférieur à
            la hausse des prix perd du pouvoir d'achat. Avec {pct(INFL)} d'inflation annuelle constante, {euros(E.capital)}{" "}
            ne valent plus que {euros(CALC.valeurInflation)} d'aujourd'hui après {HORIZON} ans.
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
            Elle peut aider, en complément du glissement : garder sur un support stable quelques années de retraits vise
            à éviter de vendre des actions en pleine baisse. Pour {euros(RETRAIT)} retirés chaque année, prévoir{" "}
            {V6_KRACH.anneesReserveGrille[0]} à {V6_KRACH.anneesReserveGrille[V6_KRACH.anneesReserveGrille.length - 1]} ans
            de réserve revient à immobiliser de {euros(RESERVES[0].montant)} à{" "}
            {euros(RESERVES[RESERVES.length - 1].montant)}.
          </Reponse>
          <p>
            Le tableau détaillé (montant et part du capital selon le nombre d'années couvertes) et la combinaison avec des
            retraits flexibles figurent dans le guide{" "}
            <a href="/guide/krach-avant-la-retraite-que-faire">krach avant la retraite : réserve de liquidité et parades</a>.
            La réserve ne supprime pas le risque : elle gagne du temps. Plus elle est grande, plus la part du capital
            exposée au marché diminue, avec le coût d'opportunité vu plus haut. Une réserve peut être logée sur des
            supports différents (livrets, fonds en euros) dont les plafonds de garantie sont décrits dans nos guides sur
            la <a href="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite">garantie des dépôts</a> et la{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie de l'assurance-vie</a>.
          </p>

          <h2 id="quand">Quand commencer à sécuriser ?</h2>
          <Reponse>
            Il n'existe pas de date légale ni d'âge idéal. Plus le capital est important par rapport au revenu futur et plus
            le départ est proche, plus le risque de séquence compte. Commencer très tôt coûte du rendement attendu ; commencer
            au dernier moment laisse le capital exposé à une baisse tardive.
          </Reponse>
          <ul>
            <li><strong>Plusieurs années avant le départ :</strong> faire le point sur la part en actions et sur les besoins de revenu.</li>
            <li><strong>Par étapes :</strong> arbitrer en plusieurs fois plutôt qu'en une seule date, pour éviter de fixer le calendrier sur un seul jour de marché.</li>
            <li><strong>Au départ :</strong> décider de la réserve de retraits et du mode de sortie (capital, retraits ou rente).</li>
            <li><strong>Chaque année :</strong> réexaminer le plan, les frais et les règles applicables.</li>
          </ul>
          <p>
            Selon votre situation, d'autres éléments pèsent : autres revenus à la retraite, capacité à réduire ses
            dépenses, taille du capital, horizon de transmission. Le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de tester ces hypothèses, et le guide{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a> aide à
            comprendre le choix du mode de sortie. Pour une vue d'ensemble de la phase de préparation, voir{" "}
            <a href="/guide/preparer-sa-retraite-a-50-ans">préparer sa retraite à 50 ans</a>.
          </p>

          <h2 id="marge">Reporter le départ ou cumuler emploi et retraite : une autre marge de manœuvre ?</h2>
          <Reponse>
            Oui, à titre d'option. Reporter de quelques mois le départ peut laisser au capital le temps de se redresser,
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

          <h2 id="pour-qui">Pour qui, et dans quels cas moins ?</h2>
          <PourQui
            pour={[
              "Le départ est proche et le capital financera une part importante du revenu futur.",
              "Une forte baisse serait difficile à supporter, financièrement ou psychologiquement.",
              "Les autres revenus (pensions, loyers) couvrent mal un revenu réduit.",
              "Un plan écrit existe, avec des étapes et une réserve de retraits définies à l'avance.",
            ]}
            pasPour={[
              "Le capital n'est qu'un complément et le départ est lointain : sécuriser tôt coûte du rendement attendu.",
              "L'épargne sert aussi à transmettre, sur un horizon long, avec une capacité réelle à supporter la baisse.",
              "Tout est basculé en une seule fois, après une baisse, sous le coup de l'émotion.",
              "Le choix n'a pas été confronté à l'inflation, aux frais et à la fiscalité du contrat.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter, et quelles sont les limites de cette approche ?</h2>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Tout sécuriser d'un coup, au pire moment, après une baisse déjà subie.</li>
            <li>Confondre « capital garanti » et « sans risque » : la garantie du capital dépend de l'assureur et de ses limites, et ne couvre ni l'inflation ni une défaillance au-delà des plafonds.</li>
            <li>Ignorer les frais et la fiscalité des arbitrages dans un contrat, qui peuvent varier selon l'enveloppe.</li>
            <li>Oublier l'inflation : un capital stable en euros n'est pas stable en pouvoir d'achat.</li>
            <li>Garder tout le capital sur un seul établissement ou un seul assureur sans regarder les plafonds de garantie (voir <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">diversifier son épargne</a>).</li>
          </ul>
          <h3>Limites</h3>
          <ul>
            <li>Les exemples reposent sur des hypothèses simples (poche stable, rendements constants) qui ne se vérifieront pas à l'identique.</li>
            <li>Une baisse peut aussi toucher les supports réputés prudents, notamment en cas de hausse brutale des taux.</li>
            <li>Les règles fiscales et celles des contrats peuvent changer : voir <a href="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie">ce qui peut changer, ce qui protège</a>.</li>
            <li>Aucune méthode ne dispense d'examiner sa situation personnelle.</li>
          </ul>

          <ARetenir
            points={[
              `Une baisse de ${pct(E.baissePct)} des actions coûte de ${pct(prudent.perte)} à ${pct(offensif.perte)} du capital selon la part en actions (${pct(prudent.part)} à ${pct(offensif.part)}), dans notre exemple.`,
              "Sécuriser réduit le risque de séquence mais a un coût : un rendement attendu plus faible.",
              "L'inflation et le plafond de garantie par établissement restent des risques à part entière.",
              "Le calendrier se prépare par étapes, avec une réserve de retraits et, selon la situation, un report ou un cumul.",
            ]}
          />

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Sécuriser son capital avant la retraite revient à arbitrer entre deux risques : subir une baisse au mauvais
            moment, ou renoncer à une partie du rendement attendu et rester exposé à l'inflation. Le glissement progressif
            permet d'étaler cet arbitrage dans le temps ; la réserve de retraits et la flexibilité du calendrier de
            départ peuvent le rendre plus supportable. Aucun niveau n'est bon pour tous, et aucune
            répartition ne met à l'abri d'une perte en capital. Les situations varient selon le statut :
            voir les espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <p>
            Pour chiffrer votre propre calendrier de sécurisation, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> donne un ordre de grandeur ; le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet, si vous le souhaitez, d'en parler. Pour compléter la démarche, voir aussi la{" "}
            <a href="/guide/mon-epargne-est-elle-protegee-checklist">check-list sur la protection de l'épargne</a> et le{" "}
            <a href="/retraite-par-capitalisation">hub retraite par capitalisation</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/proteger-son-epargne", "Protéger son épargne : le hub"],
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
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs.
              Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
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
