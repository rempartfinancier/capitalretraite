// Registre automatique de l'espace « Salariés » (même mécanisme que ind-registry.js,
// construit sur le registre généralisé src/lib/espace-registry.js : rien n'est dupliqué).
//
// Une page de l'espace = DEUX fichiers dans src/pages/sal/ :
//   <Nom>.jsx      composant React (export default)
//   <Nom>.meta.js  métadonnées (export default { path, title, description, … })
// Format de la meta : identique aux espaces libéraux et indépendants (voir pl-registry.js), avec
//   path : /salaries/<slug> ; breadcrumb par défaut Accueil › Salariés › label.
// Aucun fichier partagé (routes.jsx, App.jsx, sitemap, hub, llms.txt, Guides.jsx) n'est à éditer.

import { SAL_BASE, SAL_PLAN, salPath } from "./sal-plan.js";
import { construireRegistre } from "./espace-registry.js";

const r = construireRegistre({
  base: SAL_BASE,
  libelle: "Salariés",
  plan: SAL_PLAN,
  metaMods: import.meta.glob("../pages/sal/*.meta.js", { eager: true }),
  compMods: import.meta.glob(["../pages/sal/*.jsx", "!../pages/sal/*.test.jsx"], { eager: true }),
  jsonLdOffre: "pl-offre",
});

export const salAnomalies = r.anomalies;
export const salEntries = r.entries;
export const salPublies = r.publies;
export const salParSlug = r.parSlug;
export const salExiste = r.existe;
export const salRoutesMeta = r.routesMeta;
export const salNav = r.nav;
export const salAVenir = r.aVenir;

export { salPath };
