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
        sub="Un versement sur un PER peut réduire l'impôt de l'année. Reste à savoir dans quelle limite, avec quel report possible, et ce que coûte la sortie."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Pour les versements de 2026, le plafond de déduction d'un travailleur non salarié se calcule sur son bénéfice imposable de 2025 :{" "}
            {pct(PER_PLAFOND.tauxRevenusActivite)} dans la limite de {PER_PLAFOND.multiplePassMaximum} PASS, avec un plancher de{" "}
            {euros(plancher)}, plus une fraction complémentaire de {pct(C.complementTnsPct)} entre 1 et {PER_PLAFOND.multiplePassMaximum} PASS selon le
            BOFiP. Les plafonds non utilisés sont reportables. La déduction diffère l'impôt sans l'effacer : il est dû à la sortie. Sources
            officielles consultées en {C.dateConsultation}.
          </EnBref>
          <Sommaire
            items={[
              ["cotisations", "Quelles cotisations retraite un indépendant peut-il déduire ?"],
              ["plafond", "Comment se calcule le plafond de déduction du PER d'un TNS ?"],
              ["report", "Que devient un plafond non utilisé ?"],
              ["lieu", "Déduire du bénéfice, du revenu global, ou ne pas déduire ?"],
              ["tmi", "Quelle économie d'impôt selon la TMI ?"],
              ["sortie", "Comment les versements déduits sont-ils imposés à la sortie ?"],
              ["limites", "Jusqu'à quel âge déduit-on, et selon quel statut ?"],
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

          <h2 id="cotisations">Quelles cotisations retraite un indépendant peut-il déduire ?</h2>
          <Reponse>
            Deux familles coexistent. Les cotisations obligatoires de base et complémentaire sont en principe des charges sociales qui diminuent le bénéfice
            imposable. L'épargne retraite facultative, comme le PER, suit un plafond distinct, calculé sur le bénéfice de l'année précédente, et se
            déduit du bénéfice ou du revenu global, d'après le BOFiP.
          </Reponse>
          <p>
            Le fonctionnement et les montants des cotisations obligatoires sont présentés dans <LienInd slug="regime-ssi-base-complementaire-independants" />,
            et par statut dans <LienInd slug="artisans-retraite-ssi" /> ou <LienInd slug="gerant-majoritaire-retraite-tns" />. Le contrat Madelin n'est
            plus commercialisé depuis le {PL.dateFermetureMadelin} ; la comparaison avec le PER figure dans <LienInd slug="per-madelin-tns-independants" />.
            Les cotisations d'épargne retraite déjà déduites du bénéfice entrent dans le calcul du plafond disponible : elles viennent en diminution
            du plafond, selon le BOFiP. Les contrats Madelin déjà souscrits suivent des conditions d'avantage fiscal propres, à lire sur impots.gouv.fr et dans la notice du contrat ; elles ne sont pas détaillées ici.
          </p>

          <h2 id="plafond">Comment se calcule le plafond de déduction du PER d'un travailleur non salarié ?</h2>
          <Reponse>
            Pour un non-salarié, le plafond brut est le plus élevé de deux montants : 10 % du bénéfice imposable de l'année précédente, retenu dans la
            limite de 8 PASS, ou 10 % du PASS. On en retire l'épargne retraite déjà déduite du bénéfice. Une fraction complémentaire de 15 % existe
            entre 1 et 8 PASS, selon le BOFiP.
          </Reponse>
          <Tableau
            legende={`Plafond de déduction, versements de 2026 — règle générale, PASS 2025 (${euros(PER_PLAFOND.pass2025)}) ; pour un TNS, bénéfice imposable de 2025`}
            colonnes={["Élément", "Règle", "Montant"]}
            lignes={[
              ["Plancher", `${PER_PLAFOND.tauxPlancherPass} % du PASS de l'année précédente`, euros(plancher)],
              ["Taux sur le bénéfice", `${PER_PLAFOND.tauxRevenusActivite} % du bénéfice imposable de l'année précédente`, "selon le bénéfice"],
              ["Maximum de cette part", `${PER_PLAFOND.tauxRevenusActivite} % de ${PER_PLAFOND.multiplePassMaximum} PASS`, euros(maximum)],
              ["Fraction complémentaire des non-salariés", `${C.complementTnsPct} % de la part du bénéfice comprise entre 1 et ${PER_PLAFOND.multiplePassMaximum} PASS`, "selon le bénéfice"],
            ]}
          />
          <p>
            Pour un travailleur non salarié, la doctrine fiscale (BOFiP BOI-IR-BASE-20-50-20) précise que le bénéfice de référence est le bénéfice
            imposable de l'année précédente, après déduction des cotisations visées aux articles 154 bis et 154 bis-0 A du CGI. Du plafond brut, on
            retire les cotisations d'épargne retraite versées l'année précédente et déduites du bénéfice, à l'exception de la part correspondant à la
            fraction complémentaire de {pct(C.complementTnsPct)}. Ces règles sont techniques : le plafond personnalisé figure sur l'avis d'impôt, et un
            calcul sur le cas réel reste nécessaire. Le versement de fin d'année est détaillé dans{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">le guide sur le plafond PER 2026</a>.
          </p>

          <h2 id="report">Que devient un plafond non utilisé ?</h2>
          <Reponse>
            La part de plafond non utilisée se reporte. Pour les plafonds de 2023 à 2025, le report dure {PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans ; à
            partir du plafond de 2026, il dure {PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans. Un versement s'impute d'abord sur le plafond de l'année,
            puis sur les soldes reportés, du plus ancien au plus récent, selon le BOFiP.
          </Reponse>
          <p>
            Ce mécanisme intéresse les indépendants dont le bénéfice varie d'une année à l'autre : une année de revenus modestes laisse parfois du plafond
            disponible pour une année plus favorable. Le report ne crée aucun droit à rendement et n'oblige à aucun versement. Les couples mariés ou
            pacsés soumis à imposition commune peuvent, sur demande expresse, mutualiser leurs plafonds (BOFiP BOI-IR-BASE-20-50-30).
          </p>

          <h2 id="lieu">Déduire du bénéfice, du revenu global, ou ne pas déduire ?</h2>
          <Reponse>
            Un versement volontaire peut se déduire du bénéfice imposable de l'activité (articles 154 bis et 154 bis-0 A du CGI) ou, s'il ne l'a pas
            été, du revenu net global. Le titulaire d'un PER peut aussi renoncer à toute déduction, au plus tard lors du versement, ce qui allège la
            fiscalité de sortie, d'après le BOFiP.
          </Reponse>
          <p>
            Le choix du lieu de déduction dépend du régime d'imposition de l'activité et des déclarations à remplir : il se discute avec l'expert-comptable.
            Renoncer à la déduction supprime l'avantage à l'entrée ; en contrepartie, les versements non déduits ressortent sans impôt, seuls les gains
            étant taxés. Les cotisations sociales applicables aux versements relèvent des notices de l'Urssaf et ne sont pas détaillées ici. La
            démarche de déclaration est présentée dans{" "}
            <a href="/guide/declarer-versements-per-impots-case-6ns">le guide sur la case 6NS</a>.
          </p>

          <h2 id="tmi">Quelle économie d'impôt apporte un versement, selon la TMI ?</h2>
          <Reponse>
            Un versement déductible réduit l'impôt à hauteur de son montant multiplié par la tranche marginale d'imposition. À {pct(C.exempleTmi)},{" "}
            {euros(C.exempleVersement)} déduits évitent environ {euros(economie)} d'impôt. Cette économie est un report : le capital sera imposé à la
            sortie, à une tranche inconnue aujourd'hui, et le contrat peut perdre du capital.
          </Reponse>
          <Tableau
            legende="Illustration pédagogique, pas une projection : hypothèses de profil, hors fraction complémentaire, prélèvements sociaux et gains"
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
            L'exemple suppose une TMI plus basse à la retraite ; si elle est identique ou plus haute, l'écart disparaît. La déduction ne dit rien de la
            performance du contrat, qui peut perdre du capital selon les supports, ni de ses frais. Pour comparer les enveloppes, voir{" "}
            <LienInd slug="comparatif-per-assurance-vie-scpi-independants" />. Les tranches du barème possibles sont{" "}
            {FISCALITE.tmiOptions.map((t) => `${t} %`).join(", ")}.
          </p>

          <h2 id="sortie">Comment les versements déduits sont-ils imposés à la sortie ?</h2>
          <Reponse>
            En capital, la part correspondant aux versements déduits est imposée au barème de l'impôt sur le revenu, sans abattement de 10 %, et les
            gains subissent le prélèvement forfaitaire. En rente, la sortie suit le régime des pensions. Les versements non déduits ressortent sans
            impôt, seuls les gains étant taxés, selon service-public.gouv.fr.
          </Reponse>
          <Tableau
            legende="Fiscalité de sortie du PER — source : service-public.gouv.fr, fiche F34982 (vérifiée le 12 octobre 2026)"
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

          <h2 id="limites">Jusqu'à quel âge déduit-on, et que change le statut de l'indépendant ?</h2>
          <Reponse>
            Depuis le 1er janvier 2026, les versements faits à partir de {PER_PLAFOND.ageFinDeduction} ans restent possibles mais ne sont plus
            déductibles. Selon le statut, le plafond ne repose pas sur les mêmes revenus : le bénéfice pour un non-salarié, le salaire pour un
            dirigeant assimilé salarié, d'après le CGI et le BOFiP.
          </Reponse>
          <p>
            Le gérant majoritaire de SARL ou d'EURL, l'artisan, le commerçant et le micro-entrepreneur ne sont pas dans la même situation que le
            président de SASU : les revenus retenus pour le plafond se vérifient à l'article 163 quatervicies du CGI, et le choix entre rémunération et
            dividendes modifie à la fois l'assiette, les cotisations et les droits à retraite, comme l'expose{" "}
            <LienInd slug="salaire-dividendes-retraite-dirigeant" />. Pour un professionnel libéral, voir{" "}
            <a href="/professions-liberales/deduction-fiscale-retraite-liberaux">la déduction fiscale des versements retraite d'un libéral</a>. Pour un micro-entrepreneur, l'assiette retenue pour le plafond se vérifie sur l'avis d'impôt : elle n'est pas détaillée ici. Les dividendes d'un dirigeant ne sont pas classés dans les revenus d'activité pris en compte (voir l'article 163 quatervicies, II). La
            législation évolue : les plafonds et règles se revérifient chaque année sur les sources officielles.
          </p>

          <ARetenir
            points={[
              `Versements de 2026 : plancher de ${euros(plancher)} et 10 % du bénéfice de 2025 retenu jusqu'à ${PER_PLAFOND.multiplePassMaximum} PASS, avec une fraction complémentaire de ${pct(C.complementTnsPct)} pour les non-salariés (BOFiP).`,
              `Les plafonds non utilisés se reportent ${PER_PLAFOND.reportAnneesPlafondsJusqua2025} ans (2023 à 2025) puis ${PER_PLAFOND.reportAnneesPlafondsDepuis2026} ans (à partir de 2026).`,
              "La déduction diffère l'impôt : le capital issu de versements déduits est imposé à la sortie, et aucun rendement ni capital n'est garanti.",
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
