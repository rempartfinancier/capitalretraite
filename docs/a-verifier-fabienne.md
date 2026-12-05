# À vérifier — points restants (pour Fabienne)

Généré le 5 décembre 2026 lors du nettoyage de conformité (branche `fix-conformite-contenus`).

Les mentions « À VÉRIFIER » ont été retirées du texte rendu publiquement. Les marqueurs restent dans le code (commentaires `// À VÉRIFIER` de `src/components/hypotheses.js`, `src/lib/simulateur-retraite/hypotheses.ts` et commentaires JSX des pages). Les textes publics parlent désormais d'« ordres de grandeur », d'« hypothèses » et de dates de révision.

Deux sections : A) points inline des pages (chiffre ou affirmation, source actuelle, à confirmer) ; B) blocs de données `hypothèses.js` (clé, source actuelle, pages concernées).

## A. Pages — affirmations signalées à vérifier

Pour chaque point : confirmer sur la source primaire (BOFiP, texte de loi, service-public, notice officielle) puis supprimer le commentaire correspondant.

| Page | Point signalé (texte du marqueur, avec la source actuelle) |
|---|---|
| GuideAvApres8Ans (l.330) | 18,6 % retenu pour la RVTO (Service-Public F2329 : 17,2 % maintenu seulement pour foncier, PV immobilières, AV, PEL, CEL, PEP) ; confirmer pour une rente issue d'AV |
| GuideAvGarantieRepartir (l.120) | plafond distinct de 90 000 € pour certaines rentes (prévoyance décès, incapacité, invalidité) selon des sources secondaires ; périmètre exact à confirmer sur fgap.fr / Code des assurances R423-7 avant de le chiffrer |
| GuideCapitalCompleterPension (l.178) | fourchette DECUMULATION.tauxConversionRente65 (4 à 5,5 % à 65 ans sans réversion) ; le haut de fourchette paraît élevé pour les barèmes français actuels, à confronter à des barèmes d'assureurs. |
| GuideFiscaliteRenteViagere (l.177) | taux des prélèvements sociaux d'une RVTO issue d'une assurance-vie (18,6 % cas général vs 17,2 % assurance-vie) — texte LFSS 2026 art. 12 / CSS L. 136-8 non lu directement ; GuideAvApres8Ans retient 17,2 % pour la même rente. |
| GuideFiscaliteRenteViagere (l.280) | âge retenu pour la fraction imposable d'une rente réversible (BOI-RSA-PENS-30-20 non lu directement) ; une source secondaire évoque l'âge du plus âgé des bénéficiaires. |
| GuideInvestir200000Retraite (l.455) | PS de 18,6 % sur les gains d'un PER assurantiel — position DGFiP rapportée par la presse (13/01/2026), sans instruction BOFiP publiée |
| GuideMajorationEnfants (l.255) | plafond au 1er novembre 2026 non trouvé en source officielle (circulaire Agirc-Arrco inaccessible) ; ≈ 2 400 € si indexé sur la valeur de service du point (+1,4 %). |
| GuideOuvrirAssuranceVieLuxembourgeoise (l.284) | prise en charge de l'acompte de 12,8 %/7,5 % et des PS par les assureurs luxembourgeois (mandat, CGI art. 125 D) ; délai 2778-SD lu sur la notice 2026 |
| GuideOuvrirPerEtapes (l.246) | 30 j PER assurantiel (C. assur. L. 132-5-1) ; 14 j PER compte-titres en cas de démarchage (CMF L. 341-16) — régime de la vente à distance des instruments financiers à confirmer |
| GuideRetraiteProgressiveDemarche (l.427) | effet de la retraite progressive (pension liquidée à titre provisoire) sur la sortie d'un PER (CMF art. L224-1 : « au plus tôt à compter de la date de liquidation de sa pension ou de l'âge légal ») — non tranché par F12842 ; formulation neutre retenue. |
| GuideScpiDemembrementTemporaire (l.170) | déductibilité des intérêts d'un crédit finançant la nue-propriété sur d'autres revenus fonciers |
| GuideScpiDemembrementTemporaire (l.193) | prix d'acquisition retenu après extinction de l'usufruit (doctrine BOFiP RFPI non lue intégralement) |
| GuideScpiFiscalite (l.197) | applicabilité du micro-foncier aux revenus de parts de SCPI seules (BOI-RFPI-DECLA-10 et DECLA-20) ; sources divergentes. |
| GuideSortirPeaRetraite (l.188) | assiette des prélèvements sociaux sur la rente viagère issue d'un PEA (fraction selon l'âge, comme une RVTO ?) et taux applicable — F22449 dit seulement « soumise aux prélèvements sociaux » |
| GuideTransfererAssuranceVie (l.189) | condition d'investissement partiel en UC / euro-croissance du contrat d'arrivée (source secondaire : Linxea 2020 ; à confirmer dans CGI art. 125-0 A, I, 2°) |
| GuideTransfererPer (l.172) | plafond de 1 % pour PERP/Madelin depuis le 24/10/2024 (loi Industrie verte du 23/10/2023), nuls après 10 ans à compter du premier versement ; service-public F34982 mentionne encore « 5 % » avant 10 ans — délai de 4 mois pour les anciens contrats (F34982) |
| GuideVendreResidencePrincipale (l.266) | taux de frais d'acquisition dans l'ancien (droits départementaux relevés dans de nombreux départements depuis 2025) |
| StrategieDecumulation (l.274) | assiette exacte du régime après 70 ans pour le PER assurantiel (Service-Public F34982 : « épargne et gains » soumis après abattement de 30 500 €) vs art. 757 B classique (primes seules). |

### A2. Mentions retirées du texte rendu (le chiffre reste affiché, la mention « À VÉRIFIER » a disparu)

| Page / fichier | Extrait du texte avant nettoyage | À confirmer |
|---|---|---|
| lib/simulateur-retraite/hypotheses.ts | "Ordre de grandeur pédagogique inspiré des publications annuelles du COR (Conseil d'Orientation des Retraites) sur le taux de remplacement net par catégorie — non garanti, dépend du régime, de la carrière et de la génération. À VÉRIFIER sur le dernier rapport … | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| lib/simulateur-retraite/hypotheses.ts | "Fourchette usuelle de conseil patrimonial pour maintenir son niveau de vie à la retraite — hypothèse indicative, à ajuster selon la situation réelle (charges, fiscalité, statut du logement). À VÉRIFIER.", | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| lib/simulateur-retraite/hypotheses.ts | "Fourchette indicative d'un portefeuille diversifié selon le profil de risque (prudent à dynamique) — hypothèse de simulation, pas une performance promise. Les performances passées ne préjugent pas des performances futures. À VÉRIFIER.", | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| lib/simulateur-retraite/hypotheses.ts | source: "espérance de vie à 65 ans, INSEE, données 2023-2024 — À VÉRIFIER", | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisAssuranceVie.jsx | Hypothèses (illustration composite, non une prévision, À VÉRIFIER) : {pct(H.rendementBrutPct)} brut | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisAssuranceVie.jsx | <li><strong>Sources</strong> : textes officiels et publications institutionnelles en fin de page ; ordres de grandeur de rendements et de frais lus dans nos hypothèses de {DATE_NOTATION} (À VÉRIFIER).</li> | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | a: `Ils servent de poche de sécurité, pas de moteur de rendement. Nos hypothèses de ${DATE_NOTATION} situent le rendement de l'ordre de ${plage(fe.min, fe.max)} par an (moyenne de l'ordre de ${pct(fe.moyen)}, À VÉRIFIER, non garanti pour l'avenir). Sur notre g… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | a: `Elles peuvent fournir des revenus potentiels réguliers (taux de distribution de l'ordre de ${plage(sc.min, sc.max)}, À VÉRIFIER, non garantis), mais avec des frais d'entrée élevés de l'ordre de ${plage(FRAIS_TYPES.scpiEntree.min, FRAIS_TYPES.scpiEntree.max… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | <li><strong>Rendement</strong> : de l'ordre de {plage(fe.min, fe.max)} par an, millésime {fe.periode}, À VÉRIFIER ; non garanti pour l'avenir. Source : moyenne de marché publiée par le secteur, avant prélèvements sociaux.</li> | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | <li><strong>Frais</strong> : frais de gestion du contrat de l'ordre de {plage(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min, FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} par an sur un contrat bancaire traditionnel, de l'ordre de … | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | <li><strong>Rendement</strong> : moyennes annualisées historiques de l'ordre de {plage(uc.min, uc.max)} sur 20 à 30 ans (moyenne de l'ordre de {pct(uc.moyen)}), avant frais et fiscalité, À VÉRIFIER, non garanti pour l'avenir ; années négatives incluses.</li> | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | <li><strong>Frais</strong> : frais courants de l'ordre de {plage(FRAIS_TYPES.etf.fraisCourants.min, FRAIS_TYPES.etf.fraisCourants.max)}, contre {plage(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min, FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} … | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | <li><strong>Rendement</strong> : taux de distribution moyen de l'ordre de {plage(sc.min, sc.max)} (moyenne de l'ordre de {pct(sc.moyen)}), millésime {sc.periode}, À VÉRIFIER ; non garanti, avant fiscalité, à distinguer de la variation de la valeur des parts.</… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | <li><strong>Frais</strong> : frais de souscription historiques de l'ordre de {plage(FRAIS_TYPES.scpiEntree.min, FRAIS_TYPES.scpiEntree.max)} ; certaines formules sans frais d'entrée compensent par des frais de gestion plus élevés (À VÉRIFIER).</li> | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | <li><strong>Fiscalité</strong> : en détention directe, revenus fonciers au barème avec {pct(FISCALITE.prelevementsSociaux.immobilier)} de prélèvements sociaux ; via assurance-vie ou PER, la fiscalité de l'enveloppe s'applique (À VÉRIFIER).</li> | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | Hypothèses (À VÉRIFIER, non garanti, avant fiscalité) : répartition fictive de{" "} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | <li><strong>Sources</strong> : textes officiels et publications institutionnelles en fin de page ; rendements et frais lus dans nos hypothèses de {DATE_NOTATION}, en ordres de grandeur À VÉRIFIER.</li> | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisFondsEurosEtfScpi.jsx | À VÉRIFIER, non garantis ; les exemples sont des illustrations composites sans lien avec | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisPer.jsx | Hypothèses (illustration composite, non une prévision, À VÉRIFIER) : versement de{" "} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideAvisPer.jsx | <li><strong>Sources</strong> : textes officiels et publications institutionnelles listés en fin de page, ordres de grandeur de frais lus dans nos hypothèses de {DATE_NOTATION} (À VÉRIFIER).</li> | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCapitalisationIndivCollective.jsx | legende="Comparatif de trois modèles (décembre 2026). Règles de service-public.gouv.fr F34982, ERAFP 2025 ; frais : ordres de grandeur, À VÉRIFIER." | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCapitalisationIndivCollective.jsx | ["Frais", "Choisis par vous : contrat en ligne ou bancaire, supports", `Selon le plan ; fonds d'épargne salariale souvent plus chers, de l'ordre de ${pct(C.fraisCollectifHautPct)} par an (hypothèse haute, À VÉRIFIER)`, "Frais de gestion intégrés au régime, non… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCapitalisationIndivCollective.jsx | ["Abondement employeur", "Aucun", `Possible : plafonné à ${C.abondementMultipleMax} fois votre versement et à ${euros(C.abondementPlafondAnnuel)} par an (À VÉRIFIER)`, `Cotisation employeur de ${parts} % de l'assiette`], | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCapitalisationIndivCollective.jsx | ["Protection en cas de défaillance", `Contrats d'assurance : garantie de ${euros(fgap)} par assuré et par assureur (FGAP, À VÉRIFIER)`, "Selon le gestionnaire (assureur, société de gestion) : à lire dans le règlement", "Régime obligatoire ; un taux de couvertu… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCapitalisationIndivCollective.jsx | legende={`${euros(gv)} versés par mois pendant ${gd} ans, net ${pct(nIndiv)}. L'abondement dépend du règlement du plan ; les plafonds légaux s'appliquent (À VÉRIFIER).`} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutCapitalisation.jsx | legende={`Frais constatés par poste, ordres de grandeur (${maj}, À VÉRIFIER) : ${bqT.source}`} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutCapitalisation.jsx | legende={`Calcul à ${euros(V)} par mois pendant ${N} ans, rendement brut ${pct(BRUT)} (hypothèse d'école, ${maj}, À VÉRIFIER)`} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutCapitalisation.jsx | legende={`Deux manières de payer le conseil, sur ${N} ans (hypothèses ${maj}, À VÉRIFIER)`} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutCapitalisation.jsx | legende={`Coût fiscal d'un rachat total après ${N} ans (illustration ${maj}, À VÉRIFIER)`} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutCapitalisation.jsx | legende="Repères fiscaux de sortie par enveloppe (taux lus dans nos hypothèses, À VÉRIFIER)" | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutCapitalisation.jsx | selon nos hypothèses (À VÉRIFIER), laisse peu de marge face à elle. | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutCapitalisation.jsx | {euros(ENVELOPPES_NOV2026.peaFraisTransfertMax.total)} au total (À VÉRIFIER). Pour | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutConseiller.jsx | {pct(CONSEIL.retrocessionAnnuelleTypique.max)} de l'encours par an — À VÉRIFIER | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutConseiller.jsx | {euros(CONSEIL.honorairesBilanPatrimonial.max)} pour un bilan patrimonial — À VÉRIFIER | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideCoutConseiller.jsx | <td>Combinaison des deux fourchettes ci-dessus, dans des proportions propres à chaque cabinet — À VÉRIFIER</td> | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideFraisEffet20Ans.jsx | legende={`Capital final à ${euros(V)} par mois, rendement brut ${pct(BRUT)} (${maj}, À VÉRIFIER)`} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideFraisEffet20Ans.jsx | {pct(CONSEIL.retrocessionAnnuelleTypique.max)}, À VÉRIFIER). | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideFraisEffet20Ans.jsx | <li>Additionner : c'est votre taux de frais annuel réel (repère : de l'ordre de {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min + FRAIS_TYPES.contratInternet.fraisSupports.min)} à {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max + FRAIS_TY… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideGrilleChoix.jsx | const aOrdre = "ordre de grandeur, À VÉRIFIER"; | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideGrilleChoix.jsx | qui sont des ordres de grandeur, À VÉRIFIER contrat par contrat. | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideGrilleChoix.jsx | [critQualAv[2][0], critQualAv[2][1], `Rapport de solvabilité ; garantie en cas de défaillance (${euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur, À VÉRIFIER)`, "non vérifiable", "difficile à lire", "assureur agréé, publication clai… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideGrilleChoix.jsx | ["Protection et solidité de l'établissement", 10, "Registres officiels, garantie des titres en vigueur — À VÉRIFIER", "non vérifiable", "difficile à lire", "agréé, garanties décrites"], | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideGrilleChoix.jsx | <li><strong>Limites :</strong> les seuils sont des ordres de grandeur (À VÉRIFIER), la pondération est discutable, les contrats A et B sont fictifs, les frais réels varient selon le contrat, le support et la période. Les règles fiscales et les plafonds changen… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideGrilleChoix.jsx | sont des ordres de grandeur « À VÉRIFIER ». Les rendements passés ne préjugent pas des | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideImmobilierOuBourseCapitalisation.jsx | legende="Trois façons de capitaliser, comparées sur les mêmes critères (ordres de grandeur, À VÉRIFIER produit par produit)" | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideImmobilierOuBourseCapitalisation.jsx | legende="Hypothèses de l'exemple (décembre 2026, ordres de grandeur, À VÉRIFIER)" | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideImmobilierOuBourseCapitalisation.jsx | legende="Fiscalité comparée (taux lus dans nos paramètres de décembre 2026, À VÉRIFIER)" | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideImmobilierOuBourseCapitalisation.jsx | nos paramètres (À VÉRIFIER). Le détail de la fiscalité, enveloppe par enveloppe, est | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideImmobilierOuBourseCapitalisation.jsx | de l'ASPIM (ordres de grandeur, À VÉRIFIER, consultés en {maj}). Un taux de | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideInconvenientsCapitalisation.jsx | à {pct(psPer)} en 2026, tandis que l'assurance-vie reste à {pct(psAv)} (À VÉRIFIER). | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideMatriceCapitalisation.jsx | a: `L'assurance-vie dispose d'un régime de transmission spécifique : un abattement de ${euros(abAv)} par bénéficiaire pour les primes versées avant 70 ans, selon l'article 990 I du Code général des impôts (À VÉRIFIER). Le PEA et la SCPI entrent dans la success… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideMatriceCapitalisation.jsx | paramètres en vigueur à notre date de révision (décembre 2026, À VÉRIFIER avant toute | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideMatriceCapitalisation.jsx | le PEA, impots.gouv.fr, et nos hypothèses de frais (ordres de grandeur, À VÉRIFIER | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideMeilleuresFacons.jsx | <li><strong>Limites :</strong> le rendement est supposé constant (il ne l'est jamais), la fiscalité de sortie n'est pas déduite des capitaux illustratifs, le plafond du PER d'un salarié est calculé selon la règle de droit commun et doit être confirmé sur votre… | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideMeilleuresFacons.jsx | des ordres de grandeur « À VÉRIFIER » ; les règles fiscales peuvent évoluer. Les rendements | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideSeptErreursCapitalisation.jsx | hypothèses, À VÉRIFIER) est proche de l'inflation supposée ({pct(infl)}) : le pouvoir d'achat | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideSeptErreursCapitalisation.jsx | (À VÉRIFIER). Mécanisme : chaque enveloppe a sa propre règle, et l'ordre dans | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideSeptErreursCapitalisation.jsx | avant 70 ans, À VÉRIFIER) ne servent que si la clause est exacte et à jour. Relisez-la à | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |
| pages/GuideSeptErreursCapitalisation.jsx | legende={`Synthèse chiffrée (illustrations ${maj}, hypothèses affichées, À VÉRIFIER)`} | Chiffre ou plafond cité : confirmer valeur et date (voir bloc de données B) |

## B. Blocs de données `src/components/hypotheses.js`

Chaque ligne = une entrée portant un marqueur À VÉRIFIER dans le code. « Pages » = pages qui importent le bloc.

### RENDEMENTS

Pages : GuideAvFondsEurosUc55Ans, GuideAvRapportePeu, GuideAvisFondsEurosEtfScpi, GuideCapitalCompleterPension, GuideCapitalRetraite, GuideCinqErreursLocatif, GuideCombienCapitaliser, GuideCombienRetirerCapital, GuideConseillerOuSeul, GuideCoutCapitalisation, GuideCoutInvestissementLocatif, GuideEtfOuFondsActifs, GuideFautIlOuvrirPer, GuideGestionPiloteeOuLibre, GuideGrilleChoix, GuideImmobilierOuAv, GuideImmobilierOuBourseCapitalisation, GuideInconvenientsPea, GuideIndependantsPerMadelin, GuideLmnpOuLocatifNu, GuideLmnpResidenceGeree, GuideLmnpRisques, GuideMeilleureAssuranceVie, GuideMeilleureEnveloppe, GuidePeaBanqueCourtier, GuidePeaEnLigne, GuidePeaOuAv, GuidePeaOuPer, GuidePerBancaire, GuidePerVsAv, GuidePlanCapitalisation, GuideRetraiteFonctionnaires, GuideRisquesAv, GuideRisquesCapitalisation, GuideSeptErreursCapitalisation, StrategieAssuranceVie, StrategieDecumulation, StrategieImmobilier, StrategiePea, StrategiePer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| periode | 25 | source: "moyenne de marché France Assureurs / ACPR, rendement 2024 net de frais de gestion, avant prélèvements sociaux — À VÉRIFIER", |
| periode | 32 | source: "rendements à l'échéance des fonds obligataires investment grade euro — ordre de grandeur, À VÉRIFIER", |
| periode | 39 | source: "performance historique long terme des indices actions mondiaux (type MSCI World, dividendes réinvestis, en euros, avant frais et fiscalité) — À VÉRIFIER ; fortes variations annuelles, années négatives incluses", |
| periode | 46 | source: "taux de distribution moyen des SCPI publié par l'ASPIM/IEIF pour 2024 — À VÉRIFIER ; ni le revenu ni le capital ne sont garantis", |
| periode | 53 | source: "rendement locatif brut constaté selon les villes (observatoires des loyers) — ordre de grandeur, À VÉRIFIER ; hors vacance, travaux et fiscalité", |
| periode | 60 | source: "rendement locatif brut nu selon les villes — ordre de grandeur, À VÉRIFIER ; hors vacance, travaux et fiscalité", |

### FRAIS_TYPES

Pages : GuideAvA60AnsRetraite, GuideAvFondsEurosUc55Ans, GuideAvRapportePeu, GuideAvisFondsEurosEtfScpi, GuideConseillerOuSeul, GuideCoutAssuranceVie, GuideCoutCapitalisation, GuideCoutInvestissementLocatif, GuideCoutPer, GuideEtfOuFondsActifs, GuideFraisEffet20Ans, GuideGestionPiloteeOuLibre, GuideGrilleChoix, GuideImmobilierOuBourseCapitalisation, GuideIndependantsPerMadelin, GuideInvestir100000Retraite, GuideInvestir200000Retraite, GuideInvestir50000Retraite, GuideLmnpResidenceGeree, GuideMatriceCapitalisation, GuideMeilleurPer, GuideMeilleureAssuranceVie, GuideOuvrirAssuranceVie, GuideOuvrirAssuranceVieLuxembourgeoise, GuideOuvrirPerEtapes, GuidePeaBanqueCourtier, GuidePeaEnLigne, GuidePeaOuAv, GuidePerBancaire, GuidePerVsAv, GuidePilierCapitalisation, GuidePlanCapitalisation, GuideRisquesCapitalisation, GuideScpiAssuranceVieOuPer, GuideTransfererPer, StrategieAssuranceVie, StrategieImmobilier, StrategiePea, StrategiePer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| arbitrage | 78 | source: "grilles tarifaires publiques des grands réseaux bancaires — ordres de grandeur, À VÉRIFIER contrat par contrat", |
| arbitrage | 85 | source: "grilles tarifaires des contrats en ligne de référence (supports ETF) — À VÉRIFIER", |
| max | 90 | source: "surcoût annuel de mandat constaté, auquel s'ajoutent les frais des fonds sous-jacents — À VÉRIFIER", |
| max | 95 | source: "fourchette historique des frais de souscription des SCPI classiques — À VÉRIFIER ; certaines SCPI récentes affichent 0 % à l'entrée avec des frais de gestion plus élevés", |
| fraisCourants | 99 | source: "TER (frais courants) usuels des ETF actions UCITS de grande taille — À VÉRIFIER", |
| fraisCourants | 103 | source: "frais courants des fonds actions de gestion active distribués en France (données AMF/ESMA) — À VÉRIFIER", |
| fraisGestionLocative | 108 | source: "ordres de grandeur usuels du marché (frais de notaire dans l'ancien, frais d'une gestion locative déléguée en % des loyers) — À VÉRIFIER", |

### ILLUSTRATIF

Pages : GuideCombienEpargner, GuideCompleterRetraiteSansPer, GuideCoutRachatTrimestres, GuidePeaBanqueCourtier, GuidePeaEnLigne, GuidePerBancaire, GuideRachatTrimestresOuPer, GuideReconstitutionCarriere, GuideSurcoteDecote, GuideVerifierReleveCarriere, StrategiePer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| fraisFondsEpargneSalariale | 119 | fraisFondsEpargneSalariale: 3.0, // ordre de grandeur corpus des frais des fonds d'épargne salariale (%/an) — À VÉRIFIER |
| pensionMensuelleIllustrative | 121 | source: "hypothèses d'illustration pédagogique, à réviser avec les autres — À VÉRIFIER", |

### GARANTIES

Pages : GuideAvA60AnsRetraite, GuideAvFondsEurosUc55Ans, GuideAvGarantieRepartir, GuideAvisAssuranceVie, GuideAvisFondsEurosEtfScpi, GuideCapitalisationIndivCollective, GuideGrilleChoix, GuideInvestir200000Retraite, GuideMeilleureAssuranceVie, GuideOuvrirAssuranceVieLuxembourgeoise, GuideRisquesAv, GuideRisquesCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| fgapPlafondParAssureParAssureur | 127 | source: "Fonds de garantie des assurances de personnes (FGAP), Code des assurances art. L423-1 et R423-1 — plafond en vigueur en vérification — À VÉRIFIER", |

### TRANSMISSION

Pages : GuideAssuranceVieLuxembourgeoise, GuideAvA60AnsRetraite, GuideAvApres70Ans, GuideAvApres8Ans, GuideAvFondsEurosUc55Ans, GuideAvGarantieRepartir, GuideAvisAssuranceVie, GuideClauseBeneficiaireAv, GuideCompleterRetraiteSansPer, GuideConseillerOuSeul, GuideDonationOuAssuranceVie, GuideFiscaliteCapitalisation, GuideImmobilierALaRetraite, GuideInvestir200000Retraite, GuideMatriceCapitalisation, GuideMeilleuresFacons, GuideModifierClauseBeneficiaire, GuideOuvrirAssuranceVieLuxembourgeoise, GuidePerVsAv, GuideRetraiteCoupleTransmission, GuideScpiAssuranceVieOuPer, GuideSeptErreursCapitalisation, GuideVendreResidencePrincipale, StrategieDecumulation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| abattementSuccessionAvApres70Collectif | 136 | source: "Code général des impôts, art. 779 (donations) et 990 I (assurance-vie) — barèmes en vigueur à la date de révision — À VÉRIFIER", |

### FISCALITE

Pages : GuideAssuranceVieLuxembourgeoise, GuideAvA60AnsRetraite, GuideAvApres70Ans, GuideAvApres8Ans, GuideAvFondsEurosUc55Ans, GuideAvRapportePeu, GuideAvisAssuranceVie, GuideAvisFondsEurosEtfScpi, GuideAvisPer, GuideCapitalRetraite, GuideCapitalisationFrance, GuideCompleterRetraiteSansPer, GuideConseillerOuSeul, GuideCoutCapitalisation, GuideCoutInvestissementLocatif, GuideCoutPer, GuideCumulEmploiRetraite, GuideDeblocageAnticipePer, GuideDebloquerPeePerco, GuideDeclarerRachatAvSortiePer, GuideDeclarerVersementsPer, GuideDemembrementRetraite, GuideFautIlOuvrirPer, GuideFiscaliteCapitalisation, GuideFiscaliteSortiePer, GuideGestionPiloteeOuLibre, GuideImmobilierALaRetraite, GuideImmobilierOuAv, GuideImmobilierOuBourseCapitalisation, GuideInconvenientsCapitalisation, GuideInconvenientsPea, GuideInvestir100000Retraite, GuideInvestir200000Retraite, GuideInvestir50000Retraite, GuideLiquiderPerRetraite, GuideLmnpOuLocatifNu, GuideLmnpReforme, GuideLmnpResidenceGeree, GuideLmnpRisques, GuideMatriceCapitalisation, GuideMeilleurPer, GuideMeilleureAssuranceVie, GuideMeilleureEnveloppe, GuideMeilleuresFacons, GuideOrdreDecaissement, GuideOuvrirAssuranceVie, GuideOuvrirAssuranceVieLuxembourgeoise, GuideOuvrirPea60Ans, GuideOuvrirPerEtapes, GuidePeaBanqueCourtier, GuidePeaEnLigne, GuidePeaOuAv, GuidePeaOuPer, GuidePerBancaire, GuidePerOuAvSelonAgeTmi, GuidePerOuImmobilier, GuidePerVsAv, GuidePilierCapitalisation, GuidePlafondPerVersement2026, GuidePlanCapitalisation, GuidePreparerRetraite40Ans, GuideRachatPartielAssuranceVie, GuideRachatTrimestresOuPer, GuideRachatsProgrammesAv, GuideRecupererCapitalRetraite, GuideRetraiteCoupleTransmission, GuideRetraiteFonctionnaires, GuideRevenusLocatifsRetraite, GuideRisquesAv, GuideRisquesCapitalisation, GuideScpiAssuranceVieOuPer, GuideScpiCreditOuComptant, GuideScpiDemembrementTemporaire, GuideScpiFiscalite, GuideScpiOuLmnp, GuideScpiRetraite, GuideSeptErreursCapitalisation, GuideSortirPeaRetraite, GuideTransfererAssuranceVie, GuideTransfererPea, GuideVendreResidencePrincipale, StrategieAssuranceVie, StrategieDecumulation, StrategieImmobilier, StrategiePea, StrategiePer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 146 | // qui restent à 17,2 %. Taux différenciés par enveloppe — À VÉRIFIER avant |
| immobilier | 154 | source: "LFSS 2026, art. 12 — hausse de 17,2 % à 18,6 % au 1er janvier 2026, à l'exclusion de l'assurance-vie et des revenus fonciers/immobiliers (maintenus à 17,2 %) — À VÉRIFIER", |
| (commentaire de bloc) | 163 | // PER individuel) — À VÉRIFIER, ce plafond est révisé chaque année. |
| perPlafondEnfantRattache | 165 | source: "barèmes en vigueur à la date de révision des hypothèses — À VÉRIFIER avant publication", |

### ENVELOPPES_NOV2026

Pages : GuideAvApres8Ans, GuideCapitalisationFrance, GuideCompleterRetraiteSansPer, GuideCoutCapitalisation, GuideGrilleChoix, GuideInvestir100000Retraite, GuideInvestir200000Retraite, GuideInvestir50000Retraite, GuideMatriceCapitalisation, GuideMeilleureAssuranceVie, GuideMeilleuresFacons, GuideOuvrirPea60Ans, GuidePeaBanqueCourtier, GuidePeaEnLigne, GuidePerOuAvSelonAgeTmi, GuidePerVsAv, GuidePilierCapitalisation, GuidePreparerRetraite40Ans, GuideSortirPeaRetraite, GuideTransfererPea

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 348 | // Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |
| peaFraisTransfertMax | 354 | peaFraisTransfertMax: { parLigne: 15, total: 150 }, // plafonds des frais de transfert de titres loi Pacte (€) — À VÉRIFIER |
| maj | 369 | "Code monétaire et financier art. L. 221-30 et s. (PEA) ; CGI art. 158, 6 (rente viagère à titre onéreux) ; service-public.gouv.fr (fiches PEA, assurance-vie) — À VÉRIFIER avant publication", |

### EPARGNE_RETRAITE_EXEMPLES

Pages : GuideAvFondsEurosUc55Ans, GuideCapitalRetraite, GuideCombienEpargner, GuideEpargneMensuelleSelonAge, GuideMeilleureAssuranceVie, GuidePerVsAv, GuidePreparerRetraite40Ans, GuidePreparerRetraite50Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 373 | // (composites pédagogiques, jamais des projections). Novembre 2026 — À VÉRIFIER. |
| maj | 385 | source: "hypothèses d'illustration pédagogique (novembre 2026), à réviser avec les autres — À VÉRIFIER", |

### PEA_LIGNE_NOV2026

Pages : GuideCoutCapitalisation, GuideGrilleChoix, GuideInvestir200000Retraite, GuideInvestir50000Retraite, GuideMatriceCapitalisation, GuidePeaEnLigne, GuideTransfererPea

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 389 | // Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |
| grilleHaute | 395 | grilleHaute: { courtagePct: 0.5, droitsGardePct: 0.4 }, // proche des plafonds loi Pacte (% par ordre en ligne ; % annuel de la valeur du plan) — À VÉRIFIER |
| grilleBasse | 396 | grilleBasse: { courtagePct: 0.1, droitsGardePct: 0 }, // grille fictive d'un acteur à tarif réduit — À VÉRIFIER |
| maj | 398 | source: "plafonds de frais du décret d'application de la loi Pacte (PEA) et grilles publiques — hypothèses d'illustration, À VÉRIFIER avant publication", |

### CAPITAL_RETRAITE_NOV2026

Pages : GuideCapitalRetraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 402 | // Bloc daté novembre 2026 — À VÉRIFIER. Illustration pédagogique, jamais une projection. |
| maj | 406 | source: "hypothèses d'illustration pédagogique (novembre 2026) — À VÉRIFIER", |

### AV_8ANS_NOV2026

Pages : GuideAvApres8Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 413 | // viagère à titre onéreux : hypothèse retenue = fraction imposable × 17,2 % — À VÉRIFIER. |
| maj | 422 | "CGI, art. 158, 6 (rente viagère à titre onéreux) ; BOFiP, BOI-RPPM-RCM-20-10-20-50 ; hypothèse de base des prélèvements sociaux sur la rente — À VÉRIFIER avant publication", |

### PER_AV_AGE_TMI

Pages : GuidePerOuAvSelonAgeTmi

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 426 | // Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |
| maj | 432 | source: "hypothèses d'illustration pédagogique (novembre 2026) — À VÉRIFIER", |

### ENRICH_AVPER_NOV2026

Pages : GuideMeilleureAssuranceVie, GuidePerVsAv, GuidePreparerRetraite50Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 437 | // sans lien avec un cas réel, jamais des projections) — TOUT est À VÉRIFIER. |
| (commentaire de bloc) | 452 | // TMI supposées des profils de salaire de PER_PLAFOND_EXEMPLES (hypothèse, célibataire sans autre revenu) — À VÉRIFIER |
| maj | 464 | "hypothèses d'illustration pédagogique (novembre 2026) ; calculs réalisés à partir de FISCALITE, PER_PLAFOND, AV_RACHAT et EPARGNE_RETRAITE_EXEMPLES — À VÉRIFIER", |

### ENRICH_EPPEA_EPARGNE

Pages : GuideCombienEpargner, GuidePreparerRetraite40Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 468 | // Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |
| maj | 473 | source: "hypothèses d'illustration pédagogique (novembre 2026) — À VÉRIFIER", |

### ENRICH_EPPEA_PEA

Pages : GuideOuvrirPea60Ans, GuidePeaBanqueCourtier, GuideTransfererPea

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 476 | // Plafonds légaux des frais d'un PEA (décret d'application de la loi Pacte) — À VÉRIFIER auprès de l'établissement |
| maj | 484 | source: "décret d'application de la loi Pacte (frais PEA) ; CMF art. L. 221-30 et s. ; hypothèses d'illustration — À VÉRIFIER avant publication", |

### IMMO

Pages : GuideAvApres70Ans, GuideChoisirScpi, GuideCsgRetraite, GuideDemembrementRetraite, GuideFiscaliteCapitalisation, GuideImmobilierALaRetraite, GuideImmobilierOuBourseCapitalisation, GuideInvestir100000Retraite, GuideLmnpReforme, GuideLmnpResidenceGeree, GuideRevenusLocatifsRetraite, GuideScpiAssuranceVieOuPer, GuideScpiCreditOuComptant, GuideScpiDemembrementTemporaire, GuideScpiFiscalite, GuideScpiOuLmnp, GuideScpiRetraite, StrategieImmobilier

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 489 | // viennent d'ici. Les points marqués À VÉRIFIER n'ont pas pu être confirmés sur le texte |
| tauxDistribution2024 | 499 | tauxDistribution2024: 4.72, // déduit du communiqué 2025 (+0,19 point) (%) — À VÉRIFIER |
| fraisSouscriptionAmfMin | 512 | fraisSouscriptionAmfMin: 5, // fourchette citée par l'AMF (%) — À VÉRIFIER SCPI par SCPI |
| dicIndicateurRisqueEchelle | 516 | "ASPIM, communiqué du 4T 2025 (10 février 2026) et du 1S 2026 (5 août 2026) ; AMF, guide « Investir dans une SCPI » (2023) et « Comprendre le DIC » (2023) — À VÉRIFIER : documents AMF possiblement antérieurs à la version en vigueur", |
| microFoncierPlafond | 521 | microFoncierPlafond: 15000, // recettes brutes (€) — CGI art. 32 ; les SCPI relèvent en pratique du réel (2044) — À VÉRIFIER si bien en direct en plus |
| pfuTotal | 528 | pfuTotal: 31.4, // 12,8 + 18,6 (%) — À VÉRIFIER pour la trésorerie de SCPI |
| hcsfTauxEffortMax | 544 | hcsfTauxEffortMax: 35, // % assurance comprise — À VÉRIFIER pour un crédit finançant des parts de SCPI |
| hcsfDureeMaxAnnees | 545 | hcsfDureeMaxAnnees: 25, // À VÉRIFIER (texte de la recommandation non lu) |
| hcsfDureeMaxAnnees | 547 | "BOFiP BOI-RFPI-DECLA-10 (06/03/2025) et BOI-RFPI-BASE-30-20 (16/09/2025) ; service-public.gouv.fr, fiches F2329 (prélèvements sociaux 2026) et F10864 (plus-values immobilières, vérifiée le 15 avril 2026) ; impots.gouv.fr, brochure IR 2026 (nouveautés ; IFI pp. 337-340) ; LFSS 2026 (loi n° 2025-1403… |
| psMeuble | 559 | psMeuble: 18.6, // % prélèvements sociaux sur revenus de location meublée (CSG 10,6 %) — À VÉRIFIER article de loi |
| dateReintegrationAmortissements | 560 | dateReintegrationAmortissements: "15 ou 16 février 2025", // cessions à compter du lendemain de la promulgation — À VÉRIFIER le jour précis |
| plfAmortissementArticle | 566 | plfAmortissementArticle: "article 7 du projet de loi de finances pour 2027 (projet n° 3210) : volet sur le plafonnement de l'amortissement supprimé par les députés fin octobre 2026 (legifiscal.fr, 31/10/2026), texte toujours en discussion et non adopté fin novembre 2026 — À VÉRIFIER sur assemblee-na… |
| delaiPresomptionFictiviteMois | 601 | delaiPresomptionFictiviteMois: 3, // art. 751 CGI — À VÉRIFIER dans le texte |
| plusValueRetraiteRfr1Part | 607 | plusValueRetraiteRfr1Part: 12793, // € — À VÉRIFIER (F10864, valeur non lue directement) |
| plusValueRetraiteRfrDemiPart | 608 | plusValueRetraiteRfrDemiPart: 3428, // € — À VÉRIFIER |
| jeanbrunTauxNeufIntermediaire | 617 | "CGI art. 669 (Légifrance), 779, 784, 790 G, 968, 1133 ; BOFiP BOI-ENR-DMTG-10-40-10, BOI-PAT-IFI-20-20-30-10, BOI-RFPI-BASE-20-80 ; service-public.gouv.fr, fiches F14203, F14205, F36656, F2971, F2329, F10864, F2762 ; code des assurances art. L113-2-1 ; loi de finances pour 2026 (loi n° 2026-103 du … |

### DECUMULATION

Pages : GuideAvApres8Ans, GuideCapitalCompleterPension, GuideCapitalRetraite, GuideCombienCapitaliser, GuideCombienEpargner, GuideCombienRetirerCapital, GuideFiscaliteRenteViagere, GuideInconvenientsCapitalisation, GuideInconvenientsRenteViagere, GuideKrachAvantRetraite, GuideMeilleureAssuranceVie, GuideMeilleuresFacons, GuideOuvrirPea60Ans, GuidePilierCapitalisation, GuideRenteOuRetraitsProgrammes, GuideRenteViagereCalcul, GuideSortirPeaRetraite, StrategieDecumulation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| max | 680 | source: "ordre de grandeur des barèmes de conversion des assureurs à 65 ans (tables de mortalité réglementaires) — varie selon contrat, âge et options ; À VÉRIFIER", |
| hommes | 686 | source: "espérance de vie à 65 ans, INSEE, données 2023-2024 — À VÉRIFIER", |

### RENTE_VIAGERE

Pages : GuideAvApres8Ans, GuideFiscaliteCapitalisation, GuideFiscaliteRenteViagere, GuideInconvenientsRenteViagere, GuideMeilleureAssuranceVie, GuideOuvrirPea60Ans, GuidePilierCapitalisation, GuidePretViagerHypothecaire, GuideRenteViagereCalcul, StrategieDecumulation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 691 | // Vérifié le 22 novembre 2026 — TOUS ces blocs sont À VÉRIFIER avant publication. |
| (commentaire de bloc) | 703 | // novembre 2026 : 18,6 % depuis la LFSS 2026 — À VÉRIFIER (le taux de 17,2 % a pu |
| maj | 714 | "CGI art. 158, 6 ; BOFiP BOI-RSA-PENS-30-20 ; service-public.gouv.fr / justice.fr, « Impôt sur le revenu - Déclarer les rentes viagères » (mise à jour d'avril 2026) ; taux des prélèvements sociaux à confirmer (LFSS 2026, art. 12) — À VÉRIFIER", |

### RETRAIT_CAPITAL

Pages : GuideAvFondsEurosUc55Ans, GuideCapitalCompleterPension, GuideCombienCapitaliser, GuideCombienRetirerCapital, GuideKrachAvantRetraite, GuideMeilleuresFacons, GuidePilierCapitalisation, GuideRetraiteCadreOuFonctionnaire, GuideRisquesCapitalisation, GuideVendreResidencePrincipale, StrategieDecumulation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 736 | "W. Bengen, « Determining Withdrawal Rates Using Historical Data », Journal of Financial Planning, 1994 ; Cooley, Hubbard et Walz, étude « Trinity », 1998 ; hypothèses d'illustration pédagogique — À VÉRIFIER", |

### CAPITAL_COMPLEMENT

Pages : GuideCapitalCompleterPension, GuideCombienCapitaliser, GuideMatriceCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 747 | source: "hypothèses d'illustration pédagogique (novembre 2026) — À VÉRIFIER", |

### RACHATS_PROGRAMMES

Pages : GuideRachatsProgrammesAv

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 757 | source: "hypothèses d'illustration pédagogique ; modalités variables selon les contrats (conditions générales) — À VÉRIFIER", |

### REGIME_GENERAL

Pages : GuideAgeDepartTrimestres, GuideCompleterRetraiteSansPer, GuideCoutRachatTrimestres, GuideEstimerPensionRetraite, GuidePreparerRetraite50Ans, GuideRachatTrimestresOuPer, GuideRacheterTrimestresDemarche, GuideReconstitutionCarriere, GuideSurcoteDecote, GuideVerifierReleveCarriere

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| rachatTrimestresPlafond | 770 | source: "Code de la sécurité sociale, régime général — service-public.fr / info-retraite.fr — À VÉRIFIER selon la génération et le régime d'affiliation", |

### CONSEIL

Pages : GuideCoutCapitalisation, GuideCoutConseiller, GuideFraisEffet20Ans, GuideOuvrirAssuranceVieLuxembourgeoise, GuidePilierCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| honorairesBilanPatrimonial | 789 | source: "ordres de grandeur usuels constatés sur le marché du conseil en gestion de patrimoine en France — À VÉRIFIER", |

### ESTIMATION_PENSION_NOV2026

Pages : GuideAgeDepartTrimestres, GuideCapitalisationStatuts, GuideEstimerPensionRetraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 804 | // Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |
| nombreMeilleuresAnnees | 806 | nombreMeilleuresAnnees: 25, // années de salaire retenues pour le salaire annuel moyen (régime général) — À VÉRIFIER |
| dureeReferenceTrimestres | 807 | dureeReferenceTrimestres: 172, // durée d'assurance requise, générations nées à partir de 1966 (cohérent avec AGIRC_ARRCO_EXEMPLES.dureeCarriereAnnees) — À VÉRIFIER |
| trimestresMaxParAn | 808 | trimestresMaxParAn: 4, // un an d'activité valide au plus 4 trimestres — À VÉRIFIER |
| heuresSmicParTrimestre | 809 | heuresSmicParTrimestre: 150, // rémunération équivalente à 150 heures de Smic pour valider un trimestre — À VÉRIFIER |
| majorationEnfantTrimestres | 810 | majorationEnfantTrimestres: { maternite: 4, education: 4 }, // majorations de durée d'assurance par enfant (selon la situation et le partage) — À VÉRIFIER |
| maj | 817 | "Code de la sécurité sociale (calcul de la pension de base, durée d'assurance) ; service-public.gouv.fr, fiche F14043 (âge légal) ; info-retraite.fr ; lassuranceretraite.fr — À VÉRIFIER avant publication ; exemples = hypothèses d'illustration pédagogique (novembre 2026)", |

### COUPLE_TRANSMISSION

Pages : GuidePlanCapitalisation, GuideRetraiteCoupleTransmission

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 822 | // sans lien avec un cas réel, jamais des projections) — TOUT est À VÉRIFIER. |
| maj | 831 | source: "hypothèses d'illustration pédagogique (novembre 2026) ; CGI, art. 125-0 A, 779, 990 I et 796-0 bis pour les règles citées — À VÉRIFIER", |

### CADRE_FONCTIONNAIRE

Pages : GuideCapitalisationStatuts, GuideRetraiteCadreOuFonctionnaire

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 835 | // Bloc daté novembre 2026 — TOUT est À VÉRIFIER. Les paramètres Agirc-Arrco et le taux plein |
| maj | 849 | source: "code des pensions civiles et militaires de retraite ; service-public.gouv.fr ; hypothèses d'illustration pédagogique (novembre 2026) — À VÉRIFIER", |

### AV55_FONDS_EUROS_UC

Pages : GuideAvFondsEurosUc55Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 853 | // Bloc daté novembre 2026 — À VÉRIFIER. Hypothèses purement illustratives (composites |
| maj | 861 | source: "hypothèses d'illustration pédagogique (novembre 2026) — À VÉRIFIER", |

### COMPLETER_SANS_PER_NOV2026

Pages : GuideCompleterRetraiteSansPer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 865 | // Bloc daté novembre 2026 — À VÉRIFIER. Illustrations pédagogiques (composites), |
| maj | 872 | source: "hypothèses d'illustration pédagogique (novembre 2026) ; taux lus dans FISCALITE — À VÉRIFIER", |

### AGE_DEPART_TRIMESTRES_EXEMPLE_NOV2026

Pages : GuideAgeDepartTrimestres

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 875 | // ---- Exemple illustratif « âge de départ et trimestres » (vague 2 SEO) — novembre 2026, À VÉRIFIER ---- |
| maj | 882 | source: "hypothèses d'illustration pédagogique (novembre 2026) — À VÉRIFIER ; règles : service-public.gouv.fr, lassuranceretraite.fr, info-retraite.fr", |

### PREPARER_RETRAITE_50_ANS

Pages : GuidePreparerRetraite50Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 886 | // Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |
| maj | 895 | source: "hypothèses d'illustration pédagogique (novembre 2026) ; CSS (décote, durée d'assurance) via REGIME_GENERAL — À VÉRIFIER", |

### V3_AVA_OUVRIR

Pages : GuideOuvrirAssuranceVie, GuideOuvrirAssuranceVieLuxembourgeoise

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 899 | // Bloc daté novembre 2026 — TOUT est À VÉRIFIER (par Fabienne) avant publication. |
| delaiRenonciationJours | 901 | delaiRenonciationJours: 30, // délai de renonciation à un contrat d'assurance-vie (jours calendaires) — Code des assurances, art. L132-5-1 — À VÉRIFIER |
| versementInitialOrdreGrandeur | 902 | versementInitialOrdreGrandeur: { min: 100, max: 1000 }, // versement initial minimum usuel des contrats grand public (€) — ordre de grandeur, À VÉRIFIER contrat par contrat |
| maj | 906 | source: "Code des assurances, art. L132-5-1 (renonciation) ; service-public.gouv.fr, fiche F15274 ; frais lus dans FRAIS_TYPES — À VÉRIFIER", |

### V3_AVA_TRANSFERT

Pages : GuideTransfererAssuranceVie

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 915 | source: "hypothèses d'illustration pédagogique ; CGI, art. 125-0 A (rachat, transfert Fourgous et transfert « Pacte ») ; taux lus dans FISCALITE — À VÉRIFIER", |

### V3_AVA_CLAUSE

Pages : GuideClauseBeneficiaireAv, GuideModifierClauseBeneficiaire

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| prelevement990ITaux1 | 919 | prelevement990ITaux1: 20, // prélèvement sur la part taxable des capitaux décès (primes avant 70 ans) jusqu'au seuil (%) — CGI art. 990 I — À VÉRIFIER |
| prelevement990ISeuil | 920 | prelevement990ISeuil: 700000, // seuil de la part taxable par bénéficiaire au-delà duquel s'applique le second taux (€) — À VÉRIFIER |
| prelevement990ITaux2 | 921 | prelevement990ITaux2: 31.25, // taux au-delà du seuil (%) — À VÉRIFIER |
| maj | 926 | source: "CGI, art. 990 I (prélèvement, abattement de 152 500 € lu dans TRANSMISSION) et 757 B (primes après 70 ans, abattement de 30 500 € lu dans TRANSMISSION) ; art. 796-0 bis (exonération conjoint/partenaire de Pacs) — À VÉRIFIER", |

### V3_AVA_GARANTIE

Pages : GuideAvGarantieRepartir

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 933 | source: "FGAP (fgap.fr) ; Code des assurances, art. L423-1 et R423-1 ; plafond lu dans GARANTIES (70 000 € par assuré et par assureur, tous contrats confondus ; 90 000 € pour certaines rentes de prévoyance selon des sources secondaires, non chiffré dans la page) ; la garantie des dépôts bancaires de… |

### V3_PER_OUVERTURE

Pages : GuideOuvrirPerEtapes

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 937 | // Blocs datés novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |
| renonciationJoursMin | 942 | renonciationJoursMin: 14, // PER compte-titres souscrit par démarchage (CMF L. 341-16) (jours calendaires) — À VÉRIFIER |
| renonciationJoursMax | 943 | renonciationJoursMax: 30, // PER assurantiel (Code des assurances, L. 132-5-1) (jours calendaires) — À VÉRIFIER |
| maj | 945 | source: "CMF art. L. 224-1 et s. ; service-public.gouv.fr, fiche F34982 ; délais de renonciation à confirmer contrat par contrat — À VÉRIFIER", |

### V3_PER_TRANSFERT

Pages : GuideDebloquerPeePerco, GuideTransfererPer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| fraisMaxPctAvantAnnees | 950 | fraisMaxPctAvantAnnees: 1, // plafond légal des frais de transfert PER → PER, en % des droits acquis (CMF L. 224-6) ; 1 % aussi pour PERP/Madelin depuis le 24/10/2024 — À VÉRIFIER |
| anneesFraisNuls | 951 | anneesFraisNuls: 5, // frais nuls 5 ans après le premier versement dans le plan, ou à l'âge légal de départ (CMF L. 224-6) ; 10 ans pour PERP/Madelin — À VÉRIFIER |
| maj | 954 | source: "CMF art. L. 224-6 (frais) et L. 224-40 (anciens produits, transfert tous les 3 ans en entreprise) ; délais : service-public.gouv.fr, fiche F34982 (consultée en novembre 2026) — article réglementaire des délais non identifié, À VÉRIFIER ; F34982 cite encore 5 % pour PERP/Madelin avant 10 ans… |

### V3_PER_DECLARATION

Pages : GuideDeclarerVersementsPer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 962 | source: "CGI art. 163 quatervicies ; service-public.gouv.fr, fiche F14709 ; notice de la déclaration 2042 sur impots.gouv.fr — numérotation des cases À VÉRIFIER chaque année", |

### V3_PER_LIQUIDATION

Pages : GuideLiquiderPerRetraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 970 | source: "CGI art. 163 quatervicies et 158, 5-b bis ; BOFiP BOI-RSA-PERS ; service-public.gouv.fr, fiche F34982 — À VÉRIFIER", |

### V3_AVB_60

Pages : GuideAvA60AnsRetraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 974 | // Blocs datés novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. Hypothèses |
| maj | 990 | "hypothèses d'illustration pédagogique (novembre 2026) ; règles : service-public.gouv.fr, fiche F22414 ; BOFiP BOI-RPPM-RCM-20-10-20-50 ; CGI art. 990 I — À VÉRIFIER", |

### V3_AVB_70

Pages : GuideAvApres70Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1002 | "CGI art. 757 B (primes versées après 70 ans) et 990 I (primes avant 70 ans) ; CGI art. 779 et barème de l'art. 777 (ligne directe) lu dans IMMO.demembrement ; hypothèses d'illustration pédagogique — À VÉRIFIER", |

### V3_AVB_DECL

Pages : GuideDeclarerRachatAvSortiePer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1013 | "service-public.gouv.fr, fiches F22414 et F34982 ; impots.gouv.fr, « Les revenus mobiliers » ; numéros de cases volontairement non chiffrés (à lire sur la notice annuelle) ; hypothèses d'illustration pédagogique — À VÉRIFIER", |

### V3_AVB_100K

Pages : GuideInvestir100000Retraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1030 | "hypothèses d'illustration pédagogique (novembre 2026) ; plafond de versement PER lu dans PER_PLAFOND ; fiscalité lue dans FISCALITE — À VÉRIFIER ; aucune projection de rendement", |

### V3_PEA_TRANSFERT

Pages : GuideTransfererPea

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| delaiIndicatifSemaines | 1044 | delaiIndicatifSemaines: "2 à 6", // ordre de grandeur courant, aucun délai légal identifié, variable selon les établissements — À VÉRIFIER |
| maj | 1047 | "décret n° 2020-95 du 5 février 2020 (plafonnement des frais du PEA) ; AMF, « Plafonnement des frais pour le PEA : que faut-il retenir ? » (10 juillet 2020, consultée le 23 novembre 2026) ; CMF art. L. 221-30 et s. ; service-public.gouv.fr, fiche F2385 (vérifiée le 22 mai 2026) ; hypothèses d'illust… |

### V3_PEA_RETRAITE

Pages : GuideSortirPeaRetraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1052 | // (18,6 %, taux applicable selon la date d'acquisition des gains — À VÉRIFIER). Taux IR avant 5 ans : FISCALITE.pfuIR. |
| maj | 1058 | "service-public.gouv.fr, fiches F2385 (PEA, vérifiée le 22 mai 2026) et F22449 (imposition du PEA, vérifiée le 15 avril 2026) ; CGI art. 150-0 A, 157 ; BOI-RPPM-RCM-40-50 ; hypothèses d'illustration — À VÉRIFIER (taux de prélèvements sociaux selon la date d'acquisition des gains, régime social de la… |

### V3_IMM_COMPARATIF

Pages : GuideScpiOuLmnp

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1070 | "hypothèses d'illustration pédagogique (novembre 2026), dans les fourchettes de RENDEMENTS et IMMO_EXEMPLES ; micro-BIC et prélèvements sociaux : IMMO.lmnp ; foncier : FISCALITE — À VÉRIFIER (statut micro-BIC d'une résidence gérée, charges réelles) ; PLF 2027, art. 7 (plafonnement de l'amortissement… |

### V3_IMM_CHOISIR_SCPI

Pages : GuideChoisirScpi

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| fraisSouscriptionPct | 1078 | fraisSouscriptionPct: 10, // % du prix de souscription — À VÉRIFIER SCPI par SCPI |
| dureePlacementRecommandee | 1080 | dureePlacementRecommandee: "huit à dix ans", // mention usuelle des DIC — À VÉRIFIER SCPI par SCPI |
| maj | 1083 | "AMF, guide « Investir dans une SCPI » (2023) et « Comprendre le DIC » ; ASPIM, communiqués du 10 février et du 5 août 2026 ; hypothèses d'illustration — À VÉRIFIER", |

### V3_REG_DEMANDE

Pages : GuideDemandeRetraiteDemarches, GuideReconstitutionCarriere

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1087 | // Blocs préfixés V3_REG_. Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |
| delaiDemandeMinMois | 1092 | delaiDemandeMinMois: 4, // délai conseillé de dépôt de la demande, borne basse (mois avant la date de départ) — service-public F13941 : « en général entre 4 et 6 mois » — À VÉRIFIER auprès de la caisse |
| moisReleveEtSimulation | 1095 | moisReleveEtSimulation: 24, // vérification du relevé de carrière et simulation : repère pédagogique, pas une règle (mois avant) — À VÉRIFIER |
| maj | 1100 | source: "service-public.gouv.fr, fiche F13941 (demande de retraite du salarié, vérifiée le 1er septembre 2025) ; info-retraite.fr ; lassuranceretraite.fr ; agirc-arrco.fr — À VÉRIFIER", |

### V3_REG_REVERSION

Pages : GuidePensionReversion

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1143 | source: "service-public.gouv.fr, fiche F13104 (pension de réversion de l'Assurance retraite, vérifiée le 1er janvier 2026) ; reglementation.agirc-arrco.fr, fiche « Réversion des conjoints » ; lassuranceretraite.fr — plafond de ressources revalorisé chaque 1er janvier : À VÉRIFIER pour 2027", |

### V3_REG_LOCATIFS

Pages : GuideRevenusLocatifsRetraite, GuideScpiOuLmnp

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1153 | source: "service-public.gouv.fr, fiches F1991 (revenus locatifs, location non meublée), F32744 (location meublée, vérifiée le 15 avril 2026) et F2329 (prélèvements sociaux, vérifiée le 30 juin 2026 : 18,6 % sur la location meublée non professionnelle, 17,2 % sur les revenus fonciers) ; BOFiP BOI-BIC… |

### V3_AVA_GARANTIE_DEPOTS

Pages : GuideAvGarantieRepartir, GuideInvestir200000Retraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| plafondDepotsParDeposantParEtablissement | 1157 | plafondDepotsParDeposantParEtablissement: 100000, // garantie des dépôts bancaires (FGDR), par déposant et par établissement (€) — distincte du FGAP — À VÉRIFIER |
| plafondDepotsParDeposantParEtablissement | 1158 | source: "FGDR (garantiedesdepots.fr) ; Code monétaire et financier, art. L312-4 et suivants — À VÉRIFIER", |

### V4_PENSION_DECLARATION

Pages : GuideDeclarerPensionRetraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1162 | // Blocs datés novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. |

### V4_PROGRESSIVE_DEMARCHE

Pages : GuideRetraiteProgressiveDemarche

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1220 | // 17 novembre 2025 ; F32743, vérifiée le 1er janvier 2026) — À VÉRIFIER avant publication. |

### V4_RECONSTITUTION_CARRIERE

Pages : GuideReconstitutionCarriere

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1269 | source: "hypothèses d'illustration pédagogique ; décote : REGIME_GENERAL ; pension type : ILLUSTRATIF ; procédure : lassuranceretraite.fr « Compléter ma carrière » — À VÉRIFIER", |

### V4_INV50

Pages : GuideInvestir50000Retraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1273 | // Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER avant publication. Composites pédagogiques, |
| maj | 1290 | source: "hypothèses d'illustration pédagogique (novembre 2026) ; plafond PER lu dans PER_PLAFOND ; fiscalité lue dans FISCALITE et AV_RACHAT — À VÉRIFIER ; aucune projection de rendement", |

### V4_INV200

Pages : GuideInvestir200000Retraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1294 | // Bloc daté novembre 2026 — TOUTES les valeurs sont À VÉRIFIER. Cas composite sans lien avec une personne réelle. |
| maj | 1309 | source: "hypothèses d'illustration pédagogique (novembre 2026) ; FGAP : 70 000 € par assuré, tous contrats chez la même société (fgap.fr, FAQ, consultée le 29 novembre 2026 ; Code des assurances art. R423-7, cité par l'ACPR) ; garantie des dépôts : 100 000 € par déposant et par établissement (garant… |

### V4_PEA60

Pages : GuideOuvrirPea60Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1313 | // Bloc daté novembre 2026 — À VÉRIFIER. Cas composite. Aucun rendement attendu : les valeurs du plan sont des hypothèses de calcul. |

### V4_AVLUX

Pages : GuideOuvrirAssuranceVieLuxembourgeoise

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1327 | // Bloc daté novembre 2026 — À VÉRIFIER. Grille de frais FICTIVE (jamais celle d'un assureur) pour comparer le coût d'un contrat |
| grilleFictive | 1332 | grilleFictive: { entreePct: 1.0, gestionPct: 0.8 }, // frais sur versement et frais de gestion annuels de la grille fictive (%) — À VÉRIFIER |
| maj | 1337 | source: "impots.gouv.fr, page « Comment déclarer mes comptes et mes contrats d'assurance vie détenus à l'étranger ? » (mise à jour du 10 mars 2026) ; imprimé n° 3916-3916 bis, millésime 2026 (cadre 7 : contrat de capitalisation ou placement de même nature, notamment assurance-vie ; CGI art. 1649 AA,… |

### V4_AVA_CLAUSE_MODIF

Pages : GuideModifierClauseBeneficiaire

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1341 | // Blocs préfixés V4_. Exemples = composites pédagogiques, jamais des projections ni des cas réels. Tout est À VÉRIFIER. |

### V4_VIAGER_PVH

Pages : GuidePretViagerHypothecaire

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| fourchettePretPctMin | 1353 | fourchettePretPctMin: 15, // fourchette générale du prêt viager hypothécaire (% de la valeur du bien), justice.fr — À VÉRIFIER |

### V4_VENTE_RP

Pages : GuidePretViagerHypothecaire, GuideVendreResidencePrincipale

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| fraisAgenceVentePct | 1367 | fraisAgenceVentePct: 5, // honoraires d'agence à la charge du vendeur, hypothèse (%) — très variable, À VÉRIFIER |
| fraisNotaireAnciennePct | 1368 | fraisNotaireAnciennePct: 7.5, // « frais de notaire » sur un logement ancien, ordre de grandeur (%) — milieu de la fourchette 7-8 % de FRAIS_TYPES.fraisNotaireAncien ; À VÉRIFIER (droits départementaux relevés dans de nombreux départements depuis 2025) |

### V4_SCPI_NP

Pages : GuideScpiDemembrementTemporaire

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| decotePct | 1379 | decotePct: 30, // décote d'entrée de la nue-propriété sur la pleine propriété, durée de 10 ans (%) — hypothèse d'école, dépend de l'offre — À VÉRIFIER |
| dureeMinAnnees | 1381 | dureeMinAnnees: 5, // fourchette usuelle des offres : de 5 à 15 ans — À VÉRIFIER offre par offre |
| maj | 1387 | source: "CGI art. 669 (barème fiscal de l'usufruit temporaire) et 968 (IFI : usufruitier imposé en pleine propriété ; exceptions limitées aux cas a à c de l'article, étrangères à l'achat d'une nue-propriété de SCPI auprès d'une société de gestion) ; BOFiP BOI-PAT-IFI-20-20-30-10 ; CGI art. 1133 (réu… |

### V4_MAJORATION_ENFANTS

Pages : GuideMajorationEnfants

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1391 | // Bloc daté novembre 2026 — À VÉRIFIER avant publication (fiche F16336 vérifiée le 14 août 2026 ; |
| maj | 1414 | source: "service-public.gouv.fr, fiche F16336 (Comment les enfants sont-ils pris en compte pour la retraite du salarié ?, vérifiée le 14 août 2026) ; F15396 (Agirc-Arrco, majorations pour enfants) ; plafond Agirc-Arrco de la majoration : AGIRC_ARRCO.plafondMajorationTroisEnfantsNov2025, revalorisé c… |

### V4_CUMUL_DEMARCHES

Pages : GuideCumulEmploiRetraiteDemarches

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1418 | // Bloc daté novembre 2026 — À VÉRIFIER (service-public F13243, vérifiée le 12 novembre 2026). |
| maj | 1434 | source: "service-public.gouv.fr, fiche F13243 (cumul emploi-retraite du salarié, vérifiée le 12 novembre 2026) ; lassuranceretraite.fr ; Info Retraite — À VÉRIFIER (règles distinctes selon la date d'effet de la pension)", |

### V4_RETRAITE_ETRANGER

Pages : GuideRetraiteEtranger

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1438 | // Bloc daté novembre 2026 — À VÉRIFIER (lassuranceretraite.fr, page « Démarches quand on vit à l'étranger »). |
| maj | 1445 | source: "lassuranceretraite.fr (démarches quand on vit à l'étranger ; transmettre mon certificat de vie ; mes droits retraite en cas d'expatriation) ; impots.gouv.fr (rubrique international particulier) — À VÉRIFIER", |

### V4_RETRAITE_FRONTALIER

Pages : GuideRetraiteFrontalier

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1449 | // Bloc daté novembre 2026 — À VÉRIFIER. Exemple de proratisation purement illustratif (composite). |
| maj | 1457 | source: "Your Europe (europa.eu), pensions d'État à l'étranger ; lassuranceretraite.fr (mes droits retraite en cas d'expatriation) ; Cleiss (cleiss.fr) ; règlements (CE) 883/2004 et 987/2009, accord sur la libre circulation des personnes UE-Suisse — À VÉRIFIER", |

### V4_INV200_REPARTITION

Pages : GuideInvestir200000Retraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1460 | // Vague 4 — guide « investir 200 000 € » : répartition illustrative retenue. À VÉRIFIER. |

### V4_RETRAITE_ETRANGER_EXEMPLE

Pages : GuideRetraiteEtranger

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1472 | // Exemple composite du guide « retraite à l'étranger » (illustration, novembre 2026 — À VÉRIFIER) |
| maj | 1477 | source: "hypothèse d'illustration pédagogique ; taux lu dans V4_RETRAITE_ETRANGER — À VÉRIFIER", |

### V5_MAJ

Pages : GuideCapitalisationFrance, GuideCapitalisationOuRepartition, GuideCapitalisationPaysEtrangers, GuideCapitalisationStatuts, GuideCombienCapitaliser, GuideFiscaliteCapitalisation, GuidePilierCapitalisation, GuidePlanCapitalisation, GuideRepartitionEnDanger, GuideRisquesCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1482 | // Tous ces blocs sont À VÉRIFIER par Fabienne avant publication. |

### V5_COR

Pages : GuideCombienCapitaliser, GuidePilierCapitalisation, GuidePlanCapitalisation, GuideRepartitionEnDanger, GuideRisquesCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1512 | "COR, rapport annuel de juin 2026, synthèse et version complète (cor-retraites.fr) ; rapport de juin 2025 pour la comparaison. Le déficit 2070 passe de -1,4 à -2,4 points de PIB entre les deux rapports en raison de nouvelles hypothèses démographiques (fécondité 1,45 au lieu de 1,8), de la revalorisa… |

### V5_LOI

Pages : GuidePilierCapitalisation, GuideRepartitionEnDanger, GuideRisquesCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1522 | source: "Direction de la sécurité sociale (evaluation.securite-sociale.fr), L'Assurance retraite (actualité carrière longue 2026), DREES éd. 2026 — la durée d'assurance exacte par génération n'a pas été relue dans le texte de loi : ne pas la citer — À VÉRIFIER", |

### V5_FRANCE

Pages : GuideCapitalisationFrance, GuideCapitalisationOuRepartition, GuideCapitalisationPaysEtrangers, GuideCapitalisationStatuts, GuideCombienCapitaliser, GuidePilierCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| agircArrcoReservesMdEur | 1548 | agircArrcoReservesMdEur: 91.2, // 31/12/2025, extrait de communiqué non relu — À VÉRIFIER, ne pas citer sans contrôle |
| maj | 1551 | "DREES, Les retraités et les retraites, éd. 2026 ; DG Trésor, 5 juin 2026 ; rapports annuels 2025 du FRR et de l'ERAFP ; assurance-vie : presse spécialisée relayant France Assureurs (source primaire non lue) ; Agirc-Arrco : extrait non confirmé — À VÉRIFIER", |

### V5_PAYS

Pages : GuideCapitalisationOuRepartition, GuideCapitalisationPaysEtrangers, GuidePilierCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1583 | "OCDE, Pensions at a Glance 2025 (PDF lu), tableaux 9.2 et 4.4 — taux de remplacement non strictement comparables (périmètre, âge de pension, carrière type) ; Danemark et Pays-Bas : une part importante des actifs relève de fonds de pension professionnels collectifs obligatoires ou quasi obligatoires… |

### V5_RISQUES

Pages : GuideCombienCapitaliser, GuidePilierCapitalisation, GuideRisquesCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1594 | source: "INSEE, Informations rapides (IPC, janvier 2026) ; INSEE Première n° 2087, bilan démographique 2025 (13 janvier 2026) — l'espérance de vie à 65 ans n'est pas confirmée : utiliser l'espérance de vie à 60 ans — À VÉRIFIER", |

### V5_SCENARIOS

Pages : GuideCapitalisationFrance, GuideCapitalisationOuRepartition, GuideCapitalisationStatuts, GuideCombienCapitaliser, GuidePilierCapitalisation, GuidePlanCapitalisation, GuideRepartitionEnDanger, GuideRisquesCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1613 | source: "hypothèses d'illustration pédagogique (décembre 2026) ; jamais une projection ni une promesse — À VÉRIFIER", |

### V5_CALENDRIER

Pages : (non utilisé dans une page)

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1625 | source: "Service-Public.gouv.fr (dates de l'élection) ; COR ; DG Trésor ; DSS — À VÉRIFIER", |

### V5_DANGER_COR_VARIANTES

Pages : GuideRepartitionEnDanger

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1634 | source: "COR, rapport annuel de juin 2026, synthèse (sensibilité à la productivité horaire du travail) — À VÉRIFIER", |

### V5_PILIER_ILLUSTRATION

Pages : GuidePilierCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1645 | source: "hypothèses d'illustration pédagogique (décembre 2026) ; jamais une projection ni une promesse — À VÉRIFIER", |

### V5_FRANCE_DETAIL

Pages : GuideCapitalisationFrance

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1650 | // fiche de faits macro ; ordres de grandeur en milliards d'euros de cotisations 2024 — À VÉRIFIER. |
| maj | 1661 | source: "DREES, Les retraités et les retraites, éd. 2026, tableau 2 — décomposition relevée dans la fiche de faits macro (lecture du tableau), à relire avant toute reprise isolée — À VÉRIFIER", |

### V5_PLAN_EXEMPLE

Pages : GuidePlanCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1675 | source: "hypothèses d'illustration pédagogique (décembre 2026) ; jamais une projection ni une recommandation de répartition — À VÉRIFIER", |

### V5_LMNP_PS

Pages : GuideCapitalisationFrance

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| revenusFonciersPct | 1688 | source: "service-public.gouv.fr, fiche F2329 (prélèvements sociaux, vérifiée le 30 juin 2026) : 18,6 % sur la location meublée non professionnelle, 17,2 % sur les revenus fonciers — À VÉRIFIER", |

### V5_ANCIENS_PRODUITS

Pages : GuideCapitalisationFrance, GuideCapitalisationStatuts

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| finCommercialisation | 1696 | source: "service-public.gouv.fr (actualité « Épargne retraite : PERP, contrat Madelin, Perco... ne sont plus commercialisés depuis le 1er octobre 2020 ») ; loi PACTE du 22 mai 2019 — À VÉRIFIER", |

### V6_BIG5

Pages : GuideAvisAssuranceVie, GuideAvisFondsEurosEtfScpi, GuideAvisPer, GuideCapitalisationIndivCollective, GuideCoutCapitalisation, GuideFraisEffet20Ans, GuideGrilleChoix, GuideImmobilierOuBourseCapitalisation, GuideInconvenientsCapitalisation, GuideKrachAvantRetraite, GuideMatriceCapitalisation, GuideMeilleuresFacons, GuideSeptErreursCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1716 | // TOUTES les valeurs sont À VÉRIFIER (Fabienne) avant publication. Les blocs propres à chaque page |
| dureeRetraiteAnnees | 1732 | "hypothèses d'illustration pédagogique (décembre 2026) ; fourchettes de frais et de rendement lues dans FRAIS_TYPES, RENDEMENTS et SIMU_DEFAUTS — À VÉRIFIER ; aucune projection de rendement", |

### V6_AVIS_PER

Pages : GuideAvisPer

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1737 | // Exemples = illustrations composites, jamais des projections ; TOUT est À VÉRIFIER (Fabienne) avant publication. |
| maj | 1753 | "DG Trésor, « Le PER franchit le cap des 150 milliards d'euros d'encours », 5 juin 2026 (encours 150,4 Md€ au 31 décembre 2025 ; 12,9 millions de titulaires) ; exemple chiffré : hypothèses d'illustration pédagogique — À VÉRIFIER", |

### V6_AVIS_AV

Pages : GuideAvisAssuranceVie

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1765 | source: "hypothèses d'illustration pédagogique (décembre 2026) ; rendements lus dans RENDEMENTS, fiscalité lue dans FISCALITE et AV_RACHAT — À VÉRIFIER ; aucune projection", |

### V6_AVIS_CLASSES

Pages : GuideAvisFondsEurosEtfScpi

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1774 | source: "hypothèses d'illustration pédagogique (décembre 2026) ; rendements lus dans RENDEMENTS (fondsEuros, ucActionsLongTerme, scpi) et frais dans FRAIS_TYPES — ordres de grandeur, À VÉRIFIER ; non garanti", |

### V6_MEILLEURES

Pages : GuideMeilleuresFacons

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1779 | // jamais des recommandations d'allocation ni des projections — À VÉRIFIER (Fabienne). |
| partActionsProcheDepartPct | 1793 | source: "hypothèses d'illustration pédagogique (décembre 2026) ; frais lus dans V6_BIG5 et FRAIS_TYPES, rendements dans V6_BIG5 et RENDEMENTS, plafond PER dans PER_PLAFOND — À VÉRIFIER ; aucune projection de rendement", |

### V6_GRILLE

Pages : GuideGrilleChoix

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1799 | // Barème : vert = 100 % des points du critère, orange = 50 %, rouge = 0 — convention de la grille, À VÉRIFIER. |
| dureeAnnees | 1809 | source: "contrats fictifs construits dans les fourchettes de FRAIS_TYPES (grilles tarifaires publiques, ordres de grandeur) — hypothèses d'illustration pédagogique, À VÉRIFIER contrat par contrat", |

### V6_COUT_CAPI

Pages : GuideCoutCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1815 | // pédagogique, jamais une projection — TOUTES les valeurs sont À VÉRIFIER. |
| maj | 1823 | "milieux des fourchettes de FRAIS_TYPES et CONSEIL (ordres de grandeur, À VÉRIFIER contrat par contrat) ; fiscalité lue dans FISCALITE et AV_RACHAT ; hypothèses d'illustration pédagogique (décembre 2026), aucune projection de rendement — À VÉRIFIER", |

### V6_FRAIS20

Pages : GuideFraisEffet20Ans

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| maj | 1832 | source: "hypothèses d'illustration pédagogique (décembre 2026) ; fourchettes de frais lues dans FRAIS_TYPES et CONSEIL — À VÉRIFIER ; aucune projection de rendement", |

### V6_SEPT_ERREURS

Pages : GuideSeptErreursCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1836 | // Séquences et montants d'ILLUSTRATION (ni historiques, ni prévisions) — À VÉRIFIER. |
| maj | 1846 | source: "hypothèses d'illustration pédagogique (décembre 2026) ; taux et seuils fiscaux lus dans FISCALITE, AV_RACHAT et TRANSMISSION ; rendements lus dans RENDEMENTS et SIMU_DEFAUTS — À VÉRIFIER ; aucune projection de rendement", |

### V6_INCONVENIENTS

Pages : GuideInconvenientsCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1851 | // SIMU_DEFAUTS, DECUMULATION et RENDEMENTS. À VÉRIFIER (Fabienne). |
| perAgeMinimumOuvertureFlexible | 1858 | "hypothèses d'illustration pédagogique (décembre 2026) ; rendements et frais lus dans V6_BIG5, SIMU_DEFAUTS, DECUMULATION et FRAIS_TYPES — ordres de grandeur, À VÉRIFIER ; aucune projection de rendement", |

### V6_KRACH

Pages : GuideKrachAvantRetraite

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1863 | // rendements du décaissement lues dans RETRAIT_CAPITAL. À VÉRIFIER (Fabienne). |
| anneesRetraitReduit | 1874 | "hypothèses d'illustration pédagogique (décembre 2026) ; rendements lus dans V6_BIG5 et SIMU_DEFAUTS ; séquences et capital de retrait lus dans RETRAIT_CAPITAL ; aucune baisse présentée comme historique ni comme prévision — À VÉRIFIER", |

### V6_IMMOBOURSE

Pages : GuideImmobilierOuBourseCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1880 | // Simplifications assumées : pas de frais de revente, pas de travaux lourds, TMI constante. À VÉRIFIER. |
| tauxReinvestissementRevenus | 1907 | "hypothèses d'illustration pédagogique (décembre 2026), dans les fourchettes de RENDEMENTS, FRAIS_TYPES, IMMO et V3_IMM_COMPARATIF ; plus-values immobilières : abattements de IMMO.scpiFiscalite (service-public.gouv.fr, fiche F10864) ; prélèvements sociaux : FISCALITE ; aucune projection — À VÉRIFIER… |

### V6_MATRICE

Pages : GuideMatriceCapitalisation

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1911 | // Bloc daté décembre 2026 — TOUT est À VÉRIFIER (par Fabienne). Quatre cas composites purement illustratifs |
| scpiFraisEntreePct | 1920 | scpiFraisEntreePct: 10, // milieu de la fourchette FRAIS_TYPES.scpiEntree (8 à 12 %) — À VÉRIFIER |
| scpiDistributionPct | 1921 | scpiDistributionPct: 4.7, // = RENDEMENTS.scpi.moyen, taux de distribution non garanti — À VÉRIFIER |
| maj | 1930 | "hypothèses d'illustration pédagogique (décembre 2026) ; barèmes lus dans FISCALITE, AV_RACHAT, PER_PLAFOND ; frais lus dans FRAIS_TYPES ; taux SCPI : ordre de grandeur, À VÉRIFIER ; aucune projection de rendement ni recommandation d'allocation", |

### V6_COLLECTIF

Pages : GuideCapitalisationIndivCollective

| Clé | Ligne (origin/main) | Source actuelle / note interne |
|---|---|---|
| (commentaire de bloc) | 1934 | // Bloc daté décembre 2026 — TOUT est À VÉRIFIER (par Fabienne). |
| abondementMultipleMax | 1937 | abondementMultipleMax: 3, // l'abondement ne peut dépasser 3 fois le versement du salarié — À VÉRIFIER |
| abondementPlafondAnnuel | 1938 | abondementPlafondAnnuel: 7690, // et ne peut dépasser ce montant annuel (€) — À VÉRIFIER (millésime à confirmer) |
| fraisCollectifHautPct | 1951 | fraisCollectifHautPct: 3.0, // frais annuels du plan collectif, hypothèse haute (= ILLUSTRATIF.fraisFondsEpargneSalariale) — ordre de grandeur, À VÉRIFIER |
| maj | 1984 | "service-public.gouv.fr, fiche F34982 (types de PER, abondement, sorties, transferts) ; ERAFP, rapport annuel 2025 ; OCDE, Pensions Outlook 2026 ; FRPS : ordonnance n° 2017-484 du 6 avril 2017 et Code des assurances, titre VIII (L381-1 s.), Légifrance non testable par robot — À VÉRIFIER ; exemples =… |

