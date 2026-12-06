import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros, PER_PLAFOND } from "../../components/hypotheses.js";
import { PL_S03 as B } from "../../components/hypotheses-pl.js";
import { PL_S26 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuidePsychologues.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

// Pension annuelle d'une année de cotisation au régime réel, barème Cipav 2026 (hypothèses illustratives)
function pensionAnnee(revenu) {
  const pass = PER_PLAFOND.pass2026;
  const t1 = Math.min(revenu, pass) / B.base.euroParPointT1;
  const t2 = Math.min(revenu, pass * 5) / B.base.euroParPointT2;
  const pointsBase = Math.min(t1, B.base.pointsMaxT1) + Math.min(t2, B.base.pointsMaxT2);
  const cotCompl =
    (Math.min(revenu, pass) * B.complementaire.taux1) / 100 +
    (Math.max(0, Math.min(revenu, pass * B.complementaire.multiplePassMax) - pass) * B.complementaire.taux2) / 100;
  const pointsCompl = cotCompl / B.complementaire.valeurAchatPoint;
  return pointsBase * B.base.valeurServicePoint + pointsCompl * B.complementaire.valeurServicePoint;
}

export default function GuidePsychologues() {
  const n = B.exemples.annees;
  const rev = B.exemples.revenuA;
  const pensionAn = pensionAnnee(rev) * n;
  const ratio = (pensionAn / rev) * 100;
  const partRetraiteMicro = Math.round((B.microEntrepreneur.repartitionBasePct + B.microEntrepreneur.repartitionComplPct) * 10) / 10;
  const cotRetraiteMicro = Math.round(B.microEntrepreneur.ca4Trimestres * (B.microEntrepreneur.tauxForfaitSocial / 100) * (partRetraiteMicro / 100));

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Cipav, points, statut micro ou réel, exercice mixte salarié et libéral, cumul : ce qui est propre à la retraite d'un psychologue ou d'un psychothérapeute en libéral."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Les psychologues et les psychothérapeutes libéraux sont affiliés à la Cipav (code APE {C.codeApe}), qui gère leur retraite de base et leur retraite complémentaire en points, avec une prévoyance invalidité-décès. La pension reflète les cotisations versées : en {C.annee}, le point de base vaut {fr(B.base.valeurServicePoint, 4)} € par an et le point complémentaire {fr(B.complementaire.valeurServicePoint)} €. Le statut (micro ou réel) et l'exercice mixte salarié-libéral pèsent sur les droits.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Quelle caisse de retraite pour un psychologue libéral ?"],
              ["points", "Comment se construisent les droits à la retraite ?"],
              ["statut", "Micro-entreprise ou régime réel : quel effet sur les droits ?"],
              ["mixte", "Que se passe-t-il en cas d'exercice mixte salarié et libéral ?"],
              ["depart", "À quel âge partir et peut-on continuer à exercer ?"],
              ["ecart", "Comment mesurer l'écart avec son revenu et quelles pistes ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cipav">
            Caisse interprofessionnelle de prévoyance et d'assurance vieillesse, qui gère la retraite de base, la retraite complémentaire et la prévoyance de professions libérales dont les architectes, les psychologues, les psychothérapeutes et les ostéopathes.
          </Definition>

          <h2 id="caisse">Quelle caisse de retraite pour un psychologue libéral ?</h2>
          <Reponse>
            Les psychologues et les psychothérapeutes libéraux relèvent de la Cipav. Cette caisse les cite dans la liste des professions affiliées, avec le code APE {C.codeApe}. L'affiliation est automatique lors de la déclaration d'activité au guichet unique, sans démarche spécifique, et les cotisations sont appelées par l'Urssaf.
          </Reponse>
          <p>
            Cette affiliation ne dépend ni de la profession de santé au sens de la convention d'assurance maladie, ni du mode d'exercice : un psychologue en cabinet, en micro-entreprise ou en société d'exercice libéral reste concerné pour ses revenus libéraux. Il ne faut pas le confondre avec les auxiliaires médicaux conventionnés, rattachés à une autre caisse : voir notre guide sur la <LienPL slug="infirmiers-kines-retraite-carpimko" />. Pour situer la Cipav parmi les autres caisses, consultez le <LienPL slug="comparatif-caisses-retraite-liberaux" />, et pour le fonctionnement général des régimes de base et complémentaire, la page sur les <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="points">Comment se construisent les droits à la retraite ?</h2>
          <Reponse>
            La pension se calcule à partir de trois éléments : les points acquis par les cotisations, leur valeur de service au départ et le taux de liquidation. Le régime de base plafonne les points à {B.base.pointsMaxT1} par an en tranche 1. En {C.annee}, le point de base vaut {fr(B.base.valeurServicePoint, 4)} € et le point complémentaire {fr(B.complementaire.valeurServicePoint)} € par an.
          </Reponse>
          <Tableau
            colonnes={["Élément", "Régime de base", "Régime complémentaire"]}
            lignes={[
              ["Points", `Proportionnels aux cotisations, dans la limite de ${B.base.pointsMaxT1} points par an en tranche 1`, "Proportionnels aux cotisations versées"],
              ["Valeur de service du point (2026)", `${fr(B.base.valeurServicePoint, 4)} €`, `${fr(B.complementaire.valeurServicePoint)} €`],
              ["Revalorisation", "Fixée par les pouvoirs publics, au 1er octobre", "Fixée chaque année par le conseil d'administration de la Cipav, au 1er janvier"],
              ["Barème de cotisation complémentaire (2026)", "—", `${B.complementaire.taux1} % des revenus jusqu'à 1 PASS, ${B.complementaire.taux2} % de 1 à ${B.complementaire.multiplePassMax} PASS`],
            ]}
            legende="Fonctionnement de la retraite à la Cipav. Source : Cipav, pages « Comment est calculée ma retraite ? » et fiches pratiques 2026."
          />
          <p>
            <strong>Une précision sur les barèmes.</strong> Le barème de cotisation complémentaire ci-dessus est celui de la fiche pratique Cipav 2026, et l'exemple chiffré ci-dessous en dépend. D'autres publications du secteur (guide 2026 de la CNAVPL) mentionnent des taux différents, mais précisent que les appels de cotisations provisionnels 2026 restent calculés sur le barème de la Cipav. Le taux de la tranche 1 du régime de base n'est pas repris ici : les publications consultées divergent. Le taux applicable à votre situation figure sur votre appel de cotisations et sur l'espace personnel Cipav, qui font foi.
          </p>
          <p>
            Lorsque le total de points acquis au régime complémentaire reste inférieur à {B.complementaire.seuilVfuPoints} points, la Cipav indique que la pension complémentaire est versée sous la forme d'un versement forfaitaire unique, équivalent à {B.complementaire.vfuAnnees} fois son montant brut annuel. Les barèmes sont revus chaque année : vérifiez toujours le millésime.
          </p>
          <p>
            <strong>Exemple illustratif</strong> (hypothèses : revenu net d'activité constant de {euros(rev)} pendant {n} ans, régime réel, barème et valeurs du point {C.annee} supposés inchangés, taux plein, pension brute avant prélèvements sociaux et impôt) : on obtient environ {euros(pensionAn)} par an, soit {euros(pensionAn / 12)} par mois, c'est-à-dire environ {Math.round(ratio)} % du revenu de référence. Ce n'est ni une projection ni une promesse : les revenus d'un psychologue varient selon l'année, la valeur du point évolue et les droits réels se lisent sur le relevé de carrière. Pour des ordres de grandeur comparés entre professions, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="statut">Micro-entreprise ou régime réel : quel effet sur les droits ?</h2>
          <Reponse>
            En micro-entreprise, le forfait social de {fr(B.microEntrepreneur.tauxForfaitSocial, 1)} % du chiffre d'affaires finance la retraite, la prévoyance et la maladie ; un trimestre se valide par tranche de {nb(B.microEntrepreneur.caParTrimestre)} € de chiffre d'affaires en {C.annee}. Au régime réel, les droits suivent le bénéfice net imposable. Le statut modifie donc les points et trimestres acquis.
          </Reponse>
          <p>
            Selon la Cipav, quatre trimestres exigent au moins {euros(B.microEntrepreneur.ca4Trimestres)} de chiffre d'affaires en {C.annee}, et aucun trimestre n'est validé en dessous de {euros(B.microEntrepreneur.caParTrimestre)}. Pour {euros(B.microEntrepreneur.ca4Trimestres)} déclarés, la part du forfait affectée à la retraite de base ({fr(B.microEntrepreneur.repartitionBasePct, 1)} %) et à la complémentaire ({fr(B.microEntrepreneur.repartitionComplPct, 1)} %) représente environ {euros(cotRetraiteMicro)} de cotisations, calcul purement arithmétique à partir de la répartition publiée. En micro-entreprise le chiffre d'affaires sert d'assiette, sans déduction des charges réelles : le rapport entre cotisations et droits n'est donc pas celui d'un régime réel. Le taux de {fr(B.microEntrepreneur.tauxForfaitSocial, 1)} % est celui indiqué par la Cipav dans sa page « Cotiser » ; une ancienne page de calcul des cotisations micro affichait un taux inférieur, probablement antérieur : contrôlez le taux en vigueur sur votre espace Urssaf. Les professionnels qui hésitent entre les deux statuts trouveront des éléments dans le guide sur la <LienPL slug="consultants-freelances-retraite-cipav" />, qui détaille la logique micro et réel pour les libéraux de la Cipav.
          </p>

          <h2 id="mixte">Que se passe-t-il en cas d'exercice mixte salarié et libéral ?</h2>
          <Reponse>
            Un psychologue qui exerce en partie comme salarié (hôpital, structure, établissement scolaire) et en partie en libéral constitue des droits dans plusieurs régimes. La Cipav ne cotise que sur l'activité libérale. La demande de retraite est unique : elle se fait en ligne et chaque caisse examine ensuite ses propres droits.
          </Reponse>
          <p>
            Les trimestres validés dans les différents régimes se cumulent, dans la limite de quatre par an, pour apprécier la durée d'assurance. Une pension peut ainsi être servie par plusieurs caisses, chacune calculant sa part selon ses règles. Prenons, à titre purement descriptif et sans valeur de projection, un revenu libéral annuel de {euros(C.exempleMixte.revenuLiberal)} : la Cipav ne retient que ces revenus pour ses points, tandis que le salaire du temps partiel nourrit les points et trimestres du régime général et de l'Agirc-Arrco. Les trimestres s'additionnent pour la durée d'assurance, mais chaque pension reste calculée séparément, avec ses propres barèmes. Ces principes sont généraux : la Cipav n'a pas publié, à notre connaissance, de page dédiée aux psychologues exerçant à la fois en salariat et en libéral ; vérifiez votre cas auprès des caisses concernées. Le relevé de carrière consolidé, disponible sur le portail inter-régimes, permet de vérifier ce que chaque régime a enregistré, y compris pour les périodes de remplacement ou de reprise d'activité.
          </p>

          <h2 id="depart">À quel âge partir et peut-on continuer à exercer ?</h2>
          <Reponse>
            L'âge légal de départ va de {C.ages.legalMini} à {C.ages.legalMaxi} ans selon l'année de naissance : {C.ages.legalMaxi} ans à partir de la génération {C.ages.generationLegal64}. Le taux plein suppose la durée d'assurance requise, soit {C.ages.trimestresGen1965} trimestres pour les générations récentes, ou l'âge de {C.ages.tauxPleinSansDuree} ans. Le cumul emploi-retraite permet de poursuivre l'activité sous conditions.
          </Reponse>
          <p>
            Avant l'âge du taux plein, une pension liquidée sans la durée d'assurance requise est minorée. Au-delà de l'âge légal et de la durée requise, une majoration existe sous conditions. Des dispositifs de rachat de trimestres peuvent combler une partie des périodes manquantes : dans le régime de base des libéraux, le rachat porte au plus sur {B.rachat.maxTrimestres} trimestres et s'adresse aux assurés de {B.rachat.ageMin} ans et plus et de moins de {B.rachat.ageMaxExclu} ans, le coût étant calculé par la caisse selon l'âge et les revenus (voir <LienPL slug="rachat-trimestres-points-liberaux" /> ; les conditions de la Cipav sont à confirmer auprès d'elle avant toute décision). Pour les principes de la décote, voir aussi notre <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link>.
          </p>
          <p>
            Pour un premier versement de pension à compter du {C.cumul2027.entreeEnVigueur}, la Cipav a publié le 8 décembre 2026 les règles suivantes : avant l'âge légal, les revenus d'activité sont déduits de la pension dès le premier euro ; entre l'âge légal et {C.ages.tauxPleinSansDuree} ans, le cumul est possible jusqu'à {euros(C.cumul2027.plafondSansReduction)} par an sans réduction, puis la pension est réduite de {C.cumul2027.tauxReduction} % du dépassement ; à partir de {C.ages.tauxPleinSansDuree} ans, le cumul est sans plafond. Les personnes dont la première pension a pris effet avant cette date restent soumises aux règles actuelles, dont le plafond de revenus d'activité est exprimé en fonction du plafond annuel de la Sécurité sociale (PASS) ; le montant exact à retenir pour votre situation est à confirmer auprès de la Cipav. Le détail caisse par caisse figure dans <LienPL slug="cumul-emploi-retraite-liberal" />, et le <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">guide général sur le cumul emploi-retraite</Link> en donne les principes.
          </p>

          <h2 id="ecart">Comment mesurer l'écart avec son revenu et quelles pistes ?</h2>
          <Reponse>
            On compare le revenu net mensuel souhaité à la retraite avec la pension estimée à partir du relevé de points et de trimestres. La pension d'un libéral est généralement inférieure à son revenu d'activité, l'écart variant selon la carrière, le statut et l'âge de départ. Le niveau de vie visé reste un choix personnel.
          </Reponse>
          <p>
            Aucune statistique officielle de revenu moyen ou de pension moyenne propre aux psychologues libéraux n'a été trouvée : cette page ne propose donc aucun chiffre moyen par profession, pour ne pas en inventer. Les ordres de grandeur disponibles portent sur l'ensemble des affiliés de la Cipav (voir le guide de comparaison cité plus bas). Pour votre cas, la démarche est la suivante : relever vos points et trimestres sur le relevé de carrière, estimer la pension à l'âge visé, puis la rapporter au revenu net mensuel dont vous souhaitez disposer, charges et impôt compris. Le <Link to="/bilan-retraite">bilan retraite</Link> aide à structurer cette comparaison. Les professions libérales dans leur ensemble sont présentées dans le <Link to="/professions-liberales">hub dédié</Link>.
          </p>
          <p>
            Pour compléter une pension, un psychologue libéral peut notamment ouvrir un plan d'épargne retraite individuel (PER), dont les versements peuvent être déductibles dans certaines limites (voir <LienPL slug="per-madelin-liberaux" />), ou recourir à d'autres enveloppes. Chaque solution a ses contreparties : capital bloqué jusqu'à la retraite sauf cas de déblocage prévus par la loi, fiscalité à la sortie, frais, risque de perte en capital sur les supports en unités de compte. Le Madelin n'est plus ouvert aux nouvelles souscriptions depuis le {B.madelinFermeture}. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne un ordre de grandeur pédagogique.
          </p>

          <ARetenir
            points={[
              `Les psychologues et psychothérapeutes libéraux sont affiliés à la Cipav (code APE ${C.codeApe}) : base et complémentaire en points, plus la prévoyance.`,
              `En ${C.annee}, le point vaut ${fr(B.base.valeurServicePoint, 4)} € en base et ${fr(B.complementaire.valeurServicePoint)} € en complémentaire ; le relevé de carrière donne les droits réels.`,
              "Micro-entreprise ou régime réel, exercice mixte salarié-libéral : le statut change points, trimestres et pension.",
              `Les règles du cumul emploi-retraite évoluent pour un premier versement à compter du ${C.cumul2027.entreeEnVigueur} : à vérifier auprès de la caisse.`,
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Cipav — Qui est assuré à la Cipav (professions et codes APE)", url: "https://www.lacipav.fr/qui-est-assure-a-la-cipav" },
              { label: "Cipav — Comment est calculée ma retraite ?", url: "https://www.lacipav.fr/calcul-retraite" },
              { label: "Cipav — Cotiser pour acquérir des droits à la retraite et à la prévoyance", url: "https://www.lacipav.fr/cotiser-pour-acquerir-des-droits-retraite-prevoyance" },
              { label: "Cipav — À quel âge prendre ma retraite ?", url: "https://www.lacipav.fr/quel-age-prendre-retraite" },
              { label: "Cipav — La pension de retraite", url: "https://www.lacipav.fr/pension-de-retraite-cipav" },
              { label: "Cipav — Cumul emploi-retraite : ce qu'il faut savoir en 2027 (8 décembre 2026)", url: "https://www.lacipav.fr/cumul-emploi-retraite-informations-2027" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "comparatif-caisses-retraite-liberaux",
              "per-madelin-liberaux",
              "pension-moyenne-taux-remplacement-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "consultants-freelances-retraite-cipav",
              "rachat-trimestres-points-liberaux",
              "cumul-emploi-retraite-liberal",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/surcote-decote-retraite", "Surcote et décote"],
              ["/bilan-retraite", "Bilan retraite"],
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
