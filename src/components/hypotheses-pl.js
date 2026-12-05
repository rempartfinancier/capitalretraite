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
export const PL_S04 = {};
export const PL_S05 = {};
export const PL_S06 = {};
export const PL_S07 = {};
export const PL_S08 = {};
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
export const PL_S10 = {};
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
export const PL_S12 = {};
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
export const PL_S15 = {};
export const PL_S16 = {
  // Part des dividendes soumise à cotisations sociales pour le gérant majoritaire (SARL, SELARL) ou
  // l'associé unique d'EURL, travailleur indépendant : fraction supérieure à 10 % du capital social
  // (augmenté des primes d'émission et des sommes en compte courant d'associé), art. L. 131-6 CSS.
  seuilDividendesCotisationsPct: 10, // % du capital social
  // Madelin : fermé aux nouvelles souscriptions depuis le 1er octobre 2020 (loi PACTE).
  madelinFermetureDate: "1er octobre 2020",
  source: "Urssaf, notice déclaration de revenus des indépendants 2026 ; service-public.fr, fiches F38152 et F36240 (consultés en décembre 2026)",
};
export const PL_S17 = {};
export const PL_S18 = {};
export const PL_S19 = {};
export const PL_S20 = {};
export const PL_S21 = {};
export const PL_S22 = {};
export const PL_S23 = {};
export const PL_S24 = {};
