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

export const IND_S01 = {
  // Artisans (TNS) — barèmes 2026. Sources : service-public.gouv.fr (entreprendre), fiches F33841 (vérifiée le 13 mai 2026)
  // et F23369 (vérifiée le 14 octobre 2026) ; Cnav, circulaires 2025-31 (22/12/2025), 2025-33 (23/12/2025) et 2026-07 (05/03/2026) ;
  // INSEE, Insee Références « Emploi et revenus des indépendants » (éd. 2025, fiche 1.11) ; DREES, « Les retraités et les retraites » (éd. 2026).
  // Consultées le 6 décembre 2026 (urssaf.fr inaccessible : barèmes lus sur service-public.gouv.fr, qui les reprend).
  source: "service-public.gouv.fr (F33841, F23369) ; Cnav, circulaires 2025-31, 2025-33 et 2026-07 ; INSEE (2025) ; DREES (2026) — consultés le 6 décembre 2026",
  annee: 2026,
  tauxBase: 17.87, // % — retraite de base, jusqu'à 1 PASS (2026)
  tauxBaseAuDela: 0.72, // % — retraite de base, au-delà de 1 PASS (2026)
  cotisationMinimaleBase: 967, // € — cotisation minimale retraite de base (2026)
  assietteMinimaleBase: 5409, // € — assiette minimale retraite de base (450 × SMIC horaire 12,02 €)
  tauxRci1: 8.1, // % — retraite complémentaire RCI, tranche 1 (2026)
  tauxRci2: 9.1, // % — RCI, tranche 2 (2026)
  plafondRci1: 44286, // € — limite de la tranche 1 du RCI (2026)
  plafondRci2: 192240, // € — limite de la tranche 2 du RCI (4 PASS 2026)
  pass2026: 48060, // € — PASS 2026
  tauxPleinPct: 50, // % — taux plein de la retraite de base
  meilleuresAnnees: 25, // années retenues pour le revenu annuel moyen
  smicHoraire2026: 12.02, // € brut au 1er janvier 2026 (décret 2025-1228)
  heuresParTrimestre: 150, // heures de SMIC pour valider un trimestre
  revenuTrimestre: 1803, // € de revenu cotisé pour 1 trimestre (2026)
  revenuQuatreTrimestres: 7212, // € de revenu cotisé pour 4 trimestres (2026)
  valeurServicePointRci: 1.347, // € — valeur de service du point RCI au 1er janvier 2026
  valeurAchatPointRci: 21.726, // € — valeur d'achat du point RCI en 2026
  ageTauxPleinAuto: 67, // ans — taux plein sans condition de durée
  pensionMoyenneDroitDirect2024: 1752, // € brut/mois — tous retraités, tous régimes (DREES, fin 2024)
  pensionMoyenneArtisansCommercants2020: 1230, // € brut/mois — anciens artisans et commerçants, droit direct, tous régimes (INSEE, fin 2020)
  pensionMoyenneToutRetraites2020: 1540, // € brut/mois — ensemble des retraités fin 2020 (INSEE)
  microServicesArtisanalTaux: 21.2, // % du chiffre d'affaires — prestations artisanales BIC (service-public F23369)
  microVenteTaux: 12.3, // % du chiffre d'affaires — vente de marchandises
  complementTnsPct: 15, // % — complément de déduction PER des TNS sur la fraction du bénéfice entre 1 et 8 PASS (BOFiP BOI-IR-BASE-20-50-20)
  secondePensionPlafondPassPct: 5, // % du PASS — plafond de la seconde pension en cumul (Assurance retraite)
  ages: [
    ["1964", "62 ans et 9 mois", 170],
    ["1965 (janvier à mars)", "62 ans et 9 mois", 170],
    ["1965 (avril à décembre)", "63 ans", 171],
    ["1966", "63 ans et 3 mois", 172],
    ["1967", "63 ans et 6 mois", 172],
    ["1968", "63 ans et 9 mois", 172],
    ["1969 et après", "64 ans", 172],
  ], // retraites à effet à partir du 1er septembre 2026 (Cnav, circulaire 2026-07, annexe 1 ; service-public.gouv.fr, A18825)
};
export const IND_S02 = {
  // Sources (consultées le 6 décembre 2026) : service-public.gouv.fr, entreprendre.service-public.gouv.fr fiche F33841
  // (« vérifié le 13 mai 2026 ») ; circulaires Cnav 2025-31 (22/12/2025), 2025-33 (23/12/2025), 2026-07 (05/03/2026) sur
  // legislation.lassuranceretraite.fr ; DREES « Les retraités et les retraites » éd. 2026 ; INSEE fiche ERI2025-F11 ;
  // CGI art. 154 bis ; BOFiP BOI-IR-BASE-20-50-20. PASS, âge légal, fermeture du Madelin : importés (hypotheses.js, PL_S11).
  source: "Service-public (F33841), circulaires Cnav 2025-31, 2025-33 et 2026-07, DREES (éd. 2026), INSEE (fiche 1.11), CGI art. 154 bis, BOFiP BOI-IR-BASE-20-50-20",
  annee: 2026,
  tauxBaseJusquaPass: 17.87, // % — cotisation retraite de base, revenu jusqu'à 1 PASS (2026)
  tauxBaseAuDela: 0.72, // % — cotisation retraite de base au-delà de 1 PASS (2026)
  cotisationBaseMinimale: 967, // € — cotisation minimale de retraite de base (2026)
  tauxRciTranche1: 8.1, // % — retraite complémentaire des indépendants (RCI), jusqu'à 44 286 €
  tauxRciTranche2: 9.1, // % — RCI, de 44 286 € à 4 PASS
  seuilRciTranche1: 44286, // € — plafond de la tranche 1 du RCI (circulaire Cnav 2025-31)
  valeurServicePointRci: 1.347, // € — valeur de service du point RCI au 1er janvier 2026
  valeurAchatPointRci: 21.726, // € — valeur d'achat (revenu de référence) du point RCI au 1er janvier 2026
  tauxPleinBase: 50, // % — taux plein de la retraite de base
  nbAnneesRam: 25, // années — meilleures années retenues pour le revenu annuel moyen
  decoteSurcoteParTrimestre: 1.25, // % — décote et surcote par trimestre
  ageTauxPleinAuto: 67, // ans — taux plein automatique
  cotisationTrimestres: [[1, 322], [2, 644], [3, 967], [4, 1289]], // [trimestres validés, cotisation de base annuelle minimale en €] (2026)
  abattementAssiette: 26, // % — abattement forfaitaire de la réforme de l'assiette sociale (cotisations 2025 et suivantes)
  dureeAssurance: [
    ["Génération 1964", 170],
    ["Génération 1965 (janvier à mars)", 170],
    ["Génération 1965 (avril à décembre)", 171],
    ["Génération 1966 et suivantes", 172],
  ], // trimestres — durée requise pour le taux plein, retraites prenant effet à compter du 1er septembre 2026 (Cnav 2026-07)
  pensionMoyenneInseeArtisansCommercants: 1230, // € bruts par mois — INSEE, fin 2020, droit direct, tous régimes, anciens artisans-commerçants
  pensionMoyenneInseeAnnee: 2020,
  pensionMoyenneDreesTous: 1752, // € bruts par mois — DREES, fin 2024, droit direct, tous retraités résidant en France
  // Exemple illustratif (hypothèses pédagogiques, pas une projection ni un cas réel)
  exempleRevenu: 30000, // € — revenu annuel de référence, supposé constant et inférieur au PASS
  exempleAnnees: 40, // années de cotisation au même revenu, valeurs du point supposées constantes
};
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
export const IND_S04 = {
  // Gérant majoritaire de SARL / gérant associé d'EURL (TNS). Sources consultées le 6 décembre 2026 :
  // service-public.gouv.fr, fiche F38152 « Protection sociale du dirigeant de société » (vérifiée le 1er décembre 2026) ;
  // fiche F33841 (retraite de l'EI, vérifiée le 13 mai 2026) ; fiche F23890 (vérifiée le 8 octobre 2026) ;
  // fiche F37411 (SARL) ; Urssaf, « Cas particulier du gérant de SARL ou de SELARL » (urssaf.fr inaccessible pour les barèmes).
  source: "Service-public (F38152, vérifiée le 1er décembre 2026 ; F33841 ; F23890 ; F37411) ; Urssaf, cas particulier du gérant de SARL — consultés le 6 décembre 2026",
  annee: 2026,
  pass2026: 48060, // € — PASS 2026
  tauxBase: 17.87, // % — retraite de base, jusqu'à 1 PASS (revenus 2025 déclarés en 2026)
  tauxBaseAuDela: 0.72, // % — retraite de base au-delà de 1 PASS
  tauxRci1: 8.1, // % — RCI, première tranche
  tauxRci2: 9.1, // % — RCI, jusqu'à 4 PASS
  plafondRci2: 192240, // € — limite haute de l'assiette RCI (4 PASS)
  cotisationMinimaleBase: 967, // € — cotisation minimale de retraite de base (F33841)
  forfaitDebutBase2026: 1631, // € — retraite de base, forfait de début d'activité 2026 (F38152)
  seuilDividendesPct: 10, // % du capital social détenu : seule la fraction de dividendes au-delà entre dans l'assiette (F38152)
  abattementAssiettePct: 26, // % — abattement forfaitaire sur l'assiette à partir d'avril 2026 (F38152, F23890)
  seuilMajoritairePct: 50, // % des parts : au-delà de 50 %, gérant majoritaire ; à 50 % ou moins, minoritaire ou égalitaire (F37411, Urssaf)
  tauxPleinPct: 50, // % — taux plein de la retraite de base
  meilleuresAnnees: 25, // années retenues pour le revenu annuel moyen
  ageTauxPleinAuto: 67, // ans
  dureeReferenceTrimestres: 172, // trimestres pour les générations nées à partir de 1966 (F33841)
  trimestresCotisationMinimale: 3, // trimestres acquis avec la cotisation minimale de base (F33841)
  valeurServicePointRci: 1.347, // € — valeur de service du point RCI au 1er janvier 2026
  complementTnsPct: 15, // % — complément de déduction PER des TNS entre 1 et 8 PASS (BOFiP BOI-IR-BASE-20-50-20)
};
export const IND_S05 = {
  // Président de SASU / SAS (dirigeant assimilé salarié). Sources consultées le 6 décembre 2026 :
  // service-public.gouv.fr F2302 (vérifiée le 1er janvier 2026) ; Agirc-Arrco, fiche « Le mandataire social » (janvier 2019) ;
  // France Travail, page « Entreprises, vérifiez les droits à l'assurance chômage de vos dirigeants ou associés » ;
  // Info Retraite (glossaire, seuil de validation 2026). Taux Agirc-Arrco, PASS et valeurs du point : importés (hypotheses.js).
  source: "Service-public (F2302, vérifiée le 1er janvier 2026), Agirc-Arrco (fiche « Le mandataire social »), France Travail (dirigeants et mandataires), Info Retraite — consultés le 6 décembre 2026",
  annee: 2026,
  articleAssimile: "L. 311-3 du code de la sécurité sociale", // article qui assimile le président de SAS/SASU rémunéré aux salariés (Agirc-Arrco)
  tauxVieillesseDeplafonneeSalarie: 0.4, // % — part salariale, sur la totalité du salaire (Service-public F2302)
  tauxVieillessePlafonneeSalarie: 6.9, // % — part salariale, sur le salaire jusqu'à 1 PASS (Service-public F2302)
  revenuTrimestre: 1803, // € de rémunération brute pour valider 1 trimestre en 2026 (Info Retraite)
  maxTrimestresAn: 4, // trimestres validables par an
  exempleSalaireBrutAnnuel: 30000, // € brut/an — exemple illustratif (hypothèse, pas un cas réel)
  exempleAnnees: 40, // années — durée de carrière supposée de l'exemple illustratif
  exempleSalaireNul: 0, // € — président payé uniquement en dividendes (exemple)
};
export const IND_S06 = {
  // Sources (consultées le 6 décembre 2026) : Code de commerce, art. L121-4 (Légifrance, en vigueur depuis le 1er janvier 2023,
  // lu en direct) ; Urssaf, page « Réforme du statut de conjoint collaborateur » et page « Conjoint collaborateur » (dates
  // transitoires, options d'assiette : extraits relevés via moteur de recherche, page non ouverte en direct, voir docs/a-verifier-ind-6.md) ;
  // Assurance retraite, page « Racheter des trimestres » (conjoints collaborateurs non concernés par le rachat « Madelin ») ;
  // Service-public fiche F33429. PASS 2026 : importé de hypotheses.js (PER_PLAFOND.pass2026).
  source: "Code de commerce art. L121-4 (Légifrance), Urssaf (statut de conjoint collaborateur), Assurance retraite (rachat de trimestres), Service-public F33429",
  dureeMaxStatutAns: 5, // ans cumulés, toutes entreprises confondues (Code de commerce, art. L121-4, IV bis)
  finTransitionAnnee: 2026, // statut acquis avant le 1er janvier 2022 : conservé au plus tard jusqu'au 31 décembre 2026 (Urssaf)
  exceptionGeneration: 1964, // nés en 1964 ou avant, statut acquis avant le 1er janvier 2022 : conservation possible jusqu'à 67 ans (Urssaf)
  exceptionAge: 67, // ans
  nbOptionsAssiette: 5, // options d'assiette pour artisans et commerçants (Urssaf)
  fractionPassForfait: 3, // l'assiette forfaitaire par défaut vaut 1/3 du PASS (Urssaf)
  tauxBaseIllustration: 17.87, // % — taux de la retraite de base d'un artisan ou commerçant en 2026 (IND_S02, Service-public F33841), appliqué ici à titre illustratif
};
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
export const IND_S09 = {
  // Sources : service-public.gouv.fr, fiche « Plan d'épargne retraite (PER) » F34982 (vérifiée le 12 octobre 2026) ;
  // BOFiP BOI-IR-BASE-20-50-10 (cotisations déductibles), BOI-IR-BASE-20-50-20 (limites de déduction) et BOI-IR-BASE-20-50-30
  // (mutualisation, report), versions en vigueur depuis le 10 août 2026 (loi n° 2026-103 du 19 février 2026, art. 9 et 10) ;
  // CGI art. 163 quatervicies et 154 bis. Consultées le 6 décembre 2026.
  // Plafonds, durées de report, âge de fin de déduction : lus dans PER_PLAFOND (hypotheses.js). Aucun chiffre recopié ici.
  source: "service-public.gouv.fr, fiche F34982 (vérifiée le 12 octobre 2026) ; BOFiP BOI-IR-BASE-20-50-10, -20 et -30 (en vigueur depuis le 10 août 2026) ; CGI, art. 163 quatervicies",
  dateConsultation: "décembre 2026",
  complementTnsPct: 15, // % — fraction du bénéfice comprise entre 1 et 8 PASS ouvrant une déduction complémentaire pour les non-salariés (BOFiP BOI-IR-BASE-20-50-20, § 340)
  // Exemple illustratif (hypothèses pédagogiques, pas une projection ni un cas réel)
  exempleBenefice: 60000, // € — bénéfice imposable de l'année précédente (2025), inférieur à 8 PASS
  exempleVersement: 5000, // € — versement 2026 de l'exemple, inférieur au plafond brut
  exempleTmi: 30, // % — TMI supposée à l'entrée
  exempleTmiSortie: 11, // % — TMI supposée à la sortie
};
export const IND_S10 = {
  // Sources (consultées le 6 décembre 2026) : Assurance retraite, pages « Le rachat de trimestres » (rubrique « Je suis actif »),
  // « Simuler le coût d'un rachat de trimestres Madelin » et « Travailleurs indépendants : le rachat de trimestres » (mise à jour
  // le 2 novembre 2026) ; Cnav, circulaire 2017-01 du 13 janvier 2017, fiche 4.14 « Rachat Madelin » (art. L. 634-2-1 CSS) ;
  // service-public.gouv.fr, fiche F33841 (taux de base 2026) ; Cnav, circulaire 2026-07 (durée requise).
  // Le taux de base, le seuil de revenu d'un trimestre et le taux de décote sont repris des blocs sourcés IND_S01 / IND_S07 (mêmes fiches).
  source: "Assurance retraite (pages rachat de trimestres, rachat Madelin, mises à jour jusqu'au 2 novembre 2026) ; Cnav, circulaire 2017-01 (fiche 4.14) ; service-public.gouv.fr (F33841) — consultés le 6 décembre 2026",
  annee: 2026,
  anneesRachetables: 6, // dernières années rachetables dont les cotisations sont définitivement régularisées (Assurance retraite)
  delaiRadiationMois: 12, // mois : demande possible jusqu'à 12 mois après la radiation (Assurance retraite)
  delaiPaiementMois: 3, // mois pour régler le rachat après la proposition de la caisse (Assurance retraite)
  trimestresParAn: 4, // trimestres validables par année civile
  tauxBase: 17.87, // % — taux de cotisation de retraite de base, jusqu'à 1 PASS (2026), utilisé dans la formule du coût
  revenuTrimestre: 1803, // € de revenu cotisé pour valider un trimestre (150 × Smic horaire 12,02 €, 2026)
  tauxPleinPct: 50, // % du revenu annuel moyen
  decotePctParTrimestre: 1.25, // % par trimestre manquant (20 maximum)
  dureeRequise: 172, // trimestres, générations nées à partir de 1966
  ageTauxPleinAuto: 67, // ans
  coefficientsAge: [
    ["moins de 30 ans", 0.98],
    ["de 30 à 34 ans", 0.986],
    ["de 35 à 39 ans", 0.992],
    ["de 40 à 44 ans", 1],
    ["de 45 à 49 ans", 1.013],
    ["de 50 à 54 ans", 1.032],
    ["de 55 à 59 ans", 1.064],
    ["de 60 à 64 ans", 1.113],
    ["65 ans et plus", 1.186],
  ], // coefficient d'âge de la formule du coût, fiche Cnav 4.14 (circulaire 2017-01)
  // Exemple illustratif (hypothèses pédagogiques, pas une projection ni un cas réel) :
  exemple: {
    revenuMoyenAnnuel: 20000, // € — moyenne annuelle des revenus cotisés (assiette) ET revenu annuel moyen de la pension
    age: 57, // ans à la date de la demande (coefficient de la tranche 55 à 59 ans)
    trimestresRachetes: 4, // trimestres manquants d'une même année, rachetés ensemble
    dureeAvantRachat: 168, // trimestres au régime des indépendants avant rachat (carrière entièrement indépendante supposée)
    revenuAnneeIncomplete: 3000, // € — revenu cotisé d'une année d'activité faible (illustration de la validation des trimestres)
  },
};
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
