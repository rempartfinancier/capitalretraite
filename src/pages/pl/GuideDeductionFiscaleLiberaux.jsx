import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformitePL, EnTetePL, LiensPL, LienPL } from "../../components/PL.jsx";
import { FISCALITE, PER_PLAFOND, euros, pct } from "../../components/hypotheses.js";
import { PL_S12 as C } from "../../components/hypotheses-pl.js";
import meta from "./GuideDeductionFiscaleLiberaux.meta.js";

export default function GuideDeductionFiscaleLiberaux() {
  const plancher = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100);
  const maximum = Math.round((PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100);
  const plafondExemple = Math.min(
    Math.max(Math.round((C.exempleRevenuRetenu * PER_PLAFOND.tauxRevenusActivite) / 100), plancher),
    maximum
  );
  const economie = Math.round((C.exempleVersement * C.exempleTmi) / 100);
  const impotSortie = Math.round((C.exempleVersement * C.exempleTmiSortie) / 100);
  return (
    <>
      <EnTetePL
        h1={meta.h1 || meta.title}
        sub="Combien vous pouvez déduire en versant sur un PER, ce que devient le plafond non utilisé, et ce que vous paierez à la sortie."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour les versements de 2026, la règle générale du PER retient {pct(PER_PLAFOND.tauxRevenusActivite)} des revenus d'activité
            de 2025, limités à {PER_PLAFOND.multiplePassMaximum} PASS, avec un plafond compris entre {euros(plancher)} et {euros(maximum)}.
            Les plafonds non utilisés sont reportables. L'impôt économisé n'est que reporté : il est dû à la sortie. Les indépendants ont des règles particulières, expliquées plus bas. Sources officielles consultées en décembre 2026. Information générale, non personnalisée ; tous nos guides sont sur la page <a href="/professions-liberales">professions libérales</a>.
          </EnBref>
          <Sommaire
            items={[
              ["cotisations", "Quelles cotisations retraite un libéral peut-il déduire ?"],
              ["plafond", "Comment se calcule le plafond de déduction du PER ?"],
              ["report", "Que devient un plafond non utilisé ?"],
              ["tmi", "Quelle économie d'impôt selon la TMI ?"],
              ["sortie", "Comment les versements déduits sont-ils imposés à la sortie ?"],
              ["limites", "Jusqu'à quel âge déduit-on, et en société ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Plafond de déduction du PER">
            Montant maximal de versements volontaires qu'un contribuable peut déduire de son revenu imposable pour une année, calculé à
            partir de ses revenus d'activité de l'année précédente et du plafond de la sécurité sociale (PASS).
          </Definition>
          <Definition terme="Taux marginal d'imposition (TMI)">
            Taux de la tranche du barème de l'impôt sur le revenu dans laquelle est imposé le dernier euro de revenu : c'est lui qui mesure
            l'impôt évité par un euro déduit.
          </Definition>

          <h2 id="cotisations">Quelles cotisations retraite un libéral peut-il déduire ?</h2>
          <Reponse>
            D'une part, les cotisations obligatoires de sa caisse (base, complémentaire, selon la profession), qui réduisent son bénéfice imposable ; leur traitement exact dépend du régime d'imposition, à confirmer avec son comptable. D'autre part, l'épargne retraite facultative, comme le PER, dans la limite d'un plafond distinct, calculé à partir du bénéfice de l'année précédente.
          </Reponse>
          <p>
            Les cotisations obligatoires varient d'une caisse à l'autre : voir{" "}
            <LienPL slug="cotisations-retraite-liberaux-regimes" />, ou le guide de votre profession, par exemple{" "}
<LienPL slug="medecins-retraite-carmf" />. Le contrat Madelin n'est plus commercialisé depuis le 1er octobre 2020 ; nous le comparons au PER dans <LienPL slug="per-madelin-liberaux" />. Les cotisations d'épargne retraite déduites
            du bénéfice entrent dans le calcul du plafond disponible de l'année suivante, selon le BOFiP.
          </p>

          <h2 id="plafond">Comment se calcule le plafond de déduction du PER d'un libéral ?</h2>
          <Reponse>
            Le plafond brut est le plus élevé de deux montants : 10 % du PASS, ou 10 % des revenus d'activité de l'année précédente,
            retenus dans la limite de 8 PASS. Pour les versements de 2026, on utilise les revenus et le PASS de 2025. Les indépendants
            ont des règles particulières sur le bénéfice retenu.
          </Reponse>
          <Tableau
            legende={`Plafond de déduction, versements de 2026 : règle générale, PASS 2025 (${euros(PER_PLAFOND.pass2025)})`}
            colonnes={["Élément", "Règle", "Montant"]}
            lignes={[
              ["Plancher", `${PER_PLAFOND.tauxPlancherPass} % du PASS de l'année précédente`, euros(plancher)],
              ["Taux sur les revenus", `${PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité de l'année précédente`, "selon les revenus"],
              ["Maximum", `${PER_PLAFOND.tauxRevenusActivite} % de ${PER_PLAFOND.multiplePassMaximum} PASS`, euros(maximum)],
            ]}
          />
          <p>
            Pour un travailleur non salarié, la doctrine fiscale (BOFiP BOI-IR-BASE-20-50-20) précise que le bénéfice de référence est le
            bénéfice imposable de l'année précédente, après déduction des cotisations visées à l'article 154 bis du CGI, et que les
            cotisations d'épargne retraite déjà déduites du bénéfice viennent en diminution du plafond disponible. Le CGI prévoit en outre,
            pour les indépendants, une composante supplémentaire de plafond sur la fraction du bénéfice comprise entre 1 et 8 PASS
            (article 154 bis, BOFiP 1098-PGP) : son taux et son assiette sont dans la notice annuelle de l'administration. Une option permet aussi de déduire certains versements du bénéfice professionnel plutôt que du revenu global. Tout cela est technique : partez du plafond indiqué sur votre avis d'impôt et faites vérifier le calcul par votre comptable. Si vous versez en fin d'année, lisez <a href="/guide/plafond-per-versement-avant-31-decembre-2026">le guide sur le plafond PER 2026</a>. Côté déclaration, le montant
            déduit se reporte dans les cases dédiées de la déclaration de revenus (la numérotation change d'une année sur l'autre, voir la
            notice) et, pour l'option « bénéfice professionnel », dans la déclaration de résultats ; suivez pas à pas
            <a href="/guide/declarer-versements-per-impots-case-6ns"> notre guide sur la case 6NS</a>.
          </p>

          <h2 id="report">Que devient un plafond non utilisé ?</h2>
          <Reponse>
            La part non utilisée est reportable. Pour les plafonds de 2024 et 2025, le report dure 3 ans ; à partir du plafond de 2026,
            il dure 5 ans. Un versement s'impute d'abord sur le plafond de l'année, puis sur les plafonds reportés, du plus ancien au plus
            récent, selon service-public.gouv.fr.
          </Reponse>
          <p>
            C'est précieux quand vos revenus varient d'une année à l'autre : ne versez rien une année faible, et utilisez le plafond resté libre l'année où votre tranche d'imposition grimpe. Les couples mariés ou pacsés peuvent, sur demande, mutualiser leur plafond (BOFiP BOI-IR-BASE-20-50-30, cité d'après le BOFiP 1124 ; lisez la version en vigueur).
          </p>

          <h2 id="tmi">Quelle économie d'impôt apporte un versement, selon la TMI ?</h2>
          <Reponse>
            Un versement déductible réduit l'impôt à hauteur de son montant multiplié par la tranche marginale d'imposition. À 30 %, 8 000 euros
            déduits économisent environ 2 400 euros d'impôt. Mais le capital sera imposé à la sortie, à une tranche qu'on ne connaît pas d'avance : vous êtes gagnant si elle est plus basse qu'aujourd'hui.
          </Reponse>
          <Tableau
            legende="Exemple fictif (décembre 2026), pas une projection ; hors prélèvements sociaux et gains"
            colonnes={["Hypothèse", "Valeur"]}
            lignes={[
              ["Revenu d'activité retenu (année précédente)", euros(C.exempleRevenuRetenu)],
              ["Plafond correspondant (10 %, entre plancher et maximum)", euros(plafondExemple)],
              ["Versement déduit", euros(C.exempleVersement)],
              [`Économie d'impôt à l'entrée (TMI ${pct(C.exempleTmi)})`, euros(economie)],
              [`Impôt sur ces versements à la sortie (TMI supposée ${pct(C.exempleTmiSortie)})`, euros(impotSortie)],
            ]}
          />
          <p>
            L'exemple suppose une TMI plus basse à la retraite ; si elle est identique ou plus haute, l'écart disparaît. Regardez aussi le contrat lui-même : des frais élevés ou de mauvais supports, qui peuvent perdre du capital, effacent vite l'avantage fiscal. Pour comparer avec d'autres placements, voir <LienPL slug="comparatif-per-assurance-vie-scpi-liberaux" />. Les tranches du barème sont{" "}
            {FISCALITE.tmiOptions.map((t) => `${t} %`).join(", ")}.
          </p>

          <h2 id="sortie">Comment les versements déduits sont-ils imposés à la sortie ?</h2>
          <Reponse>
            En capital, la part correspondant aux versements déduits est imposée au barème de l'impôt sur le revenu, sans abattement de
            10 %, et les gains subissent le prélèvement forfaitaire. En rente viagère, la sortie suit le régime des pensions. Les versements
            non déduits ressortent sans impôt, seuls les gains étant taxés.
          </Reponse>
          <Tableau
            legende="Fiscalité de sortie du PER (source : service-public.gouv.fr, fiche F34982, vérifiée le 12 octobre 2026)"
            colonnes={["Mode de sortie", "Versements déduits", "Versements non déduits"]}
            lignes={[
              ["Capital", "Versements : barème de l'IR sans abattement de 10 %. Gains : prélèvement forfaitaire", "Versements : exonérés. Gains : prélèvement forfaitaire"],
              ["Rente viagère", "Imposée comme une pension (abattement de 10 %, plafonné) ; prélèvements sociaux sur une fraction selon l'âge", "Régime des rentes viagères à titre onéreux : fraction imposable selon l'âge"],
            ]}
          />
          <p>
            Le prélèvement forfaitaire sur les gains est de {pct(Math.round((FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per) * 10) / 10)}
            {" "}({pct(FISCALITE.pfuIR)} d'impôt et {pct(FISCALITE.prelevementsSociaux.per)} de prélèvements sociaux) pour les sorties à
            compter de 2026. Sur une rente déduite, la fraction soumise aux prélèvements sociaux dépend de l'âge au premier versement :{" "}
            {C.decoteRentePs.map(([age, t]) => `${t} % ${age}`).join(", ")}. Pour le détail, voir{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a>.
          </p>

          <h2 id="limites">Jusqu'à quel âge déduit-on, et que change l'exercice en société ?</h2>
          <Reponse>
            Depuis le 1er janvier 2026, les versements faits après 70 ans restent possibles mais ne sont plus déductibles, selon
            service-public.gouv.fr. Pour un libéral exerçant en société, la déduction dépend du statut et de la nature des revenus : la
            rémunération et les dividendes ne suivent pas les mêmes règles.
          </Reponse>
          <p>
            En société, vous payer en dividendes plutôt qu'en rémunération réduit ce que vous pouvez déduire, vos cotisations et vos droits à la retraite : voir <LienPL slug="societe-exercice-selarl-sasu-retraite" />. Les plafonds changent tous les ans : revérifiez-les avant chaque versement de fin d'année.
          </p>

          <ARetenir
            points={[
              `Plafond de déduction des versements de 2026 (règle générale) : de ${euros(plancher)} à ${euros(maximum)}, calculé sur les revenus de 2025.`,
              "Les plafonds non utilisés se reportent sur 3 ans (2024 et 2025) puis 5 ans (à partir de 2026).",
              "L'impôt est reporté : le capital issu de versements déduits est imposé à la sortie, et aucun rendement n'est garanti.",
            ]}
          />
          <EncadreConformitePL />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" },
              { label: "BOFiP — BOI-IR-BASE-20-50-20, plafond de déduction des cotisations d'épargne retraite", url: "https://bofip.impots.gouv.fr/bofip/1124-PGP.html" },
              { label: "Légifrance — Code général des impôts (rechercher l'article 163 quatervicies)", url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006069577" },
            ]}
            consultees="décembre 2026"
          />
          <LiensPL
            slugs={[
              "per-madelin-liberaux",
              "cotisations-retraite-liberaux-regimes",
              "societe-exercice-selarl-sasu-retraite",
              "comparatif-per-assurance-vie-scpi-liberaux",
              "offre-bilan-retraite-professions-liberales",
              "medecins-retraite-carmf",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Faire un bilan retraite"],
              ["/guide/declarer-versements-per-impots-case-6ns", "Déclarer ses versements PER (case 6NS)"],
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
