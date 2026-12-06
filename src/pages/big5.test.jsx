/**
 * Contrôles des 13 pages « Big 5 » (vague 6 G) : un seul H1, JSON-LD Article + FAQPage
 * cohérent avec la FAQ visible, maillage, ancres, métadonnées, sitemap.
 * Seules deux URL sont tolérées non résolues sur cette branche : le pilier (vague 5)
 * et le hub (vague 6 F), fusionnés ultérieurement.
 */
import { describe, expect, test } from "vitest";
import fs from "node:fs";
import { render } from "../entry-server.jsx";
import { routesMeta } from "../routes.jsx";

export const PAGES_BIG5 = [
  "/guide/combien-coute-une-retraite-par-capitalisation",
  "/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite",
  "/guide/sept-erreurs-plan-capitalisation-retraite",
  "/guide/inconvenients-retraite-par-capitalisation",
  "/guide/krach-avant-la-retraite-que-faire",
  "/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision",
  "/guide/capitalisation-individuelle-collective-fonds-de-pension",
  "/guide/capitaliser-immobilier-ou-bourse-retraite",
  "/guide/avis-per-retraite-ce-que-disent-les-chiffres",
  "/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres",
  "/guide/avis-fonds-euros-etf-monde-scpi-retraite",
  "/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil",
  "/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation",
];
const TOLERES = ["/guide/retraite-par-capitalisation-guide-complet", "/retraite-par-capitalisation"];
const chemins = new Set(routesMeta.map((r) => r.path));

const decoder = (s) =>
  s
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#x2F;/g, "/");
const texte = (html) => decoder(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();

describe("pages Big 5", () => {
  test("les 13 routes existent et ont un title ≤ 65 car. et une description de 110 à 160 car.", () => {
    for (const p of PAGES_BIG5) {
      const m = routesMeta.find((r) => r.path === p);
      expect(m, p).toBeTruthy();
      expect(m.title.length, `${p} title`).toBeLessThanOrEqual(65);
      expect(m.description.length, `${p} description`).toBeGreaterThanOrEqual(110);
      expect(m.description.length, `${p} description`).toBeLessThanOrEqual(160);
    }
  });

  for (const p of PAGES_BIG5) {
    describe(p, () => {
      const html = render(p);
      const t = texte(html);

      test("un seul H1, pas de NaN/undefined, pas de « cliquez ici »", () => {
        expect((html.match(/<h1[ >]/g) || []).length).toBe(1);
        expect(t).not.toMatch(/NaN|undefined|\[object|Infinity/);
        expect(t.toLowerCase()).not.toContain("cliquez ici");
      });

      test("longueur utile ≥ 1 800 mots", () => {
        expect(t.split(" ").length).toBeGreaterThanOrEqual(1800);
      });

      test("JSON-LD Article + FAQPage cohérents avec la FAQ visible", () => {
        const blocs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
        const article = blocs.find((b) => b["@type"] === "Article");
        const faq = blocs.find((b) => b["@type"] === "FAQPage");
        expect(article, "Article").toBeTruthy();
        expect(article.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(article.dateModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(article.mainEntityOfPage).toBe("https://www.capitalretraite.com" + p);
        expect(faq, "FAQPage").toBeTruthy();
        expect(faq.mainEntity.length).toBeGreaterThanOrEqual(6);
        for (const q of faq.mainEntity) {
          expect(t, q.name).toContain(q.name);
          expect(q.acceptedAnswer.text).not.toMatch(/<|>/);
        }
      });

      test("maillage : ≥ 8 liens internes, pilier et hub, tous résolus (hors 2 URL tolérées), ancres valides", () => {
        const hrefs = [...html.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => decoder(m[1]));
        const internes = hrefs.filter((h) => h.startsWith("/") || h.startsWith("#"));
        expect(internes.filter((h) => h.startsWith("/")).length).toBeGreaterThanOrEqual(8);
        for (const t2 of TOLERES) expect(internes.map((h) => h.split("#")[0]), t2).toContain(t2);
        const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
        for (const h of internes) {
          if (h.startsWith("#")) {
            expect(ids.has(h.slice(1)), `ancre ${h}`).toBe(true);
          } else {
            const chemin = h.split("#")[0].split("?")[0];
            expect(chemins.has(chemin) || TOLERES.includes(chemin), `lien ${h}`).toBe(true);
          }
        }
        expect(html).not.toContain("reitdividend");
      });

      test("sources externes en https et conformité visible", () => {
        const ext = [...html.matchAll(/<a [^>]*href="(https?:[^"]+)"/g)].map((m) => m[1]);
        expect(ext.length).toBeGreaterThanOrEqual(4);
        for (const u of ext) expect(u.startsWith("https://"), u).toBe(true);
        expect(t).toContain("ne constitue pas un conseil");
      });
    });
  }
});

describe("cohérence globale", () => {
  test("title et description uniques sur tout le site", () => {
    const titres = routesMeta.map((r) => r.title);
    const descs = routesMeta.map((r) => r.description);
    expect(new Set(titres).size).toBe(titres.length);
    expect(new Set(descs).size).toBe(descs.length);
  });
  test("sitemap = routes", () => {
    const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
    const urls = [...sitemap.matchAll(/<loc>https:\/\/www\.capitalretraite\.com([^<]*)<\/loc>/g)].map((m) => m[1] || "/");
    // Les espaces /professions-liberales, /independants et /salaries sont ajoutés au sitemap par scripts/prerender.mjs (dist/sitemap.xml).
    for (const r of routesMeta.filter((x) => !x.path.startsWith("/professions-liberales") && !x.path.startsWith("/independants") && !x.path.startsWith("/salaries"))) expect(urls, r.path).toContain(r.path);
    for (const u of urls) expect(chemins.has(u), u).toBe(true);
  });
});
