import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { AGIRC_ARRCO as AA, ESTIMATION_PENSION_NOV2026 as EP, euros } from "../../components/hypotheses.js";
import { SAL_S05 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideCddInterimMultiEmployeurs.meta.js";

const nf = (n, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });
const somme = (t) => t.reduce((a, b) => a + b, 0);

// Seuil annuel de validation d'un trimestre : 150 h de Smic horaire (hypothèse affichée).
const seuilTrimestre = EP.heuresSmicParTrimestre * C.smicHoraire2026;
const trimestres = (salaire) => Math.min(EP.trimestresMaxParAn, Math.floor(salaire / seuilTrimestre));
const points = (salaire) => (Math.min(salaire, AA.pass2026) * AA.tauxCalculPointsT1) / 100 / AA.valeurAchatPoint2026;

export default function GuideCddInterimMultiEmployeurs() {
  const seuilAnnuel = seuilTrimestre * EP.trimestresMaxParAn;
  const a = somme(C.missionsAnneeExemple);
  const b = somme(C.contratCourtExemple);
  const d = somme(C.deuxEmployeursExemple);
  const trimChomage = Math.min(EP.trimestresMaxParAn, Math.floor(C.joursChomageExemple / C.joursChomageParTrimestre));

  const r1 = `Un CDD, une mission d'intérim ou plusieurs emplois simultanés cotisent aux mêmes régimes qu'un CDI : régime général pour la retraite de base, Agirc-Arrco pour la complémentaire. Seule la continuité diffère. Les droits se calculent sur l'ensemble des rémunérations de chaque année civile, et non contrat par contrat.`;
  const r2 = `Un trimestre est validé pour un salaire soumis à cotisations équivalant à ${EP.heuresSmicParTrimestre} heures de Smic, dans la limite de ${EP.trimestresMaxParAn} trimestres par an. Avec un Smic horaire de ${nf(C.smicHoraire2026, 2)} € en 2026, le seuil est de ${euros(seuilTrimestre)} par trimestre. Les rémunérations de tous les contrats de l'année s'additionnent.`;
  const r3 = `Chaque employeur déclare les cotisations de ses propres salariés, et les rémunérations de l'année s'additionnent pour valider les trimestres de la retraite de base. Les points Agirc-Arrco s'accumulent sur un même compte, quel que soit le nombre d'employeurs. Le relevé de carrière permet de vérifier que chaque employeur y figure.`;
  const r4 = `Le chômage indemnisé valide un trimestre par période de ${C.joursChomageParTrimestre} jours indemnisés, dans la limite de ${EP.trimestresMaxParAn} trimestres par an, et ouvre des droits à la complémentaire. Le chômage non indemnisé n'est pris en compte que dans des limites fixées par les textes. France Travail transmet les périodes indemnisées à l'Assurance retraite.`;
  const r5 = `Le relevé de carrière se consulte sur info-retraite.fr. Il liste, année par année, les trimestres et les points. Les bulletins de paie et les contrats de mission servent de justificatifs : en cas de période manquante, une demande de correction peut être adressée à l'Assurance retraite ou à l'Agirc-Arrco.`;
  const r6 = `Oui, sous conditions. Un PEE ouvert à tous les salariés ne peut exiger plus de ${C.ancienneteMaxMoisPee} mois d'ancienneté, calculée sur les contrats exécutés. Le PER individuel n'impose aucun contrat. Dans les deux cas, l'épargne est bloquée selon des règles propres et comporte un risque de perte en capital.`;

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Comment les trimestres et les points se construisent quand les contrats se succèdent ou se cumulent, ce que change le chômage et quelle épargne reste accessible."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            en CDD, en intérim ou avec plusieurs employeurs, les droits à la retraite reposent sur le total des rémunérations soumises à cotisations de chaque année : un trimestre est validé par tranche équivalant à {EP.heuresSmicParTrimestre} heures de Smic, dans la limite de {EP.trimestresMaxParAn} par an. Les périodes de chômage indemnisé comptent dans des limites précises. Le relevé de carrière permet de contrôler l'ensemble.
          </EnBref>
          <Sommaire
            items={[
              ["regimes", "Quels droits à la retraite en CDD, intérim ou multi-employeurs ?"],
              ["trimestres", "Comment les trimestres sont-ils validés ?"],
              ["multi", "Que se passe-t-il avec plusieurs employeurs ?"],
              ["chomage", "Les périodes de chômage comptent-elles ?"],
              ["releve", "Comment vérifier sa carrière ?"],
              ["epargne", "Quelle épargne reste possible malgré l'instabilité ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="CDI intérimaire">
            contrat à durée indéterminée conclu avec une entreprise de travail temporaire, qui emploie le salarié pour des missions successives ; les salaires, y compris ceux des périodes sans mission lorsqu'ils sont rémunérés, sont soumis aux cotisations de retraite.
          </Definition>

          <h2 id="regimes">Quels droits à la retraite en CDD, en intérim ou avec plusieurs employeurs ?</h2>
          <Reponse>{r1}</Reponse>
          <p>
            Le type de contrat ne crée donc pas un régime à part : il modifie la régularité des cotisations. Les principes communs sont détaillés dans <LienSal slug="regime-general-agirc-arrco-salaries" />, et la situation d'une carrière interrompue ou à temps réduit dans <LienSal slug="carriere-hachee-temps-partiel-retraite-salarie" />. Les indemnités de fin de mission ou de précarité sont des éléments de rémunération ; leur régime de cotisations se vérifie sur les bulletins de paie.
          </p>

          <h2 id="trimestres">Comment les trimestres sont-ils validés quand les contrats sont courts ?</h2>
          <Reponse>{r2}</Reponse>
          <p>
            Hypothèses : Smic horaire de {nf(C.smicHoraire2026, 2)} € brut au 1er janvier 2026, soit {euros(seuilAnnuel)} de salaire soumis à cotisations pour valider quatre trimestres. Ce raisonnement est illustratif ; les montants applicables sont ceux publiés chaque année par l'Assurance retraite.
          </p>
          <Tableau
            colonnes={["Situation de l'année (exemple)", "Salaires bruts cumulés", "Trimestres validés", "Points Agirc-Arrco"]}
            lignes={[
              [`Trois missions (${C.missionsAnneeExemple.map((x) => euros(x)).join(", ")})`, euros(a), String(trimestres(a)), nf(points(a), 1)],
              [`Deux contrats très courts (${C.contratCourtExemple.map((x) => euros(x)).join(", ")})`, euros(b), String(trimestres(b)), nf(points(b), 1)],
            ]}
            legende={`Exemples illustratifs, sans lien avec un cas réel (${C.maj}). Points calculés au taux de ${nf(AA.tauxCalculPointsT1, 1)} % sur la tranche 1 et à la valeur d'achat de ${nf(AA.valeurAchatPoint2026, 4)} € de 2026. Ce ne sont pas des projections.`}
          />
          <p>
            Un trimestre non validé une année donnée peut être rattrapé par d'autres moyens (années suivantes plus rémunérées, rachat). Voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" /> et <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">le décompte de la durée d'assurance</Link>.
          </p>

          <h2 id="multi">Que se passe-t-il avec plusieurs employeurs la même année ?</h2>
          <Reponse>{r3}</Reponse>
          <p>
            Dans l'exemple de deux employeurs ({C.deuxEmployeursExemple.map((x) => euros(x)).join(" et ")}), le total de {euros(d)} valide {trimestres(d)} trimestres, alors qu'aucun des deux salaires pris isolément n'y suffirait. Pour les salariés dont les rémunérations cumulées dépassent le plafond de la sécurité sociale ({euros(AA.pass2026)} en 2026), les règles de plafonnement des cotisations, de régularisation et de calcul des points se vérifient auprès de l'Agirc-Arrco, sans que cette page en donne le détail.
          </p>

          <h2 id="chomage">Les périodes de chômage entre deux contrats comptent-elles ?</h2>
          <Reponse>{r4}</Reponse>
          <p>
            Exemple illustratif : {C.joursChomageExemple} jours de chômage indemnisé dans l'année valident {trimChomage} trimestre{trimChomage > 1 ? "s" : ""} ({C.joursChomageExemple} jours ÷ {C.joursChomageParTrimestre} jours, arrondi à l'unité inférieure). Le chômage non indemnisé peut aussi être pris en compte, mais seulement pour certaines périodes et selon la durée et la situation de l'assuré : l'Assurance retraite en précise les conditions, qui ne sont pas chiffrées ici. Ces périodes s'ajoutent aux trimestres cotisés dans la limite de {EP.trimestresMaxParAn} par année civile. Elles se distinguent des trimestres cotisés pour certains dispositifs, comme la carrière longue : voir <LienSal slug="carriere-longue-age-depart-salaries" />.
          </p>

          <h2 id="releve">Comment vérifier que tous les contrats ont été pris en compte ?</h2>
          <Reponse>{r5}</Reponse>
          <p>
            Les erreurs les plus fréquentes dans les carrières morcelées sont les employeurs absents ou les périodes d'agence d'intérim non rattachées. Le guide <Link to="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</Link> détaille la démarche. Pour situer ensuite le niveau de pension, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="epargne">Quelle épargne reste possible malgré l'instabilité des contrats ?</h2>
          <Reponse>{r6}</Reponse>
          <ul>
            <li>
              <strong>PEE et épargne salariale :</strong> l'accès dépend de l'accord de l'entreprise. L'ancienneté exigée ne dépasse pas {C.ancienneteMaxMoisPee} mois et additionne les contrats exécutés sur la période de calcul et les douze mois précédents. En intérim, se renseigner auprès de l'agence. Voir <LienSal slug="per-collectif-epargne-salariale-retraite" />.
            </li>
            <li>
              <strong>PER individuel :</strong> versements libres, sans condition de contrat, déductibles dans la limite d'un plafond. Contreparties : blocage jusqu'à la retraite sauf cas prévus par la loi, frais, risque de perte en capital, fiscalité à la sortie. Voir <LienSal slug="per-individuel-salarie" />.
            </li>
          </ul>
          <p>
            Les revenus étant irréguliers, une épargne de précaution mobilisable à tout moment se constitue en général avant toute épargne bloquée. Pour une carrière plus stable, la comparaison avec la situation d'un salarié en CDI se lit dans <LienSal slug="non-cadres-retraite-salaries-prive" />, et un test chiffré est possible avec le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <ARetenir
            points={[
              "Le CDD, l'intérim et le multi-employeurs cotisent aux mêmes régimes qu'un CDI ; ce sont les rémunérations de l'année qui valident les trimestres.",
              "Les salaires de plusieurs employeurs s'additionnent pour valider les trimestres ; les points Agirc-Arrco se cumulent sur un seul compte.",
              "Le chômage indemnisé valide des trimestres dans des limites précises ; le relevé de carrière permet de repérer un employeur ou une période manquante.",
              "PEE (selon l'accord de l'entreprise) et PER individuel restent possibles, avec leurs blocages, frais et risques.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite : chômage et retraite", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/parcours-professionnel-retraite/chomage-retraite.html" },
              { label: "Unedic : trimestres et points de retraite", url: "https://www.unedic.org/indemnisation/fiches-thematiques/trimestres-et-points-de-retraite" },
              { label: "Agirc-Arrco : points et relevé de points", url: "https://www.agirc-arrco.fr" },
              { label: "info-retraite.fr : relevé de carrière", url: "https://www.info-retraite.fr" },
              { label: "Service-public.gouv.fr, fiche F2885 : plan d'épargne entreprise", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2885" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "carriere-hachee-temps-partiel-retraite-salarie",
              "regime-general-agirc-arrco-salaries",
              "per-individuel-salarie",
              "rachat-trimestres-annees-etudes-salaries",
              "pension-moyenne-taux-remplacement-salaries",
              "non-cadres-retraite-salaries-prive",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/verifier-releve-de-carriere-retraite", "Vérifier son relevé de carrière"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
