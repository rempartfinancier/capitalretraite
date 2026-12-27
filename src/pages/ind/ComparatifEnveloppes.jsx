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
        sub="Quatre façons d'épargner pour sa retraite quand on est à son compte, comparées sur la déduction, l'impôt de sortie, la disponibilité, le risque, les frais et la transmission."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour un indépendant (TNS), le PER est aujourd'hui le seul des quatre que l'on puisse ouvrir en déduisant ses versements. Le Madelin n'existe
plus que pour les contrats ouverts avant le {PL_S11.dateFermetureMadelin}. L'assurance-vie et la SCPI ne donnent droit à aucune déduction :
la première laisse l'épargne disponible, la seconde apporte des loyers et se revend moins facilement. Sources officielles consultées
en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["criteres", "Les six critères de comparaison"],
              ["entree-sortie", "L'impôt à l'entrée et à la sortie"],
              ["liquidite-risque", "Disponibilité, risque et frais"],
              ["transmission", "Ce qui revient aux héritiers"],
["per-ou-av", "PER ou assurance-vie : la différence"],
["pour-qui", "À qui convient chaque placement"],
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

          <h2 id="criteres">PER, Madelin, assurance-vie et SCPI : les six critères de comparaison</h2>
<Reponse>
Nous comparons la déduction à l'entrée, l'impôt à la sortie, la disponibilité de l'épargne, le risque, les frais et la transmission.
Aucun des quatre placements ne l'emporte partout : une déduction à l'entrée se paie souvent par un blocage ou un impôt à la sortie.
Les tableaux ci-dessous les présentent côte à côte, sans classement.
</Reponse>
          <p>
            Les règles sont celles en vigueur en {C.dateConsultation}, et chaque exemple affiche ses hypothèses. La colonne Madelin ne vous concerne que
si vous détenez déjà un contrat, puisqu'on ne peut plus en souscrire depuis le {PL_S11.dateFermetureMadelin} (voir{" "}
            <LienInd slug="per-madelin-tns-independants" />).
          </p>

          <h2 id="entree-sortie">L'impôt à l'entrée et à la sortie</h2>
<Reponse>
Seuls le PER et le Madelin déjà ouvert permettent de déduire les versements du revenu imposable, dans la limite d'un plafond. En
contrepartie, la sortie est taxée. Avec l'assurance-vie et la SCPI, rien n'est déduit : l'impôt porte sur les gains au moment du
retrait pour l'une, sur les loyers perçus et la plus-value pour l'autre.
</Reponse>
          <Tableau
            legende={`Fiscalité : règles générales, lues en ${C.dateConsultation} ; les conditions exactes figurent dans chaque contrat`}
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
            La déduction du PER reporte l'impôt. Ce que vous y gagnez vient de l'écart entre votre tranche marginale au moment du versement et celle
de la sortie. Prenons un versement de {euros(ex.versement)} déduit à une tranche de {ex.tmiEntree} %, l'impôt de l'année baisse de {euros(economie)} ; si la sortie du capital est ensuite taxée à{" "}
            {ex.tmiSortie} %, elle représente {euros(impotSortie)} d'impôt sur ce versement, hors gains. L'exemple est fictif. Avec la même tranche à l'entrée et à la sortie, l'écart disparaît. Le calcul du plafond d'un indépendant est
détaillé dans <LienInd slug="deduction-fiscale-retraite-independants" />.
          </p>

          <h2 id="liquidite-risque">Disponibilité, risque et frais</h2>
<Reponse>
L'assurance-vie peut en principe être rachetée à tout moment. Le PER et le Madelin restent bloqués jusqu'à la retraite, hors cas légaux ou
contractuels. Pour récupérer l'argent d'une SCPI, il faut revendre ses parts, sans garantie de délai ni de prix. Tous
supportent des frais, et tous peuvent faire perdre du capital, à des degrés différents.
</Reponse>
          <Tableau
            legende="Disponibilité, risque et frais ; les chiffres de marché de la SCPI sont des moyennes du secteur"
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
            La moyenne du secteur ne dit rien de la SCPI que vous achèteriez : lisez son propre document d'informations clés. Une SCPI peut aussi être logée dans un contrat d'assurance-vie ou un PER, ce qui change la fiscalité et la
            disponibilité : voir <LienInd slug="assurance-vie-scpi-lmnp-independants" />, qui traite aussi du LMNP.
          </p>

          <h2 id="transmission">Ce qui revient aux héritiers</h2>
<Reponse>
L'assurance-vie a son propre régime : sur les primes versées jusqu'à 70 ans, chaque bénéficiaire profite d'un abattement avant toute
taxation. Les parts de SCPI entrent dans la succession selon le droit commun. Pour le PER et le Madelin, le régime dépend de la nature du
contrat et de la date du décès.
</Reponse>
          <p>
            Pour l'assurance-vie, l'abattement est de {euros(IND_S15.avDecesAbattementParBeneficiaire)} par bénéficiaire pour les primes versées
            jusqu'à 70 ans, et de {euros(IND_S15.avDecesAbattementApres70Ans)} au total pour l'ensemble des bénéficiaires sur les primes versées
            après 70 ans (service-public.gouv.fr, fiche F22414). Vous désignez librement le bénéficiaire dans la clause du contrat. Pour le PER, tout change selon qu'il s'agit d'un PER assurantiel ou d'un
PER compte-titres, et selon que le décès intervient avant ou après le début de la sortie. Votre notaire peut vous le préciser, contrat
en main.
          </p>

          <h2 id="per-ou-av">PER ou assurance-vie : la différence</h2>
<Reponse>
Avec le PER, vous obtenez une déduction à l'entrée, reprise à la sortie, et vous renoncez à disposer de l'argent avant la retraite. Avec
l'assurance-vie, vous gardez l'accès à votre épargne, sans déduction. Le PER est surtout intéressant dans une tranche
d'imposition élevée, pour une somme que vous réservez à la retraite.
</Reponse>
<p>
Quand les revenus sont irréguliers, le blocage du PER est un vrai sujet : l'argent versé une bonne année ne pourra pas renflouer la
trésorerie l'année suivante. L'assurance-vie évite ce problème, mais ne réduit pas l'impôt sur le bénéfice. Notre guide{" "}
            <Link to="/guide/per-vs-assurance-vie-retraite">PER vs assurance-vie</Link> et son prolongement{" "}
            <Link to="/guide/per-ou-assurance-vie-selon-age-et-tmi">selon l'âge et la TMI</Link> détaillent des cas chiffrés, avec leurs hypothèses.
          </p>

          <h2 id="pour-qui">À qui convient chaque placement</h2>
<Reponse>
Le PER sert à déduire des versements pour préparer la retraite. L'assurance-vie garde une épargne disponible et facile à transmettre.
La SCPI procure des revenus fonciers sans bien à gérer. Quant au Madelin, la question est de conserver ou non un contrat
ancien. Le tableau indique aussi les cas où chacun convient mal.
</Reponse>
          <Tableau
            legende="Lecture générale, sans classement"
colonnes={["Placement", "Utile pour…", "Peu adapté si…"]}
            lignes={[
              ["PER individuel", "réduire l'impôt d'une année à forte imposition, constituer une épargne dédiée à la retraite", "l'épargne peut être nécessaire avant la retraite hors cas légaux, ou si l'imposition actuelle est faible"],
              ["Madelin existant", "conserver un contrat ancien, éventuellement pour ses garanties ou son ancienneté", "le contrat est coûteux ou peu souple : comparez-le à un PER avant de décider d'un transfert"],
              ["Assurance-vie", "disposer d'une épargne disponible, organiser une transmission, diversifier les supports", "on attend un avantage fiscal à l'entrée, ou on ne supporte pas le risque de perte sur les unités de compte"],
              ["SCPI", "obtenir des revenus fonciers sans gérer de bien, mutualiser le risque locatif", "on a besoin de liquidité, on ne supporte pas la variation du prix de part, ou la fiscalité des revenus fonciers pèse déjà lourd"],
            ]}
          />

          <h2 id="statut">Ce que change le statut d'indépendant</h2>
<Reponse>
Un indépendant tire la plus grande part de son revenu et de son patrimoine de la même entreprise, et ses bénéfices sont souvent irréguliers. Son plafond
de PER se calcule sur son bénéfice, avec un complément de {IND_S09.complementTnsPct} % entre 1 et {PER_PLAFOND.multiplePassMaximum} fois le
plafond de la sécurité sociale, dont un salarié ne bénéficie pas.
</Reponse>
          <p>
            Le plafond de déduction a un plancher, égal à {PER_PLAFOND.tauxPlancherPass} % du plafond de la sécurité sociale de l'année précédente
            ({euros(plancher)} pour les versements 2026), et le plafond non utilisé peut, sous conditions, être reporté sur les années suivantes ; la durée et les modalités du report se lisent au BOFiP (BOI-IR-BASE-20-50-20 et
            BOI-IR-BASE-20-50-30). Pour un gérant ou un dirigeant qui se rémunère en salaire et en dividendes, le mode de rémunération change l'assiette :
            voir <LienInd slug="salaire-dividendes-retraite-dirigeant" />. Avant de choisir un placement, regardez ce que versera votre régime obligatoire : c'est l'objet de{" "}
<LienInd slug="pension-moyenne-taux-remplacement-independants" />. Notre <Link to="/simulateur-retraite">simulateur retraite</Link> donne
ensuite un premier chiffre à partir de vos revenus, et <LienInd slug="offre-bilan-retraite-independants" /> décrit un bilan complet.
          </p>

          <ARetenir
            points={[
              `Pour déduire de nouveaux versements, il reste le PER : le Madelin n'est plus souscriptible depuis le ${PL_S11.dateFermetureMadelin}.`,
"La déduction du PER se paie par le blocage de l'épargne et l'impôt à la sortie.",
"La SCPI expose au marché immobilier : loyers variables, prix de part qui peut baisser, revente parfois lente.",
"Partez de votre tranche d'imposition, de la date à laquelle vous aurez besoin de l'argent et de la pension déjà acquise.",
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
