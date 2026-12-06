// Contrôles qualité de la série « pourquoi la capitalisation est vitale » : rendu SSR de chaque page.
import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { routesMeta } from "../routes.jsx";
import App from "../App.jsx";

const CLUSTER = [
  "/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale",
  "/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change",
  "/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu",
  "/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change",
  "/guide/droits-a-la-retraite-futurs-incertitude-que-verifier",
  "/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat",
  "/guide/esperance-de-vie-retraite-longue-comment-la-financer",
  "/guide/repartition-et-capitalisation-complementaires-quelle-part",
  "/guide/retraite-par-capitalisation-que-faire-selon-son-age",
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
    const min = path.includes("pourquoi-la-retraite") ? 3500 : 2200;
    expect(words).toBeGreaterThan(min);
    expect(meta.faq.length).toBeGreaterThanOrEqual(6);
    const internes = [...html.matchAll(/href="(\/guide\/[^"#]*)/g)].length;
    expect(internes).toBeGreaterThanOrEqual(7);
  });
  it("liens vers le hub, les espaces et le bilan ; aucune mention « à vérifier » visible", () => {
    for (const h of ["/retraite-par-capitalisation", "/professions-liberales", "/independants", "/salaries", "/bilan-retraite"]) {
      expect(html).toContain(`href="${h}"`);
    }
    expect(html).not.toMatch(/à vérifier/i);
  });
  it("réponses de FAQ de 60 mots maximum", () => {
    for (const { a } of meta.faq) expect(a.split(/\s+/).length).toBeLessThanOrEqual(60);
  });
});
