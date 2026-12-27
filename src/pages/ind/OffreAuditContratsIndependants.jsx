import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import { IND_S20 as C } from "../../components/hypotheses-ind.js";
import meta from "./OffreAuditContratsIndependants.meta.js";

const checklist = [
  ["Frais", "À l'entrée, sur le contrat, sur les supports, lors d'un arbitrage ou d'un transfert : nous additionnons ce que vous payez à chaque niveau."],
  ["Supports", "Fonds en euros, unités de compte, gestion pilotée ou libre : ce qu'il y a dedans, le risque de perte en capital, l'évolution dans le temps."],
  ["Garanties", "Prévoyance, rente, garanties de type invalidité-décès si le contrat en comporte, avec leurs conditions, leurs exclusions et les bénéficiaires désignés."],
  ["Conditions de sortie", "Sortie en capital, en rente ou mixte, déblocage anticipé, ancienneté, clause de transfert."],
  ["Fiscalité", "Ce qui a été déduit des versements passés et ce qui sera imposé à la sortie, selon les références officielles en vigueur."],
  ["Place dans l'ensemble", "Contrats qui font double emploi, poids dans votre patrimoine, lien avec les droits acquis dans votre régime obligatoire."],
];

const etapes = [
  {
    titre: "Vos pièces et votre statut",
    texte: "Conditions générales, relevés annuels, détail des frais : vous nous transmettez ce que vous avez. Nous notons aussi votre statut (TNS, assimilé salarié, micro-entrepreneur). S'il manque des documents, nous dressons la liste et nous signalons un examen partiel.",
  },
  {
    titre: "Examen selon la check-list",
    texte: "Chaque contrat passe par les mêmes six points. Nous écrivons ce qui joue en votre faveur et ce qui vous coûte, sans attribuer de note globale.",
  },
  {
    titre: "Rapprochement avec votre activité",
    texte: "Un versement fixe ne convient pas à tout le monde quand les revenus varient d'une année à l'autre. Nous tenons compte de cette variabilité, de votre horizon, du risque que vous acceptez et de l'argent à garder sous la main.",
  },
  {
    titre: "Restitution écrite",
    texte: "Le document réunit nos constats, les options possibles (conserver, compléter, transférer) et les points à surveiller. Le choix vous revient.",
  },
];

const livrables = [
  "Pour chaque contrat, une fiche : caractéristiques, frais relevés, supports, conditions de sortie.",
  "Les options qui s'offrent à vous, avec leur coût éventuel et leurs contreparties.",
  "Les points restés sans réponse, faute de pièce ou de source officielle.",
  "Un plan d'actions dans l'ordre, à suivre avec nous ou non.",
];

export default function OffreAuditContratsIndependants() {
  return (
    <>
      <EnTeteInd
        eyebrow="Indépendants"
        h1={meta.h1}
        sub="Artisan, commerçant, gérant ou micro-entrepreneur : nous examinons vos contrats d'épargne et nous vous disons par écrit ce qu'ils coûtent, ce qu'ils couvrent et ce que vous pouvez en faire."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            vous avez un Madelin, un PER ou une assurance-vie ? Nous relevons les frais, les garanties et les conditions de sortie de chaque contrat, en tenant compte de votre statut et de revenus qui varient. Vous recevez les options possibles par écrit. L'audit ne garantit aucun rendement et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "Quels statuts sont concernés ?"],
              ["checklist", "Ce que nous vérifions"],
              ["deroule", "Comment se passe l'audit ?"],
              ["madelin", "Que faire d'un contrat Madelin existant ?"],
              ["livrables", "Le compte rendu écrit"],
              ["limites", "Ce que nous ne faisons pas"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Avant de changer de contrat"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Audit de contrats">
            relecture écrite de contrats déjà souscrits (Madelin, PER, assurance-vie) : frais, supports, garanties, conditions de sortie, puis options possibles et contreparties de chacune.
          </Definition>

          <h2 id="pour-qui">Quels statuts sont concernés ?</h2>
          <Reponse>
            Tous : artisans, commerçants, gérants majoritaires, micro-entrepreneurs, dès lors qu'un contrat d'épargne retraite ou d'assurance-vie est déjà ouvert et que ses frais ou ses conditions vous échappent. Il faut nous fournir les documents du contrat. Nous vous présenterons des options, sans vous promettre de résultat.
          </Reponse>
          <p>
            Trois guides aident à préparer l'audit : <LienInd slug="per-madelin-tns-independants">le PER et le Madelin pour un indépendant</LienInd>, <LienInd slug="deduction-fiscale-retraite-independants">la déduction fiscale des versements retraite</LienInd> et <LienInd slug="regime-ssi-base-complementaire-independants">le régime de base et complémentaire des indépendants</LienInd>. Sans contrat ouvert, tournez-vous plutôt vers le <LienInd slug="offre-bilan-retraite-independants">bilan retraite pour indépendants</LienInd>. Les autres guides, classés par statut, sont dans l'espace <Link to="/independants">retraite des indépendants</Link>.
          </p>

          <h2 id="checklist">Ce que nous vérifions dans chaque contrat</h2>
          <Reponse>
            Six points, toujours les mêmes : frais, supports et risque associé, garanties, conditions de sortie, fiscalité, cohérence avec le reste de votre patrimoine. Vous pouvez ensuite comparer vos contrats ligne à ligne et juger vous-même de ce que chacun apporte et de ce qu'il coûte.
          </Reponse>
          <Tableau colonnes={["Point examiné", "Ce que l'on regarde"]} lignes={checklist} />
          <p>
            Vous hésitez entre plusieurs placements ? Le <LienInd slug="comparatif-per-assurance-vie-scpi-independants">comparatif PER, assurance-vie et SCPI</LienInd> les met côte à côte, et la page sur <LienInd slug="assurance-vie-scpi-lmnp-independants">l'assurance-vie, les SCPI et le LMNP pour un indépendant</LienInd> détaille le rôle de chacun.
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
          <h2 id="deroule">Comment se passe l'audit ?</h2>
          <Reponse>
            Vous rassemblez les pièces, nous les examinons point par point, nous rapportons le résultat à votre activité, et vous recevez un document écrit. Il faut plus ou moins de temps selon le nombre de contrats et la disponibilité des documents : la durée et le calendrier sont précisés par écrit avant tout engagement.
          </Reponse>

          <h2 id="madelin">Que faire d'un contrat Madelin existant ?</h2>
          <Reponse>
            Vous ne pouvez plus ouvrir de Madelin depuis le {PL_S11.dateFermetureMadelin}, mais celui que vous avez reste valable. Il peut être conservé ou transféré vers un PER. Comparez d'abord les frais, puis les garanties, puis l'ancienneté : selon le contrat, la réponse n'est pas la même.
          </Reponse>
          <p>
            Si le contrat est détenu depuis moins de {PL_S11.anneesFraisTransfertMadelin} ans, les frais de transfert ne peuvent excéder {PL_S11.fraisTransfertMadelinMaxPct} % de l'épargne accumulée. Le délai de transfert est de {PL_S11.delaiTransfertMadelinMois} mois au maximum. Source : {PL_S11.source}. Ces conditions viennent de la fiche officielle citée ; le texte légal et votre contrat font foi, et chaque contrat se vérifie avant toute décision. Pour les détails, voyez notre guide sur <LienInd slug="per-madelin-tns-independants">le PER et le Madelin des indépendants</LienInd> et sa version générale, <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</Link>.
          </p>

          <h2 id="livrables">Le compte rendu écrit</h2>
          <Reponse>
            Le compte rendu contient une fiche par contrat, les frais que nous avons relevés, les options possibles et leurs contreparties. Il liste aussi les points que nous n'avons pas pu vérifier et se termine par un plan d'actions. Le contenu exact et le format sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="limites">Ce que nous ne faisons pas</h2>
          <Reponse>
            L'audit s'arrête aux contrats. Il n'inclut ni conseil fiscal personnalisé, ni assistance juridique ou notariale, ni établissement de votre déclaration d'impôt. Aucune souscription et aucun transfert n'est fait à votre place. Aucun rendement ni résultat n'est garanti. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["Examen écrit des contrats que vous détenez", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Relevé des frais, des supports et des conditions de sortie", "Assistance juridique ou notariale"],
              ["Options possibles et leurs contreparties", "Garantie de rendement ou de résultat"],
              ["Liste de ce qui n'a pas pu être vérifié", "Établissement de votre déclaration d'impôt"],
              ["Plan d'actions que vous restez libre de suivre ou non", `Souscription d'un nouveau contrat Madelin (fermé depuis le ${PL_S11.dateFermetureMadelin})`],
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

          <h2 id="risques">Avant de changer de contrat</h2>
          <Reponse>
            Pesez ce que vous quittez. Un transfert peut entraîner des frais, vous faire perdre une ancienneté fiscale ou des garanties anciennes, et bloquer l'épargne jusqu'à la retraite. Les unités de compte peuvent perdre de la valeur, et les règles fiscales évoluent. L'audit vous montre ces risques avant la décision, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "Le statut est relevé dès le départ : il change la lecture des règles applicables à vos contrats.",
              "Votre Madelin n'est pas à transférer par principe. Frais, garanties et ancienneté se comparent d'abord.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
            ]}
            consultees={C.dateConsultation}
          />
          <LiensInd
            slugs={[
              "per-madelin-tns-independants",
              "deduction-fiscale-retraite-independants",
              "comparatif-per-assurance-vie-scpi-independants",
              "assurance-vie-scpi-lmnp-independants",
              "offre-bilan-retraite-independants",
              "regime-ssi-base-complementaire-independants",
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
      <CtaBanner title="Faire relire vos contrats d'indépendant : un premier échange de 15 minutes." />
    </>
  );
}
