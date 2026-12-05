// Composants éditoriaux des pages « Big 5 » (coûts, problèmes, comparatifs, avis, meilleurs).
// API identique à Contenu.jsx (vague 5) pour permettre une fusion sans réécriture ;
// ajoute ArticleJsonLd (Article + FAQPage rendus dans la page, sans toucher au prerender).
import "../styles-big5.css";
import { SITE_URL } from "../routes.jsx";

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

export function PourQui({ pour, pasPour, titrePour = "Quand ça vaut le coup", titrePasPour = "Quand éviter ou attendre" }) {
  return (
    <div className="pour-qui">
      <div>
        <strong>{titrePour}</strong>
        <ul>{pour.map((p, i) => <li key={i}>{p}</li>)}</ul>
      </div>
      <div>
        <strong>{titrePasPour}</strong>
        <ul>{pasPour.map((p, i) => <li key={i}>{p}</li>)}</ul>
      </div>
    </div>
  );
}

// Tableau : colonnes = ["A", "B"], lignes = [["x", "y"], ...]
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

// FAQ : le même tableau {q, a} alimente la FAQ visible ET le JSON-LD FAQPage (ArticleJsonLd).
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

// Bandeau « publié le / mis à jour le » (visible, daté : signal de fraîcheur pour lecteurs et moteurs).
export function DatesPage({ publie, modifie, children }) {
  return (
    <p className="meta-page">
      Publié le {publie.affiche} · mis à jour le {(modifie || publie).affiche}
      {children ? <> · {children}</> : null}
    </p>
  );
}

// JSON-LD Article + FAQPage, rendus dans le corps de la page (valide pour Google ;
// n'exige aucune modification de scripts/prerender.mjs).
export function ArticleJsonLd({ path, titre, description, publie, modifie, faq }) {
  const url = SITE_URL + path;
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: titre,
    description,
    inLanguage: "fr-FR",
    mainEntityOfPage: url,
    datePublished: publie.iso,
    dateModified: (modifie || publie).iso,
    // Choix par défaut (réversible) : auteur = organisation éditrice, comme dans scripts/prerender.mjs.
    author: { "@type": "Organization", name: "Capital Retraite — Le Rempart Financier (EXP Capital)", url: SITE_URL },
    publisher: { "@type": "Organization", name: "Capital Retraite — Le Rempart Financier (EXP Capital)", url: SITE_URL },
  };
  const faqLd = faq && faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }
    : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
      {faqLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />}
    </>
  );
}
