// Registre automatique de l'espace « Indépendants » (même mécanisme que pl-registry.js).
//
// Une page de l'espace = DEUX fichiers dans src/pages/ind/ :
//   <Nom>.jsx      composant React (export default)
//   <Nom>.meta.js  métadonnées (export default { path, title, description, … })
// Format de la meta : identique à l'espace libéraux (voir pl-registry.js), avec
//   path : /independants/<slug> ; breadcrumb par défaut Accueil › Indépendants › label.
// Aucun fichier partagé (routes.jsx, App.jsx, sitemap, hub, llms.txt, Guides.jsx) n'est à éditer.

import { IND_BASE, IND_PLAN, indPath } from "./ind-plan.js";
import { construireRegistre } from "./espace-registry.js";

const r = construireRegistre({
  base: IND_BASE,
  libelle: "Indépendants",
  plan: IND_PLAN,
  metaMods: import.meta.glob("../pages/ind/*.meta.js", { eager: true }),
  compMods: import.meta.glob(["../pages/ind/*.jsx", "!../pages/ind/*.test.jsx"], { eager: true }),
  jsonLdOffre: "pl-offre",
});

export const indAnomalies = r.anomalies;
export const indEntries = r.entries;
export const indPublies = r.publies;
export const indParSlug = r.parSlug;
export const indExiste = r.existe;
export const indRoutesMeta = r.routesMeta;
export const indNav = r.nav;
export const indAVenir = r.aVenir;

export { indPath };
