import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { AGIRC_ARRCO as A, euros, pct } from "../../components/hypotheses.js";
import { SAL_S08 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideRegimeGeneralAgircArrco.meta.js";

const nb = (n, d = 2) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

export default function GuideRegimeGeneralAgircArrco() {
  // Pension de base de l'exemple : SAM × taux × (trimestres validés ÷ durée requise).
  const tauxPlein = A.tauxPleinRetraiteDeBase;
  const baseComplete = Math.round((C.exempleSalaireAnnuelMoyen * tauxPlein) / 100);
  const baseProrata = Math.round((baseComplete * C.exempleTrimestresValides) / C.dureeAssuranceTrimestres);
  // Points Agirc-Arrco de l'exemple : salaire en tranche 1 × taux de calcul ÷ valeur d'achat.
  const pointsAn = (C.exempleSalaireComplementaire * A.tauxCalculPointsT1) / 100 / A.valeurAchatPoint2026;
  const pensionParAn = pointsAn * A.valeurServicePoint;
  const pointsCarriere = Math.round(pointsAn * C.dureeCarriereAnnees);
  const pensionCarriere = Math.round(pointsCarriere * A.valeurServicePoint);

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Un salarié du privé touche deux pensions : la base, calculée sur ses meilleures années, et la complémentaire, en points. Voici comment chacune se calcule, exemples à l'appui."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite d'un salarié du privé combine la pension de base du régime général (salaire annuel moyen des {C.nombreMeilleuresAnnees} meilleures années, taux maximal de {pct(tauxPlein)}, proratisé selon la durée d'assurance) et la retraite complémentaire Agirc-Arrco, calculée en points. La valeur de service du point est de {nb(A.valeurServicePoint, 4)} € depuis le 1er novembre 2026 ({A.maj}). Votre relevé de carrière montre où vous en êtes pour les deux.
          </EnBref>
          <Sommaire
            items={[
              ["regimes", "Quels régimes versent la retraite d'un salarié du privé ?"],
              ["base", "Comment est calculée la pension de base ?"],
              ["trimestres", "Comment valider des trimestres ?"],
              ["points", "Comment fonctionnent les points Agirc-Arrco ?"],
              ["solidarite", "Que sont les coefficients de solidarité ?"],
              ["fusion", "Qu'a changé la fusion de 2019 ?"],
              ["releve", "Pourquoi vérifier son relevé de carrière ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources officielles"],
            ]}
          />

          <Definition terme="Retraite de base du régime général">
            pension versée par l'Assurance retraite, calculée sur le salaire annuel moyen des meilleures années, le taux et la durée d'assurance validée.
          </Definition>
          <Definition terme="Retraite complémentaire Agirc-Arrco">
            régime par points des salariés du privé : les cotisations achètent des points, convertis en pension par la valeur de service du point.
          </Definition>

          <h2 id="regimes">Quels régimes versent la retraite d'un salarié du privé ?</h2>
          <Reponse>
            Deux régimes obligatoires se cumulent : la retraite de base du régime général, versée par l'Assurance retraite, et la retraite complémentaire Agirc-Arrco, qui fonctionne en points. Vous demandez les deux en une seule fois, en ligne, mais chacune a son propre mode de calcul (Service-public, Assurance retraite).
          </Reponse>
          <p>
            Les règles sont les mêmes pour tous les salariés du privé : cadre, non-cadre, CDI, CDD ou temps partiel. Chez un cadre, la complémentaire pèse généralement plus lourd, car une partie du salaire dépasse le plafond de la Sécurité sociale. Pour votre cas, voir <LienSal slug="cadres-retraite-agirc-arrco-epargne" /> ou <LienSal slug="non-cadres-retraite-salaries-prive" />. Les fonctionnaires titulaires ont un autre régime, expliqué dans le guide <Link to="/guide/retraite-fonctionnaires-completer">retraite des fonctionnaires</Link>.
          </p>

          <h2 id="base">Comment est calculée la pension de base ?</h2>
          <Reponse>
            La pension de base est égale au salaire annuel moyen des {C.nombreMeilleuresAnnees} meilleures années, multiplié par le taux (50 % au maximum), puis par le rapport entre les trimestres validés et la durée requise. Les salaires pris en compte sont revalorisés et plafonnés au plafond annuel de la Sécurité sociale (Assurance retraite).
          </Reponse>
          <p>
            La durée requise est de {C.dureeAssuranceTrimestres} trimestres pour les générations les plus récentes. La loi de financement de la sécurité sociale pour 2026 a suspendu le calendrier de la réforme de 2023 : vérifiez la durée de votre génération sur votre relevé ou sur Service-public (fiche F14043). Si elle n'est pas atteinte, le taux de 50 % est réduit par une décote, sauf si vous attendez l'âge où elle disparaît. Le calcul est dans le guide <Link to="/guide/surcote-decote-retraite">surcote et décote</Link>.
          </p>
          <Tableau
            legende="Exemple fictif : salaire constant, inférieur au plafond de la Sécurité sociale, taux plein"
            colonnes={["Situation de l'exemple", "Calcul", "Pension de base annuelle brute"]}
            lignes={[
              [`Carrière complète (${C.dureeAssuranceTrimestres} trimestres)`, `${euros(C.exempleSalaireAnnuelMoyen)} × ${pct(tauxPlein)}`, euros(baseComplete)],
              [`Carrière incomplète (${C.exempleTrimestresValides} trimestres, durée requise ${C.dureeAssuranceTrimestres})`, `${euros(baseComplete)} × ${C.exempleTrimestresValides} ÷ ${C.dureeAssuranceTrimestres}`, euros(baseProrata)],
            ]}
          />
          <p>
            L'exemple ne tient compte ni de la décote, ni des trimestres pour enfants, ni de la revalorisation des salaires. Pour comparer une pension au dernier salaire, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="trimestres">Comment valider des trimestres ?</h2>
          <Reponse>
            Un trimestre est validé lorsque la rémunération soumise à cotisation atteint l'équivalent de {C.heuresSmicParTrimestre} heures de Smic, dans la limite de {C.nombreMaxTrimestresParAn} trimestres par année civile. Un temps partiel, un CDD court ou une année incomplète peuvent donc valider moins de quatre trimestres sur l'année (Assurance retraite).
          </Reponse>
          <p>
            La durée d'assurance regroupe les trimestres cotisés et certains trimestres assimilés (maladie, chômage indemnisé, maternité) ou majorés (enfants). S'il vous en manque, vous pouvez parfois en racheter : voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" />. Si vous avez commencé jeune, regardez plutôt <LienSal slug="carriere-longue-age-depart-salaries" />. Pour les prix, voir le <Link to="/guide/combien-coute-rachat-trimestres-retraite">coût du rachat de trimestres</Link>.
          </p>

          <h2 id="points">Comment fonctionnent les points Agirc-Arrco ?</h2>
          <Reponse>
            Les cotisations de l'année sont converties en points en les divisant par la valeur d'achat du point, soit {nb(A.valeurAchatPoint2026, 4)} € en 2026. À la retraite, le total de points est multiplié par la valeur de service du point, {nb(A.valeurServicePoint, 4)} € depuis le 1er novembre 2026 (Agirc-Arrco).
          </Reponse>
          <p>
            Les points acquis dépendent du salaire par tranche : la tranche 1 va jusqu'au plafond annuel de la Sécurité sociale ({euros(A.pass2026)} en 2026) et la tranche 2 de ce plafond à {A.multiplePassTranche2} fois ce plafond. Le taux de calcul des points est de {pct(A.tauxCalculPointsT1)} en tranche 1 et de {pct(A.tauxCalculPointsT2)} en tranche 2 ; les cotisations prélevées sont supérieures (taux d'appel de {A.tauxAppel} %), car une part finance l'équilibre du régime sans créer de points. La valeur de service précédente était de {nb(A.valeurServicePointPrecedente, 4)} € ; la revalorisation de novembre 2026 est de {pct(A.tauxRevalorisationNovembre2026)}. Les partenaires sociaux fixent ces valeurs chaque année.
          </p>
          <Tableau
            legende="Exemple fictif : salaire constant en euros de 2026, entièrement en tranche 1, paramètres 2026 maintenus"
            colonnes={["Étape", "Calcul", "Résultat"]}
            lignes={[
              ["Points acquis en une année", `${euros(C.exempleSalaireComplementaire)} × ${pct(A.tauxCalculPointsT1)} ÷ ${nb(A.valeurAchatPoint2026, 4)} €`, `${nb(pointsAn, 1)} points`],
              ["Pension annuelle correspondante", `${nb(pointsAn, 1)} points × ${nb(A.valeurServicePoint, 4)} €`, euros(Math.round(pensionParAn))],
              [`Cumul sur ${C.dureeCarriereAnnees} ans (hypothèse)`, `${nb(pointsAn, 1)} points × ${C.dureeCarriereAnnees} ans, ${nb(A.valeurServicePoint, 4)} € le point`, `${pointsCarriere.toLocaleString("fr-FR")} points, soit ${euros(pensionCarriere)} par an`],
            ]}
          />
          <p>
            Dans la réalité, la valeur du point et votre salaire changeront. L'exemple laisse aussi de côté les majorations pour enfants ({pct(A.majorationTroisEnfants)} pour trois enfants ou plus, selon les règles de la fiche officielle) et les minorations en cas de départ anticipé. Vous pouvez demander la complémentaire dès {A.ageMinimumAnticipation} ans, avec une minoration définitive ; la pension est versée sans minoration à {A.ageSansMinoration} ans quelle que soit la durée d'assurance.
          </p>

          <h2 id="solidarite">Que sont les coefficients de solidarité de l'Agirc-Arrco ?</h2>
          <Reponse>
            Le coefficient de solidarité est une minoration temporaire de {pct(C.coefficientSolidariteMinoration)} de la retraite complémentaire, appliquée pendant {C.coefficientSolidariteDureeAnnees} ans à ceux qui partent dès le taux plein, sauf exonération. Un coefficient majorant de {C.coefficientMajorant.join(", ")} % existe pour un report d'un, deux ou trois ans (Agirc-Arrco).
          </Reponse>
          <p>
            Le but est de vous inciter à travailler un an de plus après le taux plein. Certains retraités en sont exonérés, notamment selon le taux de CSG appliqué à leur pension. Ces taux et durées ont été relevés en décembre 2026 : vérifiez sur le site de l'Agirc-Arrco si vous êtes concerné avant de fixer votre date de départ.
          </p>

          <h2 id="fusion">Qu'a changé la fusion de l'Agirc et de l'Arrco en {C.fusionAgircArrco} ?</h2>
          <Reponse>
            Depuis le 1er janvier {C.fusionAgircArrco}, l'Agirc (cadres) et l'Arrco (tous salariés) forment un régime unique, l'Agirc-Arrco, avec deux tranches de salaire et une seule valeur du point. Les points déjà acquis ont été convertis ; les points de tranche C acquis avant {C.anneeTrancheCAvant} conservent des règles propres (Agirc-Arrco).
          </Reponse>
          <p>
            Cadres et non-cadres ont donc la même valeur de point et les mêmes règles de calcul. Il reste des différences de cotisation, comme l'Apec des cadres : voir le guide <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco des cadres</Link>.
          </p>

          <h2 id="releve">Pourquoi vérifier son relevé de carrière ?</h2>
          <Reponse>
            La pension est calculée à partir des salaires et des trimestres inscrits à votre compte : une année manquante ou un salaire mal reporté peut réduire la retraite de base. Le relevé de carrière, consultable sur info-retraite.fr, permet de repérer l'erreur et de la faire corriger avec des justificatifs (Assurance retraite).
          </Reponse>
          <p>
            Comparez-le à vos bulletins de paie, année par année : le guide <Link to="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</Link> explique comment faire. Pour tester des scénarios, utilisez le <Link to="/simulateur-retraite">simulateur retraite</Link> ou le <LienSal slug="simulateur-retraite-salarie">simulateur de retraite des salariés</LienSal>. Pour en parler avec un conseiller, prenez rendez-vous pour un <Link to="/bilan-retraite">bilan retraite</Link>. Tous nos guides pour les salariés sont sur la page <Link to="/salaries">retraite des salariés</Link>.
          </p>

          <ARetenir
            points={[
              `Deux étages : retraite de base (${C.nombreMeilleuresAnnees} meilleures années, taux jusqu'à ${pct(tauxPlein)}) et complémentaire Agirc-Arrco en points.`,
              `Valeur de service du point : ${nb(A.valeurServicePoint, 4)} € depuis le 1er novembre 2026 ; valeur d'achat : ${nb(A.valeurAchatPoint2026, 4)} € en 2026. Ces valeurs changent chaque année.`,
              "Partir dès le taux plein peut réduire votre complémentaire pendant quelques années : vérifiez si vous êtes exonéré.",
              "Vérifiez votre relevé de carrière tôt, pendant que vous avez encore les justificatifs.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite — calcul de la retraite de base", url: "https://www.lassuranceretraite.fr" },
              { label: "Agirc-Arrco — valeur du point et coefficients de solidarité", url: "https://www.agirc-arrco.fr" },
              { label: "Service-public — retraite complémentaire des salariés du privé (fiche F15396)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15396" },
              { label: "Service-public — âge légal de départ (fiche F14043)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Info-retraite — relevé de carrière", url: "https://www.info-retraite.fr" },
            ]}
            consultees={C.consultees}
          />
          <LiensSal
            slugs={["pension-moyenne-taux-remplacement-salaries", "cadres-retraite-agirc-arrco-epargne", "non-cadres-retraite-salaries-prive", "carriere-longue-age-depart-salaries", "rachat-trimestres-annees-etudes-salaries", "simulateur-retraite-salarie"]}
            autres={[
              ["/guide/verifier-releve-de-carriere-retraite", "Vérifier son relevé de carrière"],
              ["/guide/surcote-decote-retraite", "Surcote et décote"],
              ["/simulateur-retraite", "Simulateur retraite"],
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
