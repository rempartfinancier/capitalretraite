import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros, PER_PLAFOND } from "../../components/hypotheses.js";
import {
  PL_S01 as S01,
  PL_S02 as S02,
  PL_S03 as S03,
  PL_S04 as S04,
  PL_S05 as S05,
  PL_S06 as S06,
  PL_S07 as S07,
  PL_S08 as S08,
  PL_S10 as S10,
  PL_S13 as S13,
  PL_S23 as C,
} from "../../components/hypotheses-pl.js";
import meta from "./ComparatifCaisses.meta.js";

const pc = (n) => `${String(n).replace(".", ",")} %`;
const eur = (n, d = 2) => `${n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d })} €`;
const nb = (n) => n.toLocaleString("fr-FR");

export default function ComparatifCaisses() {
  const pass = PER_PLAFOND.pass2026;
  const rev = C.exempleRevenu;
  // Exemple illustratif : cotisation complémentaire 2026 pour un revenu net de référence
  const exCarmf = (rev * S01.complementaire.taux) / 100;
  const exCipav = (pass * S03.complementaire.taux1) / 100 + ((rev - pass) * S03.complementaire.taux2) / 100;
  const exCavom = (rev * S08.cavom.complementaireLiberal) / 100;
  const exCarpimko = (rev * S05.complementaire.tauxProportionnel2026) / 100;
  const classeCavec = S04.classes.find((c) => rev >= c[1] && (c[2] === null || rev <= c[2]));

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Qui cotise où, ce que finance chaque régime, comment les cotisations et les âges de départ diffèrent : dix caisses comparées en tableaux, chiffres 2026 tirés de leurs pages officielles."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Les libéraux n'ont pas une caisse mais dix, une par profession ou groupe de professions. Presque toutes partagent le même régime de base ({pc(S13.tauxT1)} jusqu'à 1 PASS puis {pc(S13.tauxT2)} jusqu'à {S13.multiplePassT2} PASS en {S13.annee}, selon la CNAVPL) ; c'est le régime complémentaire, l'ASV et la prévoyance qui diffèrent. L'affiliation découle de la profession : il s'agit de comprendre les écarts, pas de choisir une caisse.
          </EnBref>
          <Sommaire
            items={[
              ["caisses", "Quelles sont les caisses de retraite des professions libérales ?"],
              ["base", "Que partagent toutes ces caisses : le régime de base ?"],
              ["complementaire", "Pourquoi les régimes complémentaires diffèrent-ils autant ?"],
              ["point", "Peut-on comparer les valeurs de point d'une caisse à l'autre ?"],
              ["asv", "Quelles professions ont un ASV ou une PCV ?"],
              ["prevoyance", "Que couvre l'invalidité-décès selon la caisse ?"],
              ["age", "Comment l'âge de départ varie-t-il selon la caisse ?"],
              ["choix", "Peut-on choisir ou changer de caisse ?"],
              ["exemple", "Un même revenu, des logiques de cotisation différentes"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CNAVPL">
            Caisse nationale d'assurance vieillesse des professions libérales : organisme qui fédère les sections professionnelles (Cipav, CARMF, CAVEC, CARPIMKO, CAVP, CARPV, CAVOM, CARCDSF, CPRN…) et définit le régime de base commun, les caisses assurant les régimes complémentaires et la prévoyance.
          </Definition>

          <h2 id="caisses">Quelles sont les caisses de retraite des professions libérales ?</h2>
          <Reponse>
            Chaque profession libérale réglementée relève d'une caisse : la CARMF pour les médecins, la CNBF pour les avocats, la Cipav pour les architectes et d'autres professions, la CAVEC pour les experts-comptables, la CARPIMKO pour les auxiliaires médicaux, puis la CAVP, la CARPV, la CPRN, la CAVOM et la CARCDSF. Le tableau situe chacune.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Professions couvertes", "Guide détaillé", "Site officiel"]}
            lignes={C.caisses.map((c) => [
              c.sigle,
              c.professions,
              <LienPL key={c.sigle} slug={c.slug}>Guide {c.sigle}</LienPL>,
              <a key={c.siteLabel} href={c.site} target="_blank" rel="noopener noreferrer">{c.siteLabel}</a>,
            ])}
            legende="Caisses de retraite des professions libérales, périmètre et sites officiels (consultés en décembre 2026). Contacts, adresses et espaces personnels : voir le site de chaque caisse."
          />
          <p>
            Les régimes gérés ne sont pas les mêmes partout : la CARMF et la CARPIMKO gèrent un ASV pour les conventionnés, la CARCDSF une PCV, la CAVP un régime de prestations complémentaires pour les biologistes conventionnés, tandis que la CAVEC, la CARPV, la Cipav, la CPRN et la CAVOM s'en tiennent à la base, au complémentaire et à la prévoyance. L'architecture générale est détaillée dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="base">Que partagent toutes ces caisses : le régime de base ?</h2>
          <Reponse>
            Le régime de base des libéraux est défini au niveau de la CNAVPL : en {S13.annee}, la cotisation est de {pc(S13.tauxT1)} des revenus jusqu'à 1 PASS ({euros(pass)}) puis de {pc(S13.tauxT2)} jusqu'à {S13.multiplePassT2} PASS. Les avocats de la CNBF suivent un régime de base propre.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Cotisation de base 2026", "Particularités publiées par la caisse"]}
            lignes={[
              ["CARMF", `Régime CNAVPL (${pc(S13.tauxT1)} puis ${pc(S13.tauxT2)})`, `Cotisation minimale de ${euros(S01.base.cotisationMin)}`],
              ["CNBF", `Forfait de ${euros(S02.forfaitBase.an1)} (1re année) à ${euros(S02.forfaitBase.an6etPlus)} (6e année et au-delà), plus ${pc(S02.tauxBaseProportionnelle)} du revenu net jusqu'à ${euros(S02.plafondBaseProportionnelle)}`, `Régime propre à la CNBF, droits en trimestres ; pension de base forfaitaire à taux plein de ${euros(S02.pensionBaseEntiere)} par an`],
              ["Cipav", "Régime CNAVPL", `Cotisation forfaitaire de ${euros(S03.base.forfait)} sous ${euros(S03.base.revenuForfait)} de revenu (${S03.base.forfaitTrimestres} trimestres)`],
              ["CAVEC", `Régime CNAVPL (${pc(S04.base.tauxT1)} puis ${pc(S04.base.tauxT2)})`, `Cotisation minimale de ${euros(S04.base.cotisationMin)}, maximale de ${euros(S04.base.cotisationMax)}`],
              ["CARPIMKO", `Régime CNAVPL (${pc(S13.tauxT1)} puis ${pc(S13.tauxT2)})`, "Voir le guide : le complémentaire a changé en 2026"],
              ["CAVP", `Régime CNAVPL (${pc(S06.base.tauxT1)} puis ${pc(S06.base.tauxT2)})`, `Assiette minimale de ${euros(S06.base.assietteMinimale)}, cotisation minimale de ${euros(S06.base.cotisationMinimale)}`],
              ["CARPV", `Régime CNAVPL (${pc(S07.base.tauxT1)} puis ${pc(S07.base.tauxT2)})`, `Cotisation minimale de ${euros(S07.base.cotisationMin)} ; forfait de ${euros(S07.base.cotisationDebut)} les deux premières années`],
              ["CPRN", "Régime de base, cotisation maximale de " + euros(S08.cprn.baseMaxAnnuelle), `Au plus ${S08.cprn.basePointsT1Max} points en tranche 1 et ${S08.cprn.basePointsT2Max} en tranche 2`],
              ["CAVOM", `Régime CNAVPL (${pc(S08.cavom.baseT1)} puis ${pc(S08.cavom.baseT2)})`, `Le taux de ${pc(S08.cavom.baseT1)} s'applique à partir du 2e appel 2026 (taux inférieur auparavant)`],
              ["CARCDSF", `Régime CNAVPL (${pc(S10.base.tauxT1)} puis ${pc(S10.base.tauxT2)})`, `Cotisation minimale de ${euros(S10.base.cotisationMin)} ; ${euros(S10.debut.rblAn1)} la première année`],
            ]}
            legende={`Régime de base en ${S13.annee} : chaque caisse publie ses propres seuils et minima ; leur présentation diffère d'une caisse à l'autre (sources : CNAVPL et pages officielles des caisses).`}
          />
          <p>
            Les cotisations minimales et forfaits du tableau ne sont pas strictement comparables : chaque caisse publie ses propres seuils d'assiette et sa propre présentation, si bien que des écarts de quelques dizaines d'euros peuvent s'expliquer par des définitions différentes plutôt que par une règle plus favorable. Le montant exact à payer figure sur l'appel de cotisation de la caisse. De même, le nombre maximal de points acquis dans le régime de base n'est pas affiché pour toutes les caisses : seul le plafond de la CPRN est cité ici, les autres se lisent sur leurs pages officielles.
          </p>
          <p>
            Les droits du régime de base s'expriment en points et en trimestres validés : en {S13.annee}, un trimestre est validé à partir de {euros(S04.base.revenuTrimestre)} de revenu net d'activité (selon la CAVEC et la CARPV). Le mécanisme de calcul est expliqué dans <LienPL slug="cotisations-retraite-liberaux-regimes" />, et les possibilités de rachat dans <LienPL slug="rachat-trimestres-points-liberaux" />.
          </p>

          <h2 id="complementaire">Pourquoi les régimes complémentaires diffèrent-ils autant ?</h2>
          <Reponse>
            Chaque caisse fixe librement son régime complémentaire : pourcentage du revenu, classes forfaitaires, tranches, ou mélange de répartition et de capitalisation. Les cotisations appelées varient donc dans de fortes proportions pour un même revenu, sans que cela dise quoi que ce soit de la pension finale, qui dépend des points acquis, de leur prix et de leur valeur de service.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Mécanisme de cotisation complémentaire 2026"]}
            lignes={[
              ["CARMF", `${pc(S01.complementaire.taux)} des revenus nets jusqu'à ${S01.complementaire.plafondPass} PASS (maximum ${euros(S01.complementaire.cotisationMax)})`],
              ["CNBF", `Cinq tranches de revenu jusqu'à ${euros(S02.trancheComplementaire[4])} ; taux de ${pc(S02.tauxClasse1[0])} à ${pc(S02.tauxClasse1[4])} (classe 1) ou ${pc(S02.tauxClasse2[4])} (classe 2)`],
              ["Cipav", `${pc(S03.complementaire.taux1)} des revenus jusqu'à 1 PASS, puis ${pc(S03.complementaire.taux2)} entre 1 et ${S03.complementaire.multiplePassMax} PASS`],
              ["CAVEC", `Cotisation forfaitaire par classe de revenu (${S04.classes.length} classes, de ${euros(S04.classes[0][3])} à ${euros(S04.classes[8][3])})`],
              ["CARPIMKO", `${pc(S05.complementaire.tauxProportionnel2026)} appliqués aux revenus du régime de base, entre ${S05.complementaire.assietteMinPass} et ${S05.complementaire.assietteMaxPass} PASS (forfait supprimé depuis le 1er janvier ${S05.annee})`],
              ["CAVP", `Part en répartition de ${euros(S06.complementaire.repartition)} et part en capitalisation de ${euros(S06.complementaire.capitalisationMin)} à ${euros(S06.complementaire.capitalisationMax)}`],
              ["CARPV", `Classes B à E, de ${euros(S07.rc.classes[0].cotisation)} à ${euros(S07.rc.classes[3].cotisation)} ; allègements possibles dès ${euros(S07.rc.allegements[0].cotisation)}`],
              ["CPRN", `Section B forfaitaire (${S08.cprn.classesSectionB} classes) et section C à ${pc(S08.cprn.tauxSectionC)} de la moyenne sur trois ans des produits de base de l'office`],
              ["CAVOM", `${pc(S08.cavom.complementaireLiberal)} du revenu non salarié jusqu'à ${S08.cavom.complementairePlafondPass} PASS (assiette minimale de ${S08.cavom.assietteMinimalePassPct} % du PASS)`],
              ["CARCDSF", `Forfait de ${eur(S10.complementaire.forfait)} plus ${pc(S10.complementaire.taux)} des revenus 2025 entre 0,65 et 5 PASS`],
            ]}
            legende="Régime complémentaire des caisses en 2026 (pages officielles des caisses, consultées en décembre 2026). Les assiettes (revenus de l'année N-1 ou N-2) varient selon la caisse."
          />
          <p>
            Ces écarts reflètent des histoires et des équilibres démographiques propres à chaque profession. Ils n'indiquent ni une caisse plus généreuse ni une moins bien gérée : une cotisation plus élevée finance aussi un nombre de points différent, valorisé différemment. Pour chiffrer sa situation, voir le guide de sa profession, par exemple <LienPL slug="medecins-retraite-carmf" />, <LienPL slug="avocats-retraite-cnbf" /> ou <LienPL slug="architectes-retraite-cipav" />.
          </p>

          <h2 id="point">Peut-on comparer les valeurs de point d'une caisse à l'autre ?</h2>
          <Reponse>
            Non, pas directement. Un point n'a pas la même valeur d'une caisse à l'autre : le prix d'achat et la valeur de service sont fixés indépendamment, avec des écarts qui vont de moins de deux euros à plusieurs dizaines d'euros par point. Seul le rapport entre la cotisation versée et la pension acquise, caisse par caisse, est significatif.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Valeur de service du point complémentaire 2026", "Prix d'achat 2026 (si publié dans nos guides)"]}
            lignes={[
              ["CARMF", eur(S01.complementaire.valeurPoint), "—"],
              ["CNBF", eur(S02.valeurPoint, 4), eur(S02.coutPoint, 4)],
              ["Cipav", eur(S03.complementaire.valeurServicePoint), eur(S03.complementaire.valeurAchatPoint)],
              ["CAVEC", eur(S04.complementaire.valeurPoint, 3), eur(S04.complementaire.prixPoint)],
              ["CAVP", `Allocation de ${eur(S06.complementaire.allocationParAnnuite)} par annuité cotisée (système en annuités)`, "—"],
              ["CARPV", eur(S07.rc.valeurPoint), eur(S07.rc.prixAchatPoint)],
              ["CAVOM", eur(S08.cavom.valeurServicePoint, 4), "—"],
              ["CARCDSF", eur(S10.complementaire.valeurPoint), "—"],
            ]}
            legende="Valeurs de point au 1er janvier 2026 (pages officielles des caisses). Chiffres non comparables entre eux : chaque point a sa propre définition. Valeurs non reprises ici : voir le guide de la caisse concernée."
          />
          <p>
            Pour le régime de base, en revanche, le point est commun à la plupart des caisses : {eur(S13.valeurPoint2026, 4)} au 1er janvier {S13.annee} (CNAVPL). La façon dont cotisations et points se transforment en pension est décrite dans <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />.
          </p>

          <h2 id="asv">Quelles professions ont un ASV ou une PCV ?</h2>
          <Reponse>
            L'ASV (avantage social vieillesse) existe pour les professionnels de santé conventionnés, à la CARMF et à la CARPIMKO ; la CARCDSF gère l'équivalent, la PCV, pour les dentistes et sages-femmes conventionnés. L'Assurance maladie finance une partie de ces cotisations, ce qui les distingue des autres régimes obligatoires.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Régime de prestations complémentaires", "Cotisation 2026 (part du professionnel)"]}
            lignes={[
              ["CARMF", "ASV (médecins conventionnés)", `Forfait de ${euros(S01.asv.forfaitS2)} (secteur 2) plus ajustement de ${pc(S01.asv.ajustementS2Pct)} des revenus conventionnés ; en secteur 1, ${S01.asv.partCaissesS1} de la cotisation sont pris en charge par l'Assurance maladie`],
              ["CARPIMKO", "ASV (professionnels conventionnés)", "Cotisée avec participation de l'Assurance maladie ; barème à consulter sur la page « mes cotisations » de la caisse"],
              ["CARCDSF", "PCV (dentistes et sages-femmes conventionnés)", `Dentistes : ${eur(S10.pcv.forfaitCdCharge)} plus ${pc(S10.pcv.tauxCd)} des revenus 2025 ; sages-femmes : ${euros(S10.pcv.sfCharge)} par an (une autre part est prise en charge par l'Assurance maladie)`],
              ["CAVP", "Prestations complémentaires de vieillesse (biologistes conventionnés)", "Régime spécifique, voir le guide pharmaciens"],
            ]}
            legende="ASV et PCV : régimes propres aux professionnels de santé conventionnés (pages officielles des caisses, 2026). Aucun équivalent à la CNBF, la CAVEC, la Cipav, la CARPV, la CPRN ou la CAVOM."
          />
          <p>
            Ces régimes sont cités dans <LienPL slug="infirmiers-kines-retraite-carpimko" />, <LienPL slug="dentistes-sages-femmes-retraite-carcdsf" /> et <LienPL slug="pharmaciens-retraite-cavp" />. Le statut conventionné conditionne le droit à ces prestations : il se vérifie auprès de la caisse.
          </p>

          <h2 id="prevoyance">Que couvre l'invalidité-décès selon la caisse ?</h2>
          <Reponse>
            Chaque caisse impose une couverture invalidité-décès propre, dont la cotisation est le plus souvent forfaitaire et les prestations (capital décès, rente d'invalidité ou indemnités journalières) très variables. Les chiffres de ce tableau ne sont pas comparables un à un : les conditions de déclenchement et les classes de garantie diffèrent d'une caisse à l'autre.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Cotisation invalidité-décès", "Prestations publiées"]}
            lignes={[
              ["CARMF", `${euros(S01.invaliditeDeces.cotisationBase)} par an (revenus inférieurs à 1 PASS)`, `Capital décès de ${euros(S01.invaliditeDeces.capitalDeces)}`],
              ["CNBF", `De ${euros(S02.forfaitInvaliditeDeces.an1a4)} à ${euros(S02.forfaitInvaliditeDeces.an5etPlus)} par an selon l'ancienneté`, `Indemnité de ${euros(S02.indemniteJournaliere)} par jour à partir du 91e jour d'arrêt ; capital décès de ${euros(S02.capitalDeces)}`],
              ["Cipav", `${pc(S03.prevoyance.tauxRegimeReel)} du revenu (régime réel)`, "Prévoyance en points, voir le guide"],
              ["CAVEC", `De ${euros(S04.prevoyance.classe1)} à ${euros(S04.prevoyance.classe4)} par an selon la classe`, `Capital décès de ${euros(S04.prevoyance.capitalDeces1)} à ${euros(S04.prevoyance.capitalDeces4)} ; ${euros(S04.prevoyance.ijJour)} par jour d'indemnité`],
              ["CARPIMKO", `${euros(S05.invaliditeDeces2025)} par an (montant fixé pour ${2025} ; se reporter à l'appel de la caisse pour 2026)`, "Voir le guide"],
              ["CAVP", `${euros(S06.invaliditeDeces.cotisation)} par an`, "Voir le guide"],
              ["CARPV", `De ${euros(S07.rid.minimum)} à ${euros(S07.rid.maximum)} par an selon la classe`, `Capital décès de ${euros(S07.rid.capitalDeces.minimum)} à ${euros(S07.rid.capitalDeces.maximum)}`],
              ["CPRN", `${euros(S08.cprn.invaliditeDeces.cotisation)} par an`, `Capital décès de ${euros(S08.cprn.invaliditeDeces.capitalDeces)} ; rente annuelle brute de ${euros(S08.cprn.invaliditeDeces.rente)} jusqu'à 62 ans`],
              ["CAVOM", `Quatre classes de garantie (A à D)`, "Voir le guide"],
              ["CARCDSF", `Chirurgiens-dentistes : ${euros(S10.invaliditeDeces.cd)} par an ; sages-femmes : ${euros(S10.invaliditeDeces.sf)}`, `Indemnité de ${eur(S10.indemnitesJournalieres.cd)} par jour (dentistes) ou ${eur(S10.indemnitesJournalieres.sf)} (sages-femmes) à partir du 91e jour`],
            ]}
            legende="Invalidité-décès des caisses (pages officielles, 2026 sauf mention contraire)."
          />
          <p>
            Les niveaux de garantie et les conditions de déclenchement se vérifient auprès de chaque caisse ; la place de la prévoyance dans l'ensemble est abordée dans <LienPL slug="cotisations-retraite-liberaux-regimes" />.
          </p>

          <h2 id="age">Comment l'âge de départ varie-t-il selon la caisse ?</h2>
          <Reponse>
            Le régime de base obéit à des règles communes : âge légal de {S02.ageLegalNes1969} ans pour les assurés nés à partir de 1969, durée d'assurance de {S02.trimestresTauxPleinNes1969} trimestres, taux plein automatique à {S02.ageTauxPleinAuto} ans. Les régimes complémentaires ont chacun leur âge de taux plein, leurs décotes et leurs majorations : ces règles diffèrent d'une caisse à l'autre.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Âge de taux plein et ajustements propres à la caisse"]}
            lignes={[
              ["CARMF", `Complémentaire : majoration de ${pc(S01.reportComplementairePct)} par année de report, de 62 à 65 ans (à confirmer sur le guide de la caisse, qui reste la référence)`],
              ["CNBF", `Base : décote et surcote de ${pc(S02.decoteParTrimestrePct)} par trimestre (décote limitée à ${S02.decoteMaxTrimestresBase} trimestres)`],
              ["Cipav", `Taux plein (base) à ${S03.liquidation.ageTauxPleinSansDuree} ans ; majoration de ${pc(S03.liquidation.majorationReportComplPct)} par année pleine de report au-delà (${S03.liquidation.anneesAffiliationReport} ans d'affiliation)`],
              ["CAVEC", `Complémentaire : taux plein à ${S04.complAgeTauxPlein} ans ; minoration de ${S04.complMinoration[0][1]} % à ${S04.complMinoration[0][0]} ans à ${S04.complMinoration[4][1]} % à ${S04.complMinoration[4][0]} ans ; majoration de ${pc(S04.majorationComplPct)} par trimestre après ${S04.complAgeTauxPlein} ans`],
              ["CARPIMKO", "Voir le guide : règles propres au régime complémentaire"],
              ["CAVP", `Complémentaire : taux plein à ${S06.ageTauxPleinComplementaire} ans ; retraite progressive possible dès ${S06.retraiteProgressiveAge} ans`],
              ["CARPV", `Complémentaire : taux plein à ${S07.rc.ageTauxPlein} ans (à partir de ${S07.rc.ageMini} ans) ; décote de ${pc(S07.rc.decotePct)} par trimestre manquant avant ${S07.rc.ageTauxPlein} ans`],
              ["CPRN", `Complémentaire : décote de ${pc(S08.cprn.decoteComplementairePct)} par trimestre d'anticipation (plafond ${S08.cprn.decoteComplementaireMaxPct} %) ; surcote de ${pc(S08.cprn.surcoteComplementairePct)} par trimestre jusqu'à 70 ans`],
              ["CAVOM", `Complémentaire : taux plein à ${S08.cavom.ageTauxPleinComplementaire} ans ; décote définitive de ${S08.cavom.decoteComplementairePctAn} % par année manquante`],
              ["CARCDSF", `Complémentaire : minoration de ${pc(S10.minorationRcParTrimestrePct)} par trimestre manquant ; surcote de ${S10.surcoteRcParTrimestrePct} % par trimestre après ${S10.ageSurcoteRc} ans (jusqu'à ${S10.surcoteRcMaxPct} %)`],
            ]}
            legende="Règles de départ et ajustements publiés par les caisses (pages officielles, 2026). La CNBF indique ici ses règles de base, régime propre."
          />
          <p>
            Ces règles pouvant évoluer, chaque caisse reste la référence ; les règles de complémentaire de la CARPIMKO et de la CNBF ne sont pas détaillées dans le tableau, d'où les renvois vers leurs guides. Pour situer l'ensemble de l'espace, voir la page <Link to="/professions-liberales">Retraite des professions libérales</Link>. Pour la mécanique de décote et de surcote, voir le <Link to="/guide/surcote-decote-retraite">guide sur la surcote et la décote</Link> ; pour travailler après la liquidation, <LienPL slug="cumul-emploi-retraite-liberal" />.
          </p>

          <h2 id="choix">Peut-on choisir ou changer de caisse ?</h2>
          <Reponse>
            En principe, non : l'affiliation découle de la profession exercée et non d'une préférence. Un libéral dont l'activité n'est pas rattachée à une caisse de profession réglementée relève du régime général des indépendants. Les règles d'affiliation se vérifient auprès de la CNAVPL ou de la caisse concernée ; il ne s'agit pas d'un levier d'optimisation.
          </Reponse>
          <p>
            Le cas fréquent est celui des consultants, formateurs ou freelances, dont le rattachement à la Cipav ou au régime général dépend de l'activité exacte : voir <LienPL slug="consultants-freelances-retraite-cipav" />. Le choix de l'exercice en société (SELARL, SASU) peut modifier la base de cotisation sans changer de caisse : voir <LienPL slug="societe-exercice-selarl-sasu-retraite" />.
          </p>

          <h2 id="exemple">Un même revenu, des logiques de cotisation différentes</h2>
          <Reponse>
            Pour un même revenu net de {euros(rev)}, la cotisation complémentaire 2026 varie de plusieurs milliers d'euros selon la logique de la caisse : proportionnelle, par tranches ou par classes forfaitaires. L'exemple ci-dessous est illustratif. Il montre des mécanismes différents, pas un classement, car la cotisation finance des points de valeur différente.
          </Reponse>
          <Tableau
            colonnes={["Caisse", "Calcul", "Cotisation complémentaire 2026"]}
            lignes={[
              ["CARMF", `${pc(S01.complementaire.taux)} × ${euros(rev)}`, euros(exCarmf)],
              ["Cipav", `${pc(S03.complementaire.taux1)} × ${euros(pass)} + ${pc(S03.complementaire.taux2)} × ${euros(rev - pass)}`, euros(exCipav)],
              ["CARPIMKO", `${pc(S05.complementaire.tauxProportionnel2026)} × ${euros(rev)}`, euros(exCarpimko)],
              ["CAVOM", `${pc(S08.cavom.complementaireLiberal)} × ${euros(rev)}`, euros(exCavom)],
              ["CAVEC", `Classe ${classeCavec[0]} (revenus de ${euros(classeCavec[1])} à ${euros(classeCavec[2])})`, euros(classeCavec[3])],
            ]}
            legende={`Hypothèse pédagogique : revenu net d'activité de ${euros(rev)}, barèmes 2026, hors régime de base, ASV et invalidité-décès. Ce n'est ni une projection ni une moyenne ; les assiettes réelles (année N-1 ou N-2, plafonds) peuvent différer.`}
          />
          <p>
            Ces cotisations obligatoires sont en général déductibles du revenu imposable, ce qui réduit leur coût net : voir <LienPL slug="deduction-fiscale-retraite-liberaux" />. Pour estimer votre cas, le <Link to="/simulateur-retraite">simulateur retraite</Link> et le <Link to="/bilan-retraite">bilan retraite</Link> offrent un ordre de grandeur pédagogique. Au-delà des régimes obligatoires, l'épargne individuelle (PER notamment) obéit à ses propres contreparties : blocage, fiscalité de sortie, frais et risque de perte en capital selon les supports (<LienPL slug="per-madelin-liberaux" />).
          </p>

          <ARetenir
            points={[
              `Dix caisses, une par profession ou groupe de professions : l'affiliation découle de l'activité exercée, sans choix possible.`,
              `Le régime de base est commun à presque toutes (${pc(S13.tauxT1)} puis ${pc(S13.tauxT2)} en ${S13.annee}) ; la CNBF a un régime de base propre.`,
              `Les écarts portent sur le complémentaire, l'ASV ou la PCV et la prévoyance ; cotisations et valeurs de point ne se comparent pas directement.`,
              `Pour estimer sa pension, se reporter au guide de sa profession et à son relevé de points, pas à la cotisation d'une autre caisse.`,
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CNAVPL — régime de base, cotisations et sections professionnelles", url: "https://www.cnavpl.fr" },
              { label: "CARMF — taux 2026 et guide du cotisant", url: "https://www.carmf.fr" },
              { label: "CNBF — barème des cotisations et prestations 2026", url: "https://www.cnbf.fr/wp-content/uploads/2026/01/Bareme-CNBF-2026.01.01.pdf" },
              { label: "Cipav — cotiser pour acquérir des droits", url: "https://www.lacipav.fr/cotiser-pour-acquerir-des-droits-retraite-prevoyance" },
              { label: "CAVEC — vos cotisations retraite, prévoyance et options", url: "https://www.cavec.fr/vous-etes-liberal-tns/vos-cotisations/montant-de-vos-cotisations/vos-cotisations-retraite-prevoyance-et-options/" },
              { label: "CARPIMKO — page officielle", url: "https://www.carpimko.com" },
              { label: "CAVP — vos cotisations", url: "https://www.cavp.fr/votre-profil/pharmacien-en-activite/vos-cotisations" },
              { label: "CARPV — comprendre vos cotisations", url: "https://www.carpv.fr/vos-retraites/comprendre-vos-cotisations-et-vos-appels-de-cotisations/" },
              { label: "CPRN — mes cotisations", url: "https://cprn.fr/je-suis-affilie/je-suis-actif/mes-cotisations/" },
              { label: "CAVOM — cotisations des professionnels libéraux", url: "https://www.cavom.net/vos-cotisations/vous-etes-professionnel-liberal/" },
              { label: "CARCDSF — montant des cotisations", url: "https://www.carcdsf.fr/cotisations-du-praticien/montant-des-cotisations" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "medecins-retraite-carmf",
              "avocats-retraite-cnbf",
              "architectes-retraite-cipav",
              "experts-comptables-retraite-cavec",
              "infirmiers-kines-retraite-carpimko",
              "pharmaciens-retraite-cavp",
              "veterinaires-retraite-carpv",
              "notaires-officiers-ministeriels-retraite",
              "dentistes-sages-femmes-retraite-carcdsf",
              "cotisations-retraite-liberaux-regimes",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/surcote-decote-retraite", "Surcote et décote"],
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
