# Big 5 appliqués à la retraite par capitalisation — recherche et décisions (décembre 2026)

Cadre : approche « They Ask You Answer / Endless Customers » (coûts, problèmes, comparatifs, avis, meilleurs) appliquée à la retraite par capitalisation. Objectif : répondre sans détour aux questions d'avant-action, être n° 1 sur Google et citable par les IA.

## Méthode et limites des signaux

- **Autocomplétion Google FR** (suggestqueries, `hl=fr`, `gl=fr`) relevée le 1er décembre 2026 sur 90 graines ; sortie brute conservée dans les notes de session (`kw-big5-1.txt`, `kw-big5-2.txt`). Google ne fournit aucun volume : la colonne « signal » ne cite que des suggestions réellement observées. **Aucun volume n'est inventé.**
- **Non récupérés** : « Autres questions posées » et SERP (nécessitent un navigateur connecté), Google Search Console (extension non connectée pour cette session ; les 362 requêtes GSC de la vague 3 restent la dernière lecture disponible, cf. `seo-mots-cles-vague3.md`). La recherche a aussi montré que certaines graines très naturelles (« combien coûte une retraite par capitalisation », « krach avant la retraite », « immobilier ou bourse pour la retraite ») ne produisent **aucune** suggestion : la demande y est probablement faible en volume ou portée par des reformulations ; ces pages servent surtout la citation par les IA et les requêtes longues.
- Les graines qui avaient des collisions (« meilleur per », « comment choisir un per » → perceuse, période, etc.) confirment qu'il faut écrire « PER » avec son sens complet (« plan d'épargne retraite ») dès le titre.
- Cannibalisation : contrôlée contre `src/routes.jsx` (126 pages) et contre les 10 pages de la vague 5 (pilier + 9 satellites, branche parallèle). La vague 5 couvre déjà *capitalisation vs répartition*, *risques inflation/krach/longévité*, *combien capitaliser par âge*, *fiscalité* et *plan pas à pas* : ces sujets sont **reliés, non dupliqués**.

## Famille 1 — Coûts / prix

| Requête cible | Intention | Signal observé (autocomplétion) | Page existante la plus proche | Décision | URL |
|---|---|---|---|---|---|
| combien coûte une retraite par capitalisation (frais PER, AV, PEA, SCPI, ETF, conseil) | I/C | « frais per comparatif », « frais de gestion per », « frais assurance vie » (≈ 10 variantes par réseau), « frais pea », « frais scpi », « frais etf » ; « combien coûte un conseiller en gestion de patrimoine » | `combien-coute-un-per`, `combien-coute-une-assurance-vie`, `combien-coute-un-conseiller-en-gestion-de-patrimoine` (une enveloppe chacune) | Nouvelle page de synthèse « coût global du plan », renvois vers les trois | `/guide/combien-coute-une-retraite-par-capitalisation` |
| frais de gestion : effet sur 20 ans | S/I | « frais de gestion assurance vie », « frais de gestion per », « frais de gestion uc » | `pourquoi-votre-assurance-vie-rapporte-peu`, `per-bancaire-frais-gestion-horizon` (contrat par contrat) | Nouvelle page (grille frais × horizon, règle du « point de frais ») | `/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite` |
| combien capitaliser par mois pour X € de rente | S | « retraite par capitalisation combien par mois », « quel capital pour une rente de 1000 euros par mois », « combien mettre de côté par mois pour la retraite » | `combien-epargner-par-mois-pour-la-retraite-selon-age`, `capital-necessaire-completer-pension-retraite-65-ans` + page vague 5 « combien capitaliser selon l'âge et le revenu » | **Pas de nouvelle page** (cannibalisation certaine) ; renvois depuis les pages Big 5 | — |
| coût d'un conseiller en gestion de patrimoine | I | « combien coûte un conseiller en gestion de patrimoine » | `combien-coute-un-conseiller-en-gestion-de-patrimoine` | **Page existante conservée** ; reliée depuis la page de coût global | `/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine` |

## Famille 2 — Problèmes / limites

| Requête cible | Intention | Signal observé | Page existante la plus proche | Décision | URL |
|---|---|---|---|---|---|
| inconvénients de la retraite par capitalisation | I | « retraite par capitalisation inconvénients », « …avantages et inconvénients », « …risques » ; « plan épargne retraite inconvénients » | `risques-assurance-vie`, `inconvenients-du-pea`, `faut-il-ouvrir-un-per` (une enveloppe) + vague 5 « risques inflation, krach, longévité » | Nouvelle page centrée sur l'épargnant (risque porté, atténuation, limites) | `/guide/inconvenients-retraite-par-capitalisation` |
| les erreurs qui ruinent un plan de capitalisation | I | « erreurs plan épargne retraite », « retraite erreurs à éviter », « erreur … assurance vie » | `cinq-erreurs-investissement-locatif-retraite` (immobilier seul), `ordre-de-decaissement-retraite` | Nouvelle page « 7 erreurs » chiffrées | `/guide/sept-erreurs-plan-capitalisation-retraite` |
| krach juste avant la retraite | I/S | « que faire en cas de krach boursier / financier » ; « krach bourse retraite » sans suggestion | `gestion-pilotee-ou-gestion-libre`, `ordre-de-decaissement-retraite`, `combien-retirer-par-mois-capital-retraite` | Nouvelle page (risque de séquence chiffré, parades) | `/guide/krach-avant-la-retraite-que-faire` |
| inflation et longévité en capitalisation | I | « inflation retraite 2026 / 2027 », « retraite longévité » | vague 5 « risques inflation, krach, longévité » + `inconvenients-rente-viagere` | **Pas de nouvelle page** (déjà couvert par la vague 5) ; traité en section dans la page « inconvénients » | — |

## Famille 3 — Comparatifs « X vs Y »

| Requête cible | Intention | Signal observé | Page existante la plus proche | Décision | URL |
|---|---|---|---|---|---|
| capitalisation vs répartition : tableau complet | C | « capitalisation vs répartition », « retraite par capitalisation vs répartition », « capitalisation ou répartition » | vague 5 `capitalisation-ou-repartition-differences-risques` | **Pas de nouvelle page** (la vague 5 la couvre) ; lien depuis les pages de la vague 6 au merge | — |
| PER vs assurance-vie vs PEA vs SCPI pour capitaliser | C | « per vs assurance vie vs pea » (+ 9 variantes « per vs assurance vie »), « per assurance vie ou pea », « scpi ou assurance vie », « scpi pea ou assurance vie » | `per-vs-assurance-vie-retraite`, `pea-ou-per-pour-la-retraite`, `pea-ou-assurance-vie` (duels deux à deux), `meilleure-enveloppe-retraite` | Nouvelle page « matrice de décision à quatre » (duels renvoyés vers l'existant) | `/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision` |
| capitalisation individuelle vs collective vs fonds de pension | C/I | « fonds de pension france », « liste fonds de pension france », « fonds de retraite france » (≈ 6 variantes) | `retraite-fonctionnaires-completer`, `debloquer-pee-perco-depart-retraite` (angles partiels) | Nouvelle page | `/guide/capitalisation-individuelle-collective-fonds-de-pension` |
| ETF vs fonds actifs vs fonds euros | C | « etf ou assurance vie », « fonds euros ou unités de compte », « etf inconvénients » | `etf-ou-fonds-actifs`, `assurance-vie-fonds-euros-ou-uc-a-55-ans` | **Page existante conservée** ; classes comparées dans la page « avis fonds euros / ETF / SCPI » | `/guide/etf-ou-fonds-actifs` |
| capitaliser avec l'immobilier ou la bourse | C | « immobilier ou bourse » (+ 8 variantes), « scpi ou bourse », « meilleur investissement immobilier ou bourse » | `immobilier-locatif-ou-assurance-vie`, `per-ou-immobilier-locatif`, `scpi-ou-lmnp-pour-completer-sa-retraite` | Nouvelle page (bourse vs immobilier direct vs pierre-papier, à effort égal) | `/guide/capitaliser-immobilier-ou-bourse-retraite` |

## Famille 4 — Avis / revues

| Requête cible | Intention | Signal observé | Page existante la plus proche | Décision | URL |
|---|---|---|---|---|---|
| avis PER retraite | C/I | « avis per retraite », « per avis », « avis per forum », « plan épargne retraite avis » ; **beaucoup de suggestions portent sur des marques nommées** | `quel-est-le-meilleur-per` (refus de classement) | Revue **de l'enveloppe** (grille de notation, méthode, limites) ; **aucun produit ni marque nommé**, aucun avis client | `/guide/avis-per-retraite-ce-que-disent-les-chiffres` |
| avis assurance-vie retraite | C/I | « assurance vie avis », « assurance vie avis forum », « assurance vie avis consommateur » ; suggestions de marques écartées | `risques-assurance-vie`, `meilleure-assurance-vie-retraite` | Revue de l'enveloppe, même grille | `/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres` |
| avis fonds euros / ETF monde / SCPI | C/I | « fonds euros avis », « etf monde avis », « scpi avis », « scpi avis 2026 » ; suggestions de marques écartées | `etf-ou-fonds-actifs`, `scpi-preparer-sa-retraite` | Revue de trois **classes d'actifs**, même grille | `/guide/avis-fonds-euros-etf-monde-scpi-retraite` |

Règle éditoriale (conformité AMF/CIF) : la majorité des suggestions d'« avis » portent sur des produits ou sociétés nommés. Nous ne les traitons pas : pas de méthode vérifiable sur un produit nommé sans données de satisfaction auditées, risque de comparaison trompeuse et de conflit d'intérêts. La valeur ajoutée est la **méthode** (pourquoi les avis en ligne sont peu fiables, quels critères mesurer), appliquée à des classes.

## Famille 5 — Meilleurs / classements

| Requête cible | Intention | Signal observé | Page existante la plus proche | Décision | URL |
|---|---|---|---|---|---|
| meilleur placement retraite (selon son profil) | C | « meilleur placement retraite » (+ 9 variantes dont « 2026 », « fonctionnaire »), « meilleur investissement pour la retraite », « quel placement pour la retraite » | `meilleure-enveloppe-retraite` (par enveloppe) | Nouvelle page **par profil**, sans produit nommé | `/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil` |
| comment choisir un PER / une assurance-vie / un courtier PEA / une SCPI | C/A | « comment choisir une assurance vie », « comment choisir une scpi », « meilleur courtier pea » (+ 9 variantes) | `quel-est-le-meilleur-per`, `meilleure-assurance-vie-retraite`, `pea-banque-ou-courtier`, `comment-choisir-une-scpi-checklist` | Nouvelle page : **grille de notation unifiée** (critères, pondération, seuils), pas de classement | `/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation` |
| classement de produits nommés (« meilleur per 2026 », « meilleur courtier pea 2026 ») | C | suggestions observées | — | **Écarté volontairement** : conformité (classement de produits/sociétés nommés sans méthode auditable) | — |

## Synthèse : 13 pages créées

| Famille | Requête principale | URL |
|---|---|---|
| Coûts | combien coûte une retraite par capitalisation | `/guide/combien-coute-une-retraite-par-capitalisation` |
| Coûts | frais de gestion effet sur 20 ans | `/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite` |
| Problèmes | 7 erreurs plan de capitalisation | `/guide/sept-erreurs-plan-capitalisation-retraite` |
| Problèmes | inconvénients retraite par capitalisation | `/guide/inconvenients-retraite-par-capitalisation` |
| Problèmes | krach avant la retraite | `/guide/krach-avant-la-retraite-que-faire` |
| Comparatifs | PER vs assurance-vie vs PEA vs SCPI | `/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision` |
| Comparatifs | capitalisation individuelle / collective / fonds de pension | `/guide/capitalisation-individuelle-collective-fonds-de-pension` |
| Comparatifs | immobilier ou bourse | `/guide/capitaliser-immobilier-ou-bourse-retraite` |
| Avis | avis PER | `/guide/avis-per-retraite-ce-que-disent-les-chiffres` |
| Avis | avis assurance-vie | `/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres` |
| Avis | avis fonds euros / ETF monde / SCPI | `/guide/avis-fonds-euros-etf-monde-scpi-retraite` |
| Meilleurs | meilleures façons selon le profil | `/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil` |
| Meilleurs | grille de choix PER / AV / courtier PEA / SCPI | `/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation` |

## Liens tolérés non résolus sur cette branche

Les pages posent des liens vers `/guide/retraite-par-capitalisation-guide-complet` (pilier, vague 5) et `/retraite-par-capitalisation` (hub, vague 6 F), qui n'existent pas encore ici. Le contrôle de liens les tolère explicitement (et eux seuls).

## Mise en œuvre technique (pour la fusion)

- Composants : `src/components/Big5.jsx` (+ `src/styles-big5.css`), mêmes noms et mêmes classes que `Contenu.jsx` de la vague 5. Après fusion, on peut substituer l'import `Big5.jsx` → `Contenu.jsx` (seuls `DatesPage` et `ArticleJsonLd` n'existent que dans `Big5.jsx`).
- JSON-LD Article + FAQPage rendu dans le corps de la page (`ArticleJsonLd`) : aucune modification de `scripts/prerender.mjs`. Les routes Big 5 **ne déclarent donc ni `datePublished` ni `faq`** dans `routes.jsx`, pour éviter un doublon JSON-LD quand le prerender de la vague 5 sera fusionné.
- Calculs : `src/lib/big5-calculs.js` (testé) ; sources : `src/lib/big5-sources.js` (URL testées HTTP 200).
