import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { PER_PLAFOND, euros } from "../../components/hypotheses.js";
import { SAL_S11 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideDeductionFiscaleSalaries.meta.js";

// Chiffres : paramètres légaux lus dans PER_PLAFOND ; exemples dans SAL_S11 (illustratifs).
const plancher = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);
const maximum = Math.round(
  (PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100,
);
const plafondBrut = Math.round((C.salaireExemple * PER_PLAFOND.tauxRevenusActivite) / 100);
const plafondRestant = plafondBrut - C.cotisationObligatoireExemple - C.abondementExemple;
const economie = (tmi) => Math.round((C.versementExemple * tmi) / 100);

export default function GuideDeductionFiscaleSalaries() {
  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Comment se calcule le plafond de déduction d'un salarié, ce qui le réduit, comment le reporter ou le partager en couple, et pourquoi la tranche d'imposition change tout."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Les versements volontaires d'un salarié sur un plan d'épargne retraite sont en principe déductibles du revenu imposable, dans la limite d'un plafond personnel : {PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité de l'année précédente, entre {euros(plancher)} et {euros(maximum)} pour les versements de 2026. Ce plafond peut être entamé par les cotisations de l'employeur, reporté ou partagé en couple. La déduction est une option : c'est un report d'impôt, non un gain, dont l'intérêt dépend de la tranche marginale d'aujourd'hui et de celle de la retraite.
          </EnBref>
          <Sommaire
            items={[
              ["plafond", "Comment est calculé le plafond de déduction d'un salarié ?"],
              ["consomme", "Qu'est-ce qui réduit le plafond disponible ?"],
              ["report", "Peut-on reporter ou mutualiser son plafond ?"],
              ["declaration", "Où déclarer les versements déduits ?"],
              ["option", "Faut-il toujours déduire ses versements ?"],
              ["tmi", "Quel est l'effet de la tranche marginale d'imposition ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Plafond de déduction">
            Le plafond de déduction est le montant maximal de versements volontaires d'épargne retraite qu'un contribuable peut retrancher de son revenu imposable pour une année, calculé chaque année à partir de ses revenus d'activité de l'année précédente et du plafond de la sécurité sociale.
          </Definition>

          <h2 id="plafond">Comment est calculé le plafond de déduction d'un salarié ?</h2>
          <Reponse>
            Le plafond équivaut à 10 % des revenus d'activité nets de frais de l'année précédente, retenus dans la limite de 8 fois le plafond de la sécurité sociale. Un plancher égal à 10 % du plafond de la sécurité sociale s'applique aux revenus faibles. Il est calculé par personne et figure sur l'avis d'impôt.
          </Reponse>
          <p>
            Pour les versements de 2026, la base est le plafond de la sécurité sociale de 2025 ({euros(PER_PLAFOND.pass2025)}) : le plancher ressort à {euros(plancher)} et le maximum à {euros(maximum)}. Les revenus pris en compte sont ceux de 2025, nets de frais professionnels (déduction forfaitaire de {PER_PLAFOND.tauxAbattementFraisProfessionnels} % ou frais réels). Le plafond personnel est communiqué chaque année par l'administration fiscale sur l'avis d'impôt, dans la rubrique des plafonds d'épargne retraite.
          </p>
          <Tableau
            legende="Exemple illustratif (hypothèses : revenu d'activité net de frais de l'année précédente de 60 000 €, aucune autre cotisation retraite d'entreprise)"
            colonnes={["Élément", "Montant"]}
            lignes={[
              ["Revenu d'activité net de frais de l'année précédente", euros(C.salaireExemple)],
              [`Plafond brut (${PER_PLAFOND.tauxRevenusActivite} %)`, euros(plafondBrut)],
              ["Plancher applicable (versements de 2026)", euros(plancher)],
              ["Maximum applicable (versements de 2026)", euros(maximum)],
            ]}
          />
          <p>
            Ce calcul concerne les <strong>versements volontaires</strong> sur un PER individuel ou sur le PER d'entreprise. Pour le fonctionnement du plan lui-même, voir <LienSal slug="per-individuel-salarie" />. Pour la vérification du plafond avant la fin de l'année, voir <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">le guide sur le plafond PER 2026</Link>.
          </p>

          <h2 id="consomme">Qu'est-ce qui réduit le plafond disponible ?</h2>
          <Reponse>
            Les cotisations versées par l'employeur et le salarié sur un PER obligatoire d'entreprise (ancien article 83) et l'abondement de l'employeur sur un PER collectif viennent en diminution du plafond. Il reste alors moins de marge pour les versements volontaires personnels, d'où l'intérêt de lire le plafond affiché sur son avis d'impôt.
          </Reponse>
          <p>
            Le plafond est un plafond « global » : il est partagé entre les versements volontaires, les cotisations obligatoires d'un régime d'entreprise et l'abondement. Le calcul exact des sommes retenues relève de la réglementation fiscale ; la présentation ci-dessous est simplifiée et illustrative, et le BOFiP précise les montants retenus (cotisations obligatoires, part salariale, abondement) ainsi que l'ordre d'imputation.
          </p>
          <Tableau
            legende="Exemple illustratif simplifié (mêmes hypothèses de revenu que ci-dessus ; montants fictifs)"
            colonnes={["Élément", "Montant"]}
            lignes={[
              ["Plafond brut", euros(plafondBrut)],
              ["Cotisations d'un régime d'entreprise obligatoire", `− ${euros(C.cotisationObligatoireExemple)}`],
              ["Abondement de l'employeur sur un PER collectif", `− ${euros(C.abondementExemple)}`],
              ["Plafond restant pour des versements volontaires", euros(plafondRestant)],
            ]}
          />
          <p>
            Les situations concernées sont décrites dans <LienSal slug="article-83-per-obligatoire-salarie" />, <LienSal slug="per-collectif-epargne-salariale-retraite" /> et, pour les cadres dirigeants disposant d'un dispositif supplémentaire, <LienSal slug="cadre-dirigeant-retraite-supplementaire" />.
          </p>

          <h2 id="report">Peut-on reporter ou mutualiser son plafond ?</h2>
          <Reponse>
            Oui, dans les deux cas. Un plafond non utilisé se reporte sur plusieurs années suivantes : {PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans pour les plafonds de 2023 à 2025, {PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans à partir de celui de 2026 selon les textes en vigueur. Les couples soumis à imposition commune peuvent aussi, sur option, mutualiser leurs plafonds.
          </Reponse>
          <p>
            Lors d'un versement, l'administration impute d'abord le plafond de l'année, puis les plafonds reportables en commençant par le plus ancien. Le report permet de concentrer un versement important sur une année donnée, par exemple après une prime ou à l'approche de la retraite. La mutualisation est réservée aux époux et partenaires de Pacs imposés ensemble : l'un peut utiliser la part de plafond que l'autre n'a pas consommée.
          </p>
          <p>
            L'utilisation d'un report ne prouve pas que le versement soit adapté à la situation : le blocage de l'épargne jusqu'à la retraite et l'imposition à la sortie restent à examiner (voir <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</Link>).
          </p>

          <h2 id="declaration">Où déclarer les versements déduits ?</h2>
          <Reponse>
            Les versements déduits se déclarent sur la déclaration annuelle de revenus, dans la case 6NS pour le titulaire du plan, 6NT pour le conjoint ou partenaire et 6NU pour une personne à charge. Le gestionnaire du plan transmet les montants à l'administration, qui les préremplit en général : il reste à les vérifier et à décider de la déduction.
          </Reponse>
          <p>
            La marche à suivre, avec les montants préremplis et les erreurs fréquentes, est détaillée dans <Link to="/guide/declarer-versements-per-impots-case-6ns">le guide sur la case 6NS</Link> ; elle n'est pas reprise ici.
          </p>

          <h2 id="option">Faut-il toujours déduire ses versements ?</h2>
          <Reponse>
            Non. La déduction est une option, exercée à chaque versement volontaire lors de la déclaration. Renoncer à déduire est possible, mais la fiscalité à la sortie en est modifiée : le capital correspondant aux versements non déduits n'est pas imposé à l'impôt sur le revenu, seuls les gains le sont.
          </Reponse>
          <p>
            Le choix dépend de la tranche marginale actuelle, de la tranche anticipée à la retraite et du plafond disponible. Une déduction faible, donc une faible économie immédiate, peut conduire à ne pas la demander. Le choix est personnel et doit être documenté à chaque versement : voir la fiscalité détaillée dans <Link to="/guide/fiscalite-sortie-per">le guide sur la fiscalité de sortie du PER</Link>.
          </p>

          <h2 id="tmi">Quel est l'effet de la tranche marginale d'imposition ?</h2>
          <Reponse>
            L'économie d'impôt immédiate est égale au versement déduit multiplié par la tranche marginale d'imposition. Plus la tranche est élevée, plus l'économie est importante. C'est un report d'impôt : les sommes déduites sont imposées à la sortie, à un taux qui dépendra de la situation du retraité.
          </Reponse>
          <Tableau
            legende={`Exemple illustratif : versement de ${euros(C.versementExemple)} entièrement déduit, sans autre revenu ni hypothèse de rendement`}
            colonnes={["Tranche marginale", "Économie d'impôt immédiate"]}
            lignes={C.tmiComparees.map((t) => [`${t} %`, euros(economie(t))])}
          />
          <p>
            Cet exemple ne mesure que l'effet à l'entrée. À la sortie, le capital issu de versements déduits est imposé au barème de l'impôt sur le revenu et les gains supportent les prélèvements applicables ; si la tranche de la retraite est proche de celle de l'activité, l'avantage se réduit à un décalage dans le temps. Les frais du plan et le risque de perte en capital sur les supports non garantis viennent en plus. Pour comparer avec d'autres enveloppes, voir <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries" />.
          </p>

          <ARetenir
            points={[
              `Le plafond de déduction est de ${PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité de l'année précédente, entre ${euros(plancher)} et ${euros(maximum)} pour les versements de 2026.`,
              "Cotisations obligatoires de l'entreprise et abondement peuvent consommer une partie du plafond ; l'avis d'impôt donne le montant disponible.",
              "Le plafond non utilisé se reporte, et les couples imposés ensemble peuvent le mutualiser sur option.",
              "La déduction est une option et un report d'impôt : son intérêt dépend de la tranche marginale à l'entrée et à la sortie.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "Service-public.gouv.fr — Versements sur un PER et impôt sur le revenu, fiche F14709", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14709" },
              { label: "Légifrance — Code général des impôts, article 163 quatervicies", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000047204346" },
              { label: "BOFiP-Impôts — Déduction des versements d'épargne retraite", url: "https://bofip.impots.gouv.fr/" },
              { label: "impots.gouv.fr — Déclaration de revenus", url: "https://www.impots.gouv.fr/" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "per-individuel-salarie",
              "per-collectif-epargne-salariale-retraite",
              "article-83-per-obligatoire-salarie",
              "comparatif-per-assurance-vie-immobilier-salaries",
              "cadre-dirigeant-retraite-supplementaire",
              "offre-bilan-retraite-salaries",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/declarer-versements-per-impots-case-6ns", "Déclarer ses versements PER (case 6NS)"],
              ["/guide/plafond-per-versement-avant-31-decembre-2026", "Plafond PER avant le 31 décembre 2026"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre plafond de déduction et vos versements." />
    </>
  );
}
