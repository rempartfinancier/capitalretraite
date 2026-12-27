import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FAQ_OFFRE as faq } from "../lib/faq-offre.js";

const etapes = [
  {
    titre: "Cadrage et état des lieux",
    texte:
      "Nous rassemblons les faits : relevé de carrière, épargne déjà constituée, contrats et comptes ouverts, charges, projets. Une projection bâtie sur un relevé erroné ne vaut rien, d'où cette vérification en premier.",
    liens: [
      { to: "/guide/verifier-releve-de-carriere-retraite", label: "Vérifier son relevé de carrière" },
    ],
  },
  {
    titre: "Objectif de revenu complémentaire et horizon",
    texte:
      "De quel revenu en plus de la pension aurez-vous besoin, à partir de quand et pendant combien de temps ? Nous le chiffrons avec le simulateur, à partir d'hypothèses prudentes et datées que vous pouvez modifier.",
    liens: [{ to: "/simulateur-retraite", label: "Le simulateur retraite" }],
  },
  {
    titre: "Choix des placements",
    texte:
      "PER, assurance-vie, PEA, immobilier : chacun a sa fiscalité et ses défauts. Nous regardons lesquels retenir, et dans quelles proportions, selon le nombre d'années devant vous, votre tranche d'imposition et l'argent que vous devez pouvoir récupérer vite.",
    liens: [
      { to: "/strategies", label: "Les stratégies" },
      { to: "/retraite-par-capitalisation", label: "La retraite par capitalisation" },
    ],
  },
  {
    titre: "Mise en place et suivi",
    texte:
      "Vous avez décidé : place aux ouvertures, aux transferts et aux versements. Nous vérifions ensuite régulièrement que l'épargne avance comme prévu, et nous corrigeons si vos revenus, vos projets ou les règles changent.",
    liens: [],
  },
  {
    titre: "Plan de décaissement",
    texte:
      "Quel compte vider en premier, rente ou retraits programmés, combien d'impôt à la sortie : ces choix se préparent bien avant le départ.",
    liens: [{ to: "/strategies/decumulation", label: "La décumulation" }],
  },
];

const livrables = [
  "Un document de synthèse écrit de votre situation et des hypothèses retenues.",
  "Un calcul du revenu complémentaire visé, avec plusieurs scénarios et leurs limites.",
  "Une comparaison écrite des placements envisagés et de leur répartition, avec leurs avantages et leurs contreparties.",
  "Un plan d'actions ordonné, que vous êtes libre de mettre en œuvre avec nous ou non.",
  "Un point de suivi périodique, dont les modalités sont précisées par écrit.",
];


export default function AccompagnementCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Accompagnement</span>
          <h1>Un accompagnement pour construire votre retraite par capitalisation</h1>
          <p className="sub">
            Cinq étapes pour compléter vos pensions avec une épargne qui tient compte de votre âge, de votre budget et des baisses que vous pouvez supporter.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>À qui s'adresse cet accompagnement</h2>
          <p>
            D'abord aux cadres, aux fonctionnaires et aux indépendants qui se demandent quel écart séparera leurs revenus actuels de leurs futures pensions. Il convient aussi aux couples qui veulent épargner à deux de façon coordonnée.
          </p>
          <p>
            Il faut pouvoir épargner régulièrement, avoir plusieurs années devant soi et accepter que la valeur d'une épargne investie monte et baisse. Sinon, d'autres priorités peuvent passer avant, comme rembourser un crédit cher ou mettre de côté une réserve. Nous expliquons{" "}
            <Link to="/pour-qui-retraite-capitalisation">pour qui, et pour qui pas</Link>.
          </p>
          <p>
            Rien ne presse : vous pouvez d'abord{" "}
            <Link to="/retraite-par-capitalisation">comprendre la retraite par capitalisation</Link>,
            puis comparer les placements dans nos pages{" "}
            <Link to="/strategies">stratégies</Link>, et nous écrire ensuite.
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
                    <Link to={l.to}>{l.label}</Link>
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
            Ce périmètre est confirmé par écrit avant tout engagement.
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
                  <td>Comparaison des placements et de leur répartition, avec leurs contreparties</td>
                  <td>Gestion sous mandat</td>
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

          <h2>Les risques</h2>
          <p>
            Selon les supports, vous pouvez perdre une partie ou la totalité du capital. L'inflation, elle, réduit ce que votre épargne permet d'acheter. Vous pouvez aussi vivre plus longtemps que prévu, avoir besoin d'une somme bloquée, payer des frais année après année ou voir les règles fiscales changer. Être accompagné ne supprime aucun de ces risques. Pour comparer les placements sous cet angle, consultez le guide{" "}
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
