#!/usr/bin/env node
/**
 * Génère les images de partage (1200×630) de toutes les routes, dans public/og/.
 *
 *   npm run og            seulement les pages nouvelles ou modifiées
 *   npm run og -- --tout  tout refaire
 *
 * À lancer après l'ajout d'une page ou le changement d'un titre, puis committer public/og/
 * et scripts/og/manifeste.json. Il faut Google Chrome (variable CHROME_PATH sinon) et le
 * réseau pour les polices du site (Google Fonts).
 */
import { spawn } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createServer } from "vite";
import { PHOTOS, credit } from "./photos.mjs";
import { RISQUE, THEMES, choisirPhoto, fichierOg, mention } from "./regles.mjs";

const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.resolve(ICI, "../..");
const CHROME = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const TOUT = process.argv.includes("--tout");
const sorties = path.join(RACINE, "public/og");
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const empreinte = (x) => createHash("sha1").update(x).digest("hex").slice(0, 12);

// ── Pages : la même liste de routes que le prérendu ───────────────────────
const serveur = await createServer({
  root: RACINE,
  cacheDir: path.join(tmpdir(), "og-vite"),
  logLevel: "error",
  server: { middlewareMode: true },
  appType: "custom",
});
const { routesMeta } = await serveur.ssrLoadModule("/src/routes.jsx");
await serveur.close();

const typo = (s) =>
  s
    .replace(/'/g, "’")
    .replace(/ (?=[:;?!%€»])/g, "\u00a0")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u202f")
    .replace(/(\d) (?=millions?\b|milliards?\b|ans\b)/g, "$1\u00a0");
const court = (titre) => titre.replace(/\s*[—|]\s*Capital ?Retraite\s*$/i, "").trim();

// ── Chrome piloté par le protocole de débogage (aucune dépendance) ────────
const travail = await mkdtemp(path.join(tmpdir(), "og-"));
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--allow-file-access-from-files",
    "--remote-debugging-port=0",
    `--user-data-dir=${path.join(travail, "profil")}`,
    "about:blank",
  ],
  { stdio: "ignore" },
);
process.on("exit", () => chrome.kill());
let port;
for (let i = 0; i < 150 && !port; i++) {
  await pause(100);
  port = await readFile(path.join(travail, "profil/DevToolsActivePort"), "utf8")
    .then((t) => t.split("\n")[0])
    .catch(() => undefined);
}
if (!port) throw new Error("Chrome n'a pas démarré");
const cibles = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
const ws = new WebSocket(cibles.find((c) => c.type === "page").webSocketDebuggerUrl);
await new Promise((ok, ko) => ((ws.onopen = ok), (ws.onerror = ko)));
let numero = 0;
const enAttente = new Map();
ws.onmessage = ({ data }) => {
  const m = JSON.parse(data);
  const promesse = enAttente.get(m.id);
  if (!promesse) return;
  enAttente.delete(m.id);
  if (m.error) promesse.ko(new Error(m.error.message));
  else promesse.ok(m.result);
};
const cdp = (method, params = {}) =>
  new Promise((ok, ko) => {
    enAttente.set(++numero, { ok, ko });
    ws.send(JSON.stringify({ id: numero, method, params }));
  });
const evaluer = async (expression) => {
  const r = await cdp("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description);
  return r.result.value;
};
await cdp("Emulation.setDeviceMetricsOverride", { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
await cdp("Page.navigate", { url: pathToFileURL(path.join(ICI, "gabarit.html")).href });
for (let i = 0; i < 100 && !(await evaluer("typeof window.rendre === 'function' && document.readyState === 'complete'")); i++)
  await pause(100);

// ── Rendu ─────────────────────────────────────────────────────────────────
const gabarit = await readFile(path.join(ICI, "gabarit.html"), "utf8");
const fichierManifeste = path.join(ICI, "manifeste.json");
const ancien = await readFile(fichierManifeste, "utf8").then(JSON.parse).catch(() => ({}));
const manifeste = {};
const debordements = [];
const shas = {};
let faites = 0;

async function produire(cle, sortie, { photo, titre, droite }) {
  const p = PHOTOS[photo];
  const fichier = path.join(ICI, "photos", `${photo}.jpg`);
  shas[photo] ??= empreinte(await readFile(fichier));
  const donnees = { titre: typo(titre), droite, credit: credit(p), position: p.position };
  manifeste[cle] = empreinte(JSON.stringify([donnees, shas[photo], gabarit]));
  if (!TOUT && ancien[cle] === manifeste[cle] && existsSync(sortie)) return;
  const r = await evaluer(`window.rendre(${JSON.stringify({ ...donnees, src: pathToFileURL(fichier).href })})`);
  if (!r.polices) throw new Error("Polices du site non chargées (réseau ?)");
  if (!r.ok || r.hauteurPhoto < 300) {
    debordements.push(cle);
    delete manifeste[cle]; // à refaire tant que le titre déborde
  }
  const { data } = await cdp("Page.captureScreenshot", { format: "jpeg", quality: 72 });
  await mkdir(path.dirname(sortie), { recursive: true });
  await writeFile(sortie, Buffer.from(data, "base64"));
  if (++faites % 50 === 0) console.log(`… ${faites} images`);
}

for (const { path: chemin, title } of routesMeta) {
  const titre = court(title);
  await produire(chemin, path.join(sorties, fichierOg(chemin)), {
    photo: choisirPhoto(chemin),
    titre,
    droite: mention(chemin, titre),
  });
}
// Images de secours par thème, servies par le prérendu à une page pas encore générée.
for (const t of THEMES)
  await produire(`secours:${t.id}`, path.join(sorties, "secours", `${t.id}.jpg`), {
    photo: t.photos[0],
    titre: t.rubrique,
    droite: /assurance-vie|bourse|immobilier|per|luxembourg|epargne|protection/.test(t.id) ? RISQUE : "",
  });
// Pages supprimées : leur image part aussi.
for (const cle of Object.keys(ancien))
  if (!(cle in manifeste) && cle.startsWith("/")) await rm(path.join(sorties, fichierOg(cle)), { force: true });
await writeFile(fichierManifeste, JSON.stringify(Object.fromEntries(Object.entries(manifeste).sort()), null, 2) + "\n");

ws.close();
chrome.kill();
await new Promise((r) => chrome.once("exit", r));
await rm(travail, { recursive: true, force: true });

console.log(`${routesMeta.length} routes, ${faites} images (re)faites.`);
if (debordements.length) console.error(`Titre trop long :\n  ${debordements.join("\n  ")}`);
process.exit(debordements.length ? 1 : 0);
