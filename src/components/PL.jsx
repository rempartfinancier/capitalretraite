// Briques communes aux pages de l'espace « Professions libérales ».
// À réutiliser dans chaque src/pages/pl/<Nom>.jsx (voir docs/guide-redaction-professions-liberales.md).

import { Link } from "react-router-dom";
import { PL_BASE } from "../lib/pl-plan.js";
import { plParSlug } from "../lib/pl-registry.js";

// Lien vers un contenu du plan (par slug). Si la page cible n'existe pas encore,
// on affiche le texte sans lien : le build et le test de liens ne cassent jamais,
// et le lien apparaît tout seul dès que la cible est livrée.
export function LienPL({ slug, children }) {
  const e = plParSlug[slug];
  const texte = children ?? e?.label ?? slug;
  if (!e) return <span>{texte}</span>;
  return <Link to={e.meta.path}>{texte}</Link>;
}

// Liste « Pour aller plus loin » : ne montre que les cibles existantes.
// `slugs` : slugs du plan ; `autres` : [[chemin existant du site, libellé]].
export function LiensPL({ slugs = [], autres = [], titre = "Pour aller plus loin" }) {
  const internes = slugs.map((s) => plParSlug[s]).filter(Boolean);
  return (
    <>
      <h2 id="aller-plus-loin">{titre}</h2>
      <ul>
        <li>
          <Link to={PL_BASE}>Toutes nos ressources pour les professions libérales</Link>
        </li>
        {internes.map((e) => (
          <li key={e.slug}>
            <Link to={e.meta.path}>{e.label}</Link>
          </li>
        ))}
        {autres.map(([href, label]) => (
          <li key={href}>
            <Link to={href}>{label}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

// En-tête de page standard (eyebrow + H1 + chapeau).
export function EnTetePL({ eyebrow = "Professions libérales", h1, sub }) {
  return (
    <section className="page-header">
      <div className="container">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{h1}</h1>
        {sub && <p className="sub">{sub}</p>}
      </div>
    </section>
  );
}

// Encadré de conformité à placer en fin de contenu, avant la FAQ ou les sources.
export function EncadreConformitePL({ children }) {
  return (
    <aside className="note" aria-label="Information réglementaire">
      <p>
        <strong>À savoir.</strong>{" "}
        {children ||
          "Contenu pédagogique général, qui ne constitue pas un conseil personnalisé en investissement. Les règles des caisses et la fiscalité évoluent : vérifiez-les auprès de votre caisse et de l'administration fiscale. Tout investissement comporte des risques, dont la perte partielle ou totale du capital investi, et les performances passées ne préjugent pas des performances futures."}
      </p>
    </aside>
  );
}
