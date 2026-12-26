# Guide de rédaction — espace « Salariés »

À lire avant d'écrire. Plan : `docs/plan-salaries.md`. Mots-clés : `docs/seo-salaries.md`.

## 1. Ce que vous créez (et rien d'autre)

| Fichier | Rôle |
|---|---|
| `src/pages/sal/<Composant>.jsx` | le composant (nom imposé par le plan) |
| `src/pages/sal/<Composant>.meta.js` | métadonnées lues automatiquement |
| `src/components/hypotheses-sal.js` | uniquement **votre** bloc `SAL_Snn` |
| `docs/a-verifier-sal-<n>.md` | points à relire (jamais dans le texte rendu) |

**Interdit d'éditer** : `routes.jsx`, `App.jsx`, `Layout.jsx`, `Guides.jsx`, `public/sitemap.xml`, `public/llms.txt`, `hypotheses.js`, `sal-plan.js`, `sal-registry.js`, la page hub. Routes, prérendu, JSON-LD (Article, FAQPage, fil d'Ariane), sitemap, llms.txt, page Guides, hub et menu sont alimentés par vos deux fichiers.

## 2. Gabarit de la meta (`<Composant>.meta.js`)

```js
export default {
  path: "/salaries/<slug du plan>",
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
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { euros, pct } from "../../components/hypotheses.js";
import { SAL_S01 as C } from "../../components/hypotheses-sal.js"; // VOTRE numéro de session
import meta from "./GuideCadres.meta.js";

export default function GuideCadres() {
  return (
    <>
      <EnTeteSal h1={meta.h1 || meta.title} sub="Chapeau de 1 à 2 phrases." />
      <section className="section">
        <div className="container prose">
          <EnBref>réponse condensée en 2 à 3 phrases, chiffres sourcés et datés.</EnBref>
          <Sommaire items={[["q1", "Première question ?"], ["faq", "Questions fréquentes"], ["sources", "Sources"]]} />

          <Definition terme="Terme clé">Définition autonome et citable, en une phrase.</Definition>

          <h2 id="q1">Première question posée par le lecteur ?</h2>
          <Reponse>Réponse directe de 40 à 60 mots exactement dans cette fourchette, autonome, sans « comme vu plus haut ». Elle répond à la question du H2 et peut être citée seule par un moteur de réponse. Elle reste factuelle et nuancée.</Reponse>
          <p>Développement, tableaux (<code>Tableau</code>), exemples chiffrés illustratifs (hypothèses affichées).</p>

          <p>Voir aussi : <LienSal slug="per-madelin-tns-salaries" /> — rendu en texte tant que la cible n'existe pas.</p>

          <ARetenir points={["Point 1", "Point 2", "Point 3"]} />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources sources={[{ label: "Caisse — page officielle", url: "https://…" }]} consultees="décembre 2026" />
          <LiensSal
            slugs={["per-madelin-tns-salaries" /* … les liens du plan */]}
            autres={[["/simulateur-retraite", "Simulateur retraite"], ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"]]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
```

Composants réutilisables : `src/components/Contenu.jsx` (EnBref, Sommaire, Reponse, Definition, ARetenir, PourQui, Tableau, FaqSection, Sources, LiensConnexes, ConventionCalcul), `src/components/Big5.jsx` (blocs des guides Big 5, voir son en-tête), `src/components/Sal.jsx` (EnTeteSal, LienSal, LiensSal, EncadreConformiteSal), `Layout.jsx` (AuthorBox, RiskNotice, CtaBanner). **Pages d'offre** : partir de `src/pages/AccompagnementCapitalisation.jsx` (étapes, livrables, FAQ, CTA bilan).

Exigences GEO/SEO (testées) : un seul H1 ; ≥ 5 réponses directes de 40 à 60 mots sous H2 formulés en question ; FAQ ≥ 6 questions (la même source `meta.faq` alimente le HTML et le JSON-LD) ; définitions citables ; sources officielles datées ; encadré de conformité ; date de publication.

## 4. Chiffres

- Aucun chiffre en dur dans un composant. Valeur déjà dans `hypotheses.js` (PASS, plafonds PER, fiscalité, `euros`, `pct`) : l'**importer**, ne pas la recopier.
- Valeur propre à votre contenu : dans votre bloc `SAL_Snn` de `hypotheses-sal.js` (un bloc par session, aucun autre bloc touché), avec unité, source officielle et date de consultation en commentaire.
- Pas de source officielle vérifiée → pas de chiffre publié. Mettre la question dans `docs/a-verifier-sal-<n>.md`. Les chiffres trouvés sur des blogs ou comparateurs ne sont pas des sources.
- Les régimes et organismes publient des barèmes par année : afficher l'année concernée.

## 5. Conformité AMF (éditeur EXP Capital, ORIAS 25005915, jamais présenté comme CIF)

Obligatoire : ton factuel et pédagogique ; risques énoncés (perte en capital, blocage, fiscalité de sortie, frais) ; contreparties de chaque solution ; hypothèses affichées pour tout exemple chiffré ; mention que ce n'est pas un conseil personnalisé ; liens partenaires ou rémunérations signalés ; sources datées.

**Interdits** :
- promesse ou suggestion de rendement, « garanti », « sans risque », taux futurs présentés comme acquis ;
- conseil personnalisé (« vous devriez… », « la meilleure solution pour vous ») : écrire « selon la situation… » ;
- superlatif non prouvé (« n°1 », « le meilleur », « seul »), témoignage ou avis inventé, nom de client ;
- chiffre non sourcé, périmé ou sans année ;
- texte « À VÉRIFIER », « TODO » ou placeholder visible (les points à relire vont dans `docs/a-verifier-sal-<n>.md`) ;
- affirmation juridique ou fiscale sans référence (article, fiche officielle) ;
- dénigrer un organisme ou un concurrent ; présenter le Madelin comme encore souscriptible (fermé aux nouvelles souscriptions depuis le 1er octobre 2020).

## 6. Maillage

- Liens obligatoires = colonne « Doit relier » du plan, via `<LienSal slug>` ou `<LiensSal slugs>` (jamais `/salaries/…` écrit en dur : le test le refuse). Un lien vers un contenu pas encore livré s'affiche en texte simple et devient un lien automatiquement.
- Chaque page relie le hub `/salaries` (automatique dans `<LiensSal>`) et au moins 2 pages existantes du site (simulateur, bilan, guides PER/assurance-vie/cumul/rachat de trimestres…). Vérifier que le chemin existe dans `src/routes.jsx`.
- Liens existants en dur : `<Link to="/…">` ou `href="/…"`, chemin exact, sans slash final.

## 7. Vérifications avant de livrer

```bash
npx vitest run --exclude '.claude/**' --exclude 'node_modules/**'   # plan, meta, FAQ, H1, réponses 40-60 mots, liens
npm run build && node scripts/audit-dist.mjs   # SSG + audit HTML (H1, canonical, JSON-LD, liens, sitemap)
```

Le build doit rester vert avec uniquement vos deux fichiers. Si le hub ou le menu doit changer, le signaler dans votre rapport : ne pas le modifier vous-même. Commits conventionnels en français sur votre branche ; pas de push ni de PR sauf demande.

## 8. Spécificités de l'espace Salariés

- **Vocabulaire** : distinguer toujours cadre, non-cadre, cadre dirigeant (salarié) et dirigeant mandataire social assimilé salarié (renvoyer vers `/independants/dirigeant-assimile-salarie-retraite`). Ne pas écrire « salarié » comme s'il n'y avait qu'une situation : CDI, CDD, intérim, temps partiel, multi-employeurs ont des effets différents sur les trimestres.
- **Régimes** : retraite de base = régime général (Assurance retraite, Cnav) ; complémentaire = Agirc-Arrco (points, valeur d'achat et de service fixées chaque année par les partenaires sociaux). Fusion Agirc/Arrco au 1er janvier 2019 ; points de tranche C acquis avant 2016 : règles propres, à vérifier sur agirc-arrco.fr (les sources divergent, certaines affirment à tort que la tranche C n'existe plus). Ne rien affirmer sans fiche officielle datée.
- **Âge légal et durée d'assurance** : la réforme de 2023 est suspendue par la LFSS pour 2026 (gel de l'âge légal jusqu'au 1er janvier 2028, selon les sources vues), mais les sources de presse divergent sur les générations concernées. N'afficher que les valeurs des textes ou fiches officiels (Légifrance, Service-public, Assurance retraite), génération par génération, avec la date de la source ; sinon `docs/a-verifier-sal-<n>.md`.
- **Épargne salariale et PER** : plafond d'abondement, plafond de déduction du PER, PASS : valeurs officielles de l'année, avec l'année (les sources vues donnent des montants différents pour le plancher de déduction : 10 % du PASS de l'année N-1 ou N, à vérifier sur Service-public/BOFiP). Importer PASS et plafonds de `hypotheses.js` plutôt que les recopier. Le PER collectif (ex-PERCO) est la seule forme de PER pouvant recevoir directement l'abondement ; transfert d'un PER collectif : l'abondement futur de l'employeur peut être perdu, à nuancer par la source. Article 83 : contrat antérieur au 1er octobre 2020 pouvant subsister ou être transformé en PER d'entreprise obligatoire ; sortie en rente par principe, déblocages anticipés limités.
- **Madelin** : réservé aux TNS ; ne concerne pas les salariés. En parler seulement pour renvoyer (transfert d'un ancien contrat) vers `/independants/per-madelin-tns-independants`.
- **Fonctionnaires** : régime distinct, déjà traité (`/guide/retraite-fonctionnaires-completer`, `/guide/retraite-cadre-ou-fonctionnaire-comparaison`, `/guide/capitalisation-retraite-fonctionnaires-independants-cadres`). Renvoyer, ne pas dupliquer. Même règle pour les expatriés et frontaliers (`/guide/retraite-a-l-etranger-pension-impot-demarches`, `/guide/retraite-frontalier-demande-pensions-plusieurs-pays`).
- **Cannibalisation** : de nombreux sujets existent déjà dans les guides généraux (`/guide/preparer-sa-retraite-a-40-ans`, `/guide/surcote-decote-retraite`, `/guide/cumul-emploi-retraite-comment-ca-marche`, `/guide/combien-coute-rachat-trimestres-retraite`, `/guide/debloquer-pee-perco-depart-retraite`…). Angle = situation du salarié ; renvoyer vers l'existant au lieu de dupliquer. Voir `docs/seo-salaries.md` section 5.
- **Pas d'avis, pas de rendement** : aucun taux futur présenté comme acquis ; exemples chiffrés illustratifs avec hypothèses affichées. Aucune promesse de pension : la pension dépend de la carrière, des salaires et de l'âge de départ.
- **Liens vers les autres espaces** : un lien vers `/professions-liberales/…` ou `/independants/…` se met en dur seulement vers un chemin vérifié (`src/routes.jsx`, registres PL/IND), ou via `<LienPL>` (`components/PL.jsx`) / `<LienInd>` (`components/Ind.jsx`).

## 9. Règles de coordination (une branche commune, plusieurs sessions en parallèle)

- Toutes les sessions travaillent sur la branche commune `sal-fondations` dans le checkout partagé. **Ne créer aucune branche**, ne pas stasher, ne pas reset, ne pas changer de branche.
- N'écrire que ses 2 fichiers de page, son bloc `SAL_Snn` dans `hypotheses-sal.js` (édition ciblée : ne toucher aucune autre ligne) et `docs/a-verifier-sal-<n>.md`.
- **Commit avec pathspec uniquement** : `git -c safe.directory=$PWD add <ses fichiers>` puis `git -c safe.directory=$PWD commit -m "…" -- <ses fichiers>`. Jamais `git add -A` ni `git commit -a`. En cas d'échec dû à un verrou (`index.lock`), attendre quelques secondes et réessayer.
- **Un seul build à la fin** (`npm run build` + `node scripts/audit-dist.mjs`) ; pendant la rédaction, utiliser `npx vitest run --exclude '.claude/**' --exclude 'node_modules/**' src/lib/sal.test.jsx`. Si le build échoue à cause du fichier d'une autre session, le signaler sans le corriger.
- N'achever son tour qu'après le commit. Réponses directes (`<Reponse>`) de 40 à 60 mots, comptées.
- Ne jamais modifier la config git globale. Pas de push, pas de PR.
- Les fichiers partagés restent interdits (voir section 1) ; un besoin de changement (hub, menu, plan) se signale dans le rapport.
