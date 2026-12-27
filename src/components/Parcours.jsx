import { Link } from "react-router-dom";
import { HYPOTHESES_MAJ } from "./hypotheses.js";

// Date de dernière mise à jour éditoriale de la refonte « capitalisation ».
export const SITE_MAJ = "1er décembre 2026";
export const PILIER = "/guide/retraite-par-capitalisation-guide-complet";

export const PARCOURS = [
  {
    num: "1",
    nom: "Comprendre",
    texte:
      "Ce que votre pension couvrira, ce qu'elle ne couvrira pas, et comment fonctionne une épargne retraite.",
    liens: [
      [PILIER, "Le guide complet de la capitalisation"],
      ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
    ],
  },
  {
    num: "2",
    nom: "Comparer",
    texte:
      "PER, assurance-vie, PEA, immobilier : les frais, l'impôt et les défauts de chacun.",
    liens: [
      ["/strategies", "Les cinq façons d'épargner pour sa retraite"],
      ["/guide/meilleure-enveloppe-retraite", "Quelle enveloppe pour quel objectif ?"],
    ],
  },
  {
    num: "3",
    nom: "Agir",
    texte:
      "Fixer un montant, commencer à verser, puis organiser les retraits le moment venu.",
    liens: [
      ["/simulateur-retraite", "Simulateur retraite"],
      ["/bilan-retraite", "Bilan retraite capitalisation"],
    ],
  },
];

export function ParcoursEtapes({ titre = "Par où commencer ?" }) {
  return (
    <div className="parcours">
      <h2>{titre}</h2>
      <ol className="parcours-liste">
        {PARCOURS.map((e) => (
          <li key={e.num} className="parcours-etape">
            <span className="parcours-num" aria-hidden="true">{e.num}</span>
            <h3>{e.nom}</h3>
            <p>{e.texte}</p>
            <ul>
              {e.liens.map(([to, label]) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

const BRIQUES = {
  per: {
    role: "Vos versements réduisent l'impôt de l'année. En échange, l'argent est bloqué jusqu'à la retraite, sauf cas de déblocage, et la sortie est imposée.",
  },
  av: {
    role: "L'argent reste disponible, l'impôt s'allège après huit ans et la transmission suit des règles à part.",
  },
  pea: {
    role: "Pour investir en actions sur longue durée. Après cinq ans, les gains échappent à l'impôt sur le revenu (prélèvements sociaux dus). Le capital peut baisser.",
  },
  decumulation: {
    role: "Une fois à la retraite, il faut tirer un revenu de son épargne sans l'épuiser trop tôt. L'ordre des retraits compte.",
  },
  immobilier: {
    role: "Des loyers peuvent compléter la pension. Il faut compter avec l'impôt, les travaux, les loyers vides et le temps de revendre.",
  },
};

// Bandeau placé sous l'en-tête de chaque page stratégie : situe la page dans la démarche.
export function BriqueBandeau({ id }) {
  const b = BRIQUES[id];
  if (!b) return null;
  return (
    <aside className="brique-bandeau" aria-label="En résumé">
      <div className="container">
        <p>
          {b.role}{" "}
          <Link to="/retraite-par-capitalisation">Comparer avec les autres solutions</Link>
        </p>
      </div>
    </aside>
  );
}

// Bloc de confiance : identité, régulation, méthode, dates.
export function ConfianceBloc() {
  return (
    <ul className="confiance-liste">
      <li>
        <strong>L'éditeur.</strong> EXP Capital, SASU au capital de 1 000 €, RCS Versailles
        987 986 247, mandataire d'intermédiaire d'assurance immatriculé à l'ORIAS sous le n° 25005915 (vérifiable sur{" "}
        <a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer">orias.fr</a>).{" "}
        <Link to="/mentions-legales">Mentions légales</Link>.
      </li>
      <li>
        <strong>Des informations générales.</strong> Nous expliquons comment les choses marchent, avec
        leurs risques. Ce n'est pas un conseil personnalisé et aucun rendement n'est garanti.
      </li>
      <li>
        <strong>Des chiffres datés.</strong> Chaque calcul indique ses hypothèses. Dernière révision :{" "}
        {HYPOTHESES_MAJ}.
      </li>
      <li>
        <strong>Notre rémunération.</strong> Elle vous est précisée par écrit avant tout engagement.{" "}
        <Link to="/comment-nous-travaillons">Comment nous travaillons</Link>.
      </li>
    </ul>
  );
}
