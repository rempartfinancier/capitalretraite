# Refonte « référence de la retraite par capitalisation » — plan (1er décembre 2026)

Positionnement unique : **capitalretraite.com aide à comprendre, comparer puis construire une retraite par
capitalisation, pour compléter la dépendance à la répartition.** Ton factuel (site d'un CIF), pas de discours
politique, pas d'alarmisme, pas de promesse de rendement, risques en clair.

Parcours en 3 étapes, repris partout : **Comprendre → Comparer → Agir**.

## Audit de l'existant (base `main`, 126 pages)

| Élément | État avant | Constat |
|---|---|---|
| Promesse accueil (`Home.jsx`) | « Construisez votre capital retraite avec méthode », eyebrow « Conseil retraite sur mesure » | Orientée « conseil », pas de notion de capitalisation ni de répartition ; pas de parcours. |
| Navigation (`Layout.jsx`) | Stratégies · Simulateur · Guides · Contact · Bilan | Pas d'entrée « capitalisation », pas d'offre, pas de méthode. |
| Footer | Identité EXP Capital, mention légale courte, 3 liens | Aucun accès aux briques, à la méthode ni aux dates de mise à jour. |
| `/strategies` + 5 pages | « 5 stratégies pour construire votre capital retraite » | Contenu solide ; manque le cadrage « briques d'une retraite par capitalisation » et le lien vers le hub. |
| `/bilan-retraite` | Lead magnet « bilan 15 min » | Formulaire OK (mesure `generate_lead` **inchangée**) ; manque cadrage capitalisation, inclus/exclu, honnêteté sur la suite. |
| `/guides` | 126 guides classés par enveloppe | À conserver tel quel ; ajout d'un renvoi vers le hub (une ligne). |
| CTA | `CtaBanner` → `/bilan-retraite` ; Cal.com via `/contact` (`CalWidget`, `rempartfinancier/30min`) | Cohérent ; on le réutilise tel quel. |
| Chiffres | `hypotheses.js` (blocs datés, À VÉRIFIER) | Aucun chiffre nouveau dans les pages de la refonte, sauf import de `hypotheses.js`. |
| JSON-LD | Organization (accueil) + BreadcrumbList | Ajout WebSite (accueil), FinancialService sobre (accueil, offre), FAQPage (hub, offre) via `jsonLd` optionnel par route. |
| `llms.txt` | absent | À créer (`public/llms.txt`). |
| `robots.txt` | existant | **Non touché** (vague 5). |

## Ce qui change

1. **Accueil** : H1 « Construire sa retraite par capitalisation, avec méthode » ; sous-titre factuel (compléter la
   répartition, pas la remplacer par un pari) ; parcours en 3 étapes ; entrées : guide complet capitalisation
   (URL pilier vague 5), hub, comparatifs, stratégies par enveloppe, simulateur, bilan ; bloc « preuves de
   confiance » (éditeur, ORIAS, méthode, dates de mise à jour, mentions) ; articles phares conservés ; lead magnet
   conservé.
2. **Navigation** : Capitalisation (hub) · Stratégies · Simulateur · Guides · Notre méthode · Contact · Bilan.
3. **Footer** : colonnes « Comprendre / Comparer / Agir », méthode, pour qui / pour qui pas, date de mise à jour du
   site, mentions réglementaires conservées.
4. **Hub `/retraite-par-capitalisation`** : étapes de la décision (comprendre, mesurer, choisir les briques,
   mettre en place, décaisser, protéger/transmettre) × profils (cadre, fonctionnaire, indépendant, couple,
   30-40 ans, 50-60 ans) ; liens vers les guides des vagues 1-4 (tous reliés au moins une fois, test automatisé).
5. **Stratégies** : bandeau « brique n° X d'une retraite par capitalisation » en tête des 5 pages + renvoi hub ;
   `/strategies` reformulé (H1, intro, rôle de chaque brique). Aucun contenu supprimé, aucune URL modifiée.
6. **Pages d'offre (4 nouvelles + 1 reformulée)** :
   - `/bilan-retraite` reformulé (« Bilan retraite capitalisation ») ;
   - `/accompagnement-retraite-capitalisation` (étapes, livrables, inclus/exclu, durée/tarifs = À COMPLÉTER) ;
   - `/comment-nous-travaillons` (méthode, indépendance, rémunération, conflits d'intérêts) ;
   - `/pour-qui-retraite-capitalisation` (pour qui / pour qui pas) ;
   - (hub et accueil complètent l'ensemble.)
7. **SEO technique** : titles ≤ 65, descriptions 110-160, H1 unique, canonical, JSON-LD par route, sitemap,
   `llms.txt`, maillage (hub ↔ stratégies ↔ guides ↔ offre).
8. **Contrôles** : test vitest « refonte » (liens internes des pages créées/modifiées, hub couvrant les guides,
   métadonnées) ; contrôle HTML prérendu (script scratch).

## Ce qui ne bouge pas

- Toutes les URLs existantes (aucune suppression ni renommage, aucune redirection nécessaire).
- Formulaires Brevo et mesure `generate_lead` (Forms.jsx, Contact.jsx, CalWidget.jsx).
- Contenu des 126 guides, `hypotheses.js`, simulateur, grille d'audit AV, mentions légales et confidentialité.
- `robots.txt` (géré par la vague 5).
- Les routes/pages de la vague 5 (pilier + satellites) et de la vague 6 « Big 5 » : on ne les écrit pas, on les relie.

## Dépendances d'intégration

- Pilier vague 5 : `/guide/retraite-par-capitalisation-guide-complet`. Absent de cette branche → lien conservé,
  toléré par le test de liens (constante `URL_TOLEREES`), à retirer de la tolérance après fusion.
- Fichiers partagés (`routes.jsx`, `App.jsx`, `sitemap.xml`, `Guides.jsx`) : ajouts **en fin de liste**
  uniquement, sauf l'entrée `/` et `/strategies` (reformulation de métadonnées existantes).
- À compléter par le propriétaire : voir `docs/offre-a-completer.md`.
