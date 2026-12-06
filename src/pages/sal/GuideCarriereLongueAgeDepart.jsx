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
        sub="L'âge légal, la durée d'assurance, la décote, la surcote et la carrière longue se combinent pour fixer la date et le montant du départ. Ce guide reprend les règles par génération, avec leurs sources."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la date de départ d'un salarié du privé dépend de trois paramètres : l'âge légal de sa génération, sa durée d'assurance au regard de la durée requise, et l'éventuelle retraite anticipée pour carrière longue. La réforme de 2023 est suspendue temporairement jusqu'au 1er janvier 2028 pour certaines générations. Partir avant le taux plein entraîne une décote ; partir après peut ouvrir une surcote ; aucun montant n'est garanti.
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
            La réforme de référence est la {LOI.reformeReference}. Le texte applicable aux départs de 2026 et 2027 est l'article {LOI.lfss2026Article} de la loi de financement de la sécurité sociale pour 2026 : {LOI.agelegalGele}. Le tableau ci-dessous reproduit le calendrier de la réforme de 2023 tel que publié par Service-public ; il sert de repère et ne tient pas compte de la suspension, qui peut modifier l'âge applicable à une génération donnée. La fiche officielle et le compte personnel Info-retraite fixent l'âge pour une date de naissance précise.
          </p>
          <Tableau
            colonnes={["Génération", "Âge légal (calendrier de la loi de 2023, fiche F14043)"]}
            lignes={RP.ageLegalParGeneration.map((g) => [g.generation, g.age])}
            legende="Calendrier de la loi de 2023, source Service-public.gouv.fr, fiche F14043 (vérifiée le 14 août 2026), consultée en décembre 2026. La suspension décidée par la LFSS 2026 peut modifier l'âge applicable."
          />
          <p>
            L'âge légal ouvre le droit à la retraite de base. Il ne dit rien du taux plein, ni de la retraite complémentaire. Pour le contexte de l'actualité, voir <LienSal slug="actualites-reformes-retraite-salaries" /> et, pour les repères généraux, le guide <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link>.
          </p>

          <h2 id="duree">Combien de trimestres faut-il pour le taux plein ?</h2>
          <Reponse>
            La durée d'assurance requise pour le taux plein dépend de la génération : elle va de {CL.baremeParGeneration[0].trimestresCotises} trimestres pour les générations 1964 et du début de 1965 à {CL.baremeParGeneration[CL.baremeParGeneration.length - 1].trimestresCotises} trimestres, soit {CL.baremeParGeneration[CL.baremeParGeneration.length - 1].trimestresCotises / 4} ans, à partir de la génération 1966. Elle est comparée aux trimestres validés tous régimes de base confondus.
          </Reponse>
          <p>
            Les trimestres incluent les périodes cotisées et certaines périodes assimilées (chômage indemnisé, maladie, maternité), ainsi que les majorations pour enfants. Pour une carrière hachée ou à temps partiel, voir <LienSal slug="carriere-hachee-temps-partiel-retraite-salarie" />. Une durée insuffisante au régime de base peut parfois se compléter : voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" />.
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
            La décote est de {pctFr(RG.decoteParTrimestre)} % par trimestre manquant. Par exemple, avec {C.trimestresExemple} trimestres manquants, la pension de base est réduite de {pctFr(decotePct)} %. Ce calcul est illustratif, sans lien avec un cas réel.
          </p>
          <p>
            Un exemple purement illustratif : pour une pension de base de {eur(pension)} € par mois avant décote, {C.trimestresExemple} trimestres manquants la ramènent à environ {eur(pensionDecotee)} € par mois. La décote est définitive. Elle se compare à la possibilité de travailler quelques trimestres de plus. Le guide <Link to="/guide/surcote-decote-retraite">surcote et décote</Link> détaille le calcul.
          </p>

          <h2 id="surcote">Comment fonctionne la surcote ?</h2>
          <Reponse>
            La surcote majore la pension de base de {pctFr(RG.surcoteParTrimestre)} % par trimestre cotisé après l'âge légal et au-delà de la durée requise pour le taux plein. Elle ne concerne que ces trimestres supplémentaires. Elle est applicable au régime de base ; la retraite complémentaire obéit à ses propres règles.
          </Reponse>
          <p>
            Dans l'exemple illustratif précédent, {C.trimestresExemple} trimestres de surcote porteraient la pension de base de {eur(pension)} € à environ {eur(pensionSurcotee)} € par mois (majoration de {pctFr(surcotePct)} %). Continuer à travailler repousse aussi la perception de la pension : il s'agit d'un arbitrage, dont l'issue dépend de la durée de retraite. Voir aussi <LienSal slug="cumul-emploi-retraite-salarie" />.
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
            Les trimestres rachetés (études, années incomplètes) ne sont pas tous comptés comme cotisés pour cette condition : le guide <Link to="/guide/retraite-anticipee-carriere-longue-conditions">retraite anticipée pour carrière longue</Link> en précise les conditions.
          </p>

          <h2 id="agirc">Que changent les coefficients de solidarité Agirc-Arrco ?</h2>
          <Reponse>
            Pour un départ dès l'obtention du taux plein, la retraite complémentaire Agirc-Arrco peut être minorée de {C.coefSolidariteTauxPct} % pendant {C.coefSolidariteDureeAnnees} ans au plus. Reporter son départ d'au moins un an évite cette minoration et ouvre une majoration temporaire de {C.coefMajorantsPct[0]} à {C.coefMajorantsPct[2]} % selon la durée du report. Certaines situations en sont exonérées.
          </Reponse>
          <p>
            La retraite complémentaire est versée sans minoration à {AA.ageSansMinoration} ans. Avant cet âge, un départ sans le taux plein au régime de base entraîne un coefficient d'anticipation : à titre d'exemple, {AA.minorationTrimestresManquants[0].trimestres} trimestres manquants correspondent à un coefficient de {AA.minorationTrimestresManquants[0].coefficient} dans le barème Agirc-Arrco (édition de septembre 2026). La mécanique de la complémentaire est détaillée dans <LienSal slug="regime-general-agirc-arrco-salaries" />. Les règles de solidarité (taux, durée, majorations) résultent d'accords successifs et peuvent évoluer ; la liste des situations exonérées n'est pas reprise ici et se consulte sur agirc-arrco.fr.
          </p>

          <h2 id="date">Comment comparer plusieurs dates de départ ?</h2>
          <Reponse>
            On compare à chaque date le taux du régime de base (décote, taux plein ou surcote), le coefficient de la retraite complémentaire, le nombre d'années de pension perçues et le revenu d'activité abandonné. Aucun scénario n'est garanti : la durée de la retraite et les règles futures sont inconnues.
          </Reponse>
          <Tableau
            colonnes={["Critère", "Ce qu'il faut regarder"]}
            lignes={[
              ["Régime de base", "Trimestres validés, durée requise, âge légal de la génération, décote ou surcote."],
              ["Agirc-Arrco", "Coefficient de solidarité ou d'anticipation, points acquis."],
              ["Carrière longue", "Âge de début d'activité, trimestres cotisés, génération."],
              ["Activité", "Maintien en emploi, retraite progressive ou cumul."],
            ]}
            legende="Critères de comparaison, à adapter à la situation."
          />
          <p>
            Pour le calendrier des démarches, voir <LienSal slug="salarie-proche-retraite-que-faire" />. Le <LienSal slug="simulateur-retraite-salarie" /> permet de tester des scénarios, et le <Link to="/simulateur-retraite">simulateur retraite</Link> du site de tester des hypothèses d'épargne complémentaire. Dans tous les cas, l'estimation officielle d'Info-retraite et l'étude du dossier par les caisses font foi.
          </p>

          <ARetenir
            points={[
              "L'âge légal dépend de la génération et sa montée en charge est suspendue temporairement jusqu'au 1er janvier 2028 : se reporter à la fiche officielle.",
              "La décote disparaît à 67 ans ; la surcote ne s'applique qu'aux trimestres cotisés au-delà de l'âge légal et de la durée requise.",
              "Carrière longue et coefficients Agirc-Arrco modifient l'âge et le montant : aucun résultat n'est garanti.",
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
