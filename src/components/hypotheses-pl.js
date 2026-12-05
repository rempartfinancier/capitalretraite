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

export const PL_S01 = {};
export const PL_S02 = {};
export const PL_S03 = {};
export const PL_S04 = {};
export const PL_S05 = {};
export const PL_S06 = {};
export const PL_S07 = {};
export const PL_S08 = {};
export const PL_S09 = {};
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
