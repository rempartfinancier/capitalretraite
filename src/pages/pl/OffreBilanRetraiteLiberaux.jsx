import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import meta from "./OffreBilanRetraiteLiberaux.meta.js";

const etapes = [
  {
    titre: "Cadrage et état des lieux des caisses",
    texte:
      "Nous rassemblons les faits : relevés de carrière de la caisse de base et de la caisse complémentaire, épargne déjà constituée, contrats existants, charges et projets. Les règles diffèrent d'une caisse à l'autre : sans base vérifiée, toute projection reste fragile.",
  },
  {
    titre: "Objectif de revenu et horizon",
    texte:
      "Nous traduisons votre besoin en objectif : quel revenu à la retraite, à partir de quand, pendant combien de temps. L'objectif est chiffré à partir d'hypothèses affichées, datées et modifiables, et comparé aux ordres de grandeur de pension publiés par les sources officielles.",
  },
  {
    titre: "Lecture des dispositifs d'épargne retraite",
    texte:
      "PER, assurance-vie, SCPI, immobilier : chaque enveloppe a un rôle, des contreparties et une fiscalité propres. Pour un libéral, la question de la déductibilité des versements et de la fiscalité de sortie compte autant que le rendement espéré.",
  },
  {
    titre: "Mise en place et suivi",
    texte:
      "Si vous décidez de poursuivre, les ouvertures, transferts et versements se mettent en place selon les modalités convenues par écrit. Un suivi permet de vérifier que la trajectoire reste cohérente avec l'objectif quand votre situation ou les règles évoluent.",
  },
  {
    titre: "Plan de sortie et transmission du cabinet",
    texte:
      "Constituer un capital ne suffit pas : il faut savoir le transformer en revenu, articuler cumul emploi-retraite, cession éventuelle du cabinet et retraits. Cette étape se prépare bien avant le départ.",
  },
];

const livrables = [
  "Une synthèse écrite de votre situation, par caisse, et des hypothèses retenues.",
  "Une trajectoire chiffrée de l'objectif de revenu, avec ses scénarios et ses limites.",
  "Une présentation écrite des pistes d'épargne complémentaire, avec leurs avantages et leurs contreparties.",
  "Un plan d'actions ordonné, que vous êtes libre de mettre en œuvre avec nous ou non.",
];

export default function OffreBilanRetraiteLiberaux() {
  return (
    <>
      <EnTetePL
        eyebrow="Professions libérales — offre"
        h1={meta.h1}
        sub="Une démarche structurée, en cinq étapes, pour situer vos droits à retraite de professionnel libéral et réfléchir à une épargne complémentaire adaptée à votre situation."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Ce bilan retraite en cinq étapes s'adresse aux professionnels libéraux qui veulent situer leurs droits auprès de leur caisse et chiffrer un objectif de revenu. Il présente des pistes d'épargne avec leurs risques et leurs frais. Il ne garantit ni rendement ni résultat, et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À qui s'adresse ce bilan retraite ?"],
              ["etapes", "Quelles sont les cinq étapes ?"],
              ["livrables", "Que recevez-vous à l'issue du bilan ?"],
              ["perimetre", "Que ne faisons-nous pas ?"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Quels risques garder en tête ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Bilan retraite d'un professionnel libéral">
            Démarche écrite qui recense les droits à pension acquis auprès des caisses, chiffre un objectif de revenu à la retraite et présente les pistes d'épargne complémentaire possibles, avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">À qui s'adresse ce bilan retraite ?</h2>
          <Reponse>
            Il s'adresse aux professionnels libéraux affiliés à une caisse, qu'ils soient médecins, avocats, auxiliaires médicaux, architectes ou experts-comptables, et qui s'interrogent sur l'écart entre leurs revenus d'activité et leur future pension. Il suppose une épargne régulière possible, un horizon de plusieurs années et l'acceptation que la valeur d'une épargne investie fluctue.
          </Reponse>
          <p>
            Chaque profession relève de caisses distinctes, aux règles propres. Avant de venir, vous pouvez situer les ordres de grandeur avec notre page sur la <LienPL slug="pension-moyenne-taux-remplacement-liberaux">pension moyenne et le taux de remplacement des libéraux</LienPL>, puis comprendre les <LienPL slug="cotisations-retraite-liberaux-regimes">cotisations et régimes de retraite des libéraux</LienPL> et comparer les <LienPL slug="comparatif-caisses-retraite-liberaux">caisses de retraite</LienPL>. Le <Link to="/professions-liberales">hub des professions libérales</Link> regroupe les guides par caisse, et le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un premier repère chiffré.
          </p>

          <h2 id="etapes">Quelles sont les cinq étapes ?</h2>
          <Reponse>
            La démarche suit cinq étapes : l'état des lieux de vos droits et de votre épargne, la définition d'un objectif de revenu chiffré avec des hypothèses explicites, l'examen des dispositifs d'épargne retraite, la mise en place et le suivi si vous poursuivez, puis la préparation du plan de sortie, y compris la transmission du cabinet.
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
            À l'étape 3, le <LienPL slug="per-madelin-liberaux">PER et le Madelin pour les libéraux</LienPL> et le <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux">comparatif PER, assurance-vie et SCPI</LienPL> donnent le cadre général. Si vous détenez déjà des contrats, l'offre d'<LienPL slug="offre-audit-contrats-madelin-per-liberaux">audit de vos contrats Madelin, PER et assurance-vie</LienPL> en détaille l'examen.
          </p>

          <h2 id="livrables">Que recevez-vous à l'issue du bilan ?</h2>
          <Reponse>
            Vous recevez des documents écrits : une synthèse de votre situation par caisse avec les hypothèses retenues, une trajectoire chiffrée de l'objectif de revenu avec ses limites, une présentation des pistes d'épargne et de leurs contreparties, et un plan d'actions ordonné. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="perimetre">Que ne faisons-nous pas ?</h2>
          <Reponse>
            Le bilan ne comprend ni conseil fiscal personnalisé, ni assistance juridique ou notariale, ni établissement de votre déclaration d'impôt. Il n'offre aucune garantie de rendement ni de résultat. Le périmètre exact, y compris l'existence éventuelle d'une gestion sous mandat, est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["État des lieux de la situation retraite et patrimoniale", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Objectif de revenu chiffré avec hypothèses explicites", "Assistance juridique ou notariale"],
              ["Pistes d'épargne complémentaire avec leurs contreparties", "Garantie de rendement ou de résultat"],
              ["Pédagogie sur les risques et les frais", "Établissement de votre déclaration d'impôt"],
              ["Réflexion sur le plan de sortie", "Souscription d'un nouveau contrat Madelin (fermé depuis le 1er octobre 2020)"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            La durée de la mission, le nombre de rendez-vous, la fréquence du suivi et les conditions de fin de mission ne sont pas fixés sur cette page : ils sont convenus par écrit avant tout engagement, et vous restez libre de ne pas donner suite. Le premier échange de 15 minutes a pour seul objet de situer votre besoin ; ses conditions vous sont confirmées au moment de la prise de rendez-vous. Pour comprendre les différents modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Quels risques garder en tête ?</h2>
          <Reponse>
            Toute épargne retraite comporte des risques : perte de capital selon les supports, inflation, longévité, indisponibilité, frais, évolution des règles fiscales. Le bilan les expose sans les supprimer. Les statuts réglementaires d'EXP Capital peuvent être vérifiés sur le registre de l'ORIAS, et les règles des caisses sur le site de la CNAVPL ou de chaque caisse.
          </Reponse>

          <ARetenir
            points={[
              "Le bilan est une démarche écrite en cinq étapes, qui part des droits réels auprès de vos caisses.",
              "Il présente des pistes avec leurs contreparties : aucune garantie de rendement ni de résultat.",
              "Il ne remplace ni un conseil fiscal, ni une assistance juridique.",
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
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
