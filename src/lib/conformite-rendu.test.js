import { describe, it, expect } from "vitest";
import * as hypotheses from "../components/hypotheses.js";

// Les marqueurs « À VÉRIFIER » restent dans le code (commentaires) mais ne doivent
// jamais figurer dans les données qui alimentent le texte rendu publiquement.
describe("conformité du rendu", () => {
  it("aucune donnée de hypotheses.js ne contient le marqueur À VÉRIFIER", () => {
    const json = JSON.stringify(hypotheses);
    expect(json).not.toMatch(/À VÉRIFIER|À VERIFIER|A VÉRIFIER/);
  });
});
