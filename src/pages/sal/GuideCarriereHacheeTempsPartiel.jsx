import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import {
  AGIRC_ARRCO as AA,
  ESTIMATION_PENSION_NOV2026 as EP,
  REGIME_GENERAL as RG,
  RETRAITE_PROGRESSIVE_CUMUL as RP,
  V4_RACHAT_TRIMESTRES as RT,
  euros,
} from "../../components/hypotheses.js";
import { SAL_S03 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideCarriereHacheeTempsPartiel.meta.js";

const nf = (n, d = 0) => n.toLocaleString("fr-FR", { minimumFractionDigits: d, maximumFractionDigits: d });

const seuilTrimestre = EP.heuresSmicParTrimestre * C.smicHoraire2026; // € de rémunération brute pour valider un trimestre
const seuilAnnee = seuilTrimestre * EP.trimestresMaxParAn; // € pour valider quatre trimestres
const smicTempsPlein = C.smicHoraire2026 * C.heuresAnnuellesTempsPlein;
const trimestresPour = (remuneration) => Math.min(EP.trimestresMaxParAn, Math.floor(remuneration / seuilTrimestre));

// Calcul illustratif : salaires bruts constants sous le PASS, paramètres 2026 figés.
// annees = [{ n: nombre d'années, salaire: € brut annuel, trimestres: validés par an }]
function carriere(periodes, { decote = 0 } = {}) {
  const sal25 = periodes
    .flatMap((p) => Array(p.n).fill(Math.min(p.salaire, AA.pass2026)))
    .sort((a, b) => b - a)
    .slice(0, EP.nombreMeilleuresAnnees);
  const sam = sal25.reduce((s, x) => s + x, 0) / sal25.length;
  const trimestres = periodes.reduce((s, p) => s + p.n * p.trimestres, 0);
  const taux = AA.tauxPleinRetraiteDeBase - decote * RG.decoteParTrimestre;
  const base = (taux / 100) * sam * Math.min(1, trimestres / EP.dureeReferenceTrimestres);
  const points = periodes.reduce((s, p) => s + p.n * ((p.salaire * AA.tauxCalculPointsT1) / 100 / AA.valeurAchatPoint2026) * (p.trimestres > 0 ? 1 : 0), 0);
  const compl = points * AA.valeurServicePoint;
  return { sam, trimestres, taux, base, points, compl, total: base + compl };
}

export default function GuideCarriereHacheeTempsPartiel() {
  const A = carriere([{ n: C.anneesCarriereExemple, salaire: C.salaireTempsPleinExemple, trimestres: 4 }]);
  const salTP = (C.salaireTempsPleinExemple * C.quotiteExemple) / 100;
  const B = carriere([
    { n: C.anneesCarriereExemple - C.anneesTempsPartielExemple, salaire: C.salaireTempsPleinExemple, trimestres: 4 },
    { n: C.anneesTempsPartielExemple, salaire: salTP, trimestres: trimestresPour(salTP) },
  ]);
  const trimManquants = C.anneesInterruptionExemple * EP.trimestresMaxParAn;
  const D = carriere(
    [
      { n: C.anneesCarriereExemple - C.anneesInterruptionExemple, salaire: C.salaireTempsPleinExemple, trimestres: 4 },
      { n: C.anneesInterruptionExemple, salaire: 0, trimestres: 0 },
    ],
    { decote: trimManquants }
  );
  const grille = C.quotitesTableau.map((q) => {
    const remu = (smicTempsPlein * q) / 100;
    return [`${q} %`, euros(remu), String(trimestresPour(remu))];
  });

  const r1 = `Un trimestre est validé pour ${EP.heuresSmicParTrimestre} heures de Smic de rémunération soumise à cotisations, dans la limite de ${EP.trimestresMaxParAn} trimestres par an. Le calcul porte sur le salaire de l'année, non sur la durée du travail : un temps partiel suffisamment rémunéré peut donc valider une année complète.`;
  const r2 = `Le temps partiel pèse surtout sur le niveau des salaires, donc sur le salaire annuel moyen et sur les points Agirc-Arrco, plus que sur les trimestres. Comme la pension de base retient les ${EP.nombreMeilleuresAnnees} meilleures années, des années à temps partiel peuvent ne pas compter si la carrière comporte assez d'années mieux payées.`;
  const r3 = `Les périodes sans cotisation ne valident pas de trimestre, sauf périodes assimilées : chômage indemnisé, maladie, maternité ou invalidité, sous conditions. Les trimestres manquants réduisent le prorata de la pension et, avant ${RG.ageTauxPleinAutomatique} ans, peuvent entraîner une décote de ${nf(RG.decoteParTrimestre, 2)} point par trimestre manquant.`;
  const r4 = `Les régimes alignés (régime général, salariés agricoles, artisans et commerçants) calculent ensemble une seule pension de base, versée par un seul régime. Les autres, comme la fonction publique, calculent chacun leur pension selon leurs règles. Les complémentaires restent distinctes, et les durées s'additionnent pour apprécier le taux plein.`;
  const r5 = `Trois pistes existent, chacune avec un coût : le rachat de trimestres, limité à ${RG.rachatTrimestresPlafond} trimestres pour la retraite, la surcotisation à temps plein si l'employeur l'accepte, et l'épargne individuelle (PER, assurance-vie). Aucune ne garantit un montant de pension ni un départ plus tôt.`;
  const r6 = `La retraite progressive permet de percevoir une partie de sa pension en travaillant entre ${RP.quotiteMin} et ${RP.quotiteMax} % d'un temps complet. Elle suppose ${RP.ageRetraiteProgressive} ans minimum et ${RP.trimestresRetraiteProgressive} trimestres, tous régimes confondus, avec l'accord de l'employeur. Une carrière hachée peut ne pas atteindre cette durée.`;
  const r7 = `Le relevé de carrière se consulte sur info-retraite.fr. Une période oubliée ou mal reportée se rectifie avec des justificatifs : bulletins de salaire, attestations d'employeur ou de France Travail, contrats. Mieux vaut s'y prendre plusieurs années avant le départ, le temps d'instruire le dossier.`;

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Temps partiel, interruptions, périodes dans plusieurs régimes : ce qui compte vraiment pour les trimestres, pour le calcul de la pension et pour les marges de manœuvre."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            un temps partiel valide souvent quatre trimestres par an : il suffit de {euros(seuilAnnee)} de rémunération brute en 2026 ({EP.heuresSmicParTrimestre} h de Smic par trimestre). Ce sont les années sans cotisation, les salaires plus faibles et les périodes dans plusieurs régimes qui font varier la pension. Les exemples chiffrés ci-dessous sont illustratifs.
          </EnBref>
          <Sommaire
            items={[
              ["trimestres", "Le temps partiel permet-il de valider ses trimestres ?"],
              ["montant", "Quel effet du temps partiel sur le montant de la pension ?"],
              ["interruptions", "Que deviennent les périodes d'interruption ?"],
              ["regimes", "Comment est calculée la pension avec plusieurs régimes ?"],
              ["leviers", "Quels leviers pour une carrière incomplète ?"],
              ["progressive", "La retraite progressive est-elle possible ?"],
              ["releve", "Comment vérifier et compléter sa carrière ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Carrière hachée">
            parcours professionnel interrompu ou irrégulier (périodes sans emploi, temps partiel, changements de statut ou de régime), dans lequel certaines années ne valident pas les quatre trimestres annuels ou relèvent de plusieurs régimes de retraite.
          </Definition>

          <h2 id="trimestres">Le temps partiel permet-il de valider ses trimestres ?</h2>
          <Reponse>{r1}</Reponse>
          <p>
            Avec un Smic horaire brut de {nf(C.smicHoraire2026, 2)} € en 2026, un trimestre correspond à {euros(seuilTrimestre)} de rémunération brute, et quatre trimestres à {euros(seuilAnnee)} sur l'année. Un salarié à temps plein payé au Smic perçoit environ {euros(smicTempsPlein)} brut par an. Le tableau montre l'effet de quotités décroissantes, à rémunération au Smic horaire.
          </p>
          <Tableau
            colonnes={["Quotité de travail", "Rémunération brute annuelle au Smic", "Trimestres validés dans l'année"]}
            lignes={grille}
            legende={`Calcul illustratif : Smic horaire ${nf(C.smicHoraire2026, 2)} € brut (2026), ${nf(C.heuresAnnuellesTempsPlein)} heures par an à temps plein, ${EP.heuresSmicParTrimestre} heures de Smic par trimestre, ${EP.trimestresMaxParAn} trimestres au plus par an. Une rémunération supérieure au Smic valide davantage.`}
          />
          <p>
            Les règles de durée d'assurance et d'âge d'ouverture des droits sont détaillées dans <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">le guide âge de départ, trimestres et durée d'assurance</Link>. Pour les périodes en CDD, en intérim ou chez plusieurs employeurs la même année, voir <LienSal slug="cdd-interim-multi-employeurs-retraite" />.
          </p>

          <h2 id="montant">Quel effet du temps partiel sur le montant de la pension ?</h2>
          <Reponse>{r2}</Reponse>
          <p>
            Trois carrières illustrent le mécanisme. Hypothèses : {C.anneesCarriereExemple} années ({EP.dureeReferenceTrimestres} trimestres), salaire brut de {euros(C.salaireTempsPleinExemple)} à temps complet, euros de 2026, paramètres 2026 figés, aucune revalorisation ni majoration. Dans l'exemple B, {C.anneesTempsPartielExemple} années se déroulent à {C.quotiteExemple} % d'un temps complet, soit {euros(salTP)} par an.
          </p>
          <Tableau
            colonnes={["Carrière illustrée", "Trimestres validés", "Pension de base brute", "Complémentaire brute", "Total brut annuel"]}
            lignes={[
              ["A. Temps complet pendant toute la carrière", String(A.trimestres), euros(A.base), euros(A.compl), euros(A.total)],
              [`B. dont ${C.anneesTempsPartielExemple} ans à ${C.quotiteExemple} %`, String(B.trimestres), euros(B.base), euros(B.compl), euros(B.total)],
            ]}
            legende="Exemples illustratifs, hors CSG, CRDS et impôt, hors majorations. Ce ne sont pas des projections."
          />
          <p>
            Dans l'exemple B, la pension de base reste identique à celle de l'exemple A, car les {C.anneesCarriereExemple - C.anneesTempsPartielExemple} années à temps complet suffisent à remplir les {EP.nombreMeilleuresAnnees} meilleures années retenues et les années à temps partiel valident quatre trimestres. L'écart apparaît sur la complémentaire : les points Agirc-Arrco suivent les cotisations, donc le salaire de chaque année, et la différence atteint environ {euros(A.compl - B.compl)} par an. Si le temps partiel dure plus longtemps, il entre dans les {EP.nombreMeilleuresAnnees} meilleures années et pèse aussi sur la base.
          </p>
          <p>
            Le temps partiel peut être choisi ou subi, et il s'accompagne parfois de périodes de congé parental ou d'éducation des enfants. Sur ce dernier point, voir <Link to="/guide/majoration-pension-enfants-trimestres-maternite">les majorations de pension et trimestres liés aux enfants</Link>. Pour situer les pensions moyennes, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="interruptions">Que deviennent les périodes d'interruption de carrière ?</h2>
          <Reponse>{r3}</Reponse>
          <p>
            L'exemple C reprend la carrière de l'exemple A avec {C.anneesInterruptionExemple} années sans cotisation ni période assimilée, soit {trimManquants} trimestres manquants. Hypothèse : départ avant {RG.ageTauxPleinAutomatique} ans, sans autre trimestre ni majoration. Dans ce cas, la décote porte sur le plus petit des deux nombres suivants : trimestres manquants pour la durée requise, ou trimestres manquants pour atteindre l'âge du taux plein automatique. L'exemple suppose les {trimManquants} trimestres manquants comme valeur retenue ; la situation réelle se vérifie sur le relevé de carrière.
          </p>
          <Tableau
            colonnes={["Carrière illustrée", "Trimestres validés", "Taux appliqué", "Pension de base brute", "Complémentaire brute", "Total brut annuel"]}
            lignes={[
              ["A. Carrière complète", String(A.trimestres), `${nf(A.taux)} %`, euros(A.base), euros(A.compl), euros(A.total)],
              [`C. ${C.anneesInterruptionExemple} ans sans trimestre`, String(D.trimestres), `${nf(D.taux, 1)} %`, euros(D.base), euros(D.compl), euros(D.total)],
            ]}
            legende={`Exemples illustratifs : décote de ${nf(RG.decoteParTrimestre, 2)} point par trimestre manquant, pension de base proratisée par ${EP.dureeReferenceTrimestres} trimestres, hors éventuelle minoration de la complémentaire. Ce ne sont pas des projections.`}
          />
          <p>
            Les dates, la durée requise selon la génération et les règles de décote sont précisées dans <Link to="/guide/surcote-decote-retraite">le guide surcote et décote</Link> ; les départs anticipés pour carrière longue sont traités dans <LienSal slug="carriere-longue-age-depart-salaries" />.
          </p>

          <h2 id="regimes">Comment est calculée la pension avec plusieurs régimes ?</h2>
          <Reponse>{r4}</Reponse>
          <ul>
            <li>
              <strong>Salarié du privé, salarié agricole, artisan, commerçant :</strong> régimes dits alignés. La pension de base est calculée comme si toute la carrière relevait d'un seul régime et versée par le régime dont relève le dernier emploi ou celui de rattachement.
            </li>
            <li>
              <strong>Fonction publique :</strong> pension calculée séparément selon les règles du régime concerné. Pour un parcours entre le privé et le public, voir <Link to="/guide/retraite-fonctionnaires-completer">la retraite des fonctionnaires</Link>.
            </li>
            <li>
              <strong>Indépendant ou profession libérale :</strong> retraite de base alignée pour les artisans et commerçants, régime propre pour les professions libérales (CNAVPL, caisses sectorielles) ; la complémentaire est distincte.
            </li>
            <li>
              <strong>Étranger :</strong> règlement européen de coordination ou convention bilatérale de sécurité sociale, avec une demande auprès de chaque pays concerné. Voir <Link to="/guide/retraite-frontalier-demande-pensions-plusieurs-pays">la retraite avec des pensions de plusieurs pays</Link>.
            </li>
          </ul>
          <p>
            Pour les règles propres au régime général et à l'Agirc-Arrco, voir <LienSal slug="regime-general-agirc-arrco-salaries" />. Les périodes passées dans plusieurs régimes ne se cumulent pas toujours de manière intuitive : le relevé de carrière tous régimes permet de les visualiser. Les périodes assimilées (chômage indemnisé, maladie, maternité, invalidité) obéissent à des conditions précises, détaillées sur lassuranceretraite.fr. Les exemples ci-dessus n'appliquent aucune minoration de la complémentaire Agirc-Arrco : un départ anticipé peut en entraîner une, selon les coefficients en vigueur.
          </p>

          <h2 id="leviers">Quels leviers pour une carrière incomplète ?</h2>
          <Reponse>{r5}</Reponse>
          <ul>
            <li>
              <strong>Rachat de trimestres :</strong> pour les années d'études ou incomplètes, à partir de {RT.ageMinEtudesEtIncompletes} ans, avant {RT.ageMaxRachat} ans, dans la limite de {RT.trimestresMaxParAnneeCivile} trimestres par année civile. Le coût dépend de l'âge et du revenu. Voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" /> et <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat</Link>.
            </li>
            <li>
              <strong>Surcotisation à temps plein :</strong> le salarié à temps partiel peut, avec l'accord de l'employeur, cotiser sur la base d'un temps plein. Les droits acquis augmentent, au prix d'un surcoût qui incombe en général en partie ou en totalité au salarié ; la prise en charge exacte et les conditions se vérifient auprès de l'employeur et de l'Assurance retraite.
            </li>
            <li>
              <strong>Épargne individuelle :</strong> un PER ou une assurance-vie peuvent compléter les pensions ; ils comportent des risques de perte en capital, des frais, une fiscalité de sortie et, pour le PER, un blocage jusqu'à la retraite sauf cas de déblocage anticipé. Voir <LienSal slug="per-individuel-salarie" />.
            </li>
          </ul>

          <h2 id="progressive">La retraite progressive est-elle possible avec une carrière hachée ?</h2>
          <Reponse>{r6}</Reponse>
          <p>
            Pour la démarche et les délais, voir <Link to="/guide/retraite-progressive-demarche-delais-employeur">la retraite progressive : démarche et délais auprès de l'employeur</Link>. Le choix entre retraite progressive et cumul emploi-retraite se prépare avec le <LienSal slug="calendrier-preparation-retraite-salarie" />.
          </p>

          <h2 id="releve">Comment vérifier et compléter sa carrière avant le départ ?</h2>
          <Reponse>{r7}</Reponse>
          <p>
            La procédure est décrite dans <Link to="/guide/reconstitution-de-carriere-demande-justificatifs">le guide de reconstitution de carrière</Link>. Le <LienSal slug="simulateur-retraite-salarie" /> permet de tester l'effet d'une année de plus ou de moins, à titre indicatif.
          </p>

          <ARetenir
            points={[
              "La validation d'un trimestre dépend de la rémunération annuelle (150 heures de Smic par trimestre), pas du nombre d'heures : un temps partiel valide souvent quatre trimestres.",
              "Le temps partiel pèse surtout sur le salaire de référence et sur les points Agirc-Arrco ; les années sans cotisation pèsent sur le prorata et la décote.",
              "Avec plusieurs régimes, les régimes alignés calculent ensemble la pension de base ; les autres régimes calculent chacun la leur.",
              "Rachat, surcotisation, épargne individuelle ou retraite progressive sont des options à comparer avec leurs coûts et contraintes ; aucune ne garantit un résultat.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Assurance retraite : validation des trimestres, durée d'assurance et carrière", url: "https://www.lassuranceretraite.fr" },
              { label: "info-retraite.fr : relevé de carrière tous régimes", url: "https://www.info-retraite.fr" },
              { label: "Agirc-Arrco : points et retraite complémentaire", url: "https://www.agirc-arrco.fr" },
              { label: "Service-public.gouv.fr, fiche F14043 : âge légal de départ", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "Service-public.gouv.fr, fiche F32743 : rachat de trimestres", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743" },
              { label: "Service-public.gouv.fr, fiche F12842 : retraite progressive du salarié", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F12842" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "regime-general-agirc-arrco-salaries",
              "rachat-trimestres-annees-etudes-salaries",
              "carriere-longue-age-depart-salaries",
              "cdd-interim-multi-employeurs-retraite",
              "pension-moyenne-taux-remplacement-salaries",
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
