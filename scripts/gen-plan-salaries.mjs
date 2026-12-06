// Génère docs/plan-salaries.md depuis src/lib/sal-plan.js (source de vérité).
// Usage : node scripts/gen-plan-salaries.mjs
import fs from "node:fs";
import { SAL_PLAN, SAL_FAMILLES, SAL_BASE } from "../src/lib/sal-plan.js";

const ROOT = "/Users/alexmacmini/Documents/Sites Github Desktop/capitalretraite";
const tableau = (famille) =>
  ["| Session | Type | URL | Titre de travail | Mot-clé principal | Composant | Menu |", "|---|---|---|---|---|---|---|"]
    .concat(
      SAL_PLAN.filter((p) => p.famille === famille).map(
        (p) => `| ${p.n} | ${p.type} | \`${SAL_BASE}/${p.slug}\` | ${p.titre} | ${p.motCle} | \`${p.composant}.jsx\` | ${p.nav ? "oui" : ""} |`
      )
    )
    .join("\n");

const brief = (p) => `### Session ${p.n} — ${p.titre}

\`\`\`text
Tu es la session de rédaction n°${p.n} de l'espace « Salariés » de capitalretraite.com (checkout partagé ${ROOT}). RESTE sur la branche commune sal-fondations (vérifie avec git branch --show-current) et ne crée AUCUNE branche ; ne fais ni stash, ni reset, ni changement de branche ; git -c safe.directory=$PWD ; ne touche jamais à la config git globale ; vitest : npx vitest run --exclude '.claude/**' --exclude 'node_modules/**'. D'autres sessions écrivent en parallèle dans le même dossier.
LIS D'ABORD : docs/guide-redaction-salaries.md (gabarit, conformité, interdits, coordination), docs/plan-salaries.md, docs/seo-salaries.md (mots-clés, pièges factuels, cannibalisation).
CONTENU : ${p.type === "offre" ? "page d'offre" : p.type === "comparatif" ? "comparatif" : "guide"} « ${p.titre} » — URL ${SAL_BASE}/${p.slug} — mot-clé principal : « ${p.motCle} » — composant src/pages/sal/${p.composant}.jsx + src/pages/sal/${p.composant}.meta.js.
PÉRIMÈTRE : ${p.perimetre}
LIENS INTERNES OBLIGATOIRES (via <LienSal>/<LiensSal>, jamais de lien en dur) : ${p.liens.join(", ")} ; plus le hub /salaries et ≥ 2 pages existantes du site (chemins vérifiés dans src/routes.jsx).
RÈGLES : tu n'écris QUE tes 2 fichiers${p.n === 24 ? " (plus src/lib/sal-simulateur.js et son test)" : ""}, ton bloc SAL_S${String(p.n).padStart(2, "0")} dans src/components/hypotheses-sal.js (édition ciblée de ce seul bloc) et, si besoin, docs/a-verifier-sal-${p.n}.md. AUCUN fichier partagé (routes.jsx, App.jsx, Guides.jsx, Layout.jsx, sitemap, llms.txt, sal-plan.js, sal-registry.js, hypotheses.js, page hub). Chiffres sourcés/datés uniquement (sources officielles : Assurance retraite, Agirc-Arrco, Service-public, Urssaf, BOFiP, Légifrance, COR, DREES) ; aucun « À VÉRIFIER » visible ; ton factuel CIF/AMF, pas de promesse de rendement, pas de conseil personnalisé. Réponses directes <Reponse> de 40 à 60 mots (≤ 60), FAQ ≥ 6.
COMMIT : git -c safe.directory=$PWD add <tes fichiers> puis git -c safe.directory=$PWD commit -m "feat(salaries): <message conventionnel en français>" -- <tes fichiers> (pathspec uniquement, jamais add -A ni commit -a). Si git est refusé (dubious ownership), écris les fichiers sans insister : la session principale commitera.
DONE : UN SEUL build à la fin, après tes dernières retouches (npm run build puis node scripts/audit-dist.mjs, 0 problème ; si l'échec vient du fichier d'une autre session, signale-le sans le corriger) + vitest vert ; commit fait AVANT de terminer ton tour (n'achève pas ton tour sans commit) ; pas de push ni PR ; rapport court : fichiers, points à relire.
\`\`\`
`;

const out = `# Plan de l'espace « Salariés »

Version machine : \`src/lib/sal-plan.js\` (source de vérité ; ce document en est généré par \`node scripts/gen-plan-salaries.mjs\`). Étude de mots-clés : \`docs/seo-salaries.md\`. Gabarit et règles : \`docs/guide-redaction-salaries.md\`.

Hub : \`/salaries\`. ${SAL_PLAN.length} contenus, une session de rédaction par contenu (1..${SAL_PLAN.length}). Les liens vers un contenu non encore livré sont rendus en texte simple (\`<LienSal>\`), puis deviennent des liens dès que la cible existe. Positionnement : cœur de métier = professions libérales, puis indépendants ; « aujourd'hui, notre accompagnement s'étend aux salariés ». Les fonctionnaires relèvent d'un régime distinct, déjà traité sur le site (\`/guide/retraite-fonctionnaires-completer\`, \`/guide/retraite-cadre-ou-fonctionnaire-comparaison\`) : on renvoie, on ne duplique pas.

## Ajouter une page (2 fichiers + 1 bloc, rien d'autre)

1. \`src/pages/sal/<Composant>.jsx\` (export default) ;
2. \`src/pages/sal/<Composant>.meta.js\` (export default { path, title, description, type, datePublished, faq, … }) ;
3. son bloc \`SAL_Snn\` dans \`src/components/hypotheses-sal.js\` (déjà présent, vide).

Routes, prérendu SSG, JSON-LD, sitemap, llms.txt, Guides, hub et menu sont alimentés automatiquement (\`src/lib/sal-registry.js\`, construit sur le registre généralisé \`src/lib/espace-registry.js\`, partagé avec les espaces libéraux et indépendants).

${SAL_FAMILLES.map((f) => `## ${f.titre}\n\n${tableau(f.id)}\n`).join("\n")}
## Maillage obligatoire

| Session | Slug | Doit relier |
|---|---|---|
${SAL_PLAN.map((p) => `| ${p.n} | ${p.slug} | ${p.liens.join(", ")} |`).join("\n")}

## Briefs prêts à coller (un par session)

Tous les briefs partagent les mêmes surcharges de coordination : branche commune \`sal-fondations\`, aucune branche créée, 2 fichiers + bloc \`SAL_Snn\` + \`docs/a-verifier-sal-<n>.md\`, commit avec pathspec, un seul build à la fin après les dernières retouches, tour achevé seulement après le commit, git refusé (dubious ownership) : écrire les fichiers sans insister, réponses directes ≤ 60 mots (40 à 60).

${SAL_PLAN.map(brief).join("\n")}`;
fs.writeFileSync("docs/plan-salaries.md", out);
console.log("docs/plan-salaries.md écrit", out.length, "caractères");
