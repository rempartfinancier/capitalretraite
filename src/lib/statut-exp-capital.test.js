import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

// EXP Capital n'est pas CIF (confirmé par l'éditeur le 26 décembre 2026).
// Les pages peuvent expliquer ce statut, jamais l'attribuer à l'éditeur du site.
function fichiers(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return fichiers(p);
    return /\.(jsx?|tsx?)$/.test(e.name) && !/\.test\./.test(e.name) ? [p] : [];
  });
}

describe("statut d'EXP Capital", () => {
  it("aucune page ne présente EXP Capital comme CIF", () => {
    const fautifs = fichiers(path.resolve("src")).filter((f) => {
      const t = fs.readFileSync(f, "utf8").replace(/\s+/g, " ");
      return (
        /gestion de patrimoine \(CIF\)/.test(t) ||
        /EXP Capital[^.]{0,200}(\bCIF\b|conseiller en investissements financiers)/.test(t)
      );
    });
    expect(fautifs).toEqual([]);
  });
});
