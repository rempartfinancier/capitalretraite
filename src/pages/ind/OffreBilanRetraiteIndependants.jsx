import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import meta from "./OffreBilanRetraiteIndependants.meta.js";

const etapes = [
  {
    titre: "Collecte des faits",
    texte:
      "Nous rassemblons les éléments de votre situation : statut (TNS, assimilé salarié, micro-entrepreneur), relevé de carrière, revenus passés et prévisibles, épargne et contrats déjà détenus, charges et projets. Sans base vérifiée, toute projection reste fragile.",
  },
  {
    titre: "Estimation de la pension",
    texte:
      "Nous situons la pension attendue de vos régimes à partir des relevés officiels et d'hypothèses affichées, datées et modifiables. Les ordres de grandeur sont comparés aux sources publiques, avec leurs limites : une moyenne ne vaut pas une situation individuelle.",
  },
  {
    titre: "Mesure de l'écart",
    texte:
      "Nous traduisons votre besoin en objectif de revenu : quel niveau de vie, à partir de quel âge, pendant combien de temps. L'écart entre cet objectif et la pension estimée est chiffré par scénarios, avec les incertitudes qui l'accompagnent.",
  },
  {
    titre: "Pistes pour combler l'écart",
    texte:
      "PER, assurance-vie, SCPI, immobilier, mais aussi trimestres, cumul emploi-retraite ou cession de l'activité : chaque piste a un rôle, des contreparties et une fiscalité propres. Elles sont présentées sans classement de produits, avec leurs risques et leurs frais.",
  },
  {
    titre: "Restitution écrite",
    texte:
      "Les conclusions vous sont remises par écrit : situation, hypothèses, écart, pistes et plan d'actions ordonné. Vous décidez ensuite librement de la suite, avec nous ou non. Les modalités d'un éventuel suivi sont précisées par écrit avant tout engagement.",
  },
];

const livrables = [
  "Une synthèse écrite de votre situation par régime, et des hypothèses retenues.",
  "Une estimation de pension et de l'écart avec votre objectif de revenu, par scénarios, avec leurs limites.",
  "Une présentation écrite des pistes d'épargne et d'optimisation des droits, avec leurs avantages et leurs contreparties.",
  "Un plan d'actions ordonné, que vous êtes libre de mettre en œuvre avec nous ou non.",
];

export default function OffreBilanRetraiteIndependants() {
  return (
    <>
      <EnTeteInd
        eyebrow="Indépendants — offre"
        h1={meta.h1}
        sub="Une démarche structurée, en cinq étapes, pour situer vos droits à retraite d'indépendant et réfléchir à une épargne complémentaire adaptée à votre statut et à votre situation."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Ce bilan retraite en cinq étapes s'adresse aux indépendants qui veulent situer leurs droits, estimer l'écart avec un objectif de revenu et examiner des pistes avec leurs risques et leurs frais. Il ne garantit ni rendement ni résultat, et ne remplace pas un conseil fiscal, juridique ou comptable.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À qui s'adresse ce bilan retraite ?"],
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

          <Definition terme="Bilan retraite d'un indépendant">
            démarche écrite qui recense les droits à pension acquis auprès des régimes, estime l'écart avec un objectif de revenu à la retraite et présente les pistes possibles, avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">À qui s'adresse ce bilan retraite ?</h2>
          <Reponse>
            Il s'adresse aux indépendants de tous statuts : artisans, commerçants, micro-entrepreneurs, gérants majoritaires de SARL ou d'EURL, présidents de SASU ou de SAS assimilés salariés, conjoints collaborateurs. Il suppose un horizon de plusieurs années, une épargne régulière possible et l'acceptation que la valeur d'une épargne investie fluctue, avec un risque de perte en capital.
          </Reponse>
          <p>
            Les droits diffèrent selon le statut. Avant de venir, vous pouvez situer les ordres de grandeur avec notre page sur la <LienInd slug="pension-moyenne-taux-remplacement-independants">pension et le taux de remplacement des indépendants</LienInd>, puis comprendre le <LienInd slug="regime-ssi-base-complementaire-independants">régime de base et complémentaire des indépendants</LienInd> et tester une première estimation avec le <LienInd slug="simulateur-retraite-independant">simulateur de l'écart de retraite d'un indépendant</LienInd>. Le hub <Link to="/independants">retraite des indépendants</Link> rassemble l'ensemble des guides par statut. Les professions libérales réglementées disposent de leur propre{" "}
            <Link to="/professions-liberales">espace dédié</Link>.
          </p>

          <h2 id="etapes">Quelles sont les cinq étapes ?</h2>
          <Reponse>
            La démarche suit cinq étapes : la collecte des faits sur votre statut, vos revenus et votre épargne ; l'estimation de la pension avec des hypothèses explicites ; la mesure de l'écart avec un objectif de revenu ; l'examen des pistes pour le combler ; puis la restitution écrite des conclusions et d'un plan d'actions.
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
            À l'étape 4, le <LienInd slug="per-madelin-tns-independants">PER et le Madelin pour un indépendant</LienInd> et le <LienInd slug="comparatif-per-assurance-vie-scpi-independants">comparatif PER, assurance-vie et SCPI</LienInd> donnent le cadre général. Si vous détenez déjà des contrats, l'offre d'<LienInd slug="offre-audit-contrats-independants">audit de vos contrats Madelin, PER et assurance-vie</LienInd> en détaille l'examen.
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
            La durée n'est pas la même pour tous : elle dépend de votre statut, du nombre de régimes et de périodes d'activité à reconstituer, et du nombre de contrats à examiner. Le calendrier est précisé par écrit avant tout engagement. Le premier échange de 15 minutes sert à situer votre demande, sans engagement de votre part.
          </Reponse>

          <h2 id="perimetre">Que ne faisons-nous pas ?</h2>
          <Reponse>
            Le bilan ne comprend ni conseil fiscal personnalisé, ni assistance juridique ou notariale, ni tenue de comptabilité, ni établissement de votre déclaration d'impôt. EXP Capital n'est pas non plus conseil en cession d'entreprise. Il n'offre aucune garantie de rendement ni de résultat. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["État des lieux de la situation retraite et patrimoniale", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Estimation de pension et de l'écart avec un objectif de revenu, hypothèses explicites", "Assistance juridique ou notariale, tenue de la comptabilité"],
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
            Aucun tarif n'est publié sur cette page : il est communiqué par écrit avant tout engagement. Pour comprendre les différents modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Quels risques garder en tête ?</h2>
          <Reponse>
            Toute épargne investie en vue de la retraite comporte des risques : perte partielle ou totale du capital selon les supports, érosion du pouvoir d'achat par l'inflation, longévité supérieure à celle prévue, indisponibilité de certaines enveloppes, frais cumulés et évolution des règles fiscales et sociales. Le bilan les expose, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "Le bilan est une démarche écrite en cinq étapes, qui part de votre statut et de vos droits réels.",
              "Il présente des pistes avec leurs contreparties : aucune garantie de rendement ni de résultat.",
              "Il ne remplace ni un conseil fiscal, ni une assistance juridique ou comptable.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
              { label: "Info Retraite — le portail officiel des régimes de retraite", url: "https://www.info-retraite.fr" },
              { label: "Urssaf — travailleurs indépendants", url: "https://www.urssaf.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "pension-moyenne-taux-remplacement-independants",
              "per-madelin-tns-independants",
              "regime-ssi-base-complementaire-independants",
              "comparatif-per-assurance-vie-scpi-independants",
              "offre-audit-contrats-independants",
              "simulateur-retraite-independant",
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
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
