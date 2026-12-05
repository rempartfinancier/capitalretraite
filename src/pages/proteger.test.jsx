// Contrôles qualité de l'espace « Protéger son épargne » (vague 7 B).
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { routesMeta } from "../routes.jsx";
import App from "../App.jsx";
import { V7_PROTEGER } from "../components/hypotheses.js";

const HUB = "/proteger-son-epargne";
const GUIDES = routesMeta
  .filter((r) => r.breadcrumb?.[1]?.[1] === HUB && r.path !== HUB)
  .map((r) => r.path);
const paths = new Set(routesMeta.map((r) => r.path));
const strip = (h) =>
  h
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;|&#160;|&#x202F;/g, " ")
    .replace(/&[a-z#0-9]+;/g, " ")
    .replace(/[\u00a0\u202f]/g, " ")
    .replace(/\s+/g, " ");
const render = (p) =>
  renderToString(
    <StaticRouter location={p}>
      <App />
    </StaticRouter>
  );

describe("espace Protéger son épargne", () => {
  it("compte 9 guides + le hub", () => {
    expect(GUIDES.length).toBe(9);
    expect(paths.has(HUB)).toBe(true);
  });

  it("le hub relie chaque guide, le hub capitalisation et le pilier", () => {
    const html = render(HUB);
    for (const g of GUIDES) expect(html, g).toContain(`href="${g}"`);
    expect(html).toContain('href="/retraite-par-capitalisation"');
    expect(html).toContain('href="/guide/retraite-par-capitalisation-guide-complet"');
  });

  it("chaque guide renvoie au hub, au hub capitalisation et à 3 autres guides de l'espace", () => {
    for (const g of GUIDES) {
      const html = render(g);
      expect(html, g).toContain(`href="${HUB}"`);
      expect(html, g).toContain('href="/retraite-par-capitalisation"');
      const autres = GUIDES.filter((x) => x !== g && html.includes(`href="${x}"`));
      expect(autres.length, g).toBeGreaterThanOrEqual(3);
    }
  });

  it.each([HUB, ...GUIDES])("%s : méta, un seul H1, FAQ, pas de marqueur à vérifier", (p) => {
    const m = routesMeta.find((r) => r.path === p);
    expect(m.title.length).toBeLessThanOrEqual(65);
    expect(m.description.length).toBeGreaterThanOrEqual(110);
    expect(m.description.length).toBeLessThanOrEqual(160);
    expect(m.faq.length).toBeGreaterThanOrEqual(6);
    const html = render(p);
    expect((html.match(/<h1[\s>]/g) || []).length).toBe(1);
    expect(html).not.toMatch(/À VÉRIFIER|undefined|NaN|\[object/);
    const texte = strip(html);
    for (const f of m.faq) expect(texte, f.q).toContain(f.q.slice(0, 40).replace(/[\u00a0\u202f]/g, " "));
  });

  it.each(GUIDES)("%s : réponses directes de 40 à 60 mots, mise à jour datée", (p) => {
    const html = render(p);
    const reps = [...html.matchAll(/<p class="reponse-directe">([\s\S]*?)<\/p>/g)].map((m) => strip(m[1]).trim());
    expect(reps.length).toBeGreaterThanOrEqual(5);
    for (const r of reps) {
      const n = r.split(/\s+/).length;
      expect(n, r.slice(0, 60)).toBeGreaterThanOrEqual(40);
      expect(n, r.slice(0, 60)).toBeLessThanOrEqual(60);
    }
  });

  it("aucun lien interne cassé dans les fichiers de l'espace", () => {
    const fichiers = [
      "src/pages/ProtegerEpargne.jsx",
      ...fs.readdirSync("src/pages").filter((f) => /^Guide(Garantie|FondsEurosOuUc|ProtegerInflation|DiversifierEpargne|RisquesFiscaux|SecuriserCapital|EpargneProtegee)/.test(f)).map((f) => `src/pages/${f}`),
      ...fs.readdirSync("src/lib/proteger-faq").map((f) => `src/lib/proteger-faq/${f}`),
    ];
    const cassés = [];
    for (const f of fichiers) {
      const src = fs.readFileSync(path.resolve(f), "utf8");
      const re = /(?:to=|href=|\[|")\{?"?(\/[a-z0-9][a-z0-9\-/]*)"/g;
      let m;
      while ((m = re.exec(src))) {
        if (!paths.has(m[1])) cassés.push(`${f}: ${m[1]}`);
      }
    }
    expect(cassés).toEqual([]);
  });

  it("les chiffres de garantie viennent de hypotheses.js et sont cohérents", () => {
    expect(V7_PROTEGER.depotsPlafond).toBe(100000);
    expect(V7_PROTEGER.titresPlafond).toBe(70000);
    expect(V7_PROTEGER.fgapPlafond).toBe(70000);
    const html = render("/guide/mon-epargne-est-elle-protegee-checklist");
    expect(strip(html)).toMatch(/100\s000\s€/);
  });

  it("sitemap et llms.txt couvrent l'espace", () => {
    const sm = fs.readFileSync("public/sitemap.xml", "utf8");
    const llms = fs.readFileSync("public/llms.txt", "utf8");
    for (const p of [HUB, ...GUIDES]) {
      expect(sm, p).toContain(`https://www.capitalretraite.com${p}</loc>`);
      expect(llms, p).toContain(`https://www.capitalretraite.com${p})`);
    }
  });
});
