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
        sub="Une checklist par palier, à 20, 10 et 5 ans du départ, pour savoir quoi vérifier et quoi décider, sans calendrier unique : tout dépend de la génération, de la caisse et de la situation."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un libéral ne dispose pas d'un seul régime mais de plusieurs étages (base, complémentaire, épargne personnelle), et les décisions n'ont pas la même échéance. À environ 20 ans du départ, on vérifie ses droits et on fixe un cap ; à 10 ans, on chiffre l'écart et on arbitre ; à 5 ans, on organise la transition, la cession éventuelle et la demande de retraite. Ce calendrier est un cadre général, pas un conseil personnalisé.
          </EnBref>
          <Sommaire
            items={[
              ["pourquoi", "Pourquoi raisonner par paliers de 20, 10 et 5 ans ?"],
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

          <h2 id="pourquoi">Pourquoi raisonner par paliers de 20, 10 et 5 ans ?</h2>
          <Reponse>
            Parce que les leviers n'ont pas la même durée d'action. L'épargne profite du temps long, le rachat de trimestres et la structuration de la rémunération demandent quelques années, la cession d'un cabinet plusieurs années. Un palier fixe une tâche principale par période, sans garantir un résultat ni remplacer l'avis de sa caisse.
          </Reponse>
          <p>
            Les âges et durées d'assurance requis dépendent de la génération : le calendrier légal a été modifié par la loi de financement de la Sécurité sociale pour 2026 (voir <LienPL slug="actualites-reformes-retraite-liberaux" />), et les caisses appliquent ensuite leurs propres règles complémentaires. Pour situer ces caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux" />.
          </p>
          <p>
            Précision de méthode : les repères de 20, 10 et 5 ans sont des conventions d'organisation proposées par l'éditeur, non des échéances réglementaires. Aucune règle n'impose de s'y tenir, et chacun peut décaler une étape selon sa carrière, sa caisse et son âge réel. Les valeurs de rachat et de retraite progressive citées plus bas reprennent les règles en vigueur à la date de consultation (décembre 2026) ; elles sont susceptibles d'évoluer et se confirment auprès des organismes. L'ensemble des professions couvertes figure dans le <Link to="/professions-liberales">hub des professions libérales</Link>.
          </p>

          <h2 id="vingt-ans">Que faire à 20 ans du départ ?</h2>
          <Reponse>
            À 20 ans du départ, l'objectif est de savoir où l'on en est et de mettre en place des habitudes. On consulte son relevé de carrière sur Info Retraite, on repère les caisses concernées, on identifie les trimestres ou points manquants, et on commence, si la situation le permet, une épargne régulière dédiée à la retraite.
          </Reponse>
          <ul>
            <li>Ouvrir son compte Info Retraite et celui de sa caisse ; vérifier que les périodes d'activité et de changement de statut figurent bien au relevé.</li>
            <li>Comprendre l'architecture de ses régimes : base, complémentaire, éventuel régime d'invalidité-décès. Voir <LienPL slug="cotisations-retraite-liberaux-regimes" />.</li>
            <li>Situer l'ordre de grandeur de sa future pension par rapport à son revenu : <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.</li>
            <li>Choisir une première enveloppe d'épargne (PER, assurance-vie, immobilier) selon son horizon et sa tolérance au risque : <LienPL slug="per-madelin-liberaux" />.</li>
            <li>Si la structure d'exercice peut évoluer (société d'exercice, associés), en examiner l'effet sur la protection sociale et la retraite.</li>
          </ul>

          <h2 id="dix-ans">Que faire à 10 ans du départ ?</h2>
          <Reponse>
            À 10 ans du départ, on passe du constat au chiffrage. On estime la pension attendue, on mesure l'écart avec le revenu souhaité en retraite, on étudie le rachat de trimestres ou de points et on décide du niveau d'épargne à engager. La transmission du cabinet fait l'objet d'un premier cadrage.
          </Reponse>
          <ul>
            <li>Demander une estimation indicative de retraite (simulateur de la caisse, Info Retraite, <Link to="/simulateur-retraite">simulateur retraite</Link>) et la comparer à ses dépenses futures.</li>
            <li>Examiner le rachat de trimestres : jusqu'à {C.rachatTrimestresMax} trimestres au total, entre {C.rachatAgeMin} ans et {C.rachatAgeMax} ans, coût variable selon l'âge et les revenus : <LienPL slug="rachat-trimestres-points-liberaux" />.</li>
            <li>Mesurer l'effet fiscal des versements sur PER ou contrat Madelin selon sa tranche d'imposition : <LienPL slug="deduction-fiscale-retraite-liberaux" />.</li>
            <li>Revoir la répartition de l'épargne entre supports et le niveau de risque accepté, la diversification n'éliminant pas le risque de perte.</li>
            <li>Premier cadrage de la transmission du cabinet : valeur, repreneur possible, calendrier : <LienPL slug="transmission-cabinet-patientele-retraite" />.</li>
          </ul>

          <h2 id="cinq-ans">Que faire à 5 ans du départ ?</h2>
          <Reponse>
            À 5 ans du départ, on organise la transition. On fixe une date de départ visée, on précise le calendrier de cession ou de réduction d'activité, on vérifie la possibilité de retraite progressive ou de cumul, on prépare la sortie de l'épargne et on réduit progressivement l'exposition aux supports volatils si l'horizon se raccourcit.
          </Reponse>
          <ul>
            <li>Confirmer la date de départ possible selon sa génération, sa durée d'assurance et les règles de sa caisse (voir les âges légaux dans <LienPL slug="actualites-reformes-retraite-liberaux" />).</li>
            <li>Examiner la retraite progressive (dès {C.progressiveAge} ans pour les pensions prenant effet depuis le 1er septembre 2025, avec {C.progressiveTrimestres} trimestres tous régimes de base confondus) et le cumul emploi-retraite : <LienPL slug="cumul-emploi-retraite-liberal" />.</li>
            <li>Fixer le calendrier de cession : évaluation à jour, repreneur, période d'accompagnement : <LienPL slug="transmission-cabinet-patientele-retraite" />.</li>
            <li>Préparer la phase de sortie : rente, retraits ou capital, selon l'enveloppe et sa fiscalité.</li>
            <li>Faire un point global sur l'ensemble des contrats : <LienPL slug="offre-bilan-retraite-professions-liberales" />.</li>
          </ul>

          <h2 id="annee-depart">Que faire l'année du départ ?</h2>
          <Reponse>
            L'année du départ, on dépose sa demande de retraite auprès de chaque caisse concernée ou via Info Retraite, plusieurs mois avant la date souhaitée, avec les pièces demandées. On informe ses clients ou patients, on règle les formalités d'arrêt d'activité et on vérifie le premier versement de chaque régime.
          </Reponse>
          <p>
            Nous ne chiffrons volontairement pas de délai de dépôt : il varie selon les caisses et selon les régimes, et doit être confirmé directement auprès de chacune (en pratique, la demande se prépare plusieurs mois à l'avance, d'autant que les pièces à réunir sont nombreuses). Chaque régime liquide sa pension séparément ; un oubli de caisse retarde le versement correspondant. Il est prudent de dresser la liste de tous les régimes ayant enregistré des droits, y compris ceux d'anciens emplois salariés ou d'une ancienne profession, en s'appuyant sur le relevé de carrière inter-régimes. Pour les professionnels qui poursuivent une activité, la question du cumul se pose avant le dépôt, car elle conditionne les revenus de l'année suivante : voir le guide sur le <LienPL slug="cumul-emploi-retraite-liberal" />.
          </p>

          <h2 id="professions">Le calendrier est-il le même pour toutes les professions ?</h2>
          <Reponse>
            Non. Le régime de base des libéraux est commun, mais les complémentaires, les âges de liquidation, la retraite progressive ou le cumul varient selon la caisse. Un médecin, un avocat, un architecte ou un infirmier n'ont ni les mêmes taux de cotisation ni les mêmes points. Cette checklist est un cadre à confronter à sa caisse.
          </Reponse>
          <Tableau
            colonnes={["Palier", "Priorité", "Livrable personnel"]}
            lignes={[
              ["20 ans", "Connaître ses droits et fixer un cap", "Relevés vérifiés, première épargne, ordre de grandeur de pension"],
              ["10 ans", "Chiffrer l'écart et arbitrer", "Estimation, décision sur rachat et épargne, cadrage de la cession"],
              ["5 ans", "Organiser la transition", "Date visée, calendrier de cession, plan de sortie de l'épargne"],
              ["Année du départ", "Déposer les demandes", "Dossiers déposés auprès de chaque caisse"],
            ]}
            legende="Repères d'organisation, non un calendrier réglementaire. Les échéances légales (âge, durée d'assurance) dépendent de la génération."
          />
          <p>
            Pour un point personnalisé sur les caisses de rattachement, les contrats existants et l'écart de retraite estimé, un <Link to="/bilan-retraite">bilan retraite</Link> permet d'objectiver la situation avant de décider. Le niveau de plafond de la Sécurité sociale, qui sert de référence à plusieurs règles, est de {euros(C.pass2026)} en 2026. Les liens de sources ci-dessous renvoient aux pages d'accueil des organismes : les règles précises se lisent dans les rubriques consacrées à chaque sujet, à consulter à la date de votre démarche.
          </p>

          <ARetenir
            points={[
              "20 ans avant : vérifier ses relevés Info Retraite et ceux de sa caisse, comprendre ses régimes, commencer à épargner si la situation le permet.",
              "10 ans avant : chiffrer l'écart de retraite, étudier le rachat de trimestres, arbitrer l'épargne et cadrer la transmission du cabinet.",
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
