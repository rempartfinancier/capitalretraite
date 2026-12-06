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
        sub="Cinq enveloppes lues critère par critère : fiscalité à l'entrée et à la sortie, disponibilité, risque, frais et transmission. Sans classement, sans promesse."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour un libéral, le PER est la seule enveloppe encore proposée qui permet de déduire ses versements ; le Madelin n'existe plus que pour
            les contrats déjà ouverts. L'assurance-vie, la SCPI et le LMNP n'offrent pas de déduction mais diffèrent par la disponibilité, le
            risque, les frais et la transmission. Aucune n'est « la meilleure » : chacune répond à un besoin différent. Sources officielles
            consultées en décembre 2026.
          </EnBref>
          <Sommaire
            items={[
              ["criteres", "Quels critères comparer ?"],
              ["entree-sortie", "Fiscalité à l'entrée et à la sortie"],
              ["liquidite-risque", "Disponibilité, risque et frais"],
              ["transmission", "Et pour la transmission ?"],
              ["per-ou-av", "PER ou assurance-vie : en quoi diffèrent-ils ?"],
              ["pour-qui", "Pour qui, pour qui pas ?"],
              ["liberal", "Ce que change le statut de libéral"],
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
            Six critères structurent la comparaison : la déduction fiscale à l'entrée, la fiscalité à la sortie, la disponibilité de l'épargne,
            le risque, les frais et la transmission. Aucune enveloppe ne gagne sur tous : un avantage à l'entrée se paie souvent par un blocage
            ou une taxation à la sortie. Le tableau suivant les met en regard sans les hiérarchiser.
          </Reponse>
          <p>
            Cette page présente des règles générales en décembre 2026. Elle ne tient pas compte de votre revenu, de votre caisse ni de votre
            patrimoine : les hypothèses de chaque exemple sont affichées, et aucun rendement n'est promis. Le Madelin n'est plus souscriptible
            depuis le {PL_S11.dateFermetureMadelin} : la colonne correspondante ne concerne que les contrats déjà ouverts (voir{" "}
            <LienPL slug="per-madelin-liberaux" />).
          </p>

          <h2 id="entree-sortie">Quelle fiscalité à l'entrée et à la sortie pour chaque enveloppe ?</h2>
          <Reponse>
            Seul le PER (et le Madelin existant) permet de déduire les versements du revenu imposable, dans la limite d'un plafond. En contrepartie,
            la sortie est taxée. L'assurance-vie, la SCPI et le LMNP n'offrent aucune déduction : leur fiscalité porte sur les revenus perçus
            ou sur les gains à la sortie, selon des règles propres à chacune.
          </Reponse>
          <Tableau
            legende="Fiscalité — règles générales, vérifiées en décembre 2026 ; les conditions exactes dépendent du contrat et de la situation"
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
            Pour un PER, la déduction est un report d'imposition plus qu'un gain acquis : elle dépend de la tranche marginale d'imposition au moment du
            versement puis de celle de la sortie. Le calcul du plafond d'un indépendant est détaillé dans{" "}
            <LienPL slug="deduction-fiscale-retraite-liberaux" />. Les taux de prélèvements sociaux cités ({pct(ps.per)} pour le PER, {pct(ps.assuranceVie)} pour l'assurance-vie, {pct(ps.immobilier)} pour l'immobilier) sont ceux retenus à la date de cette page ; ils ont été modifiés ces dernières années, et la fiche F2329 de service-public.gouv.fr donne le taux en vigueur. Fiscalité, taux et conditions pouvant évoluer, vérifiez-les à la date de votre opération.
          </p>

          <h2 id="liquidite-risque">Que comparer côté disponibilité, risque et frais ?</h2>
          <Reponse>
            L'assurance-vie reste en principe disponible ; le PER est bloqué jusqu'à la retraite hors cas légaux ; la SCPI et
            le LMNP dépendent d'une revente dont le délai et le prix ne sont pas garantis. Chaque enveloppe comporte des risques propres
            (perte en capital, baisse du prix des parts, vacance locative) et des frais qui réduisent le résultat.
          </Reponse>
          <Tableau
            legende="Disponibilité, risque et frais — ordres de grandeur du marché, à vérifier contrat par contrat"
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
            Les frais de souscription indiqués sont la fourchette citée par l'AMF ; ils varient d'une SCPI à l'autre et d'autres sources citent des fourchettes voisines : seul le document d'informations clés de la SCPI concernée fait foi. Pour l'assurance-vie, le rachat partiel ou total est possible à tout moment en principe (fiche F22414 de service-public.gouv.fr), la fiscalité portant sur la part de gains. Les performances passées ne préjugent pas des performances futures. Les chiffres du secteur des SCPI sont des moyennes : ils ne disent rien de
            la SCPI que vous détiendriez. La SCPI et l'assurance-vie ou le PER peuvent aussi se combiner : une SCPI peut être logée dans un
            contrat, ce qui change la fiscalité et la disponibilité (voir <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />).
          </p>

          <h2 id="transmission">Comment ces enveloppes sont-elles transmises ?</h2>
          <Reponse>
            L'assurance-vie bénéficie d'un régime propre : pour les primes versées avant 70 ans, un abattement par bénéficiaire s'applique avant
            taxation. Les parts de SCPI et un bien en LMNP entrent dans la succession selon le droit commun. Le PER suit un régime qui
            dépend de sa nature et de la date du décès ; le contrat précise les modalités.
          </Reponse>
          <p>
            Pour l'assurance-vie, l'abattement est de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire pour les primes
            versées avant 70 ans, et de {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} au total pour l'ensemble des bénéficiaires sur les
            primes versées après 70 ans (CGI, art. 990 I et 757 B). La désignation du bénéficiaire reste libre dans la clause du contrat. Pour le PER, la
            situation varie selon qu'il s'agit d'un PER assurantiel ou d'un PER compte-titres et selon que le décès intervient avant ou après le début
            de la sortie : un notaire ou le contrat permet de la vérifier.
          </p>

          <h2 id="per-ou-av">PER ou assurance-vie : en quoi diffèrent-ils vraiment ?</h2>
          <Reponse>
            Le PER échange de la disponibilité contre un avantage fiscal à l'entrée, repris à la sortie ; l'assurance-vie conserve la
            disponibilité mais n'offre aucune déduction. Le PER répond à une épargne dédiée à la retraite, avec une déduction d'autant plus
            sensible que la tranche d'imposition est élevée ; l'assurance-vie, à une épargne dont l'usage reste ouvert.
          </Reponse>
          <p>
            Cette lecture est générale : elle ne vaut pas recommandation. Un PER pèse sur la trésorerie d'un libéral aux revenus irréguliers parce qu'il est
            bloqué ; une assurance-vie pèse sur la fiscalité du revenu parce qu'elle n'est pas déductible. Notre guide{" "}
            <Link to="/guide/per-vs-assurance-vie-retraite">PER vs assurance-vie</Link> et son prolongement{" "}
            <Link to="/guide/per-ou-assurance-vie-selon-age-et-tmi">selon l'âge et la TMI</Link> détaillent des cas chiffrés, avec leurs hypothèses.
          </p>

          <h2 id="pour-qui">Pour qui, pour qui pas : comment lire chaque enveloppe ?</h2>
          <Reponse>
            Chaque enveloppe correspond à un besoin : déduire des versements pour préparer la retraite (PER), garder une épargne disponible et
            transmissible (assurance-vie), obtenir des revenus fonciers (SCPI), détenir un bien meublé (LMNP). Elle devient moins adaptée quand
            ce besoin n'est pas le sien ou quand la contrepartie est difficile à supporter.
          </Reponse>
          <Tableau
            legende="Lecture générale, sans classement ni conseil personnalisé"
            colonnes={["Enveloppe", "Peut répondre à un besoin de…", "Moins adaptée si…"]}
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
            Un libéral cotise à une caisse propre à sa profession, dont la pension se lit avant toute épargne facultative. Ses revenus sont
            souvent irréguliers, ce qui pèse sur le choix entre blocage et disponibilité. Et son statut d'exercice (nom propre ou société)
            modifie les cotisations, la déduction et les possibilités de versement.
          </Reponse>
          <p>
            Le niveau de pension obligatoire se situe dans <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Exercer en société modifie les
            cotisations et les versements possibles : voir <LienPL slug="societe-exercice-selarl-sasu-retraite" />. À l'approche de la retraite, la
            cession ou la transmission de la patientèle peut aussi procurer un capital, ce qui change la disponibilité dont on a besoin. Pour
            situer votre propre situation, notre <Link to="/simulateur-retraite">simulateur retraite</Link> offre un premier ordre de grandeur, et{" "}
            <LienPL slug="offre-bilan-retraite-professions-liberales" /> décrit un bilan complet.
          </p>

          <ARetenir
            points={[
              `Le PER est la seule enveloppe proposée aujourd'hui qui déduit les versements ; le Madelin n'est plus souscriptible depuis le ${PL_S11.dateFermetureMadelin}.`,
              "Ce que l'on gagne à l'entrée (déduction) se paie par le blocage et la fiscalité à la sortie ; l'assurance-vie, disponible, n'offre pas de déduction.",
              "SCPI et LMNP relèvent d'un risque immobilier et d'une liquidité limitée ; aucun rendement n'est garanti, et les frais comptent.",
              "Aucun classement universel : le choix dépend du revenu, de la caisse, de la structure d'exercice, de l'horizon et du besoin de liquidité.",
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
