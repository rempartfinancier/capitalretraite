import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import meta from "./OffrePreparationCession.meta.js";

const etapes = [
  {
    titre: "Ce que vous avez, ce que vos caisses vous doivent",
    texte:
      "Nous recensons votre épargne, vos contrats, votre immobilier, votre structure d'exercice et vos droits dans les caisses de base et complémentaire. C'est ce qui permet de savoir si votre retraite a besoin du prix du cabinet, et pour quelle part.",
  },
  {
    titre: "Le revenu visé et les dates",
    texte:
      "Nous chiffrons le revenu que vous voulez après l'arrêt et l'écart avec la pension attendue, avec des hypothèses écrites et modifiables. On ne cède pas toujours le jour où l'on part à la retraite : les deux dates sont étudiées séparément.",
  },
  {
    titre: "Et si la cession se passe autrement ?",
    texte:
      "Une vente comme prévu, une vente tardive, un prix décevant, pas de repreneur du tout : nous regardons ce que devient votre retraite dans chaque cas. Nous ne fixons aucun prix.",
  },
  {
    titre: "Où placer le produit de la vente",
    texte:
      "Si vous percevez un produit de cession, nous comparons les placements possibles (assurance-vie, PER, SCPI, immobilier) : contreparties, impôt à la sortie, délai pour récupérer l'argent. Aucun n'est présenté comme le meilleur, et aucun rendement n'est promis.",
  },
  {
    titre: "Vivre sans les honoraires",
    texte:
      "Pension, retraits sur l'épargne et, le cas échéant, cumul emploi-retraite : nous étudions dans quel ordre utiliser chaque source pour remplacer vos revenus d'activité.",
  },
];

const livrables = [
  "Une synthèse écrite de votre patrimoine et de vos droits à retraite, avec les hypothèses retenues.",
  "Votre objectif de revenu chiffré selon plusieurs scénarios de cession, y compris les moins bons, avec leurs limites.",
  "Une comparaison écrite des placements possibles pour un éventuel produit de cession.",
  "Un plan d'actions ordonné et daté, que vous mettez en œuvre avec nous ou non.",
];

export default function OffrePreparationCession() {
  return (
    <>
      <EnTetePL
        eyebrow="Professions libérales"
        h1={meta.h1}
        sub="Que devient votre retraite si le cabinet se vend bien, se vend mal ou ne se vend pas ? Nous préparons avec vous le volet financier : patrimoine, placement du produit de cession, revenus après l'arrêt."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            nous vous aidons à préparer financièrement la cession de votre cabinet et votre départ : ce que vous possédez, ce que pourrait devenir le produit de la vente, ce qui remplacera vos revenus. Nous n'évaluons pas le cabinet, nous ne promettons ni prix de cession ni rendement, et nous ne remplaçons ni un conseil juridique ni un conseil fiscal.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "Quels libéraux accompagnons-nous ?"],
              ["pourquoi", "Pourquoi ne pas compter seulement sur la vente"],
              ["etapes", "Les cinq étapes"],
              ["livrables", "Ce que nous vous remettons"],
              ["perimetre", "Ce que nous laissons à d'autres professionnels"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Ce qui peut mal tourner"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Préparation financière de la cession d'un cabinet">
            étude de l'effet d'une cession de cabinet ou de patientèle sur le patrimoine et les revenus de retraite du professionnel, sans évaluer l'activité cédée ni intervenir sur l'acte de cession.
          </Definition>

          <h2 id="pour-qui">Quels libéraux accompagnons-nous ?</h2>
          <Reponse>
            Ceux qui pensent céder leur cabinet, leur patientèle ou leurs parts de société d'exercice dans les années à venir et veulent savoir ce que cela changera pour leur retraite. Il faut s'y prendre plusieurs années avant et admettre que ni le produit de la cession ni la valeur de l'épargne ne sont connus d'avance.
          </Reponse>
          <p>
            Le guide sur la <LienPL slug="transmission-cabinet-patientele-retraite">transmission du cabinet et la retraite</LienPL> explique comment se passe une cession. Si vous exercez en société, lisez aussi celui sur la <LienPL slug="societe-exercice-selarl-sasu-retraite">société d'exercice (SELARL, SASU) et la retraite</LienPL> : la structure change ce qui se passe à la sortie.
          </p>

          <h2 id="pourquoi">Pourquoi ne pas compter seulement sur la vente</h2>
          <Reponse>
            Le prix d'un cabinet n'est ni connu ni garanti à l'avance. Il faut un repreneur, le produit peut être imposé, et il arrive en une fois alors que vous aurez besoin d'un revenu pendant des années. La base de votre retraite, ce sont les droits acquis dans vos caisses et l'épargne déjà constituée.
          </Reponse>
          <p>
            Pour évaluer cette base, voyez la <LienPL slug="pension-moyenne-taux-remplacement-liberaux">pension moyenne et le taux de remplacement des libéraux</LienPL>, puis le guide de votre caisse sur la page <Link to="/professions-liberales">Retraite des professions libérales</Link>. S'y prendre plusieurs années avant le départ laisse le temps de vérifier ses droits, de réfléchir au placement du produit et d'organiser la transmission. Aucun texte n'impose de durée : le bon calendrier varie selon votre profession et l'état de votre dossier. Et si vous comptez garder quelques consultations ou missions après la cession, le guide sur le <LienPL slug="cumul-emploi-retraite-liberal">cumul emploi-retraite d'un libéral</LienPL> donne les règles.
          </p>

          <h2 id="etapes">Les cinq étapes</h2>
          <Reponse>
            Nous faisons d'abord l'état de votre patrimoine et de vos droits, puis nous fixons le revenu visé et les dates. Nous testons ensuite plusieurs scénarios de cession sous l'angle financier. Restent deux questions : où placer un éventuel produit de cession, et comment remplacer vos honoraires, avec ou sans cumul.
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
            Pour préparer l'étape 4, la page <LienPL slug="assurance-vie-scpi-lmnp-liberaux">assurance-vie, SCPI et LMNP pour les libéraux</LienPL> détaille les contreparties de chaque placement. Si la cession est encore lointaine ou incertaine, commencez plutôt par le <LienPL slug="offre-bilan-retraite-professions-liberales">bilan retraite pour professions libérales</LienPL>, qui couvre l'ensemble du sujet.
          </p>

          <h2 id="livrables">Ce que nous vous remettons</h2>
          <Reponse>
            Vous repartez avec une synthèse écrite de votre patrimoine et de vos droits, une projection chiffrée pour chaque scénario de cession, une comparaison des placements possibles et un plan d'actions daté. Les hypothèses figurent à côté des chiffres. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <p>
            Revenu visé, date de départ, rendement supposé, fiscalité en vigueur : vous pouvez changer chaque hypothèse et voir l'effet sur le résultat. Ces calculs illustrent des ordres de grandeur, ils ne prédisent rien. Avant même de nous parler, le <Link to="/simulateur-retraite">simulateur retraite</Link> et le <Link to="/bilan-retraite">bilan retraite</Link> permettent d'estimer l'écart entre pension attendue et revenu visé.
          </p>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="perimetre">Ce que nous laissons à d'autres professionnels</h2>
          <Reponse>
            Nous n'estimons pas la valeur du cabinet ou de la patientèle et ne promettons aucun prix. Le conseil juridique et le conseil fiscal personnalisé ne sont pas compris non plus. Aucun rendement ni résultat n'est garanti. Le périmètre exact, y compris l'existence éventuelle d'une gestion sous mandat, est confirmé par écrit avant tout engagement.
          </Reponse>
          <p>
            Le guide sur la <LienPL slug="transmission-cabinet-patientele-retraite">transmission d'un cabinet ou d'une patientèle</LienPL> explique comment la plus-value de cession est imposée en général ; pour votre cas, adressez-vous à un expert-comptable ou à un avocat fiscaliste. Le premier échange de 15 minutes ne vaut pas engagement : les conditions de l'accompagnement sont communiquées par écrit avant toute décision.
          </p>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["État des lieux du patrimoine et des droits à retraite", "Évaluation du cabinet, de la patientèle ou des parts, et promesse de prix de cession"],
              ["Effet de plusieurs scénarios de cession sur vos finances", "Recherche d'un repreneur et négociation de la cession"],
              ["Placements possibles pour un éventuel produit, avec contreparties", "Rédaction de l'acte, conseil juridique ou notarial"],
              ["Revenus après l'arrêt et cumul emploi-retraite", "Conseil fiscal personnalisé sur la plus-value (à demander à un expert-comptable ou un avocat fiscaliste)"],
              ["Explication des risques et des frais", "Garantie de rendement ou de résultat"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Pour comprendre les modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Ce qui peut mal tourner</h2>
          <Reponse>
            La vente peut rapporter moins que prévu, prendre du retard ou ne pas se faire, faute de repreneur. Si elle aboutit, l'argent placé reste exposé : perte partielle ou totale du capital selon les supports, inflation, sommes bloquées sur certains placements, frais qui s'accumulent, règles fiscales qui changent. Un plan aide à s'y préparer, sans supprimer ces risques.
          </Reponse>

          <ARetenir
            points={[
              "Bâtissez votre retraite sur vos droits et votre épargne. Le prix du cabinet vient en plus, s'il vient.",
              "Nous traitons la partie financière. L'évaluation, l'acte et la fiscalité de la plus-value reviennent à un évaluateur, un avocat, un notaire ou un expert-comptable.",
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
      <CtaBanner title="Vous pensez à céder votre cabinet ? Parlons de votre retraite pendant 15 minutes." />
    </>
  );
}
