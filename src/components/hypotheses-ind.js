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
export const IND_S11 = {
  // Sources (consultées le 6 décembre 2026) : impots.gouv.fr, fiches « Je cède mon entreprise individuelle pour partir à la
  // retraite » (art. 151 septies A CGI), « Comment bénéficier de l'exonération des plus-values réservée aux petites entreprises »
  // (art. 151 septies CGI) et « Dirigeant d'une société soumise à l'IS, je cède mes parts pour partir à la retraite »
  // (art. 150-0 D ter CGI), toutes trois publiées le 25/07/2016 et modifiées le 27/10/2026 ; BOFiP BOI-BIC-PVMV-40-20-20 et
  // BOI-RPPM-PVBMI-20-40-20. Valeurs 238 quindecies reprises de PL_S18 ; cumul 2027 reprise de RETRAITE_PROGRESSIVE_CUMUL.
  source: "impots.gouv.fr (fiches plus-values professionnelles et cession de parts pour départ à la retraite, modifiées le 27 octobre 2026) ; BOFiP BOI-BIC-PVMV-40-20-20 et BOI-RPPM-PVBMI-20-40-20 ; Légifrance, CGI art. 151 septies, 151 septies A, 238 quindecies et 150-0 D ter",
  dureeActiviteAns: 5, // ans d'activité exigés (151 septies, 151 septies A)
  delaiRetraiteAns: 2, // ans avant ou après la cession pour cesser les fonctions et faire valoir ses droits à la retraite
  detentionMaxCessionnairePct: 50, // % maximum des droits détenus dans l'entreprise cessionnaire par le cédant (151 septies A)
  septiesMarchandises: { total: 250000, partiel: 350000 }, // € HT de recettes : vente de marchandises, fourniture du logement
  septiesServices: { total: 90000, partiel: 126000 }, // € HT de recettes : autres activités non agricoles et BNC
  abattementDirigeant: 500000, // € — abattement fixe sur le gain de cession de titres, dirigeant partant à la retraite (150-0 D ter)
  abattementDirigeantMajore: 600000, // € — cas particuliers (jeunes agriculteurs, cessions échelonnées sur 3 ans), cessions depuis le 1er janvier 2025
  anneesDirection: 5, // ans de fonctions de direction continues avant la cession (150-0 D ter)
  detentionMinDirigeantPct: 25, // % minimum des droits de vote ou des bénéfices détenus de façon continue pendant 5 ans (150-0 D ter)
  anneesDetentionTitres: 1, // an de détention des titres cédés au minimum (150-0 D ter)
  pmeSalaries: 250, // salariés : plafond de la définition européenne de la PME (150-0 D ter)
  anneeFinDispositifDirigeant: 2031, // dernière année de cession couverte par l'abattement (loi de finances pour 2025, art. 70)
};
export const IND_S12 = {
  // Sources (consultées le 6 décembre 2026) : Assurance retraite, page « Cumuler emploi et retraite » et actualité du
  // 30/11/2026 ; service-public.gouv.fr, actualité A18914 (mise à jour le 10/11/2026) et fiche F33800 non utilisée (salarié) ;
  // LFSS pour 2026 (loi n° 2025-1403 du 30/12/2025, art. 102) ; décrets n° 2026-1016 et 2026-1017 (JO du 3/11/2026) ;
  // fiche Sapiendo (25/06/2025) pour le plafond du cumul plafonné des artisans-commerçants (50 % du PASS) : source
  // secondaire, signalée dans docs/a-verifier-ind-12.md. PASS 2026 : arrêté du 22/12/2025.
  source: "Assurance retraite (pages cumul emploi-retraite, actualité du 30/11/2026) ; service-public.gouv.fr (A18914, 10/11/2026) ; LFSS 2026 (loi n° 2025-1403, art. 102) ; décrets 2026-1016 et 2026-1017 — consultés le 6 décembre 2026",
  annee: 2026,
  pass2026: 48060, // € — plafond annuel de la Sécurité sociale 2026
  plafondPlafonnePctPass: 50, // % du PASS : plafond du cumul plafonné des artisans-commerçants (avant 2027) — source secondaire
  plafondPlafonneZrrPctPass: 100, // % du PASS : plafond relevé (zone de revitalisation rurale, changement de régime) — source secondaire
  secondePensionPctPass: 5, // % du PASS : plafond de la seconde pension de base (Assurance retraite)
  seuil2027: 7000, // € par an : seuil de revenus entre l'âge légal et 67 ans (retraites à compter du 1er janvier 2027)
  reductionPct: 50, // % du dépassement du seuil retranché de la pension
  prelevementMaxFraction: "un tiers", // plafond mensuel de récupération, en fraction des retraites
  age67: 67, // ans : âge du taux plein automatique, cumul intégral
  delaiDeclarationMois: 1, // mois : information de la caisse après la reprise d'activité
  dateReforme: "1er janvier 2027",
};
export const IND_S13 = {
  // Salaire ou dividendes du dirigeant (effet sur les droits retraite). Sources consultées le 6 décembre 2026 :
  // service-public.gouv.fr F38152 (vérifiée le 1er décembre 2026 : assiette TNS, dividendes au-delà de 10 % du capital, abattement 26 %) ;
  // F33816 « Régime fiscal des rémunérations des dirigeants » (vérifiée le 21 février 2026 : PFU 31,4 %, option barème, abattement 40 %,
  // salaire déductible, dividendes non déductibles) ; F36215 (SASU, vérifiée le 21 février 2026) ; F23575 (IS, vérifiée le 17 février 2026) ;
  // justice.fr, fiche cotisations sociales de la SASU (mise à jour le 21 février 2026). Seuil de trimestre, taux et valeurs du point :
  // importés (IND_S05, IND_S04, hypotheses.js). Les prélèvements sociaux de 18,6 % sont lus sur F33816 et F36215.
  source: "Service-public (F38152, vérifiée le 1er décembre 2026 ; F33816 ; F36215 ; F23575), justice.fr (cotisations sociales de la SASU), Info Retraite, Agirc-Arrco — consultés le 6 décembre 2026",
  annee: 2026,
  pfuTotalPct: 31.4, // % — prélèvement forfaitaire unique depuis le 1er janvier 2026 (F33816, F36215)
  pfuPsPct: 18.6, // % — dont prélèvements sociaux (F33816, F36215)
  abattementBaremePct: 40, // % — abattement sur les dividendes en cas d'option pour le barème progressif (F33816)
  isTauxNormalPct: 25, // % — taux normal de l'impôt sur les sociétés (F23575)
  isTauxReduitPct: 15, // % — taux réduit PME, sur la part de bénéfice jusqu'à 42 500 € (F23575)
  isPlafondReduit: 42500, // € — plafond du bénéfice au taux réduit (F23575)
  exempleSalaireBrutAnnuel: 30000, // € brut/an — rémunération de l'exemple illustratif (hypothèse, pas un cas réel)
  exempleAnnees: 40, // années de carrière supposées dans l'exemple (hypothèse)
  exempleDividende: 10000, // € — dividende brut de l'exemple de fiscalité (hypothèse)
};
export const IND_S14 = {
  // Protection du conjoint d'un indépendant — réversion et capital décès (valeurs 2026).
  // Sources (consultées le 6 décembre 2026 ; secu-independants.fr et service-public.gouv.fr inaccessibles en lecture directe,
  // valeurs relevées via les résultats des pages officielles et de leurs relais) : Assurance retraite, pages « Droits en cas de décès »
  // et « Travailleurs indépendants : la retraite de réversion » (54 %, 55 ans, mariage, ressources) ; Info Retraite, fiche
  // « Droits du conjoint en cas de décès » (plafonds de ressources 2026) ; Légifrance, art. L353-1 CSS (réversion) et arrêté du
  // 1er avril 2026 (règlement du régime invalidité-décès des travailleurs indépendants, art. 33) ; Ameli, « Décès d'un proche »
  // (capital décès 2026). PASS 2026 : importé de hypotheses.js.
  source: "Assurance retraite, Info Retraite, Légifrance (CSS L353-1 ; arrêté du 1er avril 2026), Ameli — consultés le 6 décembre 2026",
  annee: 2026,
  tauxReversionBase: 54, // % de la retraite de base du défunt (Assurance retraite)
  tauxReversionComplementaire: 60, // % de la retraite complémentaire (RCI) du défunt (Assurance retraite)
  ageMinReversion: 55, // ans — âge minimal du conjoint survivant
  plafondRessourcesSeul2026: 25001.6, // € / an — personne seule (Info Retraite ; 2 080 × SMIC horaire au 1er janvier)
  plafondRessourcesCouple2026: 40002.56, // € / an — conjoint survivant en couple (Info Retraite)
  capitalDecesActifPctPass: 20, // % du PASS — capital décès d'un indépendant en activité ou invalide (arrêté du 1er avril 2026, art. 33)
  capitalDecesRetraitePctPass: 8, // % du PASS — capital décès d'un indépendant retraité (même arrêté)
  capitalDecesRetraiteTrimestres: 80, // trimestres validés au régime des indépendants (Ameli, règle d'avril 2026)
};
export const IND_S15 = {
  // Sources (consultées le 6 décembre 2026) : service-public.gouv.fr, fiche F22414 « Assurance-vie : fiscalité » (vérifiée le 15 avril 2026) ;
  // fiche F34102 « Cotisations sociales de la location meublée » (vérifiée le 20 février 2026) ; fiche F32744 « Micro-BIC » (vérifiée le 15 avril 2026) ;
  // fiche F2329 « Prélèvements sociaux » (vérifiée le 30 juin 2026, loi n° 2025-1403 du 30 décembre 2025, art. 12) ; AMF, pages « Investir en SCPI, est-ce pour vous ? »
  // et « SCPI : un autre moyen d'investir dans l'immobilier ».
  // Taux et abattements de l'assurance-vie après 8 ans, PFU, prélèvements sociaux : lus dans FISCALITE et V5_LMNP_PS (hypotheses.js). Aucun chiffre recopié ici.
  source: "service-public.gouv.fr (F22414, F34102, F32744, F2329) ; AMF (pages SCPI) — consultés le 6 décembre 2026",
  dateConsultation: "décembre 2026",
  avDecesAbattementParBeneficiaire: 152500, // € — primes versées jusqu'à 70 ans, par bénéficiaire (F22414)
  avDecesTauxIntermediaire: 20, // % — de 152 500 € à 700 000 € (F22414)
  avDecesSeuilTauxMajore: 700000, // € — au-delà, part taxée à 31,25 % (F22414)
  avDecesTauxMajore: 31.25, // % (F22414)
  avDecesAbattementApres70Ans: 30500, // € — primes versées après 70 ans, partagé entre bénéficiaires et contrats (F22414)
  lmpSeuilRecettes: 23000, // € — recettes annuelles au-delà desquelles on est loueur professionnel pour les cotisations sociales (F34102)
  microBicNonClasseSeuil: 15000, // € — plafond micro-BIC, meublé de tourisme non classé, revenus 2025 et 2026 (F32744)
  microBicNonClasseAbattementPct: 30, // % (F32744)
  microBicLongueDureeSeuil2026: 83600, // € — plafond micro-BIC, location meublée longue durée, revenus 2026 (F32744)
  microBicLongueDureeAbattementPct: 50, // % (F32744)
  scpiDureeRecommandee: "8 à 15 ans, voire plus", // durée de détention usuelle indiquée par l'AMF (« Investir en SCPI, est-ce pour vous ? »)
};
export const IND_S16 = {
  // Calendrier de préparation de la retraite d'un indépendant. Sources (consultées le 6 décembre 2026) :
  // info-retraite.fr (glossaire : relevé de situation individuelle envoyé tous les 5 ans à partir de 35 ans ; estimation de la retraite
  // sur le compte retraite à partir de 45 ans) ; lassuranceretraite.fr, pages « Demander ma retraite » et « Démarches retraite »
  // (demande 5 mois avant la date de départ ; mise à jour de carrière via l'espace personnel). service-public.gouv.fr (fiche F2570)
  // inaccessible (404) : voir docs/a-verifier-ind-16.md. Les autres valeurs sont importées des blocs IND_S07, IND_S10, IND_S11, IND_S12.
  source: "info-retraite.fr (glossaire, services) ; Assurance retraite (« Demander ma retraite », « Démarches retraite ») — consultés le 6 décembre 2026",
  dateConsultation: "6 décembre 2026",
  ageDebutReleve: 35, // ans — début de l'envoi du relevé de situation individuelle (info-retraite.fr)
  periodiciteReleveAns: 5, // ans — périodicité du relevé de situation individuelle
  ageEstimationEnLigne: 45, // ans — estimation de la future retraite accessible sur le compte retraite (info-retraite.fr)
  delaiDemandeMois: 5, // mois avant la date de départ souhaitée pour demander la retraite (Assurance retraite)
};
export const IND_S17 = {
  // Réformes et actualités touchant la retraite des indépendants. Sources (consultées le 6 décembre 2026) :
  // entreprendre.service-public.gouv.fr, actualité A18879 (20/04/2026) ; Cnav, circulaire 2026-12 du 7/04/2026 (micro-entrepreneurs) ;
  // Bpifrance Création, synthèse de la LFSS 2026 (janvier 2026, reprend Légifrance : loi n° 2025-1403 du 30/12/2025, JO du 31/12/2025) ;
  // Assurance retraite, pages « rachat Madelin TI » et « cumul » (mises à jour le 02/11/2026). Légifrance non consulté directement :
  // voir docs/a-verifier-ind-17.md. Seuil et règle du cumul 2027, PASS : importés de IND_S12.
  source: "Service-public (A18879, 20/04/2026) ; Cnav, circulaire 2026-12 (07/04/2026) ; loi n° 2025-1403 du 30/12/2025 (LFSS 2026) ; Assurance retraite (02/11/2026) — consultés le 6 décembre 2026",
  dateConsultation: "6 décembre 2026",
  loiLfss: "loi n° 2025-1403 du 30 décembre 2025", // LFSS pour 2026
  dateJoLfss: "31 décembre 2025",
  ageLegalNes1969: 64, // ans — âge légal des assurés nés à partir du 1er janvier 1969
  dateEffetAgeLegal: "1er septembre 2026", // pensions prenant effet à compter de cette date
  dureeRequise: 172, // trimestres — générations nées à partir de 1966 (inchangé)
  agesLegaux: [
    // [génération, âge légal avant la LFSS 2026, âge légal après]
    ["1966", "63 ans 6 mois", "63 ans 3 mois"],
    ["1967", "63 ans 9 mois", "63 ans 6 mois"],
    ["1968", "64 ans", "63 ans 9 mois"],
    ["1969 et après", "64 ans", "64 ans"],
  ],
  abattementAssiettePct: 26, // % — abattement forfaitaire de la nouvelle assiette sociale
  decretAssiette: "décret n° 2024-688 du 5 juillet 2024",
  dateAssiette: "20 avril 2026", // publication de l'actualité Service-public A18879
  circulaireMicro: "circulaire Cnav 2026-12 du 7 avril 2026",
  decretAcre: "décret n° 2026-69 du 6 février 2026",
  acreExonerationMaxPct: 25, // % des cotisations — Acre hors micro, assiette ≤ 75 % du PASS
  acreSeuilAssiettePctPass: 75, // % du PASS
  rachatAnneesRetro: 6, // années — période rachetable (rachat Madelin « TI »)
};
export const IND_S18 = {
  // Pension moyenne et taux de remplacement des indépendants. Sources (consultées le 6 décembre 2026) :
  // INSEE, Insee Références « Emploi et revenus des indépendants » (éd. 2025), fiche 1.11 « Pensions de retraite des non-salariés »
  // (données DREES, EIR 2020) ; DREES, « Les retraités et les retraites » (éd. 2026), fiches 5 et 6 ; COR, Rapport annuel de juin 2026,
  // partie 3, chapitre 3, tableau 3.3 (cas types, génération 1964, scénario de référence). Paramètres de calcul de l'exemple :
  // repris des blocs sourcés IND_S01 / IND_S07 (Service-public F33841 et F33535, circulaire Cnav 2025-31).
  source: "INSEE (Insee Références, éd. 2025, fiche 1.11) ; DREES, Les retraités et les retraites (éd. 2026) ; COR, rapport annuel de juin 2026 ; Service-public (F33841, F33535) — consultés le 6 décembre 2026",
  // INSEE / DREES EIR 2020 — pension totale brute de droit direct, tous régimes, y compris majoration pour 3 enfants, fin 2020, € par mois
  artisCommEffectifs2020: 500000, // anciens artisans et commerçants (régime principal), résidant en France
  artisCommMoyenne2020: 1230, // € brut/mois
  artisCommMediane2020: 1300, // € brut/mois
  artisCommQ1: 870, // € brut/mois — un quart perçoit moins
  artisCommQ3: 1720, // € brut/mois — un quart perçoit plus
  artisCommFemmes2020: 820, // € brut/mois
  artisCommHommes2020: 1380, // € brut/mois
  ecartFemmesPct: 41, // % — écart de pension femmes/hommes parmi les artisans-commerçants (INSEE, fiche 1.11)
  ensembleRetraites2020: 1540, // € brut/mois — ensemble des retraités fin 2020
  // INSEE fiche 1.11, tableau 1 : [libellé, moyenne, Q1, Q3] en € brut/mois, fin 2020 (lignes autres que artisans-commerçants)
  tableauInsee2020: [
    ["dont femmes (artisans-commerçants)", 820, 520, 1230],
    ["dont hommes (artisans-commerçants)", 1380, 1030, 1800],
    ["Exploitants agricoles", 810, 710, 990],
    ["Professions libérales", 2570, 1610, 3410],
    ["Ensemble des retraités", 1540, 920, 2050],
  ],
  professionsLiberales2020: 2570, // € brut/mois — professions libérales, fin 2020
  exploitantsAgricoles2020: 810, // € brut/mois — exploitants agricoles, fin 2020
  // DREES éd. 2026, tableau 4 de la fiche 5 — pension brute mensuelle de droit direct, fin 2024
  ensembleRetraites2024: 1750, // € — tous retraités de droit direct
  regimeGeneral2024: 1610, // € — régime général à titre principal (inclut les indépendants de l'ex-SSI depuis 2020)
  regimeGeneralFemmes2024: 1200,
  regimeGeneralHommes2024: 2120,
  regimeGeneralCarriereComplete2024: 2020, // € — retraités à carrière complète, régime général à titre principal
  ensembleCarriereComplete2024: 2100, // € — tous retraités à carrière complète
  // DREES éd. 2026, tableau 1 de la fiche 6 (montants 2020 par génération, SSI avant intégration au régime général)
  ssiGeneration1936: 1120, // € brut/mois
  ssiGeneration1942: 1230,
  ssiGeneration1946: 1290,
  ssiGeneration1950: 1260,
  ssiGeneration1953: 1220,
  // COR juin 2026, tableau 3.3 — taux de remplacement net, génération 1964, scénario de référence (pas de cas type d'indépendant non libéral)
  corNonCadreAgeLegal: 75.2, // % — cas type n° 2, non-cadre du privé, départ à l'âge d'ouverture des droits (62,75 ans)
  corCadreAgeLegal: 51.9, // % — cas type n° 1, cadre du privé
  corAgriculteurAgeLegal: 78.3, // % — cas type n° 12, exploitant agricole
  corMedecinAgeLegal: 44.9, // % — cas type n° 13, médecin, départ à 62 ans
  corMedecinTauxPlein: 62.5, // % — cas type n° 13, départ au taux plein à 66,75 ans
  // Exemple illustratif (hypothèses affichées dans la page)
  exempleRevenuAnnuel: 30000, // € — revenu annuel moyen supposé, en euros constants de 2026
  exempleTrimestres: 172, // trimestres validés (durée requise, générations 1966 et suivantes)
  // Paramètres officiels 2026 de l'exemple (mêmes valeurs que IND_S01 : Service-public F33841, circulaire Cnav 2025-31)
  tauxPlein: 50, // % du revenu annuel moyen
  plafondRam: 48060, // € — revenu annuel moyen plafonné au PASS 2026
  tauxRci1: 8.1, // % — cotisation RCI tranche 1 (jusqu'à 44 286 €)
  valeurAchatPointRci: 21.726, // € — valeur d'achat du point RCI 2026
  valeurServicePointRci: 1.347, // € par point et par an, au 1er janvier 2026
  ageTauxPleinAuto: 67, // ans
  dureeRequise: 172, // trimestres, générations 1966 et suivantes
};
export const IND_S19 = {};
export const IND_S20 = {
  // Page d'offre : aucun chiffre propre. Fermeture du Madelin, frais et délai de transfert : bloc PL_S11 de hypotheses-pl.js
  // (service-public.gouv.fr, fiche F34982, vérifiée le 12 octobre 2026).
  source: "service-public.gouv.fr, fiche F34982 ; ORIAS (consultés en décembre 2026)",
  dateConsultation: "décembre 2026",
};
export const IND_S21 = {};
export const IND_S22 = {
  // Comparatif des statuts : AUCUN chiffre propre. Tous les montants viennent des blocs IND_S01 à IND_S18 (barèmes 2026, consultés
  // le 6 décembre 2026) et de AGIRC_ARRCO (hypotheses.js). Ce bloc ne porte que le périmètre des statuts comparés (libellés, régime
  // d'affiliation, assiette), formulé d'après les fiches Service-public F33841, F23369, F38152 et F2302 déjà citées par ces blocs.
  source: "Blocs IND_S01 à IND_S18 (Service-public F33841, F23369, F38152, F2302 ; Cnav ; Info Retraite ; Agirc-Arrco) — consultés le 6 décembre 2026",
  annee: 2026,
  statuts: [
    { id: "artisan", libelle: "Artisan ou commerçant en entreprise individuelle (TNS)", regime: "Sécurité sociale des indépendants : base (régime général) et RCI", assiette: "Revenu professionnel de l'activité, après abattement forfaitaire de 26 %", slug: "artisans-retraite-ssi", slugBis: "commercants-retraite-ssi" },
    { id: "micro", libelle: "Micro-entrepreneur (TNS)", regime: "Même régime que les artisans et commerçants (base et RCI), hors Cipav pour certaines professions libérales", assiette: "Pourcentage du chiffre d'affaires encaissé (micro-social)", slug: "micro-entrepreneurs-retraite" },
    { id: "gerant", libelle: "Gérant majoritaire de SARL ou associé unique gérant d'EURL (TNS)", regime: "Sécurité sociale des indépendants : base et RCI", assiette: "Rémunération et fraction des dividendes dépassant 10 % du capital social détenu", slug: "gerant-majoritaire-retraite-tns" },
    { id: "assimile", libelle: "Président de SAS ou de SASU rémunéré (assimilé salarié)", regime: "Régime général (base) et Agirc-Arrco (complémentaire), comme un salarié", assiette: "Rémunération brute versée ; les dividendes ne comptent pas", slug: "dirigeant-assimile-salarie-retraite" },
  ],
};
export const IND_S23 = {
  // Comparatif PER / Madelin existant / assurance-vie / SCPI pour un indépendant. Aucun chiffre nouveau : tout est importé.
  // Sources (consultées le 6 décembre 2026) : service-public.gouv.fr, fiches F34982 (PER), F22414 (assurance-vie), F2329 (prélèvements sociaux) ;
  // impots.gouv.fr, « Épargne retraite » ; BOFiP BOI-IR-BASE-20-50-20 ; ASPIM (communiqués du 10 février et du 5 août 2026) ; AMF (pages SCPI).
  // Chiffres : PER_PLAFOND, FISCALITE, AV_RACHAT, TRANSMISSION, IMMO.scpiMarche (hypotheses.js) ; PL_S11 (fermeture du Madelin) ;
  // IND_S09 (complément TNS de 15 %, exemple illustratif) ; IND_S15 (abattements de transmission de l'assurance-vie, F22414).
  source: "service-public.gouv.fr (F34982, F22414, F2329) ; impots.gouv.fr ; BOFiP BOI-IR-BASE-20-50-20 ; ASPIM (2026) ; AMF — consultés le 6 décembre 2026",
  dateConsultation: "décembre 2026",
};
export const IND_S24 = {
  // Simulateur pédagogique « écart de retraite d'un indépendant ». Aucun chiffre nouveau : tout est lu dans les blocs sourcés existants.
  // Aucun taux de remplacement officiel n'existe pour les indépendants non libéraux (COR juin 2026, voir IND_S18) : le taux est donc ESTIMÉ
  // par les formules des régimes (revenu constant sur la carrière, euros constants) à partir des paramètres 2026 ci-dessous, ou saisi par l'utilisateur.
  // Sources (consultées le 6 décembre 2026) : service-public.gouv.fr F33841, F23369, F38152 ; Cnav circulaires 2025-31 et 2026-07 ;
  // Agirc-Arrco (AGIRC_ARRCO, hypotheses.js) ; INSEE et DREES (repères de pension, IND_S18). Marge du taux et écart de rendement : PL_S30 (hypothèses pédagogiques).
  source: "service-public.gouv.fr (F33841, F23369, F38152) ; Cnav (circulaires 2025-31, 2026-07) ; Agirc-Arrco (circulaire 2025-16) ; INSEE, DREES — consultés le 6 décembre 2026",
  dateConsultation: "décembre 2026",
  annee: 2026,
  // Paramètres du moteur d'estimation (ind-simulateur.js)
  parametres: {
    trimestresMaxAn: IND_S05.maxTrimestresAn, // trimestres validables par an
    revenuTrimestre: IND_S01.revenuTrimestre, // € de revenu cotisé pour valider un trimestre (2026)
    plafondRam: IND_S18.plafondRam, // € — revenu annuel moyen plafonné au PASS 2026
    tauxPleinPct: IND_S18.tauxPlein, // % du revenu annuel moyen
    dureeRequise: IND_S18.dureeRequise, // trimestres, générations 1966 et suivantes
    plafondRci1: IND_S01.plafondRci1, // € — tranche 1 du RCI
    plafondRci2: IND_S01.plafondRci2, // € — 4 PASS
    tauxRci1: IND_S01.tauxRci1, // % — RCI tranche 1
    tauxRci2: IND_S01.tauxRci2, // % — RCI tranche 2
    valeurAchatPointRci: IND_S01.valeurAchatPointRci, // € — valeur d'achat du point RCI 2026
    valeurServicePointRci: IND_S01.valeurServicePointRci, // € par point et par an, au 1er janvier 2026
    tauxMicroVente: IND_S03.tauxVente, // % du chiffre d'affaires — vente de marchandises (micro-social 2026)
    tauxMicroServices: IND_S03.tauxServicesBic, // % — prestations de services BIC (micro-social 2026)
    repartitionBasePct: IND_S03.repartitionBase, // % du forfait affecté à la retraite de base
    repartitionComplPct: IND_S03.repartitionComplementaire, // % du forfait affecté à la retraite complémentaire
    tauxCotisationBasePct: IND_S03.tauxCotisationRetraiteBase, // % — taux de base servant au calcul des droits
  },
  // Valeurs d'exemple pédagogiques (modifiables à l'écran, ni prévisions ni recommandations)
  defauts: {
    revenuAnnuel: IND_S18.exempleRevenuAnnuel, // € — même exemple que la page sur la pension moyenne
    annees: IND_S18.exempleTrimestres / 4, // années de carrière à ce niveau de revenu (172 trimestres)
    age: 45, // ans
    ageDepart: IND_S03.ageLegal1969, // ans — âge légal des générations nées à compter de 1969
  },
};
