import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { AV_RACHAT, ENVELOPPES_NOV2026, FISCALITE, IMMO, PER_PLAFOND, euros, pct } from "../../components/hypotheses.js";
import { IND_S15 } from "../../components/hypotheses-ind.js";
import { SAL_S10, SAL_S23 as C } from "../../components/hypotheses-sal.js";
import meta from "./ComparatifEnveloppes.meta.js";

// Chiffres : règles lues dans hypotheses.js ; exemple illustratif dans SAL_S23.
const ps = FISCALITE.prelevementsSociaux;
const pfuPer = Math.round((FISCALITE.pfuIR + ps.per) * 10) / 10;
const pfuPea = Math.round((FISCALITE.pfuIR + ps.pea) * 10) / 10;
const pfuAv = Math.round((FISCALITE.pfuIR + ps.assuranceVie) * 10) / 10;
const scpi = IMMO.scpiMarche;
const lm = IMMO.lmnp;
const plancher = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);
const economie = Math.round((C.versementExemple * C.tmiEntreeExemple) / 100);
const impotSortie = Math.round((C.versementExemple * C.tmiSortieExemple) / 100);

export default function ComparatifEnveloppes() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Six enveloppes lues critère par critère : fiscalité à l'entrée, en cours de vie et à la sortie, liquidité, risques et frais. Sans classement, sans promesse de rendement."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour un salarié, le PER est l'enveloppe qui permet de déduire ses versements du revenu imposable, avec un blocage jusqu'à la retraite hors cas légaux. L'assurance-vie, le PEA, les SCPI et le LMNP n'ouvrent aucune déduction mais diffèrent par la disponibilité, le risque, les frais et la fiscalité des gains. L'épargne salariale est alimentée par l'entreprise. Aucune n'est « la meilleure » : chacune répond à un besoin différent. Sources officielles consultées en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["criteres", "Quels critères comparer ?"],
              ["entree", "Quelle fiscalité à l'entrée et en cours de vie ?"],
              ["sortie", "Quelle fiscalité à la sortie ?"],
              ["liquidite", "Disponibilité, risques et frais"],
              ["per-ou-immo", "PER ou immobilier : en quoi diffèrent-ils ?"],
              ["pour-qui", "Pour qui, pour qui pas ?"],
              ["statut", "Ce que change le statut de salarié"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Enveloppe d'épargne">
            Cadre juridique et fiscal (PER, contrat d'assurance-vie, PEA, détention de parts de SCPI, location meublée…) dans lequel on loge un placement : il détermine la fiscalité, la disponibilité et la transmission, indépendamment du support choisi.
          </Definition>
          <Definition terme="Fiscalité à l'entrée, en cours de vie, à la sortie">
            Trois moments où une enveloppe peut être taxée ou allégée : au versement (déduction éventuelle), pendant la détention (imposition des revenus perçus) et lors du retrait ou de la cession (imposition du capital ou des gains).
          </Definition>

          <h2 id="criteres">Quels critères comparer entre PER, assurance-vie, PEA, SCPI, LMNP et épargne salariale ?</h2>
          <Reponse>
            Six critères structurent la comparaison : la fiscalité à l'entrée, en cours de vie et à la sortie, la disponibilité de l'épargne, le risque et les frais. Aucune enveloppe ne l'emporte sur tous : un avantage à l'entrée se paie souvent par un blocage ou une taxation à la sortie. Les tableaux suivants les mettent en regard sans les hiérarchiser.
          </Reponse>
          <p>
            Cette page présente des règles générales lues en {C.dateConsultation}. Elle ne tient compte ni de votre revenu, ni de votre patrimoine, ni de votre projet : les hypothèses de l'exemple sont affichées, et aucun rendement n'est promis. Le détail de chaque famille se trouve dans <LienSal slug="per-individuel-salarie" />, <LienSal slug="per-collectif-epargne-salariale-retraite" /> et <LienSal slug="assurance-vie-scpi-lmnp-salaries" />.
          </p>

          <h2 id="entree">Quelle fiscalité à l'entrée et en cours de vie pour chaque enveloppe ?</h2>
          <Reponse>
            Seul le PER déduit les versements du revenu imposable, dans la limite d'un plafond. L'assurance-vie, le PEA, les SCPI et le LMNP n'offrent aucune déduction à l'entrée. En cours de vie, les gains de l'assurance-vie et du PEA ne sont pas imposés tant que rien n'est retiré ; les loyers de SCPI et de LMNP le sont chaque année.
          </Reponse>
          <Tableau
            legende={`Entrée et détention — règles générales lues en ${C.dateConsultation} ; les conditions exactes dépendent du contrat et de la situation`}
            colonnes={["Critère", "PER", "Assurance-vie", "PEA", "SCPI en direct", "LMNP", "Épargne salariale"]}
            lignes={[
              [
                "Déduction à l'entrée",
                `Oui par principe (option de non-déduction), dans la limite d'un plafond ; plus de déduction à partir de ${PER_PLAFOND.ageFinDeduction} ans`,
                "Non",
                "Non",
                "Non",
                "Non",
                "Non pour les versements volontaires du PEE ; versements volontaires du PER collectif déductibles comme ceux d'un PER",
              ],
              [
                "Imposition en cours de détention",
                "Aucune sur les gains tant que rien n'est retiré",
                "Aucune sur les gains tant que rien n'est racheté",
                "Aucune sur les gains tant que rien n'est retiré",
                `Revenus fonciers au barème de l'impôt sur le revenu, avec prélèvements sociaux de ${pct(ps.immobilier)}`,
                `Loyers imposés en bénéfices industriels et commerciaux (micro-BIC ou régime réel), prélèvements sociaux de ${pct(lm.psMeuble)}`,
                "Aucune sur les gains tant que rien n'est retiré",
              ],
              [
                "Versements possibles",
                `Plafond de déduction : ${PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité, jusqu'à ${PER_PLAFOND.multiplePassMaximum} fois le PASS, plancher de ${euros(plancher)} pour 2026`,
                "Pas de plafond légal de versement",
                `Plafond de versements de ${euros(ENVELOPPES_NOV2026.peaPlafondVersements)} pour le PEA classique`,
                "Pas de plafond légal",
                "Pas de plafond légal ; investissement dans un bien",
                `Abondement de l'employeur plafonné à ${SAL_S10.abondementPeePctPass} % du PASS (PEE) ou ${SAL_S10.abondementPerCollectifPctPass} % du PASS (PER collectif), si l'accord le prévoit`,
              ],
            ]}
          />
          <p>
            Pour un PER, la déduction est un report d'imposition plus qu'un gain acquis : elle dépend de la tranche marginale d'imposition au moment du versement, puis de celle de la sortie. Exemple illustratif, aux hypothèses affichées : pour un versement de {euros(C.versementExemple)} déduit à une tranche de {C.tmiEntreeExemple} %, l'impôt de l'année baisse de {euros(economie)} ; si la sortie du capital est ensuite taxée à {C.tmiSortieExemple} %, elle représente {euros(impotSortie)} d'impôt sur ce versement, hors gains. Ce n'est ni une projection ni un cas réel. Le mécanisme complet est détaillé dans <LienSal slug="deduction-fiscale-retraite-salaries" />.
          </p>

          <h2 id="sortie">Quelle fiscalité à la sortie pour chaque enveloppe ?</h2>
          <Reponse>
            À la sortie, le PER taxe le capital déduit au barème de l'impôt sur le revenu et les gains au prélèvement forfaitaire. L'assurance-vie allège la taxation des gains après {AV_RACHAT.dureeTauxReduitAnnees} ans. Le PEA exonère d'impôt les gains après {FISCALITE.peaExonerationIRApres} ans, hors prélèvements sociaux. SCPI et LMNP relèvent des plus-values immobilières.
          </Reponse>
          <Tableau
            legende={`Sortie — règles générales lues en ${C.dateConsultation} ; les prélèvements sociaux varient selon l'enveloppe`}
            colonnes={["Enveloppe", "Imposition à la sortie"]}
            lignes={[
              [
                "PER",
                `Versements déduits : capital au barème de l'impôt sur le revenu ; gains : prélèvement forfaitaire (${pct(pfuPer)} avec les prélèvements sociaux de ${pct(ps.per)}). Versements non déduits : seuls les gains sont taxés. Sortie en rente ou en capital selon l'origine des sommes`,
              ],
              [
                "Assurance-vie",
                `Gains avant ${AV_RACHAT.dureeTauxReduitAnnees} ans : ${pct(pfuAv)} (prélèvement forfaitaire et prélèvements sociaux de ${pct(ps.assuranceVie)}) ; après ${AV_RACHAT.dureeTauxReduitAnnees} ans, taux réduit à ${pct(FISCALITE.avTauxReduitApres8Ans)} jusqu'à ${euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes, avec un abattement annuel de ${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule) ou ${euros(FISCALITE.avAbattementAnnuelCouple)} (couple)`,
              ],
              [
                "PEA",
                `Après ${FISCALITE.peaExonerationIRApres} ans, gains exonérés d'impôt sur le revenu mais soumis aux prélèvements sociaux de ${pct(ps.pea)} ; avant ${FISCALITE.peaExonerationIRApres} ans, prélèvement forfaitaire de ${pct(pfuPea)} et, en principe, clôture du plan en cas de retrait`,
              ],
              [
                "SCPI en direct",
                `Plus-value immobilière des particuliers : ${pct(IMMO.scpiFiscalite.pvIR)} d'impôt et prélèvements sociaux, avec abattements pour durée de détention`,
              ],
              [
                "LMNP",
                `Plus-value immobilière des particuliers, avec réintégration des amortissements déduits pour les cessions postérieures à la loi de finances pour 2025 (CGI, art. 150 VB)`,
              ],
              [
                "Épargne salariale",
                "PEE : gains exonérés d'impôt sur le revenu après le délai de blocage, hors prélèvements sociaux. PER collectif : règles du PER, avec un régime propre aux sommes issues de la participation et de l'intéressement (détail sur la fiche Service-public F34982)",
              ],
            ]}
          />
          <p>
            Fiscalité, taux et conditions peuvent évoluer : vérifiez-les à la date de votre opération. Les taux de prélèvements sociaux (assurance-vie et revenus fonciers d'une part, PER et PEA d'autre part) sont ceux relevés en décembre 2026 ; ils se contrôlent sur la fiche Service-public F2329. Pour le PEA, le plafond de versements et la clôture en cas de retrait avant cinq ans comportent des exceptions légales, à lire sur la fiche Service-public consacrée au PEA. Pour le LMNP, la date d'application de la réintégration des amortissements et d'éventuels amendements ultérieurs se confirment sur le BOFiP. L'exonération du PEA ne concerne que l'impôt sur le revenu, et la sortie d'un PER varie selon l'origine des versements (voir <LienSal slug="per-individuel-salarie" />).
          </p>

          <h2 id="liquidite">Que comparer côté disponibilité, risques et frais ?</h2>
          <Reponse>
            L'assurance-vie reste en principe disponible et le PEA l'est après cinq ans ; le PER est bloqué jusqu'à la retraite hors cas légaux ; SCPI et LMNP dépendent d'une revente dont le délai et le prix ne sont pas garantis. Chaque enveloppe comporte des risques propres et des frais qui réduisent le résultat.
          </Reponse>
          <Tableau
            legende={`Disponibilité, risques et frais — à comparer contrat par contrat ; les chiffres de marché de la SCPI sont des moyennes sectorielles (ASPIM, 2026)`}
            colonnes={["Critère", "PER", "Assurance-vie", "PEA", "SCPI en direct", "LMNP", "Épargne salariale"]}
            lignes={[
              [
                "Disponibilité",
                "Bloqué jusqu'à la retraite, sauf cas légaux (résidence principale, invalidité, décès du conjoint, surendettement…)",
                "Rachat possible à tout moment, avec une fiscalité sur la part de gains",
                `Retrait possible ; avant ${FISCALITE.peaExonerationIRApres} ans, retrait en principe synonyme de clôture et de fiscalité des gains`,
                `Revente des parts soumise au marché ; au 30 juin 2026, des parts en attente de retrait représentent ${pct(scpi.partsEnAttenteS12026Pct)} de la capitalisation du secteur ; durée de détention usuelle indiquée par l'AMF : ${IND_S15.scpiDureeRecommandee}`,
                "Revente d'un bien : délai et prix non garantis, frais de vente",
                "PEE bloqué en principe cinq ans ; PER collectif bloqué jusqu'à la retraite, hors cas de déblocage anticipé",
              ],
              [
                "Risques",
                "Perte en capital possible sur les unités de compte ; garantie éventuelle sur le fonds en euros selon le contrat",
                "Perte en capital possible sur les unités de compte ; garantie éventuelle sur le fonds en euros selon le contrat",
                "Perte en capital possible : actions et fonds investis en actions, sans garantie",
                `Revenus variables ; prix de part moyen en baisse de ${pct(Math.abs(scpi.variationPrixPart2025))} en 2025 ; indicateur de risque du document d'informations clés de 1 à ${scpi.dicIndicateurRisqueEchelle}`,
                "Vacance, impayés, travaux, baisse de la valeur du bien ; concentration sur un seul actif, éventuellement financé par un crédit",
                "Perte en capital possible selon les supports ; dépend des fonds proposés par l'entreprise",
              ],
              [
                "Frais",
                "Frais sur versement, de gestion, des supports, d'arbitrage ; frais de transfert encadrés",
                "Frais sur versement, de gestion, des supports, d'arbitrage",
                "Frais de courtage et de tenue de compte, frais des supports",
                `Frais de souscription (de ${scpi.fraisSouscriptionAmfMin} % à ${scpi.fraisSouscriptionAmfMax} % cités par l'AMF) et de gestion, prélevés sur les loyers`,
                "Frais d'acquisition (notaire), de gestion, d'entretien, d'expert-comptable pour le régime réel",
                "Frais de tenue de compte et des supports ; souvent en partie pris en charge par l'entreprise",
              ],
            ]}
          />
          <p>
            Les performances passées ne préjugent pas des performances futures. Les chiffres du secteur des SCPI sont des moyennes : ils ne disent rien de la SCPI que vous détiendriez. Une SCPI peut aussi être logée dans une assurance-vie ou un PER, ce qui change la fiscalité et la disponibilité (voir <LienSal slug="assurance-vie-scpi-lmnp-salaries" />). Pour l'épargne salariale, voir <LienSal slug="per-collectif-epargne-salariale-retraite" />.
          </p>
          <p>
            Côté transmission, l'assurance-vie bénéficie d'un régime propre : un abattement de {euros(IND_S15.avDecesAbattementParBeneficiaire)} par bénéficiaire s'applique pour les primes versées jusqu'à 70 ans (service-public.gouv.fr, fiche F22414). Les autres enveloppes suivent le droit commun de la succession ou le régime propre à leur contrat.
          </p>

          <h2 id="per-ou-immo">PER ou immobilier : en quoi diffèrent-ils vraiment ?</h2>
          <Reponse>
            Le PER échange de la disponibilité contre une déduction à l'entrée, reprise à la sortie ; il reste une épargne financière, sans gestion. L'immobilier (SCPI, LMNP) ne déduit rien à l'entrée mais peut produire des revenus, avec un risque de liquidité, de vacance et de baisse de valeur, et, en direct, une charge de gestion.
          </Reponse>
          <p>
            Cette lecture est générale : elle ne vaut pas recommandation. Notre guide <Link to="/guide/per-vs-assurance-vie-retraite">PER vs assurance-vie</Link> et <Link to="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</Link> détaillent des cas chiffrés, avec leurs hypothèses affichées. Pour un tour d'horizon des solutions hors PER, voir aussi <Link to="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</Link>.
          </p>

          <h2 id="pour-qui">Pour qui, pour qui pas : comment lire chaque enveloppe ?</h2>
          <Reponse>
            Chaque enveloppe correspond à un besoin : déduire des versements pour préparer la retraite (PER), garder une épargne disponible et transmissible (assurance-vie), investir en actions (PEA), obtenir des revenus fonciers sans gérer de bien (SCPI), louer un bien meublé (LMNP), profiter de l'abondement de l'employeur (épargne salariale). Elle convient moins quand ce besoin n'est pas le sien.
          </Reponse>
          <Tableau
            legende="Lecture générale, sans classement ni conseil personnalisé"
            colonnes={["Enveloppe", "Peut répondre à un besoin de…", "Moins adaptée si…"]}
            lignes={[
              ["PER", "réduire l'impôt d'une année à forte imposition, constituer une épargne dédiée à la retraite", "l'épargne peut être nécessaire avant la retraite hors cas légaux, ou si l'imposition actuelle est faible"],
              ["Assurance-vie", "disposer d'une épargne disponible, organiser une transmission, diversifier les supports", "on attend un avantage fiscal à l'entrée, ou on ne supporte pas le risque de perte sur les unités de compte"],
              ["PEA", "investir en actions sur le long terme avec une fiscalité allégée après cinq ans", "on a besoin de la somme avant cinq ans, ou on ne supporte pas les variations des marchés actions"],
              ["SCPI", "obtenir des revenus fonciers sans gérer de bien, mutualiser le risque locatif", "on a besoin de liquidité, on ne supporte pas la variation du prix de part, ou la fiscalité des revenus fonciers pèse déjà lourd"],
              ["LMNP", "diversifier vers un bien en direct, avec une fiscalité de loyers meublés", "on ne souhaite pas gérer un bien, s'endetter ou concentrer l'épargne sur un seul actif"],
              ["Épargne salariale", "bénéficier de l'abondement de l'entreprise et de la participation ou de l'intéressement", "l'entreprise n'a pas d'accord ou n'abonde pas, ou l'on a besoin de disponibilité avant le délai de blocage"],
            ]}
          />

          <h2 id="statut">Qu'est-ce qui change pour un salarié dans cette comparaison ?</h2>
          <Reponse>
            Un salarié cotise déjà au régime général et à l'Agirc-Arrco, dont la pension remplace une partie seulement du salaire. Son plafond de déduction PER repose sur ses revenus d'activité, et l'épargne salariale peut s'y ajouter. L'épargne facultative complète la pension sans la remplacer ; elle se juge donc au regard de l'écart attendu.
          </Reponse>
          <p>
            Le niveau de pension obligatoire se situe dans <LienSal slug="pension-moyenne-taux-remplacement-salaries" />. Pour situer votre propre situation, notre <Link to="/simulateur-retraite">simulateur retraite</Link> offre un premier ordre de grandeur, et <LienSal slug="offre-bilan-retraite-salaries" /> décrit un bilan complet qui met ces enveloppes en regard de votre situation.
          </p>

          <ARetenir
            points={[
              "Le PER est la seule des enveloppes comparées qui déduit les versements ; ce que l'on gagne à l'entrée se paie par le blocage et la fiscalité à la sortie.",
              "L'assurance-vie et le PEA restent disponibles ; la SCPI et le LMNP relèvent d'un risque immobilier et d'une liquidité limitée. Aucun rendement n'est garanti, et les frais comptent.",
              "L'épargne salariale a ses propres plafonds et délais de blocage, et l'abondement n'existe que si l'accord d'entreprise le prévoit.",
              "Aucun classement universel : le choix dépend de la tranche d'imposition, de la pension obligatoire attendue, de l'horizon et du besoin de liquidité.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "service-public.gouv.fr — Assurance-vie : fiscalité, fiche F22414", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" },
              { label: "service-public.gouv.fr — Prélèvements sociaux sur les revenus du capital, fiche F2329", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329" },
              { label: "service-public.gouv.fr — Location meublée : régimes d'imposition, fiche F32744", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32744" },
              { label: "impots.gouv.fr — Épargne retraite", url: "https://www.impots.gouv.fr/particulier/epargne-retraite" },
              { label: "BOFiP — Déduction des versements d'épargne retraite (BOI-IR-BASE-20-50-20)", url: "https://bofip.impots.gouv.fr" },
              { label: "ASPIM — Communiqués sur le marché des SCPI (10 février et 5 août 2026)", url: "https://www.aspim.fr" },
              { label: "AMF — Investir dans une SCPI", url: "https://www.amf-france.org/fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "per-individuel-salarie",
              "deduction-fiscale-retraite-salaries",
              "assurance-vie-scpi-lmnp-salaries",
              "per-collectif-epargne-salariale-retraite",
              "offre-bilan-retraite-salaries",
              "pension-moyenne-taux-remplacement-salaries",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Faire un bilan retraite"],
              ["/guide/per-vs-assurance-vie-retraite", "PER vs assurance-vie"],
              ["/guide/per-ou-immobilier-locatif", "PER ou immobilier locatif"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
