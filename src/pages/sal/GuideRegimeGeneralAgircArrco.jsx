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
        sub="Deux étages se cumulent pour un salarié du privé : une pension de base calculée sur les meilleures années, et des points de retraite complémentaire. Voici la mécanique commune, sans promesse de montant."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite d'un salarié du privé combine la pension de base du régime général (salaire annuel moyen des {C.nombreMeilleuresAnnees} meilleures années, taux maximal de {pct(tauxPlein)}, proratisé selon la durée d'assurance) et la retraite complémentaire Agirc-Arrco, calculée en points. La valeur de service du point est de {nb(A.valeurServicePoint, 4)} € depuis le 1er novembre 2026 ({A.maj}). Le montant dépend de la carrière, pas d'une règle unique.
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
            Deux régimes obligatoires se cumulent : la retraite de base du régime général, versée par l'Assurance retraite, et la retraite complémentaire Agirc-Arrco, qui fonctionne en points. Les deux se demandent en une seule démarche en ligne, mais se calculent selon des règles distinctes décrites ci-dessous (Service-public, Assurance retraite).
          </Reponse>
          <p>
            Ce socle est commun à tous les salariés du privé, quelle que soit la situation : cadre, non-cadre, CDI, CDD ou temps partiel. Ce qui change est le poids relatif de chaque étage : pour un cadre, la part de la complémentaire est généralement plus importante, car une partie du salaire dépasse le plafond de la Sécurité sociale. Les situations sont détaillées dans <LienSal slug="cadres-retraite-agirc-arrco-epargne" /> et <LienSal slug="non-cadres-retraite-salaries-prive" />. Les agents titulaires de la fonction publique relèvent d'un régime distinct, présenté dans le guide <Link to="/guide/retraite-fonctionnaires-completer">retraite des fonctionnaires</Link>.
          </p>

          <h2 id="base">Comment est calculée la pension de base ?</h2>
          <Reponse>
            La pension de base est égale au salaire annuel moyen des {C.nombreMeilleuresAnnees} meilleures années, multiplié par le taux (50 % au maximum), puis par le rapport entre les trimestres validés et la durée requise. Les salaires pris en compte sont revalorisés et plafonnés au plafond annuel de la Sécurité sociale (Assurance retraite).
          </Reponse>
          <p>
            Trois paramètres se combinent : le salaire annuel moyen, le taux (50 % si le taux plein est acquis, minoré sinon) et le coefficient de proratisation (trimestres validés ÷ durée d'assurance requise, soit {C.dureeAssuranceTrimestres} trimestres pour les générations les plus récentes selon les textes en vigueur ; la durée applicable à chaque génération figure sur le relevé ; le calendrier de la réforme de 2023 a été suspendu par la loi de financement de la sécurité sociale pour 2026, ce qui impose de vérifier la durée de sa génération sur Service-public, fiche F14043). Le seuil de validation de {C.heuresSmicParTrimestre} heures de Smic et le plafond de {C.nombreMaxTrimestresParAn} trimestres par an sont ceux publiés par l'Assurance retraite ; ils se reconfirment sur lassuranceretraite.fr. Le taux plein s'obtient avec la durée requise ou, à défaut, à un âge d'annulation de la décote ; le détail de la surcote et de la décote est traité dans le guide <Link to="/guide/surcote-decote-retraite">surcote et décote</Link>.
          </p>
          <Tableau
            legende="Exemple illustratif, hypothèses affichées (salaire constant, inférieur au plafond de la Sécurité sociale, taux plein)"
            colonnes={["Situation de l'exemple", "Calcul", "Pension de base annuelle brute"]}
            lignes={[
              [`Carrière complète (${C.dureeAssuranceTrimestres} trimestres)`, `${euros(C.exempleSalaireAnnuelMoyen)} × ${pct(tauxPlein)}`, euros(baseComplete)],
              [`Carrière incomplète (${C.exempleTrimestresValides} trimestres, durée requise ${C.dureeAssuranceTrimestres})`, `${euros(baseComplete)} × ${C.exempleTrimestresValides} ÷ ${C.dureeAssuranceTrimestres}`, euros(baseProrata)],
            ]}
          />
          <p>
            Cet exemple est un composite pédagogique : il ignore la décote éventuelle, les majorations de durée pour enfants et la revalorisation des salaires. Il ne constitue ni une projection ni une estimation de pension. Pour situer un taux de remplacement, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="trimestres">Comment valider des trimestres ?</h2>
          <Reponse>
            Un trimestre est validé lorsque la rémunération soumise à cotisation atteint l'équivalent de {C.heuresSmicParTrimestre} heures de Smic, dans la limite de {C.nombreMaxTrimestresParAn} trimestres par année civile. Un temps partiel, un CDD court ou une année incomplète peuvent donc valider moins de quatre trimestres sur l'année (Assurance retraite).
          </Reponse>
          <p>
            La durée d'assurance regroupe les trimestres cotisés et certains trimestres assimilés (maladie, chômage indemnisé, maternité) ou majorés (enfants). Les trimestres manquants peuvent, sous conditions, être complétés : voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" /> pour le rachat d'années d'études, et <LienSal slug="carriere-longue-age-depart-salaries" /> pour les départs anticipés pour carrière longue. Le coût d'un rachat est présenté dans le guide général <Link to="/guide/combien-coute-rachat-trimestres-retraite">coût du rachat de trimestres</Link>.
          </p>

          <h2 id="points">Comment fonctionnent les points Agirc-Arrco ?</h2>
          <Reponse>
            Les cotisations de l'année sont converties en points en les divisant par la valeur d'achat du point, soit {nb(A.valeurAchatPoint2026, 4)} € en 2026. À la retraite, le total de points est multiplié par la valeur de service du point, {nb(A.valeurServicePoint, 4)} € depuis le 1er novembre 2026 (Agirc-Arrco).
          </Reponse>
          <p>
            Les points acquis dépendent du salaire par tranche : la tranche 1 va jusqu'au plafond annuel de la Sécurité sociale ({euros(A.pass2026)} en 2026) et la tranche 2 de ce plafond à {A.multiplePassTranche2} fois ce plafond. Le taux de calcul des points est de {pct(A.tauxCalculPointsT1)} en tranche 1 et de {pct(A.tauxCalculPointsT2)} en tranche 2 ; les cotisations prélevées sont supérieures (taux d'appel de {A.tauxAppel} %), car une part finance l'équilibre du régime sans créer de points. La valeur de service précédente était de {nb(A.valeurServicePointPrecedente, 4)} € ; la revalorisation de novembre 2026 est de {pct(A.tauxRevalorisationNovembre2026)}. Ces valeurs sont décidées chaque année par les partenaires sociaux et ne préjugent pas des valeurs futures.
          </p>
          <Tableau
            legende="Exemple illustratif, hypothèses affichées (salaire constant en euros de 2026, entièrement en tranche 1, paramètres 2026 maintenus)"
            colonnes={["Étape", "Calcul", "Résultat"]}
            lignes={[
              ["Points acquis en une année", `${euros(C.exempleSalaireComplementaire)} × ${pct(A.tauxCalculPointsT1)} ÷ ${nb(A.valeurAchatPoint2026, 4)} €`, `${nb(pointsAn, 1)} points`],
              ["Pension annuelle correspondante", `${nb(pointsAn, 1)} points × ${nb(A.valeurServicePoint, 4)} €`, euros(Math.round(pensionParAn))],
              [`Cumul sur ${C.dureeCarriereAnnees} ans (hypothèse)`, `${nb(pointsAn, 1)} points × ${C.dureeCarriereAnnees} ans, ${nb(A.valeurServicePoint, 4)} € le point`, `${pointsCarriere.toLocaleString("fr-FR")} points, soit ${euros(pensionCarriere)} par an`],
            ]}
          />
          <p>
            Cet exemple n'est pas une projection : la valeur d'achat et la valeur de service évoluent chaque année, et les salaires aussi. Les majorations pour enfants ({pct(A.majorationTroisEnfants)} pour trois enfants ou plus, selon les règles de la fiche officielle) et les minorations d'anticipation ne sont pas intégrées. L'âge minimal de liquidation de la complémentaire est de {A.ageMinimumAnticipation} ans, avec une minoration définitive ; la pension est versée sans minoration à {A.ageSansMinoration} ans quelle que soit la durée d'assurance.
          </p>

          <h2 id="solidarite">Que sont les coefficients de solidarité de l'Agirc-Arrco ?</h2>
          <Reponse>
            Le coefficient de solidarité est une minoration temporaire de {pct(C.coefficientSolidariteMinoration)} de la retraite complémentaire, appliquée pendant {C.coefficientSolidariteDureeAnnees} ans à ceux qui partent dès le taux plein, sauf exonération. Un coefficient majorant de {C.coefficientMajorant.join(", ")} % existe pour un report d'un, deux ou trois ans (Agirc-Arrco).
          </Reponse>
          <p>
            Ce dispositif incite à prolonger l'activité d'une année après la date du taux plein, sans s'imposer à tous : certaines situations en sont exonérées, selon la fiche de l'Agirc-Arrco, notamment selon le taux de CSG applicable à la pension. Les taux et durées indiqués ci-dessus sont ceux relevés en décembre 2026 ; les règles, les exonérations et leur éventuelle évolution sont à lire directement sur le site de l'institution avant toute décision de date de départ.
          </p>

          <h2 id="fusion">Qu'a changé la fusion de l'Agirc et de l'Arrco en {C.fusionAgircArrco} ?</h2>
          <Reponse>
            Depuis le 1er janvier {C.fusionAgircArrco}, l'Agirc (cadres) et l'Arrco (tous salariés) forment un régime unique, l'Agirc-Arrco, avec deux tranches de salaire et une seule valeur du point. Les points déjà acquis ont été convertis ; les points de tranche C acquis avant {C.anneeTrancheCAvant} conservent des règles propres (Agirc-Arrco).
          </Reponse>
          <p>
            Pour un cadre, la fusion n'a pas supprimé la distinction de situation, mais a unifié la mécanique : mêmes valeurs du point, mêmes règles de liquidation. Les cotisations par tranche, la contribution d'équilibre général et l'Apec des cadres sont détaillées dans le guide <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">retraite complémentaire Agirc-Arrco des cadres</Link>.
          </p>

          <h2 id="releve">Pourquoi vérifier son relevé de carrière ?</h2>
          <Reponse>
            La pension est calculée à partir des salaires et des trimestres inscrits à votre compte : une année manquante ou un salaire mal reporté peut réduire la retraite de base. Le relevé de carrière, consultable sur info-retraite.fr, permet de repérer l'erreur et de la faire corriger avec des justificatifs (Assurance retraite).
          </Reponse>
          <p>
            Le relevé reprend, année par année, les salaires reportés, les trimestres validés et les points de retraite complémentaire. La méthode pour le contrôler est expliquée dans le guide <Link to="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</Link>. Pour tester un scénario, un <Link to="/simulateur-retraite">simulateur retraite</Link> illustratif est disponible sur ce site, et <LienSal slug="simulateur-retraite-salarie" /> présente celui du salarié. Pour une lecture personnalisée de ses contrats et de sa carrière, un <Link to="/bilan-retraite">bilan retraite</Link> peut compléter ces repères ; l'ensemble des contenus dédiés est regroupé sur le <Link to="/salaries">hub salariés</Link>.
          </p>

          <ARetenir
            points={[
              `Deux étages : retraite de base (${C.nombreMeilleuresAnnees} meilleures années, taux jusqu'à ${pct(tauxPlein)}) et complémentaire Agirc-Arrco en points.`,
              `Valeur de service du point : ${nb(A.valeurServicePoint, 4)} € depuis le 1er novembre 2026 ; valeur d'achat : ${nb(A.valeurAchatPoint2026, 4)} € en 2026. Ces valeurs changent chaque année.`,
              "Les exemples chiffrés sont illustratifs : la pension réelle dépend de la carrière, des salaires et de la date de départ.",
              "Le relevé de carrière se contrôle avant la demande de retraite, pendant que les justificatifs existent encore.",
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
