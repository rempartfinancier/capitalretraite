// Chiffres de l'espace « Salariés » — UN BLOC PAR SESSION.
//
// Règle : aucun chiffre en dur dans un composant. Chaque session de rédaction n'écrit
// QUE dans son bloc SAL_Snn (n° de session de docs/plan-salaries.md), ce qui évite tout
// conflit de fusion. Un chiffre déjà présent dans hypotheses.js (PASS, plafonds PER,
// fiscalité, AGIRC_ARRCO…), dans hypotheses-pl.js ou dans hypotheses-ind.js (quand il est
// commun : ex. barème de rachat, règles du cumul) s'importe, il ne se recopie pas ici.
//
// Pour chaque valeur : une unité en commentaire, la source officielle, sa date de
// consultation. Un chiffre non sourcé ne se publie pas : il va dans docs/a-verifier-sal-<n>.md
// (jamais de « À VÉRIFIER » dans une donnée rendue : le test de conformité l'interdit).
//
// Exemple de bloc rempli :
//   export const SAL_S01 = {
//     source: "Agirc-Arrco, barème 2026 (consulté en <mois> 2026)",
//     valeurPoint: 0, // € — à remplacer par la valeur sourcée
//   };
//
// Convention de modification : n'éditer QUE son propre bloc. Les blocs sont volontairement
// vides au départ ; ne pas les supprimer, ne pas les réordonner.

export const SAL_S01 = {
  anneeReference: 2026, // année des paramètres Agirc-Arrco et du PASS utilisés (voir AGIRC_ARRCO dans hypotheses.js)
  salairesIllustration: [45000, 80000, 120000], // salaires bruts annuels d'illustration (€) — composites pédagogiques, sans lien avec un cas réel
  dureeCarriereAnnees: 43, // années de cotisation de l'illustration (172 trimestres), reprise de AGIRC_ARRCO_EXEMPLES.dureeCarriereAnnees
  source: "Agirc-Arrco, circulaire 2025-16-SG-DRJ et communiqué du 14 octobre 2026 ; service-public.gouv.fr, fiches F15396 et F21552 (consultées en décembre 2026) ; hypothèses d'illustration pédagogique",
};
export const SAL_S02 = {
  // Exemples purement illustratifs (composites pédagogiques, sans lien avec un cas réel) :
  // salaires bruts annuels constants, en euros de 2026, paramètres de 2026 figés sur toute la carrière.
  salaireExemple: 30000, // € brut annuel du salarié non-cadre de l'exemple (inférieur au PASS)
  salairesGrille: [24000, 30000, 36000], // € bruts annuels comparés (tous inférieurs au PASS)
  primeExempleAnnuelle: 3000, // € de prime annuelle soumise à cotisations, ajoutée au salaire de l'exemple
  anneesCarriereExemple: 43, // années de carrière à salaire constant (172 trimestres, durée requise)
  maj: "décembre 2026",
  source:
    "Hypothèses d'illustration pédagogique (décembre 2026). Paramètres : AGIRC_ARRCO et REGIME_GENERAL de hypotheses.js (Agirc-Arrco, circulaire 2025-16-SG-DRJ et communiqué du 14 octobre 2026 ; Code de la sécurité sociale ; Assurance retraite)",
};
export const SAL_S03 = {
  // Exemples purement illustratifs (composites pédagogiques, sans lien avec un cas réel) :
  // salaires bruts constants en euros de 2026, paramètres de 2026 figés sur toute la carrière.
  smicHoraire2026: 12.02, // € brut au 1er janvier 2026 (décret n° 2025-1228) — cohérent avec hypotheses-ind.js
  heuresAnnuellesTempsPlein: 1820, // heures par an à temps plein (35 h × 52 semaines ; 151,67 h × 12 mois)
  quotitesTableau: [80, 50, 30, 20], // quotités de temps de travail illustrées (% d'un temps complet), rémunérées au Smic horaire
  salaireTempsPleinExemple: 30000, // € brut annuel à temps complet de l'exemple (inférieur au PASS)
  quotiteExemple: 50, // % d'un temps complet pendant la période de temps partiel de l'exemple
  anneesCarriereExemple: 43, // années de carrière de l'exemple (172 trimestres)
  anneesTempsPartielExemple: 10, // dont années à temps partiel dans l'exemple B
  anneesInterruptionExemple: 3, // années sans aucun trimestre validé dans l'exemple C (12 trimestres manquants)
  maj: "décembre 2026",
  source:
    "Hypothèses d'illustration pédagogique (décembre 2026). Paramètres : AGIRC_ARRCO, REGIME_GENERAL et ESTIMATION_PENSION_NOV2026 de hypotheses.js (Agirc-Arrco, circulaire 2025-16-SG-DRJ ; Code de la sécurité sociale ; Assurance retraite) ; Smic horaire : décret n° 2025-1228 ; validation d'un trimestre : 150 heures de Smic (lassuranceretraite.fr, consulté en décembre 2026)",
};
export const SAL_S04 = {
  // Session 4 — salarié proche de la retraite. Repère de calendrier du plan : « moins de cinq ans du départ ».
  horizonAnnees: 5, // années avant le départ envisagé (cadrage éditorial du guide, pas une règle légale)
  maj: "décembre 2026",
  source:
    "service-public.gouv.fr, fiches F14043, F32743, F12842, F31622 ; lassuranceretraite.fr ; info-retraite.fr (consultés en décembre 2026) ; paramètres lus dans hypotheses.js",
};
export const SAL_S05 = {
  // Session 5 — CDD, intérim, multi-employeurs. Règles : Assurance retraite (lassuranceretraite.fr, « chômage et retraite »),
  // Unedic (trimestres et points de retraite), service-public.gouv.fr (fiche F2885, plan d'épargne entreprise),
  // Légifrance (code du travail, art. L. 3332-4) — consultés en décembre 2026.
  smicHoraire2026: 12.02, // € brut de l'heure, Smic au 1er janvier 2026 (base de calcul du seuil de validation d'un trimestre)
  joursChomageParTrimestre: 50, // jours de chômage indemnisé pour valider un trimestre
  ancienneteMaxMoisPee: 3, // ancienneté maximale exigible pour accéder au PEE ouvert à tous les salariés (mois)
  // Exemples purement illustratifs (composites pédagogiques, sans lien avec un cas réel) : salaires bruts soumis à cotisations.
  missionsAnneeExemple: [3200, 2800, 3000], // € bruts de trois CDD ou missions dans l'année
  contratCourtExemple: [1500, 1200], // € bruts de deux contrats très courts dans l'année
  deuxEmployeursExemple: [6000, 4500], // € bruts versés la même année par deux employeurs simultanés
  joursChomageExemple: 120, // jours de chômage indemnisé de l'exemple
  maj: "décembre 2026",
  source:
    "Assurance retraite (lassuranceretraite.fr) ; Unedic ; service-public.gouv.fr (F2885) ; code du travail (art. L. 3332-4) ; Smic au 1er janvier 2026 ; exemples = hypothèses d'illustration pédagogique (décembre 2026)",
};
export const SAL_S06 = {
  // Session 6 — cadre dirigeant. Exemples purement illustratifs (composites pédagogiques, sans lien avec un cas réel) :
  // salaire brut annuel constant en euros de 2026, paramètres de 2026 figés sur toute la carrière, sans revalorisation.
  anneeReference: 2026, // année des paramètres Agirc-Arrco et du PASS (lus dans AGIRC_ARRCO de hypotheses.js)
  salairesIllustration: [100000, 200000, 400000], // € bruts annuels comparés (le dernier dépasse 8 PASS)
  dureeCarriereAnnees: 43, // années de cotisation de l'exemple (172 trimestres)
  articleCadreDirigeant: "L3111-2", // Code du travail, définition du cadre dirigeant
  dateFermetureArticle39: "3 juillet 2019", // ordonnance n° 2019-697 : fermeture des régimes à prestations définies aux nouveaux adhérents
  dateLimiteArticle83: "1er octobre 2020", // contrats article 83 souscrits avant cette date (PER obligatoire ensuite)
  maj: "décembre 2026",
  source:
    "Code du travail art. L3111-2 ; Code de la sécurité sociale art. L137-11 ; ordonnance n° 2019-697 du 3 juillet 2019 ; Agirc-Arrco, circulaire 2025-16-SG-DRJ ; service-public.gouv.fr, fiches F15396 et F21552 (consultées en décembre 2026) ; exemples = hypothèses d'illustration pédagogique",
};
export const SAL_S07 = {
  // Session 7 — article 83 / PER obligatoire. Exemple purement illustratif (composite pédagogique,
  // sans lien avec un cas réel ; aucun rendement supposé : simple somme des cotisations).
  cotisationSalarieAnnuelle: 600, // € par an, part salariale prélevée sur le bulletin de paie (hypothèse)
  cotisationEmployeurAnnuelle: 1200, // € par an, part patronale (hypothèse)
  dureeAnnees: 20, // années de cotisation de l'exemple (hypothèse)
  encoursExemple: 40000, // € d'encours pour l'illustration des frais (hypothèse)
  fraisGestionAnnuelsPct: 0.8, // % d'encours par an : hypothèse d'illustration, non une référence de marché
  anneeFermetureNouveauxContrats: 2020, // 1er octobre 2020 : fin de commercialisation des nouveaux contrats article 83
  maj: "décembre 2026",
  source:
    "Service-public.gouv.fr, fiche F36526 ; code monétaire et financier, art. L. 224-1 et s. (PER) ; CGI, art. 83 ; loi n° 2019-486 du 22 mai 2019 (PACTE) et ordonnance n° 2019-766 du 24 juillet 2019 ; DREES, fiche 28 du panorama « Les retraités et les retraites » (consultés en décembre 2026)",
};
export const SAL_S08 = {
  // Sources : Service-public.gouv.fr (fiches F14043, F15396, F21552), Assurance retraite (lassuranceretraite.fr),
  // Agirc-Arrco (agirc-arrco.fr), Code de la sécurité sociale (art. L351-1, R351-29). Consultées en décembre 2026.
  nombreMeilleuresAnnees: 25, // années de salaire retenues pour le salaire annuel moyen (régime général)
  nombreMaxTrimestresParAn: 4, // trimestres validables au plus sur une année civile
  heuresSmicParTrimestre: 150, // heures de Smic brut à rémunérer pour valider un trimestre (sur la base de 2026, Smic horaire en vigueur)
  dureeAssuranceTrimestres: 172, // durée d'assurance requise pour le taux plein, générations les plus récentes (trimestres)
  dureeCarriereAnnees: 43, // 172 trimestres ÷ 4 (années)
  fusionAgircArrco: 2019, // année de la fusion de l'Agirc et de l'Arrco (1er janvier)
  anneeTrancheCAvant: 2016, // les points de tranche C acquis avant 2016 relèvent de règles propres
  coefficientSolidariteMinoration: 10, // minoration temporaire de la pension complémentaire (%)
  coefficientSolidariteDureeAnnees: 3, // durée de la minoration, sauf exonération (années)
  coefficientMajorant: [10, 20, 30], // majoration pour 1, 2 ou 3 ans de report après la date du taux plein (%)
  // Exemple purement illustratif (composite pédagogique, sans lien avec un cas réel) :
  exempleSalaireAnnuelMoyen: 30000, // salaire annuel moyen brut, inférieur au PASS (€)
  exempleSalaireComplementaire: 30000, // salaire brut annuel, entièrement en tranche 1, constant en euros de 2026 (€)
  exempleTrimestresValides: 150, // trimestres validés dans l'exemple de proratisation
  consultees: "décembre 2026",
  source:
    "Service-public.gouv.fr (fiches F14043, F15396, F21552) ; Assurance retraite (lassuranceretraite.fr) ; Agirc-Arrco (agirc-arrco.fr) ; Code de la sécurité sociale (art. L351-1 et R351-29) ; exemples = hypothèses d'illustration pédagogique (décembre 2026)",
};
export const SAL_S09 = {
  // Session 9 — PER individuel du salarié. Exemples purement illustratifs (hypothèses affichées
  // dans la page ; pas une projection). Plafonds, frais de transfert et fourchettes de frais :
  // lus dans hypotheses.js (PER_PLAFOND, V3_PER_TRANSFERT, FRAIS_TYPES).
  maj: "décembre 2026",
  versementExemple: 5000, // € versés dans l'année (exemple de déduction)
  tmiExemple: 30, // % tranche marginale d'imposition de l'exemple
  encoursExemple: 40000, // € d'encours du PER pour l'exemple de frais annuels
  source:
    "CGI art. 163 quatervicies ; CMF art. L. 224-1 et s. ; service-public.gouv.fr, fiches F34982 et F14709 (consultées en décembre 2026)",
};
export const SAL_S10 = {
  // Plafonds d'abondement de l'employeur, en % du PASS de l'année (code du travail, art. L. 3332-11 et
  // R. 3332-8 pour le PEE ; art. L. 3334-... pour le PER collectif) — economie.gouv.fr « Salariés : tout ce
  // que vous devez savoir sur l'épargne salariale » et fiche Service-public F2885, consultés en décembre 2026.
  abondementPeePctPass: 8, // % du PASS par bénéficiaire et par an (PEE)
  abondementPerCollectifPctPass: 16, // % du PASS par bénéficiaire et par an (PER collectif)
  abondementMultipleMaxPct: 300, // l'abondement ne peut dépasser 300 % du versement du salarié
  // Plafonds de la participation et de l'intéressement distribués à un salarié (code du travail,
  // art. L. 3314-8 et L. 3324-12) — economie.gouv.fr, consulté en décembre 2026.
  plafondIndividuelParticipationPctPass: 75, // % du PASS par salarié et par an
  plafondIndividuelInteressementPctPass: 75, // % du PASS par salarié et par an
  plafondGlobalInteressementPctSalaires: 20, // % des salaires bruts versés (enveloppe de l'entreprise)
  // Versements volontaires du salarié sur le PEE (code du travail, art. L. 3332-10).
  versementVolontairePctRemuneration: 25, // % de la rémunération annuelle brute
  // Exemple illustratif (hypothèses affichées dans le guide, composite sans lien avec un cas réel).
  exemple: { versementAnnuel: 1500, abondementTauxPct: 100 },
  maj: "décembre 2026",
  source: "economie.gouv.fr (épargne salariale), service-public.gouv.fr (F2885, F10260, F31622, F34982), code du travail ; PASS 2026 : arrêté du 22 décembre 2025",
};
export const SAL_S11 = {
  // Session 11 — Déduction fiscale des versements retraite du salarié. Paramètres légaux (10 %, plancher,
  // plafond, reports, âge) lus dans PER_PLAFOND (hypotheses.js). Exemples purement illustratifs
  // (composites pédagogiques, sans lien avec un cas réel ; hypothèses affichées dans la page).
  maj: "décembre 2026",
  versementExemple: 5000, // € versés dans l'année
  tmiComparees: [11, 30, 41], // % tranches marginales d'imposition comparées (lues dans FISCALITE.tmiOptions)
  salaireExemple: 60000, // € de revenu d'activité net de frais de l'année précédente (exemple de calcul du plafond)
  cotisationObligatoireExemple: 1500, // € de cotisations d'un régime d'entreprise obligatoire (exemple de plafond consommé)
  abondementExemple: 1000, // € d'abondement de l'employeur sur un PER collectif (exemple de plafond consommé)
  source:
    "CGI art. 163 quatervicies ; BOFiP BOI-IR-BASE-20-50-20 ; service-public.gouv.fr, fiches F34982 et F14709 (consultées en décembre 2026) ; PASS : arrêté du 22 décembre 2025 ; exemples = hypothèses d'illustration pédagogique",
};
export const SAL_S12 = {
  // Session 12 — rachat d'années d'études et d'années incomplètes (versement pour la retraite). Règles : service-public.gouv.fr,
  // fiche F32743 ; lassuranceretraite.fr, rubrique « Racheter des trimestres » ; BOFiP BOI-IR-BASE-20-60-10 — consultés en décembre 2026.
  // Plafonds et âges lus dans V4_RACHAT_TRIMESTRES et REGIME_GENERAL (hypotheses.js). Ce bloc ne porte que l'exemple illustratif.
  trimestresExemple: 4, // trimestres rachetés dans l'exemple (une année d'études supérieures)
  devisFictifExemple: 20000, // € : montant FICTIF d'un devis ; le prix réel vient du simulateur officiel de l'Assurance retraite
  tmiExemple: 30, // % : tranche marginale d'imposition de l'exemple
  pensionMensuelleExemple: 1800, // € : pension mensuelle brute de l'exemple, avant décote (hypothèse)
  dureePerceptionExempleAns: 20, // années de perception de la pension retenues (hypothèse de calcul, non une espérance de vie)
  maj: "décembre 2026",
  source:
    "service-public.gouv.fr (F32743) ; lassuranceretraite.fr (Racheter des trimestres) ; BOFiP BOI-IR-BASE-20-60-10 ; exemple = hypothèses d'illustration pédagogique (décembre 2026), aucun tarif réel",
};
export const SAL_S13 = {
  // Session 13 — âge de départ, carrière longue, surcote et décote. Les âges, durées et taux du régime général
  // sont lus dans hypotheses.js (RETRAITE_PROGRESSIVE_CUMUL, V3_REG_CARRIERE_LONGUE, REGIME_GENERAL, V5_LOI).
  // Coefficients de solidarité Agirc-Arrco (agirc-arrco.fr, « Coefficient de solidarité », consulté en décembre 2026).
  coefSolidariteTauxPct: 10, // % de minoration temporaire de la retraite complémentaire
  coefSolidariteDureeAnnees: 3, // durée maximale de la minoration (années), sauf report du départ d'au moins un an
  coefMajorantsPct: [10, 20, 30], // % de majoration pour un report de 1, 2 ou 3 ans, versée pendant un an
  // Exemple purement illustratif (composite pédagogique, sans lien avec un cas réel) : pension de base mensuelle de l'exemple
  // lue dans ILLUSTRATIF.pensionMensuelleIllustrative ; nombre de trimestres manquants ou excédentaires de l'exemple :
  trimestresExemple: 4,
  maj: "décembre 2026",
  source:
    "service-public.gouv.fr, fiches F14043 (âge légal), F13845 (carrière longue), F21552 et F15396 (Agirc-Arrco) ; Légifrance, loi n° 2025-1403 du 30 décembre 2025, art. 105 ; circulaire Cnav n° 2026-29 du 4 septembre 2026 ; Code de la sécurité sociale (décote, surcote) ; agirc-arrco.fr ; exemple = hypothèse d'illustration pédagogique (décembre 2026)",
};
export const SAL_S14 = {
  // Exemples purement illustratifs (composites pédagogiques, sans lien avec un cas réel), montants bruts.
  // Les règles (âge, trimestres, quotité, seuils) sont lues dans RETRAITE_PROGRESSIVE_CUMUL (hypotheses.js).
  progressive: {
    quotite: 60, // % d'un temps complet (entre 40 % et 80 %)
    salaireTempsPleinMensuel: 3500, // € bruts mensuels à temps complet (hypothèse)
    pensionEntiereMensuelle: 1900, // € : pension entière estimée (base + complémentaire), donnée posée
  },
  cumul2027: {
    pensionAnnuelle: 20400, // € bruts par an (1 700 € par mois), donnée posée
    revenuActiviteAnnuel: 12000, // € bruts par an, salaire de reprise (hypothèse)
  },
  maj: "décembre 2026",
  source: "service-public.gouv.fr, fiches F12842 (retraite progressive du salarié) et F13243 (cumul emploi-retraite, vérifiée le 12 novembre 2026) ; lassuranceretraite.fr ; exemples d'illustration pédagogique (consultés en décembre 2026)",
};
export const SAL_S15 = {
  // Session 15 — assurance-vie, SCPI, LMNP. Exemples purement illustratifs (composites pédagogiques,
  // sans lien avec un cas réel, sans projection). Les règles fiscales sont lues dans hypotheses.js
  // (FISCALITE, AV_RACHAT, IMMO, V3_REG_LOCATIFS) et ne sont pas recopiées ici.
  maj: "décembre 2026",
  avRachatExemple: { valeurContrat: 60000, primes: 45000, rachat: 20000 }, // € : rachat partiel d'un contrat de plus de 8 ans, primes versées après le 27/09/2017, inférieures à 150 000 €
  scpiExemple: { versement: 20000, fraisSouscriptionPct: 10 }, // € versés et % de frais de souscription (hypothèse située dans la fourchette de l'AMF)
  scpiBaissePrixPartPct: 15, // % de baisse du prix de part retenue pour le scénario défavorable de l'exemple
  lmnpExemple: { recettesAnnuelles: 9000, tmiPct: 30 }, // € de loyers meublés encaissés par an et TMI de l'exemple (%)
  source:
    "service-public.gouv.fr (fiches F22414 assurance-vie, F32744 location meublée, F2329 prélèvements sociaux, consultées en décembre 2026) ; BOFiP (BOI-RPPM-RCM-20-10-20-50 ; BOI-BIC-CHAMP-40-20) ; AMF, guide « Investir dans une SCPI » ; ASPIM (communiqués 2026) ; hypothèses d'illustration pédagogique",
};
export const SAL_S16 = {
  // Session 16 — calendrier de préparation de la retraite du salarié. Exemple purement illustratif (arithmétique simple,
  // sans rendement, sans projection, sans lien avec un cas réel). Les règles (rachat, plafond PER, âge légal, décote)
  // sont lues dans hypotheses.js (V4_RACHAT_TRIMESTRES, PER_PLAFOND, REGIME_GENERAL, V5_LOI) et ne sont pas recopiées ici.
  maj: "décembre 2026",
  versementMensuelExemple: 200, // € versés chaque mois dans l'exemple (hypothèse)
  horizonsAnnees: [25, 15, 10, 5], // années restantes avant le départ comparées (correspondant à environ 40, 50, 55 et 60 ans pour un départ vers 65 ans)
  agesRepere: [40, 45, 50, 55, 58, 60], // âges repères du calendrier
  source:
    "service-public.gouv.fr (F32743 rachat, F34982 et F14709 PER, F14043 âge légal) ; info-retraite.fr ; lassuranceretraite.fr ; agirc-arrco.fr ; exemple = hypothèse d'illustration pédagogique (consultés en décembre 2026)",
};
export const SAL_S17 = {
  // Session 17 — réformes et actualités. Faits datés ; aucune prévision. Âge légal, gel, valeur du point Agirc-Arrco,
  // chiffres du COR et date du PER sont lus dans hypotheses.js (V5_LOI, AGIRC_ARRCO, V5_COR, V5_FRANCE) et non recopiés.
  loi2023: { date: "14 avril 2023", objet: "relèvement progressif de l'âge légal à 64 ans" }, // Légifrance, consulté en décembre 2026
  lfss2026: { numero: "2025-1403", date: "30 décembre 2025", article: 105 }, // Légifrance, consulté en décembre 2026
  partageValeur: { numero: "2023-1107", date: "29 novembre 2023" }, // loi sur le partage de la valeur au sein de l'entreprise, Légifrance
  agircArrcoRevalorisationDecidee: "14 octobre 2026", // réunion des partenaires sociaux, agirc-arrco.fr
  corRapportPublication: "11 juin 2026", // COR, rapport annuel (cor-retraites.fr)
  maj: "décembre 2026",
  source:
    "Légifrance (loi du 14 avril 2023 ; loi n° 2025-1403 du 30 décembre 2025, art. 105 ; loi n° 2023-1107 du 29 novembre 2023) ; service-public.gouv.fr (fiche F14043) ; agirc-arrco.fr ; cor-retraites.fr (rapport annuel de juin 2026) ; consultés en décembre 2026",
};
export const SAL_S18 = {
  // Session 18 — pension moyenne et taux de remplacement du salarié du privé. Sources (consultées en décembre 2026) :
  // DREES, « Les retraités et les retraites » (éd. 2026), fiches 5 et 6 (pension brute mensuelle de droit direct, fin 2024) ;
  // COR, rapport annuel de juin 2026, tableau 3.3 (cas types, génération 1964, scénario de référence, taux de remplacement NET).
  // Valeurs reprises du bloc IND_S18 (hypotheses-ind.js), même source primaire.
  maj: "décembre 2026",
  anneeDonnees: 2024, // fin 2024 : année de référence des pensions DREES
  pensionTousRetraites: 1750, // € brut/mois — tous retraités de droit direct, tous régimes (DREES, fin 2024)
  pensionRegimeGeneral: 1610, // € brut/mois — retraités du régime général à titre principal
  pensionRegimeGeneralFemmes: 1200, // € brut/mois
  pensionRegimeGeneralHommes: 2120, // € brut/mois
  pensionRegimeGeneralCarriereComplete: 2020, // € brut/mois — carrière complète, régime général à titre principal
  pensionTousCarriereComplete: 2100, // € brut/mois — tous retraités à carrière complète
  corGeneration: 1964, // génération du cas type COR
  corAgeLegal: "62 ans et 9 mois", // âge d'ouverture des droits du cas type (62,75 ans)
  corNonCadre: 75.2, // % — cas type n° 2, non-cadre du privé, départ à l'âge d'ouverture des droits
  corCadre: 51.9, // % — cas type n° 1, cadre du privé, départ à l'âge d'ouverture des droits
  source:
    "DREES, Les retraités et les retraites (éd. 2026) ; COR, rapport annuel de juin 2026 (tableau 3.3) ; INSEE ; Service-public (consultés en décembre 2026)",
};
export const SAL_S19 = {
  // Session 19 — page d'offre : aucun tarif ni délai (voir docs/offre-a-completer.md).
  maj: "décembre 2026",
  premierEchangeMinutes: 15, // durée du premier échange sans engagement, reprise de la page d'offre indépendants
  source: "Info-retraite, Assurance retraite, Agirc-Arrco (consultés en décembre 2026) ; ORIAS",
};
export const SAL_S20 = {
  // Session 20 — page d'offre : audit de contrats retraite. Aucun chiffre, tarif ni délai publié (voir docs/offre-a-completer.md).
  maj: "décembre 2026",
  dateConsultation: "décembre 2026",
  source: "service-public.gouv.fr, fiche F34982 ; Légifrance, Code monétaire et financier, art. L. 224-6 ; ORIAS (consultés en décembre 2026)",
};
export const SAL_S21 = {
  // Session 21 — page d'offre : préparation du départ. Aucun chiffre, tarif ni délai publié (voir docs/offre-a-completer.md).
  maj: "décembre 2026",
  dateConsultation: "décembre 2026",
  source: "service-public.gouv.fr, fiche F34982 ; Assurance retraite ; Agirc-Arrco ; ORIAS (consultés en décembre 2026)",
};
export const SAL_S22 = {
  // Session 22 — comparatif PER individuel / PER collectif / PER obligatoire (article 83). Exemple purement
  // illustratif (arithmétique simple, sans rendement, sans lien avec un cas réel). Plafonds de déduction, frais de
  // transfert et plafond d'abondement sont lus dans hypotheses.js (PER_PLAFOND, V3_PER_TRANSFERT) et SAL_S10.
  maj: "décembre 2026",
  dateConsultation: "décembre 2026",
  versementExemple: 3000, // € versés dans l'année sur un PER individuel (hypothèse)
  tmiExemplePct: 30, // % tranche marginale d'imposition de l'exemple (hypothèse)
  nombreCompartiments: 3, // compartiments d'un PER : versements volontaires, épargne salariale, cotisations obligatoires
  source:
    "service-public.gouv.fr, fiches F34982 et F36526 ; CMF, art. L. 224-1 et s. ; CGI, art. 163 quatervicies ; code du travail (épargne salariale) ; economie.gouv.fr (consultés en décembre 2026) ; exemple = hypothèse d'illustration pédagogique",
};
export const SAL_S23 = {
  // Session 23 — comparatif des enveloppes. Exemple purement illustratif (arithmétique simple, sans rendement,
  // sans projection, sans lien avec un cas réel). Les règles fiscales sont lues dans hypotheses.js
  // (FISCALITE, PER_PLAFOND, AV_RACHAT, IMMO, ENVELOPPES_NOV2026) et dans SAL_S10 (épargne salariale).
  maj: "décembre 2026",
  dateConsultation: "décembre 2026",
  versementExemple: 3000, // € versés dans l'année sur un PER (hypothèse)
  tmiEntreeExemple: 30, // % tranche marginale d'imposition l'année du versement (hypothèse)
  tmiSortieExemple: 11, // % tranche marginale d'imposition à la sortie en capital (hypothèse)
  source:
    "service-public.gouv.fr (fiches F34982 PER, F22414 assurance-vie, F2329 prélèvements sociaux, F32744 location meublée, consultées en décembre 2026) ; BOFiP (BOI-IR-BASE-20-50-20, BOI-RPPM-RCM-20-10-20-50) ; Code monétaire et financier, art. L. 221-30 et s. (PEA) ; AMF, guide « Investir dans une SCPI » ; ASPIM (communiqués 2026) ; hypothèses d'illustration pédagogique",
};
export const SAL_S24 = {
  // Session 24 — simulateur pédagogique « écart de retraite d'un salarié du privé ». Aucun taux de remplacement n'est inventé :
  // la pension est ESTIMÉE par les formules du régime général et de l'Agirc-Arrco (paramètres 2026, salaire constant en euros de 2026,
  // départ supposé au taux plein, sans décote ni surcote), à partir des paramètres ci-dessous et de AGIRC_ARRCO (hypotheses.js).
  // Sources (consultées en décembre 2026) : service-public.gouv.fr (fiches F14043, F15396, F21552) ; Assurance retraite ;
  // Agirc-Arrco (circulaire 2025-16-SG-DRJ, communiqué du 14 octobre 2026) ; décret n° 2025-1228 (Smic horaire 2026).
  maj: "décembre 2026",
  annee: 2026,
  source: "Service-public (F14043, F15396, F21552) ; Assurance retraite ; Agirc-Arrco ; décret n° 2025-1228 — consultés en décembre 2026 ; hypothèses de saisie pédagogiques",
  parametres: {
    tauxPleinPct: 50, // % du salaire annuel moyen (régime général, taux plein) — CSS art. L351-1
    nombreMeilleuresAnnees: SAL_S08.nombreMeilleuresAnnees, // années de salaire retenues (25)
    dureeRequise: SAL_S08.dureeAssuranceTrimestres, // trimestres, générations récentes (172)
    trimestresMaxAn: SAL_S08.nombreMaxTrimestresParAn, // trimestres validables par an (4)
    smicHoraire: 12.02, // € brut au 1er janvier 2026 (décret n° 2025-1228)
    heuresSmicParTrimestre: SAL_S08.heuresSmicParTrimestre, // 150 heures
    revenuTrimestre: 1803, // € de salaire brut annuel pour valider un trimestre (150 × 12,02 € = 1 803 €)
  },
  // Valeurs d'exemple pédagogiques, modifiables à l'écran : ni prévisions ni recommandations.
  defauts: {
    salaireAnnuel: SAL_S08.exempleSalaireComplementaire, // € brut annuel constant (exemple composite, sans lien avec un cas réel)
    annees: SAL_S08.dureeCarriereAnnees, // années de carrière à ce salaire (43 ans = 172 trimestres)
    age: 45, // ans
    ageDepart: 64, // ans — hypothèse de saisie modifiable, pas une affirmation sur l'âge légal de la génération
    epargneExistante: 0, // €
    rendementPct: 3, // % nominal hypothétique, jamais une prévision
    inflationPct: 2, // %
    objectifPct: 80, // % du salaire brut de référence à maintenir (objectif personnel, pas une norme)
    dureeRetraiteAns: 25, // années de retraite à financer
  },
  margeTauxPts: 5, // points de part et d'autre du taux estimé (hypothèse pédagogique)
  ecartRendementPts: 1, // point de part et d'autre du rendement choisi
};
