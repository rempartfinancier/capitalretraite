// Audit du HTML prérendu (dist/) : H1, canonical, JSON-LD, doublons, liens internes, sitemap.
import fs from "node:fs";
import path from "node:path";
const dist = path.resolve("dist");
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : e.name === "index.html" ? [path.join(d, e.name)] : []);
const files = walk(dist);
const routes = new Set(files.map((f) => "/" + path.relative(dist, path.dirname(f)).replace(/\\/g, "/")).map((r) => (r === "/." ? "/" : r)));
routes.add("/");
const problems = [];
const noindex = new Set();
const titles = new Map(), descs = new Map();
for (const f of files) {
  const route = "/" + path.relative(dist, path.dirname(f)).replace(/\\/g, "/");
  const r = route === "/." || route === "/" ? "/" : route;
  const h = fs.readFileSync(f, "utf8");
  if (/<meta name="robots" content="noindex/.test(h)) noindex.add(r);
  const h1 = (h.match(/<h1[ >]/g) || []).length;
  if (h1 !== 1) problems.push(`${r}: ${h1} H1`);
  if (!new RegExp(`<link rel="canonical" href="https://www.capitalretraite.com${r === "/" ? "/" : r}"`).test(h)) problems.push(`${r}: canonical`);
  const t = (h.match(/<title>(.*?)<\/title>/) || [])[1];
  const d = (h.match(/<meta name="description" content="(.*?)"/) || [])[1];
  if (titles.has(t)) problems.push(`${r}: title doublon avec ${titles.get(t)}`); else titles.set(t, r);
  if (descs.has(d)) problems.push(`${r}: description doublon avec ${descs.get(d)}`); else descs.set(d, r);
  for (const m of h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(m[1]); } catch { problems.push(`${r}: JSON-LD invalide`); }
  }
  for (const m of h.matchAll(/href="(\/[^"#?]*)/g)) {
    const l = m[1].replace(/\/$/, "") || "/";
    if (!routes.has(l) && !fs.existsSync(path.join(dist, l.slice(1))) ) problems.push(`${r}: lien cassé ${l}`);
  }
}
const sm = fs.readFileSync("dist/sitemap.xml", "utf8");
const smRoutes = new Set([...sm.matchAll(/<loc>https:\/\/www\.capitalretraite\.com([^<]*)<\/loc>/g)].map((m) => m[1].replace(/\/$/, "") || "/"));
for (const r of routes) if (!smRoutes.has(r) && !noindex.has(r)) problems.push(`sitemap: manque ${r}`);
for (const r of smRoutes) if (!routes.has(r)) problems.push(`sitemap: route inconnue ${r}`);
console.log(`${files.length} pages, ${smRoutes.size} URL au sitemap, ${problems.length} problème(s)`);
problems.forEach((p) => console.log(" - " + p));
process.exitCode = problems.length ? 1 : 0;
