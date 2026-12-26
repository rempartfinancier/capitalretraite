# Guide de rédaction — espace « Indépendants »

À lire avant d'écrire. Plan : `docs/plan-independants.md`. Mots-clés : `docs/seo-independants.md`.

## 1. Ce que vous créez (et rien d'autre)

| Fichier | Rôle |
|---|---|
| `src/pages/ind/<Composant>.jsx` | le composant (nom imposé par le plan) |
| `src/pages/ind/<Composant>.meta.js` | métadonnées lues automatiquement |
| `src/components/hypotheses-ind.js` | uniquement **votre** bloc `IND_Snn` |
| `docs/a-verifier-ind-<n>.md` | points à relire (jamais dans le texte rendu) |

**Interdit d'éditer** : `routes.jsx`, `App.jsx`, `Layout.jsx`, `Guides.jsx`, `public/sitemap.xml`, `public/llms.txt`, `hypotheses.js`, `ind-plan.js`, `ind-registry.js`, la page hub. Routes, prérendu, JSON-LD (Article, FAQPage, fil d'Ariane), sitemap, llms.txt, page Guides, hub et menu sont alimentés par vos deux fichiers.

## 2. Gabarit de la meta (`<Composant>.meta.js`)

```js
export default {
  path: "/independants/<slug du plan>",
  type: "guide", // 'guide' | 'offre' | 'comparatif' (celui du plan)
  title: "…",        // ≤ 65 caractères, unique sur le site
  description: "…",  // 110 à 160 caractères, unique sur le site
  h1: "…",           // optionnel ; sinon title
  label: "…",        // libellé court (listes, fil d'Ariane)
  resume: "…",       // 1 phrase pour le hub, Guides, llms.txt (sinon description)
  datePublished: "2026-12-06",
  faq: [{ q: "…", a: "…" } /* ≥ 6, réponses factuelles */],
};
```

## 3. Gabarit du composant (à copier)

```jsx
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros, pct } from "../../components/hypotheses.js";
import { IND_S01 as C } from "../../components/hypotheses-ind.js"; // VOTRE numéro de session
import meta from "./GuideArtisans.meta.js";

export default function GuideArtisans() {
  return (
    <>
      <EnTeteInd h1={meta.h1 || meta.title} sub="Chapeau de 1 à 2 phrases." />
      <section className="section">
        <div className="container prose">
          <EnBref>réponse condensée en 2 à 3 phrases, chiffres sourcés et datés.</EnBref>
          <Sommaire items={[["q1", "Première question ?"], ["faq", "Questions fréquentes"], ["sources", "Sources"]]} />

          <Definition terme="Terme clé">Définition autonome et citable, en une phrase.</Definition>

          <h2 id="q1">Première question posée par le lecteur ?</h2>
          <Reponse>Réponse directe de 40 à 60 mots exactement dans cette fourchette, autonome, sans « comme vu plus haut ». Elle répond à la question du H2 et peut être citée seule par un moteur de réponse. Elle reste factuelle et nuancée.</Reponse>
          <p>Développement, tableaux (<code>Tableau</code>), exemples chiffrés illustratifs (hypothèses affichées).</p>

          <p>Voir aussi : <LienInd slug="per-madelin-tns-independants" /> — rendu en texte tant que la cible n'existe pas.</p>

          <ARetenir points={["Point 1", "Point 2", "Point 3"]} />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources sources={[{ label: "Caisse — page officielle", url: "https://…" }]} consultees="décembre 2026" />
          <LiensInd
            slugs={["per-madelin-tns-independants" /* … les liens du plan */]}
            autres={[["/simulateur-retraite", "Simulateur retraite"], ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"]]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
```

Composants réutilisables : `src/components/Contenu.jsx` (EnBref, Sommaire, Reponse, Definition, ARetenir, PourQui, Tableau, FaqSection, Sources, LiensConnexes, ConventionCalcul), `src/components/Big5.jsx` (blocs des guides Big 5, voir son en-tête), `src/components/Ind.jsx` (EnTeteInd, LienInd, LiensInd, EncadreConformiteInd), `Layout.jsx` (AuthorBox, RiskNotice, CtaBanner). **Pages d'offre** : partir de `src/pages/AccompagnementCapitalisation.jsx` (étapes, livrables, FAQ, CTA bilan).

Exigences GEO/SEO (testées) : un seul H1 ; ≥ 5 réponses directes de 40 à 60 mots sous H2 formulés en question ; FAQ ≥ 6 questions (la même source `meta.faq` alimente le HTML et le JSON-LD) ; définitions citables ; sources officielles datées ; encadré de conformité ; date de publication.

## 4. Chiffres

- Aucun chiffre en dur dans un composant. Valeur déjà dans `hypotheses.js` (PASS, plafonds PER, fiscalité, `euros`, `pct`) : l'**importer**, ne pas la recopier.
- Valeur propre à votre contenu : dans votre bloc `IND_Snn` de `hypotheses-ind.js` (un bloc par session, aucun autre bloc touché), avec unité, source officielle et date de consultation en commentaire.
- Pas de source officielle vérifiée → pas de chiffre publié. Mettre la question dans `docs/a-verifier-ind-<n>.md`. Les chiffres trouvés sur des blogs ou comparateurs ne sont pas des sources.
- Les régimes et organismes publient des barèmes par année : afficher l'année concernée.

## 5. Conformité AMF (éditeur EXP Capital, ORIAS 25005915, jamais présenté comme CIF)

Obligatoire : ton factuel et pédagogique ; risques énoncés (perte en capital, blocage, fiscalité de sortie, frais) ; contreparties de chaque solution ; hypothèses affichées pour tout exemple chiffré ; mention que ce n'est pas un conseil personnalisé ; liens partenaires ou rémunérations signalés ; sources datées.

**Interdits** :
- promesse ou suggestion de rendement, « garanti », « sans risque », taux futurs présentés comme acquis ;
- conseil personnalisé (« vous devriez… », « la meilleure solution pour vous ») : écrire « selon la situation… » ;
- superlatif non prouvé (« n°1 », « le meilleur », « seul »), témoignage ou avis inventé, nom de client ;
- chiffre non sourcé, périmé ou sans année ;
- texte « À VÉRIFIER », « TODO » ou placeholder visible (les points à relire vont dans `docs/a-verifier-ind-<n>.md`) ;
- affirmation juridique ou fiscale sans référence (article, fiche officielle) ;
- dénigrer un organisme ou un concurrent ; présenter le Madelin comme encore souscriptible (fermé aux nouvelles souscriptions depuis le 1er octobre 2020).

## 6. Maillage

- Liens obligatoires = colonne « Doit relier » du plan, via `<LienInd slug>` ou `<LiensInd slugs>` (jamais `/independants/…` écrit en dur : le test le refuse). Un lien vers un contenu pas encore livré s'affiche en texte simple et devient un lien automatiquement.
- Chaque page relie le hub `/independants` (automatique dans `<LiensInd>`) et au moins 2 pages existantes du site (simulateur, bilan, guides PER/assurance-vie/cumul/rachat de trimestres…). Vérifier que le chemin existe dans `src/routes.jsx`.
- Liens existants en dur : `<Link to="/…">` ou `href="/…"`, chemin exact, sans slash final.

## 7. Vérifications avant de livrer

```bash
npx vitest run --exclude '.claude/**' --exclude 'node_modules/**'   # plan, meta, FAQ, H1, réponses 40-60 mots, liens
npm run build && node scripts/audit-dist.mjs   # SSG + audit HTML (H1, canonical, JSON-LD, liens, sitemap)
```

Le build doit rester vert avec uniquement vos deux fichiers. Si le hub ou le menu doit changer, le signaler dans votre rapport : ne pas le modifier vous-même. Commits conventionnels en français sur votre branche ; pas de push ni de PR sauf demande.

## 8. Spécificités de l'espace Indépendants

- **Vocabulaire** : distinguer toujours TNS (artisan, commerçant, micro-entrepreneur, gérant majoritaire de SARL/EURL), dirigeant assimilé salarié (président de SASU/SAS) et conjoint collaborateur. Ne jamais écrire « indépendant » comme s'il n'y avait qu'un régime.
- **Qui gère quoi** : les sources divergent sur l'organisme qui gère la retraite des indépendants (Sécurité sociale des indépendants, Urssaf, Assurance retraite, Cnav). Ne rien affirmer sans fiche officielle datée (service-public.gouv.fr, urssaf.fr, lassuranceretraite.fr, Légifrance). Voir `docs/seo-independants.md` (pièges factuels).
- **Plafond d'épargne retraite des TNS, seuils de trimestres, assiettes** : valeurs contradictoires sur le web ; n'afficher que la valeur officielle de l'année, avec l'année.
- **Madelin** : fermé aux nouvelles souscriptions depuis le 1er octobre 2020. Valeurs communes aux libéraux (fermeture, frais de transfert) : importer le bloc `PL_S11` de `hypotheses-pl.js`, ne pas les recopier.
- **Cannibalisation** : de nombreux sujets existent déjà dans l'espace libéraux (`/professions-liberales/…`) et dans les guides généraux (`/guide/retraite-independants-per-ou-madelin`…). Angle = statut d'indépendant ; renvoyer vers l'existant au lieu de dupliquer. Un lien vers l'espace libéraux se met en dur seulement vers un chemin vérifié dans `src/routes.jsx`/registre PL, ou via `<LienPL>` de `components/PL.jsx`.
- **Pas d'avis, pas de rendement** : aucun taux futur présenté comme acquis ; exemples chiffrés illustratifs avec hypothèses affichées.

## 9. Règles de coordination (une branche commune, plusieurs sessions en parallèle)

- Toutes les sessions travaillent sur la branche commune `ind-fondations` dans le checkout partagé. **Ne créer aucune branche**, ne pas stasher, ne pas reset, ne pas changer de branche.
- N'écrire que ses 2 fichiers de page, son bloc `IND_Snn` dans `hypotheses-ind.js` (édition ciblée : ne toucher aucune autre ligne) et `docs/a-verifier-ind-<n>.md`.
- **Commit avec pathspec uniquement** : `git -c safe.directory=$PWD add <ses fichiers>` puis `git -c safe.directory=$PWD commit -m "…" -- <ses fichiers>`. Jamais `git add -A` ni `git commit -a`. En cas d'échec dû à un verrou (`index.lock`), attendre quelques secondes et réessayer.
- **Un seul build à la fin** (`npm run build` + `node scripts/audit-dist.mjs`) ; pendant la rédaction, utiliser `npx vitest run --exclude '.claude/**' --exclude 'node_modules/**' src/lib/ind.test.jsx`. Si le build échoue à cause du fichier d'une autre session, le signaler sans le corriger.
- N'achever son tour qu'après le commit. Réponses directes (`<Reponse>`) de 40 à 60 mots, comptées.
- Ne jamais modifier la config git globale. Pas de push, pas de PR.
- Les fichiers partagés restent interdits (voir section 1) ; un besoin de changement (hub, menu, plan) se signale dans le rapport.
