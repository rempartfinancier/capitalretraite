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
        sub="Votre plafond pour 2026, ce que votre employeur en a déjà utilisé, les reports, la case à remplir. Et le cas où il vaut mieux ne pas déduire."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Un salarié peut en principe déduire de son revenu imposable ses versements volontaires sur un PER, jusqu'à {PER_PLAFOND.tauxRevenusActivite} % de ses revenus d'activité de l'année précédente. Pour 2026, ce plafond va de {euros(plancher)} à {euros(maximum)}. Les cotisations de l'employeur peuvent l'entamer ; il se reporte et se partage en couple. L'impôt économisé aujourd'hui sera en partie repris à la sortie : la déduction vaut surtout si votre tranche d'imposition baisse à la retraite.
          </EnBref>
          <Sommaire
            items={[
              ["plafond", "Calculer son plafond"],
              ["consomme", "Ce que l'employeur a déjà utilisé"],
              ["report", "Reporter son plafond ou celui de son conjoint"],
              ["declaration", "Dans quelle case déclarer"],
              ["option", "Faut-il toujours déduire ses versements ?"],
              ["tmi", "Ce que vous économisez selon votre tranche"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Plafond de déduction">
            le montant maximal de versements volontaires d'épargne retraite que vous pouvez retrancher de votre revenu imposable pour une année. Il est recalculé chaque année à partir de vos revenus d'activité de l'année précédente et du plafond de la sécurité sociale.
          </Definition>

          <h2 id="plafond">Calculer son plafond</h2>
          <Reponse>
            Prenez vos revenus d'activité de l'année précédente, nets de frais : votre plafond en représente 10 %. Les revenus ne comptent que jusqu'à 8 fois le plafond de la sécurité sociale. S'ils sont faibles, un minimum de 10 % de ce même plafond s'applique. Le calcul se fait par personne et figure sur l'avis d'impôt.
          </Reponse>
          <p>
            Pour vos versements de 2026, ce sont les revenus de 2025 qui servent de base, après déduction des frais professionnels ({PER_PLAFOND.tauxAbattementFraisProfessionnels} % forfaitaires ou frais réels). Le plafond de la sécurité sociale retenu est aussi celui de 2025, {euros(PER_PLAFOND.pass2025)}, d'où le minimum de {euros(plancher)} et le maximum de {euros(maximum)}. Vous n'avez pas à refaire le calcul : l'administration l'indique sur l'avis d'impôt, dans la rubrique des plafonds d'épargne retraite.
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
            Seuls les <strong>versements volontaires</strong> sont concernés, qu'ils aillent sur un <LienSal slug="per-individuel-salarie">PER individuel</LienSal> ou sur le PER de l'entreprise. Pour vérifier ce qu'il vous reste avant la fin de l'année, suivez <Link to="/guide/plafond-per-versement-avant-31-decembre-2026">le guide sur le plafond PER 2026</Link>.
          </p>

          <h2 id="consomme">Ce que l'employeur a déjà utilisé</h2>
          <Reponse>
            Si votre entreprise a un PER obligatoire (ancien article 83), les cotisations versées par elle et par vous réduisent votre plafond. L'abondement reçu sur un PER collectif le réduit aussi. Beaucoup de place peut ainsi disparaître sans que vous ayez rien versé vous-même : partez toujours du chiffre de l'avis d'impôt.
          </Reponse>
          <p>
            Reprenons le salarié de l'exemple précédent, dont l'entreprise cotise à un régime obligatoire et abonde un PER collectif. Le tableau simplifie : le BOFiP précise les montants exacts à retenir (cotisations obligatoires, part salariale, abondement) et l'ordre dans lequel ils s'imputent.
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
            Pour savoir si vous êtes dans ce cas, voyez les guides <LienSal slug="article-83-per-obligatoire-salarie">article 83 et PER obligatoire</LienSal> et <LienSal slug="per-collectif-epargne-salariale-retraite">PER collectif et épargne salariale</LienSal>. Un <LienSal slug="cadre-dirigeant-retraite-supplementaire">cadre dirigeant</LienSal> couvert par une retraite supplémentaire est particulièrement concerné.
          </p>

          <h2 id="report">Reporter son plafond ou celui de son conjoint</h2>
          <Reponse>
            Un plafond que vous n'utilisez pas n'est pas perdu. Il se reporte {PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans pour les plafonds de 2023 à 2025, et {PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans à partir de celui de 2026, selon les textes en vigueur. Les couples imposés ensemble peuvent aussi, sur option, mettre leurs plafonds en commun lors de la déclaration de revenus.
          </Reponse>
          <p>
            L'administration utilise d'abord le plafond de l'année, puis les plafonds reportés, du plus ancien au plus récent. De quoi concentrer un gros versement sur une seule année, après une prime par exemple, ou à l'approche de la retraite. Le partage est réservé aux époux et partenaires de Pacs imposés ensemble : l'un utilise la part que l'autre a laissée.
          </p>
          <p>
            Avoir de la place ne suffit pas pour verser. L'argent sera bloqué jusqu'à la retraite et imposé à la sortie, deux points à peser avant tout : voir <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</Link>
          </p>

          <h2 id="declaration">Dans quelle case déclarer</h2>
          <Reponse>
            Case 6NS pour le titulaire du plan, 6NT pour le conjoint ou partenaire, 6NU pour une personne à charge, sur la déclaration annuelle de revenus. Le gestionnaire du plan transmet les montants à l'administration, qui les préremplit en général. Il vous reste à les vérifier et à décider si vous déduisez.
          </Reponse>
          <p>
            Un montant prérempli peut être faux ou absent. <Link to="/guide/declarer-versements-per-impots-case-6ns">Le guide sur la case 6NS</Link> montre la marche à suivre et les erreurs fréquentes.
          </p>

          <h2 id="option">Faut-il toujours déduire ses versements ?</h2>
          <Reponse>
            Non. Pour chaque versement volontaire, vous choisissez au moment de la déclaration. Si vous renoncez à déduire, la sortie est plus légère : le capital correspondant à ces versements n'est pas imposé à l'impôt sur le revenu, seuls les gains le sont. Vous payez donc l'impôt maintenant au lieu de le payer plus tard.
          </Reponse>
          <p>
            Comparez votre tranche d'aujourd'hui avec celle que vous attendez à la retraite. À 11 %, la déduction rapporte peu et peut coûter plus cher à la sortie si votre tranche monte : mieux vaut souvent s'en passer. À 30 % ou plus, avec des revenus qui baisseront, elle se justifie davantage. Gardez une trace de votre choix pour chaque versement, car il détermine l'impôt des années plus tard. Les règles de sortie sont dans <Link to="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</Link>.
          </p>

          <h2 id="tmi">Ce que vous économisez selon votre tranche</h2>
          <Reponse>
            Multipliez le versement déduit par votre tranche marginale : vous avez l'économie d'impôt de l'année. Sur le même versement, elle est près de quatre fois plus forte à 41 % qu'à 11 %. Les sommes déduites seront imposées à la sortie, à un taux qui dépendra de vos revenus de retraité.
          </Reponse>
          <Tableau
            legende={`Exemple illustratif : versement de ${euros(C.versementExemple)} entièrement déduit, sans autre revenu ni hypothèse de rendement`}
            colonnes={["Tranche marginale", "Économie d'impôt immédiate"]}
            lignes={C.tmiComparees.map((t) => [`${t} %`, euros(economie(t))])}
          />
          <p>
            Le tableau s'arrête à l'année du versement. À la sortie, le capital déduit est imposé au barème de l'impôt sur le revenu et les gains supportent leurs propres prélèvements. Si votre tranche de retraité est proche de celle d'aujourd'hui, vous aurez surtout décalé l'impôt. Il faut aussi compter les frais du plan et le risque de perte en capital sur les supports non garantis. Le <LienSal slug="comparatif-per-assurance-vie-immobilier-salaries">comparatif des placements</LienSal> met ces points face à ceux de l'assurance-vie, du PEA et de l'immobilier.
          </p>

          <ARetenir
            titre="Avant de verser"
            points={[
              "Relevez votre plafond disponible sur l'avis d'impôt, reports compris.",
              "Si votre entreprise a un PER obligatoire ou abonde un PER collectif, vérifiez que ces sommes en ont bien été retirées.",
              "Comparez votre tranche d'aujourd'hui avec celle que vous attendez à la retraite, puis décidez de déduire ou non.",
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
      <CtaBanner title="Combien verser sur votre PER cette année ? Regardons votre avis d'impôt." />
    </>
  );
}
