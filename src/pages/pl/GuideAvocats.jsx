import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PL_S02 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideAvocats.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

// Cotisation complémentaire : chaque tranche de revenu est taxée à son propre taux.
function cotisationComplementaire(revenu, taux) {
  let reste = revenu;
  let bas = 0;
  let total = 0;
  C.trancheComplementaire.forEach((haut, i) => {
    const part = Math.max(0, Math.min(reste, haut - bas));
    total += (part * taux[i]) / 100;
    reste -= part;
    bas = haut;
  });
  return total;
}

export default function GuideAvocats() {
  const revenu = C.exempleRevenuNet;
  const forfaitBase = C.forfaitBase.an6etPlus;
  const propBase = (Math.min(revenu, C.plafondBaseProportionnelle) * C.tauxBaseProportionnelle) / 100;
  const compC1 = cotisationComplementaire(revenu, C.tauxClasse1);
  const compC2 = cotisationComplementaire(revenu, C.tauxClasse2);
  const invDeces = C.forfaitInvaliditeDeces.an5etPlus;
  const totalC1 = forfaitBase + propBase + compC1 + invDeces;
  const pointsPour1000 = C.exempleCotisationPoints / C.coutPoint;
  const pensionPour1000 = pointsPour1000 * C.valeurPoint;
  const pointsCompC1 = compC1 / C.coutPoint;
  const pensionCompC1 = pointsCompC1 * C.valeurPoint;
  const baseMensuelle = C.pensionBaseEntiere / 12;
  const exTrimestres = 146;
  const exPensionBase = (C.pensionBaseEntiere / C.trimestresTauxPleinNes1969) * exTrimestres;
  const decoteMaxPct = C.decoteParTrimestrePct * C.decoteMaxTrimestresBase;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Un régime de base propre à la CNBF, une complémentaire en points et une prévoyance : comment s'articulent ces étages, ce qu'ils financent, et où l'épargne personnelle entre en jeu."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Les avocats ne relèvent pas du régime de base commun des autres libéraux : la CNBF gère leur retraite de base (pension forfaitaire de {euros(C.pensionBaseEntiere)} par an à taux plein en {C.annee}, selon son barème), une retraite complémentaire en points et l'invalidité-décès. La part de la pension liée aux revenus vient donc surtout de la complémentaire, ce qui peut conduire à examiner une épargne personnelle.
          </EnBref>
          <Sommaire
            items={[
              ["caisse", "Quelle caisse gère la retraite d'un avocat ?"],
              ["base", "Comment fonctionne la retraite de base de la CNBF ?"],
              ["complementaire", "Comment fonctionne la retraite complémentaire ?"],
              ["cotisations", "Que cotise un avocat, et sur quelle base ?"],
              ["depart", "À quel âge et dans quelles conditions partir ?"],
              ["invalidite", "Que couvre l'invalidité-décès ?"],
              ["statuts", "Collaborateur, associé, salarié : qu'est-ce qui change ?"],
              ["cumul-rachat", "Cumul emploi-retraite et rachat de trimestres : que prévoit la CNBF ?"],
              ["epargne", "Quelles pistes d'épargne étudier en complément ?"],
              ["cabinet", "Quel lien avec la transmission du cabinet ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CNBF">
            Caisse nationale des barreaux français, organisme de sécurité sociale des avocats : elle recouvre leurs cotisations et leur sert les pensions de retraite de base et complémentaire ainsi que les prestations d'invalidité et de décès.
          </Definition>

          <h2 id="caisse">Quelle caisse gère la retraite d'un avocat ?</h2>
          <Reponse>
            La retraite d'un avocat est gérée par la CNBF, la Caisse nationale des barreaux français, à laquelle il est affilié dès sa prestation de serment et son inscription au barreau. Elle gère le régime de base, le régime complémentaire et l'invalidité-décès. La CNBF est autonome : son régime de base n'est pas celui de la CNAVPL.
          </Reponse>
          <p>
            Les autres professions libérales cotisent à un régime de base commun géré par la CNAVPL, puis à la complémentaire de leur propre caisse. Les avocats font exception : leur régime de base est propre à la CNBF, fonctionne en trimestres et verse une pension forfaitaire. Pour situer la CNBF parmi les autres caisses, voir le <LienPL slug="comparatif-caisses-retraite-liberaux" />.
          </p>

          <h2 id="base">Comment fonctionne la retraite de base de la CNBF ?</h2>
          <Reponse>
            La retraite de base de la CNBF est un montant forfaitaire annuel, fixé chaque année, qui n'a aucun lien avec le revenu de l'avocat. Le taux plein est servi lorsque la durée d'assurance requise est atteinte (166 à 172 trimestres selon l'année de naissance) ; en deçà, la pension est calculée au prorata des trimestres.
          </Reponse>
          <p>
            Selon le barème CNBF {C.annee}, la retraite de base forfaitaire à taux plein s'élève à <strong>{euros(C.pensionBaseEntiere)} par an</strong>, soit environ {euros(Math.round(baseMensuelle))} bruts par mois, après une revalorisation de {fr(C.revalorisationBasePct, 2)} % au 1<sup>er</sup> janvier {C.annee}. Exemple donné par la CNBF pour un avocat né en 1968 : {C.trimestresTauxPleinNes1969} trimestres donnent droit à ce montant, 146 trimestres à {euros(Math.round(exPensionBase))} ({euros(C.pensionBaseEntiere)} ÷ {C.trimestresTauxPleinNes1969} × 146). L'ancienne règle dite « des quinze ans » est supprimée pour les pensions liquidées depuis le 1<sup>er</sup> janvier 2017.
          </p>
          <p>
            Conséquence directe : que l'avocat ait déclaré 60 000 € ou 300 000 € de revenus, sa retraite de base est la même pour une carrière donnée. Ce sont la carrière (nombre de trimestres) et le régime complémentaire qui déterminent l'écart avec le revenu d'activité. La CNBF ne publie pas, dans les pages consultées, de pension moyenne réelle ni de taux de remplacement : ces ordres de grandeur, avec leurs limites, sont traités dans <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="complementaire">Comment fonctionne la retraite complémentaire ?</h2>
          <Reponse>
            La retraite complémentaire des avocats fonctionne en points. Chaque année, la cotisation proportionnelle au revenu, calculée par tranches selon la classe choisie, est convertie en points en la divisant par le coût d'acquisition du point. La pension annuelle est égale au total des points multiplié par la valeur de service du point, fixée par la CNBF.
          </Reponse>
          <Definition terme="Valeur de service et coût d'acquisition du point">
            la valeur de service est le montant annuel versé par point acquis ; le coût d'acquisition est la somme de cotisation nécessaire pour obtenir un point. Les deux sont fixés chaque année par la CNBF et peuvent évoluer.
          </Definition>
          <p>
            En {C.annee}, le coût d'acquisition du point est de {fr(C.coutPoint, 4)} € et sa valeur de service de {fr(C.valeurPoint, 4)} € au 1<sup>er</sup> janvier. À titre d'illustration arithmétique, {euros(C.exempleCotisationPoints)} de cotisation complémentaire correspondent à environ {fr(pointsPour1000, 0)} points, soit {euros(Math.round(pensionPour1000))} de pension annuelle brute, <em>aux valeurs de {C.annee}</em>. Ces valeurs changent chaque année : ce calcul n'est ni une projection ni une garantie de pension future.
          </p>
          <p>
            Le régime complémentaire est servi au même âge et au même taux que la base. Il peut subir la même minoration si la durée d'assurance tous régimes n'est pas atteinte (1,25 % par trimestre manquant, dans la limite de 25 %). Pour les pensions prenant effet depuis le 1<sup>er</sup> janvier 2024, la majoration de 10 % pour trois enfants s'applique aussi à la complémentaire.
          </p>

          <h2 id="cotisations">Que cotise un avocat, et sur quelle base ?</h2>
          <Reponse>
            Un avocat non salarié cotise à la retraite de base (une cotisation forfaitaire selon l'ancienneté, plus {fr(C.tauxBaseProportionnelle, 1)} % du revenu net dans la limite d'un plafond), à la retraite complémentaire (taux par tranches selon la classe choisie) et à l'invalidité-décès (forfait). Les cotisations de l'année sont d'abord provisionnelles, puis régularisées sur le revenu réel.
          </Reponse>
          <Tableau
            legende={`Barème CNBF ${C.annee} : cotisations de l'avocat non salarié (source : CNBF)`}
            colonnes={["Régime", "Cotisation", "Détail"]}
            lignes={[
              ["Base — forfait", `${euros(C.forfaitBase.an1)} / ${euros(C.forfaitBase.an2)} / ${euros(C.forfaitBase.an3)} / ${euros(C.forfaitBase.an4et5)} / ${euros(C.forfaitBase.an6etPlus)}`, "Années 1, 2, 3, 4 et 5, puis 6e année et suivantes (ou avocat de 65 ans et plus)"],
              ["Base — proportionnelle", `${fr(C.tauxBaseProportionnelle, 1)} % du revenu net`, `Dans la limite de ${euros(C.plafondBaseProportionnelle)} de revenu ; assiette provisoire de ${C.assietteDebutPassPct} % du PASS pour les 1re et 2e années`],
              ["Complémentaire — classe 1", C.tauxClasse1.map((t) => fr(t, 1) + " %").join(" / "), `Taux appliqués à chacune des 5 tranches de revenu, jusqu'à ${euros(C.trancheComplementaire[4])}`],
              ["Complémentaire — classe 2", C.tauxClasse2.map((t) => fr(t, 1) + " %").join(" / "), "Mêmes tranches ; classe choisie dans l'espace personnel en janvier"],
              ["Invalidité-décès", `${euros(C.forfaitInvaliditeDeces.an1a4)} (années 1 à 4) ou ${euros(C.forfaitInvaliditeDeces.an5etPlus)}`, `Forfait ; le barreau verse en outre ${euros(C.forfaitInvaliditeDeces.partBarreau)} par avocat non salarié`],
            ]}
          />
          <p>
            <strong>Exemple illustratif.</strong> Hypothèses : un avocat inscrit depuis plus de cinq ans, avec un revenu net de {euros(revenu)} et le barème {C.annee} (pas un cas réel). Cotisations de base : {euros(forfaitBase)} + {euros(Math.round(propBase))} = {euros(Math.round(forfaitBase + propBase))}. Complémentaire : environ {euros(Math.round(compC1))} en classe 1 et {euros(Math.round(compC2))} en classe 2, en appliquant à chaque tranche son taux (hypothèse de calcul fondée sur la description du barème en cinq tranches, à confirmer avec le simulateur officiel de la CNBF, accessible dans l'espace avocats de cnbf.fr). Invalidité-décès : {euros(invDeces)}. Total en classe 1 : environ {euros(Math.round(totalC1))} par an, hors contribution équivalente aux droits de plaidoirie, prélèvements sociaux et autres cotisations. En classe 1, ces {euros(Math.round(compC1))} de complémentaire équivalent à environ {fr(pointsCompC1, 0)} points, soit {euros(Math.round(pensionCompC1))} de pension annuelle brute pour cette année de cotisation, aux valeurs {C.annee}.
          </p>
          <p>
            Les cotisations sont exigibles au 30 avril, avec possibilité de paiement fractionné ou de prélèvement ; elles sont calculées d'abord sur le revenu de l'avant-dernière année, puis révisées et régularisées. Un retard entraîne une majoration de 5 % puis 0,6 % par trimestre de retard, selon la CNBF. Le détail des étages de cotisation pour l'ensemble des libéraux figure dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="depart">À quel âge et dans quelles conditions partir ?</h2>
          <Reponse>
            L'âge légal dépend de l'année de naissance : {C.ageLegalNes1969} ans à partir de la génération 1969, avec {C.trimestresTauxPleinNes1969} trimestres tous régimes pour le taux plein, ou {C.ageTauxPleinAuto} ans quelle que soit la durée d'assurance. Avant, une décote de {fr(C.decoteParTrimestrePct)} % par trimestre manquant s'applique, et l'avocat doit en principe avoir quitté le barreau.
          </Reponse>
          <Tableau
            legende="Âge légal et durée d'assurance pour le taux plein (extrait, source : CNBF)"
            colonnes={["Année de naissance", "Âge légal", "Trimestres pour le taux plein"]}
            lignes={[
              ["1962", "62 ans et 6 mois", "169"],
              ["1963", "62 ans et 9 mois", "170"],
              ["1964", "62 ans et 9 mois", "171"],
              ["1966", "63 ans et 3 mois", "172"],
              ["1968", "63 ans et 9 mois", "172"],
              ["À partir de 1969", `${C.ageLegalNes1969} ans`, `${C.trimestresTauxPleinNes1969}`],
            ]}
          />
          <p>
            La décote est définitive : {fr(C.decoteParTrimestrePct)} % par trimestre manquant, jusqu'à {C.decoteMaxTrimestresBase} trimestres pour la base (soit {fr(decoteMaxPct, 0)} %). Elle s'apprécie sur le plus favorable des deux critères (durée ou âge du taux plein). À l'inverse, la surcote de {fr(C.surcoteParTrimestrePct)} % par trimestre cotisé au-delà ne porte que sur la retraite de base. La pension prend effet au premier jour d'un trimestre civil, et la demande doit parvenir avant la fin du trimestre précédent. Pour les mécanismes généraux, voir notre guide sur <Link to="/guide/surcote-decote-retraite">la surcote et la décote</Link> et celui sur <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et la durée d'assurance</Link>.
          </p>

          <h2 id="invalidite">Que couvre l'invalidité-décès ?</h2>
          <Reponse>
            Pour les avocats non salariés, la CNBF verse, après les 90 premiers jours d'arrêt pris en charge par le contrat de prévoyance du barreau, des indemnités journalières de {euros(C.indemniteJournaliere)} par jour, puis une pension d'invalidité permanente. En cas de décès en activité, elle prévoit un capital de {euros(C.capitalDeces)} et une allocation aux orphelins.
          </Reponse>
          <p>
            Selon la CNBF, la pension d'invalidité permanente est égale à la moitié de la retraite de base entière, ou de la retraite de base proportionnelle au-delà de 20 ans d'ancienneté, et peut être versée jusqu'à 62 ans ; elle peut être complétée par le contrat du barreau. Les conditions sont strictes (au moins 12 mois d'affiliation, arrêt total d'activité, cotisations à jour). Le capital-décès n'est pas imposable et est réglé hors succession. Le conjoint collaborateur, l'aide sociale de la caisse et la contribution équivalente aux droits de plaidoirie ne sont pas traités ici : la CNBF en présente les conditions sur son site. Ces prestations ne remplacent pas une prévoyance individuelle adaptée au niveau de revenu, point à examiner séparément de la retraite.
          </p>

          <h2 id="statuts">Collaborateur, associé, salarié : qu'est-ce qui change ?</h2>
          <Reponse>
            Le mode d'exercice influence l'assiette et le mode de paiement des cotisations, pas l'affiliation à la CNBF. Un avocat salarié cotise aussi à la CNBF, sur son salaire brut, avec un partage employeur-salarié ; un avocat qui exerce à titre libéral cotise sur son revenu professionnel et règle lui-même ses cotisations.
          </Reponse>
          <p>
            Le formulaire d'affiliation de la CNBF distingue trois modes d'exercice : libéral, salarié et associé. Pour l'avocat salarié, la cotisation de base se compose du forfait et de {fr(C.tauxBaseProportionnelle, 1)} % du salaire brut dans la limite d'un plafond, et la quote-part du salarié est de 40 % des cotisations. Pour un associé de SELARL, de SELAS ou d'une autre structure, la qualification sociale (travailleur non salarié ou assimilé salarié) et le poids de la rémunération par rapport aux dividendes changent la base de cotisation et donc les droits : ce point est détaillé dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />. Il est à confirmer auprès de la CNBF et de l'Urssaf pour chaque situation.
          </p>

          <h2 id="cumul-rachat">Cumul emploi-retraite et rachat de trimestres : que prévoit la CNBF ?</h2>
          <Reponse>
            Jusqu'au 31 décembre 2026, un avocat peut cumuler sa pension CNBF avec son activité s'il a le taux plein et a liquidé tous ses droits dans tous les régimes. Pour les pensions prenant effet à partir du {C.cumulReformeDate}, la loi de financement de la sécurité sociale pour 2026 réforme ce dispositif, avec des plafonds de revenus.
          </Reponse>
          <p>
            Sous le régime actuel, le retraité actif continue de cotiser ; ses cotisations ouvrent de nouveaux droits uniquement en retraite de base, et aucun droit en complémentaire. La CNBF a annoncé que les décrets d'application ont été publiés au Journal officiel du 3 novembre 2026 et qu'elle diffusera une fiche pratique mise à jour : le texte de la réforme prime sur cette présentation générale. Les paliers d'âge et les plafonds de revenus applicables à partir de 2027 ne sont pas détaillés ici : ils figurent dans la fiche de la CNBF. Pour la comparaison avec d'autres caisses, voir <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">notre guide du cumul emploi-retraite</Link>.
          </p>
          <p>
            Côté rachat, la CNBF permet de racheter jusqu'à {C.rachatTrimestresMax} trimestres (études supérieures diplômantes ou années sans validation de 4 trimestres, sans cotisation à aucun régime), pour les assurés de 20 à 66 ans. Deux options existent : relever seulement la durée d'assurance tous régimes, ou ajouter des droits dans le régime. Le prix dépend de l'âge et de l'option, il est fixé par arrêté, et la CNBF indique qu'il est déductible des revenus professionnels. Voir aussi <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat de trimestres</Link>.
          </p>

          <h2 id="epargne">Quelles pistes d'épargne étudier en complément ?</h2>
          <Reponse>
            Selon la situation, un avocat peut étudier le plan d'épargne retraite individuel, l'assurance-vie, l'immobilier ou l'épargne détenue dans sa société. Chaque support a ses contreparties : blocage de l'épargne pour le PER, fiscalité de sortie, frais, risque de perte en capital. Le Madelin n'est plus souscriptible depuis le {C.dateFermetureMadelin}.
          </Reponse>
          <Tableau
            legende="Panorama général des pistes (informatif, hors recommandation)"
            colonnes={["Piste", "Ce qu'elle permet", "Contreparties à examiner"]}
            lignes={[
              ["PER individuel", "Versements en principe déductibles du revenu imposable dans des plafonds ; sortie en capital ou en rente à la retraite", "Épargne bloquée jusqu'à la retraite sauf cas de déblocage prévus par la loi ; imposition à la sortie ; frais et risque de perte en capital sur les supports en unités de compte"],
              ["Assurance-vie", "Enveloppe souple, disponible, avec un cadre fiscal et successoral spécifique", "Pas de déduction à l'entrée ; frais ; capital non garanti sur les unités de compte ; fiscalité des gains au rachat"],
              ["Immobilier (SCPI, LMNP…)", "Diversification patrimoniale, revenus potentiels", "Illiquidité, vacance, frais, fiscalité des revenus et plus-values, risque de perte en capital"],
              ["Épargne en société", "Selon la structure, possibilité de loger une partie de l'épargne dans la société", "Fiscalité et traitement social spécifiques ; dépend du statut de l'associé"],
            ]}
          />
          <p>
            Les cotisations obligatoires à la CNBF sont déductibles du revenu professionnel ; l'épargne volontaire est un sujet distinct, avec ses propres plafonds. Le plafond de déduction des versements sur un PER dépend du revenu de chacun et de ses autres cotisations : il n'est pas chiffré ici. Les règles du PER pour les indépendants sont expliquées dans <LienPL slug="per-madelin-liberaux" />, et notre guide <Link to="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour un indépendant</Link> précise ce que devient un ancien contrat. Les autres enveloppes sont présentées dans <LienPL slug="assurance-vie-scpi-lmnp-liberaux" />. Une épargne de long terme ne s'envisage qu'après avoir examiné son horizon, ses besoins de liquidité et sa tolérance au risque ; une simulation indicative est possible avec le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2 id="cabinet">Quel lien avec la transmission du cabinet ?</h2>
          <Reponse>
            Le produit d'une éventuelle transmission du cabinet peut compléter les revenus de retraite, mais il reste incertain : il dépend d'un repreneur, du mode de transmission, de la valorisation et de la fiscalité. Il est donc prudent de ne pas le compter comme acquis dans une estimation de pension et de l'examiner à part.
          </Reponse>
          <p>
            La transmission (cession, intégration d'un collaborateur, retrait progressif) a des effets sur l'imposition, sur la période de cumul éventuelle et sur la date de départ. Ces points relèvent de conseils juridiques et fiscaux spécialisés. Notre guide <LienPL slug="transmission-cabinet-patientele-retraite" /> expose les principes généraux, et la forme de la société d'exercice est abordée dans <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <ARetenir
            points={[
              `La retraite de base des avocats est un forfait propre à la CNBF (${euros(C.pensionBaseEntiere)} par an à taux plein en ${C.annee}), sans lien avec les revenus : la part liée aux revenus vient de la complémentaire en points.`,
              "Les valeurs du point et les barèmes sont fixés chaque année par la CNBF : les exemples chiffrés sont arithmétiques, pas des projections.",
              `Le cumul emploi-retraite change pour les pensions prenant effet à partir du ${C.cumulReformeDate} : à vérifier auprès de la CNBF avant toute décision.`,
              "Toute épargne complémentaire a ses contreparties (blocage, fiscalité, frais, risque de perte en capital) et dépend de la situation de chacun.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CNBF — Barème des cotisations et prestations 2026", url: "https://www.cnbf.fr/wp-content/uploads/2026/01/Bareme-CNBF-2026.01.01.pdf" },
              { label: "CNBF — Les cotisations de l'avocat non-salarié", url: "https://www.cnbf.fr/espace-avocats/les-cotisations/les-cotisations-de-lavocat-non-salarie/" },
              { label: "CNBF — La préparation de la retraite", url: "https://www.cnbf.fr/espace-avocats/les-droits/la-preparation-de-la-retraite/" },
              { label: "CNBF — Demande de liquidation, calcul des droits", url: "https://www.cnbf.fr/espace-avocats/les-droits/demande-de-liquidation-calcul-des-droits/" },
              { label: "CNBF — Le cumul emploi-retraite", url: "https://www.cnbf.fr/espace-avocats/les-droits/le-cumul-emploi-retraite/" },
              { label: "CNBF — Rachat de trimestre", url: "https://www.cnbf.fr/espace-avocats/les-droits/rachat-de-trimestre/" },
              { label: "CNBF — L'invalidité-décès", url: "https://www.cnbf.fr/espace-avocats/les-droits/linvalidite-deces/" },
              { label: "CNBF — Les cotisations de l'avocat salarié et de son employeur", url: "https://www.cnbf.fr/espace-avocats/les-cotisations/les-cotisations-de-lavocat-salarie-et-de-son-employeur/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "per-madelin-liberaux",
              "societe-exercice-selarl-sasu-retraite",
              "transmission-cabinet-patientele-retraite",
              "comparatif-caisses-retraite-liberaux",
              "assurance-vie-scpi-lmnp-liberaux",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'avocat." />
    </>
  );
}
