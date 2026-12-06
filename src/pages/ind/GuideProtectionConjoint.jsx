import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros, pct, PER_PLAFOND } from "../../components/hypotheses.js";
import { IND_S14 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideProtectionConjoint.meta.js";

export default function GuideProtectionConjoint() {
  const pass = PER_PLAFOND.pass2026;
  const capitalActif = Math.round((pass * C.capitalDecesActifPctPass) / 100);
  const capitalRetraite = Math.round((pass * C.capitalDecesRetraitePctPass) / 100);

  return (
    <>
      <EnTeteInd
        h1={meta.h1}
        sub="Le décès d'un indépendant laisse son conjoint avec des protections obligatoires limitées. Réversion, capital décès, prévoyance, assurance-vie, statut du conjoint : ce qui existe, sous quelles conditions et avec quelles limites."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            En {C.annee}, le conjoint marié d'un indépendant décédé peut demander une pension de réversion : {C.tauxReversionBase} % de la retraite de base du défunt (à partir de {C.ageMinReversion} ans, sous plafond de ressources) et {C.tauxReversionComplementaire} % de sa retraite complémentaire. Le PACS et le concubinage n'ouvrent pas ce droit. Le régime invalidité-décès verse en outre un capital de {euros(capitalActif)} pour un indépendant en activité. Ces protections obligatoires sont souvent inférieures aux besoins du foyer : la prévoyance, l'assurance-vie et le régime matrimonial se traitent avec des professionnels.
          </EnBref>
          <Sommaire
            items={[
              ["reversion", "Quelle pension de réversion pour le conjoint ?"],
              ["conditions", "Quelles conditions : mariage, âge, ressources ?"],
              ["statut-defunt", "La réversion change-t-elle selon le statut du défunt ?"],
              ["capital-deces", "Quel capital décès pour un indépendant ?"],
              ["prevoyance", "La prévoyance obligatoire suffit-elle ?"],
              ["statuts-conjoint", "Que change le statut du conjoint dans l'entreprise ?"],
              ["assurance-vie", "Assurance-vie et régime matrimonial : quel rôle ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Pension de réversion">
            fraction de la retraite d'une personne décédée, versée à son conjoint survivant sous conditions, qui s'ajoute à ses droits propres et qui n'est jamais attribuée automatiquement.
          </Definition>

          <h2 id="reversion">Quelle pension de réversion pour le conjoint d'un indépendant ?</h2>
          <Reponse>
            La réversion se compose de deux étages. Pour la retraite de base, elle représente 54 % de la pension du défunt ; pour la retraite complémentaire des indépendants, 60 % de ses droits. Le conjoint survivant doit en faire la demande auprès de chaque régime : elle n'est pas versée automatiquement (Assurance retraite).
          </Reponse>
          <Tableau
            colonnes={["Étage", "Taux de réversion", "Condition de ressources"]}
            lignes={[
              ["Retraite de base", `${C.tauxReversionBase} % de la pension du défunt`, "Oui (plafond annuel)"],
              ["Retraite complémentaire (RCI, Agirc-Arrco)", `${C.tauxReversionComplementaire} % des droits du défunt`, "Non"],
            ]}
            legende="Sources : Assurance retraite, « Droits en cas de décès » et « Travailleurs indépendants : la retraite de réversion » ; Info Retraite. Consultées en décembre 2026."
          />
          <p>
            Le fonctionnement de la retraite de base et complémentaire des indépendants est présenté dans <LienInd slug="regime-ssi-base-complementaire-independants" />. Les taux et plafonds sont des paramètres réglementaires susceptibles d'évoluer : la date de consultation est indiquée.
          </p>

          <h2 id="conditions">Quelles conditions : mariage, âge, ressources ?</h2>
          <Reponse>
            Pour la retraite de base, le conjoint survivant doit avoir été marié avec le défunt, avoir au moins 55 ans et disposer de ressources sous un plafond. En 2026, il est de 25 001,60 € par an pour une personne seule et de 40 002,56 € pour un couple. Le PACS et le concubinage n'ouvrent aucun droit.
          </Reponse>
          <p>
            Si la réversion ajoutée aux ressources du survivant dépasse le plafond, elle est réduite du montant du dépassement (Info Retraite). Pour la retraite de base, plafonds {C.annee} : {euros(C.plafondRessourcesSeul2026)} pour une personne seule, {euros(C.plafondRessourcesCouple2026)} pour un couple. Ces plafonds sont ceux publiés par Info Retraite pour la réversion de base ; leur application à la retraite de base d'un indépendant se confirme auprès de l'Assurance retraite. Les autres conditions (durée minimale de mariage éventuelle, situation après une nouvelle union) ne sont pas détaillées ici : elles figurent sur la fiche de l'Assurance retraite et se confirment auprès de chaque caisse au moment de la demande.
          </p>
          <p>
            Plusieurs propositions de loi, dont la n° 1790 enregistrée en septembre 2025, visent à étendre la réversion aux partenaires de PACS, et le Conseil d'orientation des retraites a rendu un rapport sur le sujet en novembre 2025. À la date de consultation, aucune de ces mesures n'était en vigueur : le droit applicable est celui décrit ici. Un couple non marié ne bénéficie donc d'aucune réversion, ce qui renforce l'intérêt des protections décrites plus bas.
          </p>

          <h2 id="statut-defunt">La réversion change-t-elle selon le statut du défunt ?</h2>
          <Reponse>
            Oui, par les régimes concernés. Un artisan, un commerçant ou un gérant majoritaire relève du régime de base et du régime complémentaire des indépendants. Un président de SASU ou de SAS, assimilé salarié, relève du régime général et de l'Agirc-Arrco. Les taux de 54 % et de 60 % sont proches, mais les démarches se font auprès de caisses différentes.
          </Reponse>
          <p>
            Pour un gérant majoritaire de SARL ou d'EURL, voir <LienInd slug="gerant-majoritaire-retraite-tns" /> ; pour un président de SASU ou de SAS, voir <LienInd slug="dirigeant-assimile-salarie-retraite" />. Le montant de la réversion dépend de la retraite du défunt, donc de sa carrière et des cotisations versées : plus elles ont été faibles, plus la réversion l'est. Une carrière en micro-entreprise ou avec un faible revenu produit en général une réversion modeste.
          </p>

          <h2 id="capital-deces">Quel capital décès pour un indépendant ?</h2>
          <Reponse>
            Le régime invalidité-décès verse un capital égal à 20 % du plafond annuel de la Sécurité sociale pour un artisan ou un commerçant en activité, soit 9 612 € en 2026. Pour un indépendant retraité, le capital est de 8 % du PASS, soit 3 844,80 €, sous condition de trimestres validés (arrêté du 1er avril 2026 ; Ameli).
          </Reponse>
          <Tableau
            colonnes={["Situation du défunt", "Capital décès (2026)"]}
            lignes={[
              ["Indépendant en activité ou titulaire d'une pension d'invalidité", `${C.capitalDecesActifPctPass} % du PASS, soit ${euros(capitalActif)}`],
              [`Indépendant retraité (${C.capitalDecesRetraiteTrimestres} trimestres validés au régime des indépendants)`, `${C.capitalDecesRetraitePctPass} % du PASS, soit ${euros(capitalRetraite)}`],
            ]}
            legende={`Sources : arrêté du 1er avril 2026 portant approbation du règlement du régime invalidité-décès des travailleurs indépendants (Légifrance), art. 33 ; Ameli, « Décès d'un proche ». PASS 2026 : ${euros(pass)}. Consultées en décembre 2026.`}
          />
          <p>
            Ces montants sont recalculés chaque année avec le PASS. Les bénéficiaires, leur ordre de priorité et les pièces à fournir sont fixés par le règlement du régime, que cette page ne reproduit pas ; la demande se fait via le service en ligne de l'Assurance maladie. Pour un dirigeant assimilé salarié, le capital décès relève du régime général, avec ses propres règles : à vérifier auprès de la caisse d'assurance maladie.
          </p>

          <h2 id="prevoyance">La prévoyance obligatoire suffit-elle ?</h2>
          <Reponse>
            Le capital décès obligatoire, de l'ordre de 20 % d'un plafond annuel de la Sécurité sociale pour un indépendant en activité, constitue un socle limité face aux besoins d'un foyer : crédit immobilier, scolarité des enfants, niveau de vie. Une prévoyance complémentaire facultative peut compléter ces garanties ; son coût et ses exclusions varient selon les contrats.
          </Reponse>
          <p>
            Une prévoyance complémentaire peut couvrir un capital décès supplémentaire, une rente éducation ou une rente de conjoint, ainsi que l'invalidité et l'incapacité de travail. Les cotisations dépendent de l'âge, de la profession, du niveau de garantie et de l'état de santé, avec des délais de carence, des exclusions et des questionnaires médicaux. Les cotisations de prévoyance peuvent, sous conditions, être déductibles du revenu imposable d'un indépendant : le BOFiP et le Code général des impôts en fixent les règles et les plafonds. Chaque solution est examinée selon la situation, sans présomption de meilleur choix.
          </p>

          <h2 id="statuts-conjoint">Que change le statut du conjoint dans l'entreprise ?</h2>
          <Reponse>
            Le conjoint qui travaille dans l'entreprise choisit entre trois statuts : collaborateur, salarié ou associé (Code de commerce, art. L121-4). Le statut fixe ses droits propres à la retraite et à la protection sociale ; il ne modifie pas les conditions de la réversion, qui dépendent du mariage et des droits du défunt.
          </Reponse>
          <Tableau
            colonnes={["Statut du conjoint", "Protection propre", "Point d'attention"]}
            lignes={[
              ["Collaborateur", "Cotise pour la retraite et l'invalidité-décès sur une assiette choisie", "Statut limité à cinq ans"],
              ["Salarié", "Régime général : retraite, prévoyance et chômage selon le contrat", "Rémunération à la charge de l'entreprise"],
              ["Associé", "Selon son rôle dans la société (gérant ou non)", "Droits dépendant de la forme sociale"],
            ]}
            legende="Source : Code de commerce, art. L121-4 (Légifrance) ; Urssaf. Consultées en décembre 2026."
          />
          <p>
            Le détail des cotisations, de la limite de cinq ans et des droits propres figure dans <LienInd slug="conjoint-collaborateur-retraite" />. Sans déclaration de son activité ou de son statut, le conjoint est réputé salarié (Code de commerce, art. L121-4) ; la situation réelle se vérifie avec l'expert-comptable.
          </p>

          <h2 id="assurance-vie">Assurance-vie et régime matrimonial : quel rôle ?</h2>
          <Reponse>
            L'assurance-vie permet de désigner un bénéficiaire et de transmettre un capital hors succession, avec une fiscalité propre. Le conjoint survivant marié est en principe exonéré de droits de succession (CGI, art. 796-0 bis, à relire sur Légifrance). Le régime matrimonial et les avantages entre époux relèvent d'un notaire ou d'un avocat, qui examinent la situation du couple.
          </Reponse>
          <p>
            L'assurance-vie n'est pas une garantie de rendement : les supports en unités de compte comportent un risque de perte en capital, et les contrats ont des frais. Sa clause bénéficiaire se rédige avec précision et se relit après un mariage, un divorce ou une naissance. Le rôle de l'assurance-vie, de la SCPI et du LMNP dans un complément de retraite est détaillé dans <LienInd slug="assurance-vie-scpi-lmnp-independants" />, et la stratégie dans notre page <Link to="/strategies/assurance-vie-retraite">assurance-vie et retraite</Link>.
          </p>
          <p>
            Le régime matrimonial (communauté, séparation de biens, avantages entre époux comme la donation au dernier vivant) détermine le partage du patrimoine à la dissolution du mariage, y compris les parts de l'entreprise. Cette question est juridique : cette page ne la tranche pas. Pour l'ensemble des sujets propres aux professionnels non salariés, le hub <Link to="/independants">retraite des indépendants</Link> les rassemble. Pour un état des lieux global de la protection du foyer, un <Link to="/bilan-retraite">bilan retraite</Link> permet de situer l'ensemble ; voir aussi <LienInd slug="offre-bilan-retraite-independants" />.
          </p>

          <ARetenir
            points={[
              `La réversion d'un indépendant se compose de deux étages : ${C.tauxReversionBase} % de la retraite de base (sous plafond de ressources, dès ${C.ageMinReversion} ans) et ${C.tauxReversionComplementaire} % de la retraite complémentaire.`,
              "Le PACS et le concubinage n'ouvrent pas droit à la réversion dans le droit actuel ; le mariage est la condition.",
              `Le capital décès obligatoire d'un indépendant en activité est de ${euros(capitalActif)} en 2026 (20 % du PASS) : un socle souvent inférieur aux besoins du foyer.`,
              "Prévoyance complémentaire, assurance-vie et régime matrimonial sont des outils distincts, avec leurs coûts, leurs risques et leurs conditions ; ils se traitent avec des professionnels.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite — Droits en cas de décès (pension de réversion)", url: "https://www.lassuranceretraite.fr/portail-info/home/retraite/retraite-reversion-veuvage/pension-reversion.html" },
              { label: "Assurance retraite — Travailleurs indépendants : la retraite de réversion", url: "https://www.lassuranceretraite.fr/portail-info/hors-menu/actualites-nationales/retraite/2025/travailleurs-independants-la-r-1.html" },
              { label: "Info Retraite — Droits du conjoint en cas de décès (pension de réversion)", url: "https://www.info-retraite.fr/portail-info/fiches/pension-de-reversion" },
              { label: "Légifrance — Arrêté du 1er avril 2026, règlement du régime invalidité-décès des travailleurs indépendants (art. 33)", url: "https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000053767545" },
              { label: "Ameli — Décès d'un proche : prestations et formalités (capital décès)", url: "https://www.ameli.fr/assure/remboursements/pensions-allocations-rentes/deces-proche-capital-deces" },
              { label: "Légifrance — Code de la sécurité sociale, articles L353-1 à L353-6 (pensions de réversion)", url: "https://www.legifrance.gouv.fr/codes/id/LEGISCTA000006156098" },
              { label: "Légifrance — Code de commerce, article L121-4 (conjoint du chef d'entreprise)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044056252" },
              { label: "Assemblée nationale — Question écrite n° 8158 : extension de la réversion aux couples pacsés", url: "https://questions.assemblee-nationale.fr/q17/17-8158QE.htm" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "conjoint-collaborateur-retraite",
              "regime-ssi-base-complementaire-independants",
              "assurance-vie-scpi-lmnp-independants",
              "dirigeant-assimile-salarie-retraite",
              "gerant-majoritaire-retraite-tns",
              "offre-bilan-retraite-independants",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/per-vs-assurance-vie-retraite", "PER ou assurance-vie"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer la protection du conjoint d'un indépendant." />
    </>
  );
}
