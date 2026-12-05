// Chiffres de l'espace « Indépendants » — UN BLOC PAR SESSION.
//
// Règle : aucun chiffre en dur dans un composant. Chaque session de rédaction n'écrit
// QUE dans son bloc IND_Snn (n° de session de docs/plan-independants.md), ce qui
// évite tout conflit de fusion. Un chiffre déjà présent dans hypotheses.js (PASS, plafonds
// PER, fiscalité…) ou dans hypotheses-pl.js (PL_Snn, quand il est commun aux libéraux et aux
// indépendants : ex. fermeture du Madelin dans PL_S11) s'importe, il ne se recopie pas ici.
//
// Pour chaque valeur : une unité en commentaire, la source officielle, sa date de
// consultation. Un chiffre non sourcé ne se publie pas : il va dans docs/a-verifier-ind-<n>.md
// (jamais de « À VÉRIFIER » dans une donnée rendue : le test de conformité l'interdit).
//
// Exemple de bloc rempli :
//   export const IND_S01 = {
//     source: "Urssaf / Sécurité sociale des indépendants, barème 2026 (consulté en <mois> 2026)",
//     tauxCotisationBase: 0, // % — à remplacer par la valeur sourcée
//   };
//
// Convention de modification : n'éditer QUE son propre bloc. Les blocs sont volontairement
// vides au départ ; ne pas les supprimer, ne pas les réordonner.

export const IND_S01 = {};
export const IND_S02 = {};
export const IND_S03 = {
  // Sources : entreprendre.service-public.gouv.fr, fiches F23369 (retraite du micro-entrepreneur, vérifiée le 14 octobre 2026),
  // F37353 (régime micro-social, vérifiée le 21 février 2026), F36611 (cumul retraité et micro-entrepreneur, vérifiée le
  // 9 novembre 2026) ; circulaire Cnav 2026-12 du 7 avril 2026 (legislation.lassuranceretraite.fr) ; service-public.gouv.fr
  // F14043 (âge légal, vérifiée le 14 août 2026) ; Insee Références « Emplois et revenus des indépendants », mai 2025
  // (fiche « Pensions de retraite des non-salariés », données Drees EIR 2020). Consultées le 6 décembre 2026.
  annee: 2026,
  tauxVente: 12.3, // % du chiffre d'affaires — vente de marchandises (micro-social 2026)
  tauxServicesBic: 21.2, // % — prestations de services BIC (micro-social 2026)
  tauxBncNonReglemente: 25.6, // % — professions libérales non réglementées hors Cipav (micro-social 2026)
  tauxBncCipav: 23.2, // % — professions libérales relevant de la Cipav (micro-social 2026)
  tauxMeubleTourismeClasse: 6, // % — meublé de tourisme classé (micro-social 2026)
  plafondCaCommerce: 203100, // € — plafond de chiffre d'affaires, vente et fourniture de logement (2026)
  plafondCaServices: 83600, // € — plafond de chiffre d'affaires, prestations de services et libéraux (2026)
  smicHoraire: 12.02, // € — Smic horaire au 1er janvier 2026
  heuresSmicTrimestre: 150, // heures de Smic de revenu cotisé pour un trimestre
  revenuTrimestre: 1803, // € de revenu cotisé par trimestre (150 × Smic horaire 2026)
  trimestresMaxAn: 4, // trimestres validables au maximum par an
  tauxCotisationRetraiteBase: 17.87, // % — taux de retraite de base des indépendants servant au calcul des droits (2025 et 2026)
  repartitionBase: 43.45, // % du forfait affecté à la retraite de base (vente, BIC services, meublé de location, 2026)
  repartitionComplementaire: 19.75, // % du forfait affecté à la retraite complémentaire (même périmètre, 2026)
  valeurAcquisitionPointRci: 21.726, // € — valeur d'acquisition du point de retraite complémentaire 2026
  tauxPleinPension: 50, // % du revenu annuel moyen à taux plein
  meilleuresAnnees: 25, // nombre de meilleures années retenues pour le revenu annuel moyen
  trimestresTauxPlein1966: 172, // trimestres pour le taux plein, générations 1966 et suivantes
  ageTauxPleinAutomatique: 67, // ans — taux plein quel que soit le nombre de trimestres
  ageLegal1969: 64, // ans — âge légal, générations nées à compter du 1er janvier 1969
  cumulAnnee: 2027, // retraites liquidées à compter du 1er janvier 2027 : nouvelles règles de cumul en micro
  cumulSeuil: 7000, // € de chiffre d'affaires — seuil de cumul entre l'âge légal et 67 ans (année 2027)
  cumulReductionPct: 50, // % du dépassement déduit de la pension
  rachatAnnees: 6, // dernières années rachetables (rachat « Madelin » des travailleurs indépendants)
  pensionMoyenneArtisansCommercants: 1230, // € brut mensuel, droit direct, tous régimes, fin 2020 (Insee/Drees)
  pensionMoyenneNonSalaries: 1180, // € brut mensuel, droit direct, tous régimes, fin 2020, ensemble des non-salariés
  anneePension: 2020, // année des données de pension citées
};
export const IND_S04 = {};
export const IND_S05 = {};
export const IND_S06 = {};
export const IND_S07 = {
  source: "Service-public (fiches F23890 vérifiée le 8 octobre 2026 et F33535 vérifiée le 13 mai 2026) et Assurance retraite (page mise à jour le 2 novembre 2026), consultées le 6 décembre 2026",
  anneeIntegrationRegimeGeneral: 2020, // année d'intégration des indépendants au régime général (Assurance retraite)
  anneeCreationRci: 2013, // création du régime complémentaire des indépendants (RCI), commun artisans-commerçants (1er janvier 2013)
  tauxPleinPct: 50, // % du revenu annuel moyen (pension de base, droits depuis 1973)
  meilleuresAnnees: 25, // meilleures années retenues pour les assurés nés à partir de 1953
  decotePctParTrimestre: 1.25, // % par trimestre manquant, 20 trimestres maximum
  surcotePctParTrimestre: 1.25, // % par trimestre supplémentaire
  decoteMaxTrimestres: 20, // trimestres
  trimestresMaxParAn: 4, // trimestres validables par année civile
  ageLegal: 64, // ans, personnes nées à partir du 1er janvier 1969
  ageTauxPleinAuto: 67, // ans
  dureeRequise: 172, // trimestres, générations nées à partir de 1966
  valeurServicePointRci2026: 1.347, // € par point et par an, au 1er janvier 2026 (circulaire Cnav 2025/31 du 22 décembre 2025)
  abattementAssiettePct: 26, // % abattement forfaitaire de la nouvelle assiette sociale, applicable à partir d'avril 2026
};
export const IND_S08 = {
  // Sources : service-public.gouv.fr, fiche « Plan d'épargne retraite (PER) » F34982 / F36526 (vérifiée le 12 octobre 2026) ;
  // impots.gouv.fr, « Je cotise à un contrat Madelin. Quel est mon avantage fiscal ? » ; BOFiP BOI-IR-BASE-20-50-10 et
  // BOI-IR-BASE-20-50-20 (versions du 17 février 2026). Consultées le 6 décembre 2026.
  // Valeurs communes (fermeture du Madelin, frais et délai de transfert, âge de fin de déduction) : lues dans PL_S11 ;
  // plafonds et durées de report : lus dans PER_PLAFOND (hypotheses.js). Aucun chiffre recopié ici.
  source: "service-public.gouv.fr, fiche F34982 (vérifiée le 12 octobre 2026) ; impots.gouv.fr, contrats Madelin ; BOFiP BOI-IR-BASE-20-50-10 et BOI-IR-BASE-20-50-20",
  dateConsultation: "décembre 2026",
};
export const IND_S09 = {};
export const IND_S10 = {};
export const IND_S11 = {};
export const IND_S12 = {};
export const IND_S13 = {};
export const IND_S14 = {};
export const IND_S15 = {};
export const IND_S16 = {};
export const IND_S17 = {};
export const IND_S18 = {};
export const IND_S19 = {};
export const IND_S20 = {};
export const IND_S21 = {};
export const IND_S22 = {};
export const IND_S23 = {};
export const IND_S24 = {};
