import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import {
  AGIRC_ARRCO as AA,
  ILLUSTRATIF as IL,
  REGIME_GENERAL as RG,
  RETRAITE_PROGRESSIVE_CUMUL as RP,
  V3_REG_CARRIERE_LONGUE as CL,
  V5_LOI as LOI,
} from "../../components/hypotheses.js";
import { SAL_S13 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideCarriereLongueAgeDepart.meta.js";

const pension = IL.pensionMensuelleIllustrative;
const eur = (n) => Math.round(n).toLocaleString("fr-FR");
const decotePct = C.trimestresExemple * RG.decoteParTrimestre;
const surcotePct = C.trimestresExemple * RG.surcoteParTrimestre;
const pensionDecotee = pension * (1 - decotePct / 100);
const pensionSurcotee = pension * (1 + surcotePct / 100);
const pctFr = (n) => String(n).replace(".", ",");

export default function GuideCarriereLongueAgeDepart() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="À quel âge vous pouvez partir, combien de trimestres il vous faut, et ce que vous perdez ou gagnez à partir plus tôt ou plus tard : les règles, génération par génération."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la date de départ d'un salarié du privé dépend de trois paramètres : l'âge légal de sa génération, sa durée d'assurance au regard de la durée requise, et l'éventuelle retraite anticipée pour carrière longue. La réforme de 2023 est suspendue temporairement jusqu'au 1er janvier 2028 pour certaines générations. Partir avant le taux plein entraîne une décote ; partir après peut ouvrir une surcote. Comparez toujours plusieurs dates avant de choisir.
          </EnBref>
          <Sommaire
            items={[
              ["age", "Quel est l'âge légal de départ d'un salarié aujourd'hui ?"],
              ["duree", "Combien de trimestres faut-il pour le taux plein ?"],
              ["decote", "À quel âge la décote disparaît-elle ?"],
              ["surcote", "Comment fonctionne la surcote ?"],
              ["carriere-longue", "Qui peut partir en retraite anticipée pour carrière longue ?"],
              ["agirc", "Que changent les coefficients de solidarité Agirc-Arrco ?"],
              ["date", "Comment comparer plusieurs dates de départ ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Âge légal">
            âge à partir duquel un assuré peut demander sa retraite de base, fixé par le Code de la sécurité sociale selon sa génération ; il ne garantit pas le taux plein, qui dépend aussi de la durée d'assurance.
          </Definition>
          <Definition terme="Durée d'assurance">
            nombre de trimestres validés tous régimes de base confondus, comparé à la durée requise pour la génération pour obtenir le taux plein sans décote.
          </Definition>

          <h2 id="age">Quel est l'âge légal de départ d'un salarié aujourd'hui ?</h2>
          <Reponse>
            L'âge légal dépend de la génération. La loi de 2023 prévoyait un relèvement progressif jusqu'à 64 ans, mais cette montée en charge est suspendue temporairement par la loi de financement de la sécurité sociale pour 2026. Pour les assurés concernés, l'âge légal reste figé à 62 ans et 9 mois jusqu'au 1er janvier 2028.
          </Reponse>
          <p>
            La réforme de référence est la {LOI.reformeReference}. Le texte applicable aux départs de 2026 et 2027 est l'article {LOI.lfss2026Article} de la loi de financement de la sécurité sociale pour 2026 : {LOI.agelegalGele}. Le tableau ci-dessous reproduit le calendrier de la réforme de 2023 tel que publié par Service-public. Il ne tient pas compte de la suspension : pour connaître l'âge qui s'applique à votre date de naissance, consultez la fiche officielle ou votre compte Info-retraite.
          </p>
          <Tableau
            colonnes={["Génération", "Âge légal (calendrier de la loi de 2023, fiche F14043)"]}
            lignes={RP.ageLegalParGeneration.map((g) => [g.generation, g.age])}
            legende="Calendrier de la loi de 2023, source Service-public.gouv.fr, fiche F14043 (vérifiée le 14 août 2026), consultée en décembre 2026. La suspension décidée par la LFSS 2026 peut modifier l'âge applicable."
          />
          <p>
            Attention : atteindre l'âge légal ne suffit pas pour avoir le taux plein. Pour suivre la réforme, voir <LienSal slug="actualites-reformes-retraite-salaries" /> ; pour les règles générales, le guide <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>.
          </p>

          <h2 id="duree">Combien de trimestres faut-il pour le taux plein ?</h2>
          <Reponse>
            La durée d'assurance requise pour le taux plein dépend de la génération : elle va de {CL.baremeParGeneration[0].trimestresCotises} trimestres pour les générations 1964 et du début de 1965 à {CL.baremeParGeneration[CL.baremeParGeneration.length - 1].trimestresCotises} trimestres, soit {CL.baremeParGeneration[CL.baremeParGeneration.length - 1].trimestresCotises / 4} ans, à partir de la génération 1966. Elle est comparée aux trimestres validés tous régimes de base confondus.
          </Reponse>
          <p>
            Les trimestres incluent les périodes cotisées et certaines périodes assimilées (chômage indemnisé, maladie, maternité), ainsi que les majorations pour enfants. Pour une carrière hachée ou à temps partiel, voir <LienSal slug="carriere-hachee-temps-partiel-retraite-salarie" />. S'il vous manque des trimestres, vous pouvez parfois en racheter : voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" />.
          </p>
          <Tableau
            colonnes={["Génération", "Durée d'assurance du taux plein (trimestres)"]}
            lignes={CL.baremeParGeneration.map((g) => [g.generation, g.trimestresCotises])}
            legende="Durée d'assurance du taux plein par génération, d'après la circulaire Cnav n° 2026-29 du 4 septembre 2026 (annexe), consultée en décembre 2026."
          />

          <h2 id="decote">À quel âge la décote disparaît-elle ?</h2>
          <Reponse>
            Au régime général, la décote s'applique à chaque trimestre manquant par rapport à la durée requise, ou aux trimestres séparant l'âge de départ de l'âge d'annulation si celui-ci est plus favorable. Elle disparaît automatiquement à {RG.ageTauxPleinAutomatique} ans, quelle que soit la durée d'assurance, et ne dépasse jamais {RG.decotePlafondTrimestres} trimestres.
          </Reponse>
          <p>
            La décote est de {pctFr(RG.decoteParTrimestre)} % par trimestre manquant. Par exemple, avec {C.trimestresExemple} trimestres manquants, la pension de base est réduite de {pctFr(decotePct)} %. 
          </p>
          <p>
            Pour une pension de base de {eur(pension)} € par mois avant décote, {C.trimestresExemple} trimestres manquants la ramènent à environ {eur(pensionDecotee)} € par mois. La décote est définitive : elle s'applique tant que vous touchez votre pension. Si vous le pouvez, travailler quelques trimestres de plus pour l'effacer vaut souvent mieux. Le calcul est expliqué dans le guide <Link to="/guide/surcote-decote-retraite">surcote et décote</Link>.
          </p>

          <h2 id="surcote">Comment fonctionne la surcote ?</h2>
          <Reponse>
            La surcote majore la pension de base de {pctFr(RG.surcoteParTrimestre)} % par trimestre cotisé après l'âge légal et au-delà de la durée requise pour le taux plein. Les trimestres travaillés avant ne comptent pas. La surcote ne porte que sur la retraite de base ; la complémentaire a ses propres règles.
          </Reponse>
          <p>
            Dans le même exemple, {C.trimestresExemple} trimestres de surcote porteraient la pension de base de {eur(pension)} € à environ {eur(pensionSurcotee)} € par mois (majoration de {pctFr(surcotePct)} %). Mais pendant ces trimestres, vous ne touchez pas votre pension. Travaillez plus longtemps si votre emploi vous plaît ou si vous avez besoin du salaire, pas pour la seule surcote. Voir aussi <LienSal slug="cumul-emploi-retraite-salarie" />.
          </p>

          <h2 id="carriere-longue">Qui peut partir en retraite anticipée pour carrière longue ?</h2>
          <Reponse>
            Les salariés qui ont commencé à travailler avant 16, 18, 20 ou 21 ans, et qui justifient de la durée d'assurance cotisée exigée pour leur génération, peuvent partir avant l'âge légal. L'âge de départ dépend de l'âge de début d'activité et de la génération, de {CL.agesDepartAnticipe[0]} à {CL.agesDepartAnticipe[3]} ans pour les générations les plus récentes.
          </Reponse>
          <p>
            Il faut aussi avoir validé {CL.trimestresDebutActivite} trimestres avant la fin de l'année des 16, 18, 20 ou 21 ans, ou {CL.trimestresDebutActiviteNesT4} pour les nés au dernier trimestre. Le tableau reprend les âges selon la génération (« non précisé » signifie qu'aucun âge propre n'est fixé pour cette tranche dans l'annexe).
          </p>
          <Tableau
            colonnes={["Génération", "Début avant 16 ans", "Avant 18 ans", "Avant 20 ans", "Avant 21 ans", "Trimestres cotisés"]}
            lignes={CL.baremeParGeneration.map((g) => [g.generation, ...g.ages.map((a) => a || "non précisé"), g.trimestresCotises])}
            legende="Retraite anticipée pour carrière longue, départs à compter du 1er septembre 2026, circulaire Cnav n° 2026-29 du 4 septembre 2026 (annexe 2), consultée en décembre 2026."
          />
          <p>
            Les trimestres rachetés (études, années incomplètes) ne sont pas tous comptés comme cotisés pour cette condition : voir le guide <Link to="/guide/retraite-anticipee-carriere-longue-conditions">retraite anticipée pour carrière longue</Link>.
          </p>

          <h2 id="agirc">Que changent les coefficients de solidarité Agirc-Arrco ?</h2>
          <Reponse>
            Pour un départ dès l'obtention du taux plein, la retraite complémentaire Agirc-Arrco peut être minorée de {C.coefSolidariteTauxPct} % pendant {C.coefSolidariteDureeAnnees} ans au plus. Reporter son départ d'au moins un an évite cette minoration et ouvre une majoration temporaire de {C.coefMajorantsPct[0]} à {C.coefMajorantsPct[2]} % selon la durée du report. Certaines situations en sont exonérées.
          </Reponse>
          <p>
            La retraite complémentaire est versée sans minoration à {AA.ageSansMinoration} ans. Avant cet âge, un départ sans le taux plein au régime de base entraîne un coefficient d'anticipation : à titre d'exemple, {AA.minorationTrimestresManquants[0].trimestres} trimestres manquants correspondent à un coefficient de {AA.minorationTrimestresManquants[0].coefficient} dans le barème Agirc-Arrco (édition de septembre 2026). Pour comprendre le calcul des points, voir <LienSal slug="regime-general-agirc-arrco-salaries" />. Ces règles viennent d'accords entre partenaires sociaux et peuvent changer. La liste des cas exonérés est sur agirc-arrco.fr : regardez-la avant de reporter votre départ d'un an.
          </p>

          <h2 id="date">Comment comparer plusieurs dates de départ ?</h2>
          <Reponse>
            Pour chaque date, notez quatre choses : votre taux au régime de base (décote, taux plein ou surcote), le coefficient de la complémentaire, le nombre d'années de pension et le salaire auquel vous renoncez. Commencez par la date où vous aurez le taux plein : c'est souvent la meilleure référence.
          </Reponse>
          <Tableau
            colonnes={["Critère", "Ce qu'il faut regarder"]}
            lignes={[
              ["Régime de base", "Trimestres validés, durée requise, âge légal de la génération, décote ou surcote."],
              ["Agirc-Arrco", "Coefficient de solidarité ou d'anticipation, points acquis."],
              ["Carrière longue", "Âge de début d'activité, trimestres cotisés, génération."],
              ["Activité", "Maintien en emploi, retraite progressive ou cumul."],
            ]}
            legende="Ce qu'il faut comparer pour chaque date de départ."
          />
          <p>
            Si votre départ approche, voir <LienSal slug="salarie-proche-retraite-que-faire" />. Testez plusieurs dates avec le <LienSal slug="simulateur-retraite-salarie">simulateur de retraite des salariés</LienSal>, et l'épargne à prévoir avec le <Link to="/simulateur-retraite">simulateur retraite</Link>. Avant de décider, vérifiez avec l'estimation officielle d'Info-retraite : ce sont les caisses qui fixent le montant.
          </p>

          <ARetenir
            points={[
              "L'âge légal dépend de la génération et sa montée en charge est suspendue temporairement jusqu'au 1er janvier 2028 : vérifiez le vôtre sur la fiche officielle.",
              "La décote disparaît à 67 ans ; la surcote ne s'applique qu'aux trimestres cotisés au-delà de l'âge légal et de la durée requise.",
              "La carrière longue peut avancer votre départ ; le coefficient Agirc-Arrco peut réduire votre complémentaire pendant un temps.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — âge légal de départ (F14043)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Service-public.gouv.fr — retraite anticipée pour carrière longue (F13845)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13845" },
              { label: "Service-public.gouv.fr — retraite complémentaire du salarié (F15396)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15396" },
              { label: "Légifrance — loi n° 2025-1403 du 30 décembre 2025, article 105", url: "https://www.legifrance.gouv.fr" },
              { label: "Assurance retraite — lassuranceretraite.fr", url: "https://www.lassuranceretraite.fr" },
              { label: "Agirc-Arrco — agirc-arrco.fr", url: "https://www.agirc-arrco.fr" },
              { label: "Info-retraite — info-retraite.fr", url: "https://www.info-retraite.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={["regime-general-agirc-arrco-salaries", "rachat-trimestres-annees-etudes-salaries", "cumul-emploi-retraite-salarie", "actualites-reformes-retraite-salaries", "salarie-proche-retraite-que-faire", "simulateur-retraite-salarie"]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/age-de-depart-retraite-trimestres-duree-assurance", "Âge de départ, trimestres et durée d'assurance"],
              ["/guide/retraite-anticipee-carriere-longue-conditions", "Retraite anticipée pour carrière longue"],
              ["/guide/surcote-decote-retraite", "Surcote et décote"],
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
