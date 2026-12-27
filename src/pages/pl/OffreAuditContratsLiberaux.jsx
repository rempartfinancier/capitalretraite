import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { PL_S21 as C } from "../../components/hypotheses-pl.js";
import meta from "./OffreAuditContratsLiberaux.meta.js";

const checklist = [
  ["Frais", "Ce qui est prélevé à l'entrée, chaque année sur le contrat et sur les supports, à chaque arbitrage, et en cas de transfert."],
  ["Supports", "Part du fonds en euros et des unités de compte, gestion libre ou pilotée, risque de perte en capital et façon dont il évolue dans le temps."],
  ["Garanties", "Prévoyance ou rente attachée au contrat, conditions et exclusions, bénéficiaires désignés."],
  ["Conditions de sortie", "Capital, rente ou mélange des deux, cas de déblocage anticipé, ancienneté, clause de transfert."],
  ["Fiscalité", "Traitement des versements passés et imposition à la sortie, d'après les textes officiels en vigueur."],
  ["Place dans l'ensemble", "Doublons entre contrats, poids dans le patrimoine, lien avec ce que votre caisse vous versera."],
];

const etapes = [
  {
    titre: "Collecte des pièces",
    texte: "Vous nous envoyez les conditions générales, les relevés annuels et le détail des frais. S'il manque une pièce, nous la listons et nous indiquons que l'examen est partiel.",
  },
  {
    titre: "Examen selon la check-list",
    texte: "Nous reprenons les six points contrat par contrat. Pas de note globale : elle masquerait par exemple un contrat cher qui porte une garantie que vous ne retrouveriez plus.",
  },
  {
    titre: "Rapprochement avec votre exercice",
    texte: "Nous rapportons ces éléments à votre profession, à la date où vous comptez arrêter, au risque que vous acceptez et à l'argent que vous devez garder disponible.",
  },
  {
    titre: "Restitution écrite",
    texte: "Vous lisez nos constats, les options possibles (conserver, compléter, transférer) et ce à quoi il faut faire attention. Vous décidez.",
  },
];

const livrables = [
  "Une fiche par contrat, avec ses caractéristiques, les frais relevés, les supports et les conditions de sortie.",
  "Les options possibles pour chacun, ce qu'elles coûtent et ce qu'elles font perdre ou gagner.",
  "La liste de ce que nous n'avons pas pu vérifier, faute de pièce ou de source officielle.",
  "Un plan d'actions ordonné, que vous mettez en œuvre avec nous ou non.",
];

export default function OffreAuditContratsLiberaux() {
  return (
    <>
      <EnTetePL
        eyebrow="Professions libérales"
        h1={meta.h1}
        sub="Vous avez un Madelin, un PER ou une assurance-vie et vous ne savez plus bien ce qu'il y a dedans ? Nous relisons vos contrats et nous vous remettons nos constats par écrit."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            l'audit relit les contrats que vous avez déjà : Madelin, PER, assurance-vie. Vous saurez ce qu'ils coûtent, ce qu'ils garantissent et comment on en sort, puis ce que vous auriez à gagner ou à perdre en les gardant ou en les transférant. Nous ne faisons ni conseil fiscal ni conseil juridique, et aucun rendement n'est garanti.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "Pour quels libéraux ?"],
              ["checklist", "Les six points examinés"],
              ["deroule", "Le déroulé et les pièces à réunir"],
              ["madelin", "Garder ou transférer un Madelin"],
              ["livrables", "Ce que vous recevez"],
              ["limites", "Ce que l'audit ne comprend pas"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Les risques d'un transfert"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Audit de contrats">
            examen écrit de contrats déjà souscrits (Madelin, PER, assurance-vie), qui en relève les frais, les supports, les garanties et les conditions de sortie, puis présente les options possibles avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">Pour quels libéraux ?</h2>
          <Reponse>
            Pour les libéraux qui ont déjà un ou plusieurs contrats d'épargne retraite ou d'assurance-vie et n'en connaissent plus les frais ni les conditions exactes. Il faut pouvoir retrouver les documents du contrat. Et il faut accepter une réponse nuancée : l'audit décrit des options, sans promettre de résultat.
          </Reponse>
          <p>
            Pour arriver avec les bonnes questions, lisez le guide <LienPL slug="per-madelin-liberaux">PER et Madelin pour les libéraux</LienPL>, puis ceux sur la <LienPL slug="deduction-fiscale-retraite-liberaux">déduction fiscale des versements retraite</LienPL> et sur les <LienPL slug="cotisations-retraite-liberaux-regimes">cotisations et régimes de retraite des libéraux</LienPL>. Si vous n'avez encore aucun contrat, c'est le <LienPL slug="offre-bilan-retraite-professions-liberales">bilan retraite pour professions libérales</LienPL> qu'il vous faut.
          </p>

          <h2 id="checklist">Les six points examinés sur chaque contrat</h2>
          <Reponse>
            Nous regardons les frais, les supports et leur risque, les garanties, les conditions de sortie, la fiscalité et la place du contrat dans votre patrimoine. La même grille sert pour un Madelin, un PER ou une assurance-vie, ce qui permet de les comparer entre eux sans les réduire à une note.
          </Reponse>
          <Tableau colonnes={["Point examiné", "Ce que l'on regarde"]} lignes={checklist} />
          <p>
            Le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux">comparatif PER, assurance-vie et SCPI</LienPL> et la page <LienPL slug="assurance-vie-scpi-lmnp-liberaux">assurance-vie, SCPI et LMNP pour un libéral</LienPL> expliquent à quoi sert chacun de ces placements.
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
          <h2 id="deroule">Le déroulé et les pièces à réunir</h2>
          <Reponse>
            L'audit suit quatre étapes : vous réunissez les pièces, nous examinons chaque contrat, nous rapprochons le résultat de votre exercice, puis nous vous remettons nos conclusions écrites. La durée tient au nombre de contrats et au temps qu'il faut pour retrouver les documents ; le calendrier est fixé par écrit avant tout engagement.
          </Reponse>
          <p>
            Il nous faut les conditions générales et particulières de chaque contrat, les derniers relevés annuels, le détail des frais et des supports, les avenants éventuels et, pour un Madelin, l'historique des versements. S'il vous manque des pièces, venez quand même : le contrat peut être examiné en partie, et la restitution le dit. Le premier échange de 15 minutes proposé en bas de page sert à préparer l'audit ; il ne vaut pas engagement, et les conditions financières de l'audit sont communiquées par écrit avant toute décision de votre part.
          </p>

          <h2 id="madelin">Garder ou transférer un ancien Madelin</h2>
          <Reponse>
            Le Madelin n'est plus commercialisé depuis le {C.dateFermetureMadelin}. Le vôtre continue pourtant de vivre : vous pouvez le garder ou le transférer vers un PER. Trois choses font pencher la balance, les frais, les garanties et l'ancienneté. Aucun des deux choix n'est le bon pour tous les contrats.
          </Reponse>
          <p>
            La loi encadre le transfert : les frais ne peuvent excéder {C.fraisTransfertMadelinMaxPct} % de l'épargne accumulée pour un contrat détenu depuis moins de {C.anneesFraisTransfertMadelin} ans, et l'opération prend {C.delaiTransfertMadelinMois} mois au maximum. Source : {C.source}. Ces règles peuvent évoluer, et c'est le texte en vigueur à la date de l'opération qui fait foi. Tout est détaillé dans notre guide sur le <LienPL slug="per-madelin-liberaux">PER et le Madelin des libéraux</LienPL> ; une version générale existe aussi pour les indépendants : <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</Link>.
          </p>

          <h2 id="livrables">Ce que vous recevez</h2>
          <Reponse>
            Vous recevez une synthèse écrite. Chaque contrat y a sa fiche, avec ses frais et ses caractéristiques, suivie des options possibles et de leurs contreparties. Nous y ajoutons la liste de ce qui n'a pas pu être vérifié et un plan d'actions. Le contenu exact et le format sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="limites">Ce que l'audit ne comprend pas</h2>
          <Reponse>
            Nous ne donnons pas de conseil fiscal personnalisé, n'assurons pas d'assistance juridique ou notariale et n'établissons pas votre déclaration d'impôt. Nous ne souscrivons ni ne transférons rien à votre place, et nous ne garantissons ni rendement ni résultat. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["Examen écrit de vos contrats existants", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Description des frais, supports et conditions de sortie", "Assistance juridique ou notariale"],
              ["Options possibles avec leurs contreparties", "Garantie de rendement ou de résultat"],
              ["Liste des points non vérifiables", "Établissement de votre déclaration d'impôt"],
              ["Plan d'actions que vous restez libre de suivre ou non", "Souscription d'un nouveau contrat Madelin (fermé depuis le 1er octobre 2020)"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Si une évolution de contrat était envisagée, des commissions pourraient être perçues sur un produit souscrit : vous en seriez informé par écrit avant toute décision. Voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Les risques d'un transfert</h2>
          <Reponse>
            Changer de contrat peut coûter plus que cela ne rapporte : frais de transfert, ancienneté fiscale ou garanties anciennes perdues, perte en capital possible sur les unités de compte, épargne bloquée jusqu'à la retraite dans un PER, règles fiscales qui évoluent. L'audit les décrit, il ne les fait pas disparaître.
          </Reponse>
          <p>
            Un transfert exécuté est difficile à défaire en pratique, et les garanties anciennes (taux de rente, clauses particulières) ne se retrouvent pas toujours dans un contrat récent. Nous listons donc ce qui serait perdu et ce qui serait gagné avant toute décision, et la conclusion peut être de ne rien toucher. Pour replacer ces contrats dans l'ensemble de votre retraite, la page <Link to="/professions-liberales">Retraite des professions libérales</Link> donne accès aux guides par caisse et aux comparatifs, et le <Link to="/simulateur-retraite">simulateur retraite</Link> fournit une première estimation.
          </p>

          <ARetenir
            points={[
              "Un ancien Madelin peut être gardé ou transféré vers un PER : regardez les frais, les garanties et l'ancienneté avant de choisir.",
              "Un transfert se défait difficilement. Les garanties perdues ne se retrouvent pas toujours ailleurs.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "per-madelin-liberaux",
              "deduction-fiscale-retraite-liberaux",
              "comparatif-per-assurance-vie-scpi-liberaux",
              "assurance-vie-scpi-lmnp-liberaux",
              "offre-bilan-retraite-professions-liberales",
              "cotisations-retraite-liberaux-regimes",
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
      <CtaBanner title="Un Madelin, un PER, une assurance-vie à relire ? Parlons-en 15 minutes." />
    </>
  );
}
