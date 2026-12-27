import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S28 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideCalendrierPreparation.meta.js";

export default function GuideCalendrierPreparation() {
  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Ce qu'il faut vérifier et décider à 20, 10 et 5 ans du départ, puis l'année où vous arrêtez."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            À 20 ans du départ, vérifiez vos droits et commencez à épargner. À 10 ans, chiffrez l'écart entre votre future pension et vos besoins, puis décidez d'un éventuel rachat. À 5 ans, fixez votre date et préparez la cession du cabinet et la sortie de votre épargne. Ce calendrier est un cadre général, pas un conseil personnalisé.
          </EnBref>
          <Sommaire
            items={[
              ["pourquoi", "Pourquoi s'y prendre si tôt ?"],
              ["vingt-ans", "Que faire à 20 ans du départ ?"],
              ["dix-ans", "Que faire à 10 ans du départ ?"],
              ["cinq-ans", "Que faire à 5 ans du départ ?"],
              ["annee-depart", "Que faire l'année du départ ?"],
              ["professions", "Le calendrier est-il le même pour toutes les professions ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Date de départ possible">
            âge à partir duquel un assuré peut liquider sa retraite, qui dépend de sa génération et de sa durée d'assurance et peut différer d'une caisse ou d'un régime à l'autre ; elle ne se confond pas avec l'âge auquel il choisit réellement de partir.
          </Definition>

          <h2 id="pourquoi">Pourquoi s'y prendre si tôt ?</h2>
          <Reponse>
            Parce que certaines décisions ne se rattrapent pas. L'épargne a besoin de temps, le rachat de trimestres et le choix de votre rémunération demandent quelques années de recul, et une cession de cabinet se prépare plusieurs années à l'avance. Avec une tâche principale par période, vous ne découvrez pas tout au dernier moment.
          </Reponse>
          <p>
            Les âges et durées d'assurance requis dépendent de la génération : le calendrier légal a été modifié par la loi de financement de la Sécurité sociale pour 2026 (voir <LienPL slug="actualites-reformes-retraite-liberaux" />), et les caisses appliquent ensuite leurs propres règles complémentaires. Pour vous y retrouver, voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>.
          </p>
          <p>
            Ces repères de 20, 10 et 5 ans n'ont rien de réglementaire : décalez-les selon votre carrière et votre caisse. Les règles de rachat et de retraite progressive citées plus bas sont celles de décembre 2026 ; elles peuvent changer. Les guides de chaque profession sont réunis sur la page <Link to="/professions-liberales">professions libérales</Link>.
          </p>

          <h2 id="vingt-ans">Que faire à 20 ans du départ ?</h2>
          <Reponse>
            Faites le point sur vos droits et prenez l'habitude d'épargner. Consultez votre relevé de carrière sur Info Retraite, repérez les caisses auxquelles vous avez cotisé, les trimestres ou les points qui manquent, et commencez, si vos revenus le permettent, à mettre de côté chaque mois pour la retraite, même une petite somme.
          </Reponse>
          <ul>
            <li>Ouvrir son compte Info Retraite et celui de sa caisse ; vérifier que les périodes d'activité et de changement de statut figurent bien au relevé.</li>
            <li>Comprendre à quoi servent ses cotisations : base, complémentaire, invalidité-décès. Voir <LienPL slug="cotisations-retraite-liberaux-regimes" />.</li>
            <li>Comparer l'ordre de grandeur de sa future pension à son revenu : <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.</li>
            <li>Choisir un premier placement (PER, assurance-vie, immobilier) selon son horizon et sa tolérance au risque : <LienPL slug="per-madelin-liberaux" />.</li>
            <li>Avant de passer en société ou de prendre un associé, regarder ce que cela change pour la protection sociale et la retraite.</li>
          </ul>

          <h2 id="dix-ans">Que faire à 10 ans du départ ?</h2>
          <Reponse>
            Chiffrez. Estimez votre pension, comparez-la au revenu dont vous aurez besoin, faites établir le prix d'un rachat de trimestres ou de points et décidez combien mettre de côté chaque année. C'est aussi le moment de vous demander ce que vaut votre cabinet et qui pourrait le reprendre, sans attendre les derniers mois.
          </Reponse>
          <ul>
            <li>Demander une estimation indicative de retraite (simulateur de la caisse, Info Retraite, <Link to="/simulateur-retraite">simulateur retraite</Link>) et la comparer à ses dépenses futures.</li>
            <li>Examiner le rachat de trimestres : jusqu'à {C.rachatTrimestresMax} trimestres au total, entre {C.rachatAgeMin} ans et {C.rachatAgeMax} ans, coût variable selon l'âge et les revenus : <LienPL slug="rachat-trimestres-points-liberaux" />.</li>
            <li>Calculer ce que des versements sur un PER ou un contrat Madelin font économiser dans sa tranche d'imposition : <LienPL slug="deduction-fiscale-retraite-liberaux" />.</li>
            <li>Revoir la répartition de son épargne et le risque accepté ; diversifier réduit le risque de perte, sans l'éliminer.</li>
            <li>Commencer à réfléchir à la transmission du cabinet (valeur, repreneur possible, calendrier) : <LienPL slug="transmission-cabinet-patientele-retraite" />.</li>
          </ul>

          <h2 id="cinq-ans">Que faire à 5 ans du départ ?</h2>
          <Reponse>
            Fixez une date de départ et organisez tout autour : cession du cabinet ou baisse d'activité, retraite progressive ou cumul si vous voulez arrêter en douceur, sortie de votre épargne. Réduisez aussi peu à peu la part de vos placements les plus volatils, au moins pour l'argent dont vous aurez besoin les premières années.
          </Reponse>
          <ul>
            <li>Confirmer la date de départ possible selon sa génération, sa durée d'assurance et les règles de sa caisse (voir les âges légaux dans <LienPL slug="actualites-reformes-retraite-liberaux" />).</li>
            <li>Examiner la retraite progressive (dès {C.progressiveAge} ans pour les pensions prenant effet depuis le 1er septembre 2025, avec {C.progressiveTrimestres} trimestres tous régimes de base confondus) et le cumul emploi-retraite : <LienPL slug="cumul-emploi-retraite-liberal" />.</li>
            <li>Fixer le calendrier de cession : évaluation à jour, repreneur, période d'accompagnement : <LienPL slug="transmission-cabinet-patientele-retraite" />.</li>
            <li>Préparer la sortie de son épargne : rente, retraits ou capital, selon le placement et sa fiscalité.</li>
            <li>Relire tous ses contrats d'un seul coup : <LienPL slug="offre-bilan-retraite-professions-liberales" />.</li>
          </ul>

          <h2 id="annee-depart">Que faire l'année du départ ?</h2>
          <Reponse>
            Déposez votre demande de retraite auprès de chaque caisse ou via Info Retraite, plusieurs mois avant la date souhaitée, avec toutes les pièces demandées. Prévenez vos clients ou vos patients, réglez les formalités d'arrêt d'activité, puis vérifiez que chaque régime a bien fait son premier versement et que le montant est juste.
          </Reponse>
          <p>
            Le délai de dépôt varie d'une caisse à l'autre : demandez-le à chacune, et commencez tôt, car les pièces à réunir sont nombreuses. Chaque régime calcule sa pension de son côté ; si vous en oubliez un, son versement attendra. Dressez donc la liste de tous ceux où vous avez des droits, y compris au titre d'anciens emplois salariés ou d'une première profession, à partir de votre relevé de carrière inter-régimes. Si vous comptez continuer à travailler, tranchez la question du cumul avant de déposer votre demande, car vos revenus de l'année suivante en dépendent : voir le guide sur le <LienPL slug="cumul-emploi-retraite-liberal">cumul emploi-retraite d'un libéral</LienPL>.
          </p>

          <h2 id="professions">Le calendrier est-il le même pour toutes les professions ?</h2>
          <Reponse>
            Non. Le régime de base des libéraux est commun, mais les complémentaires, les âges de liquidation, la retraite progressive ou le cumul varient selon la caisse. Un médecin, un avocat, un architecte ou un infirmier n'ont ni les mêmes taux de cotisation ni les mêmes points. Suivez l'ordre des étapes, mais vérifiez chaque règle auprès de votre caisse.
          </Reponse>
          <Tableau
            colonnes={["Quand", "Priorité", "Ce que vous devez avoir en main"]}
            lignes={[
              ["20 ans", "Connaître ses droits, commencer à épargner", "Relevés vérifiés, première épargne, ordre de grandeur de pension"],
["10 ans", "Chiffrer l'écart et décider", "Estimation, décision sur le rachat et l'épargne, première idée de la valeur du cabinet"],
["5 ans", "Organiser le départ", "Date visée, calendrier de cession, plan de sortie de l'épargne"],
              ["Année du départ", "Déposer les demandes", "Dossiers déposés auprès de chaque caisse"],
            ]}
            legende="Repères d'organisation, non un calendrier réglementaire. Les échéances légales (âge, durée d'assurance) dépendent de la génération."
          />
          <p>
            Pour regarder ensemble vos caisses, vos contrats et l'écart estimé, demandez un <Link to="/bilan-retraite">bilan retraite</Link>. Le plafond de la Sécurité sociale, qui sert de référence à plusieurs règles, est de {euros(C.pass2026)} en 2026. Les sources ci-dessous renvoient aux pages d'accueil des organismes ; cherchez-y la rubrique qui vous concerne.
          </p>

          <ARetenir
            points={[
              "20 ans avant : vérifier ses relevés Info Retraite et ceux de sa caisse, comprendre ses régimes, commencer à épargner si la situation le permet.",
              "10 ans avant : chiffrer l'écart de retraite, étudier le rachat de trimestres, fixer son effort d'épargne et commencer à préparer la transmission du cabinet.",
              "5 ans avant : fixer la date de départ, caler la cession, examiner retraite progressive et cumul, puis déposer les demandes l'année du départ.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Info Retraite — compte personnel et relevé de carrière", url: "https://www.info-retraite.fr/" },
              { label: "CNAVPL — Retraite de base des professions libérales", url: "https://www.cnavpl.fr/" },
              { label: "Cipav — Racheter des trimestres pour la retraite", url: "https://www.lacipav.fr/" },
              { label: "Assurance retraite — Retraite progressive", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/je-souhaite-partir-plus-tot/retraite-progressive.html" },
              { label: "Service-public.gouv.fr — Suspension de la réforme des retraites : qui est concerné ? (A18825, 27 février 2026)", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18825" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "comparatif-caisses-retraite-liberaux",
              "per-madelin-liberaux",
              "pension-moyenne-taux-remplacement-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "transmission-cabinet-patientele-retraite",
              "offre-bilan-retraite-professions-liberales",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
