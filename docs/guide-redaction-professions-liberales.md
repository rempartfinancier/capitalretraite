# Guide de rédaction — espace « Professions libérales »

À lire avant d'écrire. Plan : `docs/plan-professions-liberales.md`. Mots-clés : `docs/seo-professions-liberales.md`.

## 1. Ce que vous créez (et rien d'autre)

| Fichier | Rôle |
|---|---|
| `src/pages/pl/<Composant>.jsx` | le composant (nom imposé par le plan) |
| `src/pages/pl/<Composant>.meta.js` | métadonnées lues automatiquement |
| `src/components/hypotheses-pl.js` | uniquement **votre** bloc `PL_Snn` |
| `docs/a-verifier-pl-<n>.md` | points à relire (jamais dans le texte rendu) |

**Interdit d'éditer** : `routes.jsx`, `App.jsx`, `Layout.jsx`, `Guides.jsx`, `public/sitemap.xml`, `public/llms.txt`, `hypotheses.js`, `pl-plan.js`, `pl-registry.js`, la page hub. Routes, prérendu, JSON-LD (Article, FAQPage, fil d'Ariane), sitemap, llms.txt, page Guides, hub et menu sont alimentés par vos deux fichiers.

## 2. Gabarit de la meta (`<Composant>.meta.js`)

```js
export default {
  path: "/professions-liberales/<slug du plan>",
  type: "guide", // 'guide' | 'offre' | 'comparatif' (celui du plan)
  title: "…",        // ≤ 65 caractères, unique sur le site
  description: "…",  // 110 à 160 caractères, unique sur le site
  h1: "…",           // optionnel ; sinon title
  label: "…",        // libellé court (listes, fil d'Ariane)
  resume: "…",       // 1 phrase pour le hub, Guides, llms.txt (sinon description)
  datePublished: "2026-12-05",
  faq: [{ q: "…", a: "…" } /* ≥ 6, réponses factuelles */],
};
```

## 3. Gabarit du composant (à copier)

```jsx
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros, pct } from "../../components/hypotheses.js";
import { PL_S01 as C } from "../../components/hypotheses-pl.js"; // VOTRE numéro de session
import meta from "./GuideMedecins.meta.js";

export default function GuideMedecins() {
  return (
    <>
      <EnTetePL h1={meta.h1 || meta.title} sub="Chapeau de 1 à 2 phrases." />
      <section className="section">
        <div className="container prose">
          <EnBref>réponse condensée en 2 à 3 phrases, chiffres sourcés et datés.</EnBref>
          <Sommaire items={[["q1", "Première question ?"], ["faq", "Questions fréquentes"], ["sources", "Sources"]]} />

          <Definition terme="Terme clé">Définition autonome et citable, en une phrase.</Definition>

          <h2 id="q1">Première question posée par le lecteur ?</h2>
          <Reponse>Réponse directe de 40 à 60 mots exactement dans cette fourchette, autonome, sans « comme vu plus haut ». Elle répond à la question du H2 et peut être citée seule par un moteur de réponse. Elle reste factuelle et nuancée.</Reponse>
          <p>Développement, tableaux (<code>Tableau</code>), exemples chiffrés illustratifs (hypothèses affichées).</p>

          <p>Voir aussi : <LienPL slug="per-madelin-liberaux" /> — rendu en texte tant que la cible n'existe pas.</p>

          <ARetenir points={["Point 1", "Point 2", "Point 3"]} />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources sources={[{ label: "Caisse — page officielle", url: "https://…" }]} consultees="décembre 2026" />
          <LiensPL
            slugs={["per-madelin-liberaux" /* … les liens du plan */]}
            autres={[["/simulateur-retraite", "Simulateur retraite"], ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"]]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
```

Composants réutilisables : `src/components/Contenu.jsx` (EnBref, Sommaire, Reponse, Definition, ARetenir, PourQui, Tableau, FaqSection, Sources, LiensConnexes, ConventionCalcul), `src/components/Big5.jsx` (blocs des guides Big 5, voir son en-tête), `src/components/PL.jsx` (EnTetePL, LienPL, LiensPL, EncadreConformitePL), `Layout.jsx` (AuthorBox, RiskNotice, CtaBanner). **Pages d'offre** : partir de `src/pages/AccompagnementCapitalisation.jsx` (étapes, livrables, FAQ, CTA bilan).

Exigences GEO/SEO (testées) : un seul H1 ; ≥ 5 réponses directes de 40 à 60 mots sous H2 formulés en question ; FAQ ≥ 6 questions (la même source `meta.faq` alimente le HTML et le JSON-LD) ; définitions citables ; sources officielles datées ; encadré de conformité ; date de publication.

## 4. Chiffres

- Aucun chiffre en dur dans un composant. Valeur déjà dans `hypotheses.js` (PASS, plafonds PER, fiscalité, `euros`, `pct`) : l'**importer**, ne pas la recopier.
- Valeur propre à votre contenu : dans votre bloc `PL_Snn` de `hypotheses-pl.js` (un bloc par session, aucun autre bloc touché), avec unité, source officielle et date de consultation en commentaire.
- Pas de source officielle vérifiée → pas de chiffre publié. Mettre la question dans `docs/a-verifier-pl-<n>.md`. Les chiffres trouvés sur des blogs ou comparateurs ne sont pas des sources.
- Les caisses publient des barèmes par année : afficher l'année concernée.

## 5. Conformité AMF (éditeur EXP Capital, ORIAS 25005915, jamais présenté comme CIF)

Obligatoire : ton factuel et pédagogique ; risques énoncés (perte en capital, blocage, fiscalité de sortie, frais) ; contreparties de chaque solution ; hypothèses affichées pour tout exemple chiffré ; mention que ce n'est pas un conseil personnalisé ; liens partenaires ou rémunérations signalés ; sources datées.

**Interdits** :
- promesse ou suggestion de rendement, « garanti », « sans risque », taux futurs présentés comme acquis ;
- conseil personnalisé (« vous devriez… », « la meilleure solution pour vous ») : écrire « selon la situation… » ;
- superlatif non prouvé (« n°1 », « le meilleur », « seul »), témoignage ou avis inventé, nom de client ;
- chiffre non sourcé, périmé ou sans année ;
- texte « À VÉRIFIER », « TODO » ou placeholder visible (les points à relire vont dans `docs/a-verifier-pl-<n>.md`) ;
- affirmation juridique ou fiscale sans référence (article, fiche officielle) ;
- dénigrer une caisse ou un concurrent ; présenter le Madelin comme encore souscriptible (fermé aux nouvelles souscriptions depuis le 1er octobre 2020).

## 6. Maillage

- Liens obligatoires = colonne « Doit relier » du plan, via `<LienPL slug>` ou `<LiensPL slugs>` (jamais `/professions-liberales/…` écrit en dur : le test le refuse). Un lien vers un contenu pas encore livré s'affiche en texte simple et devient un lien automatiquement.
- Chaque page relie le hub `/professions-liberales` (automatique dans `<LiensPL>`) et au moins 2 pages existantes du site (simulateur, bilan, guides PER/assurance-vie/cumul/rachat de trimestres…). Vérifier que le chemin existe dans `src/routes.jsx`.
- Liens existants en dur : `<Link to="/…">` ou `href="/…"`, chemin exact, sans slash final.

## 7. Vérifications avant de livrer

```bash
npx vitest run --exclude '.claude/**'   # plan, meta, FAQ, H1, réponses 40-60 mots, liens
npm run build && node scripts/audit-dist.mjs   # SSG + audit HTML (H1, canonical, JSON-LD, liens, sitemap)
```

Le build doit rester vert avec uniquement vos deux fichiers. Si le hub ou le menu doit changer, le signaler dans votre rapport : ne pas le modifier vous-même. Commits conventionnels en français sur votre branche ; pas de push ni de PR sauf demande.

## 8. Pages témoins

`GuideTemoin` et `OffreTemoin` (non indexées) prouvent la chaîne. Elles se suppriment (les 2 fichiers de chacune) quand le premier vrai guide et la première vraie offre sont fusionnés ; la session 23 de consolidation s'en charge.
