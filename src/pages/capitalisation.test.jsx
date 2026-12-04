// Contrôles qualité du cluster « retraite par capitalisation » : rendu SSR de chaque page.
import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { routesMeta } from "../routes.jsx";
import App from "../App.jsx";

const CLUSTER = [
  "/guide/retraite-par-capitalisation-guide-complet",
  "/guide/capitalisation-ou-repartition-differences-risques",
  "/guide/retraite-par-capitalisation-en-france-quelles-enveloppes",
  "/guide/retraite-par-capitalisation-pays-etrangers-enseignements",
  "/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor",
  "/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu",
  "/guide/risques-retraite-par-capitalisation-inflation-krach-longevite",
  "/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea",
  "/guide/capitalisation-retraite-fonctionnaires-independants-cadres",
  "/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas",
];
const paths = new Set(routesMeta.map((r) => r.path));
const strip = (h) => h.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ");

describe.each(CLUSTER)("page %s", (path) => {
  const html = renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  );
  const meta = routesMeta.find((r) => r.path === path);
  it("un seul H1, pas de NaN/undefined", () => {
    expect((html.match(/<h1[ >]/g) || []).length).toBe(1);
    expect(html).not.toMatch(/NaN|undefined|\[object Object\]/);
  });
  it("title, description, dates", () => {
    expect(meta.title.length).toBeLessThanOrEqual(65);
    expect(meta.description.length).toBeGreaterThanOrEqual(110);
    expect(meta.description.length).toBeLessThanOrEqual(160);
    expect(meta.datePublished).toBeTruthy();
  });
  it("liens internes valides, ancres résolues, FAQ visible = JSON-LD", () => {
    const hrefs = [...html.matchAll(/href="(\/[^"#?]*)(#[^"]*)?"/g)].map((m) => m[1]);
    const dead = hrefs.filter((h) => h !== "/" && !paths.has(h) && !h.startsWith("/guides/") && h !== "/guide-audit-assurance-vie");
    expect(dead).toEqual([]);
    const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
    const anchors = [...html.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    expect(anchors.filter((a) => !ids.has(a))).toEqual([]);
    for (const { q } of meta.faq) expect(html).toContain(q.replace(/'/g, "&#x27;"));
  });
  it("contenu minimal, FAQ ≥ 6, ≥ 7 liens internes", () => {
    const words = strip(html).split(/\s+/).filter(Boolean).length;
    const min = path.includes("guide-complet") ? 4500 : 1800;
    expect(words).toBeGreaterThan(min);
    expect(meta.faq.length).toBeGreaterThanOrEqual(6);
    const internes = [...html.matchAll(/href="(\/guide\/[^"#]*)/g)].length;
    expect(internes).toBeGreaterThanOrEqual(7);
  });
});
