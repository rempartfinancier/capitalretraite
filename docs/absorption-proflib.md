# Absorption de `retraite-proflib` dans `capitalretraite`

Objet : permettre au propriétaire de fermer le dépôt `rempartfinancier/retraite-proflib` (application Lovable / TanStack Start + Supabase, domaine `retraite-proflib.fr`) sans perdre de contenu utile. Inventaire réalisé le 7 décembre 2026, en lecture seule, sur le dernier commit `8f03b5f`. **Aucune suppression ni archivage n'est effectué par cette PR.**

Constat : `capitalretraite` couvrait déjà presque tout (30 contenus libéraux, espaces Indépendants et Salariés, une centaine de guides, simulateur, formulaire de contact avec relais Brevo et CRM). Quatre sujets seulement étaient réellement absents ; ils sont absorbés (pages 31 à 34 du plan `src/lib/pl-plan.js`). Le reste est classé « déjà couvert » ou « écarté », avec la raison.

## 1. Inventaire et classement

Légende : **Couvert** = une page équivalente existe ; **Absorbé** = nouvelle page créée par cette PR ; **Écarté** = non repris, raison indiquée.

### 1.1 Articles (`src/data/articles/`, 45 fichiers) → pages nouvelles

| Ancien article | Statut | Page capitalretraite ou raison |
|---|---|---|
| apport-cession-150-0-b-ter-holding | Absorbé | `/professions-liberales/apport-cession-holding-sel-retraite` (n° 33) |
| avis-girardin-industriel-profession-liberale | Absorbé (décision du propriétaire) | `/professions-liberales/girardin-industriel-profession-liberale` (n° 34), sans chiffres de rentabilité ni promesse de gain |
| interdictions-investissement-profession-reglementee | Absorbé | `/professions-liberales/interdictions-investissement-profession-reglementee` (n° 32) |
| per-obligatoire-pero-dirigeant-sel | Couvert + absorbé | n° 33 (volet PER obligatoire) et `/professions-liberales/societe-exercice-selarl-sasu-retraite` |
| remuneration-dirigeant-sel-salaire-ou-dividendes | Couvert | `/professions-liberales/societe-exercice-selarl-sasu-retraite`, `/independants/salaire-dividendes-retraite-dirigeant` |
| avis-gestion-pilotee-per | Couvert | `/guide/gestion-pilotee-ou-gestion-libre` |
| avis-per-banque, per-bancaire-ou-assurantiel | Couvert | `/guide/per-bancaire-frais-gestion-horizon` |
| avis-scpi-2026-apres-crise | Couvert | `/guide/scpi-preparer-sa-retraite`, `/guide/comment-choisir-une-scpi-checklist` |
| cession-transmission-cabinet-retraite | Couvert | `/professions-liberales/transmission-cabinet-patientele-retraite` |
| comparatif-caisses, reversion-retraite-profession-liberale-comparatif-caisses | Couvert | `/professions-liberales/comparatif-caisses-retraite-liberaux`, `/guide/pension-de-reversion-conditions-demarche` |
| conjoint-collaborateur-retraite | Couvert | `/independants/conjoint-collaborateur-retraite` |
| cotisations-carmf | Couvert | `/professions-liberales/medecins-retraite-carmf`, `/professions-liberales/cotisations-retraite-liberaux-regimes` |
| cout-conseiller-gestion-patrimoine | Couvert | `/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine` |
| cout-inaction | Couvert | `/professions-liberales/simulateur-retraite-liberal` (le simulateur chiffre l'écart) |
| demembrement-compte-titres-transmission | Couvert | `/guide/demembrement-nue-propriete-retraite` |
| frais-per-cout-cache | Couvert | `/guide/combien-coute-un-per` |
| inconvenients-per | Couvert | `/guide/faut-il-ouvrir-un-per` |
| lmnp-profession-liberale-ce-qui-a-change | Couvert | `/guide/lmnp-reforme-amortissement-plus-value` |
| madelin-vs-per | Couvert | `/professions-liberales/per-madelin-liberaux` |
| meilleur-age-depart-retraite | Couvert | `/guide/age-de-depart-retraite-trimestres-duree-assurance` |
| meilleur-per | Couvert | `/guide/quel-est-le-meilleur-per` |
| meilleure-strategie-par-age | Couvert | `/guide/combien-epargner-par-mois-pour-la-retraite-selon-age` |
| meilleure-strategie-avocat | Couvert | `/professions-liberales/avocats-retraite-cnbf` |
| meilleure-strategie-expert-comptable | Couvert | `/professions-liberales/experts-comptables-retraite-cavec` |
| meilleure-strategie-pharmacien | Couvert | `/professions-liberales/pharmaciens-retraite-cavp` |
| meilleure-strategie-idel, meilleure-strategie-kinesitherapeute, problemes-carpimko | Couvert | `/professions-liberales/infirmiers-kines-retraite-carpimko` |
| meilleure-strategie-chirurgien-dentiste, meilleure-strategie-sage-femme | Couvert | `/professions-liberales/dentistes-sages-femmes-retraite-carcdsf` |
| problemes-cipav | Couvert | `/professions-liberales/architectes-retraite-cipav` |
| micro-entrepreneur-liberal-pieges-retraite | Couvert | `/independants/micro-entrepreneurs-retraite`, `/professions-liberales/consultants-freelances-retraite-cipav` |
| pea-ou-per-retraite-profession-liberale | Couvert | `/guide/pea-ou-per-pour-la-retraite` |
| per-tmi-41-45 | Couvert | `/professions-liberales/deduction-fiscale-retraite-liberaux` |
| per-vs-scpi | Couvert | `/guide/scpi-assurance-vie-ou-per` |
| pieges-cumul-emploi-retraite | Couvert | `/professions-liberales/cumul-emploi-retraite-liberal` |
| rachat-trimestres | Couvert | `/professions-liberales/rachat-trimestres-points-liberaux` |
| sortie-per-rente-ou-capital | Couvert | `/guide/fiscalite-sortie-per`, `/guide/rente-viagere-ou-retraits-programmes` |
| tns-ou-assimile-salarie-quel-statut-retraite | Couvert | `/independants/comparatif-statuts-retraite-independants` |
| usufruit-scpi-societe-tresorerie-dirigeant | Couvert (partiel) | `/guide/scpi-demembrement-temporaire-retraite` ; le volet « trésorerie de société » est écarté (voir ci-dessous) |
| compte-titres-foncieres-cotees-brique-retraite | Écarté | Sujet de niche sans demande SEO identifiée ; l'arbitrage actions/fonds est couvert par `/guide/etf-ou-fonds-actifs`. |
| contrat-capitalisation-societe-tresorerie-entreprise, tresorerie-entreprise-plus-values-latentes-piege | Écarté | Gestion de la trésorerie d'une société d'exercice : hors périmètre « retraite du particulier », et cadre fiscal à instruire au cas par cas. À reprendre seulement sur décision éditoriale. |

### 1.2 Fiches professions (`src/data/professions.ts`, 14 entrées)

| Ancienne fiche | Statut | Page |
|---|---|---|
| medecin | Couvert | `/professions-liberales/medecins-retraite-carmf` |
| avocat | Couvert | `/professions-liberales/avocats-retraite-cnbf` |
| architecte | Couvert | `/professions-liberales/architectes-retraite-cipav` |
| expert-comptable | Couvert | `/professions-liberales/experts-comptables-retraite-cavec` |
| infirmier-liberal, kinesitherapeute | Couvert | `/professions-liberales/infirmiers-kines-retraite-carpimko` |
| chirurgien-dentiste, sage-femme | Couvert | `/professions-liberales/dentistes-sages-femmes-retraite-carcdsf` |
| pharmacien | Couvert | `/professions-liberales/pharmaciens-retraite-cavp` |
| notaire | Couvert | `/professions-liberales/notaires-officiers-ministeriels-retraite` |
| veterinaire | Couvert | `/professions-liberales/veterinaires-retraite-carpv` |
| agent-general-assurance (CAVAMAC) | Absorbé | `/professions-liberales/agents-generaux-assurance-retraite-cavamac` (n° 31) |
| pl-non-reglementee | Couvert | `/professions-liberales/osteopathes-professions-non-reglementees-retraite`, `/professions-liberales/psychologues-retraite-liberaux` |
| autre | Couvert | hub `/professions-liberales` |

Les photos `public/og/*.jpg` (une par profession) sont des visuels de partage propres à l'ancien site : non reprises (le site actuel a ses propres visuels). Elles restent dans l'historique git du dépôt ancien.

### 1.3 Fiches produits (`src/data/produits/`, 8 fiches)

| Fiche | Statut | Page |
|---|---|---|
| per | Couvert | `/strategies/per` |
| assurance-vie | Couvert | `/strategies/assurance-vie-retraite` |
| pea | Couvert | `/strategies/pea-retraite` |
| scpi | Couvert | `/guide/scpi-preparer-sa-retraite` |
| lmnp | Couvert | `/guide/lmnp-ou-locatif-nu` |
| contrat-madelin | Couvert | `/professions-liberales/per-madelin-liberaux` |
| compte-titres | Écarté | Pas de page dédiée ; sujet couvert indirectement par `/guide/etf-ou-fonds-actifs` et `/strategies`. |
| mymarguerit (élevage bovin, bien divers) | Écarté | Placement alternatif à fort risque, avec rémunération du cabinet incluse dans des frais de 8 %/8 % et statut AMF « biens divers » : la reprise relève d'une décision commerciale et de conformité du propriétaire (mention de partenariat, rémunération). Non reprise sans cette validation. |

### 1.4 Pages transverses et paramètres

| Ancien contenu | Statut | Page ou raison |
|---|---|---|
| `/simulateur` (`simulateur.tsx`, `lib/simulateur.ts`) | Couvert | `/professions-liberales/simulateur-retraite-liberal` (moteur `src/lib/pl-simulateur.js`, testé). |
| `src/data/simulateur-params.ts` (PASS 2025 = 47 100 €, barème IR 2025, CNAVPL base, taux d'acquisition simplifiés par caisse) | Écarté | Paramètres 2025, périmés : le site utilise PASS 2026 (48 060 €) et ses propres blocs sourcés `hypotheses-pl.js`. Aucune valeur reprise. |
| `/methodologie-simulateur` | Couvert | Les hypothèses sont affichées au pied du simulateur actuel, à partir de `hypotheses-pl.js`. |
| `/tarifs` (grille d'honoraires, exemple chiffré sur 15 ans) | Écarté | Chiffres commerciaux (honoraires, rétrocessions de 0,60 %/an) à valider par le propriétaire avant publication ; la transparence sur la rémunération est déjà traitée par `/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine` et `/comment-nous-travaillons`. |
| `/contact` + `leads.functions.ts` + `brevo.ts` + `crm.ts` | Couvert | `/contact` actuel, avec `api/send-lead-email.js` (Brevo) et `api/notifier-crm.js` (CRM). |
| `/mentions-legales` | Couvert | `/mentions-legales`. |
| `/api/sonde`, `sonde.ts` | Écarté | Route de diagnostic propre à l'ancien déploiement. |
| `sitemap.xml`, `robots.txt` | Couvert | Générés par `scripts/prerender.mjs` et `public/robots.txt` du site actuel. |
| `supabase/migrations/…sql` | Voir §3 | Une seule table `leads` ; **aucun article ni contenu éditorial en base** : tout le contenu est dans le code (`src/data/`). |

## 2. Redirections à mettre en place (domaine `retraite-proflib.fr`)

Le dépôt `capitalretraite` n'a pas de `vercel.json` : aucune redirection n'y est donc ajoutée. Elles doivent être configurées côté hébergeur du domaine `retraite-proflib.fr` (redirections 301 ; ou ajout du domaine au projet Vercel de `capitalretraite` puis création d'un `vercel.json` avec des `redirects` à base de `has: host`). Cible : `https://capitalretraite.com`.

Règles générales :

| Ancienne URL | Nouvelle URL |
|---|---|
| `/` | `/professions-liberales` |
| `/articles` | `/guides` |
| `/professions` | `/professions-liberales` |
| `/produits` | `/strategies` |
| `/simulateur` | `/professions-liberales/simulateur-retraite-liberal` |
| `/methodologie-simulateur` | `/professions-liberales/simulateur-retraite-liberal` |
| `/tarifs` | `/comment-nous-travaillons` |
| `/contact` | `/contact` |
| `/mentions-legales` | `/mentions-legales` |
| `/sitemap.xml`, `/robots.txt` | (sitemap du nouveau site) |

Fiches professions :

| Ancienne URL | Nouvelle URL |
|---|---|
| `/professions/medecin` | `/professions-liberales/medecins-retraite-carmf` |
| `/professions/avocat` | `/professions-liberales/avocats-retraite-cnbf` |
| `/professions/architecte` | `/professions-liberales/architectes-retraite-cipav` |
| `/professions/expert-comptable` | `/professions-liberales/experts-comptables-retraite-cavec` |
| `/professions/infirmier-liberal`, `/professions/kinesitherapeute` | `/professions-liberales/infirmiers-kines-retraite-carpimko` |
| `/professions/chirurgien-dentiste`, `/professions/sage-femme` | `/professions-liberales/dentistes-sages-femmes-retraite-carcdsf` |
| `/professions/pharmacien` | `/professions-liberales/pharmaciens-retraite-cavp` |
| `/professions/notaire` | `/professions-liberales/notaires-officiers-ministeriels-retraite` |
| `/professions/veterinaire` | `/professions-liberales/veterinaires-retraite-carpv` |
| `/professions/agent-general-assurance` | `/professions-liberales/agents-generaux-assurance-retraite-cavamac` |
| `/professions/pl-non-reglementee` | `/professions-liberales/osteopathes-professions-non-reglementees-retraite` |
| `/professions/autre` | `/professions-liberales` |

Produits :

| Ancienne URL | Nouvelle URL |
|---|---|
| `/produits/per` | `/strategies/per` |
| `/produits/assurance-vie` | `/strategies/assurance-vie-retraite` |
| `/produits/pea` | `/strategies/pea-retraite` |
| `/produits/scpi` | `/guide/scpi-preparer-sa-retraite` |
| `/produits/lmnp` | `/guide/lmnp-ou-locatif-nu` |
| `/produits/contrat-madelin` | `/professions-liberales/per-madelin-liberaux` |
| `/produits/compte-titres`, `/produits/mymarguerit` | `/strategies` |

Articles (`/articles/<slug>` → nouvelle URL ; tout slug d'article de §1.1 non listé ici, notamment les articles écartés (trésorerie de société, foncières cotées), redirige vers `/guides`) :

| Slug ancien | Nouvelle URL |
|---|---|
| apport-cession-150-0-b-ter-holding | `/professions-liberales/apport-cession-holding-sel-retraite` |
| avis-girardin-industriel-profession-liberale | `/professions-liberales/girardin-industriel-profession-liberale` |
| interdictions-investissement-profession-reglementee | `/professions-liberales/interdictions-investissement-profession-reglementee` |
| per-obligatoire-pero-dirigeant-sel, remuneration-dirigeant-sel-salaire-ou-dividendes | `/professions-liberales/societe-exercice-selarl-sasu-retraite` |
| avis-gestion-pilotee-per | `/guide/gestion-pilotee-ou-gestion-libre` |
| avis-per-banque, per-bancaire-ou-assurantiel | `/guide/per-bancaire-frais-gestion-horizon` |
| avis-scpi-2026-apres-crise | `/guide/scpi-preparer-sa-retraite` |
| cession-transmission-cabinet-retraite | `/professions-liberales/transmission-cabinet-patientele-retraite` |
| comparatif-caisses, reversion-retraite-profession-liberale-comparatif-caisses | `/professions-liberales/comparatif-caisses-retraite-liberaux` |
| conjoint-collaborateur-retraite | `/independants/conjoint-collaborateur-retraite` |
| cotisations-carmf | `/professions-liberales/medecins-retraite-carmf` |
| cout-conseiller-gestion-patrimoine | `/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine` |
| cout-inaction | `/professions-liberales/simulateur-retraite-liberal` |
| demembrement-compte-titres-transmission | `/guide/demembrement-nue-propriete-retraite` |
| frais-per-cout-cache | `/guide/combien-coute-un-per` |
| inconvenients-per | `/guide/faut-il-ouvrir-un-per` |
| lmnp-profession-liberale-ce-qui-a-change | `/guide/lmnp-reforme-amortissement-plus-value` |
| madelin-vs-per | `/professions-liberales/per-madelin-liberaux` |
| meilleur-age-depart-retraite | `/guide/age-de-depart-retraite-trimestres-duree-assurance` |
| meilleur-per | `/guide/quel-est-le-meilleur-per` |
| meilleure-strategie-par-age | `/guide/combien-epargner-par-mois-pour-la-retraite-selon-age` |
| meilleure-strategie-avocat | `/professions-liberales/avocats-retraite-cnbf` |
| meilleure-strategie-expert-comptable | `/professions-liberales/experts-comptables-retraite-cavec` |
| meilleure-strategie-pharmacien | `/professions-liberales/pharmaciens-retraite-cavp` |
| meilleure-strategie-idel, meilleure-strategie-kinesitherapeute, problemes-carpimko | `/professions-liberales/infirmiers-kines-retraite-carpimko` |
| meilleure-strategie-chirurgien-dentiste, meilleure-strategie-sage-femme | `/professions-liberales/dentistes-sages-femmes-retraite-carcdsf` |
| problemes-cipav | `/professions-liberales/architectes-retraite-cipav` |
| micro-entrepreneur-liberal-pieges-retraite | `/independants/micro-entrepreneurs-retraite` |
| pea-ou-per-retraite-profession-liberale | `/guide/pea-ou-per-pour-la-retraite` |
| per-tmi-41-45 | `/professions-liberales/deduction-fiscale-retraite-liberaux` |
| per-vs-scpi | `/guide/scpi-assurance-vie-ou-per` |
| pieges-cumul-emploi-retraite | `/professions-liberales/cumul-emploi-retraite-liberal` |
| rachat-trimestres | `/professions-liberales/rachat-trimestres-points-liberaux` |
| sortie-per-rente-ou-capital | `/guide/fiscalite-sortie-per` |
| tns-ou-assimile-salarie-quel-statut-retraite | `/independants/comparatif-statuts-retraite-independants` |
| usufruit-scpi-societe-tresorerie-dirigeant | `/guide/scpi-demembrement-temporaire-retraite` |

## 3. Ce qui vit hors du dépôt et serait perdu à sa suppression

La suppression ou l'archivage du dépôt GitHub ne détruit pas ces éléments par elle-même, mais le code qui les documente et les déploiements automatiques disparaissent. À vérifier et sauvegarder **avant** toute suppression. Aucun secret n'est recopié ici : seuls les noms des variables sont indiqués.

| Élément | Où il vit | Risque / action |
|---|---|---|
| **Table `leads`** (nom, e-mail, téléphone, profession, âge, revenu, message, source, simulation JSON, user-agent, date) | Projet Supabase (identifiant de projet dans `supabase/config.toml`) | Les demandes de contact reçues par l'ancien site y sont stockées ; accès en lecture réservé au `service_role`. **Exporter la table (CSV) et la conserver** ; elle contient des données personnelles (RGPD : durée de conservation et base légale à définir). |
| **Projet Supabase lui-même** | Console Supabase | Ne pas le supprimer avant export ; décider ensuite de sa mise en pause ou suppression. |
| Variables d'environnement `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` | Réglages du projet Lovable / de l'hébergeur de l'ancien site | Valeurs non versionnées : à retrouver dans Supabase si besoin ; à révoquer/régénérer à la clôture. |
| Variables `BREVO_API_KEY`, `BREVO_LIST_ID`, `BREVO_NOTIFY_EMAIL`, `BREVO_SENDER_EMAIL` | Hébergeur de l'ancien site ; compte Brevo | Le site actuel utilise sa propre configuration Brevo (`api/send-lead-email.js`) : vérifier que la liste de contacts et l'expéditeur validé sont bien ceux du nouveau site, puis révoquer la clé de l'ancien déploiement. Les contacts déjà poussés dans la liste Brevo restent dans Brevo. |
| Variable `INGEST_TOKEN` | Ancien hébergeur ; CRM `rempart-crm` | Jeton d'ingestion partagé avec le CRM : le même mécanisme existe dans `api/_crm.js` ; ne pas révoquer le jeton s'il est commun aux deux sites. |
| **Domaine `retraite-proflib.fr`** (DNS, renouvellement) | Registrar du domaine | À conserver et rediriger (§2) : sans cela, les liens et le référencement acquis sont perdus. La redirection exige que le DNS pointe vers un hébergement actif. |
| **Projet Lovable** (`.lovable/project.json`) et son déploiement | Compte Lovable | L'hébergement et la publication de l'ancien site en dépendent ; la redirection du domaine doit être en place avant sa fermeture. Historique de conversation/éditions Lovable non récupérable depuis git. |
| Déploiement de l'ancien site (hébergeur, journaux, analytics éventuels) | Hébergeur / outils de mesure | Exporter les statistiques de trafic et la Search Console si l'ancien domaine y est déclaré (pages les plus visitées = priorités de redirection). |
| Propriété Search Console de `retraite-proflib.fr` | Google Search Console | Utiliser l'outil de changement d'adresse une fois les redirections actives. |
| Visuels `public/og/*.jpg` (photos libres de droits, Pexels) | Dépôt (donc historique git) | Perdus avec le dépôt si supprimé ; à archiver si on veut les réutiliser. |
| Historique git (articles rédigés, avec leurs sources en commentaires) | Dépôt | Si la suppression est décidée, conserver une archive (`git bundle` ou dépôt archivé plutôt que supprimé). |

## 4. Reste à décider par le propriétaire

1. Redirections 301 : configuration chez l'hébergeur du domaine ancien (ou ajout du domaine au projet Vercel actuel).
2. Page de tarifs publique : reprise ou non des honoraires publiés (chiffres à valider).
3. MyMarguerit : reprise éventuelle, après validation conformité de la mention de partenariat et de la rémunération.
4. Export de la table `leads` et durée de conservation des données.
5. Archivage plutôt que suppression du dépôt `retraite-proflib`, tant que les points ci-dessus ne sont pas réglés.
