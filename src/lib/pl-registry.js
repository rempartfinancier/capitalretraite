// Registre automatique de l'espace « Professions libérales ».
//
// Une page de l'espace = DEUX fichiers dans src/pages/pl/ :
//   <Nom>.jsx      composant React (export default)
//   <Nom>.meta.js  métadonnées (export default { path, title, description, … })
// Ce module les découvre via import.meta.glob : aucun fichier partagé
// (routes.jsx, App.jsx, sitemap, hub, llms.txt, Guides.jsx) n'est à éditer
// pour ajouter une page. Il est consommé par routes.jsx, App.jsx, le hub,
// la navigation, Guides.jsx, et par scripts/prerender.mjs (sitemap, llms.txt).
//
// Format de la meta :
//   path          obligatoire, /professions-liberales/<slug>
//   title         obligatoire, ≤ 65 caractères
//   description   obligatoire, 110 à 160 caractères
//   type          'guide' | 'offre' | 'comparatif'
//   datePublished 'AAAA-MM-JJ' ; dateModified optionnelle
//   faq           [{ q, a }] (≥ 6) : alimente le HTML visible ET le JSON-LD FAQPage
//   h1            optionnel (sinon title) ; label optionnel (libellé court des listes et du fil d'Ariane)
//   resume        optionnel : phrase utilisée dans les listes (hub, Guides, llms.txt) ; sinon description
//   breadcrumb    optionnel ; défaut Accueil › Professions libérales › label
//   temoin        true pour une page témoin (noindex, hors sitemap/llms/hub/Guides)

import { PL_BASE, PL_PLAN, plPath } from "./pl-plan.js";

const metaMods = import.meta.glob("../pages/pl/*.meta.js", { eager: true });
const compMods = import.meta.glob(["../pages/pl/*.jsx", "!../pages/pl/*.test.jsx"], { eager: true });

const nomDe = (chemin) => chemin.split("/").pop().replace(/\.meta\.js$|\.jsx$/, "");

const metas = Object.fromEntries(Object.entries(metaMods).map(([c, m]) => [nomDe(c), m.default]));
const comps = Object.fromEntries(Object.entries(compMods).map(([c, m]) => [nomDe(c), m.default]));

export const plAnomalies = [];
const parNom = {};
for (const nom of new Set([...Object.keys(metas), ...Object.keys(comps)])) {
  const meta = metas[nom];
  const Component = comps[nom];
  if (!meta || !Component) {
    plAnomalies.push(`${nom} : ${!meta ? ".meta.js manquant" : "composant .jsx manquant"}`);
    continue;
  }
  if (typeof meta.path !== "string" || !meta.path.startsWith(PL_BASE + "/")) {
    plAnomalies.push(`${nom} : path doit commencer par ${PL_BASE}/`);
    continue;
  }
  parNom[nom] = { nom, slug: meta.path.slice(PL_BASE.length + 1), meta, Component };
}

const planParComposant = Object.fromEntries(PL_PLAN.map((p) => [p.composant, p]));
const planOrdre = (e) => {
  const i = PL_PLAN.findIndex((p) => p.slug === e.slug || p.composant === e.nom);
  return i === -1 ? 1000 : i;
};

const ENTREE_BASE = [["Accueil", "/"], ["Professions libérales", PL_BASE]];

// Entrées valides (meta + composant), dans l'ordre du plan puis alphabétique.
export const plEntries = Object.values(parNom)
  .map((e) => {
    const m = e.meta;
    const label = m.label || m.h1 || m.title;
    return {
      ...e,
      plan: planParComposant[e.nom] || PL_PLAN.find((p) => p.slug === e.slug) || null,
      label,
      resume: m.resume || m.description,
      type: m.type || "guide",
      temoin: Boolean(m.temoin),
      routeMeta: {
        path: m.path,
        title: m.title,
        h1: m.h1,
        description: m.description,
        datePublished: m.datePublished,
        dateModified: m.dateModified,
        faq: m.faq,
        breadcrumb: m.breadcrumb || [...ENTREE_BASE, [label, m.path]],
        jsonLd: m.type === "offre" ? "pl-offre" : undefined,
        temoin: Boolean(m.temoin),
      },
    };
  })
  .sort((a, b) => planOrdre(a) - planOrdre(b) || a.slug.localeCompare(b.slug));

// Contenus publics (hors pages témoins).
export const plPublies = plEntries.filter((e) => !e.temoin);
export const plParSlug = Object.fromEntries(plEntries.map((e) => [e.slug, e]));
export const plExiste = (slug) => Boolean(plParSlug[slug]);

export const plRoutesMeta = plEntries.map((e) => e.routeMeta);

// Sous-entrées du menu : entrées du plan marquées nav:true ET publiées.
export const plNav = plPublies.filter((e) => e.plan?.nav);

// Slugs du plan dont les fichiers ne sont pas encore livrés.
export const plAVenir = PL_PLAN.filter((p) => !plParSlug[p.slug]);

export { plPath };
