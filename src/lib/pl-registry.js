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
import { construireRegistre } from "./espace-registry.js";

// La logique commune (jointure plan ↔ fichiers, routes, menu) vit dans espace-registry.js.
const r = construireRegistre({
  base: PL_BASE,
  libelle: "Professions libérales",
  plan: PL_PLAN,
  metaMods: import.meta.glob("../pages/pl/*.meta.js", { eager: true }),
  compMods: import.meta.glob(["../pages/pl/*.jsx", "!../pages/pl/*.test.jsx"], { eager: true }),
  jsonLdOffre: "pl-offre",
});

export const plAnomalies = r.anomalies;
export const plEntries = r.entries;
export const plPublies = r.publies;
export const plParSlug = r.parSlug;
export const plExiste = r.existe;
export const plRoutesMeta = r.routesMeta;
export const plNav = r.nav;
export const plAVenir = r.aVenir;

export { plPath };
