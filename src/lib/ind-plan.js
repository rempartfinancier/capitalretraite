// PLAN ÉDITORIAL de l'espace « Indépendants » — version machine.
// Version lisible : docs/plan-independants.md (générée depuis ce fichier, à garder synchronisée).
//
// Ce fichier ne contient QUE des données. Il est lu par :
//  - src/lib/ind-registry.js (jointure plan ↔ fichiers réellement présents),
//  - le hub /independants (ordre et regroupement),
//  - la navigation (entrées `nav: true`, affichées seulement si publiées),
//  - le test src/lib/ind.test.jsx.
//
// Les sessions de contenu NE MODIFIENT PAS ce fichier : elles créent
// src/pages/ind/<composant>.jsx + src/pages/ind/<composant>.meta.js.
//
// Champs d'une entrée (identiques à pl-plan.js) :
//  n          numéro de session de rédaction (1..24), une session = un contenu
//  slug       dernier segment de l'URL ; path = /independants/<slug>
//  type       'guide' | 'offre' | 'comparatif'
//  famille    'statut' | 'transverse' | 'offre' | 'comparatif'
//  titre      titre de travail (≤ 65 caractères conseillés, 70 max)
//  motCle     mot-clé principal visé (voir docs/seo-independants.md)
//  composant  nom du fichier (sans extension) dans src/pages/ind/
//  liens      slugs des autres contenus du plan à relier OBLIGATOIREMENT
//             (rendus via <LienInd slug="…"> : le lien n'apparaît que si la cible existe)
//  nav        true → sous-entrée du menu « Indépendants » (si publiée)

export const IND_BASE = "/independants";

export const IND_TYPES = {
  guide: "Guide",
  offre: "Offre",
  comparatif: "Comparatif",
};

export const IND_FAMILLES = [
  { id: "statut", titre: "Votre statut, votre régime", intro: "Un guide par statut : artisan, commerçant, micro-entrepreneur, gérant majoritaire, dirigeant assimilé salarié, conjoint collaborateur. Régime de retraite, cotisations, pension, leviers d'épargne complémentaire." },
  { id: "transverse", titre: "Les sujets communs à tous les indépendants", intro: "Régime des indépendants, PER et Madelin, déduction fiscale, rachat de trimestres, cession d'entreprise, cumul emploi-retraite, rémunération du dirigeant, protection du conjoint, calendrier de préparation." },
  { id: "comparatif", titre: "Comparer", intro: "Des tableaux pour comparer les statuts et les enveloppes d'épargne, avec leurs limites." },
  { id: "offre", titre: "Se faire accompagner", intro: "Les accompagnements proposés par EXP Capital aux travailleurs indépendants et aux dirigeants." },
];

export const IND_PLAN = [
  // ───────────── (a) Guides par statut ─────────────
  { n: 1, slug: "artisans-retraite-ssi", type: "guide", famille: "statut", nav: true,
    titre: "Retraite d'un artisan : régime des indépendants et épargne",
    motCle: "retraite artisan",
    composant: "GuideArtisans",
    liens: ["regime-ssi-base-complementaire-independants", "pension-moyenne-taux-remplacement-independants", "per-madelin-tns-independants", "rachat-trimestres-independants", "cession-entreprise-fonds-de-commerce-retraite", "comparatif-statuts-retraite-independants"] },
  { n: 2, slug: "commercants-retraite-ssi", type: "guide", famille: "statut", nav: true,
    titre: "Retraite d'un commerçant : régime des indépendants et épargne",
    motCle: "retraite commerçant",
    composant: "GuideCommercants",
    liens: ["regime-ssi-base-complementaire-independants", "pension-moyenne-taux-remplacement-independants", "per-madelin-tns-independants", "cession-entreprise-fonds-de-commerce-retraite", "conjoint-collaborateur-retraite", "comparatif-statuts-retraite-independants"] },
  { n: 3, slug: "micro-entrepreneurs-retraite", type: "guide", famille: "statut", nav: true,
    titre: "Retraite d'un micro-entrepreneur : trimestres, pension, épargne",
    motCle: "retraite auto-entrepreneur micro-entrepreneur",
    composant: "GuideMicroEntrepreneurs",
    liens: ["regime-ssi-base-complementaire-independants", "pension-moyenne-taux-remplacement-independants", "rachat-trimestres-independants", "per-madelin-tns-independants", "comparatif-statuts-retraite-independants", "simulateur-retraite-independant"] },
  { n: 4, slug: "gerant-majoritaire-retraite-tns", type: "guide", famille: "statut", nav: true,
    titre: "Retraite d'un gérant majoritaire de SARL ou d'EURL (TNS)",
    motCle: "retraite gérant majoritaire SARL EURL",
    composant: "GuideGerantMajoritaire",
    liens: ["regime-ssi-base-complementaire-independants", "salaire-dividendes-retraite-dirigeant", "per-madelin-tns-independants", "deduction-fiscale-retraite-independants", "cession-entreprise-fonds-de-commerce-retraite", "comparatif-statuts-retraite-independants"] },
  { n: 5, slug: "dirigeant-assimile-salarie-retraite", type: "guide", famille: "statut", nav: true,
    titre: "Retraite d'un président de SASU ou de SAS : assimilé salarié",
    motCle: "retraite président SASU assimilé salarié",
    composant: "GuideDirigeantAssimileSalarie",
    liens: ["salaire-dividendes-retraite-dirigeant", "pension-moyenne-taux-remplacement-independants", "per-madelin-tns-independants", "comparatif-statuts-retraite-independants", "cession-entreprise-fonds-de-commerce-retraite", "protection-conjoint-independant"] },
  { n: 6, slug: "conjoint-collaborateur-retraite", type: "guide", famille: "statut", nav: false,
    titre: "Retraite du conjoint collaborateur d'un indépendant",
    motCle: "retraite conjoint collaborateur",
    composant: "GuideConjointCollaborateur",
    liens: ["protection-conjoint-independant", "regime-ssi-base-complementaire-independants", "rachat-trimestres-independants", "pension-moyenne-taux-remplacement-independants", "commercants-retraite-ssi", "artisans-retraite-ssi"] },

  // ───────────── (b) Guides transverses ─────────────
  { n: 7, slug: "regime-ssi-base-complementaire-independants", type: "guide", famille: "transverse", nav: true,
    titre: "Retraite des indépendants : régime de base et complémentaire",
    motCle: "retraite SSI travailleurs indépendants",
    composant: "GuideRegimeSsi",
    liens: ["pension-moyenne-taux-remplacement-independants", "artisans-retraite-ssi", "commercants-retraite-ssi", "micro-entrepreneurs-retraite", "rachat-trimestres-independants", "comparatif-statuts-retraite-independants"] },
  { n: 8, slug: "per-madelin-tns-independants", type: "guide", famille: "transverse", nav: true,
    titre: "PER ou Madelin pour un indépendant (TNS) : le point en 2026",
    motCle: "PER Madelin TNS",
    composant: "GuidePerMadelinTns",
    liens: ["deduction-fiscale-retraite-independants", "comparatif-per-assurance-vie-scpi-independants", "regime-ssi-base-complementaire-independants", "offre-audit-contrats-independants", "gerant-majoritaire-retraite-tns", "artisans-retraite-ssi"] },
  { n: 9, slug: "deduction-fiscale-retraite-independants", type: "guide", famille: "transverse", nav: false,
    titre: "Déduire ses versements retraite quand on est indépendant",
    motCle: "déduction fiscale PER TNS",
    composant: "GuideDeductionFiscaleIndependants",
    liens: ["per-madelin-tns-independants", "regime-ssi-base-complementaire-independants", "gerant-majoritaire-retraite-tns", "comparatif-per-assurance-vie-scpi-independants", "offre-bilan-retraite-independants", "artisans-retraite-ssi"] },
  { n: 10, slug: "rachat-trimestres-independants", type: "guide", famille: "transverse", nav: false,
    titre: "Racheter des trimestres de retraite quand on est indépendant",
    motCle: "rachat de trimestres indépendant",
    composant: "GuideRachatTrimestresIndependants",
    liens: ["regime-ssi-base-complementaire-independants", "pension-moyenne-taux-remplacement-independants", "micro-entrepreneurs-retraite", "cumul-emploi-retraite-independant", "comparatif-per-assurance-vie-scpi-independants", "artisans-retraite-ssi"] },
  { n: 11, slug: "cession-entreprise-fonds-de-commerce-retraite", type: "guide", famille: "transverse", nav: true,
    titre: "Vendre son entreprise ou son fonds de commerce pour sa retraite",
    motCle: "cession entreprise retraite fonds de commerce",
    composant: "GuideCessionEntreprise",
    liens: ["salaire-dividendes-retraite-dirigeant", "cumul-emploi-retraite-independant", "assurance-vie-scpi-lmnp-independants", "offre-preparation-cession-entreprise", "commercants-retraite-ssi", "gerant-majoritaire-retraite-tns"] },
  { n: 12, slug: "cumul-emploi-retraite-independant", type: "guide", famille: "transverse", nav: false,
    titre: "Cumul emploi-retraite pour un indépendant : règles et limites",
    motCle: "cumul emploi retraite indépendant",
    composant: "GuideCumulIndependant",
    liens: ["pension-moyenne-taux-remplacement-independants", "cession-entreprise-fonds-de-commerce-retraite", "regime-ssi-base-complementaire-independants", "rachat-trimestres-independants", "artisans-retraite-ssi", "commercants-retraite-ssi"] },
  { n: 13, slug: "salaire-dividendes-retraite-dirigeant", type: "guide", famille: "transverse", nav: false,
    titre: "Salaire ou dividendes : l'effet sur la retraite du dirigeant",
    motCle: "SASU dividendes ou salaire retraite",
    composant: "GuideSalaireDividendes",
    liens: ["dirigeant-assimile-salarie-retraite", "gerant-majoritaire-retraite-tns", "deduction-fiscale-retraite-independants", "pension-moyenne-taux-remplacement-independants", "comparatif-statuts-retraite-independants", "cession-entreprise-fonds-de-commerce-retraite"] },
  { n: 14, slug: "protection-conjoint-independant", type: "guide", famille: "transverse", nav: false,
    titre: "Protéger son conjoint : réversion, prévoyance et décès",
    motCle: "retraite conjoint indépendant décès réversion",
    composant: "GuideProtectionConjoint",
    liens: ["conjoint-collaborateur-retraite", "regime-ssi-base-complementaire-independants", "assurance-vie-scpi-lmnp-independants", "dirigeant-assimile-salarie-retraite", "gerant-majoritaire-retraite-tns", "offre-bilan-retraite-independants"] },
  { n: 15, slug: "assurance-vie-scpi-lmnp-independants", type: "guide", famille: "transverse", nav: false,
    titre: "Assurance-vie, SCPI, LMNP : compléter sa retraite d'indépendant",
    motCle: "épargne retraite indépendant assurance-vie SCPI LMNP",
    composant: "GuideAssuranceVieScpiLmnpIndependants",
    liens: ["comparatif-per-assurance-vie-scpi-independants", "per-madelin-tns-independants", "cession-entreprise-fonds-de-commerce-retraite", "pension-moyenne-taux-remplacement-independants", "offre-bilan-retraite-independants", "protection-conjoint-independant"] },
  { n: 16, slug: "calendrier-preparation-retraite-independant", type: "guide", famille: "transverse", nav: false,
    titre: "Préparer sa retraite d'indépendant : le calendrier, de 45 à 65 ans",
    motCle: "préparer sa retraite indépendant",
    composant: "GuideCalendrierPreparation",
    liens: ["regime-ssi-base-complementaire-independants", "pension-moyenne-taux-remplacement-independants", "rachat-trimestres-independants", "per-madelin-tns-independants", "cession-entreprise-fonds-de-commerce-retraite", "offre-bilan-retraite-independants"] },
  { n: 17, slug: "actualites-reformes-retraite-independants", type: "guide", famille: "transverse", nav: false,
    titre: "Retraite des indépendants : réformes et actualités à suivre",
    motCle: "réforme retraite indépendants",
    composant: "GuideActualitesReformes",
    liens: ["regime-ssi-base-complementaire-independants", "pension-moyenne-taux-remplacement-independants", "cumul-emploi-retraite-independant", "per-madelin-tns-independants", "calendrier-preparation-retraite-independant", "comparatif-statuts-retraite-independants"] },
  { n: 18, slug: "pension-moyenne-taux-remplacement-independants", type: "guide", famille: "transverse", nav: false,
    titre: "Pension de retraite d'un indépendant : montant et taux de remplacement",
    motCle: "pension moyenne retraite indépendant",
    composant: "GuidePensionTauxRemplacementIndependants",
    liens: ["regime-ssi-base-complementaire-independants", "comparatif-statuts-retraite-independants", "per-madelin-tns-independants", "comparatif-per-assurance-vie-scpi-independants", "offre-bilan-retraite-independants", "simulateur-retraite-independant"] },

  // ───────────── (c) Offres ─────────────
  { n: 19, slug: "offre-bilan-retraite-independants", type: "offre", famille: "offre", nav: false,
    titre: "Bilan retraite pour indépendants : cadrage en 5 étapes",
    motCle: "bilan retraite indépendant conseil",
    composant: "OffreBilanRetraiteIndependants",
    liens: ["pension-moyenne-taux-remplacement-independants", "per-madelin-tns-independants", "regime-ssi-base-complementaire-independants", "comparatif-per-assurance-vie-scpi-independants", "offre-audit-contrats-independants", "simulateur-retraite-independant"] },
  { n: 20, slug: "offre-audit-contrats-independants", type: "offre", famille: "offre", nav: false,
    titre: "Audit de vos contrats Madelin, PER et assurance-vie d'indépendant",
    motCle: "audit contrat Madelin PER indépendant",
    composant: "OffreAuditContratsIndependants",
    liens: ["per-madelin-tns-independants", "deduction-fiscale-retraite-independants", "comparatif-per-assurance-vie-scpi-independants", "assurance-vie-scpi-lmnp-independants", "offre-bilan-retraite-independants", "regime-ssi-base-complementaire-independants"] },
  { n: 21, slug: "offre-preparation-cession-entreprise", type: "offre", famille: "offre", nav: false,
    titre: "Préparer la cession de son entreprise et sa retraite",
    motCle: "préparer cession entreprise retraite accompagnement",
    composant: "OffrePreparationCessionEntreprise",
    liens: ["cession-entreprise-fonds-de-commerce-retraite", "salaire-dividendes-retraite-dirigeant", "assurance-vie-scpi-lmnp-independants", "cumul-emploi-retraite-independant", "offre-bilan-retraite-independants", "pension-moyenne-taux-remplacement-independants"] },

  // ───────────── (d) Comparatifs ─────────────
  { n: 22, slug: "comparatif-statuts-retraite-independants", type: "comparatif", famille: "comparatif", nav: false,
    titre: "Retraite : TNS, assimilé salarié, micro-entrepreneur, le comparatif",
    motCle: "comparatif retraite TNS assimilé salarié micro-entrepreneur",
    composant: "ComparatifStatuts",
    liens: ["artisans-retraite-ssi", "commercants-retraite-ssi", "micro-entrepreneurs-retraite", "gerant-majoritaire-retraite-tns", "dirigeant-assimile-salarie-retraite", "regime-ssi-base-complementaire-independants"] },
  { n: 23, slug: "comparatif-per-assurance-vie-scpi-independants", type: "comparatif", famille: "comparatif", nav: false,
    titre: "PER, Madelin, assurance-vie, SCPI : comparatif pour un indépendant",
    motCle: "comparatif PER assurance-vie SCPI indépendant",
    composant: "ComparatifEnveloppes",
    liens: ["per-madelin-tns-independants", "deduction-fiscale-retraite-independants", "assurance-vie-scpi-lmnp-independants", "salaire-dividendes-retraite-dirigeant", "offre-bilan-retraite-independants", "pension-moyenne-taux-remplacement-independants"] },

  // ───────────── (e) Simulateur ─────────────
  { n: 24, slug: "simulateur-retraite-independant", type: "guide", famille: "transverse", nav: true,
    titre: "Simulateur : estimer l'écart de retraite d'un indépendant",
    motCle: "simulateur retraite indépendant",
    composant: "SimulateurRetraiteIndependant",
    liens: ["comparatif-statuts-retraite-independants", "per-madelin-tns-independants", "pension-moyenne-taux-remplacement-independants", "regime-ssi-base-complementaire-independants", "comparatif-per-assurance-vie-scpi-independants", "offre-bilan-retraite-independants"] },
];

export const indPath = (slug) => `${IND_BASE}/${slug}`;
export const IND_SLUGS = IND_PLAN.map((p) => p.slug);
export const IND_PLAN_PAR_SLUG = Object.fromEntries(IND_PLAN.map((p) => [p.slug, p]));
