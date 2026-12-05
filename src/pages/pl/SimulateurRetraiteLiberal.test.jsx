import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "../../App.jsx";
import meta from "./SimulateurRetraiteLiberal.meta.js";

const html = renderToString(<StaticRouter location={meta.path}><App /></StaticRouter>);

describe("page SimulateurRetraiteLiberal (SSR)", () => {
  it("rend sans erreur, avec un H1, des labels et les mentions obligatoires", () => {
    expect(html).toContain("<h1");
    expect(html).not.toMatch(/NaN|undefined|À VÉRIFIER/);
    expect((html.match(/<label /g) || []).length).toBeGreaterThanOrEqual(9);
    expect(html).toContain("non contractuelle");
    expect(html).toContain("ne constitue pas un conseil");
    expect(html).toContain("Hypothèses retenues");
  });
  it("état vide : sans taux de remplacement, aucun chiffre de résultat", () => {
    expect(html).toContain("Tant que ce taux manque, aucun chiffre n&#x27;est avancé");
    expect(html).not.toContain("Effort d&#x27;épargne mensuel,");
  });
  it("liens vers les guides et l'offre bilan", () => {
    expect(html).toContain('href="/professions-liberales/offre-bilan-retraite-professions-liberales"');
    expect(html).toContain('href="/professions-liberales/per-madelin-liberaux"');
  });
});
