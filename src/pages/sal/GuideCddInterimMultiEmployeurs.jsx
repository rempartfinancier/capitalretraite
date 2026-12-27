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

  const r1 = `Un CDD, une mission d'intérim ou plusieurs emplois simultanés cotisent aux mêmes régimes qu'un CDI : régime général pour la retraite de base, Agirc-Arrco pour la complémentaire. Vos droits se calculent sur le total de vos salaires de l'année civile, sans regarder contrat par contrat. Une année bien remplie en missions vaut donc une année de CDI au même salaire.`;
  const r2 = `Un trimestre est validé pour un salaire soumis à cotisations équivalant à ${EP.heuresSmicParTrimestre} heures de Smic, dans la limite de ${EP.trimestresMaxParAn} trimestres par an. Avec un Smic horaire de ${nf(C.smicHoraire2026, 2)} € en 2026, le seuil est de ${euros(seuilTrimestre)} par trimestre. Les rémunérations de tous les contrats de l'année s'additionnent.`;
  const r3 = `Chaque employeur déclare les cotisations de ses propres salariés, et les rémunérations de l'année s'additionnent pour valider les trimestres de la retraite de base. Les points Agirc-Arrco s'accumulent sur un même compte, quel que soit le nombre d'employeurs. Le relevé de carrière permet de vérifier que chaque employeur y figure.`;
  const r4 = `Le chômage indemnisé valide un trimestre par période de ${C.joursChomageParTrimestre} jours indemnisés, dans la limite de ${EP.trimestresMaxParAn} trimestres par an, et ouvre des droits à la complémentaire. Le chômage non indemnisé n'est pris en compte que dans des limites fixées par les textes. France Travail transmet les périodes indemnisées à l'Assurance retraite.`;
  const r5 = `Le relevé de carrière se consulte sur info-retraite.fr. Il liste, année par année, les trimestres et les points. Les bulletins de paie et les contrats de mission servent de justificatifs : en cas de période manquante, une demande de correction peut être adressée à l'Assurance retraite ou à l'Agirc-Arrco.`;
  const r6 = `Oui, sous conditions. Un PEE ouvert à tous les salariés ne peut exiger plus de ${C.ancienneteMaxMoisPee} mois d'ancienneté, calculée sur les contrats exécutés. Le PER individuel n'impose aucun contrat. Dans les deux cas, l'épargne est bloquée selon des règles propres et comporte un risque de perte en capital.`;

  return (
    <>
      <EnTeteSal h1={meta.h1 || meta.title} sub="Enchaîner les contrats ou en cumuler plusieurs ne fait pas perdre de droits, à condition que tout soit bien déclaré. Ce qu'il faut vérifier, ce que change le chômage, et comment épargner."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            en CDD, en intérim ou avec plusieurs employeurs, les droits à la retraite reposent sur le total des rémunérations soumises à cotisations de chaque année : un trimestre est validé par tranche équivalant à {EP.heuresSmicParTrimestre} heures de Smic, dans la limite de {EP.trimestresMaxParAn} par an. Le chômage indemnisé compte aussi, dans certaines limites. Gardez tous vos bulletins de paie et vérifiez votre relevé de carrière : c'est là que des missions manquent parfois.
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
            Le calcul est expliqué dans <LienSal slug="regime-general-agirc-arrco-salaries" />. Si vous avez aussi connu des interruptions ou du temps partiel, voir <LienSal slug="carriere-hachee-temps-partiel-retraite-salarie" />. Les indemnités de fin de mission ou de précarité font partie de la rémunération ; vos bulletins de paie montrent si elles ont été soumises à cotisations.
          </p>

          <h2 id="trimestres">Comment les trimestres sont-ils validés quand les contrats sont courts ?</h2>
          <Reponse>{r2}</Reponse>
          <p>
            Avec un Smic horaire de {nf(C.smicHoraire2026, 2)} € brut au 1er janvier 2026, il faut donc {euros(seuilAnnuel)} de salaire soumis à cotisations pour valider quatre trimestres. Le seuil change chaque année avec le Smic.
          </p>
          <Tableau
            colonnes={["Situation de l'année (exemple)", "Salaires bruts cumulés", "Trimestres validés", "Points Agirc-Arrco"]}
            lignes={[
              [`Trois missions (${C.missionsAnneeExemple.map((x) => euros(x)).join(", ")})`, euros(a), String(trimestres(a)), nf(points(a), 1)],
              [`Deux contrats très courts (${C.contratCourtExemple.map((x) => euros(x)).join(", ")})`, euros(b), String(trimestres(b)), nf(points(b), 1)],
            ]}
            legende={`Exemples fictifs (${C.maj}). Points calculés au taux de ${nf(AA.tauxCalculPointsT1, 1)} % sur la tranche 1 et à la valeur d'achat de ${nf(AA.valeurAchatPoint2026, 4)} € de 2026.`}
          />
          <p>
            S'il vous manque un trimestre une année, vous pouvez parfois le racheter. Voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" /> et <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">le décompte de la durée d'assurance</Link>.
          </p>

          <h2 id="multi">Que se passe-t-il avec plusieurs employeurs la même année ?</h2>
          <Reponse>{r3}</Reponse>
          <p>
            Dans l'exemple de deux employeurs ({C.deuxEmployeursExemple.map((x) => euros(x)).join(" et ")}), le total de {euros(d)} valide {trimestres(d)} trimestres, alors qu'aucun des deux salaires pris isolément n'y suffirait. Pour les salariés dont les rémunérations cumulées dépassent le plafond de la sécurité sociale ({euros(AA.pass2026)} en 2026), les cotisations sont plafonnées et régularisées : demandez à l'Agirc-Arrco comment vos points ont été calculés.
          </p>

          <h2 id="chomage">Les périodes de chômage entre deux contrats comptent-elles ?</h2>
          <Reponse>{r4}</Reponse>
          <p>
            Par exemple, {C.joursChomageExemple} jours de chômage indemnisé dans l'année valident {trimChomage} trimestre{trimChomage > 1 ? "s" : ""} ({C.joursChomageExemple} jours ÷ {C.joursChomageParTrimestre} jours, arrondi à l'unité inférieure). Le chômage non indemnisé peut compter aussi, mais seulement pour certaines périodes : demandez à l'Assurance retraite si c'est votre cas. En tout, vous ne pouvez pas dépasser {EP.trimestresMaxParAn} trimestres par année civile. Et pour une carrière longue, ces trimestres ne valent pas des trimestres cotisés : voir <LienSal slug="carriere-longue-age-depart-salaries" />.
          </p>

          <h2 id="releve">Comment vérifier que tous les contrats ont été pris en compte ?</h2>
          <Reponse>{r5}</Reponse>
          <p>
            Dans une carrière morcelée, il manque souvent un employeur ou une période en agence d'intérim. Vérifiez chaque année, tant que vous avez les papiers : le guide <Link to="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</Link> explique comment faire. Pour estimer ensuite votre pension, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="epargne">Quelle épargne reste possible malgré l'instabilité des contrats ?</h2>
          <Reponse>{r6}</Reponse>
          <ul>
            <li>
              <strong>PEE et épargne salariale :</strong> l'accès dépend de l'accord de l'entreprise. L'ancienneté exigée ne dépasse pas {C.ancienneteMaxMoisPee} mois et additionne les contrats exécutés sur la période de calcul et les douze mois précédents. En intérim, demandez à votre agence. Voir <LienSal slug="per-collectif-epargne-salariale-retraite" />.
            </li>
            <li>
              <strong>PER individuel :</strong> versements libres, sans condition de contrat, déductibles dans la limite d'un plafond. En échange : blocage jusqu'à la retraite sauf cas prévus par la loi, frais, risque de perte en capital, fiscalité à la sortie. Voir <LienSal slug="per-individuel-salarie" />.
            </li>
          </ul>
          <p>
            Quand vos revenus sont irréguliers, mettez d'abord de côté une épargne disponible à tout moment, de quoi tenir entre deux contrats. Le PER vient après, avec de petites sommes les bons mois. Pour comparer avec un salarié en CDI, voir <LienSal slug="non-cadres-retraite-salaries-prive" />, et pour faire vos calculs, le <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <ARetenir
            points={[
              "Le CDD, l'intérim et le multi-employeurs cotisent aux mêmes régimes qu'un CDI ; ce sont les rémunérations de l'année qui valident les trimestres.",
              "Les salaires de plusieurs employeurs s'additionnent pour valider les trimestres ; les points Agirc-Arrco se cumulent sur un seul compte.",
              "Le chômage indemnisé valide des trimestres dans certaines limites. Vérifiez votre relevé chaque année et gardez vos bulletins de paie.",
              "Constituez d'abord une épargne disponible ; PEE (selon l'accord de l'entreprise) et PER viennent ensuite, avec leurs blocages, frais et risques.",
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
