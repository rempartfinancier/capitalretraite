import { describe, it, expect } from "vitest";
import { fourchetteTauxLibre, rendementReel, simuler, validerEntrees } from "./pl-simulateur.js";
import { capitalPourRente, versementPourCapital } from "./capitalisation-calculs.js";

const base = { revenuNetMensuel: 5000, age: 45, ageDepart: 65, epargneExistante: 0, rendementPct: 3, inflationPct: 2, objectifPct: 70, dureeRetraiteAns: 20, trBasPct: 45, trHautPct: 55 };

describe("pl-simulateur", () => {
  it("rendement réel : (1+r)/(1+i)-1", () => {
    expect(rendementReel(3, 2)).toBeCloseTo(0.98039, 4);
    expect(rendementReel(2, 2)).toBeCloseTo(0, 10);
  });
  it("renvoie des fourchettes ordonnées et un effort cohérent avec le moteur partagé", () => {
    const r = simuler(base);
    expect(r.ok).toBe(true);
    expect(r.pension).toEqual({ bas: 2250, haut: 2750 });
    expect(r.ecart).toEqual({ bas: 750, haut: 1250 });
    expect(r.versementMensuel.bas).toBeLessThan(r.versementMensuel.haut);
    const d = r.scenarios.defavorable;
    const cap = capitalPourRente(1250, d.reel, 20);
    expect(d.capitalNecessaire).toBeCloseTo(cap, 6);
    expect(d.versementMensuel).toBeCloseTo(versementPourCapital(cap, d.reel, 20), 6);
  });
  it("l'épargne existante réduit l'effort ; très élevée, il devient nul", () => {
    const sans = simuler(base).versementMensuel.haut;
    expect(simuler({ ...base, epargneExistante: 100000 }).versementMensuel.haut).toBeLessThan(sans);
    expect(simuler({ ...base, epargneExistante: 5_000_000 }).versementMensuel.haut).toBe(0);
  });
  it("pas d'écart si la pension couvre l'objectif", () => {
    const r = simuler({ ...base, trBasPct: 80, trHautPct: 90 });
    expect(r.ecart).toEqual({ bas: 0, haut: 0 });
    expect(r.versementMensuel.haut).toBe(0);
  });
  it("départ immédiat : versement = capital manquant, sans NaN", () => {
    const r = simuler({ ...base, age: 65 });
    expect(r.ok).toBe(true);
    expect(Number.isFinite(r.versementMensuel.haut)).toBe(true);
  });
  it("rendement égal à l'inflation (taux réel nul) : pas de division par zéro", () => {
    const r = simuler({ ...base, rendementPct: 2 }, { ecartRendementPts: 0 });
    expect(Number.isFinite(r.versementMensuel.haut)).toBe(true);
  });
  it("états vides ou invalides : calcul refusé avec la liste des champs", () => {
    expect(simuler({ ...base, revenuNetMensuel: NaN }).problemes).toContain("revenu");
    expect(simuler({ ...base, ageDepart: 40 }).ok).toBe(false);
    expect(validerEntrees({ ...base, trBasPct: 60, trHautPct: 50 })).toContain("tauxRemplacement");
    expect(validerEntrees({ ...base, epargneExistante: -1 })).toContain("epargne");
    expect(validerEntrees(base)).toEqual([]);
  });
  it("taux libre : marge ± et bornes 0-100", () => {
    expect(fourchetteTauxLibre(50, 5)).toEqual({ bas: 45, haut: 55 });
    expect(fourchetteTauxLibre(98, 5).haut).toBe(100);
    expect(fourchetteTauxLibre(NaN)).toBeNull();
    expect(fourchetteTauxLibre(120)).toBeNull();
  });
});
