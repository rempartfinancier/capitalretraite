import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { AV_RACHAT, FISCALITE, IMMO, PER_PLAFOND, euros, pct } from "../../components/hypotheses.js";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import { IND_S09, IND_S15, IND_S23 as C } from "../../components/hypotheses-ind.js";
import meta from "./ComparatifEnveloppes.meta.js";

export default function ComparatifEnveloppes() {
  const ps = FISCALITE.prelevementsSociaux;
  const pfuPer = Math.round((FISCALITE.pfuIR + ps.per) * 10) / 10;
  const pfuAv = Math.round((FISCALITE.pfuIR + ps.assuranceVie) * 10) / 10;
  const scpi = IMMO.scpiMarche;
  const plancher = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);
  const ex = {
    versement: IND_S09.exempleVersement,
    tmiEntree: IND_S09.exempleTmi,
    tmiSortie: IND_S09.exempleTmiSortie,
  };
  const economie = Math.round((ex.versement * ex.tmiEntree) / 100);
  const impotSortie = Math.round((ex.versement * ex.tmiSortie) / 100);
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Quatre enveloppes lues critère par critère : déduction, fiscalité, disponibilité, risque, frais et transmission. Sans classement, sans promesse de rendement."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour un indépendant (TNS), le PER est la seule enveloppe encore proposée qui permet de déduire ses versements ; le Madelin n'existe
            plus que pour les contrats ouverts avant le {PL_S11.dateFermetureMadelin}. L'assurance-vie et la SCPI n'offrent pas de déduction,
            mais diffèrent par la disponibilité, le risque, les frais et la transmission. Aucune n'est « la meilleure » : chacune répond à un
            besoin différent. Sources officielles consultées en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["criteres", "Quels critères comparer ?"],
              ["entree-sortie", "Fiscalité à l'entrée et à la sortie"],
              ["liquidite-risque", "Disponibilité, risque et frais"],
              ["transmission", "Et pour la transmission ?"],
              ["per-ou-av", "PER ou assurance-vie : en quoi diffèrent-ils ?"],
              ["pour-qui", "Pour qui, pour qui pas ?"],
              ["statut", "Ce que change le statut d'indépendant"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Enveloppe d'épargne">
            Cadre juridique et fiscal (PER, contrat d'assurance-vie, détention de parts de SCPI…) dans lequel on loge un placement, qui détermine
            la fiscalité, la disponibilité et la transmission indépendamment du support choisi.
          </Definition>
          <Definition terme="TNS (travailleur non salarié)">
            Indépendant affilié au régime des non-salariés : artisan, commerçant, micro-entrepreneur ou gérant majoritaire de SARL ou d'EURL. Le
            dirigeant assimilé salarié (président de SAS ou de SASU) relève d'un autre régime, avec d'autres règles de déduction.
          </Definition>

          <h2 id="criteres">Quels critères comparer entre PER, Madelin, assurance-vie et SCPI ?</h2>
          <Reponse>
            Six critères structurent la comparaison : la déduction fiscale à l'entrée, la fiscalité à la sortie, la disponibilité de l'épargne,
            le risque, les frais et la transmission. Aucune enveloppe ne l'emporte sur tous : un avantage à l'entrée se paie souvent par un
            blocage ou une taxation à la sortie. Les tableaux suivants les mettent en regard sans les hiérarchiser.
          </Reponse>
          <p>
            Cette page présente des règles générales en {C.dateConsultation}. Elle ne tient pas compte de votre bénéfice, de votre statut ni de votre
            patrimoine : les hypothèses de chaque exemple sont affichées, et aucun rendement n'est promis. Le Madelin n'est plus souscriptible
            depuis le {PL_S11.dateFermetureMadelin} : la colonne correspondante ne concerne que les contrats déjà ouverts (voir{" "}
            <LienInd slug="per-madelin-tns-independants" />).
          </p>

          <h2 id="entree-sortie">Quelle fiscalité à l'entrée et à la sortie pour chaque enveloppe ?</h2>
          <Reponse>
            Seul le PER, et le Madelin déjà ouvert, permet de déduire les versements du revenu imposable, dans la limite d'un plafond. En
            contrepartie, la sortie est taxée. L'assurance-vie et la SCPI n'offrent aucune déduction : leur fiscalité porte sur les gains à la
            sortie ou sur les revenus perçus, selon des règles propres à chacune.
          </Reponse>
          <Tableau
            legende={`Fiscalité — règles générales, lues en ${C.dateConsultation} ; les conditions exactes dépendent du contrat et de la situation`}
            colonnes={["Critère", "PER individuel", "Madelin existant", "Assurance-vie", "SCPI en direct"]}
            lignes={[
              [
                "Déduction à l'entrée",
                `Oui par principe (option de non-déduction), dans la limite d'un plafond ; plus de déduction à partir de ${PER_PLAFOND.ageFinDeduction} ans`,
                "Oui, dans les limites du régime Madelin ; plus de nouveau contrat",
                "Non",
                "Non",
              ],
              [
                "Imposition pendant la détention",
                "Aucune sur les gains tant que rien n'est retiré",
                "Aucune sur les gains tant que rien n'est retiré",
                "Aucune sur les gains tant que rien n'est racheté",
                `Revenus fonciers au barème de l'impôt sur le revenu, avec prélèvements sociaux de ${pct(ps.immobilier)}`,
              ],
              [
                "Imposition à la sortie",
                `Versements déduits : capital au barème de l'impôt sur le revenu ; gains : prélèvement forfaitaire (${pct(pfuPer)} avec les prélèvements sociaux de ${pct(ps.per)}). Versements non déduits : seuls les gains sont taxés`,
                "Selon le contrat ; conçu historiquement pour une sortie en rente, imposée selon les règles des pensions",
                `Gains avant ${AV_RACHAT.dureeTauxReduitAnnees} ans : ${pct(pfuAv)} (prélèvement forfaitaire et prélèvements sociaux de ${pct(ps.assuranceVie)}) ; après ${AV_RACHAT.dureeTauxReduitAnnees} ans, taux d'impôt réduit à ${pct(FISCALITE.avTauxReduitApres8Ans)} jusqu'à ${euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes, avec un abattement annuel sur les gains de ${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule) ou ${euros(FISCALITE.avAbattementAnnuelCouple)} (couple)`,
                `Plus-value immobilière des particuliers : ${pct(IMMO.scpiFiscalite.pvIR)} d'impôt, avec abattements pour durée de détention`,
              ],
            ]}
          />
          <p>
            Pour un PER, la déduction est un report d'imposition plus qu'un gain acquis : elle dépend de la tranche marginale d'imposition au moment
            du versement, puis de celle de la sortie. Exemple illustratif, aux hypothèses affichées : pour un versement de {euros(ex.versement)} déduit
            à une tranche de {ex.tmiEntree} %, l'impôt de l'année baisse de {euros(economie)} ; si la sortie du capital est ensuite taxée à{" "}
            {ex.tmiSortie} %, elle représente {euros(impotSortie)} d'impôt sur ce versement, hors gains. Ce n'est ni une projection ni un cas réel.
            Le calcul du plafond d'un indépendant est détaillé dans <LienInd slug="deduction-fiscale-retraite-independants" />. Fiscalité, taux et
            conditions pouvant évoluer, vérifiez-les à la date de votre opération.
          </p>

          <h2 id="liquidite-risque">Que comparer côté disponibilité, risque et frais ?</h2>
          <Reponse>
            L'assurance-vie reste en principe disponible ; le PER et le Madelin sont bloqués jusqu'à la retraite hors cas légaux ou contractuels ;
            la SCPI dépend d'une revente dont le délai et le prix ne sont pas garantis. Chaque enveloppe comporte des risques propres (perte en
            capital, baisse du prix des parts) et des frais qui réduisent le résultat.
          </Reponse>
          <Tableau
            legende="Disponibilité, risque et frais — à comparer contrat par contrat ; les chiffres de marché de la SCPI sont des moyennes sectorielles"
            colonnes={["Critère", "PER individuel", "Madelin existant", "Assurance-vie", "SCPI en direct"]}
            lignes={[
              [
                "Disponibilité",
                "Bloqué jusqu'à la retraite, sauf cas légaux (résidence principale, invalidité, décès du conjoint, surendettement…)",
                "Selon le contrat ; en principe bloqué jusqu'à la retraite",
                "Rachat possible à tout moment, avec une fiscalité sur la part de gains",
                `Revente des parts soumise au marché ; au 30 juin 2026, des parts en attente de retrait représentent ${pct(scpi.partsEnAttenteS12026Pct)} de la capitalisation du secteur (ASPIM) ; durée de détention usuelle indiquée par l'AMF : ${IND_S15.scpiDureeRecommandee}`,
              ],
              [
                "Risque",
                "Perte en capital possible sur les unités de compte ; garantie éventuelle sur le fonds en euros selon le contrat",
                "Selon le contrat (garanties anciennes éventuelles)",
                "Perte en capital possible sur les unités de compte ; garantie éventuelle sur le fonds en euros selon le contrat",
                `Revenus variables ; prix de part moyen en baisse de ${pct(Math.abs(scpi.variationPrixPart2025))} en 2025 (ASPIM) ; indicateur de risque du document d'informations clés sur une échelle de 1 à ${scpi.dicIndicateurRisqueEchelle}`,
              ],
              [
                "Frais",
                "Frais sur versement, de gestion, des supports, d'arbitrage ; frais de transfert encadrés",
                `Selon le contrat ; frais de transfert vers un PER plafonnés à ${PL_S11.fraisTransfertMadelinMaxPct} % de l'épargne si le Madelin a moins de ${PL_S11.anneesFraisTransfertMadelin} ans`,
                "Frais sur versement, de gestion, des supports, d'arbitrage",
                "Frais de souscription et de gestion (prélevés sur les loyers), précisés dans le document d'informations clés de la SCPI",
              ],
            ]}
          />
          <p>
            Les performances passées ne préjugent pas des performances futures. Les chiffres du secteur des SCPI sont des moyennes : ils ne disent rien
            de la SCPI que vous détiendriez. Une SCPI peut aussi être logée dans un contrat d'assurance-vie ou un PER, ce qui change la fiscalité et la
            disponibilité : voir <LienInd slug="assurance-vie-scpi-lmnp-independants" />, qui traite aussi du LMNP.
          </p>

          <h2 id="transmission">Comment ces enveloppes sont-elles transmises ?</h2>
          <Reponse>
            L'assurance-vie bénéficie d'un régime propre : pour les primes versées jusqu'à 70 ans, un abattement par bénéficiaire s'applique avant
            taxation. Les parts de SCPI entrent dans la succession selon le droit commun. Le PER et le Madelin suivent un régime qui dépend de la
            nature du contrat et de la date du décès ; le contrat précise les modalités.
          </Reponse>
          <p>
            Pour l'assurance-vie, l'abattement est de {euros(IND_S15.avDecesAbattementParBeneficiaire)} par bénéficiaire pour les primes versées
            jusqu'à 70 ans, et de {euros(IND_S15.avDecesAbattementApres70Ans)} au total pour l'ensemble des bénéficiaires sur les primes versées
            après 70 ans (service-public.gouv.fr, fiche F22414). La désignation du bénéficiaire reste libre dans la clause du contrat. Pour le
            PER, la situation varie selon qu'il s'agit d'un PER assurantiel ou d'un PER compte-titres et selon que le décès intervient avant ou
            après le début de la sortie : le contrat ou un notaire permet de la vérifier.
          </p>

          <h2 id="per-ou-av">PER ou assurance-vie : en quoi diffèrent-ils vraiment ?</h2>
          <Reponse>
            Le PER échange de la disponibilité contre une déduction à l'entrée, reprise à la sortie ; l'assurance-vie conserve la disponibilité mais
            n'offre aucune déduction. Le PER s'adresse à une épargne dédiée à la retraite, avec une déduction d'autant plus sensible que la tranche
            d'imposition est élevée ; l'assurance-vie, à une épargne dont l'usage reste ouvert.
          </Reponse>
          <p>
            Cette lecture est générale : elle ne vaut pas recommandation. Pour un indépendant aux revenus irréguliers, un PER pèse sur la trésorerie
            parce qu'il est bloqué ; une assurance-vie pèse sur la fiscalité du revenu parce qu'elle n'est pas déductible. Notre guide{" "}
            <Link to="/guide/per-vs-assurance-vie-retraite">PER vs assurance-vie</Link> et son prolongement{" "}
            <Link to="/guide/per-ou-assurance-vie-selon-age-et-tmi">selon l'âge et la TMI</Link> détaillent des cas chiffrés, avec leurs hypothèses.
          </p>

          <h2 id="pour-qui">Pour qui, pour qui pas : comment lire chaque enveloppe ?</h2>
          <Reponse>
            Chaque enveloppe correspond à un besoin : déduire des versements pour préparer la retraite (PER), conserver un contrat ancien
            (Madelin), garder une épargne disponible et transmissible (assurance-vie), obtenir des revenus fonciers sans gérer de bien (SCPI). Elle
            devient moins adaptée quand ce besoin n'est pas le sien ou que la contrepartie est difficile à supporter.
          </Reponse>
          <Tableau
            legende="Lecture générale, sans classement ni conseil personnalisé"
            colonnes={["Enveloppe", "Peut répondre à un besoin de…", "Moins adaptée si…"]}
            lignes={[
              ["PER individuel", "réduire l'impôt d'une année à forte imposition, constituer une épargne dédiée à la retraite", "l'épargne peut être nécessaire avant la retraite hors cas légaux, ou si l'imposition actuelle est faible"],
              ["Madelin existant", "conserver un contrat ancien, éventuellement avec des garanties ou une ancienneté appréciées", "le contrat est coûteux ou peu flexible : une comparaison avec un PER se justifie, sans transfert automatique"],
              ["Assurance-vie", "disposer d'une épargne disponible, organiser une transmission, diversifier les supports", "on attend un avantage fiscal à l'entrée, ou on ne supporte pas le risque de perte sur les unités de compte"],
              ["SCPI", "obtenir des revenus fonciers sans gérer de bien, mutualiser le risque locatif", "on a besoin de liquidité, on ne supporte pas la variation du prix de part, ou la fiscalité des revenus fonciers pèse déjà lourd"],
            ]}
          />

          <h2 id="statut">Qu'est-ce qui change pour un indépendant par rapport à un salarié ?</h2>
          <Reponse>
            Un indépendant tire la plus grande part de son revenu et de son patrimoine de la même entreprise, ses revenus sont souvent irréguliers,
            et son statut modifie la déduction possible : le plafond du PER d'un travailleur non salarié repose sur son bénéfice, avec un complément
            de {IND_S09.complementTnsPct} % entre 1 et {PER_PLAFOND.multiplePassMaximum} fois le plafond de la sécurité sociale.
          </Reponse>
          <p>
            Le plafond de déduction a un plancher, égal à {PER_PLAFOND.tauxPlancherPass} % du plafond de la sécurité sociale de l'année précédente
            ({euros(plancher)} pour les versements 2026), et le plafond non utilisé peut, sous conditions, être reporté sur les années suivantes ; la durée et les modalités du report se lisent au BOFiP (BOI-IR-BASE-20-50-20 et
            BOI-IR-BASE-20-50-30). Pour un gérant ou un dirigeant qui se rémunère en salaire et en dividendes, le mode de rémunération change l'assiette :
            voir <LienInd slug="salaire-dividendes-retraite-dirigeant" />. Le niveau de pension obligatoire, qu'une épargne facultative
            complète sans le remplacer, se situe dans <LienInd slug="pension-moyenne-taux-remplacement-independants" />. Pour situer votre propre
            situation, notre <Link to="/simulateur-retraite">simulateur retraite</Link> offre un premier ordre de grandeur, et{" "}
            <LienInd slug="offre-bilan-retraite-independants" /> décrit un bilan complet.
          </p>

          <ARetenir
            points={[
              `Le PER est la seule enveloppe proposée aujourd'hui qui déduit les versements ; le Madelin n'est plus souscriptible depuis le ${PL_S11.dateFermetureMadelin}.`,
              "Ce que l'on gagne à l'entrée (déduction) se paie par le blocage et la fiscalité à la sortie ; l'assurance-vie, disponible, n'offre pas de déduction.",
              "La SCPI relève d'un risque immobilier et d'une liquidité limitée ; aucun rendement n'est garanti, et les frais comptent.",
              "Aucun classement universel : le choix dépend du statut, du bénéfice, de la retraite obligatoire acquise, de l'horizon et du besoin de liquidité.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "service-public.gouv.fr — Assurance-vie : fiscalité, fiche F22414", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" },
              { label: "service-public.gouv.fr — Prélèvements sociaux sur les revenus du capital, fiche F2329", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329" },
              { label: "impots.gouv.fr — Épargne retraite", url: "https://www.impots.gouv.fr/particulier/epargne-retraite" },
              { label: "BOFiP — Déduction des versements d'épargne retraite (BOI-IR-BASE-20-50-20)", url: "https://bofip.impots.gouv.fr" },
              { label: "ASPIM — Communiqués sur le marché des SCPI (10 février et 5 août 2026)", url: "https://www.aspim.fr" },
              { label: "AMF — Investir dans une SCPI", url: "https://www.amf-france.org/fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "per-madelin-tns-independants",
              "deduction-fiscale-retraite-independants",
              "assurance-vie-scpi-lmnp-independants",
              "salaire-dividendes-retraite-dirigeant",
              "offre-bilan-retraite-independants",
              "pension-moyenne-taux-remplacement-independants",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Faire un bilan retraite"],
              ["/guide/per-vs-assurance-vie-retraite", "PER vs assurance-vie"],
              ["/guide/lmnp-ou-locatif-nu", "LMNP ou locatif nu"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
