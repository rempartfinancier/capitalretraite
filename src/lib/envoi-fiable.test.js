import { afterEach, expect, it, vi } from "vitest";
import { envoyerFiable, rejouerEnvoisEnAttente } from "./envoi-fiable.js";

// Réponses simulées : aucun appel réseau réel.
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

it("ne redemande pas l'envoi au CRM quand il a déjà reçu la demande", async () => {
  const stock = new Map();
  vi.stubGlobal("window", {
    localStorage: {
      getItem: (c) => stock.get(c) ?? null,
      setItem: (c, v) => stock.set(c, v),
      removeItem: (c) => stock.delete(c),
    },
  });
  const corps = [];
  vi.stubGlobal("fetch", vi.fn(async (_url, o) => {
    corps.push(JSON.parse(o.body));
    return { ok: false, status: 502, json: async () => ({ crm: true }) };
  }));
  vi.useFakeTimers();
  const envoi = envoyerFiable("/api/x", { EMAIL: "test@example.com" });
  await vi.runAllTimersAsync();
  expect(await envoi).toBe(false);
  await rejouerEnvoisEnAttente();
  expect(corps.map((c) => c.crmDejaRecu === true)).toEqual([false, true, true, true]);
});
