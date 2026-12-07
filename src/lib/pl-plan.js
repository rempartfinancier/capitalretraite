// PLAN ÉDITORIAL de l'espace « Professions libérales » — version machine.
// Version lisible : docs/plan-professions-liberales.md (à garder synchronisée).
//
// Ce fichier ne contient QUE des données. Il est lu par :
//  - src/lib/pl-registry.js (jointure plan ↔ fichiers réellement présents),
//  - le hub /professions-liberales (ordre et regroupement),
//  - la navigation (entrées `nav: true`, affichées seulement si publiées),
//  - le test src/pages/pl/pl.test.jsx.
//
// Les sessions de contenu NE MODIFIENT PAS ce fichier : elles créent
// src/pages/pl/<composant>.jsx + src/pages/pl/<composant>.meta.js.
//
// Champs d'une entrée :
//  n          numéro de session de rédaction (1..24), une session = un contenu
//  slug       dernier segment de l'URL ; path = /professions-liberales/<slug>
//  type       'guide' | 'offre' | 'comparatif'
//  famille    'profession' | 'transverse' | 'offre' | 'comparatif'
//  titre      titre de travail (≤ 65 caractères, repris tel quel ou affiné dans la meta)
//  motCle     mot-clé principal visé
//  composant  nom du fichier (sans extension) dans src/pages/pl/
//  liens      slugs des autres contenus du plan à relier OBLIGATOIREMENT
//             (rendus via <LienPL slug="…"> : le lien n'apparaît que si la cible existe)
//  nav        true → sous-entrée du menu « Professions libérales » (si publiée)

export const PL_BASE = "/professions-liberales";

export const PL_TYPES = {
  guide: "Guide",
  offre: "Offre",
  comparatif: "Comparatif",
};

export const PL_FAMILLES = [
  { id: "profession", titre: "Votre profession, votre caisse", intro: "Un guide par profession ou famille de professions : caisse de retraite, cotisations, pension, leviers d'épargne complémentaire." },
  { id: "transverse", titre: "Les sujets communs à toutes les professions libérales", intro: "Madelin et PER, déduction fiscale, cumul emploi-retraite, société d'exercice, rachat de droits, transmission du cabinet." },
  { id: "comparatif", titre: "Comparer", intro: "Des tableaux pour comparer les caisses et les enveloppes d'épargne, avec leurs limites." },
  { id: "offre", titre: "Se faire accompagner", intro: "Les accompagnements proposés par EXP Capital aux professionnels libéraux." },
];

export const PL_PLAN = [
  // ───────────── (a) Guides par profession ─────────────
  { n: 1, slug: "medecins-retraite-carmf", type: "guide", famille: "profession", nav: true,
    titre: "Retraite d'un médecin libéral : CARMF, ASV et épargne",
    motCle: "retraite médecin libéral",
    composant: "GuideMedecins",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "deduction-fiscale-retraite-liberaux", "comparatif-caisses-retraite-liberaux", "cumul-emploi-retraite-liberal", "societe-exercice-selarl-sasu-retraite"] },
  { n: 2, slug: "avocats-retraite-cnbf", type: "guide", famille: "profession", nav: true,
    titre: "Retraite d'un avocat : CNBF, cotisations et épargne",
    motCle: "retraite avocat CNBF",
    composant: "GuideAvocats",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "societe-exercice-selarl-sasu-retraite", "transmission-cabinet-patientele-retraite", "comparatif-caisses-retraite-liberaux", "assurance-vie-scpi-lmnp-liberaux"] },
  { n: 3, slug: "architectes-retraite-cipav", type: "guide", famille: "profession", nav: true,
    titre: "Retraite d'un architecte libéral : CIPAV et compléments",
    motCle: "retraite architecte libéral CIPAV",
    composant: "GuideArchitectes",
    liens: ["cotisations-retraite-liberaux-regimes", "pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "rachat-trimestres-points-liberaux", "comparatif-caisses-retraite-liberaux", "consultants-freelances-retraite-cipav"] },
  { n: 4, slug: "experts-comptables-retraite-cavec", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'un expert-comptable : CAVEC et épargne",
    motCle: "retraite expert-comptable CAVEC",
    composant: "GuideExpertsComptables",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "societe-exercice-selarl-sasu-retraite", "transmission-cabinet-patientele-retraite", "comparatif-caisses-retraite-liberaux", "deduction-fiscale-retraite-liberaux"] },
  { n: 5, slug: "infirmiers-kines-retraite-carpimko", type: "guide", famille: "profession", nav: true,
    titre: "Retraite d'un infirmier ou kiné libéral : la CARPIMKO",
    motCle: "retraite infirmier libéral CARPIMKO",
    composant: "GuideInfirmiersKines",
    liens: ["cotisations-retraite-liberaux-regimes", "pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "cumul-emploi-retraite-liberal", "comparatif-caisses-retraite-liberaux", "transmission-cabinet-patientele-retraite"] },
  { n: 6, slug: "pharmaciens-retraite-cavp", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'un pharmacien d'officine : CAVP et épargne",
    motCle: "retraite pharmacien CAVP",
    composant: "GuidePharmaciens",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "transmission-cabinet-patientele-retraite", "societe-exercice-selarl-sasu-retraite", "comparatif-caisses-retraite-liberaux", "assurance-vie-scpi-lmnp-liberaux"] },
  { n: 7, slug: "veterinaires-retraite-carpv", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'un vétérinaire libéral : CARPV et épargne",
    motCle: "retraite vétérinaire CARPV",
    composant: "GuideVeterinaires",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "transmission-cabinet-patientele-retraite", "societe-exercice-selarl-sasu-retraite", "comparatif-caisses-retraite-liberaux", "deduction-fiscale-retraite-liberaux"] },
  { n: 8, slug: "notaires-officiers-ministeriels-retraite", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'un notaire ou officier ministériel",
    motCle: "retraite notaire officier ministériel",
    composant: "GuideNotairesOfficiers",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "transmission-cabinet-patientele-retraite", "societe-exercice-selarl-sasu-retraite", "per-madelin-liberaux", "comparatif-caisses-retraite-liberaux", "assurance-vie-scpi-lmnp-liberaux"] },
  { n: 9, slug: "consultants-freelances-retraite-cipav", type: "guide", famille: "profession", nav: true,
    titre: "Retraite d'un consultant ou freelance : CIPAV et épargne",
    motCle: "retraite consultant freelance CIPAV",
    composant: "GuideConsultantsFreelances",
    liens: ["cotisations-retraite-liberaux-regimes", "per-madelin-liberaux", "societe-exercice-selarl-sasu-retraite", "rachat-trimestres-points-liberaux", "deduction-fiscale-retraite-liberaux", "architectes-retraite-cipav"] },
  { n: 10, slug: "dentistes-sages-femmes-retraite-carcdsf", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'un chirurgien-dentiste ou sage-femme : CARCDSF",
    motCle: "retraite chirurgien-dentiste CARCDSF",
    composant: "GuideDentistesSagesFemmes",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "transmission-cabinet-patientele-retraite", "cumul-emploi-retraite-liberal", "comparatif-caisses-retraite-liberaux", "medecins-retraite-carmf"] },

  // ───────────── (b) Guides transverses ─────────────
  { n: 11, slug: "per-madelin-liberaux", type: "guide", famille: "transverse", nav: true,
    titre: "PER ou Madelin pour un libéral : lequel choisir en 2026 ?",
    motCle: "PER indépendant Madelin profession libérale",
    composant: "GuidePerMadelinLiberaux",
    liens: ["deduction-fiscale-retraite-liberaux", "comparatif-per-assurance-vie-scpi-liberaux", "cotisations-retraite-liberaux-regimes", "offre-audit-contrats-madelin-per-liberaux", "medecins-retraite-carmf", "consultants-freelances-retraite-cipav"] },
  { n: 12, slug: "deduction-fiscale-retraite-liberaux", type: "guide", famille: "transverse", nav: false,
    titre: "Déduire ses versements retraite quand on est libéral",
    motCle: "déduction fiscale PER indépendant",
    composant: "GuideDeductionFiscaleLiberaux",
    liens: ["per-madelin-liberaux", "cotisations-retraite-liberaux-regimes", "societe-exercice-selarl-sasu-retraite", "comparatif-per-assurance-vie-scpi-liberaux", "offre-bilan-retraite-professions-liberales", "medecins-retraite-carmf"] },
  { n: 13, slug: "cotisations-retraite-liberaux-regimes", type: "guide", famille: "transverse", nav: true,
    titre: "Cotisations retraite d'un libéral : base, complémentaire, ASV",
    motCle: "cotisation retraite profession libérale",
    composant: "GuideCotisationsRegimes",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "comparatif-caisses-retraite-liberaux", "deduction-fiscale-retraite-liberaux", "rachat-trimestres-points-liberaux", "architectes-retraite-cipav", "infirmiers-kines-retraite-carpimko"] },
  { n: 14, slug: "pension-moyenne-taux-remplacement-liberaux", type: "guide", famille: "transverse", nav: false,
    titre: "Pension de retraite d'un libéral : montant et taux de remplacement",
    motCle: "pension retraite profession libérale montant",
    composant: "GuidePensionTauxRemplacement",
    liens: ["cotisations-retraite-liberaux-regimes", "comparatif-caisses-retraite-liberaux", "per-madelin-liberaux", "comparatif-per-assurance-vie-scpi-liberaux", "offre-bilan-retraite-professions-liberales", "cumul-emploi-retraite-liberal"] },
  { n: 15, slug: "cumul-emploi-retraite-liberal", type: "guide", famille: "transverse", nav: false,
    titre: "Cumul emploi-retraite pour un libéral : règles et caisses",
    motCle: "cumul emploi retraite profession libérale",
    composant: "GuideCumulLiberal",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "transmission-cabinet-patientele-retraite", "comparatif-caisses-retraite-liberaux", "rachat-trimestres-points-liberaux", "medecins-retraite-carmf", "infirmiers-kines-retraite-carpimko"] },
  { n: 16, slug: "societe-exercice-selarl-sasu-retraite", type: "guide", famille: "transverse", nav: true,
    titre: "SELARL, SASU, EURL : rémunération, dividendes et retraite",
    motCle: "SELARL SASU rémunération dividendes retraite",
    composant: "GuideSocieteExercice",
    liens: ["deduction-fiscale-retraite-liberaux", "per-madelin-liberaux", "pension-moyenne-taux-remplacement-liberaux", "transmission-cabinet-patientele-retraite", "consultants-freelances-retraite-cipav", "avocats-retraite-cnbf"] },
  { n: 17, slug: "rachat-trimestres-points-liberaux", type: "guide", famille: "transverse", nav: false,
    titre: "Racheter des trimestres ou des points quand on est libéral",
    motCle: "rachat de trimestres profession libérale",
    composant: "GuideRachatTrimestresPoints",
    liens: ["cotisations-retraite-liberaux-regimes", "pension-moyenne-taux-remplacement-liberaux", "comparatif-per-assurance-vie-scpi-liberaux", "per-madelin-liberaux", "cumul-emploi-retraite-liberal", "architectes-retraite-cipav"] },
  { n: 18, slug: "transmission-cabinet-patientele-retraite", type: "guide", famille: "transverse", nav: true,
    titre: "Céder son cabinet ou sa patientèle pour financer sa retraite",
    motCle: "transmission cabinet libéral retraite",
    composant: "GuideTransmissionCabinet",
    liens: ["societe-exercice-selarl-sasu-retraite", "cumul-emploi-retraite-liberal", "assurance-vie-scpi-lmnp-liberaux", "offre-preparation-cession-cabinet", "pharmaciens-retraite-cavp", "veterinaires-retraite-carpv"] },
  { n: 19, slug: "assurance-vie-scpi-lmnp-liberaux", type: "guide", famille: "transverse", nav: false,
    titre: "Assurance-vie, SCPI, LMNP : compléter sa retraite de libéral",
    motCle: "épargne retraite libéral assurance-vie SCPI LMNP",
    composant: "GuideAssuranceVieScpiLmnp",
    liens: ["comparatif-per-assurance-vie-scpi-liberaux", "per-madelin-liberaux", "transmission-cabinet-patientele-retraite", "pension-moyenne-taux-remplacement-liberaux", "offre-bilan-retraite-professions-liberales", "societe-exercice-selarl-sasu-retraite"] },

  // ───────────── (c) Offres ─────────────
  { n: 20, slug: "offre-bilan-retraite-professions-liberales", type: "offre", famille: "offre", nav: true,
    titre: "Bilan retraite pour professions libérales : cadrage en 5 étapes",
    motCle: "conseiller retraite profession libérale",
    composant: "OffreBilanRetraiteLiberaux",
    liens: ["pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "cotisations-retraite-liberaux-regimes", "comparatif-per-assurance-vie-scpi-liberaux", "offre-audit-contrats-madelin-per-liberaux", "comparatif-caisses-retraite-liberaux"] },
  { n: 21, slug: "offre-audit-contrats-madelin-per-liberaux", type: "offre", famille: "offre", nav: false,
    titre: "Audit de vos contrats Madelin, PER et assurance-vie de libéral",
    motCle: "audit contrat Madelin PER libéral",
    composant: "OffreAuditContratsLiberaux",
    liens: ["per-madelin-liberaux", "deduction-fiscale-retraite-liberaux", "comparatif-per-assurance-vie-scpi-liberaux", "assurance-vie-scpi-lmnp-liberaux", "offre-bilan-retraite-professions-liberales", "cotisations-retraite-liberaux-regimes"] },
  { n: 22, slug: "offre-preparation-cession-cabinet", type: "offre", famille: "offre", nav: false,
    titre: "Préparer la cession de son cabinet et sa retraite : l'accompagnement",
    motCle: "préparer cession cabinet retraite accompagnement",
    composant: "OffrePreparationCession",
    liens: ["transmission-cabinet-patientele-retraite", "societe-exercice-selarl-sasu-retraite", "assurance-vie-scpi-lmnp-liberaux", "cumul-emploi-retraite-liberal", "offre-bilan-retraite-professions-liberales", "pension-moyenne-taux-remplacement-liberaux"] },

  // ───────────── (d) Comparatifs ─────────────
  { n: 23, slug: "comparatif-caisses-retraite-liberaux", type: "comparatif", famille: "comparatif", nav: true,
    titre: "Caisses de retraite des libéraux : comparatif CIPAV, CARMF, CNBF…",
    motCle: "caisses de retraite professions libérales comparatif",
    composant: "ComparatifCaisses",
    liens: ["medecins-retraite-carmf", "avocats-retraite-cnbf", "architectes-retraite-cipav", "experts-comptables-retraite-cavec", "infirmiers-kines-retraite-carpimko", "pharmaciens-retraite-cavp", "veterinaires-retraite-carpv", "notaires-officiers-ministeriels-retraite", "dentistes-sages-femmes-retraite-carcdsf", "cotisations-retraite-liberaux-regimes"] },
  { n: 24, slug: "comparatif-per-assurance-vie-scpi-liberaux", type: "comparatif", famille: "comparatif", nav: false,
    titre: "PER, Madelin, assurance-vie, SCPI : comparatif pour un libéral",
    motCle: "PER ou assurance-vie profession libérale",
    composant: "ComparatifEnveloppes",
    liens: ["per-madelin-liberaux", "deduction-fiscale-retraite-liberaux", "assurance-vie-scpi-lmnp-liberaux", "societe-exercice-selarl-sasu-retraite", "offre-bilan-retraite-professions-liberales", "pension-moyenne-taux-remplacement-liberaux"] },

  // ───────────── Vague 9 : compléments ─────────────
  { n: 25, slug: "orthophonistes-retraite-carpimko", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'une orthophoniste ou d'un orthophoniste libéral : CARPIMKO",
    motCle: "retraite orthophoniste libérale",
    composant: "GuideOrthophonistes",
    liens: ["comparatif-caisses-retraite-liberaux", "per-madelin-liberaux", "pension-moyenne-taux-remplacement-liberaux", "cotisations-retraite-liberaux-regimes", "infirmiers-kines-retraite-carpimko", "cumul-emploi-retraite-liberal"] },
  { n: 26, slug: "psychologues-retraite-liberaux", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'un psychologue ou psychothérapeute libéral",
    motCle: "retraite psychologue libéral",
    composant: "GuidePsychologues",
    liens: ["comparatif-caisses-retraite-liberaux", "per-madelin-liberaux", "pension-moyenne-taux-remplacement-liberaux", "cotisations-retraite-liberaux-regimes", "consultants-freelances-retraite-cipav", "rachat-trimestres-points-liberaux"] },
  { n: 27, slug: "osteopathes-professions-non-reglementees-retraite", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'un ostéopathe ou d'un praticien non conventionné",
    motCle: "retraite ostéopathe libéral",
    composant: "GuideOsteopathes",
    liens: ["comparatif-caisses-retraite-liberaux", "per-madelin-liberaux", "pension-moyenne-taux-remplacement-liberaux", "cotisations-retraite-liberaux-regimes", "architectes-retraite-cipav", "consultants-freelances-retraite-cipav"] },
  { n: 28, slug: "calendrier-preparation-retraite-liberal", type: "guide", famille: "transverse", nav: true,
    titre: "Préparer sa retraite de libéral : le calendrier à 20, 10 et 5 ans",
    motCle: "préparer retraite profession libérale",
    composant: "GuideCalendrierPreparation",
    liens: ["comparatif-caisses-retraite-liberaux", "per-madelin-liberaux", "pension-moyenne-taux-remplacement-liberaux", "cotisations-retraite-liberaux-regimes", "transmission-cabinet-patientele-retraite", "offre-bilan-retraite-professions-liberales"] },
  { n: 29, slug: "actualites-reformes-retraite-liberaux", type: "guide", famille: "transverse", nav: false,
    titre: "Réformes et actualités de la retraite des libéraux",
    motCle: "réforme retraite professions libérales",
    composant: "GuideActualitesReformes",
    liens: ["comparatif-caisses-retraite-liberaux", "per-madelin-liberaux", "pension-moyenne-taux-remplacement-liberaux", "cotisations-retraite-liberaux-regimes", "comparatif-caisses-retraite-liberaux", "offre-bilan-retraite-professions-liberales"] },
  { n: 30, slug: "simulateur-retraite-liberal", type: "guide", famille: "transverse", nav: true,
    titre: "Simulateur : estimer l'écart de retraite d'un libéral",
    motCle: "simulateur retraite profession libérale",
    composant: "SimulateurRetraiteLiberal",
    liens: ["comparatif-caisses-retraite-liberaux", "per-madelin-liberaux", "pension-moyenne-taux-remplacement-liberaux", "cotisations-retraite-liberaux-regimes", "comparatif-per-assurance-vie-scpi-liberaux", "offre-bilan-retraite-professions-liberales"] },

  // ───────────── (e) Compléments issus de l'absorption de retraite-proflib ─────────────
  { n: 31, slug: "agents-generaux-assurance-retraite-cavamac", type: "guide", famille: "profession", nav: false,
    titre: "Retraite d'un agent général d'assurance : CAVAMAC et épargne",
    motCle: "retraite agent général d'assurance CAVAMAC",
    composant: "GuideAgentsGenerauxAssurance",
    liens: ["cotisations-retraite-liberaux-regimes", "pension-moyenne-taux-remplacement-liberaux", "per-madelin-liberaux", "transmission-cabinet-patientele-retraite", "societe-exercice-selarl-sasu-retraite", "comparatif-caisses-retraite-liberaux"] },
  { n: 32, slug: "interdictions-investissement-profession-reglementee", type: "guide", famille: "transverse", nav: false,
    titre: "Profession réglementée : quels placements et montages éviter",
    motCle: "profession réglementée interdiction investissement",
    composant: "GuideInterdictionsInvestissement",
    liens: ["societe-exercice-selarl-sasu-retraite", "assurance-vie-scpi-lmnp-liberaux", "per-madelin-liberaux", "comparatif-per-assurance-vie-scpi-liberaux", "notaires-officiers-ministeriels-retraite", "avocats-retraite-cnbf"] },
  { n: 33, slug: "apport-cession-holding-sel-retraite", type: "guide", famille: "transverse", nav: false,
    titre: "Apport-cession à une holding : céder sa SEL et préparer sa retraite",
    motCle: "apport-cession 150-0 B ter holding SEL retraite",
    composant: "GuideApportCessionSel",
    liens: ["societe-exercice-selarl-sasu-retraite", "transmission-cabinet-patientele-retraite", "per-madelin-liberaux", "deduction-fiscale-retraite-liberaux", "assurance-vie-scpi-lmnp-liberaux", "offre-preparation-cession-cabinet"] },
  { n: 34, slug: "girardin-industriel-profession-liberale", type: "guide", famille: "transverse", nav: false,
    titre: "Girardin industriel pour un libéral à forte TMI : principe et risques",
    motCle: "girardin industriel profession libérale",
    composant: "GuideGirardinIndustriel",
    liens: ["interdictions-investissement-profession-reglementee", "deduction-fiscale-retraite-liberaux", "per-madelin-liberaux", "comparatif-per-assurance-vie-scpi-liberaux", "assurance-vie-scpi-lmnp-liberaux", "offre-bilan-retraite-professions-liberales"] },
];

export const plPath = (slug) => `${PL_BASE}/${slug}`;
export const PL_SLUGS = PL_PLAN.map((p) => p.slug);
export const PL_PLAN_PAR_SLUG = Object.fromEntries(PL_PLAN.map((p) => [p.slug, p]));
