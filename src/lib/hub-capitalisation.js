// Données du hub « Retraite par capitalisation » : classement des guides existants
// par étape de la décision et par profil. Les libellés viennent de routes.jsx
// (dernier élément du fil d'Ariane) : un seul endroit à tenir à jour.
// Un test (src/pages/refonte.test.jsx) vérifie que chaque guide /guide/* est
// relié au moins une fois et que chaque chemin ci-dessous existe.

export const PILIER_CAPITALISATION = "/guide/retraite-par-capitalisation-guide-complet";

// Liens vers des pages de la vague 5 pas encore fusionnées : tolérés par le test de liens.
export const URL_TOLEREES = [PILIER_CAPITALISATION];

export const ETAPES_HUB = [
  {
    id: "comprendre",
    num: 1,
    titre: "Comprendre ce que la répartition couvre — et ce qu'elle ne couvre pas",
    intro:
      "Avant d'épargner, on lit sa carrière, on estime sa pension et on mesure l'écart avec le niveau de vie visé. C'est cet écart, et non une peur, qui fixe l'objectif de la capitalisation.",
    liens: [
      "/guide/preparer-sa-retraite-guide-complet",
      "/guide/estimer-sa-pension-retraite-taux-de-remplacement",
      "/guide/retraite-complementaire-agirc-arrco-cadres-calcul",
      "/guide/age-de-depart-retraite-trimestres-duree-assurance",
      "/guide/verifier-releve-de-carriere-retraite",
      "/guide/reconstitution-de-carriere-demande-justificatifs",
      "/guide/surcote-decote-retraite",
      "/guide/majoration-pension-enfants-trimestres-maternite",
      "/guide/retraite-anticipee-carriere-longue-conditions",
      "/guide/retraite-par-capitalisation-guide-complet",
      "/guide/capitalisation-ou-repartition-differences-risques",
      "/guide/retraite-par-capitalisation-en-france-quelles-enveloppes",
      "/guide/retraite-par-capitalisation-pays-etrangers-enseignements",
      "/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor",
    ],
  },
  {
    id: "mesurer",
    num: 2,
    titre: "Chiffrer l'objectif : capital, effort mensuel, horizon",
    intro:
      "Combien viser, combien mettre de côté chaque mois et sur combien d'années : des ordres de grandeur avec hypothèses affichées, jamais une promesse.",
    liens: [
      "/simulateur-retraite",
      "/guide/combien-faut-il-epargner-pour-la-retraite",
      "/guide/combien-epargner-par-mois-pour-la-retraite-selon-age",
      "/guide/capital-retraite-objectif-et-construction",
      "/guide/capital-necessaire-completer-pension-retraite-65-ans",
      "/guide/combien-retirer-par-mois-capital-retraite",
      "/guide/investir-50000-euros-pour-la-retraite",
      "/guide/investir-100000-euros-pour-la-retraite",
      "/guide/investir-200000-euros-pour-la-retraite",
      "/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu",
    ],
  },
  {
    id: "comparer",
    num: 3,
    titre: "Comparer les briques : PER, assurance-vie, PEA, immobilier",
    intro:
      "Chaque enveloppe répond à un besoin différent (fiscalité, liquidité, transmission, risque). Les comparatifs ci-dessous mettent les contreparties à côté des avantages.",
    liens: [
      "/strategies",
      "/guide/meilleure-enveloppe-retraite",
      "/guide/per-vs-assurance-vie-retraite",
      "/guide/per-ou-assurance-vie-selon-age-et-tmi",
      "/guide/pea-ou-per-pour-la-retraite",
      "/guide/pea-ou-assurance-vie",
      "/guide/faut-il-ouvrir-un-per",
      "/guide/quel-est-le-meilleur-per",
      "/guide/meilleure-assurance-vie-retraite",
      "/guide/completer-sa-retraite-sans-per",
      "/guide/immobilier-locatif-ou-assurance-vie",
      "/guide/per-ou-immobilier-locatif",
      "/guide/scpi-ou-lmnp-pour-completer-sa-retraite",
      "/guide/scpi-assurance-vie-ou-per",
      "/guide/lmnp-ou-locatif-nu",
      "/guide/etf-ou-fonds-actifs",
      "/guide/gestion-pilotee-ou-gestion-libre",
      "/guide/assurance-vie-luxembourgeoise",
      "/guide/a-quel-age-commencer-per",
      "/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision",
      "/guide/capitalisation-individuelle-collective-fonds-de-pension",
      "/guide/capitaliser-immobilier-ou-bourse-retraite",
      "/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil",
      "/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation",
      "/guide/avis-per-retraite-ce-que-disent-les-chiffres",
      "/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres",
      "/guide/avis-fonds-euros-etf-monde-scpi-retraite",
    ],
  },
  {
    id: "couts-risques",
    num: 4,
    titre: "Regarder les coûts et les risques en face",
    intro:
      "Frais, supports, fiscalité, liquidité, perte en capital : ce qui réduit le résultat net d'une retraite par capitalisation, et comment auditer un contrat existant.",
    liens: [
      "/guide-audit-assurance-vie",
      "/guide/pourquoi-votre-assurance-vie-rapporte-peu",
      "/guide/per-bancaire-frais-gestion-horizon",
      "/guide/pea-banque-ou-courtier",
      "/guide/combien-coute-un-per",
      "/guide/combien-coute-une-assurance-vie",
      "/guide/risques-assurance-vie",
      "/guide/inconvenients-du-pea",
      "/guide/lmnp-risques",
      "/guide/lmnp-reforme-amortissement-plus-value",
      "/guide/lmnp-residence-geree-retraite",
      "/guide/combien-coute-un-investissement-locatif",
      "/guide/cinq-erreurs-investissement-locatif-retraite",
      "/guide/scpi-a-credit-ou-comptant",
      "/guide/scpi-fiscalite-revenus-plus-values",
      "/guide/comment-choisir-une-scpi-checklist",
      "/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine",
      "/guide/conseiller-ou-gerer-seul-sa-retraite",
      "/guide/combien-coute-une-retraite-par-capitalisation",
      "/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite",
      "/guide/sept-erreurs-plan-capitalisation-retraite",
      "/guide/inconvenients-retraite-par-capitalisation",
      "/guide/krach-avant-la-retraite-que-faire",
      "/guide/risques-retraite-par-capitalisation-inflation-krach-longevite",
      "/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea",
    ],
  },
  {
    id: "mettre-en-place",
    num: 5,
    titre: "Mettre en place : ouvrir, transférer, alimenter",
    intro:
      "Les démarches concrètes, enveloppe par enveloppe : pièces, délais, frais, déclaration fiscale.",
    liens: [
      "/guide/ouvrir-un-per-etapes-documents-delais",
      "/guide/transferer-son-per-frais-demarche",
      "/guide/plafond-per-versement-avant-31-decembre-2026",
      "/guide/declarer-versements-per-impots-case-6ns",
      "/guide/comment-ouvrir-une-assurance-vie-etapes",
      "/guide/transferer-assurance-vie-sans-perdre-anteriorite",
      "/guide/clause-beneficiaire-assurance-vie-comment-la-rediger",
      "/guide/modifier-clause-beneficiaire-assurance-vie-demarche",
      "/guide/assurance-vie-garantie-repartir-plusieurs-contrats",
      "/guide/ouvrir-assurance-vie-luxembourgeoise-etapes",
      "/guide/pea-en-ligne-comment-choisir-pour-la-retraite",
      "/guide/ouvrir-un-pea-a-60-ans-ou-plus",
      "/guide/transferer-son-pea-procedure-frais",
      "/guide/debloquer-pee-perco-depart-retraite",
      "/guide/immobilier-et-retraite-guide-complet",
      "/guide/scpi-preparer-sa-retraite",
      "/guide/demembrement-nue-propriete-retraite",
      "/guide/scpi-demembrement-temporaire-retraite",
      "/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas",
    ],
  },
  {
    id: "decaisser",
    num: 6,
    titre: "Décaisser : transformer un capital en revenus",
    intro:
      "Construire un capital et en tirer un revenu durable sont deux disciplines : ordre des retraits, rente ou retraits programmés, fiscalité de sortie.",
    liens: [
      "/strategies/decumulation",
      "/guide/ordre-de-decaissement-retraite",
      "/guide/rente-viagere-ou-retraits-programmes",
      "/guide/rente-viagere-calcul-montant-taux-de-conversion",
      "/guide/inconvenients-rente-viagere",
      "/guide/fiscalite-rente-viagere-titre-onereux",
      "/guide/rachats-programmes-assurance-vie-retraite",
      "/guide/rachat-partiel-assurance-vie-imposition",
      "/guide/assurance-vie-apres-8-ans-fiscalite-et-rente",
      "/guide/fiscalite-sortie-per",
      "/guide/liquider-son-per-a-la-retraite-demarche",
      "/guide/deblocage-anticipe-per",
      "/guide/a-quel-age-recuperer-son-capital-retraite",
      "/guide/sortir-du-pea-a-la-retraite-retrait-rente",
      "/guide/declarer-rachat-assurance-vie-sortie-per",
      "/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations",
      "/guide/immobilier-a-la-retraite-revenus-transmission",
      "/guide/vendre-sa-residence-principale-completer-retraite",
      "/guide/pret-viager-hypothecaire-ou-viager-retraite",
    ],
  },
  {
    id: "partir",
    num: 7,
    titre: "Partir : démarches, impôts et activité en retraite",
    intro:
      "Le jour du départ : demande de pension, déclaration, prélèvements, cumul emploi-retraite, retraite progressive.",
    liens: [
      "/guide/demande-de-retraite-demarches-calendrier",
      "/guide/declarer-pension-de-retraite-impots-abattement",
      "/guide/csg-retraite-taux-selon-revenu-fiscal",
      "/guide/indemnite-depart-retraite-impot-que-faire",
      "/guide/cumul-emploi-retraite-comment-ca-marche",
      "/guide/cumul-emploi-retraite-demarches-declarations",
      "/guide/retraite-progressive-ou-cumul-emploi-retraite",
      "/guide/retraite-progressive-demarche-delais-employeur",
    ],
  },
  {
    id: "transmettre",
    num: 8,
    titre: "Protéger son conjoint et transmettre",
    intro:
      "Réversion, clause bénéficiaire, donation, assurance-vie après 70 ans : organiser ce qui reste.",
    liens: [
      "/guide/epargne-retraite-en-couple-et-transmission",
      "/guide/pension-de-reversion-conditions-demarche",
      "/guide/donation-ou-assurance-vie-transmission",
      "/guide/assurance-vie-apres-70-ans-fiscalite-succession",
    ],
  },
];

export const PROFILS_HUB = [
  {
    id: "cadre",
    titre: "Cadre du privé",
    texte: "Pension du régime général et Agirc-Arrco souvent inférieure au dernier salaire, TMI élevée, épargne salariale à mobiliser.",
    liens: [
      "/guide/retraite-complementaire-agirc-arrco-cadres-calcul",
      "/guide/retraite-cadre-ou-fonctionnaire-comparaison",
      "/guide/per-ou-assurance-vie-selon-age-et-tmi",
      "/guide/debloquer-pee-perco-depart-retraite",
      "/guide/indemnite-depart-retraite-impot-que-faire",
    ],
  },
  {
    id: "fonctionnaire",
    titre: "Fonctionnaire",
    texte: "Pension calculée sur le traitement indiciaire hors primes : l'écart se creuse quand la part de primes est élevée.",
    liens: [
      "/guide/retraite-fonctionnaires-completer",
      "/guide/retraite-cadre-ou-fonctionnaire-comparaison",
      "/guide/completer-sa-retraite-sans-per",
      "/guide/estimer-sa-pension-retraite-taux-de-remplacement",
      "/guide/capitalisation-retraite-fonctionnaires-independants-cadres",
    ],
  },
  {
    id: "independant",
    titre: "Indépendant",
    texte: "Régimes obligatoires propres aux indépendants et revenus parfois irréguliers : la part à financer soi-même est à mesurer avec soin.",
    liens: [
      "/guide/retraite-independants-per-ou-madelin",
      "/guide/combien-faut-il-epargner-pour-la-retraite",
      "/guide/investir-50000-euros-pour-la-retraite",
    ],
  },
  {
    id: "couple",
    titre: "Couple et famille",
    texte: "Répartir l'épargne entre conjoints, protéger le survivant, préparer la transmission.",
    liens: [
      "/guide/epargne-retraite-en-couple-et-transmission",
      "/guide/pension-de-reversion-conditions-demarche",
      "/guide/clause-beneficiaire-assurance-vie-comment-la-rediger",
      "/guide/donation-ou-assurance-vie-transmission",
    ],
  },
  {
    id: "30-40",
    titre: "30-40 ans : le temps pour allié",
    texte: "Horizon de 25 à 35 ans : l'effort mensuel est plus léger et les frais pèsent plus longtemps.",
    liens: [
      "/guide/preparer-sa-retraite-a-40-ans",
      "/guide/combien-epargner-par-mois-pour-la-retraite-selon-age",
      "/guide/a-quel-age-commencer-per",
      "/guide/combien-coute-un-per",
    ],
  },
  {
    id: "50-60",
    titre: "50-60 ans : rattraper et sécuriser",
    texte: "Horizon plus court : on arbitre entre rattrapage, protection du capital et préparation de la sortie.",
    liens: [
      "/guide/preparer-sa-retraite-a-50-ans",
      "/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans",
      "/guide/assurance-vie-a-60-ans-ou-a-la-retraite",
      "/guide/ouvrir-un-pea-a-60-ans-ou-plus",
      "/guide/rachat-de-trimestres-ou-per-que-choisir",
      "/guide/combien-coute-rachat-trimestres-retraite",
      "/guide/racheter-des-trimestres-demarche-option-deduction",
    ],
  },
  {
    id: "etranger",
    titre: "Carrière à l'étranger ou frontalière",
    texte: "Plusieurs pays, plusieurs pensions, fiscalité à coordonner.",
    liens: [
      "/guide/retraite-a-l-etranger-pension-impot-demarches",
      "/guide/retraite-frontalier-demande-pensions-plusieurs-pays",
      "/guide/ouvrir-assurance-vie-luxembourgeoise-etapes",
    ],
  },
];

// FAQ du hub : alimente la section visible ET le JSON-LD FAQPage (routes.jsx).
export const FAQ_HUB = [
  {
    q: "Qu'est-ce qu'une retraite par capitalisation ?",
    a: "C'est un revenu futur financé par une épargne que vous constituez vous-même puis transformez en revenus au moment de la retraite, par exemple via un PER, une assurance-vie ou un PEA. Elle diffère de la répartition, où les cotisations actuelles financent les pensions actuelles.",
  },
  {
    q: "La capitalisation remplace-t-elle la retraite par répartition ?",
    a: "Non : pour un salarié ou un fonctionnaire en France, les régimes obligatoires restent la base de la pension. Une démarche par capitalisation vient les compléter, avec un objectif de revenu supplémentaire qui dépend de l'effort d'épargne, de l'horizon et des marchés.",
  },
  {
    q: "Par où commencer ?",
    a: "Par le relevé de carrière et l'estimation de la pension, pour mesurer l'écart avec le revenu visé. Ensuite on fixe un objectif et un horizon, on compare les enveloppes, puis on met en place un versement régulier. Le simulateur du site permet de chiffrer ces ordres de grandeur.",
  },
  {
    q: "Quels sont les risques d'une retraite par capitalisation ?",
    a: "Perte en capital sur les supports non garantis, variations de marché au moment de la sortie, inflation, frais qui réduisent le rendement net, durée de vie plus longue que prévu, blocage de l'épargne selon l'enveloppe et évolution possible des règles fiscales.",
  },
  {
    q: "Peut-on construire un capital retraite à 50 ans ?",
    a: "Oui, avec un horizon plus court et donc un effort mensuel plus élevé pour un même objectif. Les guides « préparer sa retraite à 50 ans » et « rachat de trimestres ou PER » comparent les leviers disponibles, y compris travailler un peu plus longtemps.",
  },
];
