// Source de vérité unique : routes, métadonnées SEO, fils d'Ariane.
// Utilisée par l'app (client + SSR) ET par scripts/prerender.mjs.

import { FAQ as FAQ_PILIER } from "./lib/capitalisation-faq/pilier.js";
import { FAQ as FAQ_REPARTITION_VS } from "./lib/capitalisation-faq/repartition-vs.js";
import { FAQ as FAQ_FRANCE } from "./lib/capitalisation-faq/france.js";
import { FAQ as FAQ_PAYS } from "./lib/capitalisation-faq/pays.js";
import { FAQ as FAQ_DANGER } from "./lib/capitalisation-faq/danger.js";
import { FAQ as FAQ_COMBIEN } from "./lib/capitalisation-faq/combien.js";
import { FAQ as FAQ_RISQUES } from "./lib/capitalisation-faq/risques.js";
import { FAQ as FAQ_FISCALITE } from "./lib/capitalisation-faq/fiscalite.js";
import { FAQ as FAQ_STATUTS } from "./lib/capitalisation-faq/statuts.js";
import { FAQ as FAQ_PLAN } from "./lib/capitalisation-faq/plan.js";
import { FAQ as FAQ_V_POURQUOI } from "./lib/vital-faq/pourquoi.js";
import { FAQ as FAQ_V_RATIO } from "./lib/vital-faq/ratio.js";
import { FAQ as FAQ_V_REMPLACEMENT } from "./lib/vital-faq/remplacement.js";
import { FAQ as FAQ_V_REFORMES } from "./lib/vital-faq/reformes.js";
import { FAQ as FAQ_V_INCERTITUDE } from "./lib/vital-faq/incertitude.js";
import { FAQ as FAQ_V_INFLATION } from "./lib/vital-faq/inflation.js";
import { FAQ as FAQ_V_LONGEVITE } from "./lib/vital-faq/longevite.js";
import { FAQ as FAQ_V_COMPLEMENTARITE } from "./lib/vital-faq/complementarite.js";
import { FAQ as FAQ_V_AGE } from "./lib/vital-faq/age.js";
import { FAQ as FAQ_P_HUB } from "./lib/proteger-faq/hub.js";
import { FAQ as FAQ_P_DEPOTS } from "./lib/proteger-faq/depots.js";
import { FAQ as FAQ_P_AV } from "./lib/proteger-faq/av.js";
import { FAQ as FAQ_P_TITRES } from "./lib/proteger-faq/titres.js";
import { FAQ as FAQ_P_FONDS_EUROS } from "./lib/proteger-faq/fonds-euros.js";
import { FAQ as FAQ_P_INFLATION } from "./lib/proteger-faq/inflation.js";
import { FAQ as FAQ_P_DIVERSIFIER } from "./lib/proteger-faq/diversifier.js";
import { FAQ as FAQ_P_FISCAL } from "./lib/proteger-faq/fiscal.js";
import { FAQ as FAQ_P_SECURISER } from "./lib/proteger-faq/securiser.js";
import { FAQ as FAQ_P_CHECKLIST } from "./lib/proteger-faq/checklist.js";

import { FAQ as FAQ_C_PER } from "./lib/articles-comp-faq-per.js";
import { FAQ as FAQ_C_SCPI } from "./lib/articles-comp-faq-scpi.js";
import { FAQ as FAQ_C_RACHAT } from "./lib/articles-comp-faq-rachat.js";
import { FAQ as FAQ_C_AV } from "./lib/articles-comp-faq-av.js";
import { FAQ as FAQ_C_LUX } from "./lib/articles-comp-faq-lux.js";
import { FAQ as FAQ_C_CAPI } from "./lib/articles-comp-faq-capi.js";
import { FAQ as FAQ_D_DIVORCE } from "./lib/articles-dec-faq-divorce.js";
import { FAQ as FAQ_D_CHOMAGE } from "./lib/articles-dec-faq-chomage.js";
import { FAQ as FAQ_D_PER_FIN } from "./lib/articles-dec-faq-per-fin.js";
import { FAQ_AV_COMMUNE, FAQ_BITCOIN, FAQ_BOURSE, FAQ_REPARTITION } from "./lib/articles-video-faq.js";
import { FAQ_2027, FAQ_HERITAGE, FAQ_VEUVAGE, FAQ_INVALIDITE, FAQ_AIDANT, FAQ_CREDIT, FAQ_LIVRETS, FAQ_NON_MARIES, FAQ_ENFANTS, FAQ_MUTUELLE } from "./lib/articles-janv27-faq.js";
import { plRoutesMeta } from "./lib/pl-registry.js";
import { FAQ_PL_HUB } from "./lib/pl-hub-faq.js";
import { indRoutesMeta } from "./lib/ind-registry.js";
import { FAQ_IND_HUB } from "./lib/ind-hub-faq.js";
import { salRoutesMeta } from "./lib/sal-registry.js";
import { FAQ_SAL_HUB } from "./lib/sal-hub-faq.js";

export const SITE_URL = "https://www.capitalretraite.com";

const baseRoutesMeta = [
  {
    path: "/",
    title: "Retraite par capitalisation : comprendre, comparer, agir",
    description:
      "Construire sa retraite par capitalisation en complément de la répartition : guides, comparatifs PER, assurance-vie, PEA, simulateur et bilan gratuit.",
    jsonLd: "home",
    breadcrumb: null,
  },
  {
    path: "/bilan-retraite",
    title: "Bilan retraite capitalisation gratuit en 15 minutes",
    description:
      "Un échange de 15 minutes en visio pour situer votre retraite : revenu manquant, contrats existants, pistes possibles. Gratuit, sans engagement.",
    breadcrumb: [["Accueil", "/"], ["Bilan retraite", "/bilan-retraite"]],
  },
  {
    path: "/guide-audit-assurance-vie",
    title: "Grille d'audit assurance-vie en 20 points (PDF gratuit) | Capital Retraite",
    description:
      "Un PDF gratuit à remplir pour savoir en 20 minutes si votre assurance-vie est chère : frais, supports, fiscalité, clause bénéficiaire, note sur 20.",
    breadcrumb: [["Accueil", "/"], ["Guide gratuit : grille d'audit assurance-vie", "/guide-audit-assurance-vie"]],
  },
  {
    path: "/simulateur-retraite",
    title: "Simulateur retraite gratuit : votre score retraite sur 100 en 3 minutes",
    description:
      "Diagnostic retraite en 6 étapes : votre score sur 100, la baisse de revenus qui vous attend, le capital nécessaire et l'effort d'épargne pour combler l'écart. Gratuit, sans compte, hypothèses affichées.",
    breadcrumb: [["Accueil", "/"], ["Simulateur retraite", "/simulateur-retraite"]],
  },
  {
    path: "/strategies",
    title: "Retraite par capitalisation : les 5 solutions comparées",
    description:
      "PER, assurance-vie, PEA, immobilier, décumulation : cinq façons de compléter sa retraite, comparées selon votre âge, votre TMI et votre horizon.",
    breadcrumb: [["Accueil", "/"], ["Stratégies", "/strategies"]],
  },
  {
    path: "/guides",
    title: "Tous nos guides retraite : PER, assurance-vie, PEA, immobilier",
    description:
      "Tous nos guides retraite classés par placement : PER, assurance-vie, PEA, immobilier, retraits. Comparatifs, coûts et pièges à éviter.",
    breadcrumb: [["Accueil", "/"], ["Guides", "/guides"]],
  },
  {
    path: "/strategies/per",
    title: "Le PER : fonctionnement, fiscalité, pièges | Capital Retraite",
    description:
      "Plan Épargne Retraite : avantage fiscal à l'entrée, modes de sortie en capital ou en rente, fiscalité à la sortie, pour qui c'est adapté et les pièges à éviter.",
    breadcrumb: [["Accueil", "/"], ["Stratégies", "/strategies"], ["PER", "/strategies/per"]],
  },
  {
    path: "/strategies/assurance-vie-retraite",
    title: "L'assurance-vie comme outil retraite | Capital Retraite",
    description:
      "Rachats programmés, fiscalité après 8 ans, succession, rente viagère en option : comment utiliser une assurance-vie pour compléter sa retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Stratégies", "/strategies"],
      ["Assurance-vie retraite", "/strategies/assurance-vie-retraite"],
    ],
  },
  {
    path: "/strategies/pea-retraite",
    title: "Le PEA dans une optique retraite | Capital Retraite",
    description:
      "Épargne en actions, plus-values exonérées d'impôt sur le revenu après 5 ans, rente viagère défiscalisée : le PEA pour la retraite et ses limites.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Stratégies", "/strategies"],
      ["PEA retraite", "/strategies/pea-retraite"],
    ],
  },
  {
    path: "/strategies/decumulation",
    title: "La décumulation : convertir son capital en revenus | Capital Retraite",
    description:
      "Rente viagère, rachats progressifs, ordre des retraits, fiscalité, risque de vivre plus longtemps que son épargne : transformer un capital en revenus.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Stratégies", "/strategies"],
      ["Décumulation", "/strategies/decumulation"],
    ],
  },
  {
    path: "/strategies/immobilier-retraite",
    title: "L'immobilier dans la stratégie retraite | Capital Retraite",
    description:
      "SCPI à crédit, LMNP, usufruit temporaire, démembrement : la place de l'immobilier dans une stratégie retraite, et quand il vaut mieux comparer avant de souscrire.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Stratégies", "/strategies"],
      ["Immobilier retraite", "/strategies/immobilier-retraite"],
    ],
  },
  {
    path: "/guide/combien-faut-il-epargner-pour-la-retraite",
    title: "Combien épargner pour sa retraite ? Par mois, selon l'âge",
    description:
      "Combien épargner par mois pour sa retraite selon l'âge et le revenu ? Tableaux chiffrés, capital cible, effet des frais et de l'inflation.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Combien épargner pour la retraite", "/guide/combien-faut-il-epargner-pour-la-retraite"],
    ],
  },
  {
    path: "/guide/per-vs-assurance-vie-retraite",
    title: "PER ou assurance-vie pour la retraite : que choisir ?",
    description:
      "PER ou assurance-vie selon votre TMI et votre horizon : tableau chiffré, plafond de déduction, profils types et FAQ.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PER vs assurance-vie", "/guide/per-vs-assurance-vie-retraite"],
    ],
  },
  {
    path: "/guide/fiscalite-sortie-per",
    title: "Fiscalité de sortie du PER : capital ou rente ?",
    description:
      "Sortie en capital ou en rente : impôt sur le revenu, prélèvements sociaux, fractionnement et timing de sortie. Un sujet technique expliqué pédagogiquement.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Fiscalité de sortie du PER", "/guide/fiscalite-sortie-per"],
    ],
  },
  {
    path: "/guide/a-quel-age-commencer-per",
    title: "À quel âge ouvrir un PER ?",
    description:
      "Le plus tôt possible, mais pas pour tout le monde. TMI, horizon, liquidité : à quel âge le PER devient pertinent, et pourquoi il n'est pas trop tard à 50 ans.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["À quel âge commencer un PER", "/guide/a-quel-age-commencer-per"],
    ],
  },
  {
    path: "/guide/deblocage-anticipe-per",
    title: "Déblocage anticipé du PER : les 7 cas, la fiscalité et les pièges",
    description:
      "Les sept cas légaux de déblocage d'un PER avant la retraite, leur fiscalité réelle et les deux pièges les plus coûteux : les compartiments non débloquables et l'effet du retrait sur votre tranche marginale.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Déblocage anticipé du PER", "/guide/deblocage-anticipe-per"],
    ],
  },
  {
    path: "/guide/pourquoi-votre-assurance-vie-rapporte-peu",
    title: "Pourquoi votre assurance-vie rapporte si peu, et comment le vérifier",
    description:
      "Fonds euros, fonds maison, frais d'entrée et de gestion, gestion pilotée : ce qui rogne le rendement d'une assurance-vie bancaire, et comment le vérifier.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Pourquoi votre assurance-vie rapporte peu", "/guide/pourquoi-votre-assurance-vie-rapporte-peu"],
    ],
  },
  {
    path: "/guide/per-bancaire-frais-gestion-horizon",
    title: "PER bancaire : frais, gestion à horizon, supports maison à vérifier",
    description:
      "Frais sur versements, gestion pilotée à horizon par défaut, fonds maison : ce qui peut annuler l'avantage fiscal d'un PER bancaire, et comment le vérifier.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PER bancaire : ce qu'il faut vérifier", "/guide/per-bancaire-frais-gestion-horizon"],
    ],
  },
  {
    path: "/guide/pea-banque-ou-courtier",
    title: "PEA en ligne ou banque : frais comparés et mode d'emploi",
    description:
      "PEA en ligne ou en banque : comparatif des frais, mode d'emploi pour ouvrir et alimenter, fiscalité à 18,6 % et rôle pour la retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PEA : banque ou courtier", "/guide/pea-banque-ou-courtier"],
    ],
  },
  {
    path: "/guide/meilleure-enveloppe-retraite",
    title: "Quelle est la meilleure enveloppe pour préparer sa retraite ?",
    description:
      "PER, PEA, assurance-vie : notre classement par profil et par objectif, et les cas où le PER n'est pas le bon choix pour préparer sa retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["La meilleure enveloppe retraite", "/guide/meilleure-enveloppe-retraite"],
    ],
  },
  {
    path: "/guide/faut-il-ouvrir-un-per",
    title: "Faut-il ouvrir un PER ? Les cas où la réponse est non",
    description:
      "TMI basse, besoin de liquidité, contrat cher : les situations où ouvrir un PER est une erreur, et celles où il est le meilleur choix.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Faut-il ouvrir un PER", "/guide/faut-il-ouvrir-un-per"],
    ],
  },
  {
    path: "/guide/pea-ou-per-pour-la-retraite",
    title: "PEA ou PER pour préparer sa retraite ?",
    description:
      "Fiscalité, disponibilité, sortie, succession : PEA et PER comparés point par point pour la retraite, y compris ce qu'il en reste au décès.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PEA ou PER", "/guide/pea-ou-per-pour-la-retraite"],
    ],
  },
  {
    path: "/guide/pea-ou-assurance-vie",
    title: "PEA ou assurance-vie : lequel choisir pour la retraite ?",
    description:
      "Plafonds, fiscalité, souplesse, transmission : PEA et assurance-vie comparés pour la retraite, et comment les deux se complètent.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PEA ou assurance-vie", "/guide/pea-ou-assurance-vie"],
    ],
  },
  {
    path: "/guide/inconvenients-du-pea",
    title: "Les inconvénients du PEA : plafond, rigidité, succession",
    description:
      "Plafond de 150 000 €, univers restreint aux actions, clôture au décès : les limites du PEA, et pourquoi il reste utile pour préparer sa retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Les inconvénients du PEA", "/guide/inconvenients-du-pea"],
    ],
  },
  {
    path: "/guide/risques-assurance-vie",
    title: "Les risques de l'assurance-vie, et comment s'en protéger",
    description:
      "Loi Sapin 2, solidité de l'assureur, unités de compte, délais de rachat : les risques de l'assurance-vie, leur probabilité et comment s'en protéger.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Les risques de l'assurance-vie", "/guide/risques-assurance-vie"],
    ],
  },
  {
    path: "/guide/combien-coute-une-assurance-vie",
    title: "Combien coûte une assurance-vie ? La grille poste par poste",
    description:
      "Frais d'entrée, de gestion, d'arbitrage, frais des supports, coût de la gestion pilotée : tous les frais d'une assurance-vie décodés poste par poste, avec les fourchettes du marché.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Combien coûte une assurance-vie", "/guide/combien-coute-une-assurance-vie"],
    ],
  },
  {
    path: "/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine",
    title: "Combien coûte un conseiller en gestion de patrimoine ?",
    description:
      "Rétrocessions, honoraires, frais cachés : comment un conseiller en gestion de patrimoine est rémunéré, ce que cela change pour vous, et les questions à poser avant de signer.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Le coût d'un conseiller", "/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine"],
    ],
  },
  {
    path: "/guide/quel-est-le-meilleur-per",
    title: "Quel est le meilleur PER en 2026 ? Guide pour choisir son contrat",
    description:
      "Comment choisir un PER en 2026 : huit critères, profils types, différences entre contrats, alternatives, frais et étapes de souscription, sans classement biaisé.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Quel est le meilleur PER", "/guide/quel-est-le-meilleur-per"],
    ],
  },
  {
    path: "/guide/etf-ou-fonds-actifs",
    title: "ETF ou fonds de gestion active : lequel choisir ?",
    description:
      "93 % des gérants battus par les indices ? ETF et gestion active comparés sur les frais et la performance, avec les biais des études à connaître.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["ETF ou fonds actifs", "/guide/etf-ou-fonds-actifs"],
    ],
  },
  {
    path: "/guide/lmnp-risques",
    title: "LMNP : les risques à connaître avant d'acheter",
    description:
      "Amortissement, réforme fiscale, dépendance à l'exploitant en résidence gérée : les risques du statut LMNP que les argumentaires de vente passent sous silence.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Les risques du LMNP", "/guide/lmnp-risques"],
    ],
  },
  {
    path: "/guide/lmnp-ou-locatif-nu",
    title: "LMNP ou locatif nu : lequel choisir pour la retraite ?",
    description:
      "Deux régimes fiscaux, deux niveaux de gestion : le comparatif entre location meublée (LMNP) et location nue pour préparer sa retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["LMNP ou locatif nu", "/guide/lmnp-ou-locatif-nu"],
    ],
  },
  {
    path: "/guide/combien-coute-un-investissement-locatif",
    title: "Combien coûte réellement un investissement locatif ?",
    description:
      "Frais de notaire, gestion locative, vacance, fiscalité : la grille de coûts complète d'un bien locatif, du rendement brut affiché au rendement net réel.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Le coût d'un investissement locatif", "/guide/combien-coute-un-investissement-locatif"],
    ],
  },
  {
    path: "/guide/cinq-erreurs-investissement-locatif-retraite",
    title: "Les 5 erreurs les plus coûteuses de l'investissement locatif retraite",
    description:
      "Prix au m², cash-flow positif à tout prix, gestion sous-estimée : les fausses boussoles qui plombent un projet immobilier pensé pour la retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["5 erreurs de l'investissement locatif", "/guide/cinq-erreurs-investissement-locatif-retraite"],
    ],
  },
  {
    path: "/guide/immobilier-locatif-ou-assurance-vie",
    title: "Immobilier locatif ou assurance-vie pour préparer sa retraite ?",
    description:
      "Effet de levier du crédit contre polyvalence fiscale : le comparatif entre investissement locatif direct et assurance-vie pour se constituer un capital retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Immobilier ou assurance-vie", "/guide/immobilier-locatif-ou-assurance-vie"],
    ],
  },
  {
    path: "/guide/per-ou-immobilier-locatif",
    title: "PER ou immobilier locatif : lequel privilégier pour transmettre ?",
    description:
      "Abattement successoral du PER assurantiel contre démembrement immobilier : deux façons de protéger sa famille, comparées point par point.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PER ou immobilier locatif", "/guide/per-ou-immobilier-locatif"],
    ],
  },
  {
    path: "/guide/combien-coute-un-per",
    title: "Combien coûte un PER ?",
    description:
      "Frais sur versements, gestion annuelle, supports, gestion pilotée : la grille des frais d'un PER poste par poste, réseau traditionnel contre contrat en ligne.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Combien coûte un PER", "/guide/combien-coute-un-per"],
    ],
  },
  {
    path: "/guide/inconvenients-rente-viagere",
    title: "Rente viagère : les inconvénients à connaître avant de signer",
    description:
      "Aliénation définitive du capital, taux de conversion figé, absence de transmission : ce que l'on perd en choisissant la rente viagère.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Les inconvénients de la rente viagère", "/guide/inconvenients-rente-viagere"],
    ],
  },
  {
    path: "/guide/rente-viagere-ou-retraits-programmes",
    title: "Rente viagère ou retraits programmés : comment choisir ?",
    description:
      "Sécurité du revenu à vie contre capital transmissible : le comparatif chiffré entre rente viagère et retraits programmés selon votre longévité.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Rente ou retraits programmés", "/guide/rente-viagere-ou-retraits-programmes"],
    ],
  },
  {
    path: "/guide/ordre-de-decaissement-retraite",
    title: "L'ordre de décaissement : l'erreur qui coûte cher à la retraite",
    description:
      "Par quel compte commencer à la retraite ? L'ordre des retraits entre PER, PEA et assurance-vie change l'impôt à payer et la durée de votre épargne.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["L'ordre de décaissement", "/guide/ordre-de-decaissement-retraite"],
    ],
  },
  {
    path: "/guide/meilleure-assurance-vie-retraite",
    title: "Assurance-vie pour la retraite : laquelle choisir ?",
    description:
      "Assurance-vie pour la retraite : comment choisir, différences avec le PER et le PEA, alternatives, coût réel, étapes de souscription et fiscalité 2026.",
    datePublished: "2026-07-04",
    dateModified: "2026-12-22",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["La meilleure assurance-vie", "/guide/meilleure-assurance-vie-retraite"],
    ],
  },
  {
    path: "/guide/retraite-independants-per-ou-madelin",
    title: "Retraite des indépendants : PER ou contrat Madelin ?",
    description:
      "TNS, professions libérales, gérants majoritaires : PER ou contrat Madelin ? Plafonds de déduction, sortie en rente ou en capital, effets de la loi PACTE.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PER ou Madelin (indépendants)", "/guide/retraite-independants-per-ou-madelin"],
    ],
  },
  {
    path: "/guide/combien-coute-rachat-trimestres-retraite",
    title: "Combien coûte le rachat de trimestres pour la retraite ?",
    description:
      "Rachat de trimestres : ce qui fixe le prix, le calcul de rentabilité, la comparaison avec le PER et l'assurance-vie, les alternatives et la marche à suivre auprès de votre caisse.",
    datePublished: "2026-07-04",
    dateModified: "2026-12-22",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Le coût du rachat de trimestres", "/guide/combien-coute-rachat-trimestres-retraite"],
    ],
  },
  {
    path: "/guide/cumul-emploi-retraite-comment-ca-marche",
    title: "Cumul emploi-retraite : comment ça marche et quelles limites ?",
    description:
      "Cumul intégral ou plafonné, nouvelle pension possible depuis 2023, règles qui changent en 2027 : le cumul emploi-retraite expliqué simplement.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Le cumul emploi-retraite", "/guide/cumul-emploi-retraite-comment-ca-marche"],
    ],
  },
  {
    path: "/guide/surcote-decote-retraite",
    title: "Surcote ou décote à la retraite : comment ça se calcule ?",
    description:
      "1,25 % par trimestre de surcote, autant en décote plafonnée à 20 trimestres : le mécanisme qui peut faire gagner ou perdre plusieurs centaines d'euros par mois de pension, et comment l'anticiper.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Surcote et décote", "/guide/surcote-decote-retraite"],
    ],
  },
  {
    path: "/guide/verifier-releve-de-carriere-retraite",
    title: "Relevé de carrière : comment le vérifier et corriger les erreurs",
    description:
      "Trimestres oubliés, employeurs disparus, périodes à l'étranger : où trouver son relevé de carrière et comment faire rectifier les erreurs, gratuitement.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Vérifier son relevé de carrière", "/guide/verifier-releve-de-carriere-retraite"],
    ],
  },
  {
    path: "/guide/gestion-pilotee-ou-gestion-libre",
    title: "Gestion pilotée ou gestion libre : que choisir pour son épargne retraite ?",
    description:
      "Sur un PER ou une assurance-vie, déléguer les choix d'investissement ou les garder en main : le comparatif entre gestion pilotée et gestion libre, coûts et rigidité compris.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Gestion pilotée ou libre", "/guide/gestion-pilotee-ou-gestion-libre"],
    ],
  },
  {
    path: "/guide/conseiller-ou-gerer-seul-sa-retraite",
    title: "Conseiller en gestion de patrimoine ou gérer seul : que choisir ?",
    description:
      "Ouvrir ses contrats seul en ligne ou se faire accompagner par un professionnel : ce que l'accompagnement change, ce qu'il coûte et à qui il est utile.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Conseiller ou gérer seul", "/guide/conseiller-ou-gerer-seul-sa-retraite"],
    ],
  },
  {
    path: "/guide/assurance-vie-luxembourgeoise",
    title: "Assurance-vie luxembourgeoise : pour qui, comment choisir, à quel coût ? (guide 2026)",
    description:
      "Triangle de sécurité, fiscalité, catégories de souscripteurs 2026, critères de choix, alternatives, coût réel et étapes de souscription : le guide complet de l'assurance-vie luxembourgeoise.",
    datePublished: "2026-07-04",
    dateModified: "2026-12-22",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["L'assurance-vie luxembourgeoise", "/guide/assurance-vie-luxembourgeoise"],
    ],
  },
  {
    path: "/guide/donation-ou-assurance-vie-transmission",
    title: "Donation ou assurance-vie : comment transmettre à ses enfants ?",
    description:
      "Abattement de 100 000 € par parent et par enfant tous les 15 ans, ou clause bénéficiaire d'assurance-vie hors succession : deux logiques de transmission comparées, souvent complémentaires.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Donation ou assurance-vie", "/guide/donation-ou-assurance-vie-transmission"],
    ],
  },
  {
    path: "/guide/retraite-fonctionnaires-completer",
    title: "Retraite des fonctionnaires : spécificités et comment la compléter",
    description:
      "Calcul sur les six derniers mois de traitement, RAFP, catégorie active : ce qui distingue la retraite des fonctionnaires, et comment la compléter.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["La retraite des fonctionnaires", "/guide/retraite-fonctionnaires-completer"],
    ],
  },
  {
    path: "/guide/plafond-per-versement-avant-31-decembre-2026",
    title: "Plafond PER 2026 : verser avant le 31 décembre",
    description:
      "Date limite, plafond de déduction (4 710 € à 37 680 €), ligne à lire sur l'avis d'impôt et reports sur 3 ou 5 ans : le PER en fin d'année 2026.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Plafond PER 2026", "/guide/plafond-per-versement-avant-31-decembre-2026"],
    ],
  },
  {
    path: "/guide/retraite-complementaire-agirc-arrco-cadres-calcul",
    title: "Retraite Agirc-Arrco des cadres : le calcul en 2026",
    description:
      "Salaire, points, pension : le calcul de la retraite complémentaire Agirc-Arrco d'un cadre, avec la valeur du point (1,4587 €) et les paramètres 2026.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Agirc-Arrco des cadres", "/guide/retraite-complementaire-agirc-arrco-cadres-calcul"],
    ],
  },
  {
    path: "/guide/rachat-partiel-assurance-vie-imposition",
    title: "Rachat partiel d'assurance-vie : quelle imposition ?",
    description:
      "Part de gains, taux avant et après 8 ans, abattement de 4 600 € ou 9 200 €, prélèvements sociaux de 17,2 % : le calcul et trois exemples chiffrés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Rachat partiel d'assurance-vie", "/guide/rachat-partiel-assurance-vie-imposition"],
    ],
  },
  {
    path: "/guide/retraite-progressive-ou-cumul-emploi-retraite",
    title: "Retraite progressive ou cumul emploi-retraite ?",
    description:
      "Âge, trimestres, pension versée, droits, employeur : retraite progressive (dès 60 ans) et cumul emploi-retraite comparés, avec les règles 2026 et 2027.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite progressive ou cumul", "/guide/retraite-progressive-ou-cumul-emploi-retraite"],
    ],
  },
  {
    path: "/guide/combien-retirer-par-mois-capital-retraite",
    title: "Combien retirer par mois d'un capital retraite ?",
    description:
      "Règle des 4 %, taux de retrait, risque de séquence : combien retirer chaque mois d'un capital sans l'épuiser, avec des exemples chiffrés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Combien retirer par mois d'un capital", "/guide/combien-retirer-par-mois-capital-retraite"],
    ],
  },
  {
    path: "/guide/capital-necessaire-completer-pension-retraite-65-ans",
    title: "Retraite à 65 ans : quel capital pour compléter sa pension ?",
    description:
      "Écart entre revenu visé et pension, capital nécessaire selon trois méthodes (rente, règle des 4 %, retraits sur 25 ans) : exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Capital pour compléter sa pension", "/guide/capital-necessaire-completer-pension-retraite-65-ans"],
    ],
  },
  {
    path: "/guide/rente-viagere-calcul-montant-taux-de-conversion",
    title: "Rente viagère : calcul du montant et taux de conversion",
    description:
      "Comment un capital devient une rente : taux de conversion, âge, options de réversion, érosion par l'inflation et exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Rente viagère : calcul du montant", "/guide/rente-viagere-calcul-montant-taux-de-conversion"],
    ],
  },
  {
    path: "/guide/fiscalite-rente-viagere-titre-onereux",
    title: "Fiscalité de la rente viagère à titre onéreux",
    description:
      "Fraction imposable selon l'âge (70 %, 50 %, 40 %, 30 %), prélèvements sociaux, revenu fiscal de référence : le calcul et un exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Fiscalité de la rente viagère", "/guide/fiscalite-rente-viagere-titre-onereux"],
    ],
  },
  {
    path: "/guide/rachats-programmes-assurance-vie-retraite",
    title: "Rachats programmés d'assurance-vie : un revenu régulier",
    description:
      "Mettre en place des rachats programmés d'assurance-vie à la retraite : fréquence, montant, supports vendus, fiscalité et exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Rachats programmés d'assurance-vie", "/guide/rachats-programmes-assurance-vie-retraite"],
    ],
  },
  {
    path: "/guide/a-quel-age-recuperer-son-capital-retraite",
    title: "À quel âge récupérer son capital retraite (PER, AV, PEA) ?",
    description:
      "PER, assurance-vie, PEA : à quel âge et comment récupérer son capital, avec le calendrier de chaque placement et les démarches.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["À quel âge récupérer son capital", "/guide/a-quel-age-recuperer-son-capital-retraite"],
    ],
  },
  {
    path: "/guide/per-ou-assurance-vie-selon-age-et-tmi",
    title: "PER ou assurance-vie : le choix selon l'âge et la TMI",
    description:
      "Selon votre âge et votre tranche d'imposition, quel versement vaut quoi ? Économie d'impôt à l'entrée et fiscalité à la sortie, calculées.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PER ou assurance-vie selon l'âge et la TMI", "/guide/per-ou-assurance-vie-selon-age-et-tmi"],
    ],
  },
  {
    path: "/guide/combien-epargner-par-mois-pour-la-retraite-selon-age",
    title: "Combien épargner par mois pour sa retraite selon l'âge ?",
    description:
      "Épargne mensuelle à 30, 40 et 50 ans pour viser un complément de 500 à 1 500 € par mois à la retraite : tableau, méthode et hypothèses.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Épargne mensuelle selon l'âge", "/guide/combien-epargner-par-mois-pour-la-retraite-selon-age"],
    ],
  },
  {
    path: "/guide/pea-en-ligne-comment-choisir-pour-la-retraite",
    title: "PEA en ligne : comment choisir et l'utiliser pour la retraite",
    description:
      "PEA en ligne : critères de choix, frais, ouverture, place du PEA dans la préparation de la retraite. Sans conseil personnalisé.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PEA en ligne pour la retraite", "/guide/pea-en-ligne-comment-choisir-pour-la-retraite"],
    ],
  },
  {
    path: "/guide/assurance-vie-apres-8-ans-fiscalite-et-rente",
    title: "Assurance-vie après 8 ans : fiscalité, abattement et rente",
    description:
      "Après 8 ans : taux de 7,5 %, abattement de 4 600 € ou 9 200 €, prélèvements sociaux, et fiscalité de la rente viagère, avec exemples chiffrés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Assurance-vie après 8 ans et rente", "/guide/assurance-vie-apres-8-ans-fiscalite-et-rente"],
    ],
  },
  {
    path: "/guide/capital-retraite-objectif-et-construction",
    title: "Capital retraite : quel objectif viser et comment le construire",
    description:
      "Quel capital pour compléter vos pensions ? Grille capital → revenu mensuel, règle des 4 %, et construction avec PER, assurance-vie et PEA.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Capital retraite : objectif et construction", "/guide/capital-retraite-objectif-et-construction"],
    ],
  },
  {
    path: "/guide/scpi-preparer-sa-retraite",
    title: "SCPI et retraite : revenus, frais, risques de liquidité",
    description:
      "Taux de distribution, frais, parts en attente de retrait, risques : ce que l'on peut attendre d'une SCPI pour compléter ses revenus de retraite, chiffres de marché 2025 et 2026.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["SCPI et retraite", "/guide/scpi-preparer-sa-retraite"],
    ],
  },
  {
    path: "/guide/scpi-a-credit-ou-comptant",
    title: "SCPI à crédit ou au comptant : le calcul et les risques",
    description:
      "Mensualité, intérêts déductibles, effort d'épargne réel, scénario de baisse du prix de part : comparer l'achat de SCPI à crédit et comptant avec un exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["SCPI à crédit ou comptant", "/guide/scpi-a-credit-ou-comptant"],
    ],
  },
  {
    path: "/guide/scpi-assurance-vie-ou-per",
    title: "SCPI en direct, en assurance-vie ou dans un PER ?",
    description:
      "Fiscalité, frais du contrat, liquidité, transmission : ce qui change quand on détient des SCPI en direct, en unités de compte d'assurance-vie ou via un PER.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["SCPI en direct, assurance-vie ou PER", "/guide/scpi-assurance-vie-ou-per"],
    ],
  },
  {
    path: "/guide/scpi-fiscalite-revenus-plus-values",
    title: "Fiscalité des SCPI : revenus fonciers, étrangers, plus-values, IFI",
    description:
      "Revenus fonciers, revenus de source étrangère, plus-value à la revente, IFI : ce qui se déclare quand on détient des SCPI en direct, avec un exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Fiscalité des SCPI", "/guide/scpi-fiscalite-revenus-plus-values"],
    ],
  },
  {
    path: "/guide/lmnp-residence-geree-retraite",
    title: "LMNP en résidence gérée : senior, EHPAD, étudiante",
    description:
      "Bail commercial, loyers, fiscalité, questions à poser à l'exploitant : ce que vaut un LMNP en résidence gérée comme revenu de retraite, scénario de baisse de loyer chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["LMNP en résidence gérée", "/guide/lmnp-residence-geree-retraite"],
    ],
  },
  {
    path: "/guide/lmnp-reforme-amortissement-plus-value",
    title: "LMNP : amortissement et plus-value à la revente",
    description:
      "Réintégration des amortissements dans la plus-value depuis 2025, exceptions, exemple chiffré avant et après, et débat en cours sur l'amortissement en meublé.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["LMNP : amortissement et plus-value", "/guide/lmnp-reforme-amortissement-plus-value"],
    ],
  },
  {
    path: "/guide/demembrement-nue-propriete-retraite",
    title: "Démembrement et nue-propriété pour préparer sa retraite",
    description:
      "Barème de l'article 669, usufruit temporaire, nue-propriété de SCPI, donation avec réserve d'usufruit : le démembrement expliqué avec un exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Démembrement et nue-propriété", "/guide/demembrement-nue-propriete-retraite"],
    ],
  },
  {
    path: "/guide/immobilier-a-la-retraite-revenus-transmission",
    title: "Immobilier à la retraite : revenus, vente et transmission",
    description:
      "Loyers et CSG des pensions, plus-value à la vente, viager, donation : que faire de son immobilier une fois à la retraite, avec un exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Immobilier à la retraite", "/guide/immobilier-a-la-retraite-revenus-transmission"],
    ],
  },
  {
    path: "/guide/estimer-sa-pension-retraite-taux-de-remplacement",
    title: "Estimer sa pension de retraite et son taux de remplacement",
    description:
      "Calculer sa pension : retraite de base, points Agirc-Arrco, taux de remplacement cadre et non-cadre, puis estimation officielle sur info-retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Estimer sa pension", "/guide/estimer-sa-pension-retraite-taux-de-remplacement"],
    ],
  },
  {
    path: "/guide/age-de-depart-retraite-trimestres-duree-assurance",
    title: "Âge de départ retraite, trimestres et durée d'assurance",
    description:
      "Âge légal par génération, 172 trimestres, taux plein à 67 ans : trimestres cotisés, assimilés et majorations enfants, expliqués simplement.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Âge de départ et trimestres", "/guide/age-de-depart-retraite-trimestres-duree-assurance"],
    ],
  },
  {
    path: "/guide/preparer-sa-retraite-a-40-ans",
    title: "Préparer sa retraite à 40 ans : le plan d'action",
    description:
      "Relevé de carrière, objectif de revenu, effort d'épargne, PER, PEA, assurance-vie : le plan en six étapes pour préparer sa retraite à 40 ans.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Préparer sa retraite à 40 ans", "/guide/preparer-sa-retraite-a-40-ans"],
    ],
  },
  {
    path: "/guide/preparer-sa-retraite-a-50-ans",
    title: "Préparer sa retraite à 50 ans : rattraper et sécuriser",
    description:
      "À 50 ans, il reste 10 à 15 ans : bilan des trimestres, rattrapage, prudence progressive et anticipation de la décumulation. Repères et limites.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Préparer sa retraite à 50 ans", "/guide/preparer-sa-retraite-a-50-ans"],
    ],
  },
  {
    path: "/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans",
    title: "Assurance-vie à 55 ans : fonds euros ou UC ?",
    description:
      "Garantie du capital, risque de perte, horizon de 30 ans, gestion pilotée, frais, fiscalité : raisonner par poche d'épargne avant la retraite.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Assurance-vie à 55 ans : fonds euros ou UC", "/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans"],
    ],
  },
  {
    path: "/guide/completer-sa-retraite-sans-per",
    title: "Compléter sa retraite sans PER : les alternatives",
    description:
      "AV, PEA, CTO, immobilier, épargne salariale, cumul, surcote : comparer liquidité, fiscalité de sortie et succession, sans écarter le PER.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Compléter sa retraite sans PER", "/guide/completer-sa-retraite-sans-per"],
    ],
  },
  {
    path: "/guide/epargne-retraite-en-couple-et-transmission",
    title: "Épargne retraite en couple et transmission : guide",
    description:
      "Deux retraites, deux TMI : répartir PER et assurance-vie entre conjoints, clause bénéficiaire, réversion et donation. Repères et limites, cas par cas.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Épargne retraite en couple", "/guide/epargne-retraite-en-couple-et-transmission"],
    ],
  },
  {
    path: "/guide/retraite-cadre-ou-fonctionnaire-comparaison",
    title: "Retraite de cadre ou de fonctionnaire : le calcul comparé",
    description:
      "Points Agirc-Arrco ou pension sur 6 mois de traitement indiciaire ? Formules, taux de remplacement illustré et impact sur l'épargne complémentaire.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Cadre ou fonctionnaire : le calcul comparé", "/guide/retraite-cadre-ou-fonctionnaire-comparaison"],
    ],
  },
  {
    path: "/guide/preparer-sa-retraite-guide-complet",
    title: "Préparer sa retraite : le guide complet",
    description:
      "Droits, estimation, objectif, placements, épargne, retraits, transmission : les 7 étapes pour préparer sa retraite, avec tous nos guides.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Préparer sa retraite : le guide complet", "/guide/preparer-sa-retraite-guide-complet"],
    ],
  },
  {
    path: "/guide/immobilier-et-retraite-guide-complet",
    title: "Immobilier et retraite : le guide complet",
    description:
      "Location directe, LMNP, SCPI, démembrement, crédit, fiscalité, risques, revenus à la retraite : la carte complète pour investir en immobilier.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Immobilier et retraite : le guide complet", "/guide/immobilier-et-retraite-guide-complet"],
    ],
  },
  {
    path: "/guide/ouvrir-un-per-etapes-documents-delais",
    title: "Ouvrir un PER : étapes, documents, délais, frais",
    description:
      "Ouvrir un PER en ligne, à 60 ans ou à la retraite : conditions, pièces à fournir, délais, frais d'entrée, PER assurantiel ou compte-titres.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Ouvrir un PER", "/guide/ouvrir-un-per-etapes-documents-delais"],
    ],
  },
  {
    path: "/guide/transferer-son-per-frais-demarche",
    title: "Transférer son PER : frais, délais, démarche",
    description:
      "Transférer un PER ou un PERP, Madelin, article 83, PERCO vers un PER : démarche, frais plafonnés, délais, ce qui est conservé ou perdu.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Transférer son PER", "/guide/transferer-son-per-frais-demarche"],
    ],
  },
  {
    path: "/guide/declarer-versements-per-impots-case-6ns",
    title: "Déclarer ses versements PER aux impôts (case 6NS)",
    description:
      "Où déclarer ses versements PER, lire son plafond sur l'avis d'impôt, versements d'employeur, non-déduction, pièces à conserver.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Déclarer ses versements PER", "/guide/declarer-versements-per-impots-case-6ns"],
    ],
  },
  {
    path: "/guide/liquider-son-per-a-la-retraite-demarche",
    title: "Liquider son PER à la retraite : démarche",
    description:
      "Liquider son PER : demande, documents, capital, rente, mixte ou fractionné, fiscalité selon les versements, délais et pièges.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Liquider son PER", "/guide/liquider-son-per-a-la-retraite-demarche"],
    ],
  },
  {
    path: "/guide/comment-ouvrir-une-assurance-vie-etapes",
    title: "Comment ouvrir une assurance-vie : étapes, documents, frais",
    description:
      "Conditions, documents, versement minimum, frais à comparer, clause bénéficiaire et renonciation de 30 jours : la démarche pas à pas.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Ouvrir une assurance-vie", "/guide/comment-ouvrir-une-assurance-vie-etapes"],
    ],
  },
  {
    path: "/guide/transferer-assurance-vie-sans-perdre-anteriorite",
    title: "Transférer son assurance-vie sans perdre l'antériorité ?",
    description:
      "Changer d'assureur fait perdre l'antériorité fiscale : ce qui reste possible chez le même assureur, alternatives et coût chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Transférer son assurance-vie", "/guide/transferer-assurance-vie-sans-perdre-anteriorite"],
    ],
  },
  {
    path: "/guide/clause-beneficiaire-assurance-vie-comment-la-rediger",
    title: "Clause bénéficiaire d'assurance-vie : comment la rédiger",
    description:
      "Clause standard, nominative ou démembrée, ordre, mineur, acceptation et fiscalité 990 I / 757 B : comment rédiger la vôtre.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Clause bénéficiaire", "/guide/clause-beneficiaire-assurance-vie-comment-la-rediger"],
    ],
  },
  {
    path: "/guide/assurance-vie-garantie-repartir-plusieurs-contrats",
    title: "Assurance-vie : garantie et répartition entre contrats",
    description:
      "Garantie des assurances de personnes (FGAP), différence avec la garantie des dépôts, exemple de 100 000 € à répartir.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Garantie et répartition entre contrats", "/guide/assurance-vie-garantie-repartir-plusieurs-contrats"],
    ],
  },
  {
    path: "/guide/assurance-vie-a-60-ans-ou-a-la-retraite",
    title: "Assurance-vie à 60 ans : ouvrir, garder ou racheter ?",
    description:
      "Ouvrir, garder, racheter ou alimenter une assurance-vie à 60 ans : horizon, fiscalité avant et après 8 ans, transmission, frais et démarche.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Assurance-vie à 60 ans", "/guide/assurance-vie-a-60-ans-ou-a-la-retraite"],
    ],
  },
  {
    path: "/guide/assurance-vie-apres-70-ans-fiscalite-succession",
    title: "Assurance-vie après 70 ans : fiscalité et succession (757 B)",
    description:
      "Primes versées après 70 ans : abattement global de 30 500 €, intérêts exonérés, clause bénéficiaire, déclaration et exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Assurance-vie après 70 ans", "/guide/assurance-vie-apres-70-ans-fiscalite-succession"],
    ],
  },
  {
    path: "/guide/declarer-rachat-assurance-vie-sortie-per",
    title: "Déclarer un rachat d'assurance-vie ou une sortie de PER",
    description:
      "IFU, acompte, option pour le barème, cases de report, pièces à conserver : déclarer un rachat d'assurance-vie ou une sortie de PER, avec exemples.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Déclarer un rachat ou une sortie de PER", "/guide/declarer-rachat-assurance-vie-sortie-per"],
    ],
  },
  {
    path: "/guide/investir-100000-euros-pour-la-retraite",
    title: "Investir 100 000 € pour la retraite : démarche selon l'âge",
    description:
      "Fonds de sécurité, horizon, TMI, répartition entre PER, assurance-vie, PEA et immobilier : méthode en 7 étapes et 3 profils chiffrés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Investir 100 000 € pour la retraite", "/guide/investir-100000-euros-pour-la-retraite"],
    ],
  },
  {
    path: "/guide/transferer-son-pea-procedure-frais",
    title: "Transférer son PEA : procédure, délais et frais à comparer",
    description:
      "Transférer son PEA sans le clôturer ni perdre son ancienneté : étapes, documents, frais de transfert plafonnés et calcul pour savoir si ça vaut le coup.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Transférer son PEA", "/guide/transferer-son-pea-procedure-frais"],
    ],
  },
  {
    path: "/guide/sortir-du-pea-a-la-retraite-retrait-rente",
    title: "Sortir du PEA à la retraite : retraits, rente et fiscalité",
    description:
      "Retraits partiels après 5 ans sans clôture, rente viagère, retrait avant 5 ans : procédure, fiscalité et deux cas chiffrés pour le PEA.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Sortir du PEA à la retraite", "/guide/sortir-du-pea-a-la-retraite-retrait-rente"],
    ],
  },
  {
    path: "/guide/scpi-ou-lmnp-pour-completer-sa-retraite",
    title: "SCPI ou LMNP pour compléter sa retraite : comment choisir ?",
    description:
      "Gestion, ticket, liquidité, fiscalité et risques : comparatif décisionnel SCPI ou LMNP en résidence gérée, avec un exemple chiffré sans promesse.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["SCPI ou LMNP", "/guide/scpi-ou-lmnp-pour-completer-sa-retraite"],
    ],
  },
  {
    path: "/guide/comment-choisir-une-scpi-checklist",
    title: "Comment choisir une SCPI : la check-list avant de souscrire",
    description:
      "Guide d'achat SCPI : comment choisir, quelle SCPI selon son profil, direct, assurance-vie ou PER, alternatives, coût réel et étapes de souscription.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Choisir une SCPI", "/guide/comment-choisir-une-scpi-checklist"],
    ],
  },
  {
    path: "/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations",
    title: "Revenus locatifs et retraite : cumul, impôts, cotisations",
    description:
      "Peut-on cumuler pension et loyers ? Impôts, prélèvements sociaux, effet sur le revenu fiscal de référence : un cas chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Revenus locatifs et retraite", "/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations"],
    ],
  },
  {
    path: "/guide/demande-de-retraite-demarches-calendrier",
    title: "Demande de retraite : démarches et calendrier mois par mois",
    description:
      "Quand déposer sa demande de retraite, quels documents, date d'effet et premier versement : le calendrier mois par mois avant le départ.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Demande de retraite", "/guide/demande-de-retraite-demarches-calendrier"],
    ],
  },
  {
    path: "/guide/retraite-anticipee-carriere-longue-conditions",
    title: "Retraite anticipée carrière longue : conditions et démarche",
    description:
      "Début d'activité, trimestres cotisés, attestation, pièges : les conditions de la retraite anticipée pour carrière longue, et son effet sur l'épargne.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Carrière longue", "/guide/retraite-anticipee-carriere-longue-conditions"],
    ],
  },
  {
    path: "/guide/pension-de-reversion-conditions-demarche",
    title: "Pension de réversion : conditions, plafond et démarche",
    description:
      "Qui y a droit, quel taux, quel plafond de ressources, quels documents : la pension de réversion expliquée, avec un exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Pension de réversion", "/guide/pension-de-reversion-conditions-demarche"],
    ],
  },
  {
    path: "/guide/declarer-pension-de-retraite-impots-abattement",
    title: "Déclarer sa pension de retraite aux impôts : guide pas à pas",
    description:
      "Pensions pré-remplies, abattement de 10 % avec plancher et plafond, cases 1AS/1BS, prélèvement à la source : la démarche et les pièges, avec exemples chiffrés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Déclarer sa pension de retraite aux impôts", "/guide/declarer-pension-de-retraite-impots-abattement"],
    ],
  },
  {
    path: "/guide/csg-retraite-taux-selon-revenu-fiscal",
    title: "CSG retraite : quel taux selon votre revenu fiscal ?",
    description:
      "Taux zéro, 3,8 %, 6,6 % ou 8,3 % : seuils de revenu fiscal de référence, lecture de l'avis d'imposition, franchissement de seuil et exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["CSG sur la retraite : quel taux selon le revenu fiscal ?", "/guide/csg-retraite-taux-selon-revenu-fiscal"],
    ],
  },
  {
    path: "/guide/indemnite-depart-retraite-impot-que-faire",
    title: "Indemnité de départ à la retraite : impôt et que faire",
    description:
      "Départ volontaire ou mise à la retraite : fiscalité de l'indemnité, déclaration, quotient, versement sur PER et usages possibles, avec exemples chiffrés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Indemnité de départ à la retraite : impôt et usages", "/guide/indemnite-depart-retraite-impot-que-faire"],
    ],
  },
  {
    path: "/guide/debloquer-pee-perco-depart-retraite",
    title: "Débloquer son PEE et son PERCO au départ en retraite",
    description:
      "PEE, PERCO, PER collectif à la retraite : ce qui est disponible, fiscalité de la sortie, démarche auprès du teneur de compte, délais et transfert vers un PER.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Débloquer son PEE et son PERCO à la retraite", "/guide/debloquer-pee-perco-depart-retraite"],
    ],
  },
  {
    path: "/guide/retraite-progressive-demarche-delais-employeur",
    title: "Retraite progressive : démarche, employeur et délais",
    description:
      "Retraite progressive : conditions, lettre à l'employeur, demande à la caisse, délais et calcul de la fraction de pension, avec un calendrier daté.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite progressive : la démarche et les délais", "/guide/retraite-progressive-demarche-delais-employeur"],
    ],
  },
  {
    path: "/guide/racheter-des-trimestres-demarche-option-deduction",
    title: "Racheter des trimestres : démarche, option et déduction",
    description:
      "Racheter des trimestres de retraite : étapes de la demande, choix de l'option, étalement du paiement et déduction fiscale, avec un exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Racheter des trimestres : la démarche", "/guide/racheter-des-trimestres-demarche-option-deduction"],
    ],
  },
  {
    path: "/guide/rachat-de-trimestres-ou-per-que-choisir",
    title: "Rachat de trimestres ou PER : que choisir ?",
    description:
      "Rachat de trimestres ou PER : comparaison de la déduction, de la liquidité, de la transmission et du gain en euros, sur un exemple fictif chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Rachat de trimestres ou PER : que choisir ?", "/guide/rachat-de-trimestres-ou-per-que-choisir"],
    ],
  },
  {
    path: "/guide/reconstitution-de-carriere-demande-justificatifs",
    title: "Reconstitution de carrière : demande et justificatifs",
    description:
      "Reconstituer sa carrière retraite : démarche en ligne, justificatifs période par période, bulletins introuvables, interlocuteurs et délais.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Reconstitution de carrière : comment la demander", "/guide/reconstitution-de-carriere-demande-justificatifs"],
    ],
  },
  {
    path: "/guide/majoration-pension-enfants-trimestres-maternite",
    title: "Majoration de pension pour enfants : trimestres et démarches",
    description:
      "Trimestres maternité et éducation, congé parental, majoration de 10 % dès 3 enfants : ce qui est automatique, les pièces à fournir et un exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Majoration de pension pour enfants et trimestres maternité", "/guide/majoration-pension-enfants-trimestres-maternite"],
    ],
  },
  {
    path: "/guide/cumul-emploi-retraite-demarches-declarations",
    title: "Cumul emploi-retraite : démarches et déclarations pas à pas",
    description:
      "Conditions, déclaration à la Carsat dans le mois, délai de 6 mois chez le dernier employeur, plafond et droits nouveaux : la marche à suivre chiffrée.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Cumul emploi-retraite : démarches et déclarations", "/guide/cumul-emploi-retraite-demarches-declarations"],
    ],
  },
  {
    path: "/guide/retraite-a-l-etranger-pension-impot-demarches",
    title: "Retraite à l'étranger : pension, impôts et démarches",
    description:
      "Faire verser sa pension française à l'étranger : certificat d'existence, résidence fiscale, CSG, assurance maladie, épargne. Les vérifications avant de partir.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite à l'étranger : pension, impôts, démarches", "/guide/retraite-a-l-etranger-pension-impot-demarches"],
    ],
  },
  {
    path: "/guide/retraite-frontalier-demande-pensions-plusieurs-pays",
    title: "Retraite de frontalier : demander ses pensions en plusieurs pays",
    description:
      "Carrière en France, Suisse, Luxembourg ou Belgique : où déposer la demande, totalisation des périodes, calcul au prorata, impôts, limites. Exemple chiffré.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite de frontalier : pensions de plusieurs pays", "/guide/retraite-frontalier-demande-pensions-plusieurs-pays"],
    ],
  },
  {
    path: "/guide/investir-50000-euros-pour-la-retraite",
    title: "Investir 50 000 € pour la retraite : par où commencer ?",
    description:
      "50 000 € à placer pour la retraite : réserve, plafond PER, PEA, assurance-vie ou SCPI selon l'âge et la TMI. Trois profils composites chiffrés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Investir 50 000 € pour la retraite", "/guide/investir-50000-euros-pour-la-retraite"],
    ],
  },
  {
    path: "/guide/investir-200000-euros-pour-la-retraite",
    title: "Investir 200 000 € pour la retraite : diversifier",
    description:
      "200 000 € à placer pour la retraite : garanties par établissement, enveloppes, ordre de remplissage, immobilier ou financier, fiscalité et transmission.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Investir 200 000 € pour la retraite", "/guide/investir-200000-euros-pour-la-retraite"],
    ],
  },
  {
    path: "/guide/ouvrir-un-pea-a-60-ans-ou-plus",
    title: "Ouvrir un PEA à 60 ans ou plus : est-ce utile ?",
    description:
      "Ouvrir un PEA à 60 ans ou plus : pas d'âge limite, horizon de 5 ans, plafonds, PEA-PME, étapes d'ouverture et exemple chiffré avec frais.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Ouvrir un PEA à 60 ans ou plus", "/guide/ouvrir-un-pea-a-60-ans-ou-plus"],
    ],
  },
  {
    path: "/guide/ouvrir-assurance-vie-luxembourgeoise-etapes",
    title: "Ouvrir une assurance-vie luxembourgeoise : étapes",
    description:
      "Ouvrir une assurance-vie luxembourgeoise : intermédiaire, dossier, déclaration du contrat (3916), frais et fiscalité française identique.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Ouvrir une assurance-vie luxembourgeoise", "/guide/ouvrir-assurance-vie-luxembourgeoise-etapes"],
    ],
  },
  {
    path: "/guide/modifier-clause-beneficiaire-assurance-vie-demarche",
    title: "Modifier la clause bénéficiaire d'une assurance-vie : démarche",
    description:
      "Modifier sa clause bénéficiaire d'assurance-vie : courrier, avenant ou espace en ligne, bénéficiaire acceptant, pièces, délais et pièges à éviter.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Modifier la clause bénéficiaire d'une assurance-vie", "/guide/modifier-clause-beneficiaire-assurance-vie-demarche"],
    ],
  },
  {
    path: "/guide/pret-viager-hypothecaire-ou-viager-retraite",
    title: "Prêt viager hypothécaire ou viager : que choisir ?",
    description:
      "Prêt viager hypothécaire : conditions, montant avancé, intérêts capitalisés, remboursement au décès, frais, et comparaison avec le viager occupé ou libre.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Prêt viager hypothécaire ou viager : que choisir ?", "/guide/pret-viager-hypothecaire-ou-viager-retraite"],
    ],
  },
  {
    path: "/guide/vendre-sa-residence-principale-completer-retraite",
    title: "Vendre sa résidence principale pour sa retraite : le guide",
    description:
      "Vendre sa résidence principale pour compléter sa retraite : plus-value exonérée, vendre et louer ou racheter plus petit, frais, capital et succession.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Vendre sa résidence principale pour compléter sa retraite", "/guide/vendre-sa-residence-principale-completer-retraite"],
    ],
  },
  {
    path: "/guide/scpi-demembrement-temporaire-retraite",
    title: "SCPI en démembrement temporaire : nue-propriété et retraite",
    description:
      "SCPI en nue-propriété sur 5 à 15 ans : décote, pas de revenus pendant la durée, IFI, reconstitution de la pleine propriété, risques et profils concernés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["SCPI en démembrement temporaire avant la retraite", "/guide/scpi-demembrement-temporaire-retraite"],
    ],
  },
  {
    path: "/retraite-par-capitalisation",
    title: "Retraite par capitalisation : étapes, profils et guides",
    description:
      "Construire une retraite par capitalisation : comprendre, chiffrer, comparer les placements, se lancer, puis retirer. Guides par étape et par profil.",
    breadcrumb: [["Accueil", "/"], ["Retraite par capitalisation", "/retraite-par-capitalisation"]],
    jsonLd: "hub",
  },
  {
    path: "/accompagnement-retraite-capitalisation",
    title: "Accompagnement retraite par capitalisation | Capital Retraite",
    description:
      "Construire sa retraite par capitalisation avec un accompagnement : étapes, documents remis, ce qui est inclus et ce qui ne l'est pas, questions fréquentes.",
    breadcrumb: [["Accueil", "/"], ["Accompagnement", "/accompagnement-retraite-capitalisation"]],
    jsonLd: "offre",
  },
  {
    path: "/comment-nous-travaillons",
    title: "Comment nous travaillons : méthode et rémunération",
    description:
      "Notre méthode, la façon dont nous sommes rémunérés et les conflits d'intérêts possibles, à connaître avant de nous confier un dossier retraite.",
    breadcrumb: [["Accueil", "/"], ["Comment nous travaillons", "/comment-nous-travaillons"]],
  },
  {
    path: "/notre-histoire",
    title: "Notre histoire : des professions libérales à tous les actifs",
    description:
      "Cabinet de gestion de patrimoine depuis 2021, d'abord au service des professions libérales, aujourd'hui de tous les actifs qui préparent leur retraite.",
    breadcrumb: [["Accueil", "/"], ["Notre histoire", "/notre-histoire"]],
  },
  {
    path: "/pour-qui-retraite-capitalisation",
    title: "Retraite par capitalisation : pour qui, pour qui pas ?",
    description:
      "À qui convient la retraite par capitalisation, dans quels cas elle n'est pas la priorité, et les questions à se poser avant de commencer à épargner.",
    breadcrumb: [["Accueil", "/"], ["Pour qui, pour qui pas", "/pour-qui-retraite-capitalisation"]],
  },
  {
    path: "/guide/retraite-par-capitalisation-guide-complet",
    title: "Retraite par capitalisation : le guide complet (2026)",
    h1: "Retraite par capitalisation : le guide complet",
    description:
      "Définition, fonctionnement, enveloppes en France, pays étrangers, risques, fiscalité et plan d'action : le guide complet de la retraite par capitalisation.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_PILIER,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite par capitalisation : le guide complet", "/guide/retraite-par-capitalisation-guide-complet"],
    ],
  },
  {
    path: "/guide/capitalisation-ou-repartition-differences-risques",
    title: "Capitalisation ou répartition : différences et risques",
    h1: "Capitalisation ou répartition : différences, rendement, risques",
    description:
      "Répartition ou capitalisation : principes, rendement, risques, transition d'un système à l'autre. Tableau comparatif et sources officielles.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_REPARTITION_VS,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Capitalisation ou répartition : différences et risques", "/guide/capitalisation-ou-repartition-differences-risques"],
    ],
  },
  {
    path: "/guide/retraite-par-capitalisation-en-france-quelles-enveloppes",
    title: "Retraite par capitalisation en France : quelles enveloppes ?",
    h1: "Retraite par capitalisation en France : quelles enveloppes ?",
    description:
      "Existe-t-elle en France ? PER, épargne salariale, RAFP, assurance-vie, PEA, immobilier : le tableau des enveloppes de capitalisation et leurs limites.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_FRANCE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite par capitalisation en France : quelles enveloppes ?", "/guide/retraite-par-capitalisation-en-france-quelles-enveloppes"],
    ],
  },
  {
    path: "/guide/retraite-par-capitalisation-pays-etrangers-enseignements",
    title: "Retraite par capitalisation à l'étranger : pays et leçons",
    h1: "Retraite par capitalisation à l'étranger : pays et enseignements",
    description:
      "Pays-Bas, Danemark, Suède, Royaume-Uni, Australie, Chili : actifs des fonds de pension, taux de remplacement OCDE et enseignements prudents pour la France.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_PAYS,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite par capitalisation à l'étranger : pays et leçons", "/guide/retraite-par-capitalisation-pays-etrangers-enseignements"],
    ],
  },
  {
    path: "/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor",
    title: "Retraite par répartition en danger ? Ce que dit le COR",
    h1: "La retraite par répartition est-elle en danger ? Ce que dit le COR",
    description:
      "Déficit projeté, âge de départ, ratio actifs/retraités : ce que disent le COR et les chiffres officiels sur l'avenir de la répartition, avec leurs incertitudes.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_DANGER,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite par répartition en danger ? Ce que dit le COR", "/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor"],
    ],
  },
  {
    path: "/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu",
    title: "Combien capitaliser pour sa retraite ? 3 scénarios chiffrés",
    h1: "Combien capitaliser pour sa retraite : trois scénarios chiffrés",
    description:
      "Sans compter sur la pension : capital à constituer et effort mensuel selon l'âge, pour un rendement réel de 0, 2 ou 4 % par an, avec trois cas types.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_COMBIEN,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Combien capitaliser pour sa retraite : trois scénarios", "/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu"],
    ],
  },
  {
    path: "/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale",
    title: "Pourquoi la retraite par capitalisation est devenue vitale",
    h1: "Pourquoi la retraite par capitalisation est-elle devenue vitale ?",
    description:
      "Vieillissement, ratio cotisants/retraités, taux de remplacement, réformes, inflation, longévité : les raisons de compléter sa pension, chiffrées et sourcées.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_POURQUOI,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Pourquoi la retraite par capitalisation est devenue vitale", "/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale"],
    ],
  },
  {
    path: "/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change",
    title: "Ratio cotisants/retraités : ce que le vieillissement change",
    h1: "Ratio cotisants/retraités : ce que le vieillissement change pour votre retraite",
    description:
      "De 3,6 actifs pour un senior en 2009 à 1,6 en 2070 selon le COR : ce que ce ratio mesure, ce qu'il ne dit pas, et ce que cela change pour épargner.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_RATIO,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Ratio cotisants/retraités : ce que le vieillissement change", "/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change"],
    ],
  },
  {
    path: "/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu",
    title: "Taux de remplacement en baisse : quel revenu à la retraite ?",
    h1: "Taux de remplacement en baisse : quel revenu garder à la retraite ?",
    description:
      "Pension moyenne rapportée au revenu d'activité : 54,6 % en 2025, 45,3 % en 2070 selon le COR. Comment lire ce taux et chiffrer l'écart à combler.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_REMPLACEMENT,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Taux de remplacement en baisse : quel revenu à la retraite ?", "/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu"],
    ],
  },
  {
    path: "/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change",
    title: "Réformes des retraites depuis 1993 : ce qui a changé",
    h1: "Réformes des retraites depuis 1993 : ce qui a changé pour votre pension",
    description:
      "1993, 2003, 2010, 2014, 2023, suspension de 2026 : la chronologie des réformes, ce qu'elles ont changé et pourquoi les règles peuvent encore évoluer.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_REFORMES,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Réformes des retraites depuis 1993 : ce qui a changé", "/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change"],
    ],
  },
  {
    path: "/guide/droits-a-la-retraite-futurs-incertitude-que-verifier",
    title: "Droits à la retraite futurs : incertitudes et vérifications",
    h1: "Vos droits à la retraite futurs sont-ils certains ? Ce qui est connu, ce qui ne l'est pas",
    description:
      "Âge, durée, indexation, fiscalité : ce qui est acquis et ce qui peut changer dans vos droits futurs, et les vérifications à faire sur info-retraite.fr.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_INCERTITUDE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Droits à la retraite futurs : incertitudes et vérifications", "/guide/droits-a-la-retraite-futurs-incertitude-que-verifier"],
    ],
  },
  {
    path: "/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat",
    title: "Inflation et retraite : pension, capital et pouvoir d'achat",
    h1: "Inflation et retraite : que devient le pouvoir d'achat de la pension et du capital ?",
    description:
      "Revalorisation des pensions, érosion d'un capital ou d'une rente : à 2 % d'inflation, 1 000 € perdent environ 40 % de pouvoir d'achat en 25 ans. Parades.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_INFLATION,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Inflation et retraite : pension, capital et pouvoir d'achat", "/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat"],
    ],
  },
  {
    path: "/guide/esperance-de-vie-retraite-longue-comment-la-financer",
    title: "Espérance de vie et retraite : financer 25 à 30 ans de pension",
    h1: "Espérance de vie et retraite : comment financer 25 à 30 ans sans pension complète ?",
    description:
      "À 60 ans, 23,9 ans à vivre pour un homme et 27,9 ans pour une femme (INSEE 2025) : ce que cela implique pour financer sa retraite, calculs à l'appui.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_LONGEVITE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Espérance de vie et retraite : financer 25 à 30 ans de pension", "/guide/esperance-de-vie-retraite-longue-comment-la-financer"],
    ],
  },
  {
    path: "/guide/repartition-et-capitalisation-complementaires-quelle-part",
    title: "Répartition et capitalisation : complémentaires, quelle part ?",
    h1: "Répartition et capitalisation : deux piliers complémentaires, quelle part pour chacun ?",
    description:
      "Répartition et capitalisation ne s'opposent pas : risques différents, rôles complémentaires, exemples de répartition des sources de revenu à la retraite.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_COMPLEMENTARITE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Répartition et capitalisation : complémentaires, quelle part ?", "/guide/repartition-et-capitalisation-complementaires-quelle-part"],
    ],
  },
  {
    path: "/guide/retraite-par-capitalisation-que-faire-selon-son-age",
    title: "Retraite par capitalisation : que faire à 30, 40, 50, 60 ans",
    h1: "Retraite par capitalisation : par où commencer à 30, 40, 50 ou 60 ans ?",
    description:
      "Horizon, effort mensuel, placements : ce qui change avec l'âge. Repères chiffrés à 30, 40, 50, 55 et 60 ans pour capitaliser, et plan d'action.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_V_AGE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite par capitalisation : que faire à 30, 40, 50, 60 ans", "/guide/retraite-par-capitalisation-que-faire-selon-son-age"],
    ],
  },
  {
    path: "/guide/risques-retraite-par-capitalisation-inflation-krach-longevite",
    title: "Risques de la retraite par capitalisation : inflation, krach",
    h1: "Risques de la retraite par capitalisation : inflation, krach, longévité",
    description:
      "Inflation, krach, ordre des rendements, longévité, frais, changement de règles : les risques d'une retraite par capitalisation, et comment les réduire.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_RISQUES,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Risques de la retraite par capitalisation : inflation, krach", "/guide/risques-retraite-par-capitalisation-inflation-krach-longevite"],
    ],
  },
  {
    path: "/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea",
    title: "Fiscalité de la retraite par capitalisation : PER, AV, PEA",
    h1: "Fiscalité de la retraite par capitalisation : PER, assurance-vie, PEA",
    description:
      "Déduction à l'entrée, imposition à la sortie : fiscalité comparée du PER, de l'assurance-vie et du PEA, avec les prélèvements sociaux de 18,6 % et 17,2 %.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_FISCALITE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Fiscalité de la retraite par capitalisation : PER, AV, PEA", "/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea"],
    ],
  },
  {
    path: "/guide/capitalisation-retraite-fonctionnaires-independants-cadres",
    title: "Capitaliser sa retraite : fonctionnaire, indépendant, cadre",
    h1: "Capitaliser sa retraite : fonctionnaires, indépendants, cadres",
    description:
      "RAFP et PER, anciens contrats Madelin, Agirc-Arrco : compléter sa retraite par capitalisation selon son statut : fonctionnaire, indépendant ou cadre.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_STATUTS,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Capitaliser sa retraite : fonctionnaire, indépendant, cadre", "/guide/capitalisation-retraite-fonctionnaires-independants-cadres"],
    ],
  },
  {
    path: "/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas",
    title: "Construire sa retraite par capitalisation : plan pas à pas",
    h1: "Construire sa retraite par capitalisation : plan pas à pas",
    description:
      "Les étapes pour capitaliser en vue de la retraite : objectif, placements, ETF, SCPI, LMNP, couple, erreurs fréquentes et check-list.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    faq: FAQ_PLAN,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Construire sa retraite par capitalisation : plan pas à pas", "/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas"],
    ],
  },
  {
    path: "/guide/combien-coute-une-retraite-par-capitalisation",
    title: "Combien coûte une retraite par capitalisation ? Frais réels",
    description:
      "Frais d'entrée, de gestion, de supports, de conseil et fiscalité de sortie : le coût global d'un plan de capitalisation, chiffré sur 20 ans à 300 €/mois.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Coût d'une retraite par capitalisation", "/guide/combien-coute-une-retraite-par-capitalisation"],
    ],
  },
  {
    path: "/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite",
    title: "Frais de gestion : effet sur 20 ans d'épargne retraite",
    description:
      "Capital final selon les frais (0,3 à 2,5 %) et l'horizon (10, 20, 30 ans) à 300 €/mois : part absorbée, règle du point de frais, lecture d'un relevé.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Effet des frais sur 20 ans", "/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite"],
    ],
  },
  {
    path: "/guide/sept-erreurs-plan-capitalisation-retraite",
    title: "7 erreurs d'un plan de capitalisation retraite : coût et parade",
    description:
      "Commencer trop tard, frais élevés, 100 % fonds euros, vendre après une baisse, concentration, fiscalité, absence de réserve : coût chiffré et parade.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["7 erreurs de capitalisation", "/guide/sept-erreurs-plan-capitalisation-retraite"],
    ],
  },
  {
    path: "/guide/inconvenients-retraite-par-capitalisation",
    title: "Inconvénients de la retraite par capitalisation : risques",
    description:
      "Risque de marché, de séquence, inflation, longévité, frais, PER bloqué : les inconvénients de la capitalisation, chiffrés, avec parades et limites.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Inconvénients de la capitalisation", "/guide/inconvenients-retraite-par-capitalisation"],
    ],
  },
  {
    path: "/guide/krach-avant-la-retraite-que-faire",
    title: "Krach avant la retraite : que faire ? Scénarios chiffrés",
    description:
      "Une forte baisse juste avant le départ pèse sur votre capital. Scénarios chiffrés, effet de séquence, parades et check-list, sans promesse de rendement.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Krach avant la retraite", "/guide/krach-avant-la-retraite-que-faire"],
    ],
  },
  {
    path: "/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision",
    title: "PER, assurance-vie, PEA ou SCPI : matrice de décision",
    description:
      "PER, assurance-vie, PEA ou SCPI pour capitaliser : matrice sur dix critères, arbre de décision en cinq étapes et quatre cas chiffrés. Mise à jour décembre 2026.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Matrice de décision des enveloppes", "/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision"],
    ],
  },
  {
    path: "/guide/capitalisation-individuelle-collective-fonds-de-pension",
    title: "Capitalisation individuelle, collective, fonds de pension",
    description:
      "Capitalisation individuelle, collective ou fonds de pension : gouvernance, frais, abondement, portabilité, RAFP et risque comparés, avec exemples chiffrés.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Individuelle, collective, fonds de pension", "/guide/capitalisation-individuelle-collective-fonds-de-pension"],
    ],
  },
  {
    path: "/guide/capitaliser-immobilier-ou-bourse-retraite",
    title: "Immobilier ou bourse pour la retraite : comparatif chiffré",
    description:
      "Bourse (ETF), locatif direct ou SCPI : frais, levier, liquidité, fiscalité et exemple chiffré sur 20 ans à capital égal, hypothèses affichées.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Immobilier ou bourse", "/guide/capitaliser-immobilier-ou-bourse-retraite"],
    ],
  },
  {
    path: "/guide/avis-per-retraite-ce-que-disent-les-chiffres",
    title: "Avis PER retraite : ce que disent les chiffres",
    description:
      "Avis PER retraite : pourquoi les avis en ligne trompent, notre grille de notation sur 5 critères, chiffres d'adoption officiels, limites et conflits d'intérêts.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Avis PER retraite", "/guide/avis-per-retraite-ce-que-disent-les-chiffres"],
    ],
  },
  {
    path: "/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres",
    title: "Avis assurance-vie retraite : ce que disent les chiffres",
    description:
      "Avis assurance-vie retraite : biais des avis en ligne, grille de notation sur 5 critères, fiscalité après 8 ans, transmission, limites et conflits d'intérêts.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Avis assurance-vie retraite", "/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres"],
    ],
  },
  {
    path: "/guide/avis-fonds-euros-etf-monde-scpi-retraite",
    title: "Avis fonds en euros, ETF monde, SCPI pour la retraite",
    description:
      "Avis fonds en euros, ETF monde, SCPI pour la retraite : grille de notation en 5 critères, ordres de grandeur de rendement, frais, risques, aucun produit nommé.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Avis fonds euros, ETF monde, SCPI", "/guide/avis-fonds-euros-etf-monde-scpi-retraite"],
    ],
  },
  {
    path: "/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil",
    title: "Meilleures façons de capitaliser pour sa retraite selon profil",
    description:
      "Meilleures façons de capitaliser pour sa retraite : 5 profils chiffrés (cadre, fonctionnaire, indépendant, 58 ans, couple), priorités et limites.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Meilleures façons de capitaliser, par profil", "/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil"],
    ],
  },
  {
    path: "/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation",
    title: "Choisir un PER, assurance-vie, courtier PEA, SCPI : grille",
    description:
      "Grille de notation sur 100 points pour choisir un PER, une assurance-vie, un courtier PEA ou une SCPI : critères, seuils, exemples fictifs, fiche à remplir.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Grille de notation PER, assurance-vie, PEA, SCPI", "/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation"],
    ],
  },
  {
    path: "/proteger-son-epargne",
    title: "Protéger son épargne : garanties, risques, inflation, impôts",
    h1: "Protéger son épargne : garanties, risques et réflexes utiles",
    description:
      "Banque, assureur ou courtier défaillant, krach, inflation, nouvelle taxe : ce qui protège votre épargne, ses limites et les guides pour aller plus loin.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_HUB,
    breadcrumb: [["Accueil", "/"], ["Protéger son épargne", "/proteger-son-epargne"]],
  },
  {
    path: "/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite",
    title: "Garantie des dépôts : 100 000 € par banque, faillite",
    h1: "Garantie des dépôts : 100 000 € par banque, et si elle fait faillite ?",
    description:
      "Garantie des dépôts (FGDR) : plafond de 100 000 € par banque, comptes couverts ou non, délai d'indemnisation, cas des comptes joints et de l'assurance-vie.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_DEPOTS,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Garantie des dépôts : 100 000 € par banque", "/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite"],
    ],
  },
  {
    path: "/guide/garantie-assurance-vie-fgap-faillite-assureur",
    title: "Assurance-vie : faillite de l'assureur et garantie FGAP",
    h1: "Assurance-vie : que se passe-t-il si l'assureur fait faillite ?",
    description:
      "Que devient une assurance-vie si l'assureur fait faillite ? Garantie FGAP, plafonds, actifs cantonnés, contrats luxembourgeois, ce qui reste exposé.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_AV,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Assurance-vie : faillite de l'assureur, FGAP", "/guide/garantie-assurance-vie-fgap-faillite-assureur"],
    ],
  },
  {
    path: "/guide/garantie-des-titres-pea-compte-titres-faillite-courtier",
    title: "Garantie des titres : PEA, compte-titres, faillite courtier",
    h1: "Garantie des titres : PEA, compte-titres et faillite du courtier",
    description:
      "Faillite de la banque ou du courtier : garantie des titres du PEA et du compte-titres, plafonds, délais, ce qui n'est pas couvert (la baisse de valeur).",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_TITRES,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Garantie des titres : PEA et compte-titres", "/guide/garantie-des-titres-pea-compte-titres-faillite-courtier"],
    ],
  },
  {
    path: "/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque",
    title: "Fonds en euros ou unités de compte : où est le risque ?",
    h1: "Fonds en euros ou unités de compte : où est vraiment le risque ?",
    description:
      "Fonds en euros et unités de compte : qui garantit quoi, quels risques réels (assureur, perte en capital, rendement), exemple chiffré et limites.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_FONDS_EUROS,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Fonds euros ou unités de compte : le risque", "/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque"],
    ],
  },
  {
    path: "/guide/proteger-son-epargne-de-l-inflation",
    title: "Protéger son épargne de l'inflation : ce qui compte",
    h1: "Protéger son épargne de l'inflation : ce qui joue sur le pouvoir d'achat",
    description:
      "Inflation et épargne : pouvoir d'achat, rendement réel, livrets, fonds euros, actions, immobilier, exemple chiffré sur 20 ans, sans promesse.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_INFLATION,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Protéger son épargne de l'inflation", "/guide/proteger-son-epargne-de-l-inflation"],
    ],
  },
  {
    path: "/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition",
    title: "Diversifier son épargne : combien de contrats, quelle part",
    h1: "Diversifier son épargne : combien de contrats, quelle répartition ?",
    description:
      "Diversifier son épargne : établissements, plafonds de garantie, nombre de contrats, classes d'actifs et trois scénarios de répartition, sans conseil.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_DIVERSIFIER,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Diversifier son épargne : contrats, répartition", "/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition"],
    ],
  },
  {
    path: "/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie",
    title: "Nouvelle taxe, blocage assurance-vie : ce qui peut changer",
    h1: "Nouvelle taxe, blocage de l'assurance-vie : ce qui peut changer, ce qui protège",
    description:
      "Nouvelle taxe sur l'épargne ? Blocage de l'assurance-vie (loi Sapin 2) ? Ce qui peut changer, ce qui protège (antériorité fiscale), exemples datés.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_FISCAL,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Taxe, blocage de l'assurance-vie : ce qui change", "/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie"],
    ],
  },
  {
    path: "/guide/securiser-son-capital-avant-la-retraite-glissement-progressif",
    title: "Sécuriser son capital avant la retraite : glissement",
    h1: "Sécuriser son capital avant la retraite : le glissement progressif",
    description:
      "Sécuriser son capital avant la retraite : glissement progressif, séquence des rendements, exemple chiffré, réserve de retraits, limites et inflation.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_SECURISER,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Sécuriser son capital avant la retraite", "/guide/securiser-son-capital-avant-la-retraite-glissement-progressif"],
    ],
  },
  {
    path: "/guide/mon-epargne-est-elle-protegee-checklist",
    title: "Mon épargne est-elle protégée ? Check-list en 12 points",
    h1: "Mon épargne est-elle protégée ? La check-list en 12 points",
    description:
      "Mon épargne est-elle protégée ? 12 points à vérifier : garanties par établissement, plafonds, délais, assureur, titres, liquidité, inflation, fiscalité.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_P_CHECKLIST,
    breadcrumb: [
      ["Accueil", "/"],
      ["Protéger son épargne", "/proteger-son-epargne"],
      ["Mon épargne est-elle protégée ? Check-list", "/guide/mon-epargne-est-elle-protegee-checklist"],
    ],
  },
  {
    path: "/contact",
    title: "Contact : parlons de votre retraite | Capital Retraite",
    description:
      "Un entretien de 15 minutes pour faire le point sur votre retraite, sans engagement. Prenez rendez-vous en ligne ou écrivez-nous.",
    breadcrumb: [["Accueil", "/"], ["Contact", "/contact"]],
  },
  {
    path: "/guide/per-entreprise-ou-per-individuel",
    title: "PER d'entreprise ou PER individuel : lequel choisir ?",
    description:
      "PER collectif ou PER individuel : abondement, frais, supports, déblocage, et que faire du plan d'entreprise quand on quitte son employeur. Comparatif détaillé.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PER d'entreprise ou individuel", "/guide/per-entreprise-ou-per-individuel"],
    ],
  },
  {
    path: "/guide/choisir-intermediaire-assurance-vie-luxembourgeoise",
    title: "Assurance-vie luxembourgeoise : par qui passer, quel coût ?",
    description:
      "Courtier, conseiller, banque privée ou plateforme : rémunération de l'intermédiaire, frais réels d'une assurance-vie luxembourgeoise et questions à poser avant de signer.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Choisir son intermédiaire (assurance-vie luxembourgeoise)", "/guide/choisir-intermediaire-assurance-vie-luxembourgeoise"],
    ],
  },
  {
    path: "/guide/comment-choisir-son-contrat-de-capitalisation",
    title: "Contrat de capitalisation : comment le choisir ? Guide d'achat",
    description:
      "Comment choisir un contrat de capitalisation : critères, différences avec l'assurance-vie, le PER et le PEA, coût réel, donation, succession et étapes de souscription.",
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Choisir son contrat de capitalisation", "/guide/comment-choisir-son-contrat-de-capitalisation"],
    ],
  },
  {
    path: "/guide/per-erreurs-couteuses-sortie-capital-cas-chiffres",
    title: "PER : les 7 erreurs coûteuses, chiffrées | Capital Retraite",
    description:
      "PER à la retraite : sept erreurs qui coûtent cher (TMI, sortie en capital, case 6NS, frais, plafonds) chiffrées sur trois profils de retraités.",
    faq: FAQ_C_PER,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["PER : 7 erreurs coûteuses chiffrées", "/guide/per-erreurs-couteuses-sortie-capital-cas-chiffres"],
    ],
  },
  {
    path: "/guide/scpi-retraite-rendement-net-apres-impot-cas-chiffres",
    title: "SCPI à la retraite : rendement net après impôt, cas chiffrés",
    description:
      "Combien rapporte une SCPI à un retraité ? Rendement brut, impôt, micro-foncier, frais d'entrée et CSG : cas chiffrés selon la TMI.",
    faq: FAQ_C_SCPI,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["SCPI : rendement net après impôt", "/guide/scpi-retraite-rendement-net-apres-impot-cas-chiffres"],
    ],
  },
  {
    path: "/guide/rachat-trimestres-pieges-delai-amortissement-cas-chiffres",
    title: "Rachat de trimestres : 6 pièges et délai d'amortissement",
    description:
      "Rachat de trimestres : les six pièges (option, carrière longue, âge, délais, déduction), le délai pour être remboursé et les alternatives chiffrées.",
    faq: FAQ_C_RACHAT,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Rachat de trimestres : 6 pièges chiffrés", "/guide/rachat-trimestres-pieges-delai-amortissement-cas-chiffres"],
    ],
  },
  {
    path: "/guide/assurance-vie-retraite-impot-sur-les-rachats-cas-chiffres",
    title: "Assurance-vie à la retraite : l'impôt sur vos rachats chiffré",
    description:
      "Combien d'impôt sur un rachat d'assurance-vie à la retraite ? Cinq cas chiffrés : abattement, 7,5 %, 150 000 € de primes, couple, contrat de moins de 8 ans.",
    faq: FAQ_C_AV,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Assurance-vie : l'impôt sur les rachats", "/guide/assurance-vie-retraite-impot-sur-les-rachats-cas-chiffres"],
    ],
  },
  {
    path: "/guide/assurance-vie-luxembourgeoise-pieges-cout-amende-declaration",
    title: "Assurance-vie luxembourgeoise : pièges, coût et amende",
    description:
      "Assurance-vie luxembourgeoise : coût réel sur dix ans, déclaration annuelle (3916), amende, garantie et seuil de rentabilité, avec cas chiffrés.",
    faq: FAQ_C_LUX,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Assurance-vie luxembourgeoise : 6 pièges", "/guide/assurance-vie-luxembourgeoise-pieges-cout-amende-declaration"],
    ],
  },
  {
    path: "/guide/contrat-de-capitalisation-apres-70-ans-succession-cas-chiffres",
    title: "Capitalisation après 70 ans : droits de succession chiffrés",
    description:
      "Contrat de capitalisation ou assurance-vie après 70 ans : droits de succession chiffrés, donation en nue-propriété, concubin et société.",
    faq: FAQ_C_CAPI,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Capitalisation après 70 ans : droits chiffrés", "/guide/contrat-de-capitalisation-apres-70-ans-succession-cas-chiffres"],
    ],
  },
  {
    path: "/guide/divorce-apres-55-ans-retraite-epargne",
    title: "Divorce après 55 ans et retraite, ce qui se partage",
    h1: "Divorcer après 55 ans, ce que cela change pour votre retraite",
    description:
      "Trimestres, épargne, PER, prestation compensatoire, réversion : ce qu'un divorce après 55 ans change pour la retraite, avec des exemples chiffrés.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    faq: FAQ_D_DIVORCE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Divorcer après 55 ans et retraite", "/guide/divorce-apres-55-ans-retraite-epargne"],
    ],
  },
  {
    path: "/guide/licenciement-58-60-ans-avant-retraite",
    title: "Licencié à 58, 59 ou 60 ans, tenir jusqu'à la retraite",
    h1: "Licencié à 58, 59 ou 60 ans, comment tenir jusqu'à la retraite",
    description:
      "Perdre son emploi à 58, 59 ou 60 ans : durée du chômage en 2026, trimestres validés, indemnité et ordre des retraits jusqu'à la retraite.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    faq: FAQ_D_CHOMAGE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Licencié à 58-60 ans avant la retraite", "/guide/licenciement-58-60-ans-avant-retraite"],
    ],
  },
  {
    path: "/guide/verser-sur-son-per-juste-avant-la-retraite",
    title: "Verser sur son PER juste avant la retraite, bonne idée ?",
    h1: "Faut-il verser sur son PER juste avant la retraite ?",
    description:
      "Verser sur un PER la dernière année de travail : économie d'impôt, sortie en une fois ou étalée, plafond et cas où il vaut mieux s'abstenir.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    faq: FAQ_D_PER_FIN,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Verser sur son PER avant la retraite", "/guide/verser-sur-son-per-juste-avant-la-retraite"],
    ],
  },
  {
    path: "/guide/2-euros-de-retraite-pour-1-euro-cotise",
    title: "2 € de retraite pour 1 € cotisé, que vaut ce chiffre ?",
    h1: "Recevoir 2 € de retraite pour 1 € cotisé, est-ce une bonne affaire ?",
    description:
      "Doubler sa mise en trente ans, est-ce beaucoup ? Le calcul après inflation, la comparaison avec un placement sur 43 ans et ses limites.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    faq: FAQ_REPARTITION,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["2 € de retraite pour 1 € cotisé", "/guide/2-euros-de-retraite-pour-1-euro-cotise"],
    ],
  },
  {
    path: "/guide/8-pour-cent-par-an-en-bourse-realiste",
    title: "8 % par an en bourse, est-ce réaliste ?",
    h1: "8 % par an en bourse, est-ce réaliste ?",
    description:
      "Que reste-t-il de 8 % par an en bourse après les frais, les prélèvements sociaux et l'inflation ? Un exemple chiffré sur 20 ans et ses limites.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    faq: FAQ_BOURSE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["8 % par an en bourse", "/guide/8-pour-cent-par-an-en-bourse-realiste"],
    ],
  },
  {
    path: "/guide/assurance-vie-commune-entre-epoux",
    title: "Assurance-vie commune entre époux, avant de signer",
    h1: "Assurance-vie commune entre époux, ce qu'il faut savoir avant de signer",
    description:
      "Assurance-vie souscrite à deux : signatures pour un retrait, accident du conjoint, premier ou second décès, héritage versé. Les points à vérifier.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    faq: FAQ_AV_COMMUNE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Assurance-vie commune entre époux", "/guide/assurance-vie-commune-entre-epoux"],
    ],
  },
  {
    path: "/guide/bitcoin-et-retraite",
    title: "Faut-il du Bitcoin pour préparer sa retraite ?",
    h1: "Faut-il du Bitcoin pour préparer sa retraite ?",
    description:
      "Bitcoin et retraite : absence de revenu, fortes variations, garantie et impôt. Notre avis, le meilleur argument contraire et un exemple chiffré.",
    datePublished: "2026-12-26",
    dateModified: "2026-12-26",
    faq: FAQ_BITCOIN,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Bitcoin et retraite", "/guide/bitcoin-et-retraite"],
    ],
  },
  {
    path: "/guide/retraite-2027-ce-qui-change",
    title: "Retraite en 2027 : ce qui change au 1er janvier",
    h1: "Ce qui change pour votre retraite en 2027",
    description:
      "Cumul emploi-retraite limité avant 67 ans, abattement de 10 % plafonné à 1 000 €, pensions de base à +1,8 % : les règles de retraite en vigueur en 2027.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_2027,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Retraite 2027, ce qui change", "/guide/retraite-2027-ce-qui-change"],
    ],
  },
  {
    path: "/guide/heriter-a-55-60-ans-retraite",
    title: "Hériter à 55 ou 60 ans : que faire pour sa retraite ?",
    h1: "Hériter à 55 ou 60 ans, que faire de cet argent pour sa retraite",
    description:
      "Droits de succession, crédit, réserve, placement : dans quel ordre utiliser un héritage reçu à 55 ou 60 ans, avec un exemple chiffré de 180 000 €.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_HERITAGE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Hériter à 55 ou 60 ans", "/guide/heriter-a-55-60-ans-retraite"],
    ],
  },
  {
    path: "/guide/deces-conjoint-avant-retraite-pension-epargne",
    title: "Décès du conjoint avant la retraite : pension, démarches",
    h1: "Perdre son conjoint à l'approche de la retraite",
    description:
      "Réversion, capital décès, comptes, épargne : les démarches urgentes après le décès du conjoint, ce qui peut attendre, et un exemple de réversion réduite.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_VEUVAGE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Perdre son conjoint avant la retraite", "/guide/deces-conjoint-avant-retraite-pension-epargne"],
    ],
  },
  {
    path: "/guide/invalidite-longue-maladie-avant-retraite",
    title: "Invalidité ou longue maladie : quelle retraite à 62 ans ?",
    h1: "Invalidité ou longue maladie avant la retraite : âge, taux, pension",
    description:
      "Arrêt long ou invalidité : trimestres comptés, départ à 62 ans au taux plein, cumul avec un salaire, et un exemple de pension calculé pas à pas.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_INVALIDITE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Invalidité avant la retraite", "/guide/invalidite-longue-maladie-avant-retraite"],
    ],
  },
  {
    path: "/guide/aider-parent-dependant-trimestres-retraite",
    title: "Aider un parent dépendant : trimestres et retraite",
    h1: "Aider un parent dépendant : quels trimestres, quel effet sur votre retraite",
    description:
      "Mi-temps, congé de proche aidant, allocation, trimestres gratuits : ce que l'aide à un parent dépendant coûte vraiment à votre retraite, chiffres à l'appui.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_AIDANT,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Aider un parent dépendant", "/guide/aider-parent-dependant-trimestres-retraite"],
    ],
  },
  {
    path: "/guide/rembourser-credit-immobilier-avant-retraite",
    title: "Rembourser son crédit immobilier avant la retraite ?",
    h1: "Rembourser son crédit immobilier avant la retraite, ou garder son épargne",
    description:
      "Solder son prêt avant la retraite ou garder ses livrets : calcul sur 60 000 € à trois taux, pénalités de la banque et épargne à conserver.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_CREDIT,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Rembourser son crédit avant la retraite", "/guide/rembourser-credit-immobilier-avant-retraite"],
    ],
  },
  {
    path: "/guide/trop-d-argent-livrets-a-60-ans",
    title: "Trop d'argent sur les livrets à 60 ans : que faire ?",
    h1: "Trop d'argent sur les livrets à 60 ans : que garder, que déplacer",
    description:
      "Quelle somme garder sur vos livrets à 60 ans, quel livret vider en premier et où placer le reste : un exemple de 92 000 € chiffré, impôts compris.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_LIVRETS,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Trop d'argent sur les livrets", "/guide/trop-d-argent-livrets-a-60-ans"],
    ],
  },
  {
    path: "/guide/couple-non-marie-retraite-deces-reversion",
    title: "Couple non marié : que touchera l'autre à votre décès ?",
    h1: "Vivre ensemble sans être mariés : ce que l'autre touchera à votre décès",
    description:
      "Pacs ou union libre : pas de réversion, parfois pas d'héritage. Comparaison chiffrée avec le mariage, et les moyens de protéger l'autre.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_NON_MARIES,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Couple non marié et retraite", "/guide/couple-non-marie-retraite-deces-reversion"],
    ],
  },
  {
    path: "/guide/aider-ses-enfants-sans-abimer-sa-retraite",
    title: "Aider ses enfants sans abîmer sa retraite : combien donner ?",
    h1: "Aider ses enfants financièrement sans abîmer sa propre retraite",
    description:
      "Don, prêt, caution ou aide mensuelle : ce que chaque somme enlève à votre revenu de retraite, et ce qui se donne sans impôt à un enfant.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_ENFANTS,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Aider ses enfants", "/guide/aider-ses-enfants-sans-abimer-sa-retraite"],
    ],
  },
  {
    path: "/guide/garder-mutuelle-entreprise-retraite",
    title: "Garder sa mutuelle d'entreprise à la retraite : prix, délais",
    h1: "Garder la mutuelle de l'entreprise à la retraite : prix, droits, délais",
    description:
      "Six mois pour demander, une hausse limitée pendant trois ans, puis un tarif libre : ce que coûte la mutuelle de l'entreprise une fois à la retraite.",
    datePublished: "2027-01-01",
    dateModified: "2027-01-01",
    faq: FAQ_MUTUELLE,
    breadcrumb: [
      ["Accueil", "/"],
      ["Guides", "/guides"],
      ["Mutuelle à la retraite", "/guide/garder-mutuelle-entreprise-retraite"],
    ],
  },
  {
    path: "/mentions-legales",
    title: "Mentions légales | Capital Retraite",
    description:
      "Mentions légales du site capitalretraite.com, édité par EXP Capital, SASU au capital de 1 000 €, RCS Versailles 987 986 247, ORIAS n° 25005915.",
    breadcrumb: [["Accueil", "/"], ["Mentions légales", "/mentions-legales"]],
  },
  {
    path: "/confidentialite",
    title: "Politique de confidentialité | Capital Retraite",
    description:
      "Comment capitalretraite.com collecte, utilise et protège vos données personnelles. Vos droits RGPD et nos engagements de confidentialité.",
    breadcrumb: [["Accueil", "/"], ["Confidentialité", "/confidentialite"]],
  },
  {
    path: "/professions-liberales",
    title: "Retraite des professions libérales : caisses, PER, épargne",
    h1: "Retraite des professions libérales : caisses, Madelin, PER et épargne",
    description:
      "Médecins, avocats, architectes, infirmiers, experts-comptables, consultants : caisses de retraite, déduction fiscale, PER, cession de cabinet et guides par profession.",
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
    faq: FAQ_PL_HUB,
    breadcrumb: [["Accueil", "/"], ["Professions libérales", "/professions-liberales"]],
  },
  {
    path: "/independants",
    title: "Retraite des indépendants : régimes, PER, épargne",
    h1: "Retraite des indépendants : régimes, PER, Madelin et épargne",
    description:
      "Artisans, commerçants, micro-entrepreneurs, gérants majoritaires, dirigeants assimilés salariés : régimes de retraite, PER, cession d'entreprise et guides par statut.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_IND_HUB,
    breadcrumb: [["Accueil", "/"], ["Indépendants", "/independants"]],
  },
  {
    path: "/salaries",
    title: "Retraite des salariés : régimes, PER, épargne salariale",
    h1: "Retraite des salariés : régimes, PER, épargne salariale et capitalisation",
    description:
      "Cadres, non-cadres, temps partiel, CDD : régime général, Agirc-Arrco, PER individuel et collectif, épargne salariale, rachat de trimestres et guides par situation.",
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    faq: FAQ_SAL_HUB,
    breadcrumb: [["Accueil", "/"], ["Salariés", "/salaries"]],
  },
];

// Pages de l'espace « Professions libérales » : lues automatiquement dans src/pages/pl/
// (voir src/lib/pl-registry.js). Ne rien ajouter ici pour un nouveau contenu.
// Idem pour l'espace « Indépendants » (src/pages/ind/, src/lib/ind-registry.js)
// et l'espace « Salariés » (src/pages/sal/, src/lib/sal-registry.js).
export const routesMeta = [...baseRoutesMeta, ...plRoutesMeta, ...indRoutesMeta, ...salRoutesMeta];

export function getMeta(pathname) {
  return routesMeta.find((r) => r.path === pathname) || routesMeta[0];
}
