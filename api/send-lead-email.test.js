import { afterEach, describe, expect, it, vi } from "vitest";
import handler from "./send-lead-email.js";

// Réponses simulées : aucun appel réseau réel.
function reponse() {
  const res = { statut: 0, setHeader() {}, end() {} };
  res.status = (s) => ((res.statut = s), res);
  res.json = (c) => ((res.corps = c), res);
  return res;
}

async function envoyer(brevoOk, extra = {}) {
  vi.stubEnv("BREVO_API_KEY", "cle-de-test");
  vi.stubEnv("INGEST_TOKEN", "jeton-de-test");
  vi.stubGlobal("fetch", vi.fn(async (url) => {
    const ok = String(url).includes("brevo.com") ? brevoOk : true;
    return { ok, status: ok ? 200 : 400, text: async () => "" };
  }));
  const res = reponse();
  await handler({ method: "POST", body: { EMAIL: "test@example.com", PRENOM: "Test", formulaire: "contact", MESSAGE: "x", ...extra } }, res);
  return res;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("send-lead-email : succès conditionné à Brevo", () => {
  it("répond 200 quand Brevo accepte", async () => {
    expect((await envoyer(true)).statut).toBe(200);
  });
  it("répond 502 quand Brevo refuse, même si le CRM a réussi", async () => {
    expect((await envoyer(false)).statut).toBe(502);
  });
  it("signale que le CRM a reçu, et ne le rappelle pas au rejeu", async () => {
    expect((await envoyer(false)).corps.crm).toBe(true);
    await envoyer(true, { crmDejaRecu: true });
    expect(fetch.mock.calls.every(([url]) => String(url).includes("brevo.com"))).toBe(true);
  });
});
