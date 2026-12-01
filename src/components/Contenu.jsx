// Composants éditoriaux réutilisables (guides « capitalisation » et suivants).
// Même style que le reste du site : classes .resume-executif, .note, .sommaire.

export function EnBref({ children }) {
  return (
    <div className="resume-executif">
      <p>
        <strong>En bref :</strong> {children}
      </p>
    </div>
  );
}

export function Sommaire({ items }) {
  return (
    <nav className="sommaire" aria-label="Sommaire">
      <strong>Sommaire</strong>
      <ol>
        {items.map(([id, label]) => (
          <li key={id}>
            <a href={`#${id}`}>{label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

// Paragraphe-réponse direct (40-60 mots) placé sous un H2 formulé en question.
export function Reponse({ children }) {
  return <p className="reponse-directe">{children}</p>;
}

// Définition autonome et citable.
export function Definition({ terme, children }) {
  return (
    <div className="definition">
      <p>
        <strong>{terme}</strong> : {children}
      </p>
    </div>
  );
}

export function ARetenir({ titre = "À retenir", points }) {
  return (
    <div className="a-retenir">
      <strong>{titre}</strong>
      <ul>
        {points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
    </div>
  );
}

export function PourQui({ pour, pasPour }) {
  return (
    <div className="pour-qui">
      <div>
        <strong>Pour qui c'est adapté</strong>
        <ul>{pour.map((p, i) => <li key={i}>{p}</li>)}</ul>
      </div>
      <div>
        <strong>Pour qui c'est moins adapté</strong>
        <ul>{pasPour.map((p, i) => <li key={i}>{p}</li>)}</ul>
      </div>
    </div>
  );
}

// Tableau simple : colonnes = ["A", "B"], lignes = [["x", "y"], ...]
export function Tableau({ colonnes, lignes, legende }) {
  return (
    <div className="table-scroll">
      <table>
        {legende && <caption>{legende}</caption>}
        <thead>
          <tr>{colonnes.map((c) => <th key={c}>{c}</th>)}</tr>
        </thead>
        <tbody>
          {lignes.map((l, i) => (
            <tr key={i}>{l.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// FAQ : le même tableau {q, a} alimente le HTML visible et le JSON-LD FAQPage
// (routes.jsx → scripts/prerender.mjs), pour garantir leur concordance.
export function FaqSection({ items, id = "faq", titre = "Questions fréquentes" }) {
  return (
    <>
      <h2 id={id}>{titre}</h2>
      {items.map(({ q, a }) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
    </>
  );
}

export function Sources({ sources, consultees = "décembre 2026" }) {
  return (
    <>
      <h2 id="sources">Sources officielles</h2>
      <p>Sources institutionnelles, consultées en {consultees}.</p>
      <ul>
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

export function LiensConnexes({ titre = "Pour aller plus loin", liens }) {
  return (
    <>
      <h2 id="aller-plus-loin">{titre}</h2>
      <ul>
        {liens.map(([href, label]) => (
          <li key={href}>
            <a href={href}>{label}</a>
          </li>
        ))}
      </ul>
    </>
  );
}

// Convention de calcul commune à tous les exemples chiffrés du cluster :
// permet au lecteur de refaire les calculs (relecture : « convention affichée nulle part »).
export function ConventionCalcul() {
  return (
    <div className="note">
      <p>
        <strong>Convention de calcul des exemples.</strong> Les rendements sont exprimés en
        termes réels : après inflation et après frais, en euros constants (pouvoir d'achat
        d'aujourd'hui). Le taux annuel est converti en taux mensuel équivalent
        ((1 + taux)<sup>1/12</sup> − 1) ; les versements sont mensuels et constants, effectués
        en fin de mois ; aucun impôt n'est déduit sauf mention contraire. Pour tenir compte des
        frais, on soustrait simplement leur taux annuel du rendement (approximation
        pédagogique). Un rendement réel de 0 % n'est pas un plancher : le pouvoir d'achat peut
        aussi diminuer ou le capital se réduire.
      </p>
    </div>
  );
}
