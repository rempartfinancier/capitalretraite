import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { SAL_S20 as C } from "../../components/hypotheses-sal.js";
import meta from "./OffreAuditContratsSalaries.meta.js";

const checklist = [
  ["Frais", "Frais d'entrée, frais annuels du contrat et des supports, frais d'arbitrage et de transfert."],
  ["Allocation", "Répartition entre fonds en euros et unités de compte, gestion pilotée ou libre, risque de perte en capital, évolution avec l'âge."],
  ["Conditions de sortie", "Capital, rente ou mixte, âge de sortie, déblocage anticipé, règles propres au contrat d'entreprise."],
  ["Transfert", "Possible ou non, délais, frais éventuels, et ce que vous gardez ou perdez en partant."],
  ["Versements de l'employeur", "Abondement lié au plan d'entreprise, cotisations obligatoires, conséquences si vous quittez l'entreprise."],
  ["Fiscalité", "Régime des versements passés et imposition à la sortie, selon les références officielles en vigueur."],
];

const contrats = [
  ["PER collectif / PEE", "Plan d'entreprise ouvert à tous les salariés, que l'employeur peut abonder.", "Règlement du plan, conditions de déblocage, sort de l'abondement en cas de transfert."],
  ["PER obligatoire / article 83", "Contrat collectif à cotisations définies, obligatoire pour la catégorie de salariés concernée.", "Sortie en rente par principe, peu de déblocages anticipés, sort de l'épargne quand on quitte l'entreprise."],
  ["PER individuel", "Plan que vous ouvrez vous-même, avec des versements volontaires.", "Frais, gestion, déduction des versements, sortie en capital ou en rente."],
  ["Assurance-vie", "Contrat d'épargne sans âge de sortie imposé.", "Frais, supports, ancienneté du contrat, clause bénéficiaire, fiscalité du rachat."],
];

const etapes = [
  {
    titre: "Collecte des pièces",
    texte: "Côté personnel, les conditions générales, les relevés annuels et le détail des frais. Côté entreprise, le règlement du plan et la notice d'information. Ce qui manque est listé, et l'examen est alors signalé comme partiel.",
  },
  {
    titre: "Examen selon la check-list",
    texte: "Six points par contrat, avec les avantages et les contreparties de chacun. Nous ne donnons pas de note globale.",
  },
  {
    titre: "Rapprochement avec votre carrière",
    texte: "Pensez-vous rester dans l'entreprise, en changer, partir bientôt à la retraite ? La réponse change l'intérêt de chaque contrat, tout comme le risque que vous acceptez et l'argent dont vous aurez besoin.",
  },
  {
    titre: "Restitution écrite",
    texte: "Vous recevez nos constats, les options (conserver, compléter, transférer) et les points à surveiller. C'est vous qui tranchez.",
  },
];

const livrables = [
  "Une fiche par contrat : caractéristiques, frais relevés, allocation, conditions de sortie.",
  "Les options possibles, avec leurs contreparties et leur coût éventuel.",
  "Ce que verse votre employeur (abondement ou cotisations) et ce qu'il faut faire pour ne pas le perdre.",
  "La liste de ce que nous n'avons pas pu vérifier, faute de document ou de source officielle.",
];

export default function OffreAuditContratsSalaries() {
  return (
    <>
      <EnTeteSal
        eyebrow="Salariés"
        h1={meta.h1}
        sub="PER collectif, article 83, PEE, puis peut-être un PER ou une assurance-vie à vous : les contrats s'empilent au fil des employeurs. Nous les relisons et nous vous écrivons ce qu'ils contiennent, ce qu'ils coûtent et comment en sortir."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            nous relisons vos contrats d'entreprise (PER collectif, article 83, PEE) et vos contrats personnels (PER, assurance-vie). Vous saurez ce qu'ils coûtent, comment ils sont investis, quand vous pourrez en sortir et quel abondement vous perdriez en les transférant. L'audit ne garantit aucun rendement et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "Cet audit est-il pour vous ?"],
              ["contrats", "Les contrats que nous relisons"],
              ["checklist", "Ce que nous regardons"],
              ["deroule", "Les quatre étapes de l'audit"],
              ["abondement", "Ne pas perdre l'abondement de l'employeur"],
              ["livrables", "Le document remis"],
              ["limites", "Ce qui reste en dehors de l'audit"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Les risques à peser avant un transfert"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Audit de contrats retraite">
            lecture écrite de contrats déjà souscrits, d'entreprise (PER collectif, PER obligatoire, article 83, PEE) ou individuels (PER, assurance-vie), qui décrit leurs frais, leur allocation, leurs conditions de sortie et de transfert, et présente les options possibles avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">Cet audit est-il pour vous ?</h2>
          <Reponse>
            Oui, si vous avez au moins un contrat d'épargne retraite, choisi par votre entreprise ou par vous, dont vous ne connaissez plus bien les frais ni les conditions de sortie. Vous devrez nous en fournir les documents. Nous vous dirons ce qui est possible, sans vous promettre de résultat.
          </Reponse>
          <p>
            Chaque type de contrat a son guide : <LienSal slug="article-83-per-obligatoire-salarie">l'article 83 et le PER obligatoire</LienSal>, <LienSal slug="per-collectif-epargne-salariale-retraite">le PER collectif et l'épargne salariale</LienSal>, <LienSal slug="per-individuel-salarie">le PER individuel du salarié</LienSal>. Si vous voulez surtout savoir combien vous toucherez à la retraite, voyez plutôt le <LienSal slug="offre-bilan-retraite-salaries">bilan retraite du salarié</LienSal>.
          </p>

          <h2 id="contrats">Les contrats que nous relisons</h2>
          <Reponse>
            D'un côté, ceux de l'entreprise : PER collectif, PER obligatoire ou article 83, PEE. De l'autre, ceux que vous avez ouverts vous-même : PER et assurance-vie. Les règles de versement, de sortie et de transfert ne sont pas les mêmes, et nous les examinons donc un par un.
          </Reponse>
          <Tableau colonnes={["Contrat", "Principe", "Points d'attention"]} lignes={contrats} />
          <p>
            Les trois formes de PER sont mises côte à côte dans <LienSal slug="comparatif-per-individuel-collectif-article-83">le comparatif PER individuel, collectif et obligatoire</LienSal>.
          </p>

          <h2 id="checklist">Ce que nous regardons dans chaque contrat</h2>
          <Reponse>
            Les frais, l'allocation et son risque, les conditions de sortie, le transfert, ce que verse l'employeur, la fiscalité. Nous décrivons les six points pour chaque contrat, sans classement, et nous lisons ensemble les frais et l'abondement : l'abondement peut compenser une partie des frais.
          </Reponse>
          <Tableau colonnes={["Point examiné", "Ce que l'on regarde"]} lignes={checklist} />
          <p>
            Vos versements volontaires sont-ils déductibles, et dans quelle limite ? Voyez <LienSal slug="deduction-fiscale-retraite-salaries">la déduction fiscale retraite du salarié</LienSal>.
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
          <h2 id="deroule">Les quatre étapes de l'audit</h2>
          <Reponse>
            Vous réunissez les pièces, nous examinons les contrats, nous tenons compte de vos projets professionnels, puis nous vous remettons nos conclusions par écrit. La durée et le calendrier dépendent du nombre de contrats et de la disponibilité des documents, surtout ceux de l'entreprise ; ils sont précisés par écrit avant tout engagement.
          </Reponse>

          <h2 id="abondement">Ne pas perdre l'abondement de l'employeur</h2>
          <Reponse>
            L'abondement est attaché au plan de l'entreprise. Si vous transférez votre épargne vers un PER individuel, ce qui est déjà sur le plan vous suit, mais vous pouvez perdre l'abondement des versements futurs. Nous le vérifions dans le règlement du plan avant que vous ne décidiez quoi que ce soit.
          </Reponse>
          <p>
            La loi encadre les frais de transfert d'un PER (Code monétaire et financier, art. L. 224-6), et les délais figurent dans <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" rel="noopener">la fiche Service-public sur le PER</a>. Nous ne donnons pas ici les montants ni leur durée d'application : cherchez-les dans la notice de votre contrat et dans les textes en vigueur. Si vous quittez une entreprise où vous aviez un article 83, l'épargne acquise reste en principe sur le contrat, sous réserve de son règlement et de la fiche Service-public F36526. Deux guides expliquent la marche à suivre : <Link to="/guide/transferer-son-per-frais-demarche">transférer son PER : frais et démarche</Link> et, pour la sortie d'un PEE ou d'un PER collectif, <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE et son PERCO à la retraite</Link>.
          </p>

          <h2 id="livrables">Le document remis</h2>
          <Reponse>
            Une synthèse écrite, avec une fiche par contrat (frais, allocation, sortie), les options possibles et leurs contreparties, ce que verse votre employeur et la liste des points restés sans réponse. Un plan d'actions ordonné la complète. Le contenu exact et le format sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="limites">Ce qui reste en dehors de l'audit</h2>
          <Reponse>
            Nous ne négocions pas avec votre employeur et nous ne souscrivons ni ne transférons rien à votre place. Le conseil fiscal personnalisé, l'assistance juridique et votre déclaration d'impôt ne sont pas compris. Aucun rendement ni résultat n'est garanti. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["Lecture écrite de vos contrats d'entreprise et personnels", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Frais, allocation et conditions de sortie", "Assistance juridique ou négociation avec l'employeur"],
              ["Options possibles, avec leurs contreparties", "Garantie de rendement ou de résultat"],
              ["Liste des points non vérifiés", "Établissement de votre déclaration d'impôt"],
              ["Plan d'actions que vous restez libre de suivre ou non", "Souscription ou transfert à votre place"],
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

          <h2 id="risques">Les risques à peser avant un transfert</h2>
          <Reponse>
            Un transfert peut vous coûter des frais, l'abondement futur ou une ancienneté fiscale. Le nouveau contrat peut contenir des unités de compte, dont la valeur peut baisser, et bloquer l'épargne jusqu'à la retraite. Les règles fiscales bougent aussi. L'audit met ces risques sur la table avant la décision, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "Avant de transférer un plan d'entreprise, vérifiez ce que devient l'abondement.",
              "Un article 83 ne disparaît pas quand vous changez d'employeur : retrouvez le contrat et sa notice.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "Légifrance — Code monétaire et financier, art. L. 224-6 (transfert d'un PER ; à rechercher dans le code)", url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072026" },
              { label: "Service-public.gouv.fr — épargne retraite obligatoire de l'entreprise, fiche F36526", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F36526" },
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
            ]}
            consultees={C.dateConsultation}
          />
          <LiensSal
            slugs={[
              "article-83-per-obligatoire-salarie",
              "per-collectif-epargne-salariale-retraite",
              "per-individuel-salarie",
              "comparatif-per-individuel-collectif-article-83",
              "offre-bilan-retraite-salaries",
              "deduction-fiscale-retraite-salaries",
            ]}
            autres={[
              ["/salaries", "Espace salariés"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/accompagnement-retraite-capitalisation", "L'accompagnement retraite par capitalisation"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Des contrats ouverts chez plusieurs employeurs ? Parlons-en 15 minutes." />
    </>
  );
}
