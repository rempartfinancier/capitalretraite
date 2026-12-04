import { describe, it, expect } from "vitest";
import {
  capitalConstitue, versementPourCapital, renteDepuisCapital, capitalPourRente,
  tauxNetFrais, totalVerse, valeurReelle, valeurApresSequence, coutDesFrais,
} from "./big5-calculs.js";

describe("big5-calculs", () => {
  it("taux nul : somme simple", () => {
    expect(capitalConstitue(100, 0, 10)).toBe(12000);
    expect(capitalConstitue(100, 0, 10, 5000)).toBe(17000);
    expect(versementPourCapital(12000, 0, 10)).toBe(100);
    expect(renteDepuisCapital(24000, 0, 10)).toBe(200);
    expect(capitalPourRente(200, 0, 10)).toBe(24000);
  });
  it("capital à 4 % sur 20 ans, 300 €/mois (valeur recalculée à la main : ≈ 109 000 €)", () => {
    const c = capitalConstitue(300, 4, 20);
    expect(c).toBeGreaterThan(108000);
    expect(c).toBeLessThan(111000);
  });
  it("versement et capital sont réciproques", () => {
    const c = capitalConstitue(250, 3.5, 25);
    expect(versementPourCapital(c, 3.5, 25)).toBeCloseTo(250, 6);
    const r = renteDepuisCapital(200000, 3, 25);
    expect(capitalPourRente(r, 3, 25)).toBeCloseTo(200000, 4);
  });
  it("frais : capital net < capital brut, coût positif", () => {
    expect(tauxNetFrais(4, 1.5)).toBe(2.5);
    expect(coutDesFrais(300, 4, 1.5, 20)).toBeGreaterThan(0);
    expect(capitalConstitue(300, 2.5, 20)).toBeLessThan(capitalConstitue(300, 4, 20));
  });
  it("total versé, valeur réelle, séquence", () => {
    expect(totalVerse(300, 20)).toBe(72000);
    expect(valeurReelle(100, 2, 10)).toBeCloseTo(82.03, 2);
    expect(valeurApresSequence(100, [-50, 100])).toBeCloseTo(100, 6);
    expect(valeurApresSequence(100, [10, -10])).toBeCloseTo(99, 6);
  });
});
