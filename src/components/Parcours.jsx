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
      "Ce que couvre la répartition, ce qu'elle laisse à financer, et ce qu'est (et n'est pas) une retraite par capitalisation.",
    liens: [
      [PILIER, "Le guide complet de la capitalisation"],
      ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
    ],
  },
  {
    num: "2",
    nom: "Comparer",
    texte:
      "PER, assurance-vie, PEA, immobilier : les briques, leurs frais, leur fiscalité et leurs contreparties, côte à côte.",
    liens: [
      ["/strategies", "Les 5 briques d'une retraite par capitalisation"],
      ["/guide/meilleure-enveloppe-retraite", "Quelle enveloppe pour quel objectif ?"],
    ],
  },
  {
    num: "3",
    nom: "Agir",
    texte:
      "Chiffrer son objectif, mettre en place un versement régulier, puis préparer la sortie en revenus.",
    liens: [
      ["/simulateur-retraite", "Simulateur retraite"],
      ["/bilan-retraite", "Bilan retraite capitalisation"],
    ],
  },
];

export function ParcoursEtapes({ titre = "Comprendre, comparer, agir : trois étapes" }) {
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
    n: 1,
    nom: "le PER",
    role: "Épargner avec une déduction fiscale à l'entrée, en contrepartie d'un capital bloqué jusqu'à la retraite (sauf cas de déblocage) et d'une fiscalité à la sortie.",
  },
  av: {
    n: 2,
    nom: "l'assurance-vie",
    role: "Constituer un capital souple, disponible à tout moment, avec une fiscalité qui s'adoucit après huit ans et des atouts de transmission.",
  },
  pea: {
    n: 3,
    nom: "le PEA",
    role: "Capitaliser en actions sur longue durée, avec une sortie exonérée d'impôt sur le revenu sur les gains après cinq ans (prélèvements sociaux dus) et le risque de marché qui va avec.",
  },
  decumulation: {
    n: 5,
    nom: "la décumulation",
    role: "La dernière étape d'une retraite par capitalisation : transformer le capital en revenus, dans le bon ordre, sans l'épuiser trop tôt.",
  },
  immobilier: {
    n: 4,
    nom: "l'immobilier",
    role: "Compléter la capitalisation financière par des revenus tirés de la pierre, avec ses délais, sa fiscalité et ses risques propres.",
  },
};

// Bandeau placé sous l'en-tête de chaque page stratégie : situe la page dans la démarche.
export function BriqueBandeau({ id }) {
  const b = BRIQUES[id];
  if (!b) return null;
  return (
    <aside className="brique-bandeau" aria-label="Place de cette page dans la démarche">
      <div className="container">
        <p>
          <strong>Brique {b.n} sur 5 d'une retraite par capitalisation :</strong> {b.nom}.{" "}
          {b.role}{" "}
          <Link to="/retraite-par-capitalisation">Voir l'ensemble de la démarche →</Link>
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
        <strong>Éditeur identifié.</strong> EXP Capital, SASU au capital de 1 000 €, RCS Versailles
        987 986 247, immatriculée à l'ORIAS sous le n° 25005915 (vérifiable sur{" "}
        <a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer">orias.fr</a>).{" "}
        <Link to="/mentions-legales">Mentions légales</Link>.
      </li>
      <li>
        <strong>Contenu pédagogique.</strong> Les pages décrivent des mécanismes, jamais une
        recommandation personnalisée ni un rendement garanti. Les risques sont écrits en clair.
      </li>
      <li>
        <strong>Chiffres datés, hypothèses affichées.</strong> Les ordres de grandeur viennent d'une
        source unique, datée et marquée « à vérifier » (dernière révision : {HYPOTHESES_MAJ}).
      </li>
      <li>
        <strong>Méthode exposée, rémunération précisée par écrit avant tout engagement.</strong>{" "}
        <Link to="/comment-nous-travaillons">Comment nous travaillons</Link>.
      </li>
      <li>
        <strong>Mise à jour.</strong> Parcours « capitalisation » révisé le {SITE_MAJ}.
      </li>
    </ul>
  );
}
