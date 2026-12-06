import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { RETRAITE_PROGRESSIVE_CUMUL as RP } from "../../components/hypotheses.js";
import { SAL_S21 as C } from "../../components/hypotheses-sal.js";
import meta from "./OffrePreparationDepartRetraite.meta.js";

const chantiers = [
  ["Calendrier du départ", "Relevé de carrière, trimestres, date de départ envisagée, démarches et délais, information de l'employeur."],
  ["Estimation de pension", "Estimation indicative globale (régime général, Agirc-Arrco), selon la carrière et l'âge de départ."],
  ["Rachat éventuel", "Examen du coût et de l'effet d'un rachat de trimestres, selon la source officielle et la situation."],
  ["Indemnité de départ", "Nature du départ, montant prévu par la convention collective, traitement fiscal et social."],
  ["PEE et PER", "Disponibilité, conditions de déblocage, capital ou rente, fiscalité de la sortie."],
  ["Contrats et sortie", "Contrats d'entreprise et individuels : conditions de sortie, transfert, conservation."],
  ["Fin de carrière", "Cumul emploi-retraite ou retraite progressive : conditions, effets sur la pension et sur l'employeur."],
];

const etapes = [
  {
    titre: "Point sur la situation",
    texte: "Vous transmettez relevé de carrière, estimation officielle, documents du PEE et des contrats. Les pièces manquantes sont listées : un examen partiel est signalé comme tel.",
  },
  {
    titre: "Calendrier à rebours",
    texte: "À partir de la date de départ envisagée, les démarches sont ordonnées dans le temps : délais de la demande de pension, préavis, déblocages, échéances de l'épargne.",
  },
  {
    titre: "Options et contreparties",
    texte: "Chaque option (rachat, déblocage en capital ou en rente, cumul, retraite progressive) est décrite avec ses coûts, ses risques et son effet sur le revenu.",
  },
  {
    titre: "Restitution écrite",
    texte: "Vous recevez une synthèse écrite et un calendrier d'actions. Les décisions restent les vôtres.",
  },
];

const livrables = [
  "Un calendrier de départ avec les échéances et les démarches à anticiper.",
  "Une lecture des options (rachat, déblocage, cumul, retraite progressive) avec leurs contreparties.",
  "Une vue d'ensemble de la sortie du PEE, du PER et des contrats détenus.",
  "La liste des points non vérifiables faute de pièces ou de source officielle.",
];

export default function OffrePreparationDepartRetraite() {
  return (
    <>
      <EnTeteSal
        eyebrow="Salariés — offre"
        h1={meta.h1}
        sub="Un accompagnement écrit pour les deux à cinq dernières années avant le départ : démarches, épargne à débloquer, indemnité et organisation de la fin de carrière."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            l'accompagnement s'adresse aux salariés qui approchent de la retraite. Il ordonne dans le temps les démarches, décrit le devenir du PEE, du PER et des contrats, l'indemnité de départ, un rachat éventuel et les options de fin de carrière, avec leurs contreparties. Il ne garantit aucune pension ni aucun rendement et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À qui s'adresse cet accompagnement ?"],
              ["chantiers", "Quels sujets sont traités ?"],
              ["deroule", "Comment se déroule l'accompagnement ?"],
              ["epargne", "Que deviennent le PEE et le PER au départ ?"],
              ["indemnite", "Que savoir de l'indemnité de départ ?"],
              ["fin-carriere", "Cumul ou retraite progressive : quelles options ?"],
              ["livrables", "Que recevez-vous ?"],
              ["limites", "Que ne faisons-nous pas ?"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Quels risques garder en tête ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Accompagnement au départ à la retraite">
            démarche écrite qui, pour un salarié à quelques années de la retraite, ordonne les démarches dans le temps et décrit, avec leurs contreparties, le devenir de l'épargne, de l'indemnité de départ et les options de fin de carrière.
          </Definition>

          <h2 id="pour-qui">À qui s'adresse l'accompagnement au départ à la retraite ?</h2>
          <Reponse>
            Il s'adresse aux salariés situés environ deux à cinq ans avant leur départ, qui veulent ordonner démarches, épargne et fin de carrière. Il suppose de fournir relevé de carrière et documents des contrats, et d'accepter que l'accompagnement décrive des options sans promettre de montant de pension ni de rendement.
          </Reponse>
          <p>
            Pour situer le cadre, lisez d'abord <LienSal slug="salarie-proche-retraite-que-faire">ce que fait un salarié proche de la retraite</LienSal> et <LienSal slug="calendrier-preparation-retraite-salarie">le calendrier de préparation à 40, 50 et 55 ans</LienSal>. Pour une vue d'ensemble quel que soit l'horizon, voyez <LienSal slug="offre-bilan-retraite-salaries">le bilan retraite du salarié</LienSal>.
          </p>

          <h2 id="chantiers">Quels sujets l'accompagnement traite-t-il ?</h2>
          <Reponse>
            Sept chantiers sont examinés : le calendrier du départ, l'estimation de pension, un rachat éventuel de trimestres, l'indemnité de départ, le devenir du PEE et du PER, la sortie des contrats, et l'organisation de la fin de carrière. Chacun est décrit avec ses conditions et ses contreparties, sans classement.
          </Reponse>
          <Tableau colonnes={["Chantier", "Ce que l'on examine"]} lignes={chantiers} />
          <p>
            Sur le rachat, voyez notre guide <Link to="/guide/combien-coute-rachat-trimestres-retraite">combien coûte le rachat de trimestres</Link> ; sur l'âge de départ, <Link to="/guide/surcote-decote-retraite">la surcote et la décote</Link>.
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
          <h2 id="deroule">Comment se déroule l'accompagnement ?</h2>
          <Reponse>
            L'accompagnement suit quatre temps : point sur la situation et les pièces, calendrier construit à rebours depuis la date de départ envisagée, examen des options avec leurs contreparties, puis restitution écrite. La durée et le calendrier dépendent de votre situation ; ils sont précisés par écrit avant tout engagement.
          </Reponse>

          <h2 id="epargne">Que deviennent le PEE et le PER au moment du départ ?</h2>
          <Reponse>
            Le départ à la retraite fait partie des cas de déblocage prévus pour l'épargne salariale et le PER. Les modalités (capital, rente, fractionnement) et la fiscalité dépendent du type de plan et de ses règles. L'accompagnement les situe à partir du règlement du plan et des fiches officielles.
          </Reponse>
          <p>
            Le détail se trouve dans <LienSal slug="per-collectif-epargne-salariale-retraite">le guide du PER collectif et de l'épargne salariale</LienSal> et dans <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE et son PERCO à la retraite</Link>. La <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" rel="noopener">fiche Service-public sur le PER</a> rappelle les cas de sortie, et les articles L. 3324-10 et suivants du Code du travail encadrent le déblocage de l'épargne salariale. La sortie en capital d'un PEE ou d'un PER peut modifier l'imposition de l'année : l'accompagnement la décrit, sans la chiffrer à votre place.
          </p>

          <h2 id="indemnite">Que savoir de l'indemnité de départ à la retraite ?</h2>
          <Reponse>
            Son montant minimal dépend de la convention collective ou du contrat, et son traitement fiscal et social varie selon la nature du départ (départ volontaire ou mise à la retraite). Elle s'ajoute au revenu de l'année de versement, ce qui peut compter dans le calendrier des autres opérations.
          </Reponse>
          <p>
            Voyez le guide <Link to="/guide/indemnite-depart-retraite-impot-que-faire">indemnité de départ à la retraite : impôt et réinvestissement</Link>. L'Urssaf, le Service-public et le BOFiP publient les règles en vigueur et les éventuels seuils ; aucun montant n'est repris ici faute de pouvoir le dater avec certitude.
          </p>

          <h2 id="fin-carriere">Cumul emploi-retraite ou retraite progressive : quelles options ?</h2>
          <Reponse>
            Le cumul emploi-retraite permet de reprendre ou poursuivre une activité après la liquidation de la pension, sous conditions. La retraite progressive permet de réduire son temps de travail en percevant une fraction de la pension, avec l'accord de l'employeur. Les conditions d'âge et de durée sont fixées par les textes.
          </Reponse>
          <p>
            À titre de repère, la retraite progressive est ouverte, pour les pensions prenant effet depuis le 1er septembre 2025, à partir de {RP.ageRetraiteProgressive} ans avec {RP.trimestresRetraiteProgressive} trimestres, pour une durée de travail comprise entre {RP.quotiteMin} % et {RP.quotiteMax} % d'un temps complet (Service-public, fiche F12842, à reconfirmer avant toute décision).
          </p>
          <p>
            Le cadre est détaillé dans <LienSal slug="cumul-emploi-retraite-salarie">le cumul emploi-retraite du salarié</LienSal>, <LienSal slug="carriere-longue-age-depart-salaries">la carrière longue et l'âge de départ</LienSal> et, côté comparaison, <Link to="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul emploi-retraite</Link>.
          </p>

          <h2 id="livrables">Que recevez-vous à l'issue de l'accompagnement ?</h2>
          <Reponse>
            Vous recevez une synthèse écrite : un calendrier d'actions, une lecture des options avec leurs contreparties, une vue d'ensemble de la sortie de l'épargne et la liste des points non vérifiés. Le contenu exact et le format sont précisés par écrit avant tout engagement.
          </Reponse>
          {/* À COMPLÉTER : liste exacte des livrables et rendez-vous (docs/offre-a-completer.md) */}
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="limites">Que ne faisons-nous pas ?</h2>
          <Reponse>
            L'accompagnement ne comprend ni conseil fiscal personnalisé, ni assistance juridique, ni dépôt de votre demande de pension ou de votre déclaration d'impôt. Il n'offre aucune garantie de pension, de rendement ou de résultat, et ne procède à aucune opération à votre place. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["Calendrier de départ et démarches à anticiper", "Dépôt de la demande de pension à votre place"],
              ["Lecture des options avec leurs contreparties", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Vue d'ensemble de la sortie du PEE, du PER et des contrats", "Assistance juridique ou négociation avec l'employeur"],
              ["Liste des points non vérifiables", "Garantie de pension, de rendement ou de résultat"],
              ["Plan d'actions que vous restez libre de suivre ou non", "Souscription, déblocage ou transfert à votre place"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Quels risques garder en tête ?</h2>
          <Reponse>
            Chaque option comporte des contreparties : coût et utilité incertaine d'un rachat de trimestres, fiscalité de la sortie, perte en capital sur les supports en unités de compte, effet d'un départ sur les droits attachés à l'entreprise et évolution des règles. L'accompagnement les expose pour éclairer la décision, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "L'accompagnement s'adresse aux salariés à deux à cinq ans du départ et ordonne démarches, épargne et fin de carrière.",
              "PEE, PER, indemnité de départ, rachat et cumul obéissent à des règles propres, décrites avec leurs contreparties.",
              "Il ne remplace ni un conseil fiscal, ni une assistance juridique, et ne garantit ni pension ni rendement.",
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
      <CtaBanner title="Un échange de 15 minutes pour préparer votre départ à la retraite de salarié." />
    </>
  );
}
