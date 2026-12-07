// Chiffres de l'espace « Professions libérales » — UN BLOC PAR SESSION.
//
// Règle : aucun chiffre en dur dans un composant. Chaque session de rédaction n'écrit
// QUE dans son bloc PL_Snn (n° de session de docs/plan-professions-liberales.md), ce qui
// évite tout conflit de fusion. Un chiffre déjà présent dans hypotheses.js (PASS, plafonds
// PER, fiscalité…) s'importe depuis ce fichier-là, il ne se recopie pas ici.
//
// Pour chaque valeur : une unité en commentaire, la source officielle, sa date de
// consultation. Un chiffre non sourcé ne se publie pas : il va dans docs/a-verifier-pl-<n>.md
// (jamais de « À VÉRIFIER » dans une donnée rendue : le test de conformité l'interdit).
//
// Exemple de bloc rempli :
//   export const PL_S01 = {
//     source: "CARMF, barème des cotisations 2026 (consulté en décembre 2026)",
//     cotisationBaseTaux: 0, // % — à remplacer par la valeur sourcée
//   };

export const PL_S01 = {
  // CARMF — Taux 2026 (publié le 15/01/2026), Mémento 2026 (chiffres au 01/01/2026), Guide du médecin cotisant (juin 2026),
  // Guide du cumul retraite/activité libérale (juin 2026). Consultés sur carmf.fr le 5 décembre 2026. Assiette : revenus nets 2024.
  source: "CARMF : Taux 2026, Mémento 2026, Guide du médecin cotisant et Guide du cumul (juin 2026), consultés en décembre 2026",
  base: { tauxT1: 8.73, tauxT2: 1.87, plafondT2Pass: 5, cotisationMin: 573, valeurPoint: 0.6599 }, // % ; % ; PASS ; € ; € (point au 01/01/2026)
  complementaire: { taux: 11.8, plafondPass: 3.5, cotisationMax: 19849, valeurPoint: 77.14 }, // % ; PASS ; € ; €
  asv: { forfaitS2: 5751, ajustementS2Pct: 4, forfaitS1: 1917, ajustementS1Pct: 1.3333, plafondPass: 5, partCaissesS1: "deux tiers", valeurPoint: 11.82 }, // € ; % ; € ; % ; PASS ; – ; €
  invaliditeDeces: { cotisationBase: 626, capitalDeces: 71500 }, // € ; € (revenus < 1 PASS)
  reversion: { basePct: 54, complementairePct: 60, asvPct: 50 }, // %
  // Exemples de cotisation totale 2026 (revenus nets 2024), secteur 1 puis secteur 2 — Guide du cotisant, p. 20
  exemples: { revenu30: [9018, 14297], revenu60: [14499, 21223], revenu90: [19051, 26644] }, // € / an
  debutActivite: { s1: 3437, s2: 7710 }, // € — total 2026, années 1 et 2 (Guide du cotisant, p. 15-16)
  retraiteMoyenne: { base: 8137, complementaire: 16308, asv: 11659, total: 36104 }, // € bruts / an (Mémento 2026)
  decoteSurcotePct: 1.25, // % par trimestre (régime de base)
  reportComplementairePct: 5, // % par an de report, de 62 à 65 ans
  ageTauxPleinAuto: 67, // ans
  cumulPlafondLimitePass: 1, // PASS
  cumulDroitsBasePlafondPassPct: 5, // % du PASS — nouveaux droits en cumul intégral depuis le 1er janvier 2023
};
export const PL_S02 = {
  // CNBF, « Barème des cotisations et prestations pour l'année 2026 » (daté du 19/01/2026) ;
  // pages « Cotisations de l'avocat non-salarié », « La préparation de la retraite », « Demande de liquidation,
  // calcul des droits », « Rachat de trimestre », « L'invalidité-décès », « Le cumul emploi-retraite » (cnbf.fr, consultées le 5 décembre 2026).
  source: "CNBF, barème des cotisations et prestations 2026 (19 janvier 2026) et pages « Espace avocats » de cnbf.fr (consultées le 5 décembre 2026)",
  annee: 2026,
  // Régime de retraite de base (régime autonome de la CNBF, droits en trimestres)
  forfaitBase: { an1: 363, an2: 730, an3: 1145, an4et5: 1558, an6etPlus: 1988 }, // € — cotisation forfaitaire selon l'ancienneté d'exercice (6e année et avocats de 65 ans et plus : 1 988 €)
  tauxBaseProportionnelle: 3.2, // % du revenu net
  plafondBaseProportionnelle: 297549, // € — plafond de revenu retenu pour la cotisation proportionnelle de base
  assietteDebutPassPct: 19, // % du PASS — assiette forfaitaire provisoire des 1re et 2e années d'inscription
  pensionBaseEntiere: 19154, // € par an — retraite de base forfaitaire à taux plein (166 à 172 trimestres selon l'année de naissance)
  revalorisationBasePct: 1.0, // % — revalorisation des pensions de base au 1er janvier 2026
  decoteParTrimestrePct: 1.25, // % par trimestre manquant (limite : 20 trimestres pour la base)
  decoteMaxTrimestresBase: 20, // trimestres
  surcoteParTrimestrePct: 1.25, // % par trimestre cotisé au-delà (retraite de base seulement), depuis le 1er juillet 2010
  majoration3EnfantsPct: 10, // % — pour 3 enfants et plus (base : pensions depuis le 1er octobre 2023 ; complémentaire : depuis le 1er janvier 2024)
  trimestresTauxPleinNes1969: 172, // trimestres — durée d'assurance tous régimes pour le taux plein, générations 1966 à 1968 et à partir de 1969
  ageLegalNes1969: 64, // ans — âge légal pour les assurés nés à partir de 1969
  ageTauxPleinAuto: 67, // ans — âge d'attribution du taux plein quelle que soit la durée d'assurance
  // Régime de retraite complémentaire (droits en points)
  valeurPoint: 1.0262, // € — valeur de service du point au 1er janvier 2026 (+1,5 %)
  coutPoint: 12.5229, // € — coût d'acquisition du point en 2026
  trancheComplementaire: [42507, 85014, 127521, 170028, 212535], // € — plafonds des 5 tranches de revenu (1 à 42 507 ; 42 508 à 85 014 ; 85 015 à 127 521 ; 127 522 à 170 028 ; 170 029 à 212 535)
  tauxClasse1: [7.0, 10.4, 12.2, 14.0, 15.8], // % par tranche, classe 1 (C1)
  tauxClasse2: [7.0, 11.6, 13.7, 15.8, 17.9], // % par tranche, classe 2 (C2)
  // Invalidité-décès (avocats non salariés)
  forfaitInvaliditeDeces: { an1a4: 68, an5etPlus: 170, retraitesActifs: 500, partBarreau: 163 }, // € par an
  indemniteJournaliere: 90, // € par jour, à partir du 91e jour d'arrêt (les 90 premiers jours relèvent du contrat de prévoyance du barreau)
  capitalDeces: 50000, // €
  // Rachat de trimestres (CNBF)
  rachatTrimestresMax: 12, // trimestres
  // Cumul emploi-retraite : règles actuelles jusqu'au 31 décembre 2026, réforme pour les pensions prenant effet à compter du 1er janvier 2027
  cumulReformeDate: "1er janvier 2027",
  // Madelin : fermé aux nouvelles souscriptions depuis le 1er octobre 2020 (loi PACTE)
  dateFermetureMadelin: "1er octobre 2020",
  // Exemple illustratif (hypothèse pédagogique, pas une projection) : revenu net annuel d'un avocat inscrit depuis plus de 5 ans
  exempleRevenuNet: 100000, // €
  exempleCotisationPoints: 1000, // € de cotisation complémentaire, pour illustrer la conversion en points
};
export const PL_S03 = {
  // Cipav, fiches pratiques 2026 « Cotiser pour acquérir des droits à retraite » et « Comment est calculée la retraite ? »,
  // pages « Cotiser pour acquérir des droits », « La prévoyance », « Racheter des trimestres », « Qui est assuré à la Cipav »
  // (lacipav.fr, consultées en décembre 2026). Le taux de la tranche 1 du régime de base n'est volontairement pas repris :
  // la fiche Cipav (8,23 %) et la CNAVPL (8,73 %) divergent (voir docs/a-verifier-pl-3.md).
  annee: 2026,
  source: "Cipav, fiches pratiques 2026 et pages « Cotiser pour acquérir des droits », « Prévoyance », « Racheter des trimestres » (consultées en décembre 2026)",
  base: {
    valeurServicePoint: 0.6599, // € — valeur de service du point de base au 1er janvier 2026
    euroParPointT1: 89.71, // € de revenu pour 1 point, tranche 1 (jusqu'à 1 PASS)
    euroParPointT2: 9420, // € de revenu pour 1 point, tranche 2 (jusqu'à 5 PASS)
    pointsMaxT1: 557, // points/an maximum, tranche 1
    pointsMaxT2: 25, // points/an maximum, tranche 2 (total 582)
    revenuParTrimestre: 1803, // € de revenu net d'activité par trimestre validé en 2026 (4 trimestres à 7 212 €)
    revenuForfait: 5409, // € — en dessous : cotisation forfaitaire
    forfait: 540, // € — cotisation forfaitaire (63,3 points, 3 trimestres)
    forfaitPoints: 63.3, // points
    forfaitTrimestres: 3,
  },
  complementaire: {
    taux1: 9, // % des revenus jusqu'à 1 PASS, sans assiette minimale
    taux2: 22, // % des revenus entre 1 et 3 PASS
    multiplePassMax: 3, // PASS
    valeurAchatPoint: 47.4, // € — valeur d'achat du point 2026
    valeurServicePoint: 2.89, // € — valeur de service du point 2026
    seuilVfuPoints: 180, // points : en dessous, versement forfaitaire unique
    vfuAnnees: 20, // fois le montant brut annuel de la pension
  },
  liquidation: {
    minorationParTrimestre: 1.25, // % par trimestre manquant (base)
    ageTauxPleinSansDuree: 67, // ans : taux plein quelle que soit la durée d'assurance
    majorationEnfants3Pct: 10, // % de majoration, 3 enfants (base)
    majorationReportComplPct: 5, // % par année pleine de report après 67 ans (30 ans d'affiliation)
    anneesAffiliationReport: 30,
  },
  microEntrepreneur: {
    tauxForfaitSocial: 23.2, // % du chiffre d'affaires (hors versement libératoire)
    repartitionBasePct: 29.5, // % du forfait affecté à la retraite de base
    repartitionComplPct: 30.7, // % du forfait affecté à la retraite complémentaire
    repartitionInvaliditePct: 1.4, // % du forfait affecté à l'invalidité
    caParTrimestre: 2792, // € de chiffre d'affaires par trimestre validé en 2026
    ca4Trimestres: 11168, // € pour 4 trimestres
  },
  prevoyance: {
    tauxRegimeReel: 0.5, // % du revenu, invalidité-décès (régime réel)
    valeurAchatPoint: 0.013, // € — point de prévoyance 2026
    valeurServicePoint: 3.01, // € — point de prévoyance 2026
  },
  rachat: {
    ageMin: 20, // ans
    ageMaxExclu: 67, // ans (moins de 67 ans)
    maxTrimestres: 12, // trimestres rachetables dans le régime de base des libéraux
  },
  // Madelin : fermé aux nouvelles souscriptions depuis le 1er octobre 2020 (loi PACTE) — cf. PL_S16.
  madelinFermeture: "1er octobre 2020",
  // Exemples illustratifs (hypothèses pédagogiques, pas une projection) : revenu net annuel constant, carrière de 35 ans
  exemples: { revenuA: 40000, revenuB: 80000, annees: 35 }, // € ; € ; années
};
export const PL_S04 = {
  // CAVEC (cavec.fr), pages « Vos cotisations retraite, prévoyance et options » et « Le calcul de votre retraite »,
  // actualité « Tout ce qui change pour vous en 2026 » (12/01/2026), « Quand partir » et « Le cumul emploi-retraite »,
  // consultées le 5 décembre 2026. Revenus 2025 pour les cotisations 2026.
  annee: 2026,
  source: "CAVEC : barèmes et pages officielles 2026 (cavec.fr), consultés en décembre 2026",
  pass: 48060, // € — PASS 2026 (T1 de la base : jusqu'à 1 PASS)
  base: { tauxT1: 8.73, tauxT2: 1.87, plafondT2: 240300, cotisationMin: 573, cotisationMax: 8690, valeurPoint: 0.6599, revenuTrimestre: 1803 }, // % ; % ; € (5 PASS) ; € ; € ; € (point 01/01/2026) ; € de revenu par trimestre validé
  // Complémentaire : cotisation forfaitaire par classe (revenus 2025) : [classe, revenu min, revenu max, cotisation €, points]
  classes: [
    ["A", 0, 14919, 898, 54],
    ["B", 14920, 31842, 3476, 209],
    ["C", 31843, 44822, 5554, 334],
    ["D", 44823, 65572, 8282, 498],
    ["E", 65573, 81454, 12589, 757],
    ["F", 81455, 99946, 18260, 1098],
    ["G", 99947, 134854, 20222, 1216],
    ["H", 134855, 181208, 25627, 1541],
    ["I", 181209, null, 30616, 1841],
  ],
  complementaire: { valeurPoint: 1.385, prixPoint: 16.63, rendementPct: 8.33, rendementCiblePct: 7.7, cibleAnnee: 2036, salarieCotisation: 5554 }, // € ; € ; % ; % ; année ; € (classe C)
  prevoyance: { classe1: 288, classe2: 396, classe3: 612, classe4: 828, capitalDeces1: 72713, capitalDeces4: 290850, ijJour: 130, ijJoursMax: 90 }, // € / an ; € ; € ; € / jour ; jours pris en charge par la CAVEC
  ageTauxPleinAuto: 67, // ans
  ageLegalNes1969: 64, // ans
  trimestresNes1969: 172,
  decotePct: 1.25, // % par trimestre manquant
  surcotePct: 1.25, // % par trimestre supplémentaire
  complAgeTauxPlein: 65, // ans
  complMinoration: [["60", 25], ["61", 20], ["62", 15], ["63", 10], ["64", 5]], // âge ; % de minoration
  majorationComplPct: 1.25, // % par trimestre après 65 ans (plafond 25 %)
  reversion: { complementairePct: 60, basePct: 54, mariageMinAns: 2 }, // %
  cumulPlafondPass: 1, // PASS : plafond des revenus d'activité si le taux plein n'est pas atteint partout
};
export const PL_S05 = {
  // Légifrance : décret n° 2025-1076 du 10 novembre 2025 (art. 12, 13 et 14, section des auxiliaires médicaux) ;
  // arrêté du 14 novembre 2025 (NOR TRSS2531915A, JORF du 20 novembre 2025) ; DREES, revenus 2021 des
  // professionnels de santé libéraux (publié le 15 septembre 2026). Consultés le 5 décembre 2026.
  source: "Décret n° 2025-1076 du 10 novembre 2025 et arrêté du 14 novembre 2025 (Légifrance) ; DREES, revenu des professionnels de santé libéraux",
  annee: 2026,
  complementaire: {
    tauxProportionnel2026: 8.7, // % — cotisation proportionnelle du régime complémentaire 2026 (forfait supprimé)
    assietteMinPass: 0.5, // PASS — début de l'assiette (revenus du régime de base)
    assietteMaxPass: 3, // PASS — fin de l'assiette
    forfait2025: 2312, // € — ancienne part forfaitaire (2025), supprimée au 1er janvier 2026
    taux2025: 3, // % — ancien taux proportionnel (2025)
    pointsForfaitHistorique: 8, // points par an (1996-2025) pour la part forfaitaire
    pointsPropoMaxHistorique: 22, // points par an au maximum pour la part proportionnelle (1996-2025)
  },
  invaliditeDeces2025: 1022, // € — cotisation annuelle unique fixée pour 2025 (décret 2025-1076, art. 13)
  revenusDrees2021: {
    infirmiers: 57100, // € — revenu d'activité annuel moyen 2021 des infirmiers libéraux (€ constants)
    kines: 51100, // € — idem, masseurs-kinésithérapeutes libéraux
    evolInfirmiersPct: 3.0, // % par an depuis 2017
    evolKinesPct: 1.4, // % par an depuis 2017
  },
  exempleRevenu: 40000, // € — revenu net d'activité illustratif (hypothèse pédagogique, pas une moyenne)
};
export const PL_S06 = {
  // CAVP (cavp.fr), pages « Votre situation » et « Préparer votre retraite » consultées le 5 décembre 2026 :
  // cotisations invalidité-décès, vieillesse de base, complémentaire ; calcul de la retraite ; âge de départ ; cumul ; réversion ; rachats ; chiffres des affiliés (31/12/2025).
  source: "CAVP, pages « Vos cotisations », « Comment votre retraite est-elle calculée ? », « À quel âge prendre votre retraite ? », « Le cumul emploi-retraite », « La déduction fiscale » (cavp.fr, consultées le 5 décembre 2026)",
  annee: 2026,
  pass: 48060, // € — plafond de la Sécurité sociale 2026 (arrêté du 22 décembre 2025), tel que repris par la CAVP
  base: { tauxT1: 8.73, tauxT2: 1.87, plafondT2Pass: 5, assietteMinimale: 5409, cotisationMinimale: 546, valeurPoint: 0.6599, pointsT1: 557, pointsT2: 25 }, // % ; % ; PASS ; € ; € ; € ; points ; points
  complementaire: {
    repartition: 7657, // € — part par répartition 2026
    tauxAppelPct: 105.4, // % — taux d'appel 2026 (décret 2025-1076), l'excédent de 5,4 % ne crée aucun droit
    capitalisationMin: 2906, // € — 2 fois la cotisation de référence
    capitalisationMax: 17436, // € — 12 fois la cotisation de référence
    cotisationReference: 1453, // €
    allocationParAnnuite: 328.8, // € par annuité cotisée en 2026
    annuitesCarriereEntiere: 42.5, // annuités
    pensionCarriereEntiere: 13974, // € par an, taux plein à 67 ans
    majoration3Enfants: 10, // %
  },
  invaliditeDeces: { cotisation: 696 }, // € — cotisation forfaitaire 2026
  retraiteProgressiveAge: 60, // ans
  ageTauxPleinComplementaire: 67, // ans — générations nées à partir de 1956
  decoteParTrimestrePct: 1.25, // % par trimestre manquant
  surcoteParTrimestrePct: 1.25, // % par trimestre supplémentaire (4 par an au plus)
  cumul: { plafondRevenu: 48060, secondePensionBaseMax: 2403, coefSecondeComplementairePct: 25 }, // € nets/an ; € ; % de minoration en 2026
  rachat: { trimestresBaseMax: 12, anneesCapitalisationMax: 6, ageLimite: 67 },
  affilies: { actifs: 27582, retraitesDroitsDirects: 31101, total: 64464, date: "31 décembre 2025" },
  reversionCapitalisationTaux: [50, 60, 70, 80, 90, 100], // %
};
export const PL_S07 = {
  // CARPV, « Comprendre vos cotisations et prestations — Guide 2026 » (livret d'octobre 2026), rapport d'activité 2025,
  // pages « Vos retraites », « Votre première année », « Votre prévoyance » de carpv.fr. Consultés le 5 décembre 2026.
  source: "CARPV : livret cotisations et prestations 2026 (octobre 2026), rapport d'activité 2025 et pages « Vos retraites » de carpv.fr, consultés en décembre 2026",
  annee: 2026,
  // Régime de base des libéraux (RBL, géré par la CARPV pour le compte de la CNAVPL)
  base: {
    tauxT1: 8.73, // % jusqu'à 1 PASS (48 060 € en 2026)
    tauxT2: 1.87, // % jusqu'à 5 PASS
    plafondT2Pass: 5, // PASS
    cotisationMin: 573, // € — cotisation minimale (revenus inférieurs à 5 409 €), 3 trimestres, 63,2 points
    seuilCotisationMin: 5409, // €
    cotisationDebut: 968, // € — forfait provisionnel des 2 premières années (assiette 9 131 €)
    assietteDebut: 9131, // €
    cotisationMax: 8690, // € — cotisation maximale, 582 points
    pointsMax: 582, // points par an
    valeurPoint: 0.6599, // € — prix de service du point au 1er janvier 2026
    decotePct: 1.25, // % par trimestre manquant
    surcotePct: 1.25, // % par trimestre cotisé au-delà (depuis septembre 2023)
    majoration3EnfantsPct: 10, // %
    ageTauxPlein: 67, // ans
    abattementAssiettePct: 26, // % — abattement forfaitaire de la nouvelle assiette (LFSS 2024)
    rachatTrimestresMax: 12, // trimestres
    seuilTrimestre: 1803, // € — revenu professionnel validant un trimestre (150 h de SMIC)
  },
  // Régime complémentaire (spécifique à la profession, en points, par classes)
  rc: {
    prixAchatPoint: 602, // €
    valeurPoint: 39.54, // € — prix de service du point en 2026
    ageTauxPlein: 65, // ans
    ageMini: 60, // ans
    decotePct: 1.25, // % par trimestre manquant avant 65 ans
    majoration3EnfantsPct: 10, // %
    reversionPct: 60, // % au conjoint marié survivant
    reversionIntegralePct: 100, // % avec majoration de cotisation
    majorationReversionPct: 20, // % de cotisation en plus
    allegementSeuil: 51330, // € d'assiette : en dessous, allègement possible
    classes: [
      { nom: "Classe B", assiette: "jusqu'à 76 994 €", cotisation: 10234, points: 17 },
      { nom: "Classe C", assiette: "de 76 995 € à 102 659 €", cotisation: 12642, points: 21 },
      { nom: "Classe D", assiette: "de 102 660 € à 128 324 €", cotisation: 15050, points: 25 },
      { nom: "Classe E", assiette: "à partir de 128 325 €", cotisation: 16856, points: 28 },
    ], // cotisation en € 2026 ; points acquis par an
    allegements: [
      { nom: "Super Spéciale I", assiette: "moins de 17 110 €", cotisation: 1204, points: 2 },
      { nom: "Super Spéciale II", assiette: "de 17 110 € à 25 664 €", cotisation: 1806, points: 3 },
      { nom: "Spéciale I", assiette: "de 25 665 € à 34 219 €", cotisation: 2408, points: 4 },
      { nom: "Spéciale II", assiette: "de 34 220 € à 47 907 €", cotisation: 4816, points: 8 },
      { nom: "Classe A", assiette: "de 47 908 € à 51 329 €", cotisation: 7224, points: 12 },
    ],
    rachatAgeMin: 55, // ans — surcotisation de rachat
    rachatAgeMax: 59, // ans
    rachatPartPointsPct: 25, // % des points acquis à 55 ans
    rachatPointsMax: 125, // points
    optionAgeMax: 60, // ans — pas d'option de classe supérieure après cet âge
    optionDureeMini: 3, // ans
    progressivePartMaxPct: 80, // % des points liquidables en retraite progressive
  },
  // Régime invalidité-décès (RID)
  rid: {
    minimum: 390, // € par an
    medium: 780, // €
    maximum: 1170, // €
    mediumSpecial: 647.4, // € tarif spécial (moins de 35 ans à l'installation, 3 premières années)
    maximumSpecial: 780, // €
    capitalDeces: { minimum: 37985, medium: 75970, maximum: 113955 }, // €
    renteInvalidite66: { minimum: 8560, medium: 17120, maximum: 25680 }, // € par an
    renteInvalidite100: { minimum: 13375, medium: 26750, maximum: 40125 }, // € par an
    seuilInvaliditePct: 66, // %
    delaiInvaliditeAns: 1, // an
    ijJours: 87, // jours d'indemnités journalières (au titre des 90 premiers jours)
    ijDepuis: "1er juillet 2021",
  },
  cumul: { secondePensionMax: 2403, secondePensionPassPct: 5 }, // € par an en 2026 ; % du PASS
  demographie: { cotisantsRC: 12239, allocatairesDroitDirect: 5095, ageMoyenDepartRC: "65 ans et 4 mois", annee: 2025 },
  // Illustration pédagogique (hypothèses affichées dans la page, pas une projection)
  exemple: { annees: 30, classe: "Classe B" }, // années de cotisation en classe B, barème 2026 constant
};
export const PL_S08 = {
  // CPRN (officiel, cprn.fr, pages cotisations, âge de départ, prévoyance, réversion, consultées le 5/12/2026) ;
  // CAVOM (officiel, cavom.net, pages cotisations, droits, prévoyance, cumul, consultées le 5/12/2026).
  source: "CPRN et CAVOM, pages officielles consultées en décembre 2026",
  annee: 2026,
  cprn: {
    baseMaxAnnuelle: 8690, // € : cotisation de base maximale 2026 (tranches 1 + 2)
    basePointsT1Max: 525, // points maximum en tranche 1
    basePointsT2Max: 25, // points maximum en tranche 2
    baseValeurPoint: 0.6599, // € par point et par an au 01/01/2026
    tauxSectionC: 4.1, // % de la moyenne sur 3 ans des produits de base de l'office
    classesSectionB: 8, // classes de cotisation forfaitaire
    pointsB: { min: 10, max: 80 }, // points forfaitaires, classe 1 à classe 8
    invaliditeDeces: { cotisation: 1324, rente: 26400, capitalDeces: 110000, renteEducation: 19800 }, // € : cotisation annuelle 2026 ; rente annuelle brute jusqu'à 62 ans ; capital ; rente par enfant
    decoteComplementairePct: 1.25, // % par trimestre d'anticipation (plafond 25 %)
    decoteComplementaireMaxPct: 25, // %
    surcoteComplementairePct: 1, // % par trimestre d'exercice supplémentaire, jusqu'à 70 ans
    reversion: { basePct: 54, complementairePct: 60, ageBase: 55, ageComplementaire: 52 }, // % ; % ; ans ; ans
  },
  cavom: {
    baseT1: 8.73, // % jusqu'à 1 PASS, à partir du 2e appel de cotisations 2026 (8,23 % auparavant)
    baseT2: 1.87, // % jusqu'à 5 PASS
    baseValeurPoint: 0.6599, // € au 01/01/2026
    complementaireLiberal: 12.5, // % du revenu non salarié
    complementairePlafondPass: 8, // PASS
    assietteMinimalePassPct: 19, // % du PASS
    complementaireSalarie: 7.5, // % de la rémunération brute
    valeurServicePoint: 3.3745, // € au 01/01/2026 (revalorisation +1,30 %)
    decoteComplementairePctAn: 5, // % par année manquante, définitive
    ageTauxPleinComplementaire: 67, // ans
    classesInvaliditeDeces: 4, // A à D
    plafondPointsT1: 525,
    plafondPointsT2: 25,
  },
  exempleProduits: 400000, // € : produits de base moyens d'un office, HYPOTHÈSE purement illustrative
};
export const PL_S09 = {
  // Sources : entreprendre.service-public.gouv.fr, fiches F23369 (retraite du micro-entrepreneur, vérifiée le 14 octobre 2026),
  // F33841 (retraite de l'EI, vérifiée le 13 mai 2026), F37353 (micro-social, vérifiée le 21 février 2026),
  // F23267 (micro-fiscal, vérifiée le 13 mai 2026), F21746 (franchise de TVA, vérifiée le 1er janvier 2026),
  // F37366 (SAS) et F37777 (EURL, vérifiées en février 2026) ; lacipav.fr, pages « qui est assuré », « calcul retraite »
  // et « cotiser pour acquérir des droits » (consultées le 5 décembre 2026).
  annee: 2026,
  tauxMicroCipav: 23.2, // % du chiffre d'affaires — professions libérales relevant de la CIPAV, micro-social 2026
  tauxMicroNonReglementees: 25.6, // % du chiffre d'affaires — professions libérales non réglementées (hors CIPAV), micro-social 2026
  versementLiberatoireBnc: 2.2, // % du chiffre d'affaires, option impôt (BNC)
  plafondMicroBnc: 83600, // € de chiffre d'affaires HT — plafond micro-BNC (revenus 2026)
  abattementMicroBnc: 34, // % — abattement forfaitaire micro-BNC (minimum 305 €)
  franchiseTvaLiberal: 37500, // € — seuil de la franchise en base de TVA (activité libérale, prestations de services)
  franchiseTvaLiberalMajore: 41250, // € — seuil majoré
  caParTrimestreCipav: 2792, // € de chiffre d'affaires par trimestre validé (micro CIPAV, 2026)
  caQuatreTrimestresCipav: 11168, // € de chiffre d'affaires pour 4 trimestres (micro CIPAV, 2026)
  pointCipavComplementaire: 2.89, // € — valeur de service du point du complémentaire CIPAV au 1er janvier 2026
  pointBaseLiberaux: 0.6599, // € — valeur de service du point du régime de base des libéraux, 2026
  smicHoraire2026: 12.02, // € au 1er janvier 2026
  smicHeuresTrimestre: 150, // heures de SMIC de revenu cotisé pour valider un trimestre (indépendants hors CIPAV)
  revenuTrimestreIndep: 1803, // € de revenu cotisé par trimestre (150 × SMIC horaire 2026), indépendants hors CIPAV
  baseIndepTaux: 17.87, // % — retraite de base des indépendants (Assurance retraite), jusqu'au PASS
  baseIndepTauxAuDela: 0.72, // % — au-delà du PASS
  baseIndepMinimale: 967, // € — cotisation minimale de base
  dividendesSeuilCapitalPct: 10, // % du capital — part des dividendes soumise à cotisations pour un gérant TNS d'EURL à l'IS
  anneeEvenementCumul2027: 2027, // les règles du cumul emploi-retraite évoluent pour les nouveaux retraités au 1er janvier (CIPAV)
};
export const PL_S10 = {
  // CARCDSF (carcdsf.fr) : « Montant des cotisations » 2026, « Quels régimes composent ma retraite », « Cumul emploi-retraite »,
  // « Rachats », « Réversion », « Chiffres clés » (au 31/12/2025), « Indemnités journalières » ; consultées le 5 décembre 2026.
  annee: 2026,
  source: "CARCDSF : pages officielles 2026 et chiffres clés au 31 décembre 2025 (carcdsf.fr), consultés en décembre 2026",
  pass: 48060, // € — PASS 2026 (plafond de la tranche 1 du régime de base)
  base: { tauxT1: 8.73, tauxT2: 1.87, plafondT2Pass: 5, cotisationMin: 573, valeurPoint: 0.6599 }, // % ; % ; PASS ; € ; € (point 2026)
  complementaire: { forfait: 3210.6, taux: 11.35, valeurPoint: 31.82 }, // € ; % des revenus 2025 (de 0,65 à 5 PASS) ; €
  pcv: {
    forfaitCdCharge: 1663.6, forfaitCdAssMaladie: 3327.2, tauxCd: 0.725, // € ; € ; % des revenus 2025 (plafond 5 PASS), part équivalente prise en charge par l'Assurance maladie
    dispenseCd: 11500, // € de revenus 2025 : dispense en dessous
    sfTotal: 780, sfCharge: 260, sfAssMaladie: 520, // € par an
    dispenseSf: 3120, // € de revenus 2024
  },
  invaliditeDeces: { cd: 1235, cdInvalidite: 394, cdIj: 841, sf: 384 }, // € par an
  indemnitesJournalieres: { cd: 113.22, sf: 49.7 }, // € par jour, à partir du 91e jour d'arrêt
  debut: { rblAn1: 968, rc: 3210.6 }, // € — régime de base 1re année ; complémentaire forfaitaire les deux premières années
  affilies: {
    date: "31 décembre 2025", cdActifs: 41200, sfActives: 9200, cdRetraites: 25300, sfRetraitees: 2400, sfCumul: 1900, // arrondis ; sages-femmes retraitées dont en cumul emploi-retraite
    assietteMoyenneCd: 106635, assietteMoyenneSf: 37102, // € — assiette moyenne
    ageMoyenLiquidationCd: 65.8, ageMoyenLiquidationSf: 64, // ans — retraites liquidées en 2025
  },
  majoration3EnfantsPct: 10, // % des points, complémentaire
  minorationRcParTrimestrePct: 1.25, // % par trimestre manquant (complémentaire, départ anticipé)
  surcoteRcParTrimestrePct: 1, ageSurcoteRc: 67, surcoteRcMaxPct: 20, // % ; ans ; %
  reversion: { basePct: 54, baseAge: 55, complementairePct: 60, complementaireAge: 65 }, // % ; ans
  cumul: { plafondPartiel2026: 48060, apres2027Plafond: 7000, apres2027Reduction: 50, apres2027AgeIntegral: 67 }, // € ; € ; % du dépassement ; ans
  rachatMaxTrimestres: 12, rachatAgeMin: 20, rachatAgeMax: 67, // trimestres ; ans
};
export const PL_S11 = {
  // Source : service-public.gouv.fr, fiche F34982 « Plan d'épargne retraite (PER) », vérifiée le 12 octobre 2026 ;
  // impots.gouv.fr, page « Épargne retraite », modifiée le 7 avril 2026 (consultées le 5 décembre 2026).
  source: "service-public.gouv.fr, fiche F34982 (vérifiée le 12 octobre 2026) ; impots.gouv.fr, « Épargne retraite » (modifiée le 7 avril 2026)",
  dateFermetureMadelin: "1er octobre 2020", // fin de commercialisation du Madelin, du PERP et des autres anciens produits
  plafondPerMinSalaries2026: 4710, // € — plancher du plafond PER des versements 2026 (revenus 2025) ; règle générale
  plafondPerMaxSalaries2026: 37680, // € — maximum du plafond PER des versements 2026 (revenus 2025) ; règle générale
  fraisTransfertMadelinMaxPct: 5, // % de l'épargne accumulée, si le Madelin a été détenu moins de 10 ans
  anneesFraisTransfertMadelin: 10, // années de détention au-delà desquelles les frais de transfert ne sont plus facturables
  delaiTransfertMadelinMois: 4, // mois — délai maximal de transfert d'un ancien produit vers un PER
  ageFinDeduction: 70, // âge à partir duquel les versements ne sont plus déductibles depuis le 1er janvier 2026
};
export const PL_S12 = {
  // Sources : service-public.gouv.fr, fiche F34982 « Plan d'épargne retraite (PER) » (vérifiée le 12 octobre 2026) ;
  // BOFiP BOI-IR-BASE-20-50-20 (version en vigueur depuis le 10 août 2026) ; CGI art. 163 quatervicies et 154 bis.
  // Plafonds en euros : lus dans hypotheses.js (PER_PLAFOND), jamais recopiés ici. Consultées le 5 décembre 2026.
  source: "service-public.gouv.fr, fiche F34982 (vérifiée le 12 octobre 2026) ; BOFiP BOI-IR-BASE-20-50-20 (en vigueur depuis le 10 août 2026) ; CGI, art. 163 quatervicies",
  exempleRevenuRetenu: 100000, // € — revenu d'activité retenu de l'année précédente (hypothèse pédagogique, pas une projection)
  exempleVersement: 8000, // € — versement de l'exemple, inférieur au plafond
  exempleTmi: 30, // % — TMI supposée à l'entrée (hypothèse de profil)
  exempleTmiSortie: 11, // % — TMI supposée à la sortie (hypothèse de profil)
  decoteRentePs: [["avant 50 ans", 70], ["de 50 à 59 ans", 50], ["de 60 à 69 ans", 40], ["à partir de 70 ans", 30]], // % de la rente soumis aux prélèvements sociaux selon l'âge au premier versement (service-public, F34982)
};
export const PL_S13 = {
  // CNAVPL, fiche « Cotiser pour sa retraite » (mise à jour 30/12/2025), pages « régime de base » et
  // « régimes complémentaires et prévoyance » (consultées en décembre 2026).
  sourceBase: "CNAVPL, fiche « Cotiser pour sa retraite » et page « Régime de base » (consultées en décembre 2026)",
  annee: 2026,
  tauxT1: 8.73, // % — tranche 1, revenus jusqu'à 1 PASS (8,23 % de 2015 à 2024)
  tauxT2: 1.87, // % — tranche 2, revenus jusqu'à 5 PASS
  multiplePassT2: 5, // la tranche 2 va jusqu'à 5 PASS
  pointsMaxT1: 557, // points par an au maximum (à compter de 2025)
  pointsMaxT2: 25, // points par an au maximum
  valeurPoint2026: 0.6599, // € — valeur de service du point au 1er janvier 2026
  cotisationMinimale2026: 573, // € — cotisation minimale du régime de base (450 × SMIC horaire)
  assietteDebutPassPct: 19, // % du PASS — assiette forfaitaire des deux premières années d'activité
  nbSections: 10, // sections professionnelles
  partRcPct: 70, // % environ des pensions versées aux libéraux (régimes complémentaires)
  // CARMF, page « Taux 2026 » (15/01/2026) et fonctionnement du régime — exemple d'architecture à étages
  carmf: {
    source: "CARMF, taux et cotisations 2026 et page « fonctionnement des régimes » (consultées en décembre 2026)",
    tauxComplementaire: 11.8, // % des revenus nets d'activité indépendante 2024
    plafondComplementaireMultiplePass: 3.5, // plafond des revenus retenus, en PASS
    cotisationComplementaireMax: 19849, // €
    asvForfait: 5751, // € — part forfaitaire de l'ASV 2026
    asvAjustementTaux: 4, // % des revenus conventionnés 2024, dans la limite de 5 PASS
    asvPartCaissesMaladieSecteur1: "deux tiers", // de la cotisation ASV, médecins conventionnés secteur 1
    valeurPointComplementaire: 77.14, // € au 01/01/2026
    valeurPointAsv: 11.82, // € au 01/01/2026
  },
  // CARCDSF, page « Montant des cotisations » (consultée en décembre 2026)
  carcdsf: {
    source: "CARCDSF, « Montant des cotisations » 2026 (consultée en décembre 2026)",
    pcvForfaitDentiste: 1663.6, // € à la charge du praticien (dentiste)
    pcvTauxDentiste: 0.725, // % des revenus 2025, dans la limite de 5 PASS
    rcForfaitDentiste: 3210.6, // € — régime complémentaire, forfait
    rcTauxDentiste: 11.35, // % des revenus 2025 entre 0,65 et 5 PASS
  },
};
export const PL_S14 = {
  // DREES, « Les retraités et les retraites », édition 2025, fiche 05 « Le niveau des pensions », tableau 4 (p. 58),
  // pension brute mensuelle de droit direct (y compris majoration 3 enfants), fin 2023, arrondie à 10 €. Consulté en décembre 2026.
  drees2023: { annee: 2023, ensemble: 1670, ensembleCarriereComplete: 2000, liberaux: 2740, liberauxCarriereComplete: 3120, regimeGeneral: 1530, fpeCivils: 2440, autreNonSalarie: 1320, msaNonSalaries: 910 }, // € bruts / mois
  // COR, rapport annuel de juin 2026, partie 3 chapitre 3, tableau 3.2 (p. 161), pension brute mensuelle de droit direct fin 2024. Consulté en décembre 2026.
  cor2024: { annee: 2024, ensemble: 1750, ensembleCarriereComplete: 2100, liberaux: 2840, liberauxFemmes: 2160, liberauxHommes: 3260, liberauxCarriereComplete: 3220, regimeGeneral: 1610, fpeCivils: 2570 }, // € bruts / mois
  // COR, même rapport, tableau 3.3 (p. 163) : taux de remplacement NET du cas type n° 13 (médecin, génération 1960,
  // salaire de fin de carrière 2,66 × RMPT, pensions de base et complémentaires, scénario de référence).
  corMedecin: { generation: 1960, ageOuverture: 62, trOuverture: 44.9, ageTauxPlein: 66.75, trTauxPlein: 62.5, ageDecote: 67, trDecote: 64.1 }, // âges en années ; taux en %
  // COR, même rapport (p. 162) : cas type n° 1 (cadre du privé, génération 1964, 2,51 × RMPT), taux de remplacement net.
  corCadre: { generation: 1964, age: 62.75, tr: 51.9 }, // %
  // COR, fiche « Les régimes de retraite des professions libérales » (février 2025) : régime de base CNAVPL.
  cnavpl: { tranche1Taux: 8.23, tranche2Taux: 1.87, pointsTranche1: 525, pointsTranche2: 25, retraitesBase: 419500 }, // % ; points/an ; nombre de retraités de droit direct, ordre de grandeur 2023
  // CARMF, mémento 2026 (base janvier 2026) : retraite moyenne annuelle versée, avant prélèvements sociaux et impôts. Consulté en décembre 2026.
  carmfRetraiteMoyenne: { base: 8137, complementaire: 16308, asv: 11659, total: 36104 }, // € bruts / an
  // Exemple illustratif (hypothèses pédagogiques, pas une projection) :
  exemple: { revenuNetMensuel: 5000, objectifMaintienPct: 70, trBasPct: 45, trHautPct: 62.5, dureeRetraiteAns: 20 }, // € nets/mois ; % ; % ; % ; années
  source: "DREES (édition 2025), COR (rapport de juin 2026 et fiche CNAVPL de 2025), CARMF (mémento 2026), consultés en décembre 2026",
};
export const PL_S15 = {
  // CNAVPL, fiche « Le cumul emploi-retraite » (cnavpl.fr, espace documentaire, consultée en décembre 2026) ;
  // CIPAV, fiche pratique « Le cumul emploi-retraite » 2026 et page « Retraite progressive » ;
  // CARMF, « Guide du cumul retraite/activité libérale » (édition juin 2026) ; service-public.gouv.fr, fiche F13243
  // (vérifiée le 12 novembre 2026) ; Assurance retraite, page « Retraite progressive » (consultées en décembre 2026).
  source: "CNAVPL, fiche « Le cumul emploi-retraite » ; Cipav, fiche pratique cumul 2026 ; CARMF, guide du cumul (juin 2026) ; service-public.gouv.fr, fiche F13243 (vérifiée le 12 novembre 2026) ; Assurance retraite, retraite progressive (consultés en décembre 2026)",
  pass2026: 48060, // € — PASS 2026 : plafond du cumul partiel (CNAVPL, Cipav, CARMF), même valeur que hypotheses.js
  tauxPassSecondePension: 5, // % du PASS : plafond de la seconde pension, par régime (base ; complémentaire à la Cipav)
  agePleinAutomatique: 67, // ans
  seuilCumul2027: 7000, // € par an : seuil au-delà duquel la pension est réduite (première retraite de base à compter du 1er janvier 2027)
  reductionAuDelaPct: 50, // % du dépassement du seuil, entre l'âge légal et 67 ans
  limiteRetenueMensuelle: "un tiers", // la retenue ne peut réduire de plus d'un tiers le total des retraites versées
  vacationsHeures: 910, // heures par an (ou 260 demi-journées) : vacations de médecins ou infirmiers retraités en établissement
  vacationsDemiJournees: 260,
  retraiteProgressiveAge: 60, // ans, effet à compter du 1er septembre 2025
  retraiteProgressiveTrimestres: 150, // trimestres, tous régimes de base confondus
  cipavRevenuMinProgressive: 21876.36, // € : 40 % du Smic annuel brut 2026, condition propre à la Cipav (page « Retraite progressive »)
  carmfRemplacantSeuil: 19000, // € d'honoraires bruts par an : offre simplifiée Urssaf pour médecins remplaçants (CARMF)
};
export const PL_S16 = {
  // Part des dividendes soumise à cotisations sociales pour le gérant majoritaire (SARL, SELARL) ou
  // l'associé unique d'EURL, travailleur indépendant : fraction supérieure à 10 % du capital social
  // (augmenté des primes d'émission et des sommes en compte courant d'associé), art. L. 131-6 CSS.
  seuilDividendesCotisationsPct: 10, // % du capital social
  // Madelin : fermé aux nouvelles souscriptions depuis le 1er octobre 2020 (loi PACTE).
  madelinFermetureDate: "1er octobre 2020",
  source: "Urssaf, notice déclaration de revenus des indépendants 2026 ; service-public.fr, fiches F38152 et F36240 (consultés en décembre 2026)",
};
export const PL_S17 = {
  // Cnav, circulaire 2026-04 du 5 février 2026 « Versement pour la retraite et rachats de cotisations alignés — coût au 1er janvier 2026 »
  // (legislation.lassuranceretraite.fr) ; Cipav, fiche pratique « Racheter des trimestres pour la retraite » (2024, lacipav.fr) ;
  // service-public.gouv.fr fiche F32743 (vérifiée le 1er janvier 2026) ; BOFIP BOI-BNC-BASE-40-60-50-20. Consultés le 5 décembre 2026.
  source: "Cnav, circulaire 2026-04 du 5 février 2026 ; Cipav, fiche « Racheter des trimestres pour la retraite » ; service-public.gouv.fr (F32743) ; BOFIP (consultés en décembre 2026)",
  annee: 2026,
  trimestresMax: 12, // trimestres, tous motifs confondus (études + années incomplètes), art. L. 351-14-1 CSS ; idem Cipav (fiche 2024)
  ageMin: 20, // ans à la date de la demande
  ageMaxExclu: 67, // ans : moins de 67 ans à la date de la demande
  jeunesActifsTrimestresMax: 4, // trimestres à tarif abattu (à déduire des 12), Cipav
  jeunesActifsDelaiAnnees: 10, // ans après la fin des études, ou au plus tard le 31 décembre de l'année des 40 ans (Cipav)
  jeunesActifsAgeLimite: 40, // ans
  devisReponseJours: 15, // jours pour répondre au devis de la Cipav
  decoteParTrimestrePct: 1.25, // % par trimestre manquant (régime de base des libéraux : CARMF, CNBF, CAVP, CIPAV — cf. PL_S01, PL_S02, PL_S06)
  // Barème de référence du versement pour la retraite (Cnav, demandes déposées en 2026, barème de l'arrêté du 21 octobre 2012, inchangé)
  // Coût d'UN trimestre, revenu moyen annuel inférieur à 36 045 € (75 % du PASS 2026) — [âge, taux seul, taux + durée d'assurance]
  seuilRevenuBas: 36045, // € (75 % du PASS 2026 de 48 060 €)
  pass2026: 48060, // € — arrêté du 22 décembre 2025
  bareme: [
    [30, 1487, 2204],
    [40, 2065, 3060],
    [50, 2672, 3960],
    [60, 3275, 4854],
    [64, 3214, 4762],
  ], // € par trimestre, 2026
  // Exemple illustratif (hypothèses pédagogiques, pas une projection)
  exemple: { age: 60, trimestres: 4, pensionBaseAnnuelle: 10000 }, // ans ; trimestres ; € de pension annuelle de base à taux plein (hypothèse)
};
export const PL_S18 = {
  // Plus-values professionnelles de cession (BNC) — impots.gouv.fr, fiches « Je cesse mon activité, ai-je droit à une
  // exonération en cas de plus-value professionnelle ? » (modifiée le 13/10/2026) et « Comment bénéficier de
  // l'exonération des plus-values réservées aux petites entreprises ? » (modifiée le 27/10/2026) ; BOFiP
  // BOI-BIC-PVMV-40-20-20 (départ en retraite) et BOI-BIC-PVMV-40-20-50 (art. 238 quindecies) ; Légifrance, CGI art. 151 septies.
  // Consultés en décembre 2026.
  dureeActiviteAns: 5, // ans d'activité professionnelle exigés (151 septies, 151 septies A, 238 quindecies)
  septies: { totalRecettes: 90000, partielRecettes: 126000 }, // € HT — BNC : moyenne des recettes des 2 années civiles précédentes
  quindecies: { totalPrix: 500000, partielPrix: 1000000 }, // € — valeur de l'activité transmise, immobilier exclu
  retraite: { delaiMois: 24, droitsVotePlafondPct: 50, nonRemiseEnCauseAns: 3 }, // mois avant ou après la cession ; % ; ans de contrôle du cessionnaire
  source: "impots.gouv.fr (fiches plus-values professionnelles, consultées en décembre 2026) ; BOFiP BOI-BIC-PVMV-40-20-20 et 40-20-50 ; Légifrance, CGI art. 151 septies, 151 septies A et 238 quindecies",
};
export const PL_S19 = {
  // Guide « Assurance-vie, SCPI, LMNP » : aucune valeur propre ; tous les chiffres sont lus dans hypotheses.js
  // (FISCALITE, AV_RACHAT, TRANSMISSION, IMMO). Consulté en décembre 2026.
  source: "Chiffres lus dans hypotheses.js (service-public.gouv.fr F22414, BOFiP, CGI art. 990 I et 757 B, ASPIM, AMF, impots.gouv.fr), consultés en décembre 2026",
};
export const PL_S20 = {};
export const PL_S21 = {
  // Valeurs reprises du bloc PL_S11 (service-public.gouv.fr, fiche F34982, vérifiée le 12 octobre 2026 ; consultée le 5 décembre 2026).
  source: PL_S11.source,
  dateFermetureMadelin: PL_S11.dateFermetureMadelin,
  fraisTransfertMadelinMaxPct: PL_S11.fraisTransfertMadelinMaxPct, // %
  anneesFraisTransfertMadelin: PL_S11.anneesFraisTransfertMadelin, // années
  delaiTransfertMadelinMois: PL_S11.delaiTransfertMadelinMois, // mois
};
export const PL_S22 = {};
export const PL_S23 = {
  // Comparatif des caisses : AUCUN chiffre propre. Tous les montants viennent des blocs PL_S01 à PL_S10 et PL_S13
  // (chaque caisse, pages officielles consultées le 5 décembre 2026). Ce bloc ne porte que le périmètre des caisses
  // (professions couvertes, sites officiels), lu sur les pages « qui est assuré » des caisses.
  source: "Pages officielles de chaque caisse et de la CNAVPL, consultées en décembre 2026 ; chiffres issus des blocs PL_S01 à PL_S10 et PL_S13",
  annee: 2026,
  caisses: [
    { sigle: "CARMF", slug: "medecins-retraite-carmf", professions: "Médecins libéraux", site: "https://www.carmf.fr", siteLabel: "carmf.fr" },
    { sigle: "CNBF", slug: "avocats-retraite-cnbf", professions: "Avocats", site: "https://www.cnbf.fr", siteLabel: "cnbf.fr" },
    { sigle: "Cipav", slug: "architectes-retraite-cipav", professions: "Architectes, psychologues, ostéopathes et autres professions de la liste Cipav", site: "https://www.lacipav.fr", siteLabel: "lacipav.fr" },
    { sigle: "CAVEC", slug: "experts-comptables-retraite-cavec", professions: "Experts-comptables et commissaires aux comptes", site: "https://www.cavec.fr", siteLabel: "cavec.fr" },
    { sigle: "CARPIMKO", slug: "infirmiers-kines-retraite-carpimko", professions: "Infirmiers, masseurs-kinésithérapeutes, pédicures-podologues, orthophonistes, orthoptistes", site: "https://www.carpimko.com", siteLabel: "carpimko.com" },
    { sigle: "CAVP", slug: "pharmaciens-retraite-cavp", professions: "Pharmaciens libéraux", site: "https://www.cavp.fr", siteLabel: "cavp.fr" },
    { sigle: "CARPV", slug: "veterinaires-retraite-carpv", professions: "Vétérinaires libéraux", site: "https://www.carpv.fr", siteLabel: "carpv.fr" },
    { sigle: "CPRN", slug: "notaires-officiers-ministeriels-retraite", professions: "Notaires", site: "https://cprn.fr", siteLabel: "cprn.fr" },
    { sigle: "CAVOM", slug: "notaires-officiers-ministeriels-retraite", professions: "Commissaires de justice, greffiers de tribunaux de commerce, commissaires-priseurs judiciaires", site: "https://www.cavom.net", siteLabel: "cavom.net" },
    { sigle: "CARCDSF", slug: "dentistes-sages-femmes-retraite-carcdsf", professions: "Chirurgiens-dentistes et sages-femmes", site: "https://www.carcdsf.fr", siteLabel: "carcdsf.fr" },
  ],
  // Exemple illustratif (hypothèse pédagogique, pas une projection ni une moyenne)
  exempleRevenu: 60000, // € de revenu net d'activité, cotisations 2026 hors ASV/PCV et invalidité-décès
};
export const PL_S24 = {
  // Comparatif des enveloppes : aucun chiffre propre. Les valeurs (fiscalité, abattements, frais, SCPI, LMNP, transmission)
  // sont lues dans hypotheses.js (FISCALITE, AV_RACHAT, TRANSMISSION, IMMO, PER_PLAFOND) et dans PL_S11 (fermeture du Madelin).
  // Seule la date de relecture des sources officielles est propre à cette page.
  source: "service-public.gouv.fr (fiches F34982, F22414, F2329) ; ASPIM, communiqués du 10 février et du 5 août 2026 ; AMF, guide « Investir dans une SCPI » ; impots.gouv.fr (consultés en décembre 2026)",
  dateConsultation: "décembre 2026",
};
export const PL_S25 = {
  // Valeurs réglementaires (taux 8,7 %, assiette 0,5 à 3 PASS, invalidité-décès) reprises de PL_S05 (Légifrance : décret n° 2025-1076,
  // arrêté du 14 novembre 2025). Ameli, « Zoom sur les orthophonistes libéraux » (données 2024, PDF du 15 décembre 2025), consultée le 6 décembre 2026 :
  // aucun chiffre repris. Les valeurs de point CARPIMKO (complémentaire, ASV) n'ont pas pu être lues à la source : voir docs/a-verifier-pl-25.md.
  annee: 2026,
  source: "Décret n° 2025-1076 du 10 novembre 2025 et arrêté du 14 novembre 2025 (Légifrance) ; CARPIMKO ; Assurance maladie (ameli)",
  exempleRevenu: 35000, // € — revenu net d'activité illustratif (hypothèse pédagogique, pas une moyenne de profession)
  exempleRevenuBas: 20000, // € — second exemple illustratif
};
export const PL_S26 = {
  // Cipav, pages « Qui est assuré à la Cipav » (liste des professions et codes APE), « À quel âge prendre ma retraite ? »,
  // « Le cumul emploi-retraite » et actualité du 8 décembre 2026 « Cumul emploi-retraite : ce qu'il faut savoir en 2027 »,
  // « La pension de retraite » (lacipav.fr, consultées le 6 décembre 2026). Barème de cotisation et valeurs du point : PL_S03.
  annee: 2026,
  source: "Cipav, pages « Qui est assuré à la Cipav », « À quel âge prendre ma retraite ? », « Le cumul emploi-retraite », « La pension de retraite » et actualité du 8 décembre 2026 (lacipav.fr)",
  codeApe: "8690F", // code APE des psychologues et psychothérapeutes (liste Cipav)
  ages: { legalMini: 62, legalMaxi: 64, tauxPleinSansDuree: 67, trimestresGen1965: 172, generationLegal64: 1969 }, // ans ; trimestres ; année de naissance
  cumul2027: { entreeEnVigueur: "1er janvier 2027", plafondSansReduction: 7000, tauxReduction: 50 }, // € par an en 2027 ; % du dépassement
  cumulActuel: { passReference: 47100 }, // € — plafond de cumul partiel cité par la Cipav (PASS 2025)
  exempleMixte: { revenuLiberal: 25000 }, // € — revenu libéral annuel illustratif (hypothèse pédagogique)
};
export const PL_S27 = {
  // Cipav, page « Qui est assuré à la Cipav » (liste des professions et codes APE, lacipav.fr) ; CNAVPL, « Guide 2026 » (éd. mars 2026,
  // cotisations de début d'activité) et « Recueil statistique 2025 » (publié en avril 2026, exercice 2024 : pension moyenne de base, âge de liquidation).
  // Consultés le 6 décembre 2026. Barème de cotisation et valeurs du point : PL_S03.
  annee: 2026,
  source: "Cipav, « Qui est assuré à la Cipav » ; CNAVPL, Guide 2026 et Recueil statistique 2025 (cnavpl.fr)",
  codeApe: { osteopathe: "8690E", chiropracteur: "8690E", ergotherapeute: "8690E", dieteticien: "8690F" }, // codes APE de la liste Cipav
  debutActivite: { assiettePassPct: 19, anneesAssietteForfaitaire: 2 }, // % du PASS ; années (régime de base, début d'activité)
  statCnavpl: {
    exercice: 2024,
    pensionBaseMoyenneCipavAn: 2072, // € par an — pension moyenne du régime de base, titulaires de droit direct Cipav
    pensionnesCipav: 171265, // titulaires de droit direct
    ageLiquidationPL: 66.02, // ans — âge moyen de liquidation 2025, Cipav libéraux
    ageLiquidationME: 67.35, // ans — idem, micro-entrepreneurs Cipav
  },
  exempleRevenu: 30000, // € — revenu net d'activité illustratif (hypothèse pédagogique)
};
export const PL_S28 = {
  // Cnav, circulaire 2026-04 (rachats) et Cipav, fiche « Racheter des trimestres » : voir PL_S17 ; service-public.gouv.fr F17904 et
  // Assurance retraite (retraite progressive : âge 60 ans, 150 trimestres, pensions à effet du 1er septembre 2025) : voir PL_S15.
  // Arrêté du 22 décembre 2025 (PASS 2026). Consultés en décembre 2026.
  source: "Cnav (circulaire 2026-04) ; Cipav ; Assurance retraite ; service-public.gouv.fr (A18825, F17904) ; arrêté du 22 décembre 2025 (consultés en décembre 2026)",
  pass2026: 48060, // € — PASS 2026
  rachatTrimestresMax: 12, // trimestres, tous motifs confondus (PL_S17)
  rachatAgeMin: 20, // ans
  rachatAgeMax: 67, // ans : demande avant 67 ans
  progressiveAge: 60, // ans (pensions prenant effet depuis le 1er septembre 2025)
  progressiveTrimestres: 150, // trimestres tous régimes de base confondus
};
export const PL_S29 = {
  // Service-public.gouv.fr, actualité A18825 « Suspension de la réforme des retraites : qui est concerné ? » (27 février 2026) ;
  // Assurance retraite, « Loi de financement de la Sécurité sociale adoptée : les principales mesures retraite » (mise à jour du 23 septembre 2026) ;
  // CNAVPL (seuil du cumul 2027, voir PL_S15) ; MoneyVox/AFP du 3 juillet 2026 (Conférence Travail, Emploi, Retraites). Consultés en décembre 2026.
  source: "Service-public.gouv.fr (A18825) ; Assurance retraite (23 septembre 2026) ; CNAVPL ; MoneyVox/AFP (3 juillet 2026) ; consultés en décembre 2026",
  dateMaj: "6 décembre 2026",
  loi: "loi n° 2025-1403 du 30 décembre 2025",
  pass2026: 48060, // € — PASS 2026
  seuilCumul2027: 7000, // € par an : seuil indiqué par la CNAVPL « pour 2027 », à fixer par décret
  // [génération, âge légal, trimestres, avant la suspension] — retraites à effet du 1er septembre 2026
  ages: [
    ["1964", "62 ans 9 mois", "170", "63 ans, 171 trimestres"],
    ["1965 (1er janvier au 31 mars)", "62 ans 9 mois", "170", "63 ans 3 mois, 172 trimestres"],
    ["1965 (1er avril au 31 décembre)", "63 ans", "171", "63 ans 3 mois, 172 trimestres"],
    ["1966", "63 ans 3 mois", "172", "63 ans 6 mois, 172 trimestres"],
    ["1967", "63 ans 6 mois", "172", "63 ans 9 mois, 172 trimestres"],
    ["1968", "63 ans 9 mois", "172", "64 ans, 172 trimestres"],
    ["1969 et suivantes", "64 ans", "172", "64 ans, 172 trimestres"],
  ],
};
export const PL_S30 = {
  // Simulateur pédagogique. Taux de remplacement : seule valeur sourcée disponible dans les blocs existants = cas type médecin du COR
  // (PL_S14.corMedecin, rapport de juin 2026, tableau 3.3). Pour toute autre caisse, aucune valeur n'est inventée : saisie libre.
  tauxParCaisse: { CARMF: { basPct: PL_S14.corMedecin.trOuverture, hautPct: PL_S14.corMedecin.trDecote, source: "COR, rapport annuel de juin 2026, tableau 3.3 : cas type de médecin, génération 1960 (taux net à 62 ans et à 67 ans)" } },
  margeTauxLibrePts: 5, // points de part et d'autre du taux saisi librement (hypothèse pédagogique du simulateur)
  ecartRendementPts: 1, // points de part et d'autre du rendement hypothétique choisi par l'utilisateur
  defauts: { revenuNetMensuel: 5000, age: 45, ageDepart: 65, epargneExistante: 0, rendementPct: 3, inflationPct: 2, objectifPct: PL_S14.exemple.objectifMaintienPct, dureeRetraiteAns: PL_S14.exemple.dureeRetraiteAns }, // valeurs d'exemple pédagogiques, ni prévisions ni recommandations
  source: "COR (rapport de juin 2026) ; hypothèses de saisie propres au simulateur, à modifier par l'utilisateur ; consulté en décembre 2026",
};
export const PL_S31 = {
  // CAVAMAC (cavamac.fr) : pages « Mes cotisations RBL », « Taux de cotisations RCO-RID 2026 », « Conditions de départ »,
  // « Le calcul de ma pension » et statistiques 2025 ; PASS 2026 : arrêté du 22 décembre 2025. Consultés le 7 décembre 2026.
  annee: 2026,
  source: "CAVAMAC (cavamac.fr) : cotisations RBL, taux RCO-RID 2026, conditions de départ, calcul de la pension, statistiques 2025 ; consultés en décembre 2026",
  pass2026: 48060, // € — PASS 2026
  rbl: { taux1: 8.73, taux2: 1.87, multiplePassMax: 5, pointsT1: 557, pointsT2: 25, pointsMax: 582, minorationParTrimestre: 1.25 }, // % ; PASS ; points/an ; % par trimestre manquant
  rco: { tauxEffectif: 7.66, tauxBase: 6.3, tauxAppel: 121.6, plafondAssiette: 625777, ageTauxPlein: 67, majorationParAnPct: 5, majorationMaxPct: 25, ageMajorationMax: 72 }, // plafond 2026 en €
  rid: { tauxEffectif: 0.57 }, // % des commissions
  stats: { exercice: 2025, agentsCotisants: 12452, allocatairesDroitsPropres: 18814, revenuMoyenDeclare: 115443, anneeRevenu: 2024, ageMoyenDepart: "64 ans et 10 mois" },
  exempleCommissions: 100000, // € — montant illustratif de commissions annuelles (hypothèse pédagogique)
};
export const PL_S33 = {
  // Code général des impôts, art. 150-0 B ter (report d'imposition de la plus-value d'apport de titres à une société contrôlée) ;
  // BOFIP BOI-RPPM-PVBMI-30-10-60-20 (délai de trois ans, cas de réinvestissement du I-2°) ; loi n° 2026-103 du 19 février 2026 de finances
  // pour 2026, art. 11 (aménagement des modalités de réinvestissement du 2° du I) ; Urssaf (dividendes du gérant majoritaire : voir PL_S16).
  // Les seuils et durées de remploi modifiés en 2026 ne sont volontairement pas chiffrés : les sources consultées ne concordent pas
  // et le texte en vigueur se vérifie sur legifrance.gouv.fr. Consultés le 7 décembre 2026.
  source: "CGI, art. 150-0 B ter (legifrance.gouv.fr) ; BOFIP BOI-RPPM-PVBMI-30-10-60-20 (bofip.impots.gouv.fr) ; loi n° 2026-103 du 19 février 2026 de finances pour 2026, art. 11 ; consultés en décembre 2026",
  article: "150-0 B ter",
  loiFinances2026: { ref: "loi n° 2026-103 du 19 février 2026", article: "11" },
  delaiEvenementAns: 3, // années, décomptées de date à date à partir de l'apport (BOFIP, I-2° de l'art. 150-0 B ter)
};
export const PL_S32 = {
  // Textes consultés sur legifrance.gouv.fr, conseil-national.medecin.fr et ordre-chirurgiens-dentistes.fr (décembre 2026).
  // Aucune donnée chiffrée : page qualitative. Les références juridiques ci-dessous sont celles dont l'existence et l'objet ont été vérifiés.
  annee: 2026,
  source: "Légifrance (code de commerce, code de la santé publique, décret n° 91-1197) ; Conseil national de l'Ordre des médecins ; Ordre national des chirurgiens-dentistes (consultés en décembre 2026)",
  dateMaj: "7 décembre 2026",
  textes: {
    snc: "article L221-1 du code de commerce", // associés de SNC : qualité de commerçant, responsabilité indéfinie et solidaire
    medecins: "article R4127-19 du code de la santé publique", // la médecine ne doit pas être pratiquée comme un commerce
    dentistes: "article R4127-215 du code de la santé publique", // la profession de chirurgien-dentiste ne doit pas être pratiquée comme un commerce
    avocats: "article 111 du décret n° 91-1197 du 27 novembre 1991", // incompatibilités de la profession d'avocat avec l'activité commerciale
  },
};
export const PL_S34 = {
  // Code général des impôts, art. 199 undecies B (réduction d'impôt pour investissements productifs outre-mer, « Girardin industriel »),
  // art. 200-0 A (plafonnement global des avantages fiscaux) ; BOFIP (BOI-BIC-RICI-20-10, BOI-IR-LIQ-20-20-10, BOI-SJ-AGR-40) ;
  // economie.gouv.fr (plafonnement global). Consultés le 7 décembre 2026.
  // Aucun montant de plafond, seuil d'agrément ni taux de « rentabilité fiscale » n'est chiffré : les sources consultées sont en partie
  // anciennes ou commerciales, et le texte en vigueur se vérifie sur legifrance.gouv.fr et bofip.impots.gouv.fr.
  source: "CGI, art. 199 undecies B et 200-0 A (legifrance.gouv.fr) ; BOFIP (bofip.impots.gouv.fr) ; economie.gouv.fr ; consultés en décembre 2026",
  dateMaj: "7 décembre 2026",
  articleDispositif: "199 undecies B",
  articlePlafonnement: "200-0 A",
};
