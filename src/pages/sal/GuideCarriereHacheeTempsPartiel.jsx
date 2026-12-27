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

  const r1 = `Un trimestre est validé pour ${EP.heuresSmicParTrimestre} heures de Smic de rémunération soumise à cotisations, dans la limite de ${EP.trimestresMaxParAn} trimestres par an. C'est le salaire de l'année qui compte, quel que soit le nombre d'heures travaillées. Un temps partiel suffisamment rémunéré peut donc valider une année complète.`;
  const r2 = `Le temps partiel touche peu les trimestres et beaucoup les points Agirc-Arrco, qui suivent le salaire. Pour la pension de base, seules comptent les ${EP.nombreMeilleuresAnnees} meilleures années : quelques années à temps partiel peuvent passer inaperçues si le reste de la carrière est mieux payé. Au-delà, elles tirent la moyenne vers le bas.`;
  const r3 = `Une année sans cotisation ne valide rien, sauf période assimilée : chômage indemnisé, maladie, maternité ou invalidité, sous conditions. Elle pénalise deux fois. Les trimestres manquants réduisent le prorata de la pension et, avant ${RG.ageTauxPleinAutomatique} ans, peuvent entraîner une décote de ${nf(RG.decoteParTrimestre, 2)} point par trimestre manquant.`;
  const r4 = `Les régimes alignés (régime général, salariés agricoles, artisans et commerçants) calculent ensemble une seule pension de base, versée par un seul régime. Les autres, comme la fonction publique, calculent chacun la leur. Les complémentaires restent distinctes. Toutes les durées s'additionnent en revanche pour savoir si vous avez le taux plein.`;
  const r5 = `Une partie seulement. Le rachat de trimestres est limité à ${RG.rachatTrimestresPlafond} trimestres pour la retraite. La surcotisation à temps plein demande l'accord de l'employeur et s'organise pendant le temps partiel. L'épargne individuelle (PER, assurance-vie) ne répare pas la pension, elle s'y ajoute. Aucune de ces options ne garantit un départ plus tôt.`;
  const r6 = `La retraite progressive permet de percevoir une partie de sa pension en travaillant entre ${RP.quotiteMin} et ${RP.quotiteMax} % d'un temps complet. Elle suppose ${RP.ageRetraiteProgressive} ans minimum et ${RP.trimestresRetraiteProgressive} trimestres, tous régimes confondus, avec l'accord de l'employeur. C'est souvent la durée qui bloque une carrière hachée.`;
  const r7 = `Votre relevé de carrière est sur info-retraite.fr. Dans un parcours morcelé, lisez-le ligne à ligne. Une période oubliée se rectifie avec des bulletins de salaire, des contrats, des attestations d'employeur ou de France Travail. Faites-le plusieurs années avant le départ : la caisse a besoin de temps pour instruire, et vous pour retrouver les papiers.`;

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Un mi-temps pendant dix ans, trois années sans emploi, un passage par la fonction publique : l'effet sur la pension n'est pas du tout le même. Trois carrières chiffrées pour comparer."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            le temps partiel coûte rarement des trimestres. En 2026, {euros(seuilAnnee)} de rémunération brute suffisent pour en valider quatre ({EP.heuresSmicParTrimestre} h de Smic chacun). Il réduit surtout les points de complémentaire. Les années sans aucune cotisation font plus de dégâts, car elles touchent à la fois la durée d'assurance et le taux de la pension.
          </EnBref>
          <Sommaire
            items={[
              ["trimestres", "Temps partiel : combien de trimestres ?"],
              ["montant", "Dix ans à mi-temps : l'effet sur la pension"],
              ["interruptions", "Les années sans emploi"],
              ["regimes", "Quand on a cotisé dans plusieurs régimes"],
              ["leviers", "Rachat, surcotisation, épargne : que peut-on rattraper ?"],
              ["progressive", "La retraite progressive reste-t-elle accessible ?"],
              ["releve", "Faire corriger son relevé"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Carrière hachée">
            parcours interrompu ou irrégulier (périodes sans emploi, temps partiel, changements de statut), où certaines années ne valident pas leurs quatre trimestres ou relèvent d'un autre régime de retraite.
          </Definition>

          <h2 id="trimestres">Temps partiel : combien de trimestres ?</h2>
          <Reponse>{r1}</Reponse>
          <p>
            Avec un Smic horaire brut de {nf(C.smicHoraire2026, 2)} € en 2026, un trimestre correspond à {euros(seuilTrimestre)} de rémunération brute, et quatre trimestres à {euros(seuilAnnee)} sur l'année. Un salarié à temps plein payé au Smic perçoit environ {euros(smicTempsPlein)} brut par an. Même à mi-temps au Smic, l'année est donc complète. Les trimestres commencent à manquer en dessous.
          </p>
          <Tableau
            colonnes={["Quotité de travail", "Rémunération brute annuelle au Smic", "Trimestres validés dans l'année"]}
            lignes={grille}
            legende={`Calcul illustratif : Smic horaire ${nf(C.smicHoraire2026, 2)} € brut (2026), ${nf(C.heuresAnnuellesTempsPlein)} heures par an à temps plein, ${EP.heuresSmicParTrimestre} heures de Smic par trimestre, ${EP.trimestresMaxParAn} trimestres au plus par an. Une rémunération supérieure au Smic valide davantage.`}
          />
          <p>
            Le nombre total de trimestres à réunir est donné dans <Link to="/guide/age-de-depart-retraite-trimestres-duree-assurance">le guide âge de départ, trimestres et durée d'assurance</Link>. Si vous avez enchaîné les CDD ou les missions, ou travaillé pour plusieurs employeurs la même année, lisez plutôt <LienSal slug="cdd-interim-multi-employeurs-retraite" />.
          </p>

          <h2 id="montant">Dix ans à mi-temps : l'effet sur la pension</h2>
          <Reponse>{r2}</Reponse>
          <p>
            Comparons trois carrières fictives, notées A, B et C. Toutes partent de {C.anneesCarriereExemple} années ({EP.dureeReferenceTrimestres} trimestres), salaire brut de {euros(C.salaireTempsPleinExemple)} à temps complet, euros de 2026, paramètres 2026 figés, aucune revalorisation ni majoration. Dans l'exemple B, {C.anneesTempsPartielExemple} années se déroulent à {C.quotiteExemple} % d'un temps complet, soit {euros(salTP)} par an.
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
            La pension de base ne bouge pas d'un euro. Les {C.anneesCarriereExemple - C.anneesTempsPartielExemple} années à temps complet suffisent à remplir les {EP.nombreMeilleuresAnnees} meilleures années retenues et les années à temps partiel valident quatre trimestres chacune. La perte est sur la complémentaire : les points Agirc-Arrco suivent le salaire de chaque année, et il manque environ {euros(A.compl - B.compl)} par an. Si le temps partiel dure plus longtemps, il entre dans les {EP.nombreMeilleuresAnnees} meilleures années et pèse aussi sur la base.
          </p>
          <p>
            Si vous avez réduit votre temps de travail pour élever vos enfants, une partie se compense : voyez <Link to="/guide/majoration-pension-enfants-trimestres-maternite">les majorations de pension et trimestres liés aux enfants</Link>. Les moyennes officielles, où le temps partiel explique une part de l'écart entre femmes et hommes, sont dans <LienSal slug="pension-moyenne-taux-remplacement-salaries" />.
          </p>

          <h2 id="interruptions">Les années sans emploi</h2>
          <Reponse>{r3}</Reponse>
          <p>
            L'exemple C reprend la carrière A avec {C.anneesInterruptionExemple} années sans cotisation ni période assimilée, soit {trimManquants} trimestres manquants, et un départ avant {RG.ageTauxPleinAutomatique} ans, sans autre trimestre ni majoration. La caisse compare alors deux nombres : les trimestres qui manquent pour la durée requise et ceux qui séparent du taux plein automatique. Elle applique la décote sur le plus petit des deux. Nous avons retenu ici les {trimManquants} trimestres manquants ; quelqu'un qui part plus près de {RG.ageTauxPleinAutomatique} ans peut en avoir moins.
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
            Attendre peut donc suffire à effacer la décote, comme l'explique <Link to="/guide/surcote-decote-retraite">le guide surcote et décote</Link>. Si vous avez commencé à travailler très jeune, regardez aussi <LienSal slug="carriere-longue-age-depart-salaries" />, même avec des trous dans la carrière.
          </p>

          <h2 id="regimes">Quand on a cotisé dans plusieurs régimes</h2>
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
            Le relevé de carrière tous régimes montre d'un coup d'œil où sont vos trimestres. Pour la part du privé, le calcul est détaillé dans <LienSal slug="regime-general-agirc-arrco-salaries" />. Les conditions des périodes assimilées (chômage indemnisé, maladie, maternité, invalidité) sont sur lassuranceretraite.fr. Une limite de nos exemples : ils n'appliquent aucune minoration de la complémentaire Agirc-Arrco : un départ anticipé peut en entraîner une, selon les coefficients en vigueur.
          </p>

          <h2 id="leviers">Rachat, surcotisation, épargne : que peut-on rattraper ?</h2>
          <Reponse>{r5}</Reponse>
          <ul>
            <li>
              <strong>Rachat de trimestres :</strong> pour les années d'études ou incomplètes, à partir de {RT.ageMinEtudesEtIncompletes} ans, avant {RT.ageMaxRachat} ans, dans la limite de {RT.trimestresMaxParAnneeCivile} trimestres par année civile. Le coût dépend de l'âge et du revenu. Voir <LienSal slug="rachat-trimestres-annees-etudes-salaries" /> et <Link to="/guide/combien-coute-rachat-trimestres-retraite">le coût d'un rachat</Link>.
            </li>
            <li>
              <strong>Surcotisation à temps plein :</strong> le salarié à temps partiel peut, avec l'accord de l'employeur, cotiser sur la base d'un temps plein. Les droits augmentent, avec un surcoût en général supporté en partie ou en totalité par le salarié. Demandez à l'employeur ce qu'il prend à sa charge avant de signer l'avenant, et les conditions à l'Assurance retraite.
            </li>
            <li>
              <strong>Épargne individuelle :</strong> un PER ou une assurance-vie complètent la pension, avec des frais, une fiscalité de sortie et un risque de perte en capital. Le PER est en plus bloqué jusqu'à la retraite, sauf cas de déblocage anticipé : gênant quand les revenus sont irréguliers. Voir <LienSal slug="per-individuel-salarie" />.
            </li>
          </ul>

          <h2 id="progressive">La retraite progressive reste-t-elle accessible ?</h2>
          <Reponse>{r6}</Reponse>
          <p>
            Si vous travaillez déjà à temps partiel, vous remplissez peut-être une partie des conditions sans rien changer à votre contrat. Les étapes et les délais sont dans <Link to="/guide/retraite-progressive-demarche-delais-employeur">la retraite progressive : démarche et délais auprès de l'employeur</Link>. Pour savoir à quel âge s'en occuper, voyez <LienSal slug="calendrier-preparation-retraite-salarie" />.
          </p>

          <h2 id="releve">Faire corriger son relevé</h2>
          <Reponse>{r7}</Reponse>
          <p>
            La procédure est décrite dans <Link to="/guide/reconstitution-de-carriere-demande-justificatifs">le guide de reconstitution de carrière</Link>. Une fois le relevé juste, essayez une année de plus ou de moins dans le <LienSal slug="simulateur-retraite-salarie">simulateur de retraite des salariés</LienSal> : vous verrez si l'effort en vaut la peine.
          </p>

          <ARetenir
            titre="Ce qu'il faut faire selon votre cas"
            points={[
              "Vous êtes à temps partiel : calculez votre salaire brut annuel et comparez-le au seuil de 150 heures de Smic par trimestre. S'il le dépasse quatre fois, l'année est pleine.",
              "Vous avez eu des années sans emploi : vérifiez d'abord que le chômage indemnisé, la maladie ou la maternité figurent bien au relevé, avant de penser à un rachat.",
              "Vous avez changé de régime : partez du relevé tous régimes. Seuls les régimes alignés calculent ensemble la pension de base.",
              "Vous envisagez un rachat, une surcotisation ou un PER : demandez le coût de chacun avant de choisir.",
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
