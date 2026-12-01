import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FAQ_OFFRE as faq } from "../lib/faq-offre.js";

const etapes = [
  {
    titre: "Cadrage et état des lieux",
    texte:
      "Nous commençons par rassembler les faits : relevé de carrière, épargne déjà constituée, enveloppes ouvertes, charges et projets. Sans base vérifiée, toute projection reste fragile.",
    liens: [
      { to: "/guide/verifier-releve-de-carriere-retraite", label: "Vérifier son relevé de carrière" },
    ],
  },
  {
    titre: "Objectif de revenu complémentaire et horizon",
    texte:
      "Nous traduisons votre besoin en objectif : quel revenu complémentaire, à partir de quand, pendant combien de temps. Cet objectif est chiffré avec le simulateur, à partir d'hypothèses prudentes, datées et modifiables.",
    liens: [{ to: "/simulateur-retraite", label: "Le simulateur retraite" }],
  },
  {
    titre: "Choix et articulation des briques",
    texte:
      "PER, assurance-vie, PEA, immobilier : chaque enveloppe a un rôle, des contreparties et une fiscalité propres. Le sujet n'est pas de choisir « la meilleure », mais de les articuler selon votre horizon, votre fiscalité et votre besoin de liquidité.",
    liens: [
      { to: "/strategies", label: "Les stratégies" },
      { to: "/retraite-par-capitalisation", label: "La retraite par capitalisation" },
    ],
  },
  {
    titre: "Mise en place et suivi",
    texte:
      "Une fois les pistes arrêtées, les ouvertures, transferts et versements se mettent en place. Un suivi régulier permet de vérifier que la trajectoire reste cohérente avec l'objectif, et de l'ajuster si votre situation ou les règles évoluent.",
    liens: [],
  },
  {
    titre: "Plan de décaissement",
    texte:
      "Constituer un capital ne suffit pas : encore faut-il savoir comment le transformer en revenu. Ordre des retraits, rente ou sorties programmées, fiscalité : cette étape se prépare bien avant le départ.",
    liens: [{ to: "/strategies/decumulation", label: "La décumulation" }],
  },
];

const livrables = [
  "Un document de synthèse écrit de votre situation et des hypothèses retenues.",
  "Une trajectoire chiffrée de l'objectif de revenu complémentaire, avec ses scénarios et ses limites.",
  "Une présentation écrite des pistes d'articulation entre enveloppes, avec leurs avantages et leurs contreparties.",
  "Un plan d'actions ordonné, que vous êtes libre de mettre en œuvre avec nous ou non.",
  "Un point de suivi périodique, dont les modalités sont précisées par écrit.",
];


export default function AccompagnementCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Agir — accompagnement</span>
          <h1>Un accompagnement pour construire votre retraite par capitalisation</h1>
          <p className="sub">
            Une démarche structurée, en cinq étapes, pour compléter vos pensions de retraite par
            répartition avec une épargne adaptée à votre situation, à votre horizon et à votre
            tolérance au risque.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>À qui s'adresse cet accompagnement</h2>
          <p>
            Il s'adresse d'abord aux cadres, aux fonctionnaires et aux indépendants qui
            s'interrogent sur l'écart entre leurs revenus actuels et les pensions qu'ils peuvent
            attendre. Il convient aussi aux couples qui veulent coordonner leurs efforts d'épargne.
          </p>
          <p>
            Il suppose une capacité d'épargne régulière, un horizon de plusieurs années et
            l'acceptation que la valeur d'une épargne investie fluctue. Si ces conditions ne sont
            pas réunies, d'autres leviers peuvent passer avant. Une page dédiée détaille{" "}
            <Link to="/pour-qui-retraite-capitalisation">pour qui, et pour qui pas</Link>.
          </p>
          <p>
            Cette démarche prolonge le contenu du site : vous pouvez d'abord{" "}
            <Link to="/retraite-par-capitalisation">comprendre la retraite par capitalisation</Link>,
            puis comparer les enveloppes dans les{" "}
            <Link to="/strategies">stratégies</Link>, avant de passer à l'action.
          </p>
        </div>
      </section>

      <section className="section section-ivoire">
        <div className="container">
          <h2>Les cinq étapes</h2>
          <div className="realites">
            {etapes.map((e, i) => (
              <div className="realite" key={e.titre}>
                <span className="num">{i + 1}</span>
                <h3>{e.titre}</h3>
                <p>{e.texte}</p>
                {e.liens.map((l) => (
                  <p key={l.to}>
                    <Link to={l.to}>{l.label} →</Link>
                  </p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Ce que vous recevez</h2>
          <ul className="reassurance-list">
            {livrables.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          {/* À COMPLÉTER : liste exacte des livrables, format, nombre de rendez-vous et fréquence du suivi */}
          <p>
            Le contenu exact des livrables et la fréquence du suivi sont précisés par écrit avant
            tout engagement.
          </p>

          <h2>Inclus et non inclus</h2>
          <p>
            Pour éviter tout malentendu, voici le périmètre de la démarche. Il est confirmé par
            écrit avant tout engagement.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Inclus</th>
                  <th>Non inclus</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>État des lieux de la situation retraite et patrimoniale</td>
                  <td>Conseil fiscal personnalisé hors périmètre de cet accompagnement (à demander à un professionnel du droit ou de la fiscalité)</td>
                </tr>
                <tr>
                  <td>Objectif de revenu complémentaire chiffré avec des hypothèses explicites</td>
                  <td>Assistance juridique ou notariale</td>
                </tr>
                <tr>
                  <td>Pistes d'articulation entre enveloppes, avec leurs contreparties</td>
                  <td>Gestion sous mandat, sauf mention contraire écrite</td>
                </tr>
                <tr>
                  <td>Mise en place et suivi, selon les modalités convenues par écrit</td>
                  <td>Garantie de rendement</td>
                </tr>
                <tr>
                  <td>Réflexion sur le plan de décaissement</td>
                  <td>Garantie de résultat</td>
                </tr>
                <tr>
                  <td>Pédagogie sur les risques et les frais</td>
                  <td>Établissement de votre déclaration d'impôt</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Les risques à garder en tête</h2>
          <p>
            Toute épargne investie en vue de la retraite comporte des risques : perte partielle ou
            totale du capital selon les supports, érosion du pouvoir d'achat par l'inflation,
            longévité supérieure à celle prévue, indisponibilité de certaines enveloppes, frais
            cumulés et évolution des règles fiscales. L'accompagnement les expose, il ne les
            supprime pas. Pour comparer les enveloppes sous cet angle, consultez le guide{" "}
            <Link to="/guide/meilleure-enveloppe-retraite">meilleure enveloppe retraite</Link>.
          </p>

          <h2>Questions fréquentes</h2>
          {faq.map((f) => (
            <div key={f.q}>
              <h3>{f.q}</h3>
              <p>
                {f.a}
                {f.lien && (
                  <>
                    {" "}
                    <Link to={f.lien.to}>{f.lien.label}</Link>.
                  </>
                )}
              </p>
            </div>
          ))}
          {/* À COMPLÉTER : durée type, modalités de rémunération, engagement et conditions de résiliation */}
          <p>
            Les modalités de rémunération, la durée et les conditions de fin de mission sont
            précisées par écrit avant tout engagement. Pour savoir comment nous travaillons, voyez{" "}
            <Link to="/comment-nous-travaillons">notre méthode et notre cadre réglementaire</Link>.
          </p>

          <h2>Pour aller plus loin</h2>
          <ul>
            <li>
              <Link to="/guide/capital-retraite-objectif-et-construction">
                Capital retraite : objectif et construction
              </Link>
            </li>
            <li>
              <Link to="/guide/conseiller-ou-gerer-seul-sa-retraite">
                Conseiller ou gérer seul sa retraite
              </Link>
            </li>
            <li>
              <Link to="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</Link>
            </li>
            <li>
              <Link to="/contact">Nous poser une question</Link>
            </li>
          </ul>
        </div>
      </section>

      <AuthorBox />
      <RiskNotice />
      <CtaBanner title="Faire le point sur votre retraite, sans engagement" />
    </>
  );
}
