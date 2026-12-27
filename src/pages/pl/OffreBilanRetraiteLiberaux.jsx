import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import meta from "./OffreBilanRetraiteLiberaux.meta.js";

const etapes = [
  {
    titre: "Vos caisses et ce que vous avez déjà",
    texte:
      "Nous partons de vos relevés de carrière, caisse de base et caisse complémentaire, puis de votre épargne, de vos contrats, de vos charges et de vos projets. Les règles changent d'une caisse à l'autre : un calcul fait sans ces relevés ne vaut pas grand-chose.",
  },
  {
    titre: "Le revenu que vous visez",
    texte:
      "Combien par mois, à partir de quand, pendant combien de temps ? Nous chiffrons l'objectif avec des hypothèses écrites et datées, que vous pouvez modifier, et nous le comparons aux pensions publiées par les sources officielles.",
  },
  {
    titre: "Les placements possibles",
    texte:
      "PER, assurance-vie, SCPI, immobilier : nous regardons ce que chacun apporte, ce qu'il bloque et comment il est imposé. Pour un libéral, la déduction des versements et l'impôt à la sortie comptent autant que le rendement espéré.",
  },
  {
    titre: "Mise en place et suivi",
    texte:
      "Si vous décidez de poursuivre avec nous, les ouvertures, transferts et versements se font selon les modalités convenues par écrit. Le suivi sert à vérifier que vous restez en ligne avec votre objectif quand vos revenus ou les règles changent.",
  },
  {
    titre: "La sortie et la transmission du cabinet",
    texte:
      "Un capital ne devient pas un revenu tout seul. Il faut décider de l'ordre des retraits, d'un éventuel cumul emploi-retraite et de la cession du cabinet, si cession il y a. Cette partie se prépare bien avant le départ.",
  },
];

const livrables = [
  "Une synthèse écrite de votre situation, caisse par caisse, avec les hypothèses retenues.",
  "Votre objectif de revenu chiffré, avec plusieurs scénarios et leurs limites.",
  "Les pistes d'épargne complémentaire, avec les avantages et les contreparties de chacune.",
  "Un plan d'actions ordonné, que vous mettez en œuvre avec nous ou non.",
];

export default function OffreBilanRetraiteLiberaux() {
  return (
    <>
      <EnTetePL
        eyebrow="Professions libérales"
        h1={meta.h1}
        sub="Ce que vos caisses vous verseront, le revenu que vous visez et la façon de financer la différence, jusqu'à la transmission du cabinet."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            nous partons de vos relevés, caisse par caisse, pour savoir où vous en êtes. Nous chiffrons ensuite le revenu que vous visez et les façons d'épargner la différence, avec leurs risques et leurs frais. Le bilan ne garantit ni rendement ni résultat, et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À quels libéraux s'adresse ce bilan ?"],
              ["etapes", "Les cinq étapes, des caisses à la transmission"],
              ["livrables", "Les documents remis"],
              ["perimetre", "Ce que le bilan ne couvre pas"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Les risques d'une épargne retraite"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Bilan retraite d'un professionnel libéral">
            étude écrite qui recense les droits à pension acquis auprès des caisses, chiffre un objectif de revenu à la retraite et présente les pistes d'épargne complémentaire, avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">À quels libéraux s'adresse ce bilan ?</h2>
          <Reponse>
            À ceux qui cotisent à une caisse, médecins, avocats, auxiliaires médicaux, architectes ou experts-comptables, et qui se demandent ce qu'il restera de leurs revenus une fois à la retraite. Il faut pouvoir épargner régulièrement, avoir plusieurs années devant soi et accepter que la valeur d'une épargne investie monte et baisse.
          </Reponse>
          <p>
            Un médecin et un architecte ne cotisent pas à la même caisse, et chaque caisse a ses règles. Avant de venir, regardez la <LienPL slug="pension-moyenne-taux-remplacement-liberaux">pension moyenne et le taux de remplacement des libéraux</LienPL>, puis les <LienPL slug="cotisations-retraite-liberaux-regimes">cotisations et régimes de retraite des libéraux</LienPL>. Vous pouvez aussi comparer les <LienPL slug="comparatif-caisses-retraite-liberaux">caisses de retraite</LienPL>, retrouver le guide de la vôtre dans l'<Link to="/professions-liberales">espace des professions libérales</Link> et obtenir une première estimation avec le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2 id="etapes">Les cinq étapes, des caisses à la transmission</h2>
          <Reponse>
            Nous commençons par vos droits et votre épargne, puis nous chiffrons le revenu que vous visez. Vient ensuite le choix des placements. La mise en place et le suivi n'ont lieu que si vous poursuivez avec nous. La dernière étape porte sur la sortie : l'ordre des retraits et la transmission du cabinet.
          </Reponse>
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
          <p>
            Pour l'étape 3, lisez le guide <LienPL slug="per-madelin-liberaux">PER et Madelin pour les libéraux</LienPL> et le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux">comparatif PER, assurance-vie et SCPI</LienPL>. Vous avez déjà des contrats et c'est surtout eux qui vous préoccupent ? L'<LienPL slug="offre-audit-contrats-madelin-per-liberaux">audit de vos contrats Madelin, PER et assurance-vie</LienPL> les examine un par un.
          </p>

          <h2 id="livrables">Les documents remis</h2>
          <Reponse>
            Tout est écrit : l'état de vos droits caisse par caisse, les hypothèses, l'objectif de revenu et ses limites, les pistes d'épargne avec leurs contreparties, puis un plan d'actions. Vous pouvez donc vérifier nos calculs, ou les montrer à quelqu'un d'autre. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="perimetre">Ce que le bilan ne couvre pas</h2>
          <Reponse>
            Le conseil fiscal personnalisé, l'assistance juridique ou notariale et votre déclaration d'impôt restent l'affaire de vos autres conseils. Aucun rendement ni aucun résultat n'est garanti. Le périmètre exact, y compris l'existence éventuelle d'une gestion sous mandat, est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["État des lieux de la retraite et du patrimoine", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Objectif de revenu chiffré, hypothèses à l'appui", "Assistance juridique ou notariale"],
              ["Pistes d'épargne complémentaire et leurs contreparties", "Garantie de rendement ou de résultat"],
              ["Explication des risques et des frais", "Établissement de votre déclaration d'impôt"],
              ["Réflexion sur le plan de sortie", "Souscription d'un nouveau contrat Madelin (fermé depuis le 1er octobre 2020)"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            La durée de la mission, le nombre de rendez-vous, la fréquence du suivi et les conditions de fin de mission ne sont pas fixés sur cette page : ils sont convenus par écrit avant tout engagement, et vous restez libre de ne pas donner suite. Le premier échange de 15 minutes a pour seul objet de situer votre besoin ; ses conditions vous sont confirmées au moment de la prise de rendez-vous. Pour comprendre les différents modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Les risques d'une épargne retraite</h2>
          <Reponse>
            Une perte de capital selon les supports, l'inflation, une vie plus longue que prévu, de l'argent bloqué, des frais, des règles fiscales qui changent. Les statuts réglementaires d'EXP Capital peuvent être vérifiés sur le registre de l'ORIAS, et les règles des caisses sur le site de la CNAVPL ou de chaque caisse.
          </Reponse>

          <ARetenir
            points={[
              "Tout part de vos relevés de carrière, caisse de base et caisse complémentaire.",
              "La transmission du cabinet se prépare avec le reste, bien avant la date de départ.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
              { label: "CNAVPL — Caisse nationale d'assurance vieillesse des professions libérales", url: "https://www.cnavpl.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "comparatif-per-assurance-vie-scpi-liberaux",
              "offre-audit-contrats-madelin-per-liberaux",
              "comparatif-caisses-retraite-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/accompagnement-retraite-capitalisation", "L'accompagnement retraite par capitalisation"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Vos caisses, votre épargne, votre cabinet : faisons le point en 15 minutes." />
    </>
  );
}
