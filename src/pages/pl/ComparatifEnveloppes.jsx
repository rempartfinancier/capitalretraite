import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { AV_RACHAT, FISCALITE, IMMO, TRANSMISSION, euros, pct } from "../../components/hypotheses.js";
import { PL_S11 } from "../../components/hypotheses-pl.js";
import meta from "./ComparatifEnveloppes.meta.js";

export default function ComparatifEnveloppes() {
  const ps = FISCALITE.prelevementsSociaux;
  const pfuPer = Math.round((FISCALITE.pfuIR + ps.per) * 10) / 10;
  const pfuAv = Math.round((FISCALITE.pfuIR + ps.assuranceVie) * 10) / 10;
  const scpi = IMMO.scpiMarche;
  const lmnp = IMMO.lmnp;
  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Cinq façons d'épargner comparées point par point : fiscalité à l'entrée et à la sortie, disponibilité, risque, frais et transmission."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un libéral qui veut déduire ses versements n'a plus qu'une possibilité : le PER. Le Madelin ne concerne que les contrats déjà ouverts. L'assurance-vie, elle, ne donne aucune déduction mais reste disponible et se transmet bien. La SCPI et le LMNP apportent des loyers, avec un risque immobilier et une revente parfois lente. Sources officielles consultées en décembre 2026.
          </EnBref>
          <Sommaire
            items={[
              ["criteres", "Quels critères comparer ?"],
              ["entree-sortie", "Fiscalité à l'entrée et à la sortie"],
              ["liquidite-risque", "Disponibilité, risque et frais"],
              ["transmission", "Et pour la transmission ?"],
              ["per-ou-av", "PER ou assurance-vie : en quoi diffèrent-ils ?"],
              ["pour-qui", "À qui convient chaque placement ?"],
              ["liberal", "Libéral ou salarié : qu'est-ce qui change ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Enveloppe d'épargne">
            Cadre juridique et fiscal (PER, assurance-vie, détention de parts de SCPI, location meublée…) dans lequel on loge un placement, qui
            détermine la fiscalité, la disponibilité et la transmission indépendamment du support choisi.
          </Definition>

          <h2 id="criteres">Quels critères comparer entre PER, assurance-vie, SCPI et LMNP ?</h2>
          <Reponse>
            Regardez six points : la déduction fiscale à l'entrée, la fiscalité à la sortie, la disponibilité de l'épargne, le risque, les frais et la transmission. Aucun placement ne gagne sur tous : un avantage à l'entrée se paie souvent par un blocage ou par un impôt à la sortie. Commencez par celui qui compte le plus pour vous.
          </Reponse>
          <p>
            Les règles présentées ici sont celles de décembre 2026. Elles sont générales et ne tiennent pas compte de votre revenu, de votre caisse ni de votre patrimoine. Le Madelin n'est plus souscriptible depuis le {PL_S11.dateFermetureMadelin} : sa colonne ne concerne que les contrats déjà ouverts (voir{" "} <LienPL slug="per-madelin-liberaux" />).
          </p>

          <h2 id="entree-sortie">Quelle fiscalité à l'entrée et à la sortie pour chaque placement ?</h2>
          <Reponse>
            Seul le PER (et le Madelin existant) permet de déduire les versements du revenu imposable, dans la limite d'un plafond. En contrepartie, la sortie est taxée. L'assurance-vie, la SCPI et le LMNP n'offrent aucune déduction : vous êtes imposé sur les revenus perçus ou sur les gains à la sortie, selon des règles propres à chacun.
          </Reponse>
          <Tableau
            legende="Fiscalité : règles générales, vérifiées en décembre 2026 ; les conditions exactes dépendent du contrat et de la situation"
            colonnes={["Critère", "PER individuel", "Madelin existant", "Assurance-vie", "SCPI en direct", "LMNP"]}
            lignes={[
              [
                "Déduction à l'entrée",
                "Oui par principe (option de non-déduction), dans la limite d'un plafond ; plus de déduction après " + PL_S11.ageFinDeduction + " ans",
                "Oui, dans les limites du régime Madelin ; plus de nouveau contrat",
                "Non",
                "Non",
                "Non",
              ],
              [
                "Imposition pendant la détention",
                "Aucune sur les gains tant que rien n'est retiré",
                "Aucune sur les gains tant que rien n'est retiré",
                "Aucune sur les gains tant que rien n'est racheté",
                `Revenus fonciers au barème, avec prélèvements sociaux de ${pct(ps.immobilier)}`,
                `Revenus meublés, avec prélèvements sociaux de ${pct(lmnp.psMeuble)} ; régime micro-BIC (abattement de ${lmnp.microBicLongueDureeAbattement} % jusqu'à ${euros(lmnp.microBicLongueDuree)} de recettes) ou réel`,
              ],
              [
                "Imposition à la sortie",
                `Versements déduits : capital au barème de l'IR ; gains : prélèvement forfaitaire (${pct(pfuPer)} avec les prélèvements sociaux de ${pct(ps.per)}). Versements non déduits : seuls les gains sont taxés`,
                "Selon le contrat ; historiquement conçu pour une sortie en rente imposée selon les règles des pensions",
                `Gains avant ${AV_RACHAT.dureeTauxReduitAnnees} ans : ${pct(pfuAv)} (prélèvement forfaitaire et prélèvements sociaux de ${pct(ps.assuranceVie)}) ; après ${AV_RACHAT.dureeTauxReduitAnnees} ans, taux d'IR réduit à ${pct(FISCALITE.avTauxReduitApres8Ans)} jusqu'à ${euros(AV_RACHAT.seuilPrimesTauxReduit)} de primes, avec un abattement annuel sur les gains de ${euros(FISCALITE.avAbattementAnnuelSeul)} (personne seule) ou ${euros(FISCALITE.avAbattementAnnuelCouple)} (couple)`,
                `Plus-value immobilière des particuliers : ${pct(IMMO.scpiFiscalite.pvIR)} d'impôt avec abattements pour durée de détention, exonération d'impôt après ${IMMO.scpiFiscalite.pvExonerationIRAnnees} ans`,
                "Plus-value des particuliers ; réintégration des amortissements dans le calcul de la plus-value pour les cessions depuis février 2025 (loi de finances pour 2025, art. 84) ; la date précise d'application se vérifie sur le texte officiel",
              ],
            ]}
          />
          <p>
            Avec un PER, vous reportez l'impôt : vous y gagnez si votre tranche à la sortie est plus basse qu'au moment du versement. Le calcul du plafond d'un indépendant est détaillé dans{" "}
            <LienPL slug="deduction-fiscale-retraite-liberaux" />. Les taux de prélèvements sociaux cités ({pct(ps.per)} pour le PER, {pct(ps.assuranceVie)} pour l'assurance-vie, {pct(ps.immobilier)} pour l'immobilier) sont ceux retenus à la date de cette page. Ils ont changé ces dernières années : la fiche F2329 de service-public.gouv.fr donne le taux en vigueur, à vérifier à la date de votre opération.
          </p>

          <h2 id="liquidite-risque">Lesquels sont disponibles, risqués ou chargés en frais ?</h2>
          <Reponse>
            L'assurance-vie reste en principe disponible ; le PER est bloqué jusqu'à la retraite hors cas légaux ; la SCPI et
            le LMNP dépendent d'une revente dont le délai et le prix ne sont pas garantis. Chacun a ses risques (perte en capital, baisse du prix des parts, logement vide) et ses frais, qui réduisent le résultat.
          </Reponse>
          <Tableau
            legende="Disponibilité, risque et frais : ordres de grandeur du marché, à vérifier contrat par contrat"
            colonnes={["Critère", "PER individuel", "Madelin existant", "Assurance-vie", "SCPI en direct", "LMNP"]}
            lignes={[
              [
                "Disponibilité",
                "Bloqué jusqu'à la retraite, sauf cas légaux (résidence principale, invalidité, décès du conjoint, surendettement…)",
                "Selon le contrat ; en principe bloqué jusqu'à la retraite",
                "Rachat possible à tout moment, avec une fiscalité sur la part de gains",
                `Revente des parts soumise au marché ; au 30 juin 2026, des parts en attente de retrait représentent ${pct(scpi.partsEnAttenteS12026Pct)} de la capitalisation du secteur (ASPIM)`,
                "Vente du bien, dans un délai et à un prix variables",
              ],
              [
                "Risque",
                "Perte en capital possible sur les unités de compte ; garantie éventuelle sur le fonds en euros selon le contrat",
                "Selon le contrat (garanties anciennes éventuelles)",
                "Perte en capital possible sur les unités de compte ; garantie éventuelle sur le fonds en euros selon le contrat",
                `Revenus variables ; prix de part en baisse de ${pct(Math.abs(scpi.variationPrixPart2025))} en moyenne en 2025 (ASPIM) ; indicateur de risque du document d'informations clés sur une échelle de 1 à ${scpi.dicIndicateurRisqueEchelle}`,
                "Vacance, impayés, charges, évolution du prix et du marché ; dépendance à l'exploitant en résidence gérée",
              ],
              [
                "Frais",
                "Frais sur versement, de gestion, des supports, d'arbitrage ; frais de transfert encadrés",
                "Selon le contrat ; frais de transfert vers un PER plafonnés par la loi sous conditions",
                "Frais sur versement, de gestion, des supports, d'arbitrage",
                `Frais de souscription, de ${scpi.fraisSouscriptionAmfMin} % à ${scpi.fraisSouscriptionAmfMax} % selon l'AMF, et frais de gestion prélevés sur les loyers`,
                "Frais de notaire, de gestion locative, de comptabilité, charges de copropriété et taxe foncière",
              ],
            ]}
          />
          <p>
            Les frais de souscription des SCPI sont la fourchette citée par l'AMF. Ils varient beaucoup d'une SCPI à l'autre : lisez le document d'informations clés de celle qu'on vous propose. Les chiffres du secteur sont des moyennes, et les performances passées ne préjugent pas des performances futures. En assurance-vie, vous pouvez en principe racheter tout ou partie du contrat à tout moment (fiche F22414 de service-public.gouv.fr) ; seule la part de gains est imposée. Une SCPI peut aussi être logée dans une assurance-vie ou un PER, ce qui change sa fiscalité et sa disponibilité (voir <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />).
          </p>

          <h2 id="transmission">Que deviennent ces placements au décès ?</h2>
          <Reponse>
            L'assurance-vie bénéficie d'un régime propre : pour les primes versées avant 70 ans, un abattement par bénéficiaire s'applique avant
            taxation. Les parts de SCPI et un bien en LMNP entrent dans la succession selon le droit commun. Le PER suit un régime qui
            dépend de sa nature et de la date du décès ; le contrat précise les modalités.
          </Reponse>
          <p>
            Pour l'assurance-vie, l'abattement est de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire pour les primes
            versées avant 70 ans, et de {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} au total pour l'ensemble des bénéficiaires sur les
            primes versées après 70 ans (CGI, art. 990 I et 757 B). La désignation du bénéficiaire reste libre dans la clause du contrat. Pour le PER, tout dépend du type de plan (assurantiel ou compte-titres) et du moment du décès, avant ou après le début de la sortie : relisez votre contrat ou posez la question à votre notaire.
          </p>

          <h2 id="per-ou-av">PER ou assurance-vie : en quoi diffèrent-ils vraiment ?</h2>
          <Reponse>
            Avec un PER, vous bloquez votre épargne contre une économie d'impôt immédiate, en partie reprise à la sortie. Avec une assurance-vie, vous gardez la main sur l'argent mais ne déduisez rien. Plus votre tranche d'imposition est élevée, plus le PER prend de l'intérêt ; si vous pouvez avoir besoin de la somme, préférez l'assurance-vie.
          </Reponse>
          <p>
            Quand vos revenus sont irréguliers, le blocage du PER peut vous mettre en difficulté une mauvaise année : gardez d'abord une réserve disponible. Ce repère est général et ne vaut pas recommandation personnelle. Notre guide{" "}
            <Link to="/guide/per-vs-assurance-vie-retraite">PER vs assurance-vie</Link> et son prolongement{" "}
            <Link to="/guide/per-ou-assurance-vie-selon-age-et-tmi">selon l'âge et la TMI</Link> donnent des exemples chiffrés.
          </p>

          <h2 id="pour-qui">À qui convient chaque placement ?</h2>
          <Reponse>
            Partez de votre besoin : payer moins d'impôt aujourd'hui en préparant la retraite (PER), garder une épargne disponible et transmissible (assurance-vie), toucher des loyers sans gérer (SCPI) ou louer vous-même un bien meublé (LMNP). Si la contrepartie indiquée dans la dernière colonne vous gêne, passez votre chemin.
          </Reponse>
          <Tableau
            legende="Lecture générale, sans classement ni conseil personnalisé"
            colonnes={["Placement", "Utile pour…", "À éviter si…"]}
            lignes={[
              ["PER individuel", "réduire l'impôt d'une année à forte imposition, constituer une épargne dédiée à la retraite", "l'épargne peut être nécessaire avant la retraite hors cas légaux, ou si l'imposition actuelle est faible"],
              ["Madelin existant", "conserver un contrat ancien, éventuellement avec des garanties ou une ancienneté appréciées", "le contrat est coûteux ou peu flexible : une comparaison avec un PER se justifie, sans transfert automatique"],
              ["Assurance-vie", "disposer d'une épargne disponible, organiser une transmission, diversifier les supports", "on attend un avantage fiscal à l'entrée, ou on ne supporte pas le risque de perte sur les unités de compte"],
              ["SCPI", "obtenir des revenus fonciers sans gérer de bien, mutualiser le risque locatif", "on a besoin de liquidité, on ne supporte pas la variation du prix de part, ou la fiscalité des revenus fonciers pèse déjà lourd"],
              ["LMNP", "détenir un bien meublé en direct, avec un régime d'amortissement", "on ne souhaite pas la gestion et le risque locatif, ou la concentration sur un seul bien"],
            ]}
          />

          <h2 id="liberal">Qu'est-ce qui change pour un libéral par rapport à un salarié ?</h2>
          <Reponse>
            Un libéral dépend de la caisse de sa profession : regardez d'abord ce qu'elle vous versera. Ses revenus sont souvent irréguliers, ce qui plaide pour garder une part d'épargne disponible. Et selon qu'il exerce en nom propre ou en société, ses cotisations, sa déduction et ses possibilités de versement changent.
          </Reponse>
          <p>
            Pour connaître le niveau des pensions, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" /> ; pour l'exercice en société, <LienPL slug="societe-exercice-selarl-sasu-retraite" />. À l'approche de la retraite, la vente du cabinet ou de la patientèle peut aussi apporter un capital, et réduire votre besoin d'épargne disponible. Notre <Link to="/simulateur-retraite">simulateur retraite</Link> donne un premier ordre de grandeur, et{" "}
            <LienPL slug="offre-bilan-retraite-professions-liberales" /> décrit un bilan complet.
          </p>

          <ARetenir
            points={[
              `Le PER est le seul placement de ce comparatif encore ouvert qui permet de déduire les versements ; le Madelin n'est plus souscriptible depuis le ${PL_S11.dateFermetureMadelin}.`,
              "La déduction du PER se paie par le blocage et l'impôt à la sortie ; l'assurance-vie reste disponible, sans déduction.",
              "SCPI et LMNP exposent au marché immobilier et se revendent parfois lentement ; aucun rendement n'est garanti, et les frais comptent.",
              "Tranche d'imposition élevée et somme inutile avant la retraite : regardez le PER. Besoin de pouvoir récupérer l'argent : l'assurance-vie.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "service-public.gouv.fr — Rachat d'un contrat d'assurance-vie, fiche F22414", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414" },
              { label: "service-public.gouv.fr — Prélèvements sociaux sur les revenus du capital, fiche F2329", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329" },
              { label: "impots.gouv.fr — Épargne retraite", url: "https://www.impots.gouv.fr/particulier/epargne-retraite" },
              { label: "ASPIM — Communiqués sur le marché des SCPI (10 février et 5 août 2026)", url: "https://www.aspim.fr" },
              { label: "AMF — Investir dans une SCPI", url: "https://www.amf-france.org/fr" },
              { label: "Légifrance — Code général des impôts", url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "per-madelin-liberaux",
              "deduction-fiscale-retraite-liberaux",
              "assurance-vie-scpi-lmnp-liberaux",
              "societe-exercice-selarl-sasu-retraite",
              "offre-bilan-retraite-professions-liberales",
              "pension-moyenne-taux-remplacement-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Faire un bilan retraite"],
              ["/guide/scpi-assurance-vie-ou-per", "SCPI en direct, assurance-vie ou PER"],
              ["/guide/lmnp-ou-locatif-nu", "LMNP ou locatif nu"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de professionnel libéral." />
    </>
  );
}
