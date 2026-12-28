import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

// EXP Capital est mandataire d'intermédiaire d'assurance : ni CIF, ni conseil CIF par un tiers.
// Les explications générales sur le statut CIF restent permises.
const INTERDITS = [
  /patrimoine\s+\(CIF\)/i,
  /EXP Capital[^.]{0,200}(\(CIF\)|en qualité de\s+conseiller\s+en\s+investissements)/i,
  /qualité de\s+conseiller\s+en\s+investissements\s+financiers/i,
  /partenaire\s+(cabinet\s+)?CIF|CIF\s+partenaire/i,
  /via\s+(notre|un)\s+partenaire/i,
  /honoraires\s+(de conseil\s+)?MiFID/i,
];

const fichiers = (dossier) =>
  readdirSync(dossier, { withFileTypes: true }).flatMap((e) => {
    const chemin = join(dossier, e.name);
    if (e.isDirectory()) return fichiers(chemin);
    return /\.(jsx?|md|txt|html|json)$/.test(e.name) && !e.name.includes(".test.") ? [chemin] : [];
  });

describe("conformité : le cabinet n'est pas présenté comme CIF", () => {
  it("src et public (dont llms.txt)", () => {
    const fautes = [...fichiers("src"), ...fichiers("public")].flatMap((f) => {
      const texte = readFileSync(f, "utf8");
      return INTERDITS.filter((r) => r.test(texte)).map((r) => `${f} : ${texte.match(r)[0]}`);
    });
    expect(fautes).toEqual([]);
  });
});
