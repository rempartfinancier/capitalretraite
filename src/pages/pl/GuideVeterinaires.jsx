import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros, PER_PLAFOND } from "../../components/hypotheses.js";
import { PL_S07 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideVeterinaires.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;
const eur = (n, d = 2) => `${n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d })} €`;
const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideVeterinaires() {
  const { base: b, rc, rid, cumul, demographie: d, exemple: ex } = C;
  const classeB = rc.classes[0];
  const pensionRcAn = classeB.points * rc.valeurPoint;
  const pensionRcCarriere = ex.annees * classeB.points * rc.valeurPoint;

  return (
    <>
      <EnTetePL
        h1={meta.h1}
        sub="Régime de base, régime complémentaire par classes, invalidité-décès : comment la CARPV construit la retraite d'un vétérinaire libéral, ce qu'elle coûte en 2026 et où se situent les marges de manœuvre."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un vétérinaire libéral cotise à trois régimes obligatoires gérés par la CARPV : le régime de base, un régime complémentaire propre à la profession, en points et par classes, et un régime invalidité-décès. En 2026, selon la CARPV, la cotisation complémentaire va de {euros(rc.classes[0].cotisation)} à {euros(rc.classes[3].cotisation)} selon le revenu, avec un point de retraite servi {eur(rc.valeurPoint)} par an à partir de {rc.ageTauxPlein} ans.
          </EnBref>
          <Sommaire
            items={[
              ["fonctionnement", "Comment fonctionne la retraite d'un vétérinaire libéral ?"],
              ["base", "Comment cotise-t-on au régime de base ?"],
              ["complementaire", "Comment fonctionne le régime complémentaire de la CARPV ?"],
              ["pension", "Quelle pension peut-on espérer de la CARPV ?"],
              ["age", "À quel âge un vétérinaire peut-il partir à la retraite ?"],
              ["prevoyance", "Que couvre l'invalidité-décès ?"],
              ["cumul", "Peut-on cumuler retraite et activité ?"],
              ["societe", "Que change l'exercice en société (SEL) ?"],
              ["epargne", "Quelles pistes d'épargne pour compléter ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CARPV">
            Caisse autonome de retraites et de prévoyance des vétérinaires, organisme de droit privé à but non lucratif, section professionnelle de la CNAVPL, qui gère la retraite de base, la retraite complémentaire et la prévoyance des vétérinaires libéraux.
          </Definition>

          <h2 id="fonctionnement">Comment fonctionne la retraite d'un vétérinaire libéral ?</h2>
          <Reponse>
            Un vétérinaire libéral est affilié à la CARPV dès son inscription à l'Ordre en exercice libéral. Elle gère trois régimes obligatoires : le régime de base des libéraux (RBL), commun à toutes les professions libérales, un régime complémentaire propre aux vétérinaires, et un régime invalidité-décès (RID), qui n'ouvre pas de droits à la retraite.
          </Reponse>
          <Tableau
            colonnes={["Régime", "Principe", "Cotisation 2026"]}
            lignes={[
              ["Base (RBL)", "Points et trimestres ; valeur du point fixée par l'État", `${pc(b.tauxT1)} jusqu'à 1 PASS, puis ${pc(b.tauxT2)} jusqu'à ${b.plafondT2Pass} PASS`],
              ["Complémentaire (RC)", "Points acquis par classes, selon l'assiette de l'année précédente", `De ${euros(rc.classes[0].cotisation)} (classe B) à ${euros(rc.classes[3].cotisation)} (classe E)`],
              ["Invalidité-décès (RID)", "Prévoyance obligatoire en trois classes de garantie", `De ${euros(rid.minimum)} à ${euros(rid.maximum)}`],
            ]}
            legende="Les trois régimes de la CARPV en 2026 (CARPV, livret cotisations et prestations 2026)."
          />
          <p>
            La CARPV est l'une des caisses de la CNAVPL. Pour situer son architecture par rapport aux autres caisses de libéraux, voir le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de retraite des libéraux</LienPL>. Les cotisations sont appelées sur les revenus non salariés déclarés à l'administration fiscale : des acomptes provisoires de mars à juillet, puis un appel détaillé en juillet, avec régularisation de l'année précédente.
          </p>

          <h2 id="base">Comment cotise-t-on au régime de base de la CARPV ?</h2>
          <Reponse>
            Pour 2026, la cotisation au régime de base est de {pc(b.tauxT1)} des revenus jusqu'à un plafond annuel de la sécurité sociale ({euros(PER_PLAFOND.pass2026)}), puis de {pc(b.tauxT2)} jusqu'à {b.plafondT2Pass} fois ce plafond. Selon la CARPV, la cotisation minimale est de {euros(b.cotisationMin)} et la cotisation maximale de {euros(b.cotisationMax)}, pour {b.pointsMax} points par an.
          </Reponse>
          <p>
            L'assiette est le revenu professionnel brut (chiffre d'affaires diminué des charges), auquel s'applique un abattement forfaitaire de {b.abattementAssiettePct} % depuis la réforme de l'assiette sociale de la loi de financement de la sécurité sociale pour 2024, tel que le décrit le livret CARPV 2026. Son application à une situation donnée (statut, forme d'exercice, revenus annexes) se confirme auprès de la caisse ou d'un expert-comptable. Un revenu de {euros(b.seuilTrimestre)} suffit à valider un trimestre d'assurance (150 heures de Smic).
          </p>
          <p>
            Les deux premières années d'exercice, la cotisation est provisionnelle et forfaitaire : {euros(b.cotisationDebut)} en 2026 (assiette de {euros(b.assietteDebut)}), puis régularisée quand le revenu réel est connu. Sur demande, la cotisation peut être calculée sur une estimation du revenu de l'année en cours, sans pénalité en cas de sous-estimation en 2026. La déductibilité de ces cotisations obligatoires et des versements volontaires est détaillée dans <LienPL slug="deduction-fiscale-retraite-liberaux" />.
          </p>

          <h2 id="complementaire">Comment fonctionne le régime complémentaire de la CARPV ?</h2>
          <Reponse>
            C'est un régime en points, par répartition, organisé en classes. La classe est déterminée par l'assiette de l'année précédente : la classe B s'applique jusqu'à 76 994 euros, puis C, D et E au-delà. Chaque classe donne un nombre de points fixe par an. En 2026, le point est acheté {euros(rc.prixAchatPoint)}, selon la CARPV.
          </Reponse>
          <Tableau
            colonnes={["Classe", "Assiette (année N-1)", "Cotisation 2026", "Points par an"]}
            lignes={rc.classes.map((c) => [c.nom, c.assiette, euros(c.cotisation), c.points])}
            legende="Classes de cotisation du régime complémentaire en 2026 (CARPV, livret 2026)."
          />
          <p>
            Trois mécanismes permettent d'ajuster la cotisation, avec des contreparties sur la pension future :
          </p>
          <ul>
            <li>
              <strong>Allègement :</strong> possible si l'assiette est inférieure à {euros(rc.allegementSeuil)}. La cotisation descend alors de {euros(rc.allegements[4].cotisation)} (classe A, {rc.allegements[4].points} points) à {euros(rc.allegements[0].cotisation)} ({rc.allegements[0].points} points). La demande vaut trois ans ; moins de points signifie une retraite complémentaire plus faible.
            </li>
            <li>
              <strong>Option de classe supérieure :</strong> cotiser volontairement dans une classe plus haute, pour acquérir plus de points. L'option est prise pour au moins {rc.optionDureeMini} ans et n'est plus admise après {rc.optionAgeMax} ans. La CARPV indique que ces cotisations sont déductibles fiscalement ; elles réduisent aussi la trésorerie disponible.
            </li>
            <li>
              <strong>Rachat de points :</strong> de {rc.rachatAgeMin} à {rc.rachatAgeMax} ans, la surcotisation de rachat permet de racheter {rc.rachatPartPointsPct} % des points acquis à {rc.rachatAgeMin} ans, dans la limite de {rc.rachatPointsMax} points, étalés sur cinq ans.
            </li>
          </ul>
          <p>
            Une option de réversion intégrale existe aussi : contre une majoration de {rc.majorationReversionPct} % de la cotisation, les points sont réversibles à {rc.reversionIntegralePct} % au conjoint marié survivant, au lieu de {rc.reversionPct} %.
          </p>

          <h2 id="pension">Quelle pension peut-on espérer de la CARPV ?</h2>
          <Reponse>
            La pension se calcule en multipliant les points acquis par la valeur du point : {eur(b.valeurPoint, 4)} pour le régime de base et {eur(rc.valeurPoint)} pour le régime complémentaire en 2026, selon la CARPV. Ces valeurs sont révisées chaque année. Seul le relevé de carrière d'un vétérinaire permet une estimation individuelle ; aucune moyenne ne la remplace.
          </Reponse>
          <p>
            La CARPV ne publie pas, dans les documents consultés, de montant de pension moyen : une moyenne serait peu parlante, la pension dépendant de la classe et du nombre d'années. Pour illustrer le mécanisme, et sans aucune projection : une année de cotisation en classe B donne {classeB.points} points, soit {euros(pensionRcAn)} de retraite complémentaire annuelle brute à {rc.ageTauxPlein} ans au barème 2026. Avec les hypothèses simplificatrices de {ex.annees} années en {ex.classe.toLowerCase()}, une valeur du point inchangée et un départ à {rc.ageTauxPlein} ans, cela représenterait {euros(pensionRcCarriere)} brut par an pour cet étage seulement. La valeur du point, le barème et les règles évolueront. Les régimes de base et complémentaire sont à considérer ensemble.
          </p>
          <p>
            Selon le rapport d'activité 2025 de la CARPV, le régime complémentaire compte {nb(d.cotisantsRC)} cotisants et {nb(d.allocatairesDroitDirect)} allocataires de droit direct, et l'âge moyen de départ en retraite complémentaire est de {d.ageMoyenDepartRC}. Pour situer l'écart entre pension et revenu d'activité, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Le <Link to="/simulateur-retraite">simulateur retraite</Link> permet de poser ses propres hypothèses ; l'espace adhérent de la CARPV et le portail info-retraite offrent des estimations officielles.
          </p>

          <h2 id="age">À quel âge un vétérinaire libéral peut-il partir à la retraite ?</h2>
          <Reponse>
            Pour le régime de base, l'âge légal dépend de la génération : 62 ans pour les générations 1958 à 1960, jusqu'à 64 ans à partir de 1969. Le taux plein est automatique à {b.ageTauxPlein} ans. Le régime complémentaire s'ouvre dès {rc.ageMini} ans, avec un taux plein à {rc.ageTauxPlein} ans et une décote de {pc(rc.decotePct)} par trimestre manquant.
          </Reponse>
          <p>
            Pour le régime de base, la décote est de {pc(b.decotePct)} par trimestre manquant, tandis que la surcote est de {pc(b.surcotePct)} par trimestre cotisé au-delà de la durée requise, à condition qu'il soit cotisé à partir de l'âge légal. Une majoration de {b.majoration3EnfantsPct} % s'applique à la pension de base, comme à la pension complémentaire, à partir de trois enfants. Le régime complémentaire ne prévoit aucune surcote au-delà de {rc.ageTauxPlein} ans. Des départs anticipés existent pour carrière longue, inaptitude et handicap. Le livret 2026 de la CARPV décale l'application de la réforme à partir du 1er septembre 2026 et la présente par génération ; les repères ci-dessus sont donc indicatifs, certaines pages du site de la caisse affichant des chiffres plus anciens (âge légal ou surcote). En cas de doute, le livret le plus récent et l'espace adhérent font foi, et le calendrier peut encore être modifié par la loi. Pour le calcul des trimestres requis, voir <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>
          <p>
            Le rachat de trimestres du régime de base est possible dans la limite de {b.rachatTrimestresMax} trimestres (années d'études ou années incomplètes), à un barème fixé annuellement par arrêté, avec un tarif préférentiel pour les jeunes actifs dans une limite de quatre trimestres. Pour le coût et l'intérêt d'un rachat, voir <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat de trimestres</Link>.
          </p>

          <h2 id="prevoyance">Que couvre le régime invalidité-décès de la CARPV ?</h2>
          <Reponse>
            Le régime invalidité-décès verse un capital décès, une rente de survie au conjoint, des rentes d'éducation aux enfants et une rente d'invalidité à partir de {rid.seuilInvaliditePct} % d'invalidité reconnue depuis plus d'un an. Il offre un socle de protection : la CARPV précise qu'il ne couvre ni la maladie de longue durée ni les invalidités inférieures à {rid.seuilInvaliditePct} %.
          </Reponse>
          <Tableau
            colonnes={["Classe", "Cotisation 2026", "Capital décès", "Rente d'invalidité à 66 %", "Rente d'invalidité à 100 %"]}
            lignes={[
              ["Minimum", euros(rid.minimum), euros(rid.capitalDeces.minimum), euros(rid.renteInvalidite66.minimum), euros(rid.renteInvalidite100.minimum)],
              ["Médium", euros(rid.medium), euros(rid.capitalDeces.medium), euros(rid.renteInvalidite66.medium), euros(rid.renteInvalidite100.medium)],
              ["Maximum", euros(rid.maximum), euros(rid.capitalDeces.maximum), euros(rid.renteInvalidite66.maximum), euros(rid.renteInvalidite100.maximum)],
            ]}
            legende="Cotisations (tarif normal) et prestations annuelles du RID en 2026 (CARPV, livret 2026)."
          />
          <p>
            À l'affiliation, le vétérinaire est inscrit en classe maximum, sauf demande de classe inférieure dans le mois suivant la réception du questionnaire. Un tarif spécial s'applique aux vétérinaires de moins de 35 ans à l'installation, pendant les trois premières années. En cas d'invalidité reconnue depuis plus d'un an, la cotisation au régime complémentaire est dispensée avec acquisition de points. Depuis le {rid.ijDepuis}, des indemnités journalières existent pour les {rid.ijJours} premiers jours d'incapacité de travail, après un délai de carence de trois jours. Ces prestations restent un socle : une prévoyance complémentaire peut être étudiée selon la situation.
          </p>

          <h2 id="cumul">Un vétérinaire peut-il cumuler sa retraite et une activité libérale ?</h2>
          <Reponse>
            Oui, selon la CARPV. Le cumul est intégral, sans limite de revenus, si le vétérinaire a atteint l'âge du taux plein ou justifie de la durée requise, et a liquidé toutes ses retraites. À défaut, le cumul est plafonné et les cotisations versées n'ouvrent aucun droit supplémentaire à la retraite de base ni à la complémentaire.
          </Reponse>
          <p>
            En cumul intégral, les cotisations continuent d'être dues. Elles peuvent ouvrir droit à une seconde pension du régime de base, plafonnée à {cumul.secondePensionPassPct} % du PASS, soit {euros(cumul.secondePensionMax)} par an en 2026, sans majoration. La retraite progressive est une autre option : à partir de 60 ans pour le régime de base, avec un revenu d'activité minimal, et jusqu'à {rc.progressivePartMaxPct} % des points complémentaires liquidables. Le détail des règles par caisse est traité dans <LienPL slug="cumul-emploi-retraite-liberal" />.
          </p>

          <h2 id="societe">Que change l'exercice en société (SEL) pour la retraite d'un vétérinaire ?</h2>
          <Reponse>
            L'affiliation à la CARPV est obligatoire pour les dirigeants de sociétés d'exercice libéral et de sociétés par actions simplifiées d'exercice. Pour le régime de base, la CARPV précise que les dividendes perçus en SEL au-delà de 10 % du capital social entrent dans l'assiette. La rémunération, elle, détermine les cotisations et donc les points acquis.
          </Reponse>
          <p>
            Choisir entre rémunération et dividendes modifie à la fois la fiscalité, les cotisations et les droits à la retraite : plus de cotisations signifie plus de points, mais une trésorerie personnelle moindre. Les effets selon la forme juridique (SELARL, SELAS, EURL, SASU) sont détaillés dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />. La cession de la clinique ou des parts de la société peut aussi constituer une source de capital à la retraite, avec une fiscalité et des conditions propres : voir <LienPL slug="transmission-cabinet-patientele-retraite" />.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne pour compléter la retraite d'un vétérinaire ?</h2>
          <Reponse>
            Au-delà des régimes obligatoires, un vétérinaire peut mobiliser un plan d'épargne retraite, une assurance-vie, de l'immobilier ou le produit d'une cession. Chaque solution a ses contreparties : fiscalité des versements et de la sortie, blocage, frais, risque de perte en capital ou illiquidité. Le choix dépend de la situation, des revenus et de l'horizon.
          </Reponse>
          <ul>
            <li>
              <strong>Options de la CARPV :</strong> option de classe supérieure ou rachat de points, qui restent dans le cadre du régime complémentaire. Les points achetés dépendent des règles et de la valeur du point fixées par la caisse, pas d'un rendement de marché.
            </li>
            <li>
              <strong>PER :</strong> versements déductibles dans des limites légales, capital bloqué jusqu'à la retraite sauf cas de déblocage anticipé, sortie imposée, supports exposés au risque de perte en capital. Le Madelin n'est plus souscriptible depuis le 1er octobre 2020 ; le PER est le cadre actuel. Voir <LienPL slug="per-madelin-liberaux" />.
            </li>
            <li>
              <strong>Assurance-vie :</strong> épargne disponible, fiscalité des gains au rachat, supports en unités de compte exposés au risque de perte en capital.
            </li>
            <li>
              <strong>Immobilier :</strong> revenus locatifs possibles, mais rendement non garanti, illiquidité, charges et fiscalité propres.
            </li>
          </ul>
          <p>
            Pour estimer l'ordre de grandeur de l'écart à combler, le site propose aussi un <Link to="/bilan-retraite">bilan retraite</Link>. Il s'agit d'un cadrage général, qui n'est pas un conseil personnalisé.
          </p>

          <ARetenir
            points={[
              "Un vétérinaire libéral relève de la CARPV, avec un régime de base, un régime complémentaire par classes et un régime invalidité-décès.",
              "Le régime complémentaire fonctionne par classes : la cotisation dépend du revenu, les points acquis aussi, avec des options d'allègement ou de classe supérieure.",
              "La valeur du point, le barème et l'âge de départ évoluent : le relevé de carrière reste la base de toute estimation.",
              "Toute épargne complémentaire comporte des contreparties : fiscalité, blocage, frais, risque.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CARPV — Comprendre vos cotisations et prestations, guide 2026", url: "https://www.carpv.fr/wp-content/uploads/2026/10/Livret-2026_-octobre-VD.pdf" },
              { label: "CARPV — Comprendre vos cotisations et vos appels de cotisations", url: "https://www.carpv.fr/vos-retraites/comprendre-vos-cotisations-et-vos-appels-de-cotisations/" },
              { label: "CARPV — Les retraites de base, complémentaire et réversion", url: "https://www.carpv.fr/vos-retraites/les-retraites-de-base-complementaire-et-reversion/" },
              { label: "CARPV — Le cumul emploi-retraite", url: "https://www.carpv.fr/vos-retraites/le-cumul-emploi-retraite/" },
              { label: "CARPV — Rapport d'activité 2025", url: "https://www.carpv.fr/wp-content/uploads/2026/10/CARPV_RA2025.pdf" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "transmission-cabinet-patientele-retraite",
              "societe-exercice-selarl-sasu-retraite",
              "comparatif-caisses-retraite-liberaux",
              "deduction-fiscale-retraite-liberaux",
              "cumul-emploi-retraite-liberal",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de vétérinaire libéral." />
    </>
  );
}
