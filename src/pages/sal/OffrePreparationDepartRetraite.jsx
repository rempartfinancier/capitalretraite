import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { RETRAITE_PROGRESSIVE_CUMUL as RP } from "../../components/hypotheses.js";
import { SAL_S21 as C } from "../../components/hypotheses-sal.js";
import meta from "./OffrePreparationDepartRetraite.meta.js";

const chantiers = [
  ["Calendrier du départ", "Relevé de carrière, trimestres, date envisagée, délais des démarches, moment où prévenir l'employeur."],
  ["Estimation de pension", "Estimation indicative, régime général et Agirc-Arrco réunis, selon votre carrière et l'âge de départ."],
  ["Rachat éventuel", "Ce que coûte un rachat de trimestres et ce qu'il change pour vous, d'après la source officielle."],
  ["Indemnité de départ", "Départ volontaire ou mise à la retraite, montant prévu par la convention collective, traitement fiscal et social."],
  ["PEE et PER", "Date de disponibilité, conditions de déblocage, capital ou rente, impôt à la sortie."],
  ["Autres contrats", "Contrats d'entreprise et individuels : en sortir, les transférer ou les garder."],
  ["Fin de carrière", "Cumul emploi-retraite ou retraite progressive : conditions, effet sur la pension, rôle de l'employeur."],
];

const etapes = [
  {
    titre: "Où en êtes-vous ?",
    texte: "Relevé de carrière, estimation officielle, documents du PEE et des contrats : nous partons de ces pièces. Nous listons celles qui manquent et précisons quand l'examen est partiel.",
  },
  {
    titre: "Le calendrier à rebours",
    texte: "Nous partons de la date de départ et nous remontons : dépôt de la demande de pension, préavis, déblocages, échéances de l'épargne.",
  },
  {
    titre: "Les choix à faire",
    texte: "Racheter ou non des trimestres, sortir en capital ou en rente, continuer à travailler un peu : nous donnons pour chaque choix le coût, les risques et l'effet sur votre revenu.",
  },
  {
    titre: "Le document final",
    texte: "Une synthèse écrite et un calendrier d'actions. Les décisions restent les vôtres.",
  },
];

const livrables = [
  "Un calendrier jusqu'au départ, avec les échéances et les démarches à anticiper.",
  "Les choix qui s'offrent à vous (rachat, déblocage, cumul, retraite progressive) et leurs contreparties.",
  "Une vue d'ensemble de ce que deviennent votre PEE, votre PER et vos autres contrats.",
  "La liste de ce que nous n'avons pas pu vérifier, faute de pièce ou de source officielle.",
];

export default function OffrePreparationDepartRetraite() {
  return (
    <>
      <EnTeteSal
        eyebrow="Salariés"
        h1={meta.h1}
        sub="Demande de pension, préavis, PEE, PER, indemnité, retraite progressive : beaucoup de décisions tombent dans les deux à cinq dernières années. Nous les remettons dans l'ordre avec vous, par écrit."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            votre départ approche et tout arrive en même temps. Nous construisons un calendrier à partir de la date que vous visez, puis nous examinons l'épargne à débloquer, l'indemnité de départ, un éventuel rachat de trimestres et la fin de carrière. Nous ne garantissons ni pension ni rendement, et nous ne remplaçons pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À quel moment faire appel à nous ?"],
              ["chantiers", "Les sept sujets à régler"],
              ["deroule", "Du point de départ au calendrier"],
              ["epargne", "Débloquer son PEE et son PER"],
              ["indemnite", "L'indemnité de départ"],
              ["fin-carriere", "Cumul emploi-retraite ou retraite progressive"],
              ["livrables", "Ce que vous emportez"],
              ["limites", "Ce que vous devrez faire vous-même"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Les risques de chaque choix"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Accompagnement au départ à la retraite">
            travail écrit qui, à quelques années de la retraite, place les démarches d'un salarié dans un calendrier et décrit ce que deviennent son épargne et son indemnité de départ, ainsi que les options de fin de carrière, avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">À quel moment faire appel à nous ?</h2>
          <Reponse>
            Entre deux et cinq ans avant le départ, environ. C'est assez tôt pour corriger un relevé de carrière ou étudier un rachat, et assez tard pour que la date se précise. Apportez votre relevé et les documents de vos contrats. Nous décrirons des options, sans promettre un montant de pension ni un rendement.
          </Reponse>
          <p>
            Deux lectures pour commencer : <LienSal slug="salarie-proche-retraite-que-faire">ce que fait un salarié proche de la retraite</LienSal> et <LienSal slug="calendrier-preparation-retraite-salarie">le calendrier de préparation à 40, 50 et 55 ans</LienSal>. Si votre départ est plus lointain, <LienSal slug="offre-bilan-retraite-salaries">le bilan retraite du salarié</LienSal> convient mieux.
          </p>

          <h2 id="chantiers">Les sept sujets à régler avant de partir</h2>
          <Reponse>
            Le calendrier, l'estimation de la pension, un éventuel rachat de trimestres, l'indemnité de départ, le PEE et le PER, les autres contrats, la fin de carrière. Ils se tiennent : débloquer un PER l'année où tombe l'indemnité, par exemple, peut augmenter l'impôt. Nous les étudions donc ensemble, avec leurs conditions et leurs contreparties.
          </Reponse>
          <Tableau colonnes={["Chantier", "Ce que l'on examine"]} lignes={chantiers} />
          <p>
            Pour le rachat, lisez <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte le rachat de trimestres</Link> ; pour l'âge de départ, <Link to="/guide/surcote-decote-retraite">la surcote et la décote</Link>.
          </p>
        </div>
      </section>
      <section className="section section-ivoire">
        <div className="container">
          <div className="realites">
            {etapes.map((e, i) => (
              <div className="realite" key={e.titre}>
                <span className="num">{i + 1}</span>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <h2 id="deroule">Du point de départ au calendrier</h2>
          <Reponse>
            Nous faisons le point sur vos pièces, puis nous remontons le temps depuis la date de départ pour placer chaque démarche. Nous examinons ensuite les choix à faire et vous recevez une synthèse écrite. La durée tient surtout au nombre de contrats et aux pièces à retrouver ; elle est précisée, avec le calendrier, par écrit avant tout engagement.
          </Reponse>

          <h2 id="epargne">Débloquer son PEE et son PER au départ</h2>
          <Reponse>
            Le départ à la retraite fait partie des cas prévus pour débloquer l'épargne salariale et le PER. Vous sortirez en capital, en rente ou en plusieurs fois selon le type de plan, et l'impôt n'est pas le même dans chaque cas. Nous lisons le règlement de votre plan et les fiches officielles pour vous dire ce qui s'applique.
          </Reponse>
          <p>
            Pour le détail, voyez <LienSal slug="per-collectif-epargne-salariale-retraite">le guide du PER collectif et de l'épargne salariale</LienSal> et <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE et son PERCO à la retraite</Link>. La <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" rel="noopener">fiche Service-public sur le PER</a> liste les cas de sortie, et les articles L. 3324-10 et suivants du Code du travail encadrent le déblocage de l'épargne salariale. Une sortie en capital d'un PEE ou d'un PER peut modifier l'imposition de l'année. Nous vous expliquons cet effet, sans le chiffrer à votre place.
          </p>

          <h2 id="indemnite">L'indemnité de départ à la retraite</h2>
          <Reponse>
            Le montant minimal dépend de votre convention collective ou de votre contrat. L'impôt et les cotisations changent selon que vous partez de vous-même ou que l'employeur vous met à la retraite. L'indemnité s'ajoute au revenu de l'année où elle est versée : il peut être utile d'en tenir compte pour dater vos autres opérations.
          </Reponse>
          <p>
            Le guide <Link to="/guide/indemnite-depart-retraite-impot-que-faire">indemnité de départ à la retraite : impôt et réinvestissement</Link> aborde l'impôt et l'usage de cette somme. L'Urssaf, le Service-public et le BOFiP publient les règles en vigueur et les éventuels seuils ; nous n'en reprenons aucun ici, faute de pouvoir le dater avec certitude.
          </p>

          <h2 id="fin-carriere">Cumul emploi-retraite ou retraite progressive</h2>
          <Reponse>
            Avec le cumul emploi-retraite, vous touchez votre pension et vous reprenez ou poursuivez une activité, sous conditions. Avec la retraite progressive, vous réduisez votre temps de travail et vous percevez déjà une fraction de la pension ; il faut l'accord de l'employeur. L'âge et la durée d'assurance exigés sont fixés par les textes.
          </Reponse>
          <p>
            Pour les pensions prenant effet depuis le 1er septembre 2025, la retraite progressive est ouverte à partir de {RP.ageRetraiteProgressive} ans avec {RP.trimestresRetraiteProgressive} trimestres, pour une durée de travail comprise entre {RP.quotiteMin} % et {RP.quotiteMax} % d'un temps complet (Service-public, fiche F12842, à reconfirmer avant toute décision).
          </p>
          <p>
            Trois guides détaillent ces règles : <LienSal slug="cumul-emploi-retraite-salarie">le cumul emploi-retraite du salarié</LienSal>, <LienSal slug="carriere-longue-age-depart-salaries">la carrière longue et l'âge de départ</LienSal> et <Link to="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul emploi-retraite</Link>, qui compare les deux.
          </p>

          <h2 id="livrables">Ce que vous emportez</h2>
          <Reponse>
            Une synthèse écrite qui tient en quatre parties : le calendrier d'actions, les choix possibles avec leurs contreparties, une vue d'ensemble de la sortie de votre épargne et la liste des points non vérifiés. Vous pouvez la suivre sans nous. Le contenu exact et le format sont précisés par écrit avant tout engagement.
          </Reponse>
          {/* À COMPLÉTER : liste exacte des livrables et rendez-vous (docs/offre-a-completer.md) */}
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="limites">Ce que vous devrez faire vous-même</h2>
          <Reponse>
            Déposer votre demande de pension et votre déclaration d'impôt, et passer les ordres de déblocage ou de transfert : nous n'effectuons aucune opération à votre place. Nous ne donnons ni conseil fiscal personnalisé ni assistance juridique, et nous ne garantissons ni pension, ni rendement, ni résultat. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["Calendrier de départ et démarches à anticiper", "Dépôt de la demande de pension à votre place"],
              ["Choix possibles et leurs contreparties", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Vue d'ensemble de la sortie du PEE, du PER et des contrats", "Assistance juridique ou négociation avec l'employeur"],
              ["Liste des points non vérifiés", "Garantie de pension, de rendement ou de résultat"],
              ["Plan d'actions que vous restez libre de suivre ou non", "Souscription, déblocage ou transfert à votre place"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Les risques de chaque choix</h2>
          <Reponse>
            Un rachat de trimestres a un coût et son utilité est incertaine. Une sortie d'épargne peut être imposée, des unités de compte peuvent perdre de la valeur, et quitter l'entreprise peut toucher aux droits qui y sont attachés. Les règles changent aussi. Nous vous montrons ces risques avant que vous choisissiez, sans pouvoir les supprimer.
          </Reponse>

          <ARetenir
            points={[
              "Fixez une date de départ envisagée, même provisoire : tout le calendrier en découle.",
              "L'indemnité et une sortie du PER peuvent tomber la même année d'imposition : regardez-les ensemble.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "Assurance retraite — préparer et demander sa retraite", url: "https://www.lassuranceretraite.fr" },
              { label: "Agirc-Arrco — retraite complémentaire", url: "https://www.agirc-arrco.fr" },
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
            ]}
            consultees={C.dateConsultation}
          />
          <LiensSal
            slugs={[
              "salarie-proche-retraite-que-faire",
              "calendrier-preparation-retraite-salarie",
              "cumul-emploi-retraite-salarie",
              "carriere-longue-age-depart-salaries",
              "offre-bilan-retraite-salaries",
              "per-collectif-epargne-salariale-retraite",
            ]}
            autres={[
              ["/salaries", "Espace salariés"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/demande-de-retraite-demarches-calendrier", "Demander sa retraite : démarches"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Départ dans moins de cinq ans ? 15 minutes pour poser les premières dates." />
    </>
  );
}
