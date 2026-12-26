// PLAN ÉDITORIAL de l'espace « Salariés » — version machine.
// Version lisible : docs/plan-salaries.md (générée par scripts/gen-plan-salaries.mjs, à garder synchronisée).
//
// Ce fichier ne contient QUE des données. Il est lu par :
//  - src/lib/sal-registry.js (jointure plan ↔ fichiers réellement présents),
//  - le hub /salaries (ordre et regroupement),
//  - la navigation (entrées `nav: true`, affichées seulement si publiées),
//  - le test src/lib/sal.test.jsx.
//
// Les sessions de contenu NE MODIFIENT PAS ce fichier : elles créent
// src/pages/sal/<composant>.jsx + src/pages/sal/<composant>.meta.js.
//
// Champs d'une entrée (identiques à ind-plan.js) :
//  n          numéro de session de rédaction (1..24), une session = un contenu
//  slug       dernier segment de l'URL ; path = /salaries/<slug>
//  type       'guide' | 'offre' | 'comparatif'
//  famille    'situation' | 'transverse' | 'offre' | 'comparatif'
//  titre      titre de travail (≤ 65 caractères conseillés, 70 max)
//  motCle     mot-clé principal visé (voir docs/seo-salaries.md)
//  composant  nom du fichier (sans extension) dans src/pages/sal/
//  perimetre  périmètre de la session (lu par le générateur de docs/plan-salaries.md)
//  liens      slugs des autres contenus du plan à relier OBLIGATOIREMENT
//             (rendus via <LienSal slug="…"> : le lien n'apparaît que si la cible existe)
//  nav        true → sous-entrée du menu « Salariés » (si publiée)

export const SAL_BASE = "/salaries";

export const SAL_TYPES = {
  guide: "Guide",
  offre: "Offre",
  comparatif: "Comparatif",
};

export const SAL_FAMILLES = [
  { id: "situation", titre: "Votre situation de salarié", intro: "Cadre, non-cadre, carrière à temps partiel ou hachée, CDD et intérim, cadre dirigeant, salarié proche de la retraite, contrat d'entreprise de type article 83 : chaque situation a ses droits et ses possibilités d'épargne." },
  { id: "transverse", titre: "Les sujets communs à tous les salariés", intro: "Régime général et Agirc-Arrco, PER individuel, PER collectif et épargne salariale, déduction fiscale, rachat de trimestres, carrière longue, cumul emploi-retraite, calendrier de préparation, réformes, pension moyenne et simulateur." },
  { id: "comparatif", titre: "Comparer", intro: "Des tableaux pour comparer les formes de PER et les autres placements, avec leurs limites." },
  { id: "offre", titre: "Se faire accompagner", intro: "Les accompagnements proposés par EXP Capital aux salariés : bilan retraite, audit des contrats, préparation du départ." },
];

export const SAL_PLAN = [
  // ───────────── (a) Guides par situation ─────────────
  { n: 1, slug: "cadres-retraite-agirc-arrco-epargne", type: "guide", famille: "situation", nav: true,
    titre: "Retraite d'un cadre : Agirc-Arrco, points et épargne à prévoir",
    motCle: "retraite cadre",
    composant: "GuideCadres",
    perimetre: "Cadre du privé : retraite de base au plafond, poids de la complémentaire Agirc-Arrco (tranches 1 et 2, points, tranche C historique avant 2016), pension et taux de remplacement illustratifs, leviers d'épargne (PER, assurance-vie, immobilier). Renvoi vers /guide/retraite-complementaire-agirc-arrco-cadres-calcul et /guide/retraite-cadre-ou-fonctionnaire-comparaison au lieu de les dupliquer. Ne pas détailler le régime commun (session 8).",
    liens: ["regime-general-agirc-arrco-salaries", "pension-moyenne-taux-remplacement-salaries", "per-individuel-salarie", "per-collectif-epargne-salariale-retraite", "cadre-dirigeant-retraite-supplementaire", "comparatif-per-assurance-vie-immobilier-salaries"] },
  { n: 2, slug: "non-cadres-retraite-salaries-prive", type: "guide", famille: "situation", nav: true,
    titre: "Retraite d'un salarié non-cadre : régime général et Agirc-Arrco",
    motCle: "retraite salarié non cadre",
    composant: "GuideNonCadres",
    perimetre: "Salarié non-cadre du privé : part de la base et de la complémentaire, taux de remplacement, effet des primes et du salaire de carrière, marges de manœuvre réalistes (épargne salariale, PER, rachat de trimestres). Angle : pas de jargon, exemples illustratifs à hypothèses affichées.",
    liens: ["regime-general-agirc-arrco-salaries", "pension-moyenne-taux-remplacement-salaries", "per-collectif-epargne-salariale-retraite", "rachat-trimestres-annees-etudes-salaries", "calendrier-preparation-retraite-salarie", "simulateur-retraite-salarie"] },
  { n: 3, slug: "carriere-hachee-temps-partiel-retraite-salarie", type: "guide", famille: "situation", nav: false,
    titre: "Retraite et carrière hachée, temps partiel ou multi-régimes",
    motCle: "retraite carrière hachée temps partiel",
    composant: "GuideCarriereHacheeTempsPartiel",
    perimetre: "Salarié à temps partiel, interruptions de carrière, périodes dans plusieurs régimes (salarié, fonction publique, indépendant, étranger) : validation des trimestres, durée d'assurance, calcul sur plusieurs régimes, surcotisation, rachat, retraite progressive. Renvoi vers /guide/retraite-frontalier-demande-pensions-plusieurs-pays, /guide/reconstitution-de-carriere-demande-justificatifs et /guide/majoration-pension-enfants-trimestres-maternite.",
    liens: ["regime-general-agirc-arrco-salaries", "rachat-trimestres-annees-etudes-salaries", "carriere-longue-age-depart-salaries", "cdd-interim-multi-employeurs-retraite", "pension-moyenne-taux-remplacement-salaries", "simulateur-retraite-salarie"] },
  { n: 4, slug: "salarie-proche-retraite-que-faire", type: "guide", famille: "situation", nav: true,
    titre: "Salarié proche de la retraite : les démarches et choix à faire",
    motCle: "salarié proche de la retraite",
    composant: "GuideSalarieProcheRetraite",
    perimetre: "Salarié à moins de cinq ans du départ : relevé de carrière, estimation indicative globale, choix de la date, rachat éventuel, indemnité de départ, devenir du PEE et du PER, cumul ou retraite progressive. Renvoi vers /guide/demande-de-retraite-demarches-calendrier, /guide/indemnite-depart-retraite-impot-que-faire, /guide/debloquer-pee-perco-depart-retraite.",
    liens: ["calendrier-preparation-retraite-salarie", "carriere-longue-age-depart-salaries", "cumul-emploi-retraite-salarie", "rachat-trimestres-annees-etudes-salaries", "per-collectif-epargne-salariale-retraite", "offre-preparation-depart-retraite"] },
  { n: 5, slug: "cdd-interim-multi-employeurs-retraite", type: "guide", famille: "situation", nav: false,
    titre: "Retraite en CDD, intérim ou multi-employeurs : vos droits",
    motCle: "retraite CDD intérim",
    composant: "GuideCddInterimMultiEmployeurs",
    perimetre: "Salarié en CDD, intérim, CDI intérimaire, plusieurs employeurs simultanés : cotisations et validation des trimestres, périodes de chômage, points Agirc-Arrco, relevé de carrière, épargne possible malgré l'instabilité (PEE accessible quel que soit le contrat, PER individuel).",
    liens: ["carriere-hachee-temps-partiel-retraite-salarie", "regime-general-agirc-arrco-salaries", "per-individuel-salarie", "rachat-trimestres-annees-etudes-salaries", "pension-moyenne-taux-remplacement-salaries", "non-cadres-retraite-salaries-prive"] },
  { n: 6, slug: "cadre-dirigeant-retraite-supplementaire", type: "guide", famille: "situation", nav: false,
    titre: "Cadre dirigeant : retraite supplémentaire et rémunération",
    motCle: "retraite cadre dirigeant",
    composant: "GuideCadreDirigeant",
    perimetre: "Cadre dirigeant ou cadre supérieur salarié (pas mandataire social : renvoyer le dirigeant assimilé salarié vers /independants/dirigeant-assimile-salarie-retraite) : plafonnement des cotisations, écart entre dernier revenu et pension, retraite supplémentaire d'entreprise (PER obligatoire, article 83, retraite à prestations définies dite article 39 : rappeler le cadre, sans chiffres non sourcés), épargne personnelle, fiscalité des hauts revenus.",
    liens: ["cadres-retraite-agirc-arrco-epargne", "article-83-per-obligatoire-salarie", "per-individuel-salarie", "deduction-fiscale-retraite-salaries", "comparatif-per-assurance-vie-immobilier-salaries", "offre-bilan-retraite-salaries"] },
  { n: 7, slug: "article-83-per-obligatoire-salarie", type: "guide", famille: "situation", nav: false,
    titre: "Contrat article 83 ou PER obligatoire : que faire en tant que salarié",
    motCle: "article 83 retraite",
    composant: "GuideArticle83PerObligatoire",
    perimetre: "Salarié couvert par un contrat de retraite supplémentaire d'entreprise à cotisations définies : article 83 historique et PER d'entreprise obligatoire, sortie en rente, cas de déblocage anticipé, départ de l'entreprise, conserver ou transférer vers un PER individuel, frais, vérifications dans le contrat. Sources : Service-public (F36526), DREES (fiche 28), textes.",
    liens: ["per-collectif-epargne-salariale-retraite", "per-individuel-salarie", "comparatif-per-individuel-collectif-article-83", "offre-audit-contrats-salaries", "cadre-dirigeant-retraite-supplementaire", "deduction-fiscale-retraite-salaries"] },

  // ───────────── (b) Guides transverses ─────────────
  { n: 8, slug: "regime-general-agirc-arrco-salaries", type: "guide", famille: "transverse", nav: true,
    titre: "Retraite d'un salarié du privé : régime général et Agirc-Arrco",
    motCle: "retraite salarié du privé",
    composant: "GuideRegimeGeneralAgircArrco",
    perimetre: "Mécanique commune : pension de base (salaire annuel moyen des 25 meilleures années, taux, durée d'assurance), retraite complémentaire Agirc-Arrco en points (valeur d'achat et de service, fusion 2019, coefficients de solidarité), relevé de carrière. Renvoi vers /guide/verifier-releve-de-carriere-retraite et /guide/surcote-decote-retraite.",
    liens: ["pension-moyenne-taux-remplacement-salaries", "cadres-retraite-agirc-arrco-epargne", "non-cadres-retraite-salaries-prive", "carriere-longue-age-depart-salaries", "rachat-trimestres-annees-etudes-salaries", "simulateur-retraite-salarie"] },
  { n: 9, slug: "per-individuel-salarie", type: "guide", famille: "transverse", nav: true,
    titre: "PER individuel pour un salarié : fonctionnement, frais, sortie",
    motCle: "PER individuel salarié",
    composant: "GuidePerIndividuelSalarie",
    perimetre: "PER individuel ouvert par un salarié : versements, déduction (renvoi vers la session 11 pour le détail), gestion libre ou pilotée, frais, déblocage anticipé, sortie en capital ou en rente, transfert. Renvoi vers /guide/faut-il-ouvrir-un-per, /guide/quel-est-le-meilleur-per et /guide/fiscalite-sortie-per.",
    liens: ["deduction-fiscale-retraite-salaries", "per-collectif-epargne-salariale-retraite", "comparatif-per-individuel-collectif-article-83", "comparatif-per-assurance-vie-immobilier-salaries", "offre-audit-contrats-salaries", "cadres-retraite-agirc-arrco-epargne"] },
  { n: 10, slug: "per-collectif-epargne-salariale-retraite", type: "guide", famille: "transverse", nav: true,
    titre: "PER collectif et épargne salariale : PEE, intéressement, abondement",
    motCle: "PER collectif PERCOL épargne salariale",
    composant: "GuidePerCollectifEpargneSalariale",
    perimetre: "PER d'entreprise collectif (ex-PERCO), PEE, participation, intéressement, abondement et plafonds, jours de repos, alimentation, transfert entrant et sortant, perte éventuelle de l'abondement, sortie à la retraite. Renvoi vers /guide/debloquer-pee-perco-depart-retraite. Chiffres : PASS et plafonds d'abondement officiels datés uniquement.",
    liens: ["per-individuel-salarie", "article-83-per-obligatoire-salarie", "comparatif-per-individuel-collectif-article-83", "salarie-proche-retraite-que-faire", "non-cadres-retraite-salaries-prive", "offre-audit-contrats-salaries"] },
  { n: 11, slug: "deduction-fiscale-retraite-salaries", type: "guide", famille: "transverse", nav: false,
    titre: "Déduire ses versements retraite quand on est salarié",
    motCle: "déduction fiscale PER salarié",
    composant: "GuideDeductionFiscaleSalaries",
    perimetre: "Plafond de déduction d'un salarié (10 % des revenus nets avec plancher et plafond, report sur trois ans, plafond mutualisé du couple, abondement et cotisations obligatoires qui consomment le plafond), case 6NS, option de ne pas déduire, effet du taux marginal. Renvoi vers /guide/declarer-versements-per-impots-case-6ns et /guide/plafond-per-versement-avant-31-decembre-2026 ; ne pas les dupliquer.",
    liens: ["per-individuel-salarie", "per-collectif-epargne-salariale-retraite", "article-83-per-obligatoire-salarie", "comparatif-per-assurance-vie-immobilier-salaries", "cadre-dirigeant-retraite-supplementaire", "offre-bilan-retraite-salaries"] },
  { n: 12, slug: "rachat-trimestres-annees-etudes-salaries", type: "guide", famille: "transverse", nav: false,
    titre: "Racheter des trimestres ou des années d'études : salariés",
    motCle: "rachat de trimestres années d'études",
    composant: "GuideRachatTrimestresSalaries",
    perimetre: "Rachat d'années d'études et d'années incomplètes : conditions, barème selon l'âge, option taux seul ou taux et durée, déduction fiscale, intérêt selon la situation. Renvoi vers /guide/combien-coute-rachat-trimestres-retraite, /guide/racheter-des-trimestres-demarche-option-deduction et /guide/rachat-de-trimestres-ou-per-que-choisir ; apporter l'angle salarié, ne pas dupliquer.",
    liens: ["regime-general-agirc-arrco-salaries", "carriere-longue-age-depart-salaries", "carriere-hachee-temps-partiel-retraite-salarie", "per-individuel-salarie", "comparatif-per-assurance-vie-immobilier-salaries", "pension-moyenne-taux-remplacement-salaries"] },
  { n: 13, slug: "carriere-longue-age-depart-salaries", type: "guide", famille: "transverse", nav: false,
    titre: "Âge de départ, carrière longue, surcote et décote pour un salarié",
    motCle: "âge de départ retraite carrière longue",
    composant: "GuideCarriereLongueAgeDepart",
    perimetre: "Âge légal (suspension de la réforme de 2023 jusqu'au 1er janvier 2028), durée d'assurance requise selon la génération, carrière longue, âge d'annulation de la décote, surcote, coefficients de solidarité Agirc-Arrco. Chiffres : textes et fiches officiels uniquement, génération par génération ; les sources de presse divergent. Renvoi vers /guide/age-de-depart-retraite-trimestres-duree-assurance, /guide/retraite-anticipee-carriere-longue-conditions et /guide/surcote-decote-retraite.",
    liens: ["regime-general-agirc-arrco-salaries", "rachat-trimestres-annees-etudes-salaries", "cumul-emploi-retraite-salarie", "actualites-reformes-retraite-salaries", "salarie-proche-retraite-que-faire", "simulateur-retraite-salarie"] },
  { n: 14, slug: "cumul-emploi-retraite-salarie", type: "guide", famille: "transverse", nav: false,
    titre: "Cumul emploi-retraite et retraite progressive pour un salarié",
    motCle: "cumul emploi retraite salarié",
    composant: "GuideCumulSalarie",
    perimetre: "Cumul emploi-retraite libéralisé ou plafonné, nouveaux droits ou non, retraite progressive (conditions, demande, effet sur la pension), accord de l'employeur. Renvoi vers /guide/cumul-emploi-retraite-comment-ca-marche, /guide/retraite-progressive-ou-cumul-emploi-retraite et /guide/retraite-progressive-demarche-delais-employeur ; apporter l'angle salarié.",
    liens: ["carriere-longue-age-depart-salaries", "salarie-proche-retraite-que-faire", "regime-general-agirc-arrco-salaries", "pension-moyenne-taux-remplacement-salaries", "actualites-reformes-retraite-salaries", "calendrier-preparation-retraite-salarie"] },
  { n: 15, slug: "assurance-vie-scpi-lmnp-salaries", type: "guide", famille: "transverse", nav: false,
    titre: "Assurance-vie, SCPI, LMNP : compléter sa retraite de salarié",
    motCle: "épargne retraite salarié assurance-vie SCPI LMNP",
    composant: "GuideAssuranceVieScpiLmnpSalaries",
    perimetre: "Les enveloppes hors PER pour un salarié : assurance-vie (fiscalité après 8 ans), SCPI, LMNP (limites, risques, fiscalité), liquidité, frais, risques énoncés. Renvoi vers /strategies/assurance-vie-retraite, /strategies/immobilier-retraite et /guide/completer-sa-retraite-sans-per ; aucun rendement affiché comme acquis.",
    liens: ["comparatif-per-assurance-vie-immobilier-salaries", "per-individuel-salarie", "calendrier-preparation-retraite-salarie", "pension-moyenne-taux-remplacement-salaries", "offre-bilan-retraite-salaries", "salarie-proche-retraite-que-faire"] },
  { n: 16, slug: "calendrier-preparation-retraite-salarie", type: "guide", famille: "transverse", nav: true,
    titre: "Préparer sa retraite de salarié : le calendrier à 40, 50 et 55 ans",
    motCle: "préparer sa retraite salarié",
    composant: "GuideCalendrierPreparation",
    perimetre: "Feuille de route par tranche d'âge (40, 45, 50, 55, 58-60 ans, dernière année) : relevé de carrière, EIG, rachat, épargne, choix des enveloppes, démarche de départ. Renvoi vers /guide/preparer-sa-retraite-a-40-ans et /guide/preparer-sa-retraite-a-50-ans ; ne pas les dupliquer, apporter l'angle salarié.",
    liens: ["regime-general-agirc-arrco-salaries", "pension-moyenne-taux-remplacement-salaries", "rachat-trimestres-annees-etudes-salaries", "per-individuel-salarie", "salarie-proche-retraite-que-faire", "offre-bilan-retraite-salaries"] },
  { n: 17, slug: "actualites-reformes-retraite-salaries", type: "guide", famille: "transverse", nav: false,
    titre: "Retraite des salariés : réformes et actualités à suivre",
    motCle: "réforme retraite salariés",
    composant: "GuideActualitesReformes",
    perimetre: "Suspension de la réforme de 2023 et calendrier, revalorisations Agirc-Arrco, évolutions de l'épargne retraite et de l'épargne salariale, travaux du COR. Chaque fait daté et sourcé (Légifrance, Service-public, Agirc-Arrco, COR) ; distinguer ce qui est voté de ce qui est en débat ; aucune prévision.",
    liens: ["regime-general-agirc-arrco-salaries", "carriere-longue-age-depart-salaries", "cumul-emploi-retraite-salarie", "pension-moyenne-taux-remplacement-salaries", "calendrier-preparation-retraite-salarie", "per-collectif-epargne-salariale-retraite"] },
  { n: 18, slug: "pension-moyenne-taux-remplacement-salaries", type: "guide", famille: "transverse", nav: false,
    titre: "Pension d'un salarié : montant moyen et taux de remplacement",
    motCle: "pension moyenne retraite salarié taux de remplacement",
    composant: "GuidePensionTauxRemplacementSalaries",
    perimetre: "Pensions moyennes (DREES, Insee) et taux de remplacement (COR) du salarié du privé, cadre et non-cadre, hommes et femmes, avec les limites des moyennes. Renvoi vers /guide/estimer-sa-pension-retraite-taux-de-remplacement. Chaque chiffre : source, année, définition.",
    liens: ["regime-general-agirc-arrco-salaries", "cadres-retraite-agirc-arrco-epargne", "non-cadres-retraite-salaries-prive", "comparatif-per-assurance-vie-immobilier-salaries", "offre-bilan-retraite-salaries", "simulateur-retraite-salarie"] },

  // ───────────── (c) Offres ─────────────
  { n: 19, slug: "offre-bilan-retraite-salaries", type: "offre", famille: "offre", nav: false,
    titre: "Bilan retraite pour salariés : cadrage en 5 étapes",
    motCle: "bilan retraite salarié conseil",
    composant: "OffreBilanRetraiteSalaries",
    perimetre: "Page d'offre (modèle : src/pages/ind/OffreBilanRetraiteIndependants.jsx et AccompagnementCapitalisation.jsx) : cadrage du bilan, documents à réunir (relevé de carrière, relevé de points, contrats d'entreprise), étapes, livrables, cadre CIF, CTA vers /bilan-retraite. Aucun tarif ni promesse non validés.",
    liens: ["pension-moyenne-taux-remplacement-salaries", "regime-general-agirc-arrco-salaries", "per-individuel-salarie", "comparatif-per-assurance-vie-immobilier-salaries", "offre-audit-contrats-salaries", "simulateur-retraite-salarie"] },
  { n: 20, slug: "offre-audit-contrats-salaries", type: "offre", famille: "offre", nav: false,
    titre: "Audit de vos contrats retraite : PER, article 83, assurance-vie",
    motCle: "audit contrat retraite salarié PER article 83",
    composant: "OffreAuditContratsSalaries",
    perimetre: "Page d'offre : audit des contrats d'entreprise (PER collectif, PER obligatoire, article 83, PEE) et individuels (PER, assurance-vie) : frais, allocation, conditions de sortie, transfert, abondement à préserver. Modèle : src/pages/ind/OffreAuditContratsIndependants.jsx.",
    liens: ["article-83-per-obligatoire-salarie", "per-collectif-epargne-salariale-retraite", "per-individuel-salarie", "comparatif-per-individuel-collectif-article-83", "offre-bilan-retraite-salaries", "deduction-fiscale-retraite-salaries"] },
  { n: 21, slug: "offre-preparation-depart-retraite", type: "offre", famille: "offre", nav: false,
    titre: "Préparer son départ à la retraite : accompagnement des salariés",
    motCle: "accompagnement départ à la retraite salarié",
    composant: "OffrePreparationDepartRetraite",
    perimetre: "Page d'offre pour les salariés à 2-5 ans du départ : calendrier, déblocage du PEE et du PER, indemnité de départ, rachat éventuel, sortie des contrats, cumul ou retraite progressive. Modèle : src/pages/ind/OffrePreparationCessionEntreprise.jsx.",
    liens: ["salarie-proche-retraite-que-faire", "calendrier-preparation-retraite-salarie", "cumul-emploi-retraite-salarie", "carriere-longue-age-depart-salaries", "offre-bilan-retraite-salaries", "per-collectif-epargne-salariale-retraite"] },

  // ───────────── (d) Comparatifs ─────────────
  { n: 22, slug: "comparatif-per-individuel-collectif-article-83", type: "comparatif", famille: "comparatif", nav: false,
    titre: "PER individuel, PER collectif, PER obligatoire : le comparatif",
    motCle: "comparatif PER individuel collectif obligatoire article 83",
    composant: "ComparatifPer",
    perimetre: "Tableau comparatif des trois formes de PER (individuel, collectif, obligatoire / article 83) : qui l'ouvre, versements, abondement, déduction, sortie, transfert, frais, limites. Sans classement ni « meilleur ».",
    liens: ["per-individuel-salarie", "per-collectif-epargne-salariale-retraite", "article-83-per-obligatoire-salarie", "deduction-fiscale-retraite-salaries", "offre-audit-contrats-salaries", "comparatif-per-assurance-vie-immobilier-salaries"] },
  { n: 23, slug: "comparatif-per-assurance-vie-immobilier-salaries", type: "comparatif", famille: "comparatif", nav: false,
    titre: "PER, assurance-vie, SCPI, LMNP : comparatif pour un salarié",
    motCle: "PER assurance-vie immobilier retraite salarié comparatif",
    composant: "ComparatifEnveloppes",
    perimetre: "Comparatif des enveloppes pour un salarié : PER, assurance-vie, PEA, SCPI, LMNP, épargne salariale : fiscalité à l'entrée, en cours et à la sortie, liquidité, risques, frais. Sans classement. Renvoi vers /guide/per-vs-assurance-vie-retraite et /guide/per-ou-immobilier-locatif.",
    liens: ["per-individuel-salarie", "deduction-fiscale-retraite-salaries", "assurance-vie-scpi-lmnp-salaries", "per-collectif-epargne-salariale-retraite", "offre-bilan-retraite-salaries", "pension-moyenne-taux-remplacement-salaries"] },

  // ───────────── (e) Simulateur ─────────────
  { n: 24, slug: "simulateur-retraite-salarie", type: "guide", famille: "transverse", nav: true,
    titre: "Simulateur : estimer l'écart de retraite d'un salarié",
    motCle: "simulateur retraite salarié",
    composant: "SimulateurRetraiteSalarie",
    perimetre: "Simulateur : s'inspirer de src/pages/ind/SimulateurRetraiteIndependant.jsx et src/lib/ind-simulateur.js (créer son propre src/lib/sal-simulateur.js + test) ; estimer l'écart entre pension estimée (base + Agirc-Arrco) et revenu souhaité, hypothèses affichées et modifiables, aucun rendement garanti.",
    liens: ["regime-general-agirc-arrco-salaries", "pension-moyenne-taux-remplacement-salaries", "per-individuel-salarie", "comparatif-per-assurance-vie-immobilier-salaries", "calendrier-preparation-retraite-salarie", "offre-bilan-retraite-salaries"] },
];

export const salPath = (slug) => `${SAL_BASE}/${slug}`;
export const SAL_SLUGS = SAL_PLAN.map((p) => p.slug);
export const SAL_PLAN_PAR_SLUG = Object.fromEntries(SAL_PLAN.map((p) => [p.slug, p]));
