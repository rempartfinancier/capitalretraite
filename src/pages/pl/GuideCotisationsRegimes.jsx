import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { euros } from "../../components/hypotheses.js";
import { PER_PLAFOND } from "../../components/hypotheses.js";
import { PL_S13 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideCotisationsRegimes.meta.js";

const fr = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const nb = (n) => n.toLocaleString("fr-FR");

export default function GuideCotisationsRegimes() {
  const pass = PER_PLAFOND.pass2026;
  const plafondT2 = pass * C.multiplePassT2;
  const cotT1Max = (pass * C.tauxT1) / 100;
  const cotT2Max = (plafondT2 * C.tauxT2) / 100;
  const pointsMax = C.pointsMaxT1 + C.pointsMaxT2;
  const pensionParAnneeMax = pointsMax * C.valeurPoint2026;
  const carrière = 40;
  // Exemple : revenu de 60 000 € (hypothèse illustrative)
  const revenu = 60000;
  const exT1 = (pass * C.tauxT1) / 100;
  const exT2 = (revenu * C.tauxT2) / 100;

  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Base, complémentaire, ASV, invalidité-décès : les étages de la retraite obligatoire d'un libéral, ce que chacun finance et comment les cotisations se calculent."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            La retraite obligatoire d'un libéral repose sur un régime de base commun géré par la CNAVPL ({fr(C.tauxT1)} % jusqu'à 1 PASS et {fr(C.tauxT2)} % jusqu'à {C.multiplePassT2} PASS en {C.annee}, selon la CNAVPL), puis sur le régime complémentaire propre à chaque caisse, qui pèse environ {C.partRcPct} % des pensions versées. Selon la profession s'ajoutent l'ASV et l'invalidité-décès.
          </EnBref>
          <Sommaire
            items={[
              ["etages", "Quels sont les étages de la retraite d'un libéral ?"],
              ["base", "Comment fonctionne le régime de base de la CNAVPL ?"],
              ["calcul-base", "Comment se calculent la cotisation et les droits de base ?"],
              ["complementaire", "Que finance le régime complémentaire de la caisse ?"],
              ["asv", "Qu'est-ce que l'ASV (ou PCV) ?"],
              ["invalidite", "Que couvre le régime invalidité-décès ?"],
              ["sections", "Quel rôle jouent les sections professionnelles ?"],
              ["limites", "Pourquoi ces cotisations ne disent pas tout de la pension ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Régime en points">
            Système où chaque cotisation est convertie en points enregistrés sur un compte ; la pension annuelle est égale au total des points acquis multiplié par la valeur de service du point, fixée chaque année.
          </Definition>

          <h2 id="etages">Quels sont les étages de la retraite d'un libéral ?</h2>
          <Reponse>
            La retraite obligatoire d'un libéral comporte plusieurs étages : un régime de base commun, géré par la CNAVPL et fonctionnant en points, un régime complémentaire propre à la caisse de la profession, et, selon la profession, des prestations complémentaires vieillesse (ex-ASV) et une prévoyance invalidité-décès. Chaque étage a ses propres cotisations et ses propres droits.
          </Reponse>
          <Tableau
            legende={`Architecture des régimes obligatoires des libéraux (${C.annee})`}
            colonnes={["Étage", "Qui le gère", "Ce qu'il finance", "Cotisations"]}
            lignes={[
              ["Régime de base", "CNAVPL, via les sections", "Retraite de base en points", "Communes à toutes les professions"],
              ["Régime complémentaire", "Chaque section, de façon autonome", "Retraite complémentaire en points (droits propres, droits dérivés)", "Propres à chaque caisse"],
              ["PCV / ASV", "Section concernée", "Prestations complémentaires vieillesse, pour les professionnels conventionnés", "Dues par le professionnel, en partie prises en charge par l'Assurance maladie"],
              ["Invalidité-décès", "Section concernée", "Indemnités journalières, rente d'invalidité, capital ou rente en cas de décès", "Propres à chaque caisse"],
            ]}
          />

          <h2 id="base">Comment fonctionne le régime de base de la CNAVPL ?</h2>
          <Reponse>
            Le régime de base des libéraux est géré par la CNAVPL, qui compte {C.nbSections} sections professionnelles. C'est, selon la CNAVPL, le seul régime de base français fonctionnant en points. Un même revenu donne la même cotisation et le même droit, quelle que soit la section. Il compte aussi des trimestres, selon les règles communes.
          </Reponse>
          <p>
            Les sections appellent et recouvrent les cotisations, liquident et servent les pensions du régime de base (le recouvrement de la CIPAV est assuré par les Urssaf). Les trimestres acquis dans d'autres régimes comptent pour la durée d'assurance tous régimes. Pour le détail des conditions de départ, voir notre guide sur l'
            <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ et la durée d'assurance</Link>.
          </p>

          <h2 id="calcul-base">Comment se calculent la cotisation et les droits de base ?</h2>
          <Reponse>
            En {C.annee}, la cotisation de base est de {fr(C.tauxT1)} % des revenus jusqu'à 1 PASS ({euros(pass)}) et de {fr(C.tauxT2)} % jusqu'à {C.multiplePassT2} PASS ({euros(plafondT2)}), appliquée dès le premier euro. Elle donne au plus {C.pointsMaxT1} points en tranche 1 et {C.pointsMaxT2} en tranche 2. Plancher de {euros(C.cotisationMinimale2026)} s'applique, sauf exonération.
          </Reponse>
          <Tableau
            legende={`Régime de base des libéraux, paramètres ${C.annee} (CNAVPL)`}
            colonnes={["Paramètre", "Tranche 1", "Tranche 2"]}
            lignes={[
              ["Assiette (revenu)", `de 0 à 1 PASS (${euros(pass)})`, `de 0 à ${C.multiplePassT2} PASS (${euros(plafondT2)})`],
              ["Taux", `${fr(C.tauxT1)} %`, `${fr(C.tauxT2)} %`],
              ["Points maximum par an", nb(C.pointsMaxT1), nb(C.pointsMaxT2)],
              ["Cotisation maximale (calcul d'après les taux)", euros(cotT1Max), euros(cotT2Max)],
            ]}
          />
          <p>
            <strong>Comment la cotisation devient des points.</strong> La cotisation versée est convertie en points à un prix d'acquisition fixé
            chaque année par la CNAVPL ; le nombre de points reste plafonné aux maximums du tableau, quel que soit le revenu au-delà des plafonds.
            Le détail de la conversion, le taux de liquidation et les règles de l'invalidité-décès du régime de base figurent dans le guide
            annuel de la CNAVPL : nous ne les reproduisons pas pour éviter toute approximation. Ces règles peuvent aussi évoluer par la loi
            de financement de la sécurité sociale ; seul le texte de l'année en cours fait foi.
          </p>
          <p>
            Le taux de la tranche 1 était de 8,23 % de 2015 à 2024 ; la CNAVPL indique {fr(C.tauxT1)} % à compter de 2025. La valeur de service du point est de {C.valeurPoint2026.toLocaleString("fr-FR", { minimumFractionDigits: 4 })} € au 1er janvier {C.annee}. La cotisation minimale, de {euros(C.cotisationMinimale2026)} en {C.annee}, valide en principe 3 trimestres ; certaines situations (prime d'activité, RSA, activité saisonnière accessoire) donnent lieu à exonération, sauf demande contraire.
          </p>
          <p>
            <strong>Exemple illustratif, estimation de décembre 2026</strong> (hypothèses : revenu professionnel de {euros(revenu)}, barème {C.annee}, hors cotisation minimale et hors régularisations) : tranche 1 = {fr(C.tauxT1)} % × {euros(pass)} ≈ {euros(exT1)} ; tranche 2 = {fr(C.tauxT2)} % × {euros(revenu)} ≈ {euros(exT2)}, soit environ {euros(exT1 + exT2)} de cotisation de base. À titre de repère, une année au maximum de points ({nb(pointsMax)}) correspond, avec la valeur du point {C.annee}, à environ {euros(pensionParAnneeMax)} de pension annuelle ; ce montant s'additionne d'année en année sur toute la carrière (d'où un ordre de grandeur de {euros(pensionParAnneeMax * carrière)} par an pour {carrière} années au maximum, valeur du point constante, avant prélèvements ; cette arithmétique est celle du site, non un barème officiel, et très peu de carrières atteignent le maximum chaque année). Ce n'est ni une projection ni une promesse : la valeur du point évolue chaque année, et le niveau réel dépend du revenu et de la carrière de chacun.
          </p>
          <p>
            <strong>Début d'activité.</strong> Pendant les deux premières années civiles, l'assiette provisionnelle est forfaitaire ({C.assietteDebutPassPct} % du PASS), puis régularisée selon les revenus réels. À partir de la troisième année, la cotisation provisionnelle repose sur le revenu de l'avant-dernière année, avant régularisation.
          </p>

          <h2 id="complementaire">Que finance le régime complémentaire de la caisse ?</h2>
          <Reponse>
            Le régime complémentaire est géré par chaque section selon les règles décidées par son conseil d'administration. Il suit une architecture commune (cotisations, droits propres, droits dérivés, action sociale), mais taux, assiettes, classes et valeurs du point varient d'une profession à l'autre. Selon la CNAVPL, il représente environ {C.partRcPct} % du montant des pensions versées aux libéraux.
          </Reponse>
          <p>
            Deux exemples, tirés des barèmes {C.annee} publiés par les caisses, montrent la diversité des mécanismes :
          </p>
          <Tableau
            legende={`Deux régimes complémentaires ${C.annee}, à titre d'exemples (sources : CARMF, CARCDSF)`}
            colonnes={["Caisse", "Cotisation complémentaire", "Particularités"]}
            lignes={[
              [
                "CARMF (médecins)",
                `${fr(C.carmf.tauxComplementaire)} % des revenus nets d'activité indépendante 2024, dans la limite de ${C.carmf.plafondComplementaireMultiplePass} PASS`,
                `Proportionnel, sans classes ; cotisation maximale ${euros(C.carmf.cotisationComplementaireMax)} ; valeur du point ${fr(C.carmf.valeurPointComplementaire)} € au 1er janvier ${C.annee}`,
              ],
              [
                "CARCDSF (chirurgiens-dentistes)",
                `Forfait de ${euros(C.carcdsf.rcForfaitDentiste)} + ${fr(C.carcdsf.rcTauxDentiste)} % des revenus 2025 entre 0,65 et 5 PASS`,
                "Réduction du forfait possible pour les revenus les plus faibles",
              ],
            ]}
          />
          <p>
            Les barèmes 2026 de la CARPIMKO (auxiliaires médicaux) et de la CIPAV (architectes, consultants, ostéopathes, etc.) ne sont pas
            détaillés ici : ils figurent sur le site officiel de chaque caisse, à consulter pour l'année en cours. Les guides{" "}
            <LienPL slug="architectes-retraite-cipav" /> et <LienPL slug="infirmiers-kines-retraite-carpimko" /> les situent dans leur contexte.
          </p>
          <p>
            Pour une vue comparée des caisses, voir <LienPL slug="comparatif-caisses-retraite-liberaux" />. Pour deux professions détaillées, voir les guides <LienPL slug="architectes-retraite-cipav" /> et <LienPL slug="infirmiers-kines-retraite-carpimko" />.
          </p>

          <h2 id="asv">Qu'est-ce que l'ASV (ou PCV) ?</h2>
          <Reponse>
            L'ASV, ou prestations complémentaires vieillesse (PCV), concerne les médecins, chirurgiens-dentistes, sages-femmes et auxiliaires médicaux qui respectent les tarifs conventionnels. L'Assurance maladie prend en charge une partie des cotisations du professionnel. Le régime est propre à chaque caisse : son nom, son barème et ses règles de calcul diffèrent d'une profession à l'autre.
          </Reponse>
          <p>
            Côté médecins, la CARMF indique que son régime ASV fonctionne en points et que, en secteur 1, {C.carmf.asvPartCaissesMaladieSecteur1} de la cotisation sont financés par les caisses d'assurance maladie ; les médecins non conventionnés n'y cotisent pas. Pour {C.annee}, la cotisation se compose d'une part forfaitaire de {euros(C.carmf.asvForfait)} et d'une part d'ajustement de {fr(C.carmf.asvAjustementTaux, 0)} % des revenus conventionnés, dans la limite de 5 PASS. Côté chirurgiens-dentistes, la CARCDSF parle de « prestations complémentaires de vieillesse » : {euros(C.carcdsf.pcvForfaitDentiste)} de forfait à la charge du praticien en {C.annee}, plus {fr(C.carcdsf.pcvTauxDentiste, 3)} % des revenus 2025 dans la limite de 5 PASS, le reste étant pris en charge par l'Assurance maladie. Un professionnel non conventionné ou de secteur différent n'a pas les mêmes droits ni les mêmes cotisations.
          </p>

          <h2 id="invalidite">Que couvre le régime invalidité-décès ?</h2>
          <Reponse>
            Le régime invalidité-décès est une prévoyance obligatoire dont les prestations et les cotisations dépendent du règlement de chaque section. Il peut prévoir, selon la caisse, des indemnités journalières en cas d'arrêt, une rente d'invalidité et un capital ou une rente au conjoint et aux enfants. Il est distinct de la retraite.
          </Reponse>
          <p>
            Les niveaux de protection varient fortement d'une profession à l'autre : le barème de la caisse concernée, sur son site officiel, est la seule référence fiable. Une prévoyance complémentaire facultative peut compléter ces garanties ; elle ne fait pas l'objet de ce guide.
          </p>

          <h2 id="sections">Quel rôle jouent les sections professionnelles ?</h2>
          <Reponse>
            La CNAVPL pilote le régime de base, mais ce sont les {C.nbSections} sections professionnelles qui, chacune pour leur profession, appellent les cotisations, liquident et servent les pensions de base, et gèrent de façon autonome leur régime complémentaire, leur ASV éventuelle et leur invalidité-décès. Le même libéral relève donc de la CNAVPL et de sa section.
          </Reponse>
          <Tableau
            legende="Les 10 sections de la CNAVPL (source : CNAVPL)"
            colonnes={["Section", "Professions concernées"]}
            lignes={[
              ["CARCDSF (Caisse autonome de retraite des chirurgiens-dentistes et des sages-femmes)", "Chirurgiens-dentistes et sages-femmes"],
              ["CARMF (Caisse autonome de retraite des médecins de France)", "Médecins"],
              ["CARPIMKO (Caisse autonome de retraite et de prévoyance des infirmiers, masseurs-kinésithérapeutes, pédicures-podologues, orthophonistes et orthoptistes)", "Auxiliaires médicaux (infirmiers, masseurs-kinésithérapeutes, pédicures-podologues, orthophonistes, orthoptistes)"],
              ["CARPV (Caisse autonome de retraite et de prévoyance des vétérinaires)", "Vétérinaires"],
              ["CAVAMAC (Caisse d'assurance vieillesse des agents généraux et mandataires non salariés d'assurance et de capitalisation)", "Agents généraux d'assurance"],
              ["CAVEC (Caisse d'assurance vieillesse des experts-comptables et des commissaires aux comptes)", "Experts-comptables et commissaires aux comptes"],
              ["CAVOM (Caisse d'assurance vieillesse des officiers ministériels, officiers publics et compagnies judiciaires)", "Officiers ministériels, officiers publics et compagnies judiciaires"],
              ["CAVP (Caisse d'assurance vieillesse des pharmaciens)", "Pharmaciens"],
              ["CIPAV (Caisse interprofessionnelle de prévoyance et d'assurance vieillesse)", "Architectes, ingénieurs-conseils, géomètres-experts, ostéopathes, etc."],
              ["CPRN (Caisse de prévoyance et de retraite des notaires)", "Notaires"],
            ]}
          />

          <h2 id="limites">Pourquoi ces cotisations ne disent pas tout de la pension ?</h2>
          <Reponse>
            Les cotisations obligatoires donnent des droits en points, mais la pension dépend aussi de la valeur du point, qui évolue chaque année, de la durée de carrière et du niveau de revenu. Le taux de remplacement peut donc être nettement inférieur au dernier revenu : il se vérifie sur son relevé de points.
          </Reponse>
          <p>
            Deux points d'attention : une cotisation élevée en pourcentage n'est pas une garantie de pension élevée (tout dépend des points obtenus et de leur valeur), et un libéral peut racheter des droits dans certaines conditions, avec un coût et des limites : voir <LienPL slug="rachat-trimestres-points-liberaux" /> et, pour la part fiscale, <LienPL slug="deduction-fiscale-retraite-liberaux" />. Pour passer des points à un montant et à un taux de remplacement, voir <LienPL slug="pension-moyenne-taux-remplacement-liberaux" />. Pour une estimation dans le cadre général, notre guide{" "}
            <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension de retraite</Link> détaille la méthode.
          </p>

          <ARetenir
            points={[
              `Le régime de base de la CNAVPL est commun à tous les libéraux : ${fr(C.tauxT1)} % jusqu'à 1 PASS et ${fr(C.tauxT2)} % jusqu'à ${C.multiplePassT2} PASS en ${C.annee}, avec une cotisation minimale de ${euros(C.cotisationMinimale2026)}.`,
              "Le complémentaire, l'ASV éventuelle et l'invalidité-décès sont fixés par chaque caisse : taux, classes et valeur du point diffèrent selon la profession.",
              "Chaque année de cotisation donne des points ; la pension est le total des points multiplié par la valeur du point, qui n'est garantie pour aucune année future.",
              "Seul le barème officiel de l'année en cours de la caisse fait foi ; ce guide donne des exemples, pas un calcul personnalisé.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "CNAVPL — Cotiser pour sa retraite (fiche pratique)", url: "https://www.cnavpl.fr/espace-documentaire/fiches-pratiques/cotiser-pour-sa-retraite/" },
              { label: "CNAVPL — Le régime de base", url: "https://www.cnavpl.fr/les-regimes/regime-de-base/" },
              { label: "CNAVPL — Régimes complémentaires et prévoyance", url: "https://www.cnavpl.fr/les-regimes/regimes-complementaires-et-prevoyance/" },
              { label: "CARMF — Taux et cotisations 2026", url: "https://www.carmf.fr/page.php?page=chiffrescles/stats/2026/taux2026.htm" },
              { label: "CARMF — Fonctionnement des régimes", url: "https://www.carmf.fr/page.php?page=cdrom/carm/carm-fonc.htm" },
              { label: "CARCDSF — Montant des cotisations", url: "https://www.carcdsf.fr/cotisations-du-praticien/montant-des-cotisations" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "pension-moyenne-taux-remplacement-liberaux",
              "comparatif-caisses-retraite-liberaux",
              "deduction-fiscale-retraite-liberaux",
              "rachat-trimestres-points-liberaux",
              "offre-bilan-retraite-professions-liberales",
              "architectes-retraite-cipav",
              "infirmiers-kines-retraite-carpimko",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Faire un bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
              ["/guide/combien-coute-rachat-trimestres-retraite", "Combien coûte un rachat de trimestres"],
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
