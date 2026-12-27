import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import {
  ESTIMATION_PENSION_NOV2026 as EP,
  REGIME_GENERAL as RG,
  RETRAITE_PROGRESSIVE_CUMUL as RP,
  V4_EPARGNE_SALARIALE as ES,
  V4_RACHAT_TRIMESTRES as RT,
} from "../../components/hypotheses.js";
import { SAL_S04 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideSalarieProcheRetraite.meta.js";

export default function GuideSalarieProcheRetraite() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="À moins de cinq ans du départ, voici quoi faire, et dans quel ordre : vérifier sa carrière, choisir sa date, puis décider de son épargne."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            dans les {C.horizonAnnees} dernières années avant le départ, commencez par corriger votre relevé de carrière : tout le reste en dépend. Demandez ensuite une estimation officielle, comparez plusieurs dates de départ, puis décidez de votre épargne salariale et d'une éventuelle activité après la retraite.
          </EnBref>
          <Sommaire
            items={[
              ["releve", "Que vérifier en premier dans son relevé de carrière ?"],
              ["estimation", "Comment obtenir une estimation de sa retraite ?"],
              ["date", "Comment choisir sa date de départ ?"],
              ["rachat", "Faut-il racheter des trimestres ?"],
              ["indemnite", "Que prévoir pour l'indemnité de départ ?"],
              ["epargne", "Que devient l'épargne salariale (PEE, PER collectif) ?"],
              ["activite", "Retraite progressive ou cumul : continuer à travailler ?"],
              ["calendrier", "Quel calendrier suivre ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Relevé de carrière">
            document de l'Assurance retraite, accessible sur l'espace personnel Info-retraite, qui récapitule les trimestres validés et les salaires portés au compte, et sert de base au calcul de la pension de base.
          </Definition>

          <h2 id="releve">Que vérifier en premier dans son relevé de carrière ?</h2>
          <Reponse>
            Les années manquantes. Le relevé indique, pour chaque année, les trimestres validés et les salaires portés au compte. Vérifiez qu'aucune période d'emploi, d'études, de chômage ou de maladie ne manque : une année oubliée peut réduire votre pension. Pour la faire corriger, il faut des justificatifs.
          </Reponse>
          <p>
            La pension de base s'appuie sur les {EP.nombreMeilleuresAnnees} meilleures années de salaire et sur la durée d'assurance ({EP.dureeReferenceTrimestres} trimestres pour les générations les plus récentes). Un trimestre se valide à partir d'une rémunération équivalente à {EP.heuresSmicParTrimestre} heures de Smic, dans la limite de {EP.trimestresMaxParAn} trimestres par an. Regardez surtout les débuts de carrière, les contrats courts et les périodes à l'étranger. Plus vous vous y prenez tôt, plus la correction est simple : voir le guide sur la <Link to="/guide/reconstitution-de-carriere-demande-justificatifs">reconstitution de carrière</Link>.
          </p>

          <h2 id="estimation">Comment obtenir une estimation de sa retraite ?</h2>
          <Reponse>
            L'espace personnel Info-retraite fournit une estimation indicative globale, qui regroupe la pension de base et les retraites complémentaires de tous les régimes. Demandez-la pour plusieurs âges de départ. Elle n'engage pas les caisses : le montant définitif est fixé quand elles étudient votre dossier.
          </Reponse>
          <p>
            L'estimation suppose que votre carrière continue comme aujourd'hui : refaites-la si vous changez de salaire ou de temps de travail. Pour tester d'autres scénarios, utilisez le <LienSal slug="simulateur-retraite-salarie">simulateur de retraite des salariés</LienSal>. Pour comprendre d'où viennent les deux pensions, lisez <LienSal slug="regime-general-agirc-arrco-salaries" />.
          </p>

          <h2 id="date">Comment choisir sa date de départ ?</h2>
          <Reponse>
            Partez de la date où vous aurez le taux plein, puis comparez avec un départ plus tôt ou plus tard. Partir sans la durée d'assurance requise entraîne une décote par trimestre manquant ; partir plus tard peut donner une surcote. Dans tous les cas, il faut avoir atteint l'âge légal de votre génération.
          </Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal (fiche Service-public F14043)"]}
            lignes={RP.ageLegalParGeneration.map((g) => [g.generation, g.age])}
            legende="Âges légaux par génération, source Service-public.gouv.fr, fiche F14043 (vérifiée le 14 août 2026), consultée en décembre 2026."
          />
          <p>
            À {RG.ageTauxPleinAutomatique} ans, le taux plein est automatique. Si vous avez commencé à travailler jeune, vous pouvez peut-être partir avant l'âge légal, au titre de la carrière longue. Voir <LienSal slug="carriere-longue-age-depart-salaries" /> et le guide sur la <Link to="/guide/surcote-decote-retraite">surcote et la décote</Link>.
          </p>

          <h2 id="rachat">Faut-il racheter des trimestres ?</h2>
          <Reponse>
            Seulement si cela efface une décote à bon prix. Le rachat des années d'études ou incomplètes est possible avant {RT.ageMaxRachat} ans, tant qu'aucune pension n'est demandée, dans la limite de {RG.rachatTrimestresPlafond} trimestres. Il coûte cher, et de plus en plus avec l'âge : demandez un devis et calculez en combien d'années vous le récupérez.
          </Reponse>
          <p>
            Ne comptez pas toujours dessus pour partir plus tôt : pour la carrière longue, les trimestres rachetés ne sont pas traités comme des trimestres cotisés. Le calcul complet est dans <LienSal slug="rachat-trimestres-annees-etudes-salaries" />.
          </p>

          <h2 id="indemnite">Que prévoir pour l'indemnité de départ ?</h2>
          <Reponse>
            Un salarié qui part de lui-même à la retraite peut percevoir une indemnité de départ, dont le montant minimal est fixé par le code du travail ou la convention collective. Elle est en principe soumise à l'impôt sur le revenu et aux cotisations sociales. Décidez de son usage avant de la toucher.
          </Reponse>
          <p>
            Pour l'impôt et les usages possibles (épargne, PER, réserve disponible), voir le guide sur l'<Link to="/guide/indemnite-depart-retraite-impot-que-faire">indemnité de départ à la retraite</Link>. Les montants minimaux légaux (code du travail, articles L. 1237-9 et D. 1237-1) dépendent de l'ancienneté, et la convention collective ou le contrat de travail peuvent prévoir davantage : demandez le montant à votre service RH. Si c'est l'employeur qui vous met à la retraite, les règles sont différentes.
          </p>

          <h2 id="epargne">Que devient l'épargne salariale (PEE, PER collectif) ?</h2>
          <Reponse>
            Le PEE est en principe bloqué {ES.delaiBlocagePeeAnnees} ans, mais la rupture du contrat de travail est un cas de déblocage anticipé. Le PER collectif est conçu pour la retraite et peut sortir en capital ou en rente selon son règlement. Les gains sont soumis aux prélèvements sociaux ({ES.psGainsPct.toLocaleString("fr-FR")} % en droit commun).
          </Reponse>
          <p>
            La demande de déblocage s'adresse au teneur de compte, avec un justificatif de la rupture du contrat. Rien ne vous oblige à tout débloquer : si vous n'avez pas besoin de l'argent et que les frais sont faibles, vous pouvez le laisser placé. Voir <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE et son PERCO</Link> et <LienSal slug="per-collectif-epargne-salariale-retraite" />.
          </p>

          <h2 id="activite">Retraite progressive ou cumul : continuer à travailler ?</h2>
          <Reponse>
            La retraite progressive permet de réduire son activité (entre {RP.quotiteMin} % et {RP.quotiteMax} % d'un temps complet) en percevant une fraction de la pension, sous conditions d'âge, de trimestres et d'accord de l'employeur. Le cumul emploi-retraite suppose de liquider toutes ses pensions, avec des règles de plafonnement qui changent pour les pensions prenant effet à partir du 1er janvier 2027.
          </Reponse>
          <p>
            Pour une retraite progressive, écrivez à votre employeur au moins {RP.delaiReponseEmployeurMois} mois à l'avance. Pour les pensions prenant effet à partir de 2027, le cumul est encadré par un seuil annuel de {RP.seuilCumul2027.toLocaleString("fr-FR")} € de revenus d'activité et de remplacement, au-delà duquel la pension est réduite de {RP.tauxReductionAuDela} % du dépassement entre l'âge légal et {RP.ageCumulLibre} ans (Service-public). Voir <LienSal slug="cumul-emploi-retraite-salarie" /> et le guide sur la <Link to="/guide/retraite-progressive-demarche-delais-employeur">retraite progressive : démarche et délais</Link>.
          </p>

          <h2 id="calendrier">Quel calendrier suivre ?</h2>
          <Reponse>
            Dans cet ordre : corriger le relevé de carrière, demander l'estimation officielle, choisir la date, racheter éventuellement des trimestres, prévenir l'employeur, déposer la demande de retraite, puis décider de l'épargne et de l'indemnité. Le délai de dépôt, compté en mois, figure sur lassuranceretraite.fr.
          </Reponse>
          <Tableau
            colonnes={["Étape", "Ce qu'il y a à faire"]}
            lignes={[
              ["Relevé de carrière", "Vérifier les trimestres et salaires, demander les corrections."],
              ["Estimation", "Obtenir l'estimation indicative globale, comparer des dates."],
              ["Rachat éventuel", "Demander le devis avant toute demande de pension."],
              ["Employeur", "Anticiper la date, l'indemnité de départ ou la retraite progressive."],
              ["Demande de retraite", "Déposer le dossier auprès des caisses dans les délais."],
              ["Épargne", "Décider du sort du PEE, du PER collectif et de l'indemnité."],
            ]}
            legende="Étapes indicatives ; les délais exacts figurent dans le guide sur la demande de retraite."
          />
          <p>
            Commencez le relevé et le rachat le plus tôt possible : ce sont les étapes les plus longues. Pour préparer sa retraite dès 45 ou 50 ans, voir <LienSal slug="calendrier-preparation-retraite-salarie" /> ; pour déposer le dossier, le guide sur la <Link to="/guide/demande-de-retraite-demarches-calendrier">demande de retraite</Link>. Et si vous voulez être accompagné pour ces décisions, voir <LienSal slug="offre-preparation-depart-retraite" />.
          </p>

          <ARetenir
            points={[
              "Vérifiez votre relevé de carrière en premier, et assez tôt pour faire corriger une erreur.",
              "L'estimation officielle est indicative : le montant définitif est fixé par les caisses.",
              "Choisissez votre date en partant de celle du taux plein, puis décidez du rachat, de l'épargne et d'une activité éventuelle.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — âge légal de départ (F14043)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Service-public.gouv.fr — rachat de trimestres (F32743)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743" },
              { label: "Service-public.gouv.fr — retraite progressive du salarié (F12842)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F12842" },
              { label: "Service-public.gouv.fr — déblocage de l'épargne salariale (F31622)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31622" },
              { label: "Assurance retraite — lassuranceretraite.fr", url: "https://www.lassuranceretraite.fr" },
              { label: "Info-retraite — info-retraite.fr", url: "https://www.info-retraite.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={["calendrier-preparation-retraite-salarie", "carriere-longue-age-depart-salaries", "cumul-emploi-retraite-salarie", "rachat-trimestres-annees-etudes-salaries", "per-collectif-epargne-salariale-retraite", "offre-preparation-depart-retraite"]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/demande-de-retraite-demarches-calendrier", "Demande de retraite : démarches et calendrier"],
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
