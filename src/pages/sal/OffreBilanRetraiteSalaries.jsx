import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { SAL_S19 } from "../../components/hypotheses-sal.js";
import meta from "./OffreBilanRetraiteSalaries.meta.js";

const etapes = [
  {
    titre: "Collecte des faits",
    texte:
      "Nous rassemblons les éléments de votre situation : statut (non-cadre, cadre, cadre dirigeant), carrière et employeurs successifs, revenus passés et prévisibles, épargne et contrats déjà détenus, charges et projets. Sans base vérifiée, toute projection reste fragile.",
  },
  {
    titre: "Estimation de la pension",
    texte:
      "Nous situons la pension attendue du régime général et de l'Agirc-Arrco à partir de vos relevés officiels et d'hypothèses affichées, datées et modifiables. Les ordres de grandeur sont comparés aux sources publiques, avec leurs limites : une moyenne ne vaut pas une situation individuelle.",
  },
  {
    titre: "Mesure de l'écart",
    texte:
      "Nous traduisons votre besoin en objectif de revenu : quel niveau de vie, à partir de quel âge, pendant combien de temps. L'écart entre cet objectif et la pension estimée est chiffré par scénarios, avec les incertitudes qui l'accompagnent.",
  },
  {
    titre: "Pistes pour combler l'écart",
    texte:
      "Trimestres, âge de départ, PER, contrats d'entreprise, assurance-vie, SCPI, immobilier : chaque piste a un rôle, des contreparties et une fiscalité propres. Elles sont présentées sans classement de produits, avec leurs risques et leurs frais.",
  },
  {
    titre: "Restitution écrite",
    texte:
      "Les conclusions vous sont remises par écrit : situation, hypothèses, écart, pistes et plan d'actions ordonné. Vous décidez ensuite librement de la suite, avec nous ou non. Les modalités d'un éventuel suivi sont précisées par écrit avant tout engagement.",
  },
];

const documents = [
  "Le relevé de carrière de l'Assurance retraite (trimestres et salaires portés au compte), à télécharger sur Info-retraite.",
  "Le relevé de points Agirc-Arrco, qui récapitule les points acquis selon les employeurs.",
  "Les derniers bulletins de salaire et le dernier avis d'imposition.",
  "Les contrats d'entreprise : PER collectif, PER obligatoire (article 83), PEE, avec leurs derniers relevés.",
  "Les contrats individuels : PER, assurance-vie, éventuels placements immobiliers et leurs conditions.",
];

const livrables = [
  "Une synthèse écrite de votre situation par régime, et des hypothèses retenues.",
  "Une estimation de pension et de l'écart avec votre objectif de revenu, par scénarios, avec leurs limites.",
  "Une présentation écrite des pistes d'épargne et d'optimisation des droits, avec leurs avantages et leurs contreparties.",
  "Un plan d'actions ordonné, que vous êtes libre de mettre en œuvre avec nous ou non.",
];

export default function OffreBilanRetraiteSalaries() {
  return (
    <>
      <EnTeteSal
        eyebrow="Salariés — offre"
        h1={meta.h1}
        sub="Une démarche structurée, en cinq étapes, pour situer vos droits à retraite de salarié et réfléchir à une épargne complémentaire adaptée à votre situation."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            ce bilan retraite en cinq étapes s'adresse aux salariés qui veulent situer leurs droits, estimer l'écart avec un objectif de revenu et examiner des pistes avec leurs risques et leurs frais. Il ne garantit ni rendement ni résultat, et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À qui s'adresse ce bilan retraite ?"],
              ["documents", "Quels documents réunir avant le bilan ?"],
              ["etapes", "Quelles sont les cinq étapes ?"],
              ["livrables", "Que recevez-vous à l'issue du bilan ?"],
              ["duree", "Combien de temps dure le bilan ?"],
              ["perimetre", "Que ne faisons-nous pas ?"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Quels risques garder en tête ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Bilan retraite d'un salarié">
            démarche écrite qui recense les droits à pension acquis auprès du régime général et de l'Agirc-Arrco, estime l'écart avec un objectif de revenu à la retraite et présente les pistes possibles, avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">À qui s'adresse ce bilan retraite ?</h2>
          <Reponse>
            Il s'adresse aux salariés du secteur privé, non-cadres, cadres ou cadres dirigeants, qui souhaitent situer leurs droits et réfléchir à une épargne complémentaire. Il suppose un horizon de plusieurs années, une épargne régulière possible et l'acceptation que la valeur d'une épargne investie fluctue, avec un risque de perte en capital.
          </Reponse>
          <p>
            Avant de venir, vous pouvez situer les ordres de grandeur avec notre page sur la <LienSal slug="pension-moyenne-taux-remplacement-salaries">pension et le taux de remplacement des salariés</LienSal>, comprendre le <LienSal slug="regime-general-agirc-arrco-salaries">fonctionnement du régime général et de l'Agirc-Arrco</LienSal> et tester une première estimation avec le <LienSal slug="simulateur-retraite-salarie">simulateur de retraite d'un salarié</LienSal>.
          </p>

          <h2 id="documents">Quels documents réunir avant le bilan ?</h2>
          <Reponse>
            Réunissez votre relevé de carrière de l'Assurance retraite, votre relevé de points Agirc-Arrco, vos derniers bulletins de salaire et avis d'imposition, ainsi que les contrats déjà détenus : contrats d'entreprise (PER collectif, article 83, PEE) et contrats individuels (PER, assurance-vie). Les deux relevés se téléchargent sur Info-retraite.
          </Reponse>
          <ul className="reassurance-list">
            {documents.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <h2 id="etapes">Quelles sont les cinq étapes ?</h2>
          <Reponse>
            La démarche suit cinq étapes : la collecte des faits sur votre carrière, vos revenus et votre épargne ; l'estimation de la pension avec des hypothèses explicites ; la mesure de l'écart avec un objectif de revenu ; l'examen des pistes pour le combler ; puis la restitution écrite des conclusions et d'un plan d'actions.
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
            À l'étape 4, le <LienSal slug="per-individuel-salarie">PER individuel d'un salarié</LienSal> et le <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries">comparatif PER, assurance-vie et immobilier</LienSal> donnent le cadre général. Si vous détenez déjà des contrats, l'offre d'<LienSal slug="offre-audit-contrats-salaries">audit de vos contrats retraite</LienSal> en détaille l'examen.
          </p>

          <h2 id="livrables">Que recevez-vous à l'issue du bilan ?</h2>
          <Reponse>
            Vous recevez des documents écrits : une synthèse de votre situation par régime avec les hypothèses retenues, une estimation de la pension et de l'écart avec votre objectif, une présentation des pistes et de leurs contreparties, et un plan d'actions ordonné. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="duree">Combien de temps dure le bilan ?</h2>
          <Reponse>
            La durée n'est pas la même pour tous : elle dépend de la carrière à reconstituer, du nombre d'employeurs et de régimes concernés, et du nombre de contrats à examiner. Le calendrier est précisé par écrit avant tout engagement. Le premier échange de {SAL_S19.premierEchangeMinutes} minutes sert à situer votre demande, sans engagement de votre part.
          </Reponse>

          <h2 id="perimetre">Que ne faisons-nous pas ?</h2>
          <Reponse>
            Le bilan ne comprend ni conseil fiscal personnalisé, ni assistance juridique, ni établissement de votre déclaration d'impôt, ni démarches à votre place auprès des caisses de retraite. Il n'offre aucune garantie de rendement ni de résultat. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["État des lieux de la situation retraite et patrimoniale", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Estimation de pension et de l'écart avec un objectif de revenu, hypothèses explicites", "Assistance juridique, négociation avec l'employeur"],
              ["Pistes d'épargne complémentaire avec leurs contreparties", "Garantie de rendement ou de résultat"],
              ["Pédagogie sur les risques et les frais", "Établissement de votre déclaration d'impôt"],
              ["Repérage des contrats d'entreprise et individuels à examiner", "Démarches auprès des caisses à votre place"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Pour comprendre les différents modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Quels risques garder en tête ?</h2>
          <Reponse>
            Toute épargne investie en vue de la retraite comporte des risques : perte partielle ou totale du capital selon les supports, érosion du pouvoir d'achat par l'inflation, longévité supérieure à celle prévue, indisponibilité de certaines enveloppes, frais cumulés et évolution des règles fiscales et sociales. Le bilan les expose, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "Le bilan est une démarche écrite en cinq étapes, qui part de vos relevés officiels et de votre situation réelle.",
              "Il présente des pistes avec leurs contreparties : aucune garantie de rendement ni de résultat.",
              "Il ne remplace ni un conseil fiscal, ni une assistance juridique.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
              { label: "Info-retraite — le portail officiel des régimes de retraite", url: "https://www.info-retraite.fr" },
              { label: "Assurance retraite — relevé de carrière", url: "https://www.lassuranceretraite.fr" },
              { label: "Agirc-Arrco — relevé de points", url: "https://www.agirc-arrco.fr" },
            ]}
            consultees={SAL_S19.maj}
          />
          <LiensSal
            slugs={[
              "pension-moyenne-taux-remplacement-salaries",
              "regime-general-agirc-arrco-salaries",
              "per-individuel-salarie",
              "comparatif-per-assurance-vie-immobilier-salaries",
              "offre-audit-contrats-salaries",
              "simulateur-retraite-salarie",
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
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
