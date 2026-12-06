import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { IND_S12 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideCumulIndependant.meta.js";

const plafond = (C.pass2026 * C.plafondPlafonnePctPass) / 100;
const plafondZrr = (C.pass2026 * C.plafondPlafonneZrrPctPass) / 100;
const secondePension = (C.pass2026 * C.secondePensionPctPass) / 100;
const exRevenu = 10000;
const exDepassement = exRevenu - C.seuil2027;
const exReduction = (exDepassement * C.reductionPct) / 100;

export default function GuideCumulIndependant() {
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Poursuivre ou reprendre une activité après la liquidation de sa retraite : les règles de l'Assurance retraite avant 2027, le nouveau régime des retraites prises à partir du 1er janvier 2027 et ce qu'il change pour un artisan, un commerçant ou un gérant."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un indépendant peut cumuler sa pension et une activité. Pour une retraite prise avant le {C.dateReforme}, le cumul est intégral (toutes retraites liquidées, taux plein) ou plafonné. À partir de cette date, seul l'âge compte : revenus déduits avant l'âge légal, réduction de {C.reductionPct} % au-delà de {euros(C.seuil2027)} par an jusqu'à {C.age67} ans, cumul libre ensuite. Sources : Assurance retraite, Service-public, décembre 2026.
          </EnBref>
          <Sommaire
            items={[
              ["principe", "Comment fonctionne le cumul emploi-retraite d'un indépendant ?"],
              ["avant2027", "Quelles règles pour une retraite prise avant 2027 ?"],
              ["plafond", "Quel plafond en cumul plafonné pour un artisan ou un commerçant ?"],
              ["droits", "Le cumul crée-t-il de nouveaux droits à la retraite ?"],
              ["2027", "Quelles règles pour une retraite prise à partir de 2027 ?"],
              ["statuts", "Artisan, commerçant, gérant, président de SASU : des règles différentes ?"],
              ["demarche", "Comment déclarer la reprise d'activité ?"],
              ["progressive", "Retraite progressive, cession : quelles alternatives et quels liens ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cumul emploi-retraite">
            Situation d'un assuré qui perçoit une pension de retraite liquidée tout en exerçant une activité professionnelle, avec des règles de revenus et de droits fixées par le Code de la sécurité sociale (art. L. 161-22) et appliquées par la caisse de retraite.
          </Definition>

          <h2 id="principe">Comment fonctionne le cumul emploi-retraite d'un indépendant ?</h2>
          <Reponse>
            Le cumul emploi-retraite permet à un artisan, un commerçant ou un gérant de percevoir sa pension tout en poursuivant ou reprenant une activité. Pour les retraites prenant effet avant le 1er janvier 2027, il est intégral ou plafonné ; à partir de cette date, seul l'âge détermine les règles. La caisse doit être informée dans le mois.
          </Reponse>
          <p>
            L'Assurance retraite gère la retraite de base des artisans et commerçants et leur retraite complémentaire (régime complémentaire des indépendants). Cette dernière suit les mêmes règles de cumul que la retraite de base : versée en cumul libéralisé, versée tant que les plafonds ne sont pas dépassés en cumul plafonné, suspendue sinon pour la même durée que la base. Pour le cadre du régime, voir <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>
          <p>
            Selon le statut, la retraite relève de régimes différents : artisans et commerçants (<LienInd slug="artisans-retraite-ssi" /> et <LienInd slug="commercants-retraite-ssi" />), gérants majoritaires, présidents de SASU. Le principe de cumul est commun, ses effets sur les droits varient. Le dispositif général, tous régimes confondus, est décrit dans notre guide sur le <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">cumul emploi-retraite</Link>.
          </p>

          <h2 id="avant2027">Quelles règles pour une retraite prise avant 2027 ?</h2>
          <Reponse>
            Avant 2027, le cumul est intégral si toutes les retraites, de base et complémentaires, françaises et étrangères, sont liquidées et si l'assuré a le taux plein : âge légal et durée d'assurance requise, ou 67 ans. Sinon le cumul est plafonné : les revenus d'activité sont limités et un dépassement peut réduire ou suspendre la pension.
          </Reponse>
          <Tableau
            legende="Cumul emploi-retraite avant le 1er janvier 2027 (Assurance retraite, décembre 2026)"
            colonnes={["", "Cumul intégral", "Cumul plafonné"]}
            lignes={[
              ["Condition", "Toutes les retraites liquidées, et taux plein (âge légal et durée requise, ou 67 ans)", "Les conditions du cumul intégral ne sont pas réunies (départ anticipé, par exemple)"],
              ["Revenus d'activité", "Aucun plafond", "Plafonnés (voir plus bas pour les artisans et commerçants)"],
              ["Dépassement", "Sans objet", "Réduction ou suspension de la pension"],
              ["Nouveaux droits", "Seconde retraite possible, activités exercées depuis le 1er janvier 2023", "Aucun"],
            ]}
          />
          <p>
            Les assurés dont la retraite a pris effet avant le {C.dateReforme} gardent ces règles, même s'ils reprennent une activité plus tard (Assurance retraite, Service-public). Le passage du cumul plafonné au cumul intégral se fait quand toutes les conditions sont réunies, par exemple à 67 ans.
          </p>

          <h2 id="plafond">Quel plafond en cumul plafonné pour un artisan ou un commerçant ?</h2>
          <Reponse>
            Pour un artisan ou un commerçant en cumul plafonné avant 2027, les fiches de caisses relayées par les professionnels indiquent un plafond de {C.plafondPlafonnePctPass} % du PASS, soit {euros(plafond)} sur la base du PASS 2026, relevé à {C.plafondPlafonneZrrPctPass} % du PASS dans certains cas, comme une zone de revitalisation rurale. Au-delà, la pension peut être suspendue.
          </Reponse>
          <p>
            Sur la base du PASS 2026 ({euros(C.pass2026)}), {C.plafondPlafonnePctPass} % représente {euros(plafond)} par an et {C.plafondPlafonneZrrPctPass} % représente {euros(plafondZrr)}. Ces valeurs sont obtenues par calcul à partir du pourcentage indiqué dans les fiches consultées ; le plafond applicable à une situation donnée, son année de référence et les cas de relèvement se confirment auprès de la caisse régionale avant de reprendre une activité. Si le plafond est dépassé, la retraite peut être suspendue pour chaque année de cumul pendant 12 mois au plus.
          </p>
          <p>
            Ce mécanisme diffère de celui des salariés (plafond lié au dernier salaire ou à 1,6 Smic) et de celui des professions libérales : voir <LienPL slug="cumul-emploi-retraite-liberal" /> pour les professions réglementées.
          </p>

          <h2 id="droits">Le cumul crée-t-il de nouveaux droits à la retraite ?</h2>
          <Reponse>
            Pour une retraite prise avant 2027, une seconde retraite est possible en cumul intégral, pour les activités exercées depuis le 1er janvier 2023. Elle se demande à l'arrêt de l'activité ; la base est plafonnée à {C.secondePensionPctPass} % du PASS. En cumul plafonné, aucun droit n'est acquis. À partir de 2027, ces droits ne subsistent qu'à partir de 67 ans.
          </Reponse>
          <p>
            Selon l'Assurance retraite, la seconde retraite ne modifie pas la première et n'est pas automatique : elle se demande à l'arrêt de l'activité. Le plafond de la seconde pension de base est de {C.secondePensionPctPass} % du PASS, soit {euros(secondePension)} par an avec le PASS 2026 ; il est annuel et brut. Les droits nouveaux en retraite complémentaire des indépendants relèvent de règles propres, à confirmer auprès de la caisse ; le plafond de la seconde pension complémentaire n'est pas publié ici. Aucune règle de carence ni de cessation d'activité propre aux indépendants n'est affirmée dans cette page.
          </p>
          <p>
            Le gain attendu reste modeste. Pour situer ce que représente une seconde pension par rapport au revenu, voir <LienInd slug="pension-moyenne-taux-remplacement-independants" />. Pour compléter des trimestres avant la liquidation, voir <LienInd slug="rachat-trimestres-independants" />.
          </p>

          <h2 id="2027">Quelles règles pour une retraite prise à partir de 2027 ?</h2>
          <Reponse>
            Pour les premières retraites prenant effet à partir du 1er janvier 2027, la distinction cumul intégral ou plafonné disparaît. Avant l'âge légal, les revenus sont déduits de la pension. De l'âge légal à 67 ans, la pension est réduite de 50 % du dépassement de 7 000 € par an. À 67 ans, le cumul est libre.
          </Reponse>
          <Tableau
            legende="Cumul emploi-retraite pour une première retraite à compter du 1er janvier 2027 (Assurance retraite, Service-public, décembre 2026)"
            colonnes={["Situation", "Effet du cumul", "Nouveaux droits"]}
            lignes={[
              ["Avant l'âge légal (carrière longue, par exemple)", "Revenus d'activité déduits de la pension, dès le premier euro", "Aucun"],
              [`De l'âge légal à ${C.age67} ans`, `Libre jusqu'à ${euros(C.seuil2027)} par an de revenus ; au-delà, pension réduite de ${C.reductionPct} % du dépassement`, "Aucun"],
              [`À partir de ${C.age67} ans`, "Cumul intégral, sans plafond de revenus", "Oui, seconde retraite"],
            ]}
          />
          <p>
            <strong>Exemple illustratif</strong> (hypothèses : retraite prise après le {C.dateReforme}, assuré entre l'âge légal et {C.age67} ans, revenus d'activité de {euros(exRevenu)} sur l'année) : le dépassement est de {euros(exDepassement)}, la réduction de la pension est de {euros(exReduction)}. Selon l'Assurance retraite, le dépassement est évalué sur les revenus de l'année précédente et la récupération est étalée, sans excéder {C.prelevementMaxFraction} des retraites chaque mois, y compris après l'arrêt de l'activité.
          </p>
          <p>
            Le seuil de {euros(C.seuil2027)} est revalorisé chaque 1er janvier comme le PASS, et les revenus de remplacement, comme les indemnités journalières, comptent aussi. Certains revenus échappent à la réduction (vacations de professionnels de santé, par exemple) : la liste figure dans les décrets de novembre 2026. L'Assurance retraite annonce un simulateur de l'écrêtement pour le premier trimestre 2027. Ces règles étant récentes, elles se confirment auprès de la caisse avant de fixer sa date de départ.
          </p>

          <h2 id="statuts">Artisan, commerçant, gérant, président de SASU : des règles différentes ?</h2>
          <Reponse>
            Les règles de cumul sont légales et communes aux régimes, mais leurs effets varient. Un artisan ou un commerçant relève du régime des indépendants. Un gérant majoritaire relève du même régime que les artisans et commerçants pour l'assurance vieillesse ; un président de SASU, assimilé salarié, du régime général. La caisse compétente applique la règle.
          </Reponse>
          <p>
            Les pages consultées ne détaillent pas de règle propre à chaque statut pour la réforme de 2027 : elles visent les retraites de base et complémentaires en général. Pour un dirigeant, la question du revenu qui continue à être versé (rémunération, dividendes) est traitée dans <LienInd slug="gerant-majoritaire-retraite-tns" /> et <LienInd slug="dirigeant-assimile-salarie-retraite" />. Les conséquences d'une cession d'entreprise sont dans <LienInd slug="cession-entreprise-fonds-de-commerce-retraite" />.
          </p>

          <h2 id="demarche">Comment déclarer la reprise d'activité ?</h2>
          <Reponse>
            L'Assurance retraite demande d'informer la caisse régionale dans le mois suivant la reprise d'activité et de transmettre les pièces justificatives. Il faut aussi la prévenir si les revenus baissent ou si l'activité s'arrête. Les modalités exactes se vérifient auprès de la caisse.
          </Reponse>
          <p>
            Pour la seconde retraite, la demande se fait via le service en ligne « Demander ma retraite après un cumul emploi-retraite » de l'Assurance retraite. Avant de reprendre une activité, un échange avec la caisse ou un professionnel permet de vérifier si l'on relève d'un cumul plafonné ou intégral, et de mesurer l'effet sur la pension.
          </p>

          <h2 id="progressive">Retraite progressive, cession : quelles alternatives et quels liens ?</h2>
          <Reponse>
            La retraite progressive permet de toucher une fraction de sa pension en réduisant son activité, avant la retraite définitive, alors que le cumul suppose une retraite liquidée. La cession d'une entreprise est une opération distincte qui ne dispense pas de respecter les règles de cumul. Les deux options se comparent selon la situation et les règles de la caisse.
          </Reponse>
          <p>
            Notre guide <Link to="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive ou cumul emploi-retraite</Link> compare les deux dispositifs, et la page <Link to="/guide/cumul-emploi-retraite-demarches-declarations">démarches et déclarations</Link> détaille la formalité. Un ordre de grandeur de pension s'obtient avec le <Link to="/simulateur-retraite">simulateur retraite</Link> ; pour une vue d'ensemble, un <Link to="/bilan-retraite">bilan retraite</Link> permet d'objectiver sa situation.
          </p>

          <ARetenir
            points={[
              "Pour une retraite prise avant le 1er janvier 2027 : cumul intégral (toutes retraites liquidées, taux plein) ou plafonné ; les règles antérieures restent applicables aux retraités d'avant cette date.",
              `À partir du 1er janvier 2027 : revenus déduits avant l'âge légal, réduction de ${C.reductionPct} % au-delà de ${euros(C.seuil2027)} par an jusqu'à ${C.age67} ans, cumul libre ensuite.`,
              "Les nouveaux droits à retraite sont limités et dépendent de la date de départ et de l'âge : à confirmer auprès de la caisse avant toute décision.",
              "Informer la caisse dans le mois suivant la reprise d'activité.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite — Cumuler emploi et retraite", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/montant-retraite/cumuler-emploi-retraite.html" },
              { label: "Assurance retraite — Actualité : cumuler emploi et retraite (30 novembre 2026)", url: "https://www.lassuranceretraite.fr/portail-info/sites/pub/hors-menu/actualites-nationales/actif/2026/cumuler-emploi-et-retraite.html" },
              { label: "Service-public — Cumul emploi-retraite : les nouvelles règles à partir de 2027 (10 novembre 2026)", url: "https://www.service-public.gouv.fr/particuliers/actualites/A18914" },
              { label: "Service-public — Cumul emploi-retraite du salarié (F13243)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13243" },
              { label: "Loi n° 2025-1403 du 30 décembre 2025 de financement de la sécurité sociale pour 2026, art. 102 (Légifrance, page d'accueil : rechercher la loi par son numéro)", url: "https://www.legifrance.gouv.fr/" },
              { label: "Sapiendo — Cumul emploi-retraite des artisans, commerçants et professionnels relevant de la SSI (25 juin 2025)", url: "https://www.sapiendo-retraite.fr/information-retraite/cumul-emploi-retraite-pour-artisans-commercants-professionnels-relevant-du-ssi" },
            ]}
            consultees="6 décembre 2026"
          />
          <LiensInd
            slugs={[
              "pension-moyenne-taux-remplacement-independants",
              "cession-entreprise-fonds-de-commerce-retraite",
              "regime-ssi-base-complementaire-independants",
              "rachat-trimestres-independants",
              "artisans-retraite-ssi",
              "commercants-retraite-ssi",
            ]}
            autres={[
              ["/guide/cumul-emploi-retraite-comment-ca-marche", "Le cumul emploi-retraite : comment ça marche"],
              ["/guide/retraite-progressive-ou-cumul-emploi-retraite", "Retraite progressive ou cumul emploi-retraite"],
              ["/independants", "Retraite des indépendants"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/simulateur-retraite", "Simulateur retraite"],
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
