import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import {
  AGIRC_ARRCO as AA,
  ESTIMATION_PENSION_NOV2026 as EP,
  PER_PLAFOND,
  REGIME_GENERAL as RG,
  V4_EPARGNE_SALARIALE as ES,
  V4_RACHAT_TRIMESTRES as RT,
  euros,
  pct,
} from "../../components/hypotheses.js";
import { SAL_S02 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideNonCadres.meta.js";

const nf = (n, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

// Calcul illustratif : salaire brut annuel constant sous le PASS, carrière complète, paramètres 2026 figés.
function exemple(salaire, annees = C.anneesCarriereExemple) {
  const assiette = Math.min(salaire, AA.pass2026);
  const base = (AA.tauxPleinRetraiteDeBase / 100) * assiette;
  const pointsAn = (salaire * AA.tauxCalculPointsT1) / 100 / AA.valeurAchatPoint2026;
  const points = pointsAn * annees;
  const compl = points * AA.valeurServicePoint;
  const total = base + compl;
  return { base, pointsAn, points, compl, total, taux: (total / salaire) * 100 };
}

export default function GuideNonCadres() {
  const ex = exemple(C.salaireExemple);
  const exPrime = exemple(C.salaireExemple + C.primeExempleAnnuelle);
  const grille = C.salairesGrille.map((s) => [s, exemple(s)]);
  const plancherPer = (PER_PLAFOND.tauxPlancherPass / 100) * PER_PLAFOND.pass2025;

  const r1 = `La retraite d'un salarié non-cadre du privé repose sur deux étages obligatoires : la pension de base du régime général, versée par l'Assurance retraite, et la retraite complémentaire Agirc-Arrco, calculée en points. Le statut de non-cadre ne change pas les règles ; la répartition entre les deux étages dépend de la carrière et des salaires.`;
  const r2 = `La pension de base est égale au salaire annuel moyen, calculé sur les ${EP.nombreMeilleuresAnnees} meilleures années et plafonné au PASS, multiplié par un taux (${pct(AA.tauxPleinRetraiteDeBase)} au maximum) et par le rapport entre les trimestres validés et les ${EP.dureeReferenceTrimestres} requis pour les générations concernées. Une décote peut s'appliquer si des trimestres manquent.`;
  const r3 = `Chaque année, les cotisations Agirc-Arrco deviennent des points : salaire brut multiplié par un taux de calcul de ${nf(AA.tauxCalculPointsT1, 1)} % sur la tranche 1, divisé par la valeur d'achat du point (${nf(AA.valeurAchatPoint2026, 4)} € en 2026). À la retraite, les points cumulés sont multipliés par la valeur de service du point, ${nf(AA.valeurServicePoint, 4)} € depuis le 1er novembre 2026.`;
  const r4 = `Le taux de remplacement rapporte la première pension au dernier salaire. Dans l'exemple chiffré de ce guide, il atteint environ ${nf(ex.taux)} % pour une carrière complète à salaire constant, hors prélèvements sociaux. C'est une illustration pédagogique, pas une projection : carrière, salaires et âge de départ le font varier.`;
  const r5 = `Les primes soumises à cotisations augmentent les points Agirc-Arrco de l'année. Pour la retraite de base, elles ne comptent que jusqu'au plafond de la sécurité sociale (${euros(AA.pass2026)} en 2026), et seules les ${EP.nombreMeilleuresAnnees} meilleures années sont retenues. Une prime exceptionnelle isolée pèse donc peu sur l'ensemble d'une carrière.`;
  const r6 = `Selon la situation, trois leviers existent : l'épargne salariale proposée par l'entreprise, le PER individuel, dont les versements sont déductibles dans la limite d'un plafond, et le rachat de trimestres sous conditions. Chacun a un coût, des contraintes de blocage ou de fiscalité, et aucun ne garantit un résultat.`;

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Pension de base, points Agirc-Arrco, taux de remplacement : comprendre ce que la retraite d'un salarié non-cadre du privé comprend, et ce qui peut la faire varier."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite d'un non-cadre associe la pension de base (jusqu'à {pct(AA.tauxPleinRetraiteDeBase)} du salaire annuel moyen plafonné au PASS, avec une carrière complète) et des points Agirc-Arrco valorisés à {nf(AA.valeurServicePoint, 4)} € le point depuis le 1er novembre 2026. Dans l'exemple illustratif, l'ensemble avoisine {nf(ex.taux)} % du salaire de carrière ; le résultat réel dépend de chaque parcours.
          </EnBref>
          <Sommaire
            items={[
              ["composition", "Comment se compose la retraite d'un non-cadre ?"],
              ["base", "Comment est calculée la pension de base ?"],
              ["points", "Comment fonctionnent les points Agirc-Arrco ?"],
              ["taux", "Quel taux de remplacement attendre ?"],
              ["primes", "Les primes changent-elles la pension ?"],
              ["marges", "Quelles marges de manœuvre avant le départ ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Salarié non-cadre">
            salarié du secteur privé qui ne relève pas de la catégorie des cadres de sa convention collective ; il est affilié, comme les cadres, au régime général et à l'Agirc-Arrco, régimes unifiés depuis le 1er janvier 2019.
          </Definition>

          <h2 id="composition">Comment se compose la retraite d'un non-cadre ?</h2>
          <Reponse>{r1}</Reponse>
          <p>
            Pour un salaire inférieur au plafond annuel de la sécurité sociale ({euros(AA.pass2026)} en 2026), la pension de base pèse en général davantage que la complémentaire. L'écart avec la situation d'un cadre vient surtout de la part du salaire située au-dessus du plafond, qui n'ouvre pas de droits à la retraite de base. Pour cette comparaison, voir <LienSal slug="cadres-retraite-agirc-arrco-epargne" />. La mécanique commune aux deux régimes est détaillée dans <LienSal slug="regime-general-agirc-arrco-salaries" />.
          </p>

          <h2 id="base">Comment est calculée la pension de base ?</h2>
          <Reponse>{r2}</Reponse>
          <ul>
            <li>
              <strong>Salaire annuel moyen :</strong> moyenne des {EP.nombreMeilleuresAnnees} meilleures années de salaire soumis à cotisations, chaque année étant plafonnée au PASS.
            </li>
            <li>
              <strong>Trimestres :</strong> un trimestre est validé à partir d'une rémunération équivalente à {EP.heuresSmicParTrimestre} heures de Smic, dans la limite de {EP.trimestresMaxParAn} trimestres par an.
            </li>
            <li>
              <strong>Décote :</strong> {nf(RG.decoteParTrimestre, 2)} point par trimestre manquant, dans la limite de {RG.decotePlafondTrimestres} trimestres ; le taux plein est acquis automatiquement à {RG.ageTauxPleinAutomatique} ans.
            </li>
          </ul>
          <p>
            La durée requise ({EP.dureeReferenceTrimestres} trimestres) vaut pour les générations concernées : elle varie selon l'année de naissance et la suspension partielle de la réforme de 2023 peut modifier l'âge ou la durée applicables. La fiche Service-public et le relevé Info-retraite donnent la durée exacte pour une date de naissance précise ; les valeurs de l'exemple ci-dessous sont des hypothèses d'illustration, non des garanties. Pour les règles d'âge et de durée par génération, consultez le guide <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ, trimestres et durée d'assurance</Link> et la page <Link to="/guide/surcote-decote-retraite">surcote et décote</Link>.
          </p>

          <h2 id="points">Comment fonctionnent les points Agirc-Arrco pour un non-cadre ?</h2>
          <Reponse>{r3}</Reponse>
          <p>
            Le non-cadre dont le salaire reste inférieur au plafond cotise sur la tranche 1 : la cotisation globale est de {nf(AA.tauxCotisationT1.global, 2)} % (dont {nf(AA.tauxCotisationT1.salariale, 2)} % à la charge du salarié et {nf(AA.tauxCotisationT1.patronale, 2)} % à celle de l'employeur), auxquels s'ajoutent des contributions d'équilibre qui ne donnent pas de points. Les montants applicables sont ceux de l'Agirc-Arrco et peuvent évoluer chaque année. Pour un cadre et la tranche 2, voir <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">le calcul de la complémentaire des cadres</Link>.
          </p>

          <h2 id="taux">Quel taux de remplacement attendre pour un salarié non-cadre ?</h2>
          <Reponse>{r4}</Reponse>
          <p>
            Hypothèses de l'exemple : salaire brut annuel constant de {euros(C.salaireExemple)} en euros de 2026, {C.anneesCarriereExemple} années de carrière complète ({EP.dureeReferenceTrimestres} trimestres), paramètres 2026 inchangés, aucune revalorisation, aucune majoration. Résultat : environ {euros(ex.base)} par an de pension de base, {nf(ex.points)} points cumulés ({nf(ex.pointsAn, 1)} points par an) soit environ {euros(ex.compl)} par an de complémentaire, pour un total brut d'environ {euros(ex.total)}, avant CSG, CRDS et impôt.
          </p>
          <Tableau
            colonnes={["Salaire brut annuel", "Pension de base", "Complémentaire Agirc-Arrco", "Total brut annuel", "Rapporté au salaire"]}
            lignes={grille.map(([s, e]) => [euros(s), euros(e.base), euros(e.compl), euros(e.total), `${nf(e.taux)} %`])}
            legende={`Exemples illustratifs, ${C.anneesCarriereExemple} ans de carrière à salaire constant, paramètres 2026 figés (${C.maj}). Ce ne sont pas des projections.`}
          />
          <p>
            Pour situer ces ordres de grandeur dans les statistiques officielles, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" /> et <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">la méthode d'estimation de sa pension</Link>. Le <LienSal slug="simulateur-retraite-salarie" /> permet de tester d'autres hypothèses.
          </p>

          <h2 id="primes">Les primes et le salaire de carrière changent-ils la pension ?</h2>
          <Reponse>{r5}</Reponse>
          <p>
            Avec une prime annuelle de {euros(C.primeExempleAnnuelle)} ajoutée au salaire de {euros(C.salaireExemple)} de l'exemple, tous les ans pendant {C.anneesCarriereExemple} ans, les points cumulés passent de {nf(ex.points)} à {nf(exPrime.points)} et le total brut de {euros(ex.total)} à {euros(exPrime.total)}, soit {euros(exPrime.total - ex.total)} de plus par an. Une prime versée une seule fois produit un effet bien plus faible.
          </p>
          <p>
            Les éléments qui comptent le plus sont la régularité de l'emploi (trimestres validés), le niveau des meilleures années et l'âge de départ. Les périodes de temps partiel, de chômage ou d'arrêt maladie ont des effets distincts sur les trimestres et sur les points.
          </p>

          <h2 id="marges">Quelles marges de manœuvre avant le départ ?</h2>
          <Reponse>{r6}</Reponse>
          <ul>
            <li>
              <strong>Épargne salariale :</strong> PEE ou PER collectif, lorsque l'entreprise en propose un. Les sommes du PEE sont indisponibles {ES.delaiBlocagePeeAnnees} ans en principe, sauf cas de déblocage ; les gains supportent {nf(ES.psGainsPct, 1)} % de prélèvements sociaux au taux de droit commun. Détails dans <LienSal slug="per-collectif-epargne-salariale-retraite" />.
            </li>
            <li>
              <strong>PER individuel :</strong> les versements sont déductibles du revenu imposable dans la limite d'un plafond, dont le plancher est de {euros(plancherPer)} pour les versements de 2026 ({PER_PLAFOND.tauxPlancherPass} % du PASS de l'année précédente, soit 2025, selon la règle fiscale du plafond calculé sur l'année N-1). L'économie d'impôt dépend de la tranche marginale d'imposition ; en contrepartie, l'épargne est bloquée jusqu'à la retraite, sauf cas de déblocage prévus par la loi, et sa sortie est imposée. Voir <Link to="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</Link>
            </li>
            <li>
              <strong>Rachat de trimestres :</strong> possible pour les années d'études ou les années incomplètes, dans la limite de {RG.rachatTrimestresPlafond} trimestres (versement pour la retraite) et de {RT.trimestresMaxParAnneeCivile} trimestres par année civile, à partir de {RT.ageMinEtudesEtIncompletes} ans et avant {RT.ageMaxRachat} ans. Le coût dépend de l'âge et du revenu ; voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" /> et <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat</Link>.
            </li>
          </ul>
          <p>
            Ces leviers se préparent dans le temps : le <LienSal slug="calendrier-preparation-retraite-salarie" /> les replace par tranche d'âge. À l'approche du départ, le relevé de carrière et l'estimation indicative globale sont disponibles sur le site officiel <a href="https://www.info-retraite.fr" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>.
          </p>

          <ARetenir
            points={[
              "Un non-cadre perçoit deux pensions obligatoires : la base (Assurance retraite) et la complémentaire (Agirc-Arrco, en points).",
              "La carrière (trimestres), les meilleures années de salaire et l'âge de départ pèsent plus que tout élément isolé.",
              "Les exemples chiffrés sont illustratifs ; seuls les relevés officiels donnent une estimation personnelle.",
              "Épargne salariale, PER et rachat de trimestres sont des options à comparer avec leurs coûts, blocages et fiscalité.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite : la retraite du régime général", url: "https://www.lassuranceretraite.fr" },
              { label: "Agirc-Arrco : points, valeur d'achat et de service", url: "https://www.agirc-arrco.fr" },
              { label: "info-retraite.fr : relevé de carrière et estimation indicative globale", url: "https://www.info-retraite.fr" },
              { label: "Service-public.gouv.fr, fiche F32743 : rachat de trimestres", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743" },
              { label: "Service-public.gouv.fr, fiche F31622 : déblocage de l'épargne salariale", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F31622" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "regime-general-agirc-arrco-salaries",
              "pension-moyenne-taux-remplacement-salaries",
              "per-collectif-epargne-salariale-retraite",
              "rachat-trimestres-annees-etudes-salaries",
              "calendrier-preparation-retraite-salarie",
              "simulateur-retraite-salarie",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension de retraite"],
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
