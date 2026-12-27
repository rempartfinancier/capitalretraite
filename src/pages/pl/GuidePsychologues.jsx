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
        sub="Cabinet deux jours par semaine, poste à l'hôpital le reste du temps, parfois sous le régime micro : comment la Cipav compte vos droits, et ce que chaque situation change à la pension."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un psychologue ou un psychothérapeute libéral cotise à la Cipav (code APE {C.codeApe}) pour sa retraite de base, sa complémentaire et sa prévoyance invalidité-décès. Tout fonctionne en points : en {C.annee}, un point de base rapporte {fr(B.base.valeurServicePoint, 4)} € par an et un point complémentaire {fr(B.complementaire.valeurServicePoint)} €. Deux choses changent beaucoup le résultat : exercer en micro-entreprise ou au réel, et garder ou non un poste salarié à côté.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "La Cipav, caisse des psychologues libéraux"],
              ["points", "Combien rapportent vos cotisations ?"],
              ["statut", "Micro-entreprise ou régime réel"],
              ["mixte", "Salarié et libéral à la fois"],
              ["depart", "À quel âge s'arrêter, et peut-on garder des patients ?"],
              ["ecart", "Chiffrer l'écart et le combler"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cipav">
            Caisse interprofessionnelle de prévoyance et d'assurance vieillesse. Elle gère la retraite de base, la complémentaire et la prévoyance de plusieurs professions libérales, dont les architectes, les psychologues, les psychothérapeutes et les ostéopathes.
          </Definition>

          <h2 id="caisse">La Cipav, caisse des psychologues libéraux</h2>
          <Reponse>
            La Cipav cite expressément les psychologues et les psychothérapeutes parmi ses professions affiliées, sous le code APE {C.codeApe}. Vous n'avez rien à demander : l'affiliation se fait toute seule quand vous déclarez votre activité au guichet unique. L'Urssaf se charge ensuite d'appeler les cotisations, qui vous donneront des points dans les deux régimes.
          </Reponse>
          <p>
            Que vous exerciez en cabinet, en micro-entreprise ou en société d'exercice libéral, vos revenus libéraux relèvent de cette caisse. Les auxiliaires médicaux conventionnés dépendent d'une autre, présentée dans notre guide sur la <LienPL slug="infirmiers-kines-retraite-carpimko">retraite des infirmiers et kinés à la CARPIMKO</LienPL>. Vous pouvez aussi lire le <LienPL slug="comparatif-caisses-retraite-liberaux">comparatif des caisses de libéraux</LienPL> ou, pour comprendre ce que financent la base et le complémentaire, le guide des <LienPL slug="cotisations-retraite-liberaux-regimes">cotisations retraite d'un libéral</LienPL>.
          </p>

          <h2 id="points">Combien rapportent vos cotisations ?</h2>
          <Reponse>
            Votre pension est le produit de trois éléments : vos points, la valeur du point l'année du départ et un taux, réduit si vous partez trop tôt. Avec {euros(rev)} de revenu net pendant {n} ans, un psychologue au régime réel toucherait environ {euros(pensionAn / 12)} par mois avant prélèvements, soit {Math.round(ratio)} % de son revenu.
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
            <strong>Quel barème avons-nous retenu ?</strong> Celui de la fiche pratique Cipav 2026, pour le tableau comme pour l'exemple qui suit. Le guide 2026 de la CNAVPL mentionne d'autres taux pour le complémentaire, tout en précisant que les appels provisionnels 2026 restent calculés sur le barème de la Cipav. Pour la tranche 1 du régime de base, les publications se contredisent, et nous avons préféré ne pas donner de taux. Le vôtre figure sur votre appel de cotisations et dans votre espace personnel Cipav.
          </p>
          <p>
            Une activité libérale courte ou réduite peut donner très peu de points. En dessous de {B.complementaire.seuilVfuPoints} points au complémentaire, la Cipav ne verse pas de pension mensuelle : elle règle le tout en une fois, pour {B.complementaire.vfuAnnees} fois le montant brut annuel.
          </p>
          <p>
            <strong>Le détail de l'exemple.</strong> Nous avons supposé un revenu net constant de {euros(rev)} pendant {n} ans au régime réel, le barème et les valeurs du point de {C.annee} inchangés, et un départ à taux plein. On obtient environ {euros(pensionAn)} par an, bruts, avant prélèvements sociaux et impôt. En pratique, une patientèle met du temps à se constituer et la valeur du point évolue : fiez-vous à votre relevé de carrière. Pour comparer avec d'autres métiers, voyez <LienPL slug="pension-moyenne-taux-remplacement-liberaux">pension et taux de remplacement d'un libéral</LienPL>.
          </p>

          <h2 id="statut">Micro-entreprise ou régime réel</h2>
          <Reponse>
            En micro-entreprise, vous payez {fr(B.microEntrepreneur.tauxForfaitSocial, 1)} % de votre chiffre d'affaires, et ce forfait couvre la retraite, la prévoyance et la maladie. Chaque tranche de {nb(B.microEntrepreneur.caParTrimestre)} € encaissés en {C.annee} valide un trimestre. Au régime réel, les droits dépendent du bénéfice, donc de ce qui reste une fois les charges déduites.
          </Reponse>
          <p>
            Pour valider une année entière en {C.annee}, il faut encaisser au moins {euros(B.microEntrepreneur.ca4Trimestres)} selon la Cipav. Sous {euros(B.microEntrepreneur.caParTrimestre)}, vous ne validez aucun trimestre. Les quatre trimestres ne font pourtant pas une bonne pension : sur {euros(B.microEntrepreneur.ca4Trimestres)} déclarés, environ {euros(cotRetraiteMicro)} seulement vont à la retraite, si l'on applique la répartition publiée du forfait ({fr(B.microEntrepreneur.repartitionBasePct, 1)} % pour la base, {fr(B.microEntrepreneur.repartitionComplPct, 1)} % pour la complémentaire).
          </p>
          <p>
            La micro-entreprise ne tient pas compte de vos charges réelles. Un loyer de cabinet, une supervision ou des formations ne réduisent donc pas vos cotisations. Le taux de {fr(B.microEntrepreneur.tauxForfaitSocial, 1)} % vient de la page « Cotiser » de la Cipav ; une ancienne page de calcul en affichait un plus bas, probablement périmé, et votre espace Urssaf vous donnera celui en vigueur. Si vous hésitez entre les deux statuts, le guide sur la <LienPL slug="consultants-freelances-retraite-cipav">retraite des consultants et freelances</LienPL>, eux aussi à la Cipav, compare leurs effets plus en détail.
          </p>

          <h2 id="mixte">Salarié et libéral à la fois</h2>
          <Reponse>
            Un mi-temps à l'hôpital, en établissement scolaire ou dans une autre structure, et des patients en libéral le reste de la semaine : vous vous constituez alors des droits dans plusieurs régimes. La Cipav ne compte que l'activité libérale. Au moment de partir, une seule demande en ligne suffit, et chaque caisse calcule sa part.
          </Reponse>
          <p>
            Prenons un psychologue qui tire {euros(C.exempleMixte.revenuLiberal)} par an de son cabinet. Ce revenu, et lui seul, lui donne des points Cipav. Son salaire à temps partiel alimente le régime général et l'Agirc-Arrco. Les trimestres des deux activités s'additionnent pour la durée d'assurance, dans la limite de quatre par an, mais chaque pension est calculée séparément, selon les règles de sa caisse.
          </p>
          <p>
            La Cipav n'a pas publié, à notre connaissance, de page sur ce double exercice. Vérifiez donc votre cas auprès de chaque caisse. Le relevé de carrière du portail inter-régimes montre ce que chacune a enregistré : contrôlez en priorité les remplacements et les reprises d'activité.
          </p>

          <h2 id="depart">À quel âge s'arrêter, et peut-on garder des patients ?</h2>
          <Reponse>
            Entre {C.ages.legalMini} et {C.ages.legalMaxi} ans selon votre année de naissance, et {C.ages.legalMaxi} ans à partir de la génération {C.ages.generationLegal64}. Pour une pension sans minoration, il faut la durée d'assurance requise, soit {C.ages.trimestresGen1965} trimestres pour les générations récentes, ou attendre {C.ages.tauxPleinSansDuree} ans. Vous pouvez ensuite continuer à recevoir des patients, sous conditions.
          </Reponse>
          <p>
            Travailler au-delà de l'âge légal et de la durée requise peut au contraire majorer la pension ; notre <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link> explique les deux mécanismes. S'il vous manque des trimestres, par exemple parce que vous avez commencé tard, vous pouvez en racheter jusqu'à {B.rachat.maxTrimestres} dans le régime de base des libéraux, entre {B.rachat.ageMin} ans et moins de {B.rachat.ageMaxExclu} ans. La caisse fixe le prix selon l'âge et les revenus. Demandez-lui ses conditions exactes avant de vous décider, et lisez <LienPL slug="rachat-trimestres-points-liberaux">rachat de trimestres et de points pour un libéral</LienPL>.
          </p>
          <p>
            Les règles du cumul changent pour les premières pensions versées à compter du {C.cumul2027.entreeEnVigueur}. La Cipav les a publiées le 8 décembre 2026. Avant l'âge légal, vos revenus d'activité sont déduits de la pension dès le premier euro. Entre l'âge légal et {C.ages.tauxPleinSansDuree} ans, vous pouvez gagner {euros(C.cumul2027.plafondSansReduction)} par an sans réduction, puis la pension baisse de {C.cumul2027.tauxReduction} % du dépassement. À partir de {C.ages.tauxPleinSansDuree} ans, il n'y a plus de plafond.
          </p>
          <p>
            Pour un psychologue qui veut garder quelques consultations, attendre {C.ages.tauxPleinSansDuree} ans peut donc faire une grande différence. Si votre première pension a pris effet avant cette réforme, vous restez soumis aux règles actuelles, dont le plafond est fixé par rapport au plafond annuel de la Sécurité sociale (PASS) ; demandez le montant exact à la Cipav. Le guide <LienPL slug="cumul-emploi-retraite-liberal">cumul emploi-retraite d'un libéral</LienPL> passe les caisses en revue, et le <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">guide général</Link> pose les principes.
          </p>

          <h2 id="ecart">Chiffrer l'écart et le combler</h2>
          <Reponse>
            Partez de votre relevé de carrière : relevez vos points et vos trimestres, estimez la pension à l'âge visé, puis comparez-la au revenu net mensuel que vous voulez garder, charges et impôt compris. La pension d'un libéral est généralement inférieure à son revenu d'activité. Reste à savoir de combien, et si cela vous convient.
          </Reponse>
          <p>
            Nous n'avons trouvé aucune statistique officielle sur le revenu ou la pension des seuls psychologues libéraux. Les moyennes disponibles portent sur tous les affiliés de la Cipav, et vous apprendront peu de chose sur votre cas. Le <Link to="/simulateur-retraite">simulateur retraite</Link> donne une première estimation, et le <Link to="/bilan-retraite">bilan retraite</Link> aide à mener la comparaison jusqu'au bout. Les autres métiers ont leur guide dans l'espace <Link to="/professions-liberales">professions libérales</Link>.
          </p>
          <p>
            Pour compléter, un plan d'épargne retraite individuel (PER) est intéressant si vous êtes assez imposé, car ses versements peuvent être déductibles dans certaines limites. L'argent est alors bloqué jusqu'à la retraite, sauf cas prévus par la loi, et imposé à la sortie. Avec des revenus irréguliers ou une faible imposition, une épargne qui reste disponible, comme l'assurance-vie, est souvent plus commode. Dans les deux cas, il y a des frais, et les unités de compte peuvent perdre de la valeur. Le Madelin, lui, est fermé aux nouvelles souscriptions depuis le {B.madelinFermeture} : voyez <LienPL slug="per-madelin-liberaux">PER ou Madelin pour un libéral</LienPL>.
          </p>

          <ARetenir
  titre="À vérifier dans votre dossier"
  points={[
    "Vos remplacements et vos postes salariés figurent bien sur le relevé de carrière.",
    `En micro-entreprise, votre chiffre d'affaires a dépassé ${euros(B.microEntrepreneur.ca4Trimestres)} en ${C.annee} : sinon, cette activité ne valide pas quatre trimestres à elle seule.`,
    `Votre première pension prendra effet avant ou après le ${C.cumul2027.entreeEnVigueur} : les règles du cumul ne sont pas les mêmes.`,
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
