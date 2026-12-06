import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { SAL_S20 as C } from "../../components/hypotheses-sal.js";
import meta from "./OffreAuditContratsSalaries.meta.js";

const checklist = [
  ["Frais", "Frais d'entrée, de gestion sur le contrat et sur les supports, frais d'arbitrage, frais de transfert éventuels."],
  ["Allocation", "Fonds en euros, unités de compte, gestion pilotée ou libre : composition, risque de perte en capital, évolution selon l'âge."],
  ["Conditions de sortie", "Capital, rente ou mixte, cas de déblocage anticipé, âge de sortie, règles propres au contrat d'entreprise."],
  ["Transfert", "Faculté de transférer, délais, frais éventuels et conséquences sur ce qui est conservé ou perdu."],
  ["Abondement et versements de l'employeur", "Abondement lié au plan d'entreprise, cotisations obligatoires, effet d'un départ de l'entreprise."],
  ["Fiscalité", "Traitement des versements passés et fiscalité de la sortie, selon les références officielles en vigueur."],
];

const contrats = [
  ["PER collectif / PEE", "Plan d'entreprise ouvert à tous les salariés ; abondement possible de l'employeur.", "Règlement du plan, conditions de déblocage, sort de l'abondement en cas de transfert."],
  ["PER obligatoire / article 83", "Contrat collectif à cotisations définies, obligatoire pour la catégorie de salariés concernée.", "Sortie en rente par principe, déblocages anticipés limités, sort de l'épargne au départ de l'entreprise."],
  ["PER individuel", "Plan ouvert à titre personnel, versements volontaires.", "Frais, gestion, déduction des versements, sortie en capital ou en rente."],
  ["Assurance-vie", "Contrat d'épargne sans âge de sortie imposé.", "Frais, supports, ancienneté du contrat, clause bénéficiaire, fiscalité du rachat."],
];

const etapes = [
  {
    titre: "Collecte des pièces",
    texte: "Vous transmettez conditions générales, relevés annuels, détail des frais, et les documents d'entreprise (règlement du plan, notice d'information). Les pièces manquantes sont listées : un examen partiel est signalé comme tel.",
  },
  {
    titre: "Examen selon la check-list",
    texte: "Chaque contrat est passé en revue point par point, sans note globale artificielle : les caractéristiques sont décrites avec leurs avantages et leurs contreparties.",
  },
  {
    titre: "Mise en regard avec votre situation",
    texte: "Les caractéristiques sont rapprochées de votre horizon de départ, de votre situation professionnelle, de votre tolérance au risque et de vos besoins de liquidité.",
  },
  {
    titre: "Restitution écrite",
    texte: "Vous recevez une synthèse écrite : constats, options possibles (conserver, compléter, transférer) et points de vigilance. La décision reste la vôtre.",
  },
];

const livrables = [
  "Une fiche par contrat : caractéristiques, frais relevés, allocation, conditions de sortie.",
  "Une lecture des options possibles, avec leurs contreparties et leurs coûts éventuels.",
  "L'identification de l'abondement ou des cotisations de l'employeur à préserver.",
  "La liste des points non vérifiables faute de pièces ou de source officielle.",
];

export default function OffreAuditContratsSalaries() {
  return (
    <>
      <EnTeteSal
        eyebrow="Salariés — offre"
        h1={meta.h1}
        sub="Un examen écrit de vos contrats d'entreprise et individuels pour comprendre ce qu'ils contiennent, ce qu'ils coûtent et quelles options s'offrent à vous."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            l'audit s'adresse aux salariés qui détiennent un PER collectif, un contrat article 83, un PEE, un PER individuel ou une assurance-vie. Il décrit les frais, l'allocation, les conditions de sortie et de transfert, et signale l'abondement de l'employeur à préserver. Il ne garantit aucun rendement et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À qui s'adresse cet audit ?"],
              ["contrats", "Quels contrats sont examinés ?"],
              ["checklist", "Que vérifie la check-list ?"],
              ["deroule", "Comment se déroule l'audit ?"],
              ["abondement", "Comment préserver l'abondement de l'employeur ?"],
              ["livrables", "Que recevez-vous à l'issue de l'audit ?"],
              ["limites", "Que ne faisons-nous pas ?"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Quels risques garder en tête ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Audit de contrats retraite">
            examen écrit de contrats déjà souscrits (PER collectif, PER obligatoire, article 83, PEE, PER individuel, assurance-vie) qui en décrit les frais, l'allocation, les conditions de sortie et de transfert, et présente les options possibles avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">À qui s'adresse cet audit de contrats retraite ?</h2>
          <Reponse>
            Il s'adresse aux salariés qui détiennent déjà un ou plusieurs contrats d'épargne retraite, d'entreprise ou individuels, et n'en connaissent plus précisément les frais ou les conditions de sortie. Il suppose de fournir les documents des contrats et d'accepter que l'audit décrive des options sans promettre de résultat.
          </Reponse>
          <p>
            Pour situer le cadre avant de venir, voyez <LienSal slug="article-83-per-obligatoire-salarie">l'article 83 et le PER obligatoire</LienSal>, <LienSal slug="per-collectif-epargne-salariale-retraite">le PER collectif et l'épargne salariale</LienSal> et <LienSal slug="per-individuel-salarie">le PER individuel du salarié</LienSal>. Si vous partez de zéro, le <LienSal slug="offre-bilan-retraite-salaries">bilan retraite du salarié</LienSal> couvre la vue d'ensemble.
          </p>

          <h2 id="contrats">Quels contrats d'entreprise et individuels sont examinés ?</h2>
          <Reponse>
            L'audit porte sur les contrats d'entreprise (PER collectif, PER obligatoire ou article 83, PEE) et sur les contrats individuels (PER, assurance-vie). Chacun obéit à des règles propres de versement, de sortie et de transfert : l'examen les décrit contrat par contrat, plutôt que de les mélanger.
          </Reponse>
          <Tableau colonnes={["Contrat", "Principe", "Points d'attention"]} lignes={contrats} />
          <p>
            Pour comparer les formes de PER entre elles, voyez <LienSal slug="comparatif-per-individuel-collectif-article-83">le comparatif PER individuel, collectif et obligatoire</LienSal>.
          </p>

          <h2 id="checklist">Que vérifie la check-list de l'audit ?</h2>
          <Reponse>
            La check-list passe en revue six points pour chaque contrat : les frais, l'allocation et son risque, les conditions de sortie, le transfert, l'abondement ou les cotisations de l'employeur, et la fiscalité. Elle décrit chaque point sans classement artificiel, pour comparer les contreparties en connaissance de cause.
          </Reponse>
          <Tableau colonnes={["Point examiné", "Ce que l'on regarde"]} lignes={checklist} />
          <p>
            Sur la déduction des versements, voyez <LienSal slug="deduction-fiscale-retraite-salaries">la déduction fiscale retraite du salarié</LienSal>.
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
          <h2 id="deroule">Comment se déroule l'audit ?</h2>
          <Reponse>
            L'audit se déroule en quatre temps : collecte des pièces de chaque contrat, examen selon la check-list, mise en regard avec votre situation, puis restitution écrite. La durée et le calendrier dépendent du nombre de contrats et de la disponibilité des documents ; ils sont précisés par écrit avant tout engagement.
          </Reponse>

          <h2 id="abondement">Comment préserver l'abondement de l'employeur ?</h2>
          <Reponse>
            L'abondement est lié au plan d'entreprise : un transfert vers un PER individuel peut en priver les versements futurs, alors que l'épargne déjà constituée suit le transfert. L'audit identifie ce point avant toute décision, à partir du règlement du plan, pour que vous puissiez arbitrer en connaissance de cause.
          </Reponse>
          <p>
            Les frais de transfert d'un PER sont encadrés par la loi (Code monétaire et financier, art. L. 224-6) et les délais figurent dans <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" rel="noopener">la fiche Service-public sur le PER</a>. Les montants de frais de transfert et leur durée d'application ne sont pas rappelés ici : ils figurent dans la notice de chaque contrat et dans les textes en vigueur. Pour un contrat article 83, l'épargne acquise est en principe conservée sur le contrat lorsque le salarié quitte l'entreprise, sous réserve du règlement du contrat et de la fiche Service-public F36526. Pour la démarche, voyez notre guide <Link to="/guide/transferer-son-per-frais-demarche">transférer son PER : frais et démarche</Link> et, pour la sortie d'un PEE ou d'un PER collectif, <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE et son PERCO à la retraite</Link>.
          </p>

          <h2 id="livrables">Que recevez-vous à l'issue de l'audit ?</h2>
          <Reponse>
            Vous recevez une synthèse écrite : une fiche par contrat avec ses caractéristiques et ses frais, une lecture des options possibles avec leurs contreparties, la liste des points qui n'ont pu être vérifiés et un plan d'actions ordonné. Le contenu exact et le format sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="limites">Que ne faisons-nous pas ?</h2>
          <Reponse>
            L'audit ne comprend ni conseil fiscal personnalisé, ni assistance juridique, ni établissement de votre déclaration d'impôt. Il n'offre aucune garantie de rendement ni de résultat, et ne procède à aucune souscription ou aucun transfert à votre place. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["Examen écrit de vos contrats existants", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Description des frais, de l'allocation et des conditions de sortie", "Assistance juridique ou négociation avec l'employeur"],
              ["Options possibles avec leurs contreparties", "Garantie de rendement ou de résultat"],
              ["Liste des points non vérifiables", "Établissement de votre déclaration d'impôt"],
              ["Plan d'actions que vous restez libre de suivre ou non", "Souscription ou transfert à votre place"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Si une évolution de contrat était envisagée, des commissions pourraient être perçues sur un produit souscrit : vous en seriez informé par écrit avant toute décision. Voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Quels risques garder en tête ?</h2>
          <Reponse>
            Modifier ou transférer un contrat comporte des risques : frais de transfert, perte d'abondement futur ou d'ancienneté fiscale, perte en capital sur les supports en unités de compte, blocage de l'épargne jusqu'à la retraite et évolution des règles fiscales. L'audit les expose pour éclairer la décision, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "L'audit décrit des contrats déjà souscrits : frais, allocation, sortie, transfert, fiscalité.",
              "L'abondement de l'employeur est lié au plan d'entreprise : un transfert peut en priver les versements futurs.",
              "Il ne remplace ni un conseil fiscal, ni une assistance juridique, et ne garantit aucun résultat.",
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
      <CtaBanner title="Un échange de 15 minutes pour faire le point sur vos contrats retraite de salarié." />
    </>
  );
}
