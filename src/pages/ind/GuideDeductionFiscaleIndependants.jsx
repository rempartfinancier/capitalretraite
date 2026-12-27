import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { FISCALITE, PER_PLAFOND, euros, pct } from "../../components/hypotheses.js";
import { PL_S11 as PL, PL_S12 } from "../../components/hypotheses-pl.js";
import { IND_S09 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideDeductionFiscaleIndependants.meta.js";

export default function GuideDeductionFiscaleIndependants() {
  const plancher = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);
  const maximum = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100);
  const baseExemple = Math.min(C.exempleBenefice, PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum);
  const plafondExemple = Math.min(Math.max(Math.round((baseExemple * PER_PLAFOND.tauxRevenusActivite) / 100), plancher), maximum);
  const economie = Math.round((C.exempleVersement * C.exempleTmi) / 100);
  const impotSortie = Math.round((C.exempleVersement * C.exempleTmiSortie) / 100);
  const reste = Math.max(plafondExemple - C.exempleVersement, 0);
  const pfu = Math.round((FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per) * 10) / 10;
  return (
    <>
      <EnTeteInd
        h1={meta.h1 || meta.title}
        sub="Verser sur un PER peut réduire votre impôt de l'année. Vous trouverez ici le calcul du plafond à partir du bénéfice, les années de report et l'impôt à payer à la sortie."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour les versements de 2026, le plafond de déduction d'un travailleur non salarié se calcule sur son bénéfice imposable de 2025 :{" "}
            {pct(PER_PLAFOND.tauxRevenusActivite)} dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher de{" "}
            {euros(plancher)}, plus une fraction complémentaire de {pct(C.complementTnsPct)} entre 1 et {PER_PLAFOND.multiplePassMaximum} PASS selon le
            BOFiP. Un plafond non utilisé se reporte sur les années suivantes. L'impôt évité à l'entrée est repris à la sortie, à la tranche que vous aurez alors. Sources
            officielles consultées en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["cotisations", "Cotisations obligatoires et épargne facultative"],
["plafond", "Calculer son plafond de déduction PER"],
["report", "Reporter un plafond non utilisé"],
["lieu", "Déduire du bénéfice ou du revenu global"],
["tmi", "L'économie d'impôt selon la TMI"],
["sortie", "L'impôt à la sortie"],
["limites", "La limite d'âge et les différences de statut"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Plafond de déduction du PER">
            Montant maximal de versements volontaires qu'un contribuable peut déduire de son revenu imposable pour une année, calculé à partir de ses
            revenus d'activité de l'année précédente et du plafond de la sécurité sociale (PASS).
          </Definition>
          <Definition terme="Taux marginal d'imposition (TMI)">
            Taux de la tranche du barème de l'impôt sur le revenu dans laquelle est imposé le dernier euro de revenu : c'est lui qui mesure l'impôt
            évité par un euro déduit.
          </Definition>

          <h2 id="cotisations">Cotisations obligatoires et épargne facultative</h2>
<Reponse>
Vous déduisez deux choses, selon des règles différentes. Les cotisations obligatoires, base et complémentaire, sont en principe des charges
sociales qui diminuent le bénéfice imposable. L'épargne facultative, comme le PER, se déduit du bénéfice ou du revenu global, dans la limite
d'un plafond calculé sur le bénéfice de l'année précédente (BOFiP).
</Reponse>
          <p>
            Pour le montant des cotisations obligatoires, voir <LienInd slug="regime-ssi-base-complementaire-independants" />, ou le guide de votre statut : <LienInd slug="artisans-retraite-ssi" /> ou <LienInd slug="gerant-majoritaire-retraite-tns" />. Le contrat Madelin n'est
            plus commercialisé depuis le {PL.dateFermetureMadelin} ; la comparaison avec le PER figure dans <LienInd slug="per-madelin-tns-independants" />.
            </p>
<p>
Si vous versez encore sur un Madelin, tenez-en compte : les cotisations d'épargne retraite déjà déduites du bénéfice viennent en diminution
du plafond disponible, selon le BOFiP. Les conditions de l'avantage fiscal de ces contrats se lisent sur impots.gouv.fr et dans la notice
du contrat.
          </p>

          <h2 id="plafond">Calculer son plafond de déduction PER</h2>
<Reponse>
Prenez 10 % de votre bénéfice imposable de l'année précédente, retenu dans la limite de 8 PASS. Si le résultat est inférieur à 10 % du
PASS, c'est ce second montant qui s'applique. Retirez l'épargne retraite déjà déduite du bénéfice. Une fraction complémentaire de 15 %
existe entre 1 et 8 PASS, selon le BOFiP.
</Reponse>
          <Tableau
            legende={`Plafond de déduction, versements de 2026 : règle générale, PASS 2025 (${euros(PER_PLAFOND.pass2025)}) ; pour un TNS, bénéfice imposable de 2025`}
            colonnes={["Élément", "Règle", "Montant"]}
            lignes={[
              ["Plancher", `${PER_PLAFOND.tauxPlancherPass} % du PASS de l'année précédente`, euros(plancher)],
              ["Taux sur le bénéfice", `${PER_PLAFOND.tauxRevenusActivite} % du bénéfice imposable de l'année précédente`, "selon le bénéfice"],
              ["Maximum de cette part", `${PER_PLAFOND.tauxRevenusActivite} % de ${PER_PLAFOND.multiplePassMaximum} PASS`, euros(maximum)],
              ["Fraction complémentaire des non-salariés", `${C.complementTnsPct} % de la part du bénéfice comprise entre 1 et ${PER_PLAFOND.multiplePassMaximum} PASS`, "selon le bénéfice"],
            ]}
          />
          <p>
            Le bénéfice de référence, précise la doctrine fiscale (BOFiP BOI-IR-BASE-20-50-20), est le bénéfice imposable de l'année précédente, après déduction des cotisations visées aux articles 154 bis et 154 bis-0 A du CGI. Du plafond brut, on
            retire les cotisations d'épargne retraite versées l'année précédente et déduites du bénéfice, à l'exception de la part correspondant à la
            fraction complémentaire de {pct(C.complementTnsPct)}. Vous n'avez pas à refaire tout ce calcul : votre plafond figure sur votre avis d'impôt. Si vous attendez la fin de l'année pour verser, lisez{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">le guide sur le plafond PER 2026</a>.
          </p>

          <h2 id="report">Reporter un plafond non utilisé</h2>
<Reponse>
Un plafond non utilisé, s'il date de 2023 à 2025, reste disponible {PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans. À partir de celui de 2026, le
report passe à {PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans. Quand vous versez, vous consommez d'abord le plafond de l'année, puis les
soldes reportés, en commençant par le plus ancien (BOFiP).
</Reponse>
<p>
Le report est utile quand le bénéfice varie beaucoup. Une année modeste, où la déduction rapporte peu, laisse du plafond pour une année plus
favorable, imposée dans une tranche plus haute. Rien ne vous oblige à l'utiliser. Les couples mariés ou
            pacsés soumis à imposition commune peuvent, sur demande expresse, mutualiser leurs plafonds (BOFiP BOI-IR-BASE-20-50-30).
          </p>

          <h2 id="lieu">Déduire du bénéfice ou du revenu global</h2>
<Reponse>
Vous pouvez déduire un versement volontaire du bénéfice de l'activité (articles 154 bis et 154 bis-0 A du CGI) ou, si vous ne l'avez pas fait,
du revenu net global. Vous pouvez aussi renoncer à déduire, au plus tard au moment du versement, pour alléger l'impôt à la sortie, d'après le
BOFiP.
</Reponse>
<p>
Entre bénéfice et revenu global, voyez avec votre expert-comptable : la réponse tient au régime d'imposition de l'activité et aux déclarations à
remplir. Si vous renoncez à la déduction, les versements ressortent sans impôt et seuls les gains sont taxés. Pour les cotisations sociales
applicables aux versements, reportez-vous aux notices de l'Urssaf. La déclaration elle-même est expliquée dans{" "}
            <a href="/guide/declarer-versements-per-impots-case-6ns">le guide sur la case 6NS</a>.
          </p>

          <h2 id="tmi">L'économie d'impôt selon la TMI</h2>
<Reponse>
Multipliez le versement par votre tranche marginale. À {pct(C.exempleTmi)}, {euros(C.exempleVersement)} déduits évitent environ{" "}
{euros(economie)} d'impôt. Cette économie n'est pas définitive : le capital sera imposé à la sortie, à une tranche que personne ne connaît
aujourd'hui, et le contrat peut perdre de la valeur d'ici là.
</Reponse>
          <Tableau
            legende="Exemple fictif, hors fraction complémentaire, prélèvements sociaux et gains"
            colonnes={["Hypothèse", "Valeur"]}
            lignes={[
              ["Bénéfice imposable de l'année précédente", euros(C.exempleBenefice)],
              ["Plafond brut correspondant (10 %, entre plancher et maximum)", euros(plafondExemple)],
              ["Versement déduit (aucune épargne retraite déduite l'année précédente)", euros(C.exempleVersement)],
              [`Économie d'impôt à l'entrée (TMI ${pct(C.exempleTmi)})`, euros(economie)],
              [`Impôt sur ces versements à la sortie (TMI supposée ${pct(C.exempleTmiSortie)})`, euros(impotSortie)],
              ["Plafond non utilisé, reportable", euros(reste)],
            ]}
          />
          <p>
            Dans cet exemple, la TMI est plus basse à la retraite, et c'est de là que vient le gain. Si elle est identique ou plus haute, l'écart
disparaît. Il faut aussi regarder les frais du contrat, qui pèsent chaque année. Pour comparer le PER aux autres placements, voir{" "}
            <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />. Les tranches du barème possibles sont{" "}
            {FISCALITE.tmiOptions.map((t) => `${t} %`).join(", ")}.
          </p>

          <h2 id="sortie">L'impôt à la sortie</h2>
<Reponse>
Si vous sortez en capital, les versements déduits sont imposés au barème de l'impôt sur le revenu, sans abattement de 10 %, et les gains au
prélèvement forfaitaire. Si vous choisissez la rente, elle est imposée comme une pension. Les versements que vous n'aviez pas déduits
ressortent sans impôt (service-public.gouv.fr).
</Reponse>
          <Tableau
            legende="Fiscalité de sortie du PER. Source : service-public.gouv.fr, fiche F34982 (vérifiée le 12 octobre 2026)"
            colonnes={["Mode de sortie", "Versements déduits", "Versements non déduits"]}
            lignes={[
              ["Capital", "Versements : barème de l'IR sans abattement de 10 %. Gains : prélèvement forfaitaire", "Versements : exonérés. Gains : prélèvement forfaitaire"],
              ["Rente viagère", "Imposée comme une pension (abattement de 10 %, plafonné) ; prélèvements sociaux sur une fraction selon l'âge", "Régime des rentes viagères à titre onéreux : fraction imposable selon l'âge"],
            ]}
          />
          <p>
            Le prélèvement forfaitaire sur les gains est de {pct(pfu)} ({pct(FISCALITE.pfuIR)} d'impôt et {pct(FISCALITE.prelevementsSociaux.per)} de
            prélèvements sociaux) pour les sorties à compter de 2026. Sur une rente déduite, la fraction soumise aux prélèvements sociaux dépend de
            l'âge au premier versement : {PL_S12.decoteRentePs.map(([age, t]) => `${t} % ${age}`).join(", ")}. Pour le détail, voir{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a>.
          </p>

          <h2 id="limites">La limite d'âge et les différences de statut</h2>
<Reponse>
Depuis le 1er janvier 2026, un versement fait à partir de {PER_PLAFOND.ageFinDeduction} ans reste possible, mais il n'est plus déductible. Avant
cet âge, le plafond se calcule sur le bénéfice pour un non-salarié et sur le salaire pour un dirigeant assimilé salarié, d'après le CGI et le
BOFiP.
</Reponse>
<p>
L'article 163 quatervicies du CGI indique les revenus à retenir. Les dividendes d'un dirigeant n'y sont pas classés dans les revenus d'activité
pris en compte (II de l'article) : un dividende n'augmente donc pas le plafond. Le choix entre rémunération et dividendes modifie aussi les cotisations et les droits à retraite,
comme l'explique <LienInd slug="salaire-dividendes-retraite-dirigeant" />. Un micro-entrepreneur trouvera son plafond sur son avis d'impôt. Pour
un professionnel libéral, voir{" "}
            <a href="/professions-liberales/deduction-fiscale-retraite-liberaux">la déduction fiscale des versements retraite d'un libéral</a>.
          </p>

          <ARetenir
titre="Les chiffres pour 2026"
points={[
              `Versements de 2026 : plancher de ${euros(plancher)} et 10 % du bénéfice de 2025 retenu jusqu'à ${PER_PLAFOND.multiplePassMaximum} PASS, avec une fraction complémentaire de ${pct(C.complementTnsPct)} pour les non-salariés (BOFiP).`,
              `Les plafonds non utilisés se reportent ${PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans (2023 à 2025) puis ${PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans (à partir de 2026).`,
              "Sortie en capital : les versements déduits sont imposés au barème, sans abattement de 10 %.",
            ]}
          />
          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "BOFiP — BOI-IR-BASE-20-50-20, limites de déduction des cotisations d'épargne retraite", url: "https://bofip.impots.gouv.fr/bofip/1124-PGP.html" },
              { label: "BOFiP — BOI-IR-BASE-20-50-10, cotisations d'épargne retraite déductibles", url: "https://bofip.impots.gouv.fr/bofip/1068-PGP.html" },
              { label: "BOFiP — BOI-IR-BASE-20-50-30, mutualisation et report de la limite de déduction", url: "https://bofip.impots.gouv.fr/bofip/1117-PGP.html" },
              { label: "Légifrance — Code général des impôts, article 163 quatervicies", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043662033" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "per-madelin-tns-independants",
              "regime-ssi-base-complementaire-independants",
              "gerant-majoritaire-retraite-tns",
              "comparatif-per-assurance-vie-scpi-independants",
              "offre-bilan-retraite-independants",
              "artisans-retraite-ssi",
            ]}
            autres={[
              ["/independants", "Retraite des indépendants"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/declarer-versements-per-impots-case-6ns", "Déclarer ses versements PER (case 6NS)"],
              ["/guide/fiscalite-sortie-per", "Fiscalité de sortie du PER"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite d'indépendant." />
    </>
  );
}
