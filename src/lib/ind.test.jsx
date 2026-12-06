// Contrôles de l'espace « Indépendants » : plan, registre, pages publiées, liens, hub.
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "../App.jsx";
import { routesMeta } from "../routes.jsx";
import { IND_BASE, IND_PLAN, IND_SLUGS, indPath } from "./ind-plan.js";
import { indAnomalies, indEntries, indPublies, indAVenir, indParSlug } from "./ind-registry.js";
import * as hypInd from "../components/hypotheses-ind.js";

const render = (p) =>
  renderToString(
    <StaticRouter location={p}>
      <App />
    </StaticRouter>
  );
const strip = (h) =>
  h.replace(/<[^>]+>/g, " ").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&").replace(/[  ]/g, " ").replace(/\s+/g, " ");
const allPaths = new Set(routesMeta.map((r) => r.path));

describe("plan IND (src/lib/ind-plan.js)", () => {
  it("est cohérent : sessions 1..N uniques, slugs et composants uniques, liens connus", () => {
    expect(IND_PLAN.map((p) => p.n)).toEqual(IND_PLAN.map((_, i) => i + 1));
    expect(new Set(IND_SLUGS).size).toBe(IND_PLAN.length);
    expect(new Set(IND_PLAN.map((p) => p.composant)).size).toBe(IND_PLAN.length);
    for (const p of IND_PLAN) {
      expect(p.titre.length, p.slug).toBeLessThanOrEqual(70);
      expect(["guide", "offre", "comparatif"]).toContain(p.type);
      expect(p.liens.length, p.slug).toBeGreaterThanOrEqual(4);
      for (const l of p.liens) {
        expect(IND_SLUGS, `${p.slug} → ${l}`).toContain(l);
        expect(l, p.slug).not.toBe(p.slug);
      }
    }
  });

  it("chaque entrée a ses fichiers (composant + meta) ou est déclarée « à venir »", () => {
    for (const p of IND_PLAN) {
      const jsx = fs.existsSync(path.resolve("src/pages/ind", `${p.composant}.jsx`));
      const meta = fs.existsSync(path.resolve("src/pages/ind", `${p.composant}.meta.js`));
      expect(jsx, `${p.composant}.jsx / .meta.js`).toBe(meta); // jamais un seul des deux
      expect(Boolean(indParSlug[p.slug]) === jsx, p.slug).toBe(true);
      if (!jsx) expect(indAVenir.map((a) => a.slug)).toContain(p.slug);
    }
  });

  it("hypotheses-ind.js expose un bloc IND_Snn (objet) par session, et seulement ceux-là", () => {
    for (const p of IND_PLAN) expect(hypInd[`IND_S${String(p.n).padStart(2, "0")}`], `IND_S${p.n}`).toBeTypeOf("object");
    expect(JSON.stringify(hypInd)).not.toMatch(/À VÉRIFIER/);
    const blocs = Object.keys(hypInd).filter((k) => /^IND_S\d+$/.test(k));
    expect(blocs).toHaveLength(IND_PLAN.length);
  });
});

describe("registre automatique", () => {
  it("n'a aucune anomalie (meta sans composant, path hors préfixe…)", () => {
    expect(indAnomalies).toEqual([]);
  });

  it("enregistre les routes dans routesMeta et dans l'application", () => {
    for (const e of indEntries) {
      expect(allPaths.has(e.meta.path), e.meta.path).toBe(true);
      expect(render(e.meta.path)).toContain("<h1");
    }
    expect(allPaths.has(IND_BASE)).toBe(true);
  });

  it("les contenus du plan ont le path attendu et le type prévu", () => {
    for (const p of IND_PLAN) {
      const e = indParSlug[p.slug];
      if (!e) continue;
      expect(e.meta.path).toBe(indPath(p.slug));
      expect(e.type).toBe(p.type);
    }
  });
});

describe.each(indPublies.map((e) => [e.slug, e]))("contenu publié %s", (slug, e) => {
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
    expect(html).toContain(`href="${IND_BASE}"`);
    for (const l of e.plan?.liens || []) {
      if (indParSlug[l]) expect(html, `lien vers ${l}`).toContain(`href="${indPath(l)}"`);
    }
  });
});

describe("liens de l'espace (<LienInd>)", () => {
  it("ne rend un lien que si la cible existe (texte simple sinon)", async () => {
    const { LienInd, LiensInd } = await import("../components/Ind.jsx");
    const lien = renderToString(
      <StaticRouter location="/">
        <LienInd slug="slug-inexistant">texte</LienInd>
        <LiensInd slugs={["slug-inexistant"]} />
      </StaticRouter>
    );
    expect(lien).toContain("<span>texte</span>");
    expect(lien).not.toContain("slug-inexistant\"");
    expect(lien).toContain(`href="${IND_BASE}"`);
  });
});

describe("liens et hub", () => {
  it("aucun lien en dur vers /independants/… dans src/pages/ind (utiliser <LienInd>)", () => {
    const re = /(?:to=|href=|\[|")\{?"?(\/independants\/[a-z0-9\-/]*)"/g;
    const cassés = [];
    for (const f of fs.readdirSync("src/pages/ind").filter((x) => x.endsWith(".jsx") || x.endsWith(".meta.js"))) {
      const src = fs.readFileSync(path.resolve("src/pages/ind", f), "utf8");
      let x;
      while ((x = re.exec(src))) if (!allPaths.has(x[1]) || !x[1].startsWith(IND_BASE + "/")) cassés.push(`${f}: ${x[1]}`);
    }
    // les `path:` des meta sont autorisés ; tout autre lien en dur doit viser une page existante
    expect(cassés).toEqual([]);
  });

  it("aucun lien interne cassé dans le HTML du hub, des contenus et du menu", () => {
    for (const p of [IND_BASE, ...indEntries.map((e) => e.meta.path)]) {
      const html = render(p);
      for (const x of html.matchAll(/href="(\/[^"#?]*)"/g)) {
        const l = x[1].replace(/\/$/, "") || "/";
        expect(allPaths.has(l), `${p} → ${l}`).toBe(true);
      }
    }
  });

  it("le hub est rendu même sans contenu publié, avec FAQ et lien croisé vers les libéraux", () => {
    const html = render(IND_BASE);
    expect(html).toContain("Après les libéraux");
    expect(html).toContain('href="/professions-liberales"');
    expect(render("/professions-liberales")).toContain('href="/independants"');
    const meta = routesMeta.find((r) => r.path === IND_BASE);
    expect(meta.faq.length).toBeGreaterThanOrEqual(6);
    expect(html).not.toMatch(/undefined|NaN|\[object/);
  });

  it("le menu desktop et mobile comporte Indépendants à côté de Professions libérales", () => {
    const html = render("/");
    expect(html.match(/href="\/independants"/g).length).toBeGreaterThanOrEqual(2);
    expect(html.indexOf('href="/professions-liberales"')).toBeLessThan(html.indexOf('href="/independants"'));
  });

  it("le hub liste les contenus publiés et pas les pages témoins", () => {
    const html = render(IND_BASE);
    for (const e of indPublies) expect(html, e.slug).toContain(`href="${e.meta.path}"`);
    for (const e of indEntries.filter((x) => x.temoin)) expect(html).not.toContain(`href="${e.meta.path}"`);
    expect((html.match(/<h1[\s>]/g) || []).length).toBe(1);
  });

});
