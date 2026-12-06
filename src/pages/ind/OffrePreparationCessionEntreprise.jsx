import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import meta from "./OffrePreparationCessionEntreprise.meta.js";

const etapes = [
  {
    titre: "État des lieux patrimonial et des droits à retraite",
    texte:
      "Nous recensons ce que vous détenez (épargne, contrats, immobilier, structure de l'entreprise) et vos droits acquis auprès des régimes de base et complémentaire selon votre statut. Sans cette base vérifiée, impossible de savoir ce que la cession devra, ou non, compenser.",
  },
  {
    titre: "Calendrier de cession et de départ",
    texte:
      "La date de cession et la date de départ à la retraite ne coïncident pas toujours. Nous examinons avec vous l'enchaînement possible : fin d'activité, liquidation des pensions, éventuelle poursuite d'une activité, en nous appuyant sur les règles officielles de vos régimes.",
  },
  {
    titre: "Objectif de revenu et scénarios de cession",
    texte:
      "Nous chiffrons, avec des hypothèses affichées et modifiables, le revenu visé après l'arrêt de l'activité et l'écart éventuel avec la pension attendue. Cession à un repreneur, cession tardive, prix inférieur aux attentes, absence de repreneur : nous testons ce que votre plan supporte, sans fixer aucun prix.",
  },
  {
    titre: "Pistes de placement du produit éventuel",
    texte:
      "Si un produit de cession est perçu, nous présentons les enveloppes possibles (assurance-vie, PER, SCPI, immobilier), leurs contreparties, leur fiscalité de sortie et leur liquidité, sans classement unique et sans promesse de rendement.",
  },
  {
    titre: "Revenus de remplacement et cumul",
    texte:
      "Nous articulons pension, retraits d'épargne et, le cas échéant, cumul emploi-retraite, pour étudier comment passer du revenu d'activité à des revenus de remplacement, et dans quel ordre mobiliser chaque source.",
  },
];

const livrables = [
  "Une synthèse écrite de votre situation patrimoniale et de vos droits, avec les hypothèses retenues.",
  "Un calendrier comparé de cession et de départ, et une trajectoire chiffrée de l'objectif de revenu selon plusieurs scénarios, avec leurs limites.",
  "Une présentation écrite des pistes de placement d'un éventuel produit de cession, avec leurs avantages et leurs contreparties.",
  "Un plan d'actions ordonné, que vous êtes libre de mettre en œuvre avec nous ou non.",
];

export default function OffrePreparationCessionEntreprise() {
  return (
    <>
      <EnTeteInd
        eyebrow="Indépendants — offre"
        h1={meta.h1}
        sub="Un accompagnement financier pour préparer la cession de votre entreprise et vos revenus de retraite : calendrier, patrimoine, effets sur vos droits, cumul. Il complète, sans les remplacer, vos conseils juridique, fiscal et comptable."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Cet accompagnement aide un indépendant à préparer financièrement la cession de son entreprise et son départ à la retraite : calendrier, patrimoine, droits à pension, usage d'un éventuel produit de cession, cumul. EXP Capital n'est pas conseil en cession d'entreprise : il n'évalue pas l'entreprise, ne promet aucun prix ni rendement, et ne remplace ni un conseil juridique ni un conseil fiscal.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À qui s'adresse cet accompagnement ?"],
              ["pourquoi", "Pourquoi préparer la cession avec sa retraite ?"],
              ["etapes", "Quelles sont les étapes ?"],
              ["livrables", "Que recevez-vous ?"],
              ["perimetre", "Que ne faisons-nous pas ?"],
              ["professionnels", "Vers quels professionnels se tourner pour la cession ?"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Quels risques garder en tête ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Préparation financière de la cession d'une entreprise">
            démarche qui examine l'effet d'une cession d'entreprise, de fonds de commerce ou de parts de société sur le patrimoine et les revenus de retraite de l'indépendant, sans évaluer l'activité cédée ni intervenir sur l'opération de cession elle-même.
          </Definition>

          <h2 id="pour-qui">À qui s'adresse cet accompagnement ?</h2>
          <Reponse>
            Il s'adresse aux indépendants qui envisagent de céder leur entreprise, leur fonds de commerce ou leurs parts de société dans les années à venir : artisans, commerçants, gérants majoritaires, dirigeants assimilés salariés. Il suppose un horizon indicatif de plusieurs années avant la cession et l'acceptation que le produit de cession et la valeur de l'épargne restent incertains.
          </Reponse>
          <p>
            Avant tout rendez-vous, le guide sur <LienInd slug="cession-entreprise-fonds-de-commerce-retraite">la cession de son entreprise ou de son fonds de commerce pour sa retraite</LienInd> décrit les mécanismes généraux. Pour un dirigeant de société, l'effet de la rémunération sur les droits est abordé dans le guide <LienInd slug="salaire-dividendes-retraite-dirigeant">salaire ou dividendes</LienInd>. Le hub <Link to="/independants">retraite des indépendants</Link> regroupe les guides par statut. Les règles de plus-value de cession sont détaillées dans le guide sur la cession, non reprises ici. Les professions libérales réglementées disposent de leur propre offre :{" "}
            <Link to="/professions-liberales/offre-preparation-cession-cabinet">préparer la cession de son cabinet</Link>.
          </p>

          <h2 id="pourquoi">Pourquoi préparer la cession avec sa retraite ?</h2>
          <Reponse>
            Parce que la cession ne remplace pas la retraite : son produit n'est ni connu ni garanti à l'avance, il dépend de l'existence d'un repreneur, peut être imposé et arrive en une fois, alors que les besoins s'étalent sur des années. Les droits acquis auprès des régimes et l'épargne constituée restent la base à situer.
          </Reponse>
          <p>
            Pour situer cette base, voyez la page sur la <LienInd slug="pension-moyenne-taux-remplacement-independants">pension moyenne et le taux de remplacement des indépendants</LienInd>. Si une activité réduite est envisagée après la cession, le guide sur le <LienInd slug="cumul-emploi-retraite-independant">cumul emploi-retraite d'un indépendant</LienInd> précise le cadre.
          </p>

          <h2 id="etapes">Quelles sont les étapes ?</h2>
          <Reponse>
            La démarche suit cinq étapes : l'état des lieux du patrimoine et des droits à retraite, le calendrier de cession et de départ, l'objectif de revenu avec plusieurs scénarios de cession sous l'angle financier, les pistes de placement d'un éventuel produit de cession, puis l'organisation des revenus de remplacement et du cumul.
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
            À l'étape 4, les <LienInd slug="assurance-vie-scpi-lmnp-independants">enveloppes assurance-vie, SCPI et LMNP pour les indépendants</LienInd> en détaillent les contreparties. Si votre projet dépasse la cession, l'offre de <LienInd slug="offre-bilan-retraite-independants">bilan retraite pour indépendants</LienInd> couvre l'ensemble de votre situation.
          </p>

          <h2 id="livrables">Que recevez-vous ?</h2>
          <Reponse>
            Vous recevez des documents écrits : une synthèse de votre situation patrimoniale et de vos droits avec les hypothèses retenues, un calendrier comparé et une trajectoire chiffrée par scénarios, une présentation des pistes de placement et de leurs contreparties, et un plan d'actions. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="perimetre">Que ne faisons-nous pas ?</h2>
          <Reponse>
            EXP Capital n'est pas conseil en cession d'entreprise. L'accompagnement ne comprend ni valorisation de l'entreprise, ni promesse de prix de cession, ni conseil juridique, ni conseil fiscal personnalisé. Il n'offre aucune garantie de rendement ni de résultat. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["État des lieux patrimonial et des droits à retraite", "Évaluation de l'entreprise, du fonds ou des parts, et promesse de prix de cession"],
              ["Calendrier de cession et de départ examiné sous l'angle financier", "Recherche d'un repreneur et négociation de la cession"],
              ["Pistes de placement d'un éventuel produit, avec contreparties", "Rédaction de l'acte, conseil juridique ou notarial"],
              ["Réflexion sur les revenus de remplacement et le cumul", "Conseil fiscal personnalisé sur la plus-value (à demander à un expert-comptable ou un avocat fiscaliste)"],
              ["Pédagogie sur les risques et les frais", "Garantie de rendement ou de résultat"],
            ]}
          />

          <h2 id="professionnels">Vers quels professionnels se tourner pour la cession ?</h2>
          <Reponse>
            Selon les besoins : un expert-comptable pour les comptes et la valorisation, un avocat ou un notaire pour l'acte et la forme de la cession, un avocat fiscaliste pour la plus-value, un intermédiaire spécialisé en transmission pour trouver un repreneur. EXP Capital intervient en complément.
          </Reponse>

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Aucun tarif n'est publié sur cette page : il est communiqué par écrit avant tout engagement. Pour comprendre les modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Quels risques garder en tête ?</h2>
          <Reponse>
            Le produit de cession peut être inférieur aux attentes, différé, voire nul faute de repreneur. Une fois placé, il expose à des risques : perte partielle ou totale du capital selon les supports, inflation, indisponibilité de certaines enveloppes, frais cumulés, changement des règles fiscales. L'accompagnement les expose, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "La cession ne remplace pas la retraite : son produit n'est ni connu ni garanti à l'avance.",
              "EXP Capital n'est pas conseil en cession d'entreprise : l'accompagnement est financier et patrimonial, sans valorisation ni conseil juridique ou fiscal.",
              "Les pistes de placement sont présentées avec leurs contreparties : aucune garantie de rendement ni de résultat.",
              "Rémunération, durée et conditions de fin de mission sont précisées par écrit avant tout engagement.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "ORIAS — registre des intermédiaires en assurance, banque et finance", url: "https://www.orias.fr" },
              { label: "Info Retraite — le portail officiel des régimes de retraite", url: "https://www.info-retraite.fr" },
              { label: "Impots.gouv.fr — professionnel : cession d'entreprise", url: "https://www.impots.gouv.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "cession-entreprise-fonds-de-commerce-retraite",
              "salaire-dividendes-retraite-dirigeant",
              "assurance-vie-scpi-lmnp-independants",
              "cumul-emploi-retraite-independant",
              "offre-bilan-retraite-independants",
              "pension-moyenne-taux-remplacement-independants",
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
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite et la cession de votre entreprise." />
    </>
  );
}
