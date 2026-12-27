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
        sub="PER, assurance-vie, PEA, SCPI, location meublée, épargne salariale : l'impôt à chaque étape, le moment où vous récupérez l'argent, les frais et ce que vous pouvez perdre."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour un salarié, le PER est le placement qui fait baisser l'impôt l'année du versement, en échange d'un blocage jusqu'à la retraite, sauf cas prévus par la loi. L'assurance-vie, le PEA, les SCPI et le LMNP (location meublée non professionnelle) ne donnent droit à aucune déduction. Ils se distinguent par la disponibilité de l'argent, le risque, les frais et l'impôt sur les gains. L'épargne salariale, elle, est alimentée par l'entreprise. Sources officielles consultées en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["criteres", "Les six critères de la comparaison"],
              ["entree", "L'impôt au versement et pendant la détention"],
              ["sortie", "L'impôt à la sortie"],
              ["liquidite", "Disponibilité, risques et frais"],
              ["per-ou-immo", "PER ou immobilier : en quoi diffèrent-ils ?"],
              ["pour-qui", "À qui convient chaque placement"],
              ["statut", "Ce que change le statut de salarié"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Enveloppe d'épargne">
            le cadre juridique et fiscal dans lequel on loge un placement : PER, contrat d'assurance-vie, PEA, parts de SCPI, location meublée… C'est lui qui fixe l'impôt, la disponibilité et la transmission, quel que soit le support choisi à l'intérieur.
          </Definition>
          <Definition terme="Fiscalité à l'entrée, en cours de vie, à la sortie">
            les trois moments où l'impôt peut intervenir. Au versement, avec une déduction éventuelle ; pendant la détention, sur les revenus perçus ; au retrait ou à la vente, sur le capital ou sur les gains.
          </Definition>

          <h2 id="criteres">Les six critères de la comparaison</h2>
          <Reponse>
            Nous regardons l'impôt au versement, pendant la détention et à la sortie, puis la disponibilité de l'argent, le risque et les frais. Aucun placement n'est le meilleur sur les six points. Ce que l'on gagne au départ se paie souvent plus tard, par un blocage ou par un impôt au moment du retrait.
          </Reponse>
          <p>
            Les tableaux donnent les règles générales, lues en {C.dateConsultation}. Ils ne connaissent ni votre revenu, ni votre patrimoine, ni votre projet. Trois guides détaillent chaque famille : le <LienSal slug="per-individuel-salarie">PER individuel du salarié</LienSal>, le <LienSal slug="per-collectif-epargne-salariale-retraite">PER collectif et l'épargne salariale</LienSal>, et <LienSal slug="assurance-vie-scpi-lmnp-salaries">l'assurance-vie, les SCPI et le LMNP</LienSal>.
          </p>

          <h2 id="entree">L'impôt au versement et pendant la détention</h2>
          <Reponse>
            Seuls les versements sur un PER se déduisent du revenu imposable, dans la limite d'un plafond. L'assurance-vie, le PEA, les SCPI et le LMNP n'offrent rien au départ. Ensuite, les gains de l'assurance-vie et du PEA ne sont pas imposés tant que vous ne retirez rien, alors que les loyers de SCPI et de LMNP le sont chaque année.
          </Reponse>
          <Tableau
            legende={`Versement et détention : règles générales lues en ${C.dateConsultation}. Les conditions exactes figurent dans chaque contrat.`}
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
            La déduction du PER reporte l'impôt à plus tard. Ce que vous y gagnez tient à l'écart entre votre tranche d'imposition au moment du versement et celle du retrait. Prenons un versement de {euros(C.versementExemple)}, déduit à une tranche de {C.tmiEntreeExemple} % : l'impôt de l'année baisse de {euros(economie)}. Si le capital est ensuite taxé à {C.tmiSortieExemple} % à la sortie, l'impôt sur ce versement sera de {euros(impotSortie)}, hors gains. Si votre tranche reste la même, l'écart disparaît. Le calcul complet est dans notre guide sur la <LienSal slug="deduction-fiscale-retraite-salaries">déduction fiscale du salarié</LienSal>.
          </p>

          <h2 id="sortie">L'impôt à la sortie</h2>
          <Reponse>
            Sur un PER, le capital déduit est imposé au barème de l'impôt sur le revenu et les gains au prélèvement forfaitaire. L'assurance-vie allège l'impôt sur les gains après {AV_RACHAT.dureeTauxReduitAnnees} ans. Le PEA en dispense après {FISCALITE.peaExonerationIRApres} ans, prélèvements sociaux mis à part. La revente de SCPI ou d'un LMNP relève des plus-values immobilières.
          </Reponse>
          <Tableau
            legende={`Sortie : règles générales lues en ${C.dateConsultation}. Le taux des prélèvements sociaux n'est pas le même partout.`}
            colonnes={["Placement", "Imposition à la sortie"]}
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
            Les taux de prélèvements sociaux ont été relevés en décembre 2026 : l'assurance-vie et les revenus fonciers ont le leur, le PER et le PEA un autre. La fiche Service-public F2329 permet de les contrôler le jour de votre opération. Pour le PEA, le plafond de versements et la clôture en cas de retrait avant cinq ans connaissent des exceptions légales, décrites sur la fiche Service-public consacrée au PEA. Son exonération ne porte que sur l'impôt sur le revenu. Pour le LMNP, la date d'application de la réintégration des amortissements et d'éventuels amendements ultérieurs se confirment sur le BOFiP. Quant au PER, la sortie varie selon l'origine des versements, comme l'explique le guide du <LienSal slug="per-individuel-salarie">PER individuel</LienSal>.
          </p>

          <h2 id="liquidite">Disponibilité, risques et frais</h2>
          <Reponse>
            L'argent d'une assurance-vie reste en principe disponible, celui d'un PEA l'est après cinq ans. Le PER est bloqué jusqu'à la retraite, hors cas légaux. Pour sortir d'une SCPI ou d'un LMNP, il faut vendre, sans garantie de délai ni de prix. Les frais et la nature du risque changent aussi d'un placement à l'autre.
          </Reponse>
          <Tableau
            legende={`Disponibilité, risques et frais. Les chiffres de marché de la SCPI sont des moyennes sectorielles (ASPIM, 2026).`}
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
            Les chiffres du secteur des SCPI sont des moyennes. Ils ne disent rien de celle que vous détiendriez. Une SCPI peut aussi être logée dans une assurance-vie ou un PER, ce qui change l'impôt et la disponibilité : voyez le guide <LienSal slug="assurance-vie-scpi-lmnp-salaries">assurance-vie, SCPI, LMNP</LienSal>. Les délais et les plafonds propres au PEE et au PER collectif sont dans celui sur <LienSal slug="per-collectif-epargne-salariale-retraite">l'épargne salariale</LienSal>.
          </p>
          <p>
            Pour transmettre, l'assurance-vie a ses propres règles. Un abattement de {euros(IND_S15.avDecesAbattementParBeneficiaire)} par bénéficiaire s'applique aux primes versées jusqu'à 70 ans (service-public.gouv.fr, fiche F22414). Les autres placements suivent le droit commun de la succession ou le régime propre à leur contrat.
          </p>

          <h2 id="per-ou-immo">PER ou immobilier : en quoi diffèrent-ils ?</h2>
          <Reponse>
            Avec un PER, vous renoncez à disposer de l'argent et vous obtenez une déduction, reprise à la sortie. C'est une épargne financière, sans gestion. L'immobilier ne fait rien déduire au versement mais peut rapporter des loyers. Il expose à la vacance, à une baisse de valeur et à une revente lente, avec un bien à gérer en LMNP.
          </Reponse>
          <p>
            Deux guides donnent des cas chiffrés, avec leurs hypothèses : <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link> et <Link to="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</Link>. Si le blocage du PER vous arrête, lisez plutôt <Link to="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</Link>.
          </p>

          <h2 id="pour-qui">À qui convient chaque placement</h2>
          <Reponse>
            Partez de ce que vous cherchez. Déduire des versements en vue de la retraite : PER. Garder l'argent disponible et préparer une transmission : assurance-vie. Investir en actions : PEA. Percevoir des loyers sans gérer de bien : SCPI. Louer un meublé : LMNP. Profiter de l'abondement de l'employeur : épargne salariale.
          </Reponse>
          <Tableau
            legende="Usages habituels et contre-indications"
            colonnes={["Placement", "Utile pour…", "Peu adapté si…"]}
            lignes={[
              ["PER", "réduire l'impôt d'une année à forte imposition, constituer une épargne dédiée à la retraite", "l'épargne peut être nécessaire avant la retraite hors cas légaux, ou si l'imposition actuelle est faible"],
              ["Assurance-vie", "disposer d'une épargne disponible, organiser une transmission, diversifier les supports", "on attend un avantage fiscal à l'entrée, ou on ne supporte pas le risque de perte sur les unités de compte"],
              ["PEA", "investir en actions sur le long terme avec une fiscalité allégée après cinq ans", "on a besoin de la somme avant cinq ans, ou on ne supporte pas les variations des marchés actions"],
              ["SCPI", "obtenir des revenus fonciers sans gérer de bien, mutualiser le risque locatif", "on a besoin de liquidité, on ne supporte pas la variation du prix de part, ou la fiscalité des revenus fonciers pèse déjà lourd"],
              ["LMNP", "diversifier vers un bien en direct, avec une fiscalité de loyers meublés", "on ne souhaite pas gérer un bien, s'endetter ou concentrer l'épargne sur un seul actif"],
              ["Épargne salariale", "bénéficier de l'abondement de l'entreprise et de la participation ou de l'intéressement", "l'entreprise n'a pas d'accord ou n'abonde pas, ou l'on a besoin de disponibilité avant le délai de blocage"],
            ]}
          />

          <h2 id="statut">Ce que change le statut de salarié</h2>
          <Reponse>
            Vous cotisez déjà au régime général et à l'Agirc-Arrco, dont les pensions ne remplacent qu'une partie du salaire. Votre plafond de déduction PER se calcule sur vos revenus d'activité, et l'épargne salariale peut s'y ajouter si votre entreprise en propose une. Le montant à épargner se déduit de ce qui manquera à la retraite.
          </Reponse>
          <p>
            Pour connaître ce manque, regardez d'abord les repères de <LienSal slug="pension-moyenne-taux-remplacement-salaries">pension moyenne et de taux de remplacement</LienSal>, puis faites un premier calcul avec le <Link to="/simulateur-retraite">simulateur retraite</Link>. Le <LienSal slug="offre-bilan-retraite-salaries">bilan retraite pour salariés</LienSal> reprend ensuite ces six placements avec vos chiffres.
          </p>

          <ARetenir
            titre="Par quoi commencer"
            points={[
              "Vous êtes nettement plus imposé aujourd'hui que vous ne le serez à la retraite, et vous n'aurez pas besoin de la somme avant : étudiez d'abord le PER.",
              "Vous pourriez avoir besoin de l'argent en cours de route : l'assurance-vie, ou un PEA une fois les cinq ans passés, avec un risque de perte sur les supports non garantis.",
              "Votre employeur abonde : lisez l'accord d'entreprise avant d'ouvrir quoi que ce soit ailleurs. L'abondement n'existe que si cet accord le prévoit.",
              "Vous voulez des loyers : la SCPI évite la gestion, le LMNP non. Dans les deux cas, la valeur peut baisser et la revente traîner.",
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
      <CtaBanner title="Vous hésitez entre deux placements ? Parlons-en 15 minutes." />
    </>
  );
}
