import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import meta from "./OffrePreparationCession.meta.js";

const etapes = [
  {
    titre: "État des lieux patrimonial et des droits à retraite",
    texte:
      "Nous recensons ce que vous détenez (épargne, contrats, immobilier, structure d'exercice) et vos droits acquis auprès des caisses de base et complémentaire. Sans cette base vérifiée, impossible de savoir ce que la cession devra, ou non, compenser.",
  },
  {
    titre: "Objectif de revenu et calendrier de départ",
    texte:
      "Nous chiffrons, avec des hypothèses affichées et modifiables, le revenu visé après l'arrêt de l'activité et l'écart éventuel avec la pension attendue. La date de cession et la date de départ à la retraite ne coïncident pas toujours : le calendrier est examiné à part.",
  },
  {
    titre: "Scénarios de cession, du point de vue financier",
    texte:
      "Cession à un repreneur, cession tardive, cession à prix inférieur aux attentes ou absence de repreneur : nous testons l'effet de chaque cas sur votre trajectoire financière. Nous ne fixons aucun prix : nous regardons ce que votre plan supporte.",
  },
  {
    titre: "Piste de placement du produit éventuel",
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
  "Une trajectoire chiffrée de l'objectif de revenu, comparée à plusieurs scénarios de cession, avec leurs limites.",
  "Une présentation écrite des pistes de placement d'un éventuel produit de cession, avec leurs avantages et leurs contreparties.",
  "Un plan d'actions ordonné et daté, que vous êtes libre de mettre en œuvre avec nous ou non.",
];

export default function OffrePreparationCession() {
  return (
    <>
      <EnTetePL
        eyebrow="Professions libérales — offre"
        h1={meta.h1}
        sub="Un accompagnement financier pour préparer la cession de votre cabinet et vos revenus de retraite : patrimoine, placement d'un éventuel produit de cession, revenus de remplacement."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            cet accompagnement aide un professionnel libéral à préparer financièrement la cession de son cabinet et son départ à la retraite : patrimoine, usage d'un éventuel produit de cession, revenus de remplacement. Il n'évalue pas le cabinet, ne promet aucun prix de cession ni rendement, et ne remplace ni un conseil juridique ni un conseil fiscal.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "À qui s'adresse cet accompagnement ?"],
              ["pourquoi", "Pourquoi préparer la cession avec sa retraite ?"],
              ["etapes", "Quelles sont les étapes ?"],
              ["livrables", "Que recevez-vous ?"],
              ["perimetre", "Que ne faisons-nous pas ?"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Quels risques garder en tête ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Préparation financière de la cession d'un cabinet">
            démarche qui examine l'effet d'une cession de cabinet ou de patientèle sur le patrimoine et les revenus de retraite du professionnel, sans évaluer l'activité cédée ni intervenir sur l'acte de cession.
          </Definition>

          <h2 id="pour-qui">À qui s'adresse cet accompagnement ?</h2>
          <Reponse>
            Il s'adresse aux professionnels libéraux qui envisagent de céder leur cabinet, leur patientèle ou leurs parts de société d'exercice dans les années à venir et veulent situer l'effet de cette opération sur leur retraite. Il suppose un horizon de plusieurs années et l'acceptation que le produit de cession et la valeur de l'épargne restent incertains.
          </Reponse>
          <p>
            Avant tout rendez-vous, le guide sur la <LienPL slug="transmission-cabinet-patientele-retraite">transmission du cabinet et la retraite</LienPL> décrit les mécanismes généraux, et celui sur la <LienPL slug="societe-exercice-selarl-sasu-retraite">société d'exercice (SELARL, SASU) et la retraite</LienPL> rappelle ce que la structure change à la sortie.
          </p>

          <h2 id="pourquoi">Pourquoi préparer la cession avec sa retraite ?</h2>
          <Reponse>
            Parce que la cession ne remplace pas la retraite : son produit n'est ni connu ni garanti à l'avance, il dépend de l'existence d'un repreneur, peut être imposé et arrive en une fois, alors que les besoins s'étalent sur des années. Les droits acquis auprès des caisses et l'épargne constituée restent la base à situer.
          </Reponse>
          <p>
            Pour situer cette base, voyez la page sur la <LienPL slug="pension-moyenne-taux-remplacement-liberaux">pension moyenne et le taux de remplacement des libéraux</LienPL>, et la page <Link to="/professions-liberales">Retraite des professions libérales</Link> pour retrouver le guide de votre caisse. Un horizon de plusieurs années avant le départ laisse le temps de situer ses droits, de réfléchir au placement d'un éventuel produit et d'organiser la transmission ; il ne s'agit pas d'une durée réglementaire, et le bon calendrier varie selon la profession et la situation de chacun. Si une activité réduite est envisagée après la cession, le guide sur le <LienPL slug="cumul-emploi-retraite-liberal">cumul emploi-retraite d'un libéral</LienPL> précise le cadre.
          </p>

          <h2 id="etapes">Quelles sont les étapes ?</h2>
          <Reponse>
            La démarche suit cinq étapes : l'état des lieux du patrimoine et des droits à retraite, l'objectif de revenu et le calendrier de départ, l'examen de plusieurs scénarios de cession sous l'angle financier, les pistes de placement d'un éventuel produit de cession, puis l'organisation des revenus de remplacement et du cumul.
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
            À l'étape 4, les <LienPL slug="assurance-vie-scpi-lmnp-liberaux">enveloppes assurance-vie, SCPI et LMNP pour les libéraux</LienPL> en détaillent les contreparties. Si votre projet dépasse la cession, l'offre de <LienPL slug="offre-bilan-retraite-professions-liberales">bilan retraite pour professions libérales</LienPL> couvre l'ensemble de votre situation.
          </p>

          <h2 id="livrables">Que recevez-vous ?</h2>
          <Reponse>
            Vous recevez des documents écrits : une synthèse de votre situation patrimoniale et de vos droits avec les hypothèses retenues, une trajectoire chiffrée comparée à plusieurs scénarios de cession, une présentation des pistes de placement et de leurs contreparties, et un plan d'actions. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <p>
            Les chiffres présentés reposent sur des hypothèses affichées et modifiables (revenu visé, date de départ, rendement supposé, fiscalité en vigueur) : ils illustrent des ordres de grandeur, pas une prévision. Pour un premier repère avant tout rendez-vous, le <Link to="/simulateur-retraite">simulateur retraite</Link> et le <Link to="/bilan-retraite">bilan retraite</Link> permettent d'estimer l'écart entre pension attendue et revenu visé.
          </p>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="perimetre">Que ne faisons-nous pas ?</h2>
          <Reponse>
            L'accompagnement ne comprend ni valorisation du cabinet ou de la patientèle, ni promesse de prix de cession, ni conseil juridique, ni conseil fiscal personnalisé. Il n'offre aucune garantie de rendement ni de résultat. Le périmètre exact, y compris l'existence éventuelle d'une gestion sous mandat, est confirmé par écrit avant tout engagement.
          </Reponse>
          <p>
            Pour la fiscalité de la plus-value de cession, le guide sur la <LienPL slug="transmission-cabinet-patientele-retraite" /> expose les mécanismes généraux ; leur application à votre cas relève d'un expert-comptable ou d'un avocat fiscaliste. Le premier échange de 15 minutes ne vaut pas engagement : les conditions de l'accompagnement sont communiquées par écrit avant toute décision.
          </p>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["État des lieux patrimonial et des droits à retraite", "Évaluation du cabinet, de la patientèle ou des parts, et promesse de prix de cession"],
              ["Scénarios de cession testés sous l'angle financier", "Recherche d'un repreneur et négociation de la cession"],
              ["Pistes de placement d'un éventuel produit, avec contreparties", "Rédaction de l'acte, conseil juridique ou notarial"],
              ["Réflexion sur les revenus de remplacement et le cumul", "Conseil fiscal personnalisé sur la plus-value (à demander à un expert-comptable ou un avocat fiscaliste)"],
              ["Pédagogie sur les risques et les frais", "Garantie de rendement ou de résultat"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, cabinet de conseil en gestion de patrimoine (CIF), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Pour comprendre les modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Quels risques garder en tête ?</h2>
          <Reponse>
            Le produit de cession peut être inférieur aux attentes, différé, voire nul faute de repreneur. Une fois placé, il expose à des risques : perte partielle ou totale du capital selon les supports, inflation, indisponibilité de certaines enveloppes, frais cumulés, changement des règles fiscales. L'accompagnement les expose, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "La cession ne remplace pas la retraite : son produit n'est ni connu ni garanti à l'avance.",
              "L'accompagnement est financier et patrimonial : pas de valorisation du cabinet, pas de conseil juridique ni fiscal.",
              "Les pistes de placement sont présentées avec leurs contreparties : aucune garantie de rendement ni de résultat.",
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
              "transmission-cabinet-patientele-retraite",
              "societe-exercice-selarl-sasu-retraite",
              "assurance-vie-scpi-lmnp-liberaux",
              "cumul-emploi-retraite-liberal",
              "offre-bilan-retraite-professions-liberales",
              "pension-moyenne-taux-remplacement-liberaux",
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
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite et la cession de votre cabinet." />
    </>
  );
}
