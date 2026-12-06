import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { V4_MAJORATION_ENFANTS, AGIRC_ARRCO, euros } from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const M = V4_MAJORATION_ENFANTS;
const tauxMaj = M.majorationPensionPct; // 10
const enfantsMin = M.enfantsMin; // 3
const anneesEleve = M.anneesEleveEnfant; // 9
const ageEleve = M.ageLimiteEleve; // 16
const trimMat = M.trimestresMaternite; // 4
const trimEdu = M.trimestresEducation; // 4
const trimParEnfant = trimMat + trimEdu; // 8
const anneeBascule = M.anneeBasculePartage; // 2010
const delaiChoix = M.delaiChoixPartageMois; // 6
const majEnfantACharge = AGIRC_ARRCO.majorationEnfantACharge; // 5
// Estimation du plafond au 1er novembre 2026 : plafond 2025 indexé sur l'évolution de la valeur de service du point
const plafondMajNov2026Estime = Math.round(
  (AGIRC_ARRCO.plafondMajorationTroisEnfantsNov2025 * AGIRC_ARRCO.valeurServicePoint) /
    AGIRC_ARRCO.valeurServicePointPrecedente / 10
) * 10;

// ---- Exemple 1 : majoration de pension pour trois enfants ----
const baseAnnuelle = M.pensionBaseMensuelleExemple * 12;
const majBase = (baseAnnuelle * tauxMaj) / 100;
const compl = M.complementaireAnnuelleExemple;
const tauxMajCompl = AGIRC_ARRCO.majorationTroisEnfants; // 10
const majCompl = (compl * tauxMajCompl) / 100;
const majTotale = majBase + majCompl;
const pensionAvant = baseAnnuelle + compl;
const pensionApres = pensionAvant + majTotale;

// ---- Exemple 2 : trimestres pour deux enfants nés après 2010 ----
const n = M.enfantsPartageExemple;
const educationAutoMere = M.trimestresEducationMereAuto;
const trimMereSansChoix = n * trimParEnfant; // tout à la mère
const trimMereAvecPartage = n * (trimMat + educationAutoMere + (M.trimestresEducationAChoisir - M.trimestresPereExemple));
const trimPerePartage = n * M.trimestresPereExemple;

// ---- Exemple 3 : congé parental comparé à la majoration ----
const joursConge = M.congeParentalMoisExemple * 30;
const trimConge = Math.ceil(joursConge / M.jourParTrimestreCongeParental);

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Comment les enfants sont-ils pris en compte pour la retraite du salarié ? Fiche F16336, vérifiée le 14 août 2026 : trimestres, partage entre parents, congé parental, majoration de pension",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F16336",
  },
  {
    label:
      "Service-Public.gouv.fr — Majorations pour enfants de la retraite complémentaire Agirc-Arrco des salariés. Fiche F15396",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15396",
  },
  {
    label:
      "Service-Public.gouv.fr — Comment faire sa demande de retraite lorsqu'on est salarié ? Fiche F13941",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13941",
  },
  {
    label:
      "Info Retraite — portail officiel inter-régimes : compte retraite, relevé de carrière, demande de retraite",
    url: "https://www.info-retraite.fr",
  },
  {
    label:
      "L'Assurance retraite — retraite de base du régime général, majorations et justificatifs",
    url: "https://www.lassuranceretraite.fr",
  },
  {
    label:
      "Agirc-Arrco — retraite complémentaire des salariés du privé, demande de retraite",
    url: "https://www.agirc-arrco.fr/particuliers/",
  },
];

export default function GuideMajorationEnfants() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · Retraite et famille</span>
          <h1>Majoration de pension pour enfants et trimestres maternité : comment les obtenir</h1>
          <p className="sub">
            Trimestres de maternité et d'éducation, congé parental, majoration de {tauxMaj} % à partir
            de {enfantsMin} enfants : ce qui est automatique, ce qu'il faut demander, et comment
            vérifier que tout figure dans le dossier. Mis à jour le {M.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> dans le régime général, chaque enfant ouvre droit à
              jusqu'à {trimParEnfant} trimestres gratuits ({trimMat} de maternité ou d'adoption,{" "}
              {trimEdu} d'éducation), et les parents d'au moins {enfantsMin} enfants voient leur
              pension majorée de {tauxMaj} % (service-public.gouv.fr, fiche F16336). La retraite
              complémentaire Agirc-Arrco a ses propres majorations. Une partie est attribuée
              d'office, mais le partage des trimestres d'éducation entre parents, le congé
              parental et les enfants du conjoint demandent un justificatif : ces points se
              contrôlent avant de déposer sa demande de retraite.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#trimestres">Combien de trimestres donne un enfant ?</a></li>
              <li><a href="#partage">Comment se partagent les trimestres entre les parents ?</a></li>
              <li><a href="#conge-parental">Que vaut un congé parental pour la retraite ?</a></li>
              <li><a href="#majoration">Comment fonctionne la majoration de pension à partir de 3 enfants ?</a></li>
              <li><a href="#complementaire">Et pour la retraite complémentaire Agirc-Arrco ?</a></li>
              <li><a href="#etapes">Comment obtenir ces droits, étape par étape ?</a></li>
              <li><a href="#documents">Quels documents préparer, quels délais ?</a></li>
              <li><a href="#exemple">Exemples chiffrés</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Que faire de ces droits dans sa décision de départ ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Imaginons Camille, 61 ans, mère de trois enfants (cas composite, sans lien avec une
            situation réelle). Elle a réduit son activité pendant plusieurs années et se demande
            ce que ses enfants « rapportent » à sa retraite : des trimestres en plus, un
            pourcentage en plus, ou les deux ? Elle craint surtout qu'un justificatif manque le
            jour où sa pension sera calculée.
          </p>
          <p>
            Ce guide s'adresse aux salariés du privé affiliés au régime général et à
            l'Agirc-Arrco. Les règles de la fonction publique et des régimes spéciaux diffèrent :
            renseignez-vous auprès de votre caisse (voir la{" "}
            <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F37311" target="_blank" rel="noopener noreferrer">fiche F37311 pour les agents publics</a>).
            Il ne détaille pas le calcul global de la pension, traité dans nos guides sur{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension</a>{" "}
            et sur <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">l'âge de départ et les trimestres</a>,
            ni la pension de réversion (<a href="/guide/pension-de-reversion-conditions-demarche">notre guide dédié</a>).
            Ici, l'angle est pratique : que demander, à qui, avec quelles pièces.
          </p>

          <h2 id="trimestres">Combien de trimestres donne un enfant ?</h2>
          <p>
            Chaque enfant né ou adopté pendant sa minorité donne droit à {trimMat} trimestres de
            majoration de durée d'assurance au titre de la maternité ou de l'adoption, et à{" "}
            {trimEdu} trimestres au titre de l'éducation, pour les quatre années qui suivent la
            naissance ou l'adoption : jusqu'à {trimParEnfant} trimestres par enfant (fiche F16336).
            Ces trimestres sont gratuits : aucune cotisation n'est demandée.
          </p>
          <p>
            Ils comptent dans la durée d'assurance, donc pour atteindre le taux plein et éviter
            la décote (<a href="/guide/surcote-decote-retraite">voir surcote et décote</a>). La fiche
            précise aussi que, pour les assurés nés à partir du 1er avril 1965 qui ont au moins
            un trimestre de majoration, l'âge de départ est abaissé d'un an selon cette fiche. Ce point dépend de la
            génération et de la situation : demandez à votre caisse une confirmation écrite avant
            de bâtir un calendrier de départ.
          </p>

          <h2 id="partage">Comment se partagent les trimestres entre les parents ?</h2>
          <p>Tout dépend de l'année de naissance ou d'adoption de l'enfant.</p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Qui reçoit les trimestres ?</th>
                  <th>Démarche</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Enfant né ou adopté avant {anneeBascule}</td>
                  <td>
                    La mère reçoit automatiquement les {trimParEnfant} trimestres. Le père peut en
                    bénéficier dans des cas précis : décès de la mère, enfant élevé seul,
                    père seul désigné dans l'acte d'adoption
                  </td>
                  <td>Justificatifs fournis avec la demande de retraite</td>
                </tr>
                <tr>
                  <td>Enfant né ou adopté à partir de {anneeBascule}</td>
                  <td>
                    {trimMat} trimestres de maternité à la mère ; sur les {trimEdu} trimestres
                    d'adoption et d'éducation, {M.trimestresEducationMereAuto} vont d'office à la
                    mère et {M.trimestresEducationAChoisir} sont répartis au choix des parents
                  </td>
                  <td>
                    Choix à déclarer dans les {delaiChoix} mois qui suivent le 4e anniversaire de
                    la naissance ou de l'adoption (formulaire cerfa n° 51767)
                  </td>
                </tr>
                <tr>
                  <td>Parents en désaccord</td>
                  <td>
                    Le parent qui prouve avoir assumé l'éducation principale reçoit les
                    trimestres à partager ; sans preuve, un trimestre à chacun
                  </td>
                  <td>Preuves à rassembler</td>
                </tr>
                <tr>
                  <td>Aucun choix exprimé</td>
                  <td>Les trimestres vont à la mère ; deux parents de même sexe : moitié chacun</td>
                  <td>Aucune</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'attribution est définitive, sauf décès d'un parent avant la majorité de l'enfant
            (fiche F16336). Si un trimestre vous importe pour atteindre le taux plein, le choix
            se discute donc en couple tant que le délai court.
          </p>

          <h2 id="conge-parental">Que vaut un congé parental pour la retraite ?</h2>
          <p>
            Un congé parental d'éducation à temps plein donne droit à une majoration de durée
            d'assurance égale à sa durée : 90 jours font un trimestre, les mois comptent 30 jours,
            et le résultat est arrondi au trimestre supérieur. Cette majoration ne s'ajoute pas
            aux trimestres de maternité, d'adoption et d'éducation : elle ne s'applique que si elle
            est plus favorable. Un congé à temps partiel n'ouvre pas ce droit. Une attestation de
            l'employeur indiquant les dates doit être transmise à la Carsat à la fin du congé
            (fiche F16336).
          </p>
          <p>
            Pour les parents sans activité ou à temps partiel qui perçoivent certaines
            prestations familiales, sous plafond de ressources, l'assurance vieillesse du parent
            au foyer (AVPF) permet une affiliation gratuite, mise en place automatiquement par
            la Caf. Vérifiez son attribution sur votre relevé de carrière.
          </p>

          <h2 id="majoration">Comment fonctionne la majoration de pension à partir de 3 enfants ?</h2>
          <p>
            La pension de base est majorée de {tauxMaj} % pour le père comme pour la mère qui ont eu
            ou élevé au moins {enfantsMin} enfants. Sont retenus les enfants biologiques ou
            adoptés, et les enfants du conjoint qu'ils ont élevés pendant au moins {anneesEleve} ans
            avant leur {ageEleve}e anniversaire. En cas de surcote, la majoration s'applique au
            montant total, surcote comprise. La fiche F16336 ne mentionne pas de plafond pour la
            retraite de base.
          </p>
          <p>
            Cette majoration est donc individuelle : chaque parent la reçoit sur sa propre
            pension. Elle s'ajoute à la pension, qui reste imposable comme l'ensemble de la
            retraite ; l'impact net dépend de votre situation fiscale.
          </p>

          <h2 id="complementaire">Et pour la retraite complémentaire Agirc-Arrco ?</h2>
          <p>
            L'Agirc-Arrco distingue deux majorations, qui ne se cumulent pas (fiche F15396) :
          </p>
          <ul>
            <li>
              <strong>La majoration pour {enfantsMin} enfants ou plus</strong> : accordée si vous avez
              eu ou élevé au moins {enfantsMin} enfants, elle est définitive. Son taux est de {tauxMajCompl} %
              sur les points acquis depuis {M.anneeTauxUniqueComplementaire} ; pour les points
              antérieurs, il varie selon les anciennes caisses et les périodes (certaines caisses
              Arrco n'en accordaient pas). Un plafond annuel s'applique, revalorisé chaque
              novembre : {euros(AGIRC_ARRCO.plafondMajorationTroisEnfantsNov2025)} au 1er novembre
              2025 ; pour le 1er novembre 2026, nous n'avons pas de chiffre officiel et l'ordre de
              grandeur est d'environ {euros(plafondMajNov2026Estime)} (estimation de {M.maj}, plafond
              2025 indexé sur la valeur de service du point : confirmez-le auprès de l'Agirc-Arrco).
            </li>
            <li>
              <strong>La majoration pour enfant à charge</strong> : elle concerne les retraités qui
              ont encore un enfant à charge à leur départ ; elle est temporaire, à raison de{" "}
              {majEnfantACharge} % par enfant selon les paramètres de la caisse, et dure tant que
              l'enfant reste à charge.
            </li>
          </ul>
          <p>
            Si vous remplissez les conditions des deux, la plus élevée est retenue ; quand la
            majoration pour enfant à charge cesse, vous pouvez ensuite bénéficier de celle pour{" "}
            {enfantsMin} enfants. La majoration pour conjoint à charge, qui existait autrefois, ne
            concerne plus les pensions récentes : demandez confirmation à votre caisse si vous
            pensiez y avoir droit.
          </p>

          <h2 id="etapes">Comment obtenir ces droits, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Faire le point sur ses enfants.</strong> Listez dates de naissance ou
              d'adoption, enfants du conjoint élevés, périodes de congé parental.
            </li>
            <li>
              <strong>Consulter le relevé de carrière</strong> sur info-retraite.fr : repérez les
              majorations déjà inscrites et celles qui manquent (voir{" "}
              <a href="/guide/verifier-releve-de-carriere-retraite">comment vérifier et corriger son relevé</a>).
            </li>
            <li>
              <strong>Régler le partage des trimestres</strong> pour les enfants nés ou adoptés à
              partir de {anneeBascule}, si le choix n'a pas été fait, avant l'échéance de {delaiChoix} mois
              après le 4e anniversaire.
            </li>
            <li>
              <strong>Réunir les justificatifs</strong> pour les cas non automatiques (père ayant
              élevé seul, enfants du conjoint, attestation de congé parental).
            </li>
            <li>
              <strong>Déposer la demande de retraite</strong> en renseignant la situation familiale
              (<a href="/guide/demande-de-retraite-demarches-calendrier">démarches et calendrier de la demande</a>).
            </li>
            <li>
              <strong>Contrôler les notifications</strong> du régime général puis de l'Agirc-Arrco :
              la majoration y apparaît-elle, pour le bon taux et le bon périmètre ?
            </li>
          </ol>

          <h2 id="documents">Quels documents préparer, quels délais ?</h2>
          <ul>
            <li>Livret de famille ou extraits d'acte de naissance des enfants.</li>
            <li>Jugement ou acte d'adoption, le cas échéant.</li>
            <li>Formulaire de choix du partage des trimestres (cerfa n° 51767) pour les enfants concernés.</li>
            <li>Attestation de l'employeur précisant les dates du congé parental.</li>
            <li>Justificatifs de l'éducation de l'enfant du conjoint pendant {anneesEleve} ans avant ses {ageEleve} ans.</li>
          </ul>
          <p>
            Côté délais, le seul chiffre ferme est celui du choix de partage : {delaiChoix} mois après
            le 4e anniversaire de l'enfant. Les autres pièces se fournissent à la demande de
            retraite, mais plus on attend, plus il est difficile de retrouver un document ancien.
          </p>

          <h2 id="exemple">Exemples chiffrés</h2>
          <div className="note">
            <p>
              Les montants ci-dessous sont des hypothèses d'illustration, sans lien avec un cas
              réel : ce ne sont ni une prévision ni un conseil personnalisé.
            </p>
          </div>
          <p>
            <strong>Majoration de pension pour {M.nbEnfantsExemple} enfants.</strong> Camille touche
            une pension de base de {euros(M.pensionBaseMensuelleExemple)} par mois, soit{" "}
            {euros(baseAnnuelle)} par an, et une retraite complémentaire de {euros(compl)} par an.
            Pour simplifier, on suppose que tous ses points Agirc-Arrco ont été acquis depuis{" "}
            {M.anneeTauxUniqueComplementaire}.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Calcul</th>
                  <th>Résultat annuel</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Majoration de la pension de base</td>
                  <td>{euros(baseAnnuelle)} × {tauxMaj} %</td>
                  <td>{euros(majBase)}</td>
                </tr>
                <tr>
                  <td>Majoration de la retraite complémentaire</td>
                  <td>{euros(compl)} × {tauxMajCompl} %</td>
                  <td>{euros(majCompl)}</td>
                </tr>
                <tr>
                  <td>Total des majorations</td>
                  <td>{euros(majBase)} + {euros(majCompl)}</td>
                  <td>{euros(majTotale)}, soit {euros(majTotale / 12)} par mois</td>
                </tr>
                <tr>
                  <td>Pension brute avant → après</td>
                  <td>{euros(pensionAvant)} → {euros(pensionApres)}</td>
                  <td>+ {tauxMaj} %</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le montant de la majoration complémentaire reste sous le plafond annuel rappelé
            plus haut ; au-delà de ce plafond, elle serait écrêtée. Ces montants sont bruts,
            avant prélèvements.
          </p>
          <p>
            <strong>Trimestres pour {n} enfants nés après {anneeBascule}.</strong> Chaque enfant ouvre
            droit à {trimParEnfant} trimestres. Sans choix de partage, la mère reçoit {n} × {trimParEnfant} ={" "}
            {trimMereSansChoix} trimestres. Si les parents cèdent {M.trimestresPereExemple} trimestres
            d'éducation par enfant au père, la mère reçoit {n} × ({trimMat} + {educationAutoMere} +{" "}
            {M.trimestresEducationAChoisir - M.trimestresPereExemple}) = {trimMereAvecPartage} trimestres et le père{" "}
            {n} × {M.trimestresPereExemple} = {trimPerePartage}. Le total reste de {trimMereAvecPartage + trimPerePartage}{" "}
            trimestres : seul change celui qui en profite, utile si l'un des deux est plus
            près du taux plein.
          </p>
          <p>
            <strong>Congé parental ou majoration ?</strong> Un congé parental de {M.congeParentalMoisExemple} mois
            représente {joursConge} jours, soit {joursConge} / {M.jourParTrimestreCongeParental} = {trimConge} trimestres.
            Pour un enfant, la majoration de {trimParEnfant} trimestres est plus favorable : c'est elle
            qui s'applique, les deux ne s'additionnent pas.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Laisser passer le délai de choix.</strong> Passé les {delaiChoix} mois qui suivent le
              4e anniversaire, l'attribution est définitive.
            </li>
            <li>
              <strong>Compter deux fois.</strong> Congé parental et trimestres d'éducation ne se
              cumulent pas.
            </li>
            <li>
              <strong>Croire à l'automatisme.</strong> Père ayant élevé seul, enfants du conjoint,
              congé parental : des pièces sont attendues.
            </li>
            <li>
              <strong>Confondre trimestres et pourcentage.</strong> Les trimestres jouent sur le
              taux plein et l'âge ; la majoration de {tauxMaj} % s'applique à la pension elle-même.
            </li>
            <li>
              <strong>Oublier la complémentaire.</strong> L'Agirc-Arrco calcule sa majoration à part :
              vérifiez les deux notifications.
            </li>
            <li>
              <strong>Se fier à un montant lu sur un forum.</strong> Plafonds et seuils sont
              revalorisés ; seule la caisse fait foi.
            </li>
          </ul>

          <h2 id="quand">Que faire de ces droits dans sa décision de départ ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ça vaut le coup de s'en occuper quand…</th>
                  <th>À relativiser quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Il manque quelques trimestres pour le taux plein : un partage ou un justificatif peut les débloquer</td>
                  <td>Le taux plein est déjà atteint sans les majorations : elles pèsent peu sur la durée</td>
                </tr>
                <tr>
                  <td>Vous approchez de {enfantsMin} enfants élevés, y compris ceux du conjoint, et le dossier n'est pas documenté</td>
                  <td>Vous n'atteignez pas {enfantsMin} enfants : seules les majorations de trimestres jouent</td>
                </tr>
                <tr>
                  <td>Un congé parental ancien n'apparaît pas sur le relevé</td>
                  <td>Le congé était à temps partiel, qui n'ouvre pas la majoration de durée</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour un départ anticipé, consultez aussi notre guide sur{" "}
            <a href="/guide/retraite-anticipee-carriere-longue-conditions">la retraite anticipée pour carrière longue</a> :
            la prise en compte des trimestres liés aux enfants dans ce dispositif a évolué
            récemment ; demandez à votre caisse comment vos trimestres seront comptés.
          </p>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Majoration de pension pour 3 enfants : à partir de quand et de combien ?</h3>
          <p>
            Dès le premier versement de la pension, si vous avez eu ou élevé au moins {enfantsMin}{" "}
            enfants : la pension de base est majorée de {tauxMaj} % (fiche F16336). L'Agirc-Arrco
            applique sa propre majoration sur la retraite complémentaire.
          </p>

          <h3>La majoration de {tauxMaj} % est-elle automatique ?</h3>
          <p>
            Pour des enfants du foyer connus des caisses, souvent oui. Pour les enfants du
            conjoint, ou si un justificatif manque, il faut en faire la demande. Contrôlez la
            notification de pension.
          </p>

          <h3>Combien de trimestres par enfant pour une mère de famille ?</h3>
          <p>
            Jusqu'à {trimParEnfant} : {trimMat} de maternité ou d'adoption et {trimEdu} d'éducation. Pour les
            enfants nés ou adoptés à partir de {anneeBascule}, une partie des trimestres d'éducation peut
            être partagée avec l'autre parent.
          </p>

          <h3>Un père peut-il avoir des trimestres pour ses enfants ?</h3>
          <p>
            Oui : pour les enfants nés à partir de {anneeBascule} par le choix des parents, et pour ceux
            nés avant dans des cas précis (décès de la mère, enfant élevé seul).
          </p>

          <h3>Le congé parental donne-t-il des trimestres ?</h3>
          <p>
            Oui, à temps plein, à raison d'un trimestre par {M.jourParTrimestreCongeParental} jours, mais il ne se
            cumule pas avec les majorations enfant : la plus favorable s'applique.
          </p>

          <h3>Les enfants du conjoint comptent-ils pour la majoration ?</h3>
          <p>
            Oui s'ils ont été élevés pendant au moins {anneesEleve} ans avant leurs {ageEleve} ans. Prévoyez des
            justificatifs.
          </p>

          <h3>Y a-t-il une majoration de pension pour enfants en retraite complémentaire ?</h3>
          <p>
            Oui : l'Agirc-Arrco accorde une majoration pour {enfantsMin} enfants ou plus, ou une majoration
            temporaire pour enfant à charge ; elles ne se cumulent pas.
          </p>

          <h3>Faut-il refaire une démarche si les enfants sont nés avant {anneeBascule} ?</h3>
          <p>
            La mère reçoit automatiquement les {trimParEnfant} trimestres ; le père doit justifier de son
            cas. Vérifiez le relevé de carrière avant la demande.
          </p>

          <h3>La majoration pour enfants est-elle imposable ?</h3>
          <p>
            Oui : elle fait partie de la pension, imposable à l'impôt sur le revenu comme le
            reste de la retraite. Seule la fiscalité de votre foyer détermine ce qu'il en reste
            net.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Les enfants comptent à deux niveaux : des trimestres, qui facilitent le taux plein, et
            des majorations de pension. La plupart des droits sont attribués sans démarche, mais
            les cas particuliers (partage entre parents, congé parental, enfants du conjoint)
            reposent sur des pièces à produire dans des délais précis. Le bon réflexe est de les
            contrôler sur le relevé de carrière bien avant la demande.
          </p>
          <p>
            Pour situer l'effet de ces droits sur votre pension, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> et notre{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>{" "}
            replacent le sujet dans l'ensemble de votre stratégie. Les droits familiaux ne couvrent
            qu'une partie du revenu de remplacement : pour compléter la pension, la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> et l'
            <a href="/salaries">espace salariés</a> présentent les solutions possibles, avec leurs
            risques (capital non garanti, performances passées non prédictives). Si vous voulez croiser ces
            droits avec votre épargne existante, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet de poser le cadre.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/demande-de-retraite-demarches-calendrier">Demande de retraite : démarches et calendrier</a></li>
            <li><a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">Âge de départ, trimestres et durée d'assurance</a></li>
            <li><a href="/guide/pension-de-reversion-conditions-demarche">Pension de réversion : conditions et démarche</a></li>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension de retraite</a></li>
            <li><a href="/guide/verifier-releve-de-carriere-retraite">Relevé de carrière : comment le vérifier</a></li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026 :</p>
          <ul>
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : vos
              caisses de retraite sont seules compétentes pour fixer vos droits. Les règles
              citées sont celles en vigueur en novembre 2026 et peuvent évoluer ; les plafonds
              et les cas particuliers sont à confirmer auprès de l'Assurance retraite et de
              l'Agirc-Arrco. Les cas chiffrés sont des illustrations pédagogiques. Les
              placements en unités de compte présentent un risque de perte en capital ; les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vos enfants comptent pour votre retraite. Votre épargne aussi : faisons le point ensemble." />
    </>
  );
}
