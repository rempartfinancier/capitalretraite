import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { PL_S21 as C } from "../../components/hypotheses-pl.js";
import meta from "./OffreAuditContratsLiberaux.meta.js";

const checklist = [
  ["Frais", "Frais d'entrée, de gestion sur le contrat et sur les supports, frais d'arbitrage, frais de transfert éventuels."],
  ["Supports", "Fonds en euros, unités de compte, gestion pilotée ou libre : composition, risque de perte en capital, évolution dans le temps."],
  ["Garanties", "Prévoyance ou rente éventuellement attachée, conditions et exclusions, bénéficiaires désignés."],
  ["Conditions de sortie", "Capital, rente ou mixte, cas de déblocage anticipé, ancienneté, clause de transfert."],
  ["Fiscalité", "Traitement des versements passés et fiscalité de la sortie, selon les références officielles en vigueur."],
  ["Cohérence d'ensemble", "Place du contrat dans le patrimoine, doublons entre enveloppes, lien avec les droits auprès de la caisse."],
];

const etapes = [
  {
    titre: "Collecte des pièces",
    texte: "Vous transmettez conditions générales, relevés annuels et détail des frais. Les pièces manquantes sont listées : un examen partiel est signalé comme tel.",
  },
  {
    titre: "Examen selon la check-list",
    texte: "Chaque contrat est passé en revue point par point, sans note globale artificielle : les caractéristiques sont décrites, avec leurs avantages et leurs contreparties.",
  },
  {
    titre: "Mise en regard avec votre situation",
    texte: "Les caractéristiques sont rapprochées de votre horizon, de votre profession, de votre tolérance au risque et de vos besoins de liquidité.",
  },
  {
    titre: "Restitution écrite",
    texte: "Vous recevez une synthèse écrite : constats, options possibles (conserver, compléter, transférer) et points de vigilance. La décision reste la vôtre.",
  },
];

const livrables = [
  "Une fiche par contrat : caractéristiques, frais relevés, supports, conditions de sortie.",
  "Une lecture des options possibles, avec leurs contreparties et leurs coûts éventuels.",
  "La liste des points non vérifiables faute de pièces ou de source officielle.",
  "Un plan d'actions ordonné, que vous êtes libre de mettre en œuvre avec nous ou non.",
];

export default function OffreAuditContratsLiberaux() {
  return (
    <>
      <EnTetePL
        eyebrow="Professions libérales — offre"
        h1={meta.h1}
        sub="Un examen écrit de vos contrats existants pour comprendre ce qu'ils contiennent, ce qu'ils coûtent et quelles options s'offrent à vous."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            l'audit de contrats s'adresse aux professionnels libéraux qui détiennent déjà un Madelin, un PER ou une assurance-vie. Il décrit les frais, les garanties et les conditions de sortie, puis présente les options avec leurs contreparties. Il ne garantit aucun rendement et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À qui s'adresse cet audit ?"],
              ["checklist", "Que vérifie la check-list ?"],
              ["deroule", "Comment se déroule l'audit ?"],
              ["madelin", "Que faire d'un contrat Madelin existant ?"],
              ["livrables", "Que recevez-vous à l'issue de l'audit ?"],
              ["limites", "Que ne faisons-nous pas ?"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Quels risques garder en tête ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Audit de contrats">
            examen écrit de contrats déjà souscrits (Madelin, PER, assurance-vie) qui en décrit les frais, les supports, les garanties et les conditions de sortie, et présente les options possibles avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">À qui s'adresse cet audit de contrats ?</h2>
          <Reponse>
            Il s'adresse aux professionnels libéraux qui détiennent déjà un ou plusieurs contrats d'épargne retraite ou d'assurance-vie et qui n'en connaissent plus précisément les frais ou les conditions. Il suppose de pouvoir fournir les documents du contrat et d'accepter que l'audit décrive des options sans promettre de résultat.
          </Reponse>
          <p>
            Pour situer le cadre général avant de venir, voyez le <LienPL slug="per-madelin-liberaux">PER et le Madelin pour les libéraux</LienPL>, la <LienPL slug="deduction-fiscale-retraite-liberaux">déduction fiscale des versements retraite</LienPL> et les <LienPL slug="cotisations-retraite-liberaux-regimes">cotisations et régimes de retraite des libéraux</LienPL>. Si vous partez de zéro, le <LienPL slug="offre-bilan-retraite-professions-liberales">bilan retraite pour professions libérales</LienPL> couvre la vue d'ensemble.
          </p>

          <h2 id="checklist">Que vérifie la check-list de l'audit ?</h2>
          <Reponse>
            La check-list passe en revue six points pour chaque contrat : les frais, les supports et leur risque, les garanties, les conditions de sortie, la fiscalité et la cohérence avec le reste du patrimoine. Elle décrit chaque point sans classement artificiel, afin que vous puissiez comparer les contreparties en connaissance de cause.
          </Reponse>
          <Tableau colonnes={["Point examiné", "Ce que l'on regarde"]} lignes={checklist} />
          <p>
            Pour comparer les enveloppes entre elles, le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux">comparatif PER, assurance-vie et SCPI</LienPL> et la page sur l'<LienPL slug="assurance-vie-scpi-lmnp-liberaux">assurance-vie, les SCPI et le LMNP pour un libéral</LienPL> détaillent les rôles de chacune.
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
          <p>
            Concrètement, prévoyez de réunir les conditions générales et particulières de chaque contrat, les derniers relevés annuels, le détail des frais et des supports, les avenants éventuels et, pour un Madelin, l'historique des versements. Un contrat dont les pièces manquent peut être examiné partiellement : la restitution écrite l'indique alors clairement. Le premier échange de 15 minutes proposé en bas de page sert à cadrer la démarche ; il ne vaut pas engagement, et les conditions financières de l'audit sont communiquées par écrit avant toute décision de votre part.
          </p>

          <h2 id="madelin">Que faire d'un contrat Madelin existant ?</h2>
          <Reponse>
            Le Madelin n'est plus commercialisé depuis le {C.dateFermetureMadelin}, mais un contrat déjà ouvert peut être conservé ou transféré vers un PER. Les frais, les garanties et l'ancienneté orientent la réflexion : conserver et transférer ont chacun des contreparties, et aucun des deux n'est systématiquement préférable.
          </Reponse>
          <p>
            Un transfert est encadré : les frais de transfert ne peuvent excéder {C.fraisTransfertMadelinMaxPct} % de l'épargne accumulée pour un contrat détenu depuis moins de {C.anneesFraisTransfertMadelin} ans, et le délai de transfert est de {C.delaiTransfertMadelinMois} mois au maximum. Source : {C.source}. Ces règles peuvent évoluer : le texte officiel en vigueur à la date de l'opération fait foi. Le détail est exposé dans notre guide sur le <LienPL slug="per-madelin-liberaux">PER et le Madelin des libéraux</LienPL> ; une version générale existe aussi pour les indépendants : <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</Link>.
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
            L'audit ne comprend ni conseil fiscal personnalisé, ni assistance juridique ou notariale, ni établissement de votre déclaration d'impôt. Il n'offre aucune garantie de rendement ni de résultat, et ne procède à aucune souscription ou aucun transfert à votre place. Le périmètre exact est confirmé par écrit avant tout engagement.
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
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Si une évolution de contrat était envisagée, des commissions pourraient être perçues sur un produit souscrit : vous en seriez informé par écrit avant toute décision. Voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Quels risques garder en tête ?</h2>
          <Reponse>
            Modifier ou transférer un contrat comporte des risques : frais de transfert, perte d'ancienneté fiscale ou de garanties anciennes, perte en capital sur les supports en unités de compte, blocage de l'épargne jusqu'à la retraite et évolution des règles fiscales. L'audit les expose pour éclairer la décision, il ne les supprime pas.
          </Reponse>
          <p>
            Ces risques ne sont pas théoriques : un transfert exécuté est en pratique difficile à défaire, et des garanties anciennes (taux de rente, clauses particulières) ne se retrouvent pas toujours dans un contrat récent. C'est pourquoi l'audit liste ce qui serait perdu ou gagné avant toute décision, sans présumer qu'un changement est souhaitable. Pour situer ces contrats dans l'ensemble de la retraite d'un libéral, la page <Link to="/professions-liberales">Retraite des professions libérales</Link> donne accès aux guides par caisse et aux comparatifs, et le <Link to="/simulateur-retraite">simulateur retraite</Link> fournit un premier ordre de grandeur pédagogique.
          </p>

          <ARetenir
            points={[
              "L'audit décrit des contrats déjà souscrits : frais, supports, garanties, sortie, fiscalité.",
              "Le Madelin n'est plus souscriptible ; conserver ou transférer a chacun ses contreparties.",
              "Il ne remplace ni un conseil fiscal, ni une assistance juridique, et ne garantit aucun résultat.",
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
      <CtaBanner title="Un échange de 15 minutes pour faire le point sur vos contrats de professionnel libéral." />
    </>
  );
}
