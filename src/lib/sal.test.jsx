// Contrôles de l'espace « Salariés » : plan, registre, pages publiées, liens, hub.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "../App.jsx";
import { routesMeta } from "../routes.jsx";
import { SAL_BASE, SAL_PLAN, SAL_SLUGS, salPath } from "./sal-plan.js";
import { salAnomalies, salEntries, salPublies, salAVenir, salParSlug } from "./sal-registry.js";
import * as hypSal from "../components/hypotheses-sal.js";

const render = (p) =>
  renderToString(
    <StaticRouter location={p}>
      <App />
    </StaticRouter>
  );
const strip = (h) =>
  h.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/[  ]/g, " ").replace(/\s+/g, " ");
const allPaths = new Set(routesMeta.map((r) => r.path));

describe("plan SAL (src/lib/sal-plan.js)", () => {
  it("est cohérent : sessions 1..N uniques, slugs et composants uniques, liens connus", () => {
    expect(SAL_PLAN.map((p) => p.n)).toEqual(SAL_PLAN.map((_, i) => i + 1));
    expect(new Set(SAL_SLUGS).size).toBe(SAL_PLAN.length);
    expect(new Set(SAL_PLAN.map((p) => p.composant)).size).toBe(SAL_PLAN.length);
    for (const p of SAL_PLAN) {
      expect(p.titre.length, p.slug).toBeLessThanOrEqual(70);
      expect(["guide", "offre", "comparatif"]).toContain(p.type);
      expect(p.liens.length, p.slug).toBeGreaterThanOrEqual(4);
      for (const l of p.liens) {
        expect(SAL_SLUGS, `${p.slug} → ${l}`).toContain(l);
        expect(l, p.slug).not.toBe(p.slug);
      }
    }
  });

  it("chaque entrée a ses fichiers (composant + meta) ou est déclarée « à venir »", () => {
    for (const p of SAL_PLAN) {
      const jsx = fs.existsSync(path.resolve("src/pages/sal", `${p.composant}.jsx`));
      const meta = fs.existsSync(path.resolve("src/pages/sal", `${p.composant}.meta.js`));
      expect(jsx, `${p.composant}.jsx / .meta.js`).toBe(meta); // jamais un seul des deux
      expect(Boolean(salParSlug[p.slug]) === jsx, p.slug).toBe(true);
      if (!jsx) expect(salAVenir.map((a) => a.slug)).toContain(p.slug);
    }
  });

  it("hypotheses-sal.js expose un bloc SAL_Snn (objet) par session, et seulement ceux-là", () => {
    for (const p of SAL_PLAN) expect(hypSal[`SAL_S${String(p.n).padStart(2, "0")}`], `SAL_S${p.n}`).toBeTypeOf("object");
    expect(JSON.stringify(hypSal)).not.toMatch(/À VÉRIFIER/);
    const blocs = Object.keys(hypSal).filter((k) => /^SAL_S\d+$/.test(k));
    expect(blocs).toHaveLength(SAL_PLAN.length);
  });
});

describe("registre automatique", () => {
  it("n'a aucune anomalie (meta sans composant, path hors préfixe…)", () => {
    expect(salAnomalies).toEqual([]);
  });

  it("enregistre les routes dans routesMeta et dans l'application", () => {
    for (const e of salEntries) {
      expect(allPaths.has(e.meta.path), e.meta.path).toBe(true);
      expect(render(e.meta.path)).toContain("<h1");
    }
    expect(allPaths.has(SAL_BASE)).toBe(true);
  });

  it("les contenus du plan ont le path attendu et le type prévu", () => {
    for (const p of SAL_PLAN) {
      const e = salParSlug[p.slug];
      if (!e) continue;
      expect(e.meta.path).toBe(salPath(p.slug));
      expect(e.type).toBe(p.type);
    }
  });
});

describe.each(salPublies.map((e) => [e.slug, e]))("contenu publié %s", (slug, e) => {
  const m = e.meta;
  it("méta complète (titre ≤ 65, description 110-160, date, FAQ ≥ 6)", () => {
    expect(m.title.length).toBeLessThanOrEqual(65);
    expect(m.description.length).toBeGreaterThanOrEqual(110);
    expect(m.description.length).toBeLessThanOrEqual(160);
    expect(m.datePublished).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(m.faq.length).toBeGreaterThanOrEqual(6);
  });
  it("rendu : un H1, FAQ visible, pas de marqueur, réponses directes 40-60 mots", () => {
    const html = render(m.path);
    expect((html.match(/<h1[\s>]/g) || []).length).toBe(1);
    expect(html).not.toMatch(/À VÉRIFIER|undefined|NaN|\[object/);
    const t = strip(html);
    for (const f of m.faq) expect(t, f.q).toContain(f.q.slice(0, 40).replace(/[  ]/g, " "));
    for (const r of [...html.matchAll(/<p class="reponse-directe">([\s\S]*?)<\/p>/g)].map((x) => strip(x[1]).trim())) {
      const n = r.split(/\s+/).length;
      expect(n, r.slice(0, 50)).toBeGreaterThanOrEqual(40);
      expect(n, r.slice(0, 50)).toBeLessThanOrEqual(60);
    }
  });
  it("maillage : hub + liens obligatoires du plan dont la cible existe", () => {
    const html = render(m.path);
    expect(html).toContain(`href="${SAL_BASE}"`);
    for (const l of e.plan?.liens || []) {
      if (salParSlug[l]) expect(html, `lien vers ${l}`).toContain(`href="${salPath(l)}"`);
    }
  });
});

describe("liens de l'espace (<LienSal>)", () => {
  it("ne rend un lien que si la cible existe (texte simple sinon)", async () => {
    const { LienSal, LiensSal } = await import("../components/Sal.jsx");
    const lien = renderToString(
      <StaticRouter location="/">
        <LienSal slug="slug-inexistant">texte</LienSal>
        <LiensSal slugs={["slug-inexistant"]} />
      </StaticRouter>
    );
    expect(lien).toContain("<span>texte</span>");
    expect(lien).not.toContain("slug-inexistant\"");
    expect(lien).toContain(`href="${SAL_BASE}"`);
  });
});

describe("liens et hub", () => {
  it("aucun lien en dur vers /salaries/… dans src/pages/sal (utiliser <LienSal>)", () => {
    const re = /(?:to=|href=|\[|")\{?"?(\/salaries\/[a-z0-9\-/]*)"/g;
    const cassés = [];
    for (const f of fs.readdirSync("src/pages/sal").filter((x) => x.endsWith(".jsx") || x.endsWith(".meta.js"))) {
      const src = fs.readFileSync(path.resolve("src/pages/sal", f), "utf8");
      let x;
      while ((x = re.exec(src))) if (!allPaths.has(x[1]) || !x[1].startsWith(SAL_BASE + "/")) cassés.push(`${f}: ${x[1]}`);
    }
    // les `path:` des meta sont autorisés ; tout autre lien en dur doit viser une page existante
    expect(cassés).toEqual([]);
  });

  it("aucun lien interne cassé dans le HTML du hub, des contenus et du menu", () => {
    for (const p of [SAL_BASE, ...salEntries.map((e) => e.meta.path)]) {
      const html = render(p);
      for (const x of html.matchAll(/href="(\/[^"#?]*)"/g)) {
        const l = x[1].replace(/\/$/, "") || "/";
        expect(allPaths.has(l), `${p} → ${l}`).toBe(true);
      }
    }
  });

  it("le hub est rendu même sans contenu publié, avec FAQ, positionnement sobre et liens croisés entre les trois hubs", () => {
    const html = render(SAL_BASE);
    expect(html).toContain("notre accompagnement s&#x27;étend aussi aux salariés");
    for (const l of ["/professions-liberales", "/independants", "/", "/retraite-par-capitalisation"]) expect(html, l).toContain(`href="${l}"`);
    expect(render("/professions-liberales")).toContain('href="/salaries"');
    expect(render("/independants")).toContain('href="/salaries"');
    const meta = routesMeta.find((r) => r.path === SAL_BASE);
    expect(meta.faq.length).toBeGreaterThanOrEqual(6);
    expect(html).not.toMatch(/undefined|NaN|\[object/);
  });

  it("le menu desktop et mobile comporte Salariés après Professions libérales et Indépendants", () => {
    const html = render("/");
    expect(html.match(/href="\/salaries"/g).length).toBeGreaterThanOrEqual(2);
    expect(html.indexOf('href="/professions-liberales"')).toBeLessThan(html.indexOf('href="/independants"'));
    expect(html.indexOf('href="/independants"')).toBeLessThan(html.indexOf('href="/salaries"'));
  });

  it("le hub liste les contenus publiés et pas les pages témoins", () => {
    const html = render(SAL_BASE);
    for (const e of salPublies) expect(html, e.slug).toContain(`href="${e.meta.path}"`);
    for (const e of salEntries.filter((x) => x.temoin)) expect(html).not.toContain(`href="${e.meta.path}"`);
    expect((html.match(/<h1[\s>]/g) || []).length).toBe(1);
  });

});
