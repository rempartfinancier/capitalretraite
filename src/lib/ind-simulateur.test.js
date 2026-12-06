import { describe, it, expect } from "vitest";
import { estimerPension, revenuRetenuMicro, simulerInd, STATUTS } from "./ind-simulateur.js";
import { simuler } from "./pl-simulateur.js";
import { IND_S18, IND_S24 } from "../components/hypotheses-ind.js";
import { AGIRC_ARRCO } from "../components/hypotheses.js";

const P = {
  ...IND_S24.parametres,
  agirc: { ...AGIRC_ARRCO, pass: AGIRC_ARRCO.pass2026, valeurAchatPoint: AGIRC_ARRCO.valeurAchatPoint2026, valeurServicePoint: AGIRC_ARRCO.valeurServicePoint },
};
const fin = { age: 45, ageDepart: 64, epargneExistante: 0, rendementPct: 3, inflationPct: 2, objectifPct: 70, dureeRetraiteAns: 20 };

describe("estimerPension", () => {
  it("artisan : reproduit la formule de l'exemple de la page pension moyenne (base + RCI tranche 1)", () => {
    const e = estimerPension({ statut: "artisan", revenuAnnuel: 30000, annees: 43 }, P);
    const base = (30000 * 0.5 * (172 / 172)) / 12;
    const rci = ((30000 * 0.081) / IND_S18.valeurAchatPointRci) * 43 * IND_S18.valeurServicePointRci / 12;
    expect(e.base).toBeCloseTo(base, 6);
    expect(e.compl).toBeCloseTo(rci, 6);
    expect(e.tauxPct).toBeCloseTo(((base + rci) / 2500) * 100, 6);
    expect(e.trimestresValides).toBe(172);
  });
  it("artisan, commerçant et gérant partagent la même formule", () => {
    const r = ["artisan", "commercant", "gerant"].map((statut) => estimerPension({ statut, revenuAnnuel: 40000, annees: 40 }, P).pension);
    expect(r[1]).toBe(r[0]);
    expect(r[2]).toBe(r[0]);
  });
  it("moins d'années de carrière donnent une pension plus faible", () => {
    const a = estimerPension({ statut: "artisan", revenuAnnuel: 30000, annees: 20 }, P).pension;
    const b = estimerPension({ statut: "artisan", revenuAnnuel: 30000, annees: 43 }, P).pension;
    expect(a).toBeLessThan(b);
  });
  it("un revenu sous le seuil d'un trimestre ne valide aucun trimestre (base nulle)", () => {
    const e = estimerPension({ statut: "artisan", revenuAnnuel: 1000, annees: 40 }, P);
    expect(e.trimestresValides).toBe(0);
    expect(e.base).toBe(0);
  });
  it("micro : revenu retenu = forfait × répartition de base / taux de base ; services > vente", () => {
    expect(revenuRetenuMicro(10000, "vente", P)).toBeCloseTo((10000 * 0.123 * 0.4345) / 0.1787, 6);
    const v = estimerPension({ statut: "micro", revenuAnnuel: 30000, annees: 30, activite: "vente" }, P);
    const s = estimerPension({ statut: "micro", revenuAnnuel: 30000, annees: 30, activite: "services" }, P);
    expect(s.pension).toBeGreaterThan(v.pension);
    expect(v.revenuRef).toBeCloseTo(revenuRetenuMicro(30000, "vente", P), 6);
  });
  it("assimilé salarié : base plafonnée au PASS + points Agirc-Arrco des deux tranches", () => {
    const sous = estimerPension({ statut: "assimile", revenuAnnuel: 40000, annees: 43 }, P);
    expect(sous.base).toBeCloseTo((40000 * 0.5) / 12, 6);
    const pts = (40000 * 0.062) / AGIRC_ARRCO.valeurAchatPoint2026;
    expect(sous.compl).toBeCloseTo((pts * 43 * AGIRC_ARRCO.valeurServicePoint) / 12, 6);
    const haut = estimerPension({ statut: "assimile", revenuAnnuel: 80000, annees: 43 }, P);
    expect(haut.base).toBeCloseTo((P.plafondRam * 0.5) / 12, 6);
    expect(haut.compl).toBeGreaterThan(sous.compl);
  });
  it("refuse les entrées invalides et les statuts inconnus", () => {
    expect(estimerPension({ statut: "x", revenuAnnuel: 30000, annees: 40 }, P)).toBeNull();
    expect(estimerPension({ statut: "artisan", revenuAnnuel: 0, annees: 40 }, P)).toBeNull();
    expect(estimerPension({ statut: "artisan", revenuAnnuel: NaN, annees: 40 }, P)).toBeNull();
    expect(estimerPension({ statut: "artisan", revenuAnnuel: 30000, annees: 0 }, P)).toBeNull();
    expect(estimerPension({ statut: "artisan", revenuAnnuel: 30000, annees: 60 }, P)).toBeNull();
  });
});

describe("simulerInd", () => {
  it("fait appel au moteur partagé et renvoie des fourchettes ordonnées", () => {
    for (const statut of STATUTS) {
      const r = simulerInd({ statut, revenuAnnuel: 36000, annees: 43, mode: "estime", ...fin }, P);
      expect(r.ok, statut).toBe(true);
      expect(r.pension.bas).toBeLessThanOrEqual(r.pension.haut);
      expect(r.versementMensuel.bas).toBeLessThanOrEqual(r.versementMensuel.haut);
      expect(r.source).toBe("formule");
      const direct = simuler({ ...fin, revenuNetMensuel: r.estimation.revenuMensuel, trBasPct: r.tr.bas, trHautPct: r.tr.haut });
      expect(r.versementMensuel).toEqual(direct.versementMensuel);
    }
  });
  it("mode libre : le taux saisi remplace l'estimation, avec la marge", () => {
    const r = simulerInd({ statut: "artisan", revenuAnnuel: 36000, annees: 43, mode: "libre", tauxLibrePct: 50, ...fin }, P, { margeTauxPts: 5 });
    expect(r.tr).toEqual({ bas: 45, haut: 55 });
    expect(r.source).toBe("saisie");
    expect(r.pension).toEqual({ bas: 1350, haut: 1650 });
  });
  it("saisie libre manquante ou hors bornes : aucun chiffre", () => {
    expect(simulerInd({ statut: "artisan", revenuAnnuel: 36000, annees: 43, mode: "libre", tauxLibrePct: NaN, ...fin }, P).ok).toBe(false);
    expect(simulerInd({ statut: "artisan", revenuAnnuel: 36000, annees: 43, mode: "libre", tauxLibrePct: 140, ...fin }, P).ok).toBe(false);
  });
  it("propage les erreurs de validation du moteur (âge de départ < âge)", () => {
    const r = simulerInd({ statut: "artisan", revenuAnnuel: 36000, annees: 43, mode: "estime", ...fin, ageDepart: 40 }, P);
    expect(r.ok).toBe(false);
    expect(r.problemes).toContain("ageDepart");
  });
});
