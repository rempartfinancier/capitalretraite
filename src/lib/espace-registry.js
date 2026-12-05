// Mécanisme commun des « espaces » éditoriaux (Professions libérales, Indépendants, …).
//
// `import.meta.glob` exige des motifs littéraux : chaque espace garde donc son petit
// fichier <xx>-registry.js qui fait le glob puis appelle construireRegistre() avec :
//   base         préfixe d'URL de l'espace (ex. "/independants")
//   libelle      nom affiché de l'espace (fil d'Ariane)
//   plan         tableau du plan machine (<xx>-plan.js)
//   metaMods     résultat de import.meta.glob("…/*.meta.js", { eager: true })
//   compMods     résultat de import.meta.glob("…/*.jsx", { eager: true }) (tests exclus)
//   jsonLdOffre  identifiant du JSON-LD des pages d'offre (lu par scripts/prerender.mjs)
// Il rend l'ensemble des structures dérivées (entrées valides, routes, menu, à-venir).

const nomDe = (chemin) => chemin.split("/").pop().replace(/\.meta\.js$|\.jsx$/, "");

export function construireRegistre({ base, libelle, plan, metaMods, compMods, jsonLdOffre }) {
  const metas = Object.fromEntries(Object.entries(metaMods).map(([c, m]) => [nomDe(c), m.default]));
  const comps = Object.fromEntries(Object.entries(compMods).map(([c, m]) => [nomDe(c), m.default]));

  const anomalies = [];
  const parNom = {};
  for (const nom of new Set([...Object.keys(metas), ...Object.keys(comps)])) {
    const meta = metas[nom];
    const Component = comps[nom];
    if (!meta || !Component) {
      anomalies.push(`${nom} : ${!meta ? ".meta.js manquant" : "composant .jsx manquant"}`);
      continue;
    }
    if (typeof meta.path !== "string" || !meta.path.startsWith(base + "/")) {
      anomalies.push(`${nom} : path doit commencer par ${base}/`);
      continue;
    }
    parNom[nom] = { nom, slug: meta.path.slice(base.length + 1), meta, Component };
  }

  const planParComposant = Object.fromEntries(plan.map((p) => [p.composant, p]));
  const planOrdre = (e) => {
    const i = plan.findIndex((p) => p.slug === e.slug || p.composant === e.nom);
    return i === -1 ? 1000 : i;
  };
  const entreeBase = [["Accueil", "/"], [libelle, base]];

  // Entrées valides (meta + composant), dans l'ordre du plan puis alphabétique.
  const entries = Object.values(parNom)
    .map((e) => {
      const m = e.meta;
      const label = m.label || m.h1 || m.title;
      return {
        ...e,
        plan: planParComposant[e.nom] || plan.find((p) => p.slug === e.slug) || null,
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
          breadcrumb: m.breadcrumb || [...entreeBase, [label, m.path]],
          jsonLd: m.type === "offre" ? jsonLdOffre : undefined,
          temoin: Boolean(m.temoin),
        },
      };
    })
    .sort((a, b) => planOrdre(a) - planOrdre(b) || a.slug.localeCompare(b.slug));

  const publies = entries.filter((e) => !e.temoin); // contenus publics (hors pages témoins)
  const parSlug = Object.fromEntries(entries.map((e) => [e.slug, e]));
  return {
    anomalies,
    entries,
    publies,
    parSlug,
    existe: (slug) => Boolean(parSlug[slug]),
    routesMeta: entries.map((e) => e.routeMeta),
    nav: publies.filter((e) => e.plan?.nav), // entrées du plan marquées nav:true ET publiées
    aVenir: plan.filter((p) => !parSlug[p.slug]), // slugs du plan non encore livrés
  };
}
