# Journal des cycles — croissance SEO Carnegie

Un cycle dure 14 jours. Ce fichier est la mémoire de la routine : le cycle suivant
part de l'état décrit ici et ne refait pas une recherche déjà faite.

---

## Note opérationnelle : incident de doublon du cycle 001 (résolu)

Le 2026-08-20, trois sessions cloud se sont déclenchées le même jour sur ce trigger
(une manuelle à 16h36 UTC, une manuelle à 19h07 UTC, une programmée le lendemain
21 août à 5h03 UTC) parce que la PR du premier cycle est restée **non mergée**
pendant plusieurs jours : chaque nouvelle session clonait `main`, n'y trouvait pas
encore `journal.md`, et exécutait donc un cycle complet — la garde anti-doublon
(« noop si <12 jours ») ne peut fonctionner que si le journal du cycle précédent est
bien sur `main` au moment du déclenchement suivant. Résultat : deux guides distincts
ont été produits (« relevé de carrière » et « déblocage anticipé du PER », ce dernier
en double via deux sessions différentes). Les trois PR ont été relues manuellement le
2026-08-25 : la PR « relevé de carrière » a été mergée telle quelle, une des deux PR
« déblocage anticipé du PER » a été mergée après y avoir porté à la main trois
nuances juridiques plus précises trouvées dans la version concurrente, et la seconde
a été fermée comme doublon. **Leçon retenue : merger (ou fermer) la PR d'un cycle
avant le déclenchement suivant, pour que la garde anti-doublon fonctionne.**

---

## Cycle 001 — clôturé le 2026-08-20 (guide 1/2 : relevé de carrière)

**Statut : cycle complet côté contenu, partiel côté netlinking (contact reporté, voir ci-dessous).**

### Phase 1 — Bilan
Premier cycle : aucun cycle antérieur, donc aucun bilan à faire.

KPIs **non vérifiables** dans cet environnement : pas de connecteur Search Console,
pas de GA4, pas de connecteur `marketing:ahrefs` autorisé. Aucun chiffre de trafic,
de conversion `generate_lead` ni de backlink n'a été relevé — et aucun n'a été inventé.
Point de départ du suivi : à renseigner manuellement par Alexandre au cycle 002.

### Phase 2 — Recherche & angle
Audit des 47 pages (37 guides + 5 stratégies + home/outils) via `src/routes.jsx` et
`src/pages/Guides.jsx`.

Candidats écartés, avec la raison — **ne pas les reproposer sans lever la raison** :
- « Combien coûte un PEA ? » (comblerait le trou Big 5 « coût » de la catégorie PEA,
  la plus mince du site avec 2 guides) — **écarté : cannibalisation interne**. Le guide
  `/guide/pea-banque-ou-courtier` traite déjà les plafonds loi Pacte, le coût des supports
  et un exemple chiffré 300 €/15 ans. Recouvrement estimé ~70 %.
- « Retraite des cadres : Agirc-Arrco et chute du taux de remplacement » — sujet à forte
  valeur (persona principal, aucune page dédiée alors que fonctionnaires et indépendants
  en ont une), **écarté ce cycle : impossible de sourcer le PASS et la valeur du point
  Agirc-Arrco** faute d'accès sortant aux sources officielles (voir Limites). À reprendre
  dès qu'Alexandre fournit ces valeurs pour `hypotheses.js`.
- « Préfon / PER des fonctionnaires » — **écarté : règle de neutralité** (pas de choix
  nominatif de contrat ou de distributeur sur le site).

**Sujet retenu : le relevé de carrière.** Motif décisif : l'expression « vérifier son
relevé de carrière » apparaît en clair dans au moins 6 guides existants (surcote-décote,
cumul emploi-retraite, combien épargner, PER bancaire, lead magnet) **sans aucune page de
destination**. C'était donc à la fois un trou de contenu et un trou de maillage interne.
Angle Big 5 : « problèmes ». Aucun chiffre nouveau requis — tout vient de
`REGIME_GENERAL` et `ILLUSTRATIF` dans `hypotheses.js`.

### Phase 3 — Production
- Nouveau guide : `/guide/verifier-releve-de-carriere-retraite`
  (`src/pages/GuideVerifierReleveCarriere.jsx`), catégorie **mecanique-retraite**.
- Câblage complet : `routes.jsx`, `App.jsx` (import + Route), `Guides.jsx`,
  `public/sitemap.xml` (priorité 0,7). Build : **52/52 pages** (51 avant), page non vide.
- Maillage sortant (5 liens) : surcote-decote-retraite, combien-coute-rachat-trimestres,
  combien-faut-il-epargner, cumul-emploi-retraite, retraite-fonctionnaires-completer,
  + simulateur-retraite.
- Maillage entrant (2 liens ajoutés à la main) : `GuideSurcoteDecote.jsx` (§ leviers) et
  `GuideCoutRachatTrimestres.jsx` (§ principe du rachat — angle « un trimestre manquant à
  tort se rétablit gratuitement, il ne se rachète pas »).
- Convention retenue : `<a href>` comme les 37 autres guides, **pas** `<Link to>` — ce
  point était encore à trancher à ce moment-là ; il l'a été depuis (voir SKILL.md,
  corrigé le 2026-08-20 après ce cycle).
- Chiffres : uniquement `REGIME_GENERAL.decoteParTrimestre` (1,25 %),
  `decotePlafondTrimestres` (20), `ageTauxPleinAutomatique` (67),
  `rachatTrimestresPlafond` (12) et `ILLUSTRATIF.pensionMensuelleIllustrative` (1 800 €).
  Arithmétique revérifiée sur le HTML prerendu : 23 €/mois, 276 €/an, 90 €/mois pour
  4 trimestres — cohérent.
- Anti-plagiat : les formules signature du corpus sont absentes (grep sur le brouillon).
  **Réserve** : `content-corpus/` est gitignoré et **absent du clone**, le grep de contrôle
  n'a donc pas pu être joué contre le corpus lui-même.

### Positions éditoriales en attente
**Aucune touchée par ce guide.** Le sujet (relevé de carrière, droits du régime général)
n'aborde ni la rente viagère hors PER, ni le mix rente + retraits, ni la nue-propriété de
SCPI. Les trois restent en attente de validation.

---

## Cycle 001 — clôturé le 2026-08-20 (guide 2/2 : déblocage anticipé du PER)

**Branche mergée : `seo-cycle-2026-08-20`.** Produit par une deuxième session du même
jour (voir note d'incident ci-dessus) ; patché manuellement le 2026-08-25 avec trois
nuances juridiques (concubinage exclu du cas décès, chômage = expiration des droits et
non perte d'emploi, liquidation judiciaire distincte d'une sauvegarde/redressement)
issues de la comparaison avec la version concurrente (PR fermée comme doublon).

### Phase 2 — Recherche & angle
Gap identifié : « déblocage anticipé du PER » mentionné en énumération dans 15 pages
(`GuideFautIlOuvrirPer`, `GuideAgeCommencerPer`, `GuideCoutPer`, `StrategiePer`…) mais
sans jamais faire l'objet d'une page dédiée — requête Big 5 « problèmes » à forte
intention (un lecteur qui la tape a un projet immobilier ou un accident de la vie en
cours).

Sujets candidats écartés ce cycle, à reprendre plus tard :
- Transfert d'un PER vers un autre PER (frais, délais) — catégorie PER.
- PER et succession du conjoint survivant — recoupe partiellement l'angle transmission
  déjà couvert par `GuideFautIlOuvrirPer`.
- Épargne salariale et retraite (PEE / abondement) — catégorie absente du site.

### Phase 3 — Production
**Guide publié :** « Déblocage anticipé du PER : les 6 cas, la fiscalité et les pièges »
→ `/guide/deblocage-anticipe-per` (`src/pages/GuideDeblocageAnticipePer.jsx`), catégorie
**per** de `Guides.jsx`, juste après « Fiscalité de sortie du PER ».

Angle retenu : les six cas légaux ne se valent pas fiscalement (cinq accidents de la
vie protégés vs. l'achat de la résidence principale, seul cas coûteux), plus deux
pièges concrets rarement traités — les compartiments C3 jamais débloquables pour un
achat immobilier, et l'effet du retrait sur la tranche marginale de l'année.

Chiffres : exclusivement `FISCALITE.pfuIR`, `FISCALITE.prelevementsSociaux.per` et
`HYPOTHESES_MAJ`. Aucun taux nouveau introduit.

**Maillage interne ajouté :**
- Sortants du nouveau guide : `/guide/faut-il-ouvrir-un-per` (×2),
  `/guide/fiscalite-sortie-per`, `/guide/a-quel-age-commencer-per`,
  `/guide/combien-coute-un-per`, `/strategies/per`,
  `/guide/immobilier-locatif-ou-assurance-vie`, `/guide/per-ou-immobilier-locatif`,
  `/guide/retraite-fonctionnaires-completer`, `/bilan-retraite`.
- Entrants vers le nouveau guide (2) : depuis `GuideFautIlOuvrirPer.jsx`
  (section « besoin des fonds avant la retraite ») et `GuideAgeCommencerPer.jsx`
  (FAQ « le PER est-il bloqué jusqu'à quel âge ? »).
- Sortants réseau : `immobilierpassif.com` et `scpirentable.fr` sur le passage
  « investissement locatif », conformément à la règle anti-cannibalisation — bon exemple
  concret de cette règle appliquée, à réutiliser comme modèle dans les cycles suivants.

**Câblage :** `routes.jsx`, `App.jsx`, `Guides.jsx`, `public/sitemap.xml` (priorité 0.8)
tous mis à jour à la main. `bun run typecheck`, `bun run test` (36 tests) et
`bun run build` passent (53/53 pages après merge avec le guide 1/2 ci-dessus).

### Positions éditoriales en attente
**Aucune touchée par ce guide.**

### Accroc signalé, hors périmètre de ce cycle (à trancher par Alexandre)
Le composant partagé `AuthorBox` (`src/components/Layout.jsx`), affiché sur les 38
guides du site, affiche seulement « Alexandre Pollet — Conseiller en gestion de
patrimoine, EXP Capital. » — **sans** la mention canonique « Conseil en investissements
financiers délivré via Épargne Plurielle, CIF — ORIAS n° 16003696 » pourtant fixée par
le garde-fou du skill. Écart préexistant (le composant n'a pas été créé par cette
routine), non corrigé car modifier un composant partagé impacterait les 38 guides
existants — décision à prendre par Alexandre, hors périmètre d'un ajout de contenu.

---

## Phase 4 — Netlinking (statut commun aux deux guides du cycle 001)

**Aucun contact rédigé ni envoyé — volontaire, deux raisons cumulées :**
1. L'accès réseau sortant vers les domaines tiers est **bloqué** (`EGRESS_BLOCKED`,
   confirmé sur service-public.fr, agirc-arrco.fr, hagnere-patrimoine.fr,
   avenuedesinvestisseurs.fr, carnet-retraite.fr — même symptôme que sur
   reitdividend.com avec le même compte). Impossible de lire 2-3 contenus d'une cible,
   ce qu'exige l'étape 1 de la séquence Carnegie. `WebSearch` fonctionne (titres +
   extraits), pas la lecture de source primaire.
2. Règle « donner avant de demander » : aucune de ces cibles n'a encore été citée dans
   un article Capital Retraite.

Cibles identifiées par les deux sessions (à qualifier par Alexandre avant tout
contact — fusion des deux listes, dédupliquée) :

| Cible | Angle | Statut |
|---|---|---|
| prismo-retraite.fr | Cabinet spécialisé retraite (pas généraliste patrimoine) | **Candidat le plus prometteur**, à vérifier |
| jobpublic.fr | Audience fonctionnaires, contenu RH/statut, pas d'offre patrimoniale | Prometteur, recoupe le guide fonctionnaires |
| emploi-collectivites.fr | Fonction publique territoriale | À qualifier |
| aide-sociale.fr | Vulgarisation droits sociaux/RAFP | À qualifier |
| previssima.fr | Média assurance/prévoyance | Structure éditoriale à vérifier |
| devenir-rentier.fr / investisseurs-heureux.fr | Communauté FIRE francophone | Forum : logique de contribution, pas de demande de lien |
| avenuedesinvestisseurs.fr | Média épargne indépendant, forte notoriété | À qualifier — non lu |
| carnet-retraite.fr | Blog retraite « en autonomie » | À qualifier — non lu |
| epargne-finance-retraite.fr | Guide retraite se présentant comme indépendant | À qualifier — non lu |

Écartés d'emblée comme **concurrents directs sur la conversion** (offre un bilan
patrimonial ou un audit gratuit) : hagnere-patrimoine.fr, auguste-patrimoine.fr, et
plus largement france-epargne.fr / altis-conseil.fr / avnear.fr / laplace-groupe.com /
gps-patrimoine.fr / occitassur.fr / etsa-patrimoine.com (comparateurs de leads retraite
— statut concurrent probable, à confirmer si approché un jour).

## Phase 5 — Preuve sociale (statut commun)
Aucune action possible sans données : pas d'accès CRM/cabinet, aucun connecteur réseau
social ni email dans la session, egress bloqué pour repérer d'éventuelles mentions.

## KPIs (statut commun)
**Non vérifiables** dans cet environnement : pas de connecteur Search Console, GA4 ni
`marketing:ahrefs`. Aucun chiffre inventé. Point de départ du suivi : 53 pages
prerendues après ce cycle (51 avant, +2 guides).

## Décisions pour le cycle 002 (à partir du 2026-09-03)
1. **Priorité : débloquer la Phase 4.** Soit un accès réseau sortant plus large est
   accordé à cet environnement, soit Alexandre lit lui-même 2-3 contenus de
   prismo-retraite.fr ou jobpublic.fr et transmet ses observations dans le chat — à
   partir de là seulement, un brouillon d'outreach authentique pourra être rédigé.
   Une fois l'un ou l'autre débloqué, citer d'abord honnêtement la cible dans un guide
   avant tout contact (règle Carnegie).
2. **Sujets pressentis pour le prochain guide** (à trancher en Phase 2 du cycle 002) :
   « Retraite des cadres — Agirc-Arrco et taux de remplacement » (conditionné à ce
   qu'Alexandre fournisse le PASS et la valeur du point Agirc-Arrco pour
   `hypotheses.js`), ou à défaut « Transfert de PER : frais, délais, quand ça vaut le
   coup » (catégorie per, aucun chiffre nouveau requis).
3. **Signaler à Alexandre l'écart `AuthorBox` / mention CIF** (voir ci-dessus) s'il n'a
   pas encore été traité.
4. **Maillage interne :** poursuivre au-delà des seuls nouveaux guides — beaucoup des
   37 guides plus anciens restent peu maillés entre eux. Prévoir un passage dédié
   « 3 liens croisés par cycle » sur les guides les plus anciens.
5. Demander à Alexandre s'il peut activer le connecteur `marketing:ahrefs` et/ou
   partager un accès Search Console/GA4, pour sortir la Phase 1 du mode aveugle.

## Limites rencontrées (à lever pour accélérer, communes aux deux guides)
- **Egress sortant bloqué** vers les domaines tiers (`EGRESS_BLOCKED`) — même symptôme
  que sur reitdividend.com avec le même compte. `WebSearch` fonctionne, pas la lecture
  de source primaire.
- Aucun connecteur analytics/SEO (Search Console, GA4, Ahrefs) : Phases 1 et 2 restent
  manuelles et aveugles sur les KPIs.
- `content-corpus/` absent du clone (gitignoré) : contrôle anti-plagiat limité au grep
  des formules signature connues sur le brouillon, pas contre le corpus lui-même.
- Nom de branche : une session cloud (RemoteTrigger) démarre parfois sur une branche
  déjà assignée par la plateforme, sans pouvoir la renommer — intention du garde-fou
  respectée (aucun commit direct sur main, PR, pas d'auto-merge) même quand le nom
  littéral `seo-cycle-AAAA-MM-JJ` n'est pas utilisé.

---

## Cycle 003 — clôturé le 2027-01-01 (guide : RAFP, points, capital ou rente)

**Branche : `claude/zen-fermi-xv1imt` (assignée par la plateforme), PR vers main.**
Dernière clôture connue : 2026-12-18, lue dans la PR #32 **non mergée** (14 jours d'écart,
cycle dû). Sur `main`, ce journal s'arrêtait au cycle 001 : **avant de choisir un sujet,
lire aussi les branches et PR ouvertes**, pas seulement ce fichier.

### Phase 1 — Bilan
- KPIs **non vérifiables** : ni Search Console, ni GA4, ni Ahrefs (proxy 403). Rien d'inventé.
- Erreur à reconnaître : la routine a produit des doublons. PR #7, #9, #12, #13, #15, #19 et
  #21 traitent toutes le « transfert de PER », déjà sur `main` (`/guide/transferer-son-per-frais-demarche`) ;
  #31 et #32 traitent toutes deux « PER et décès ». Cause : le journal n'arrive pas sur `main`.
- Outreach : aucun contact envoyé à ce jour, donc aucune relance.

### Phase 2 — Recherche
- **Retenu : le RAFP.** Mentionné dans une dizaine de pages, sans page dédiée ; cœur de cible
  (fonctionnaires 45-60 ans). Nouveaux paramètres en vigueur le 1er janvier 2027. Volume de recherche non mesuré.
- Écartés car déjà écrits sur des branches non mergées : divorce, veuvage, invalidité,
  héritage, mutuelle, couple non marié, retraite 2027 (`claude/articles-janvier-2027`) ; PER et décès (#31, #32).

### Phase 3 — Production
- `/guide/rafp-retraite-additionnelle-fonctionnaires-capital-ou-rente` (`GuideRafp.jsx`),
  catégorie **profils-specifiques**, rattaché au profil « Fonctionnaire » du hub.
- Chiffres : nouveau bloc `RAFP_2027` dans `hypotheses.js`, lu sur service-public.gouv.fr (F12387, F415).
- Maillage entrant : `GuideRetraiteFonctionnaires`, `GuideRetraiteCadreOuFonctionnaire`. Sortant : 9 guides + bilan retraite.
- Checklist de câblage à jour : routes.jsx, App.jsx, Guides.jsx, sitemap.xml **et `src/lib/hub-capitalisation.js`** (exigé par `refonte.test.jsx`).

### À valider par Alexandre
1. Valeurs 2026 du point (1,4596 € et 0,05671 €) : lues dans un extrait de la délibération
   de l'ERAFP (BOAC, ECOY2632258X), document non ouvert.
2. Capital versé en deux fois (4 900 à 5 124 points) : options d'impôt non tranchées dans le guide.
3. La fiche F12387 contient une coquille (« 319 points », puis 349 dans le calcul) ; 349 est le bon résultat.
4. **Doctrine CIF contradictoire.** SKILL.md impose la mention « via Épargne Plurielle, CIF » ;
   `main` interdit depuis le 25 décembre 2026 de présenter un conseil CIF par un tiers
   (`conformite-cif.test.js`). Le guide ne contient aucune mention CIF. SKILL.md est à mettre à jour.

### Positions éditoriales en attente
Aucune tranchée. La rente du RAFP est imposée par le régime : le guide compare rente et capital
sans recommander l'une ou l'autre, et ne parle pas de la rente viagère hors PER.

### Phase 4 — Netlinking
Aucun brouillon : sites tiers bloqués (proxy 403 ou ENOTFOUND), donc aucune lecture ni citation honnête possible.
Seul service-public.gouv.fr s'ouvre. Cible la plus adaptée : **jobpublic.fr**, qui a un article
RAFP (https://jobpublic.fr/blog/taxe-rafp-fonctionnaire-tout-comprendre-en-2026), vu dans les
résultats de recherche, non lu. Nouvelles cibles à qualifier : infos.emploipublic.fr, netfonctionnaire.fr.

### Phase 5 — Preuve sociale
Aucune donnée accessible (CRM, avis, mentions).

### Décisions pour le cycle 004 (à partir du 2027-01-15)
1. Merger ou fermer les PR de cycle avant tout nouveau guide. Si la file est toujours là,
   faire un cycle de maillage plutôt qu'un guide de plus.
2. Si Alexandre transmet ses notes sur l'article de jobpublic.fr : le citer dans le guide RAFP, puis rédiger le message.
3. Mettre à jour `/guide/plafond-per-versement-avant-31-decembre-2026`, périmé depuis aujourd'hui.
