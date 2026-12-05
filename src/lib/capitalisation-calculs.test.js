import { describe, it, expect } from "vitest";
import { capitalConstitue, capitalPourRente, versementPourCapital, renteDepuisCapital, valeurReelle } from "./capitalisation-calculs.js";

describe("calculs capitalisation", () => {
  it("taux nul : somme simple", () => {
    expect(capitalConstitue(200, 0, 10)).toBe(24000);
    expect(capitalPourRente(1000, 0, 25)).toBe(300000);
    expect(versementPourCapital(24000, 0, 10)).toBe(200);
  });
  it("200 €/mois pendant 25 ans à 2 % réel ≈ 77 575 €", () => {
    expect(capitalConstitue(200, 2, 25)).toBeGreaterThan(77500);
    expect(capitalConstitue(200, 2, 25)).toBeLessThan(77650);
  });
  it("capital pour 1 000 €/mois sur 25 ans à 2 % ≈ 236 421 €", () => {
    const c = capitalPourRente(1000, 2, 25);
    expect(c).toBeGreaterThan(236400);
    expect(c).toBeLessThan(236450);
  });
  it("fonctions réciproques", () => {
    const c = capitalConstitue(350, 3, 20);
    expect(versementPourCapital(c, 3, 20)).toBeCloseTo(350, 6);
    const r = renteDepuisCapital(200000, 2, 25);
    expect(capitalPourRente(r, 2, 25)).toBeCloseTo(200000, 4);
  });
  it("valeur réelle après inflation", () => {
    expect(valeurReelle(1000, 2, 20)).toBeCloseTo(672.97, 1);
  });
});
