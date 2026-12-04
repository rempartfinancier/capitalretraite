import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { routesMeta } from "../routes.jsx";
import { ETAPES_HUB, PROFILS_HUB, URL_TOLEREES } from "../lib/hub-capitalisation.js";

const paths = new Set(routesMeta.map((r) => r.path));
const NOUVELLES = [
  "/retraite-par-capitalisation",
  "/accompagnement-retraite-capitalisation",
  "/comment-nous-travaillons",
  "/pour-qui-retraite-capitalisation",
];
const FICHIERS = [
  "src/pages/Home.jsx",
  "src/pages/RetraiteCapitalisation.jsx",
  "src/pages/AccompagnementCapitalisation.jsx",
  "src/pages/CommentNousTravaillons.jsx",
  "src/pages/PourQuiCapitalisation.jsx",
  "src/pages/BilanRetraite.jsx",
  "src/pages/Strategies.jsx",
  "src/components/Layout.jsx",
  "src/components/Parcours.jsx",
  "src/lib/hub-capitalisation.js",
  "src/lib/faq-offre.js",
];

describe("refonte capitalisation", () => {
  it("les nouvelles routes sont déclarées", () => {
    for (const p of NOUVELLES) expect(paths.has(p), p).toBe(true);
  });

  it("titres ≤ 65 caractères, descriptions 110-160 sur les pages de la refonte", () => {
    for (const p of ["/", "/strategies", "/bilan-retraite", ...NOUVELLES]) {
      const m = routesMeta.find((r) => r.path === p);
      expect(m.title.length, `title ${p}`).toBeLessThanOrEqual(65);
      expect(m.description.length, `description ${p}`).toBeGreaterThanOrEqual(110);
      expect(m.description.length, `description ${p}`).toBeLessThanOrEqual(160);
    }
  });

  it("titres et descriptions uniques sur tout le site", () => {
    const t = routesMeta.map((r) => r.title);
    const d = routesMeta.map((r) => r.description);
    expect(new Set(t).size).toBe(t.length);
    expect(new Set(d).size).toBe(d.length);
  });

  it("aucun lien interne cassé dans les fichiers de la refonte (hors URL pilier tolérée)", () => {
    const cassés = [];
    for (const f of FICHIERS) {
      const src = fs.readFileSync(path.resolve(f), "utf8");
      const re = /(?:to=|href=|\[|")\{?"?(\/[a-z0-9][a-z0-9\-/]*)"/g;
      let m;
      while ((m = re.exec(src))) {
        const p = m[1];
        if (paths.has(p) || URL_TOLEREES.includes(p) || p.startsWith("/guides/")) continue;
        cassés.push(`${f}: ${p}`);
      }
    }
    expect(cassés).toEqual([]);
  });

  it("le hub relie chaque guide, chaque brique et n'invente aucune URL", () => {
    const utilises = new Set([
      ...ETAPES_HUB.flatMap((e) => e.liens),
      ...PROFILS_HUB.flatMap((e) => e.liens),
    ]);
    for (const p of utilises) expect(paths.has(p), p).toBe(true);
    const hubSrc = fs.readFileSync(path.resolve("src/pages/RetraiteCapitalisation.jsx"), "utf8");
    const attendus = [...paths].filter((p) => p.startsWith("/guide/"));
    const manquants = attendus.filter((p) => !utilises.has(p));
    expect(manquants).toEqual([]);
    for (const b of ["per", "assurance-vie-retraite", "pea-retraite", "immobilier-retraite", "decumulation"]) {
      expect(hubSrc).toContain(`/strategies/${b}`);
    }
  });
});
