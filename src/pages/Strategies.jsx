import { Link } from "react-router-dom";
import { CtaBanner } from "../components/Layout.jsx";
import { PILIER } from "../components/Parcours.jsx";

const cards = [
  {
    to: "/strategies/per",
    title: "Le PER",
    text: "Le contrat prévu pour la retraite : les versements peuvent être déduits, l'argent est bloqué jusqu'au départ, et l'on sort en capital ou en rente. Il est surtout intéressant quand la TMI est élevée et que l'on peut se passer de la somme.",
  },
  {
    to: "/strategies/assurance-vie-retraite",
    title: "L'assurance-vie retraite",
    text: "L'argent reste disponible à tout moment et l'impôt s'allège après 8 ans. On peut programmer des retraits réguliers à la retraite, et la transmission suit des règles favorables. Attention aux frais et, sur les unités de compte, au risque de perte.",
  },
  {
    to: "/strategies/pea-retraite",
    title: "Le PEA retraite",
    text: "Investir en actions européennes sur 10 à 20 ans, puis sortir en capital exonéré d'impôt sur les plus-values ou en rente viagère défiscalisée. La valeur suit les marchés : mieux vaut ne pas avoir besoin de l'argent un jour de baisse.",
  },
  {
    to: "/strategies/immobilier-retraite",
    title: "L'immobilier retraite",
    text: "SCPI à crédit, LMNP, usufruit temporaire, démembrement : plusieurs façons de toucher des loyers à la retraite. Il faut compter avec l'impôt, les périodes sans locataire et le temps de revendre.",
  },
  {
    to: "/strategies/decumulation",
    title: "La décumulation",
    text: "Dans quel ordre vider ses comptes, à quel rythme et avec quel impôt, pour ne pas épuiser son capital trop tôt. On y pense souvent au dernier moment.",
  },
];

export default function Strategies() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Stratégies</span>
          <h1>Les 5 stratégies d'une retraite par capitalisation</h1>
          <p className="sub">
            Le PER, l'assurance-vie, le PEA et l'immobilier pour constituer un capital, puis les retraits pour en vivre. Ce que chaque solution apporte et ce qu'elle coûte.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <p>
            Aucun placement ne convient à tout le monde, et on en combine souvent plusieurs. Chaque page ci-dessous en présente un. La dernière traite de la décumulation, c'est-à-dire de la façon de transformer le capital en revenus. Pour tout reprendre dans l'ordre, voyez la page{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link> ou le{" "}
            <Link to={PILIER}>guide complet</Link>.
          </p>
          <p>
            Quatre éléments orientent le choix : votre <strong>âge</strong> (donc le nombre d'années avant la retraite), votre <strong>tranche marginale d'imposition</strong>,
            votre <strong>patrimoine existant</strong> et votre <strong>besoin de liquidité</strong>.
            Deux personnes du même âge, avec le même revenu, peuvent faire des choix opposés si l'une
            a déjà une épargne disponible et l'autre non.
          </p>
          <p>
            Chaque page explique comment la stratégie fonctionne, à qui elle convient, à qui elle ne convient pas, et ses défauts.
          </p>
        </div>
        <div className="container">
          <div className="card-grid">
            {cards.map((c, i) => (
              <Link key={c.to} to={c.to} className="card">
                <span className="card-kicker">Stratégie {i + 1} sur 5</span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <span className="card-more">Lire la page</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner title="Vous hésitez entre plusieurs stratégies ? Parlons-en." />
    </>
  );
}
