import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { SAL_S19 } from "../../components/hypotheses-sal.js";
import meta from "./OffreBilanRetraiteSalaries.meta.js";

const etapes = [
  {
    titre: "Reprendre votre carrière",
    texte:
      "Employeurs successifs, statut (non-cadre, cadre, cadre dirigeant), salaires passés et à venir, épargne, contrats, charges, projets. Un trimestre manquant ou un employeur oublié sur le relevé fausse tout le calcul, nous commençons donc par là.",
  },
  {
    titre: "Estimer les deux pensions",
    texte:
      "Vous toucherez une pension du régime général et une autre de l'Agirc-Arrco. Nous les estimons à partir de vos relevés officiels, avec des hypothèses affichées, datées et modifiables, puis nous les comparons aux chiffres publics. Une moyenne nationale reste une moyenne.",
  },
  {
    titre: "Mesurer la baisse de revenu",
    texte:
      "Combien vous faut-il pour vivre, à partir de quel âge, pendant combien de temps ? Nous comparons ce montant à la pension estimée, selon plusieurs scénarios et avec les incertitudes de chacun.",
  },
  {
    titre: "Choisir comment la compenser",
    texte:
      "Racheter des trimestres, partir plus tard, utiliser les contrats de l'entreprise, ouvrir un PER ou une assurance-vie, investir en SCPI ou en immobilier. Pour chaque piste, nous donnons les contreparties, l'impôt, les risques et les frais, sans classer de produits.",
  },
  {
    titre: "Tout mettre par écrit",
    texte:
      "Situation, hypothèses, écart, pistes, plan d'actions ordonné : vous repartez avec un document. Vous choisissez ensuite d'agir avec nous, sans nous ou pas du tout. Les modalités d'un éventuel suivi sont précisées par écrit avant tout engagement.",
  },
];

const documents = [
  "Le relevé de carrière de l'Assurance retraite, à télécharger sur Info-retraite. Il indique vos trimestres et les salaires portés au compte.",
  "Le relevé de points Agirc-Arrco, avec les points acquis chez chaque employeur.",
  "Vos derniers bulletins de salaire et votre dernier avis d'imposition.",
  "Les contrats de l'entreprise : PER collectif, PER obligatoire (article 83), PEE, avec leur dernier relevé.",
  "Vos contrats personnels : PER, assurance-vie, et les conditions de vos éventuels placements immobiliers.",
];

const livrables = [
  "Une synthèse écrite de vos droits, régime général et Agirc-Arrco, avec les hypothèses retenues.",
  "L'estimation de votre pension et de la baisse de revenu, scénario par scénario, avec leurs limites.",
  "Une présentation écrite des pistes, pour épargner comme pour améliorer vos droits, avantages et contreparties compris.",
  "Un plan d'actions ordonné, à mener avec nous ou non.",
];

export default function OffreBilanRetraiteSalaries() {
  return (
    <>
      <EnTeteSal
        eyebrow="Salariés"
        h1={meta.h1}
        sub="Combien toucherez-vous du régime général et de l'Agirc-Arrco, et de combien vos revenus vont-ils baisser ? Nous le calculons à partir de vos relevés, puis nous cherchons avec vous comment compenser."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            à partir de votre relevé de carrière et de vos points Agirc-Arrco, nous estimons votre pension, la baisse de revenu à prévoir et les moyens de la compenser, avec leurs risques et leurs frais. Le bilan ne garantit ni rendement ni résultat, et ne remplace pas un conseil fiscal ou juridique.
          </EnBref>
          <Sommaire
            items={[
              ["pour-qui", "Quels salariés sont concernés ?"],
              ["documents", "Les documents à préparer"],
              ["etapes", "Comment nous procédons"],
              ["livrables", "Ce que vous avez en main à la fin"],
              ["duree", "La durée du bilan"],
              ["perimetre", "Ce que nous ne faisons pas à votre place"],
              ["remuneration", "Comment l'accompagnement est-il rémunéré ?"],
              ["risques", "Ce que vous risquez en épargnant"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Bilan retraite d'un salarié">
            étude écrite des droits à pension acquis au régime général et à l'Agirc-Arrco, de l'écart avec le revenu souhaité à la retraite et des pistes possibles pour le réduire, avec leurs contreparties.
          </Definition>

          <h2 id="pour-qui">Quels salariés sont concernés ?</h2>
          <Reponse>
            Les salariés du secteur privé, cadres, non-cadres ou cadres dirigeants, qui veulent savoir où ils en sont et envisagent d'épargner en complément. Le bilan prend son sens s'il vous reste plusieurs années avant le départ et si vous pouvez mettre de côté régulièrement. Une épargne investie fluctue et peut perdre du capital.
          </Reponse>
          <p>
            Vous pouvez déjà dégrossir le sujet seul. Notre page sur la <LienSal slug="pension-moyenne-taux-remplacement-salaries">pension et le taux de remplacement des salariés</LienSal> donne des repères, celle sur le <LienSal slug="regime-general-agirc-arrco-salaries">fonctionnement du régime général et de l'Agirc-Arrco</LienSal> explique d'où viennent vos deux pensions, et le <LienSal slug="simulateur-retraite-salarie">simulateur de retraite d'un salarié</LienSal> calcule une première estimation.
          </p>

          <h2 id="documents">Les documents à préparer</h2>
          <Reponse>
            Deux relevés sont indispensables : votre relevé de carrière et votre relevé de points Agirc-Arrco. Les deux se téléchargent sur Info-retraite. Ajoutez vos derniers bulletins de salaire, votre avis d'imposition et vos contrats, ceux de l'entreprise (PER collectif, article 83, PEE) comme les vôtres (PER, assurance-vie).
          </Reponse>
          <ul className="reassurance-list">
            {documents.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <h2 id="etapes">Comment nous procédons</h2>
          <Reponse>
            Le bilan avance en cinq temps. Nous vérifions votre carrière sur les relevés, nous estimons vos deux pensions, nous mesurons la baisse de revenu, nous étudions les façons de la compenser, et nous vous remettons le résultat par écrit avec un plan d'actions. Les hypothèses sont affichées à chaque étape.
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
            Deux lectures utiles avant l'étape 4 : le <LienSal slug="per-individuel-salarie">PER individuel d'un salarié</LienSal> et le <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries">comparatif PER, assurance-vie et immobilier</LienSal>. Pour faire examiner en détail des contrats que vous avez déjà, il existe une offre séparée, l'<LienSal slug="offre-audit-contrats-salaries">audit de vos contrats retraite</LienSal>.
          </p>

          <h2 id="livrables">Ce que vous avez en main à la fin</h2>
          <Reponse>
            Un dossier écrit : vos droits au régime général et à l'Agirc-Arrco, l'estimation de votre pension, l'écart avec le revenu souhaité, les pistes et leurs contreparties, puis un plan d'actions ordonné. Le contenu exact et la fréquence du suivi sont précisés par écrit avant tout engagement.
          </Reponse>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>

          <h2 id="duree">La durée du bilan</h2>
          <Reponse>
            Elle dépend de votre carrière, du nombre d'employeurs et de régimes à reprendre, et du nombre de contrats à examiner : un seul employeur demande moins de travail qu'une dizaine. Le calendrier est précisé par écrit avant tout engagement. Le premier échange de {SAL_S19.premierEchangeMinutes} minutes ne vous engage à rien.
          </Reponse>

          <h2 id="perimetre">Ce que nous ne faisons pas à votre place</h2>
          <Reponse>
            Les démarches auprès des caisses de retraite et votre déclaration d'impôt restent à votre charge. Le bilan ne comprend ni conseil fiscal personnalisé, ni assistance juridique. Il n'offre aucune garantie de rendement ni de résultat. Le périmètre exact est confirmé par écrit avant tout engagement.
          </Reponse>
          <Tableau
            colonnes={["Inclus", "Non inclus"]}
            lignes={[
              ["Point sur vos droits à retraite et votre patrimoine", "Conseil fiscal personnalisé (à demander à un professionnel du droit ou de la fiscalité)"],
              ["Pension estimée et baisse de revenu, hypothèses affichées", "Assistance juridique, négociation avec l'employeur"],
              ["Pistes d'épargne complémentaire et contreparties", "Garantie de rendement ou de résultat"],
              ["Explication des risques et des frais", "Établissement de votre déclaration d'impôt"],
              ["Repérage des contrats d'entreprise et personnels à examiner", "Démarches auprès des caisses à votre place"],
            ]}
          />

          <h2 id="remuneration">Comment l'accompagnement est-il rémunéré ?</h2>
          <Reponse>
            Les modalités de rémunération sont décrites par écrit avant tout engagement. Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915), dont l'accompagnement peut être rémunéré par des honoraires et/ou des commissions selon la mission : c'est un conflit d'intérêts potentiel que nous signalons.
          </Reponse>
          <p>
            Pour comprendre les différents modes de rémunération et leurs risques, voyez <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link> et le guide{" "}
            <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">Combien coûte un conseiller en gestion de patrimoine ?</Link>
          </p>

          <h2 id="risques">Ce que vous risquez en épargnant</h2>
          <Reponse>
            Selon les supports, vous pouvez perdre une partie ou la totalité du capital. L'inflation grignote le pouvoir d'achat, vous pouvez vivre plus longtemps que prévu, et certains placements bloquent l'argent. Les frais et les changements de règles fiscales ou sociales comptent aussi. Le bilan expose ces risques, il ne les supprime pas.
          </Reponse>

          <ARetenir
            points={[
              "Commencez par vérifier votre relevé de carrière : une erreur se répercute sur toute l'estimation.",
              "Votre pension vient de deux régimes, et les contrats de votre entreprise s'y ajoutent.",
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
      <CtaBanner title="Votre relevé de carrière sous la main, 15 minutes suffisent pour commencer." />
    </>
  );
}
