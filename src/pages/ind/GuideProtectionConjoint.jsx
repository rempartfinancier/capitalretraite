import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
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
        sub="Au décès d'un indépendant, son conjoint touche une part de sa retraite s'ils étaient mariés, et un capital obligatoire limité. Montants 2026, conditions et façons de compléter."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Si vous êtes mariés, le survivant peut demander {C.tauxReversionBase} % de la retraite de base du défunt, à partir de {C.ageMinReversion} ans et sous plafond de ressources, et {C.tauxReversionComplementaire} % de sa complémentaire. Pacsés ou concubins, il ne touche aucune réversion. Le capital décès obligatoire est de {euros(capitalActif)} en {C.annee} pour un indépendant en activité, ce qui couvre rarement un crédit immobilier. Le reste repose sur la prévoyance, l'assurance-vie et le contrat de mariage.
          </EnBref>
          <Sommaire
            items={[
              ["reversion", "La réversion : 54 % de la base, 60 % de la complémentaire"],
              ["conditions", "Être marié, avoir 55 ans, et des ressources limitées"],
              ["statut-defunt", "TNS ou président de SASU : à quelle caisse s'adresser"],
              ["capital-deces", "Le capital décès obligatoire"],
              ["prevoyance", "Compléter par une prévoyance"],
              ["statuts-conjoint", "Si le conjoint travaille dans l'entreprise"],
              ["assurance-vie", "Assurance-vie et contrat de mariage"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Pension de réversion">
            fraction de la retraite d'une personne décédée, versée sous conditions à son conjoint survivant, en plus de la retraite personnelle de celui-ci. Il faut toujours la demander.
          </Definition>

          <h2 id="reversion">La réversion : 54 % de la base, 60 % de la complémentaire</h2>
          <Reponse>
            Le conjoint survivant peut recevoir 54 % de la retraite de base du défunt et 60 % de ses droits à la complémentaire des indépendants. Rien n'est versé automatiquement : il doit en faire la demande auprès de chaque régime (Assurance retraite). La réversion de base est soumise à un plafond de ressources, celle de la complémentaire ne l'est pas.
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
            Ces deux pensions sont celles que le défunt touchait ou aurait touchées ; leur calcul est expliqué dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="conditions">Être marié, avoir 55 ans, et des ressources limitées</h2>
          <Reponse>
            Trois conditions pour la réversion de base : avoir été marié avec le défunt, avoir au moins 55 ans et ne pas dépasser un plafond de ressources, fixé en 2026 à 25 001,60 € par an pour une personne seule et à 40 002,56 € pour un couple. Le PACS et le concubinage n'ouvrent aucun droit.
          </Reponse>
          <p>
            Dépasser le plafond ne supprime pas forcément la réversion : elle est réduite du montant du dépassement (Info Retraite). Les plafonds {C.annee} sont de {euros(C.plafondRessourcesSeul2026)} pour une personne seule et {euros(C.plafondRessourcesCouple2026)} pour un couple ; faites confirmer leur application à la retraite d'un indépendant par l'Assurance retraite. Demandez-lui aussi si une durée minimale de mariage ou un remariage joue dans votre cas, car nous ne détaillons pas ces points ici.
          </p>
          <p>
            Des propositions de loi, dont la n° 1790 enregistrée en septembre 2025, veulent étendre la réversion aux partenaires de PACS, et le Conseil d'orientation des retraites a rendu un rapport sur le sujet en novembre 2025. Aucune n'était en vigueur quand nous avons consulté les sources. Si vous n'êtes pas mariés, l'assurance-vie et la prévoyance, décrites plus bas, sont donc vos seules protections parmi celles de cette page.
          </p>

          <h2 id="statut-defunt">TNS ou président de SASU : à quelle caisse s'adresser</h2>
          <Reponse>
            Pour un artisan, un commerçant ou un gérant majoritaire, la demande concerne le régime de base et la complémentaire des indépendants. Pour un président de SASU ou de SAS, assimilé salarié, elle concerne le régime général et l'Agirc-Arrco. Les taux de 54 % et de 60 % sont proches ; ce sont les caisses et les démarches qui changent.
          </Reponse>
          <p>
            Le montant suit la carrière du défunt : peu de cotisations, peu de réversion. Après une carrière en micro-entreprise ou avec de faibles revenus, elle est en général modeste. Pour estimer la retraite de départ, voir <LienInd slug="gerant-majoritaire-retraite-tns" /> ou <LienInd slug="dirigeant-assimile-salarie-retraite" />.
          </p>

          <h2 id="capital-deces">Le capital décès obligatoire</h2>
          <Reponse>
            9 612 € en 2026 si l'artisan ou le commerçant était en activité, soit 20 % du plafond annuel de la Sécurité sociale. S'il était retraité, 3 844,80 €, soit 8 % du PASS, à condition d'avoir validé assez de trimestres (arrêté du 1er avril 2026 ; Ameli). C'est le régime invalidité-décès qui verse ce capital.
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
            Ces montants suivent le PASS et changent donc chaque année. La demande passe par le service en ligne de l'Assurance maladie ; le règlement du régime fixe les bénéficiaires, leur ordre de priorité et les pièces à fournir. Pour un dirigeant assimilé salarié, c'est le régime général qui verse un capital, avec ses propres règles : renseignez-vous auprès de la caisse d'assurance maladie.
          </p>

          <h2 id="prevoyance">Compléter par une prévoyance</h2>
          <Reponse>
            Mettez le capital obligatoire, 20 % d'un plafond annuel de la Sécurité sociale, en face de ce que votre famille aurait à payer : crédit immobilier, études des enfants, dépenses courantes. L'écart est souvent important. Une prévoyance facultative peut le combler, à un prix et avec des exclusions qui varient d'un contrat à l'autre.
          </Reponse>
          <p>
            Ces contrats peuvent prévoir un capital décès supplémentaire, une rente pour le conjoint ou les enfants, et couvrir l'invalidité ou l'arrêt de travail. Leur prix dépend de l'âge, de la profession, des garanties et de l'état de santé. Avant de signer, lisez les délais de carence et les exclusions, et répondez avec soin au questionnaire médical. Un indépendant peut, sous conditions, déduire ces cotisations de son revenu imposable, dans les plafonds fixés par le Code général des impôts et le BOFiP.
          </p>

          <h2 id="statuts-conjoint">Si le conjoint travaille dans l'entreprise</h2>
          <Reponse>
            Il peut être collaborateur, salarié ou associé (Code de commerce, art. L121-4). Ce statut détermine sa propre retraite et sa propre protection sociale, qui compteront s'il se retrouve seul. Il ne change rien à la réversion, qui dépend du mariage et des droits du défunt.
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
            Un conjoint dont l'activité ou le statut n'a pas été déclaré est réputé salarié (Code de commerce, art. L121-4) ; vérifiez ce point avec l'expert-comptable. Les cotisations, la limite de cinq ans et les droits acquis sont détaillés dans <LienInd slug="conjoint-collaborateur-retraite" />.
          </p>

          <h2 id="assurance-vie">Assurance-vie et contrat de mariage</h2>
          <Reponse>
            L'assurance-vie permet de choisir qui recevra le capital, hors succession, y compris un partenaire de PACS ou un concubin. Le conjoint survivant marié est en principe exonéré de droits de succession (CGI, art. 796-0 bis, à relire sur Légifrance). Le régime matrimonial et les avantages entre époux se règlent avec un notaire ou un avocat.
          </Reponse>
          <p>
            Tout tient à la clause bénéficiaire : rédigez-la avec précision et relisez-la après un mariage, un divorce ou une naissance. Le contrat a des frais, et ses unités de compte peuvent faire perdre du capital. Pour l'utiliser aussi comme complément de retraite, voir <LienInd slug="assurance-vie-scpi-lmnp-independants" /> et notre page <Link to="/strategies/assurance-vie-retraite">assurance-vie et retraite</Link>.
          </p>
          <p>
            Le régime matrimonial (communauté, séparation de biens, avantages entre époux comme la donation au dernier vivant) décide du partage du patrimoine à la fin du mariage, parts de l'entreprise comprises. Si votre société représente l'essentiel de ce que vous possédez, parlez-en à un notaire avant toute autre chose.
            </p>
            <p>
              Pour faire le point sur l'ensemble de votre situation, voyez le <Link to="/bilan-retraite">bilan retraite</Link> et <LienInd slug="offre-bilan-retraite-independants" />. Nos autres guides sont sur la page <Link to="/independants">retraite des indépendants</Link>.
          </p>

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
