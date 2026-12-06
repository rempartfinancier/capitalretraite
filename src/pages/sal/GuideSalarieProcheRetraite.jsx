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
        sub="À moins de cinq ans du départ, quelques démarches se préparent à l'avance : vérifier le compte retraite, estimer, choisir une date, traiter l'épargne et l'activité après le départ."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            dans les {C.horizonAnnees} dernières années avant le départ, l'essentiel est de fiabiliser le relevé de carrière, d'obtenir une estimation officielle, de comparer plusieurs dates de départ, puis de décider du sort de l'épargne salariale et d'une éventuelle activité après la retraite. Chaque choix a un coût ou une contrepartie, et aucun montant n'est garanti.
          </EnBref>
          <Sommaire
            items={[
              ["releve", "Que vérifier en premier dans son relevé de carrière ?"],
              ["estimation", "Comment obtenir une estimation de sa retraite ?"],
              ["date", "Comment choisir sa date de départ ?"],
              ["rachat", "Un rachat de trimestres est-il envisageable ?"],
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
            Le relevé de carrière indique les trimestres validés et les salaires portés au compte pour chaque année. Il faut contrôler qu'aucune période d'emploi, d'études, de chômage ou de maladie ne manque, car une année oubliée peut diminuer la durée d'assurance et la pension. Une anomalie se corrige avec des justificatifs.
          </Reponse>
          <p>
            La pension de base s'appuie sur les {EP.nombreMeilleuresAnnees} meilleures années de salaire et sur la durée d'assurance ({EP.dureeReferenceTrimestres} trimestres pour les générations les plus récentes). Un trimestre se valide à partir d'une rémunération équivalente à {EP.heuresSmicParTrimestre} heures de Smic, dans la limite de {EP.trimestresMaxParAn} trimestres par an. Plus la vérification est faite tôt, plus la correction reste simple, notamment pour les débuts de carrière, les contrats courts ou les périodes à l'étranger. La démarche est détaillée dans le guide sur la <Link to="/guide/reconstitution-de-carriere-demande-justificatifs">reconstitution de carrière</Link>.
          </p>

          <h2 id="estimation">Comment obtenir une estimation de sa retraite ?</h2>
          <Reponse>
            L'espace personnel Info-retraite fournit une estimation indicative globale, qui regroupe la pension de base et les retraites complémentaires de tous les régimes. Elle dépend de l'âge de départ retenu et de la carrière projetée. Elle n'engage pas les caisses : le montant définitif est fixé lors de l'étude du dossier de retraite.
          </Reponse>
          <p>
            Les montants affichés reposent sur les données du compte à la date de l'estimation et sur des hypothèses de poursuite de carrière : ils varient si la carrière, la date de départ ou les paramètres des régimes changent. Cette estimation sert de point de départ pour comparer des scénarios. Elle se complète par le <LienSal slug="simulateur-retraite-salarie" /> pour tester plusieurs hypothèses, et par la lecture du <LienSal slug="regime-general-agirc-arrco-salaries" /> pour comprendre ce que recouvrent les deux étages de la pension.
          </p>

          <h2 id="date">Comment choisir sa date de départ ?</h2>
          <Reponse>
            La date dépend de l'âge légal de sa génération, du nombre de trimestres acquis et de la situation personnelle. Partir sans la durée d'assurance requise entraîne une décote par trimestre manquant, partir plus tard peut donner une surcote. Comparer plusieurs dates chiffrées permet d'arbitrer.
          </Reponse>
          <Tableau
            colonnes={["Génération", "Âge légal (fiche Service-public F14043)"]}
            lignes={RP.ageLegalParGeneration.map((g) => [g.generation, g.age])}
            legende="Âges légaux par génération, source Service-public.gouv.fr, fiche F14043 (vérifiée le 14 août 2026), consultée en décembre 2026."
          />
          <p>
            Deux repères s'ajoutent : l'âge du taux plein automatique ({RG.ageTauxPleinAutomatique} ans) et la possibilité de départ anticipé pour carrière longue, sous conditions. Voir <LienSal slug="carriere-longue-age-depart-salaries" /> et le guide sur la <Link to="/guide/surcote-decote-retraite">surcote et la décote</Link>.
          </p>

          <h2 id="rachat">Un rachat de trimestres est-il envisageable ?</h2>
          <Reponse>
            Oui, sous conditions. Le rachat des années d'études ou incomplètes est possible avant {RT.ageMaxRachat} ans, tant qu'aucune pension n'est demandée, dans la limite de {RG.rachatTrimestresPlafond} trimestres. Son coût est élevé et croît avec l'âge : il se compare à d'autres usages de la même somme, sans résultat garanti.
          </Reponse>
          <p>
            Le rachat peut améliorer le taux de la pension ou la durée d'assurance, mais ne sert pas toujours à avancer le départ : les trimestres rachetés n'entrent pas dans la carrière longue de la même façon que des trimestres cotisés. L'analyse complète figure dans <LienSal slug="rachat-trimestres-annees-etudes-salaries" />.
          </p>

          <h2 id="indemnite">Que prévoir pour l'indemnité de départ ?</h2>
          <Reponse>
            Un salarié qui part de lui-même à la retraite peut percevoir une indemnité de départ, dont le montant minimal est fixé par le code du travail ou la convention collective. Elle est en principe soumise à l'impôt sur le revenu et aux cotisations sociales. Son usage (épargne, PER, trésorerie) se prépare avant la perception.
          </Reponse>
          <p>
            Les modalités d'imposition et les usages possibles sont expliqués dans le guide sur l'<Link to="/guide/indemnite-depart-retraite-impot-que-faire">indemnité de départ à la retraite</Link>. Les montants minimaux légaux (code du travail, articles L. 1237-9 et D. 1237-1) dépendent de l'ancienneté, et la convention collective ou le contrat de travail peuvent prévoir davantage : les valeurs en vigueur sont à lire sur service-public.gouv.fr avant de chiffrer un scénario. Un départ à l'initiative de l'employeur (mise à la retraite) suit un régime différent de celui du départ volontaire.
          </p>

          <h2 id="epargne">Que devient l'épargne salariale (PEE, PER collectif) ?</h2>
          <Reponse>
            Le PEE est en principe bloqué {ES.delaiBlocagePeeAnnees} ans, mais la rupture du contrat de travail est un cas de déblocage anticipé. Le PER collectif est conçu pour la retraite et peut sortir en capital ou en rente selon son règlement. Les gains sont soumis aux prélèvements sociaux ({ES.psGainsPct.toLocaleString("fr-FR")} % en droit commun).
          </Reponse>
          <p>
            La demande de déblocage s'adresse au teneur de compte, avec un justificatif de la rupture du contrat. Le déblocage fait sortir de l'argent d'une enveloppe parfois fiscalement avantageuse : il se décide en tenant compte de la fiscalité, des besoins de revenus et de la durée de placement restante. Détails : <Link to="/guide/debloquer-pee-perco-depart-retraite">débloquer son PEE et son PERCO</Link> et <LienSal slug="per-collectif-epargne-salariale-retraite" />.
          </p>

          <h2 id="activite">Retraite progressive ou cumul : continuer à travailler ?</h2>
          <Reponse>
            La retraite progressive permet de réduire son activité (entre {RP.quotiteMin} % et {RP.quotiteMax} % d'un temps complet) en percevant une fraction de la pension, sous conditions d'âge, de trimestres et d'accord de l'employeur. Le cumul emploi-retraite suppose de liquider toutes ses pensions, avec des règles de plafonnement qui changent pour les pensions prenant effet à partir du 1er janvier 2027.
          </Reponse>
          <p>
            Les deux dispositifs ont des conditions, des délais de demande (lettre à l'employeur au moins {RP.delaiReponseEmployeurMois} mois à l'avance pour la retraite progressive) et des effets différents sur les droits acquis. Pour les pensions prenant effet à partir de 2027, le cumul est encadré par un seuil annuel de {RP.seuilCumul2027.toLocaleString("fr-FR")} € de revenus d'activité et de remplacement, au-delà duquel la pension est réduite de {RP.tauxReductionAuDela} % du dépassement entre l'âge légal et {RP.ageCumulLibre} ans (règles à reconfirmer sur Service-public avant décision). Voir <LienSal slug="cumul-emploi-retraite-salarie" /> et le guide sur la <Link to="/guide/retraite-progressive-demarche-delais-employeur">retraite progressive : démarche et délais</Link>.
          </p>

          <h2 id="calendrier">Quel calendrier suivre ?</h2>
          <Reponse>
            À l'approche du départ, l'ordre habituel est le suivant : relevé de carrière et corrections, estimation officielle, choix de la date, éventuel rachat, information de l'employeur, dépôt de la demande de retraite, puis décisions sur l'épargne et l'indemnité. Le délai de dépôt, compté en mois, figure sur lassuranceretraite.fr.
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
            Le repère « moins de {C.horizonAnnees} ans avant le départ » est un cadrage éditorial, pas une règle : certaines démarches (rachat, correction du relevé) demandent davantage de temps, d'autres se font quelques mois avant. Le calendrier général de préparation est dans <LienSal slug="calendrier-preparation-retraite-salarie" />, et les démarches de dépôt dans le guide sur la <Link to="/guide/demande-de-retraite-demarches-calendrier">demande de retraite</Link>. Selon la situation, un échange avec un professionnel peut aider à relier ces décisions : voir <LienSal slug="offre-preparation-depart-retraite" />.
          </p>

          <ARetenir
            points={[
              "Un relevé de carrière contrôlé tôt permet de corriger une anomalie avant le dépôt du dossier.",
              "L'estimation officielle est indicative : le montant définitif est fixé par les caisses.",
              "Date de départ, rachat, épargne et activité après la retraite se décident ensemble, en comparant coûts et contreparties.",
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
