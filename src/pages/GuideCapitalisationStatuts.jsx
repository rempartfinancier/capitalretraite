import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  ARetenir,
  ConventionCalcul,
  Definition,
  EnBref,
  FaqSection,
  LiensConnexes,
  PourQui,
  Reponse,
  Sommaire,
  Sources,
  Tableau,
} from "../components/Contenu.jsx";
import {
  AGIRC_ARRCO,
  AGIRC_ARRCO_EXEMPLES,
  CADRE_FONCTIONNAIRE,
  ESTIMATION_PENSION_NOV2026,
  V4_EPARGNE_SALARIALE,
  V5_ANCIENS_PRODUITS,
  V5_FRANCE,
  V5_MAJ,
  V5_SCENARIOS,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalPourRente, versementPourCapital } from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/statuts.js";

const nf = (n) => n.toLocaleString("fr-FR");
const SC = [V5_SCENARIOS.defavorable, V5_SCENARIOS.median, V5_SCENARIOS.favorable];
const ageProfil = V5_SCENARIOS.ages[1]; // 40 ans
const annees = V5_SCENARIOS.ageDepart - ageProfil;
const dureeRetraite = V5_SCENARIOS.dureeRetraiteAnnees;
const cible = CADRE_FONCTIONNAIRE.tauxRemplacementCible;

// ---- Fonctionnaire : rémunération totale = traitement indiciaire × (1 + part de primes) ----
const remuF = CADRE_FONCTIONNAIRE.remunerationTotaleAnnuelleExemple;
const partPrimes = CADRE_FONCTIONNAIRE.partPrimesExemple;
const traitement = remuF / (1 + partPrimes / 100);
const primes = remuF - traitement;
const pensionF = (traitement * CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire) / 100;
const trF = (pensionF / remuF) * 100;
const ecartF = Math.max(0, (remuF * cible) / 100 - pensionF) / 12;
// Grille : taux de remplacement hors RAFP selon la part de primes.
const grillePrimes = CADRE_FONCTIONNAIRE.partPrimesGrille.map((p) => {
  const t = remuF / (1 + p / 100);
  return [pct(p), euros(t), euros((t * CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire) / 100 / 12), pct(Math.round(((t * CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire) / 100 / remuF) * 1000) / 10)];
});

// ---- Cadre : base (taux plein) + Agirc-Arrco, salaire constant, carrière complète (simplifié) ----
const remuC = ESTIMATION_PENSION_NOV2026.exempleSalaireCadre;
const pass = AGIRC_ARRCO.pass2026;
const t1 = Math.min(remuC, pass);
const t2 = Math.max(0, Math.min(remuC, pass * AGIRC_ARRCO.multiplePassTranche2) - pass);
const baseC = (t1 * AGIRC_ARRCO.tauxPleinRetraiteDeBase) / 100;
const pointsAn = ((t1 * AGIRC_ARRCO.tauxCalculPointsT1 + t2 * AGIRC_ARRCO.tauxCalculPointsT2) / 100) / AGIRC_ARRCO.valeurAchatPoint2026;
const anneesCarriere = AGIRC_ARRCO_EXEMPLES.dureeCarriereAnnees;
const complC = pointsAn * anneesCarriere * AGIRC_ARRCO.valeurServicePoint;
const pensionC = baseC + complC;
const trC = (pensionC / remuC) * 100;
const ecartC = Math.max(0, (remuC * cible) / 100 - pensionC) / 12;

// ---- Indépendant : complément visé de l'illustration (hypothèse, sans calcul de pension SSI) ----
const ecartI = V5_SCENARIOS.complementsMensuelsVisesEur[1];

const profils = [
  { nom: "Fonctionnaire", ecart: ecartF },
  { nom: "Indépendant", ecart: ecartI },
  { nom: "Cadre du privé", ecart: ecartC },
];
const calc = (ecart, tauxReel) => {
  const capital = capitalPourRente(ecart, tauxReel, dureeRetraite);
  return { capital, versement: versementPourCapital(capital, tauxReel, annees) };
};
const arr = (n) => Math.round(n / 10) * 10;

const sources = pickSources("rafp", "rafp2025", "agircArrco", "assuranceRetraite", "infoRetraite", "spPerCotisations", "dgTresorPer", "drees2026Fiche");

export default function GuideCapitalisationStatuts() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Capitaliser sa retraite : fonctionnaires, indépendants, cadres</h1>
          <p className="sub">
            Publié le {V5_MAJ} · mis à jour le {V5_MAJ}. Ce que votre pension laisse de
            côté selon votre statut, et quels placements peuvent le compléter.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            chaque statut a son point faible. La pension du fonctionnaire se calcule sur le traitement
            indiciaire détenu depuis au
            moins {CADRE_FONCTIONNAIRE.moisReferenceFonctionnaire} mois, hors primes (taux
            maximal de {pct(CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire)}). Pour le cadre du
            privé, la part de salaire au-delà de {euros(AGIRC_ARRCO.pass2026)} (plafond de la
            sécurité sociale 2026) ne compte que pour la complémentaire Agirc-Arrco.
            L'indépendant a ses propres régimes obligatoires (base et complémentaire), mais ni épargne salariale ni abondement. Dans nos exemples,
            l'écart avec un taux de remplacement de {cible} % représente environ{" "}
            {euros(arr(Math.min(ecartF, ecartC)))} par mois pour le fonctionnaire comme pour le cadre, avant toute
            épargne. Selon l'ERAFP, le RAFP, par capitalisation et obligatoire depuis{" "}
            {V5_FRANCE.rafpCreation}, couvre une partie des primes des agents publics.
          </EnBref>

          <p>
            Une fonctionnaire de {ageProfil} ans peut recevoir une estimation de pension honorable, mais
            calculée sur son seul traitement de base. Au même âge, un cadre découvre que son salaire
            au-delà du plafond de la sécurité sociale rapporte peu de droits, et un indépendant qu'il
            n'aura ni épargne d'entreprise ni abondement. Les placements à regarder en premier ne sont
            donc pas les mêmes. Nous prenons les trois cas l'un après l'autre, en complément du{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">
              guide complet de la retraite par capitalisation
            </a>
            .
          </p>

          <Sommaire
            items={[
              ["pourquoi-statut", "Pourquoi le statut change-t-il l'enjeu de la capitalisation ?"],
              ["fonctionnaire", "Fonctionnaire : où est le manque, quels placements ?"],
              ["independant", "Indépendant : quelle capitalisation sans épargne d'entreprise ?"],
              ["cadre", "Cadre du privé : que faire de la tranche au-delà du plafond ?"],
              ["tableau", "Quel placement pour quel profil ?"],
              ["cas", "Quel effort d'épargne pour combler l'écart ?"],
              ["erreurs", "Les erreurs fréquentes selon le statut"],
              ["verifier", "Que vérifier avant de choisir ?"],
              ["incertitudes", "Les limites de ces calculs"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Par où commencer ?"],
            ]}
          />

          <h2 id="pourquoi-statut">Pourquoi le statut change-t-il l'enjeu de la capitalisation ?</h2>
          <Reponse>
            Parce que chaque régime obligatoire calcule la pension sur une base différente. Pour le
            fonctionnaire, c'est le traitement indiciaire, sans les primes. Pour le cadre, un salaire
            plafonné, puis des points pour la complémentaire. Pour l'indépendant, le revenu
            d'activité, sans épargne d'entreprise. Le manque à combler n'est donc pas le même.
          </Reponse>
          <Definition terme="Taux de remplacement">
            rapport entre la pension perçue à la retraite et le dernier revenu d'activité (ou un
            revenu de référence). Il mesure le manque à combler et se calcule avec
            précision à partir de votre relevé de carrière, comme l'explique le guide{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">
              estimer sa pension de retraite et son taux de remplacement
            </a>
            .
          </Definition>
          <p>
            Pour ces trois statuts, la retraite par répartition fournit la base du revenu à la
            retraite. La capitalisation s'y ajoute, de façon facultative
            sauf exceptions (RAFP, PER obligatoire d'entreprise). Selon la DREES (édition 2026), les
            dispositifs supplémentaires représentent environ {V5_FRANCE.partPrestationsSupplementairesPct}{" "}
            % des prestations de retraite en France : le niveau de vie à la retraite repose
            principalement sur les régimes obligatoires. Commencez donc par chiffrer ce qu'ils vous
            verseront. Pour comparer deux de ces statuts, voir aussi{" "}
            <a href="/guide/retraite-cadre-ou-fonctionnaire-comparaison">
              retraite de cadre ou de fonctionnaire : comparaison
            </a>
            .
          </p>

          <h2 id="fonctionnaire">Fonctionnaire : où est le manque, quels placements ?</h2>
          <Reponse>
            La pension d'un fonctionnaire se calcule sur le traitement indiciaire détenu depuis au
            moins {CADRE_FONCTIONNAIRE.moisReferenceFonctionnaire} mois, au taux maximal de{" "}
            {pct(CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire)}, primes exclues. Plus vos
            primes sont élevées, plus le manque est grand. Le RAFP, déjà obligatoire, en couvre une
            partie. Un PER individuel peut compléter, y compris un PER réservé aux agents publics.
          </Reponse>
          <p>
            Avec une rémunération totale de {euros(remuF)} dont {pct(partPrimes)} de primes sur le
            traitement, le traitement indiciaire est de {euros(traitement)} par an et les primes de{" "}
            {euros(primes)}. À taux maximal, la pension civile est de {euros(pensionF)} par an, soit{" "}
            {euros(pensionF / 12)} par mois brut, ou environ {nf(Math.round(trF))} % de la rémunération
            totale. Le tableau montre l'effet de la part de primes sur ce taux, avant RAFP.
          </p>
          <Tableau
            legende={`Pension civile à taux maximal selon la part de primes, pour ${euros(remuF)} de rémunération totale (hors RAFP)`}
            colonnes={["Part de primes sur le traitement", "Traitement indiciaire annuel", "Pension brute mensuelle", "Rapport à la rémunération totale"]}
            lignes={grillePrimes}
          />
          <p>
            Le RAFP a été créé pour réduire ce manque. Régime obligatoire fonctionnant par points et par
            capitalisation depuis {V5_FRANCE.rafpCreation}, il est alimenté par des cotisations sur
            les primes, dans des limites fixées par ses règles. La prestation est versée en rente à
            partir d'un certain nombre de points acquis, et en capital en dessous de ce seuil. Selon l'ERAFP (rapport annuel 2025),
            son actif net atteignait {nf(V5_FRANCE.rafpActifNetMdEur)} Md€ fin 2025 pour{" "}
            {nf(V5_FRANCE.rafpAgentsCotisantsMillions)} millions d'agents cotisants, et son rendement
            annualisé depuis la création s'établissait à {nf(V5_FRANCE.rafpRendementAnnualiseDepuisCreationPct)} %, ce qui ne préjuge pas des résultats futurs. Les droits
            dépendent des primes perçues : avec de faibles primes, un agent obtiendra peu de
            points.
          </p>
          <p>
            Pour épargner au-delà du RAFP, vous pouvez ouvrir un PER individuel. Certaines associations
            proposent un PER réservé aux agents publics (actuels ou anciens) et à leurs conjoints, qui
            fonctionne souvent en points. Les conditions de versement, de déduction, de frais et de
            sortie (rente ou capital) varient selon le contrat : comparez la notice à celle d'un PER
            classique avant de choisir. Pour approfondir, voir{" "}
            <a href="/guide/retraite-fonctionnaires-completer">
              comment compléter la retraite d'un fonctionnaire
            </a>
            . Les versements sur un PER suivent le même plafond de déduction que pour les autres
            agents, détaillé dans{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">
              plafond du PER et versement avant le 31 décembre 2026
            </a>
            .
          </p>

          <h2 id="independant">Indépendant : quelle capitalisation sans épargne d'entreprise ?</h2>
          <Reponse>
            Un indépendant cotise à ses régimes obligatoires (base et complémentaire) mais ne reçoit
            aucun abondement, sauf s'il emploie des salariés et met en place un plan
            d'épargne salariale, auquel il peut alors adhérer. Il complète surtout avec un PER
            individuel, déductible dans un plafond propre aux indépendants.
            Les contrats Madelin existants continuent, mais n'acceptent plus de nouvelles adhésions.
          </Reponse>
          <p>
            Les artisans et commerçants cotisent à la retraite complémentaire obligatoire des
            indépendants (RCI) ; les professions libérales relèvent d'une section de la CNAVPL (ou de
            la CNBF pour les avocats). Contrairement au salarié, l'indépendant finance seul
            son épargne supplémentaire : pas de PEE avec abondement, pas de participation. Il peut lui aussi
            déduire ses versements sur un PER, avec un plafond calculé à partir
            du bénéfice et non du salaire. Les contrats Madelin ne peuvent plus être souscrits depuis le{" "}
            {V5_ANCIENS_PRODUITS.finCommercialisation} (réforme issue de la loi PACTE) ; ceux ouverts
            avant cette date continuent de fonctionner selon leurs conditions et peuvent être
            transférés vers un PER individuel. Le guide{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">
              retraite des indépendants : PER ou Madelin
            </a>{" "}
            détaille le plafond, les sorties et le transfert possible d'un Madelin vers un PER.
          </p>
          <p>
            Le revenu d'un indépendant varie d'une année à l'autre. Un versement régulier modeste,
            complété les bonnes années, évite d'avoir à verser ou à racheter quand l'activité baisse.
            L'assurance-vie et le PEA ne donnent pas de déduction à l'entrée, mais leur argent reste
            disponible, ce que le PER ne permet pas. Pour les comparer, voir{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie pour la retraite</a>.
          </p>

          <h2 id="cadre">Cadre du privé : que faire de la tranche au-delà du plafond ?</h2>
          <Reponse>
            Pour un cadre, la retraite de base ne tient compte du salaire que jusqu'au plafond de la
            sécurité sociale ({euros(AGIRC_ARRCO.pass2026)} en 2026). La part au-delà ne génère des
            droits que dans la complémentaire Agirc-Arrco, dont les points se cumulent selon un taux
            de calcul de {pct(AGIRC_ARRCO.tauxCalculPointsT2)}. Le complément passe par l'épargne
            salariale, un PER collectif ou individuel.
          </Reponse>
          <p>
            Prenons un cadre fictif payé {euros(remuC)} brut par an, salaire
            supposé constant sur {anneesCarriere} ans (carrière complète). La retraite de base, à
            taux plein de {pct(AGIRC_ARRCO.tauxPleinRetraiteDeBase)}, s'applique sur{" "}
            {euros(t1)} et donne {euros(baseC)} par an. En tranche 1, {pct(AGIRC_ARRCO.tauxCalculPointsT1)}{" "}
            du salaire (jusqu'à {euros(pass)}) donne des points ; en tranche 2, la part de salaire
            comprise entre {euros(pass)} et {euros(remuC)} ({euros(t2)}) en donne à {pct(AGIRC_ARRCO.tauxCalculPointsT2)}.
            Avec une valeur d'achat du point de {AGIRC_ARRCO.valeurAchatPoint2026.toLocaleString("fr-FR", { maximumFractionDigits: 4 })} € et une valeur
            de service de {AGIRC_ARRCO.valeurServicePoint.toLocaleString("fr-FR", { maximumFractionDigits: 4 })} € (novembre 2026), le cadre acquiert
            environ {nf(Math.round(pointsAn))} points par an, soit une complémentaire d'environ{" "}
            {euros(complC)} par an après {anneesCarriere} ans. La pension totale ressort à{" "}
            {euros(pensionC)}, soit environ {nf(Math.round(trC))} % de la rémunération brute. Ce
            calcul ignore les revalorisations passées, les variations de salaire et les
            minorations éventuelles. Pour une estimation fiable, partez de votre relevé de carrière.
          </p>
          <p>
            Une partie des cotisations (contributions d'équilibre) ne crée pas de points : elle finance
            l'équilibre du régime, selon les règles publiées par l'Agirc-Arrco. Le guide{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">
              retraite complémentaire des cadres : calcul
            </a>{" "}
            décompose le calcul pas à pas.
          </p>
          <p>
            Pour compléter, regardez d'abord ce que propose l'entreprise. Un PEE bloque en
            principe les sommes {V4_EPARGNE_SALARIALE.delaiBlocagePeeAnnees} ans, et les gains
            supportent {pct(V4_EPARGNE_SALARIALE.psGainsPct)} de prélèvements sociaux (barème 2026).
            Un PER collectif peut donner droit à un abondement de l'employeur. Certaines entreprises
            ont aussi un contrat de retraite supplémentaire obligatoire (souvent appelé « article 83 », aujourd'hui
            PER obligatoire), dont les règles de sortie sont dans la notice. Selon la DG Trésor, les PER
            obligatoires représentaient {nf(V5_FRANCE.perObligatoireMdEur)} Md€ d'encours fin 2025. Le
            PER individuel vient ensuite, dans la limite du plafond qu'il vous reste. Voir{" "}
            <a href="/guide/debloquer-pee-perco-depart-retraite">
              débloquer un PEE ou un PER collectif au départ en retraite
            </a>
            .
          </p>

          <h2 id="tableau">Quel placement pour quel profil ?</h2>
          <Reponse>
            Le fonctionnaire a déjà le RAFP et peut y ajouter un PER. L'indépendant regarde d'abord le
            PER individuel et l'assurance-vie. Le cadre commence par l'épargne salariale et le PER
            collectif, puis complète avec un PER ou une assurance-vie. Votre tranche d'imposition et
            la date de vos besoins affinent ensuite ce choix.
          </Reponse>
          <Tableau
            legende="Où est le manque, quels placements regarder, à quoi faire attention, selon le statut"
            colonnes={["Profil", "Où est le manque", "Placements à regarder", "Points de vigilance"]}
            lignes={[
              [
                "Fonctionnaire",
                `Primes exclues de l'assiette de la pension (traitement détenu depuis au moins ${CADRE_FONCTIONNAIRE.moisReferenceFonctionnaire} mois)`,
                "RAFP (déjà en place), PER individuel (dont PER réservé aux agents publics), assurance-vie, PEA",
                "Comparer les frais et les modalités de sortie des PER réservés aux agents publics ; mesurer le RAFP avant d'épargner en plus",
              ],
              [
                "Indépendant",
                "Pas d'épargne salariale ni d'abondement employeur (régimes obligatoires de base et complémentaire déjà en place)",
                "PER individuel (déduction selon le bénéfice), Madelin existant, assurance-vie, PEA",
                "Revenus irréguliers : versements flexibles ; vérifier le plafond propre aux indépendants",
              ],
              [
                "Cadre du privé",
                `Salaire au-delà de ${euros(AGIRC_ARRCO.pass2026)}, couvert par la seule complémentaire Agirc-Arrco`,
                "Épargne salariale, PER collectif, PER obligatoire d'entreprise, PER individuel, assurance-vie",
                `Blocage du PEE (${V4_EPARGNE_SALARIALE.delaiBlocagePeeAnnees} ans) ; frais des fonds d'entreprise ; règles de sortie du contrat obligatoire`,
              ],
            ]}
          />
          <p>
            Pour une vue d'ensemble de ces placements et de leur fiscalité, voir{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">
              retraite par capitalisation en France : quelles enveloppes ?
            </a>{" "}
            et{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">
              la fiscalité de la retraite par capitalisation
            </a>
            .
          </p>

          <ConventionCalcul />

          <h2 id="cas">Quel effort d'épargne pour combler l'écart ?</h2>
          <Reponse>
            Dans nos exemples, combler un écart de {euros(arr(ecartF))} à {euros(ecartI)} par
            mois pendant {dureeRetraite} ans demande, à {ageProfil} ans, de verser quelques centaines
            d'euros par mois selon le scénario de rendement réel (0, 2 ou 4 %). Plus le rendement
            est faible, plus l'effort grimpe.
          </Reponse>
          <p>
            <strong>Hypothèses.</strong> Nous prenons trois profils fictifs de{" "}
            {ageProfil} ans partant à {V5_SCENARIOS.ageDepart} ans, soit {annees} ans de
            versements mensuels constants, puis un revenu complémentaire pendant {dureeRetraite} ans,
            en euros constants (pouvoir d'achat d'aujourd'hui). L'écart à combler est : fonctionnaire,{" "}
            {euros(arr(ecartF))} par mois (écart entre {cible} % de la rémunération et la pension
            civile à taux maximal, avant RAFP) ; cadre, environ {euros(arr(ecartC))} par mois (même cible,
            calcul ci-dessus, valeur calculée arrondie à la dizaine) ; indépendant, {euros(ecartI)} par mois (hypothèse de départ, sans
            calcul de pension). Les rendements réels sont ceux des scénarios défavorable (
            {pct(V5_SCENARIOS.defavorable.rendementReelPct)}), médian (
            {pct(V5_SCENARIOS.median.rendementReelPct)}) et favorable (
            {pct(V5_SCENARIOS.favorable.rendementReelPct)}), nets de frais et d'inflation.
          </p>
          <Tableau
            legende="Capital à constituer à 65 ans et versement mensuel nécessaire, selon le profil et le scénario"
            colonnes={["Profil", "Écart mensuel", ...SC.map((s) => `Scénario ${s.libelle} (${pct(s.rendementReelPct)} réel)`)]}
            lignes={profils.map((p) => [
              p.nom,
              euros(arr(p.ecart)),
              ...SC.map((s) => {
                const r = calc(arr(p.ecart), s.rendementReelPct);
                return `${euros(arr(r.capital))} de capital, ${euros(r.versement)} par mois`;
              }),
            ])}
          />
          <p>
            Pour le fonctionnaire du scénario médian, le capital à
            constituer est d'environ {euros(arr(calc(arr(ecartF), V5_SCENARIOS.median.rendementReelPct).capital))}, atteint par
            un versement de {euros(calc(arr(ecartF), V5_SCENARIOS.median.rendementReelPct).versement)} par mois pendant{" "}
            {annees} ans. Dans le scénario défavorable (rendement réel nul), il faut verser{" "}
            {euros(calc(arr(ecartF), V5_SCENARIOS.defavorable.rendementReelPct).versement)} par mois :
            le rendement n'apporte rien et tout vient de vos versements. Un rendement réel négatif reste possible et alourdirait encore l'effort. Dans le scénario favorable, celui-ci
            tombe à {euros(calc(arr(ecartF), V5_SCENARIOS.favorable.rendementReelPct).versement)}. Pour affiner selon votre âge, voir{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">
              combien capitaliser pour sa retraite selon l'âge et le revenu
            </a>{" "}
            et <a href="/simulateur-retraite">le simulateur de retraite</a>.
          </p>
          <div className="note">
            <p>
              Ces montants, calculés au {V5_MAJ}, reposent sur des rendements supposés qui ne sont pas
              garantis. Les placements en unités de compte ou en actions présentent un risque de
              perte en capital. Les calculs ignorent la fiscalité, les frais et la réversion, et
              traitent la pension comme un montant brut.
            </p>
          </div>
          <ARetenir
            points={[
              "Le manque vient d'un endroit différent selon le statut : primes pour le fonctionnaire, tranche au-delà du plafond pour le cadre, pas d'épargne d'entreprise ni d'abondement pour l'indépendant.",
              "Le RAFP est la capitalisation obligatoire des agents publics, mais ses droits dépendent des primes perçues.",
              "L'écart se chiffre d'abord avec votre relevé de carrière et info-retraite.fr, avant de choisir un placement.",
              "L'effort d'épargne dépend beaucoup du rendement réel : testez plusieurs scénarios.",
            ]}
          />

          <h2 id="erreurs">Les erreurs fréquentes selon le statut</h2>
          <Reponse>
            La plus courante est d'épargner sans connaître son écart de pension. On oublie aussi le
            RAFP ou l'épargne salariale déjà acquis, on choisit un contrat réservé à son statut sans
            comparer les frais, ou l'on suppose que le taux de remplacement actuel ne bougera plus
            jusqu'au départ.
          </Reponse>
          <ol>
            <li>
              <strong>Fonctionnaire : oublier que les primes sont hors assiette.</strong> Un taux de
              remplacement « de 75 % » s'applique au traitement, non à la rémunération totale.
            </li>
            <li>
              <strong>Fonctionnaire : ne pas regarder son relevé RAFP.</strong> Consultez vos points
              avant d'épargner davantage : vous risquez sinon de faire double emploi.
            </li>
            <li>
              <strong>Indépendant : verser sans marge de trésorerie.</strong> Un PER est bloqué en
              principe jusqu'à la retraite : gardez une épargne disponible à côté.
            </li>
            <li>
              <strong>Indépendant : négliger un Madelin existant.</strong> Vous pouvez le garder ou
              le transférer, après avoir comparé les frais et les conditions des deux contrats.
            </li>
            <li>
              <strong>Cadre : verser sur l'épargne salariale sans lire les frais.</strong> Les
              fonds d'entreprise ont des frais très variables, que l'abondement de l'employeur peut
              toutefois compenser.
            </li>
            <li>
              <strong>Cadre : ignorer le contrat obligatoire.</strong> Comptez votre PER obligatoire
              d'entreprise dans l'estimation de l'écart, sinon vous épargnerez deux fois.
            </li>
          </ol>
          <PourQui
            pour={[
              "Agents publics avec une forte part de primes, qui ont chiffré leur écart",
              "Indépendants sans épargne d'entreprise, prêts à des versements flexibles",
              "Cadres dont le salaire dépasse nettement le plafond de la sécurité sociale",
            ]}
            pasPour={[
              "Épargnants qui n'ont pas encore estimé leur pension de retraite",
              "Personnes qui auraient besoin de l'argent avant la retraite",
              "Ceux qui cherchent un rendement garanti : aucun de ces placements n'en offre un",
            ]}
          />

          <h2 id="verifier">Que vérifier avant de choisir ?</h2>
          <Reponse>
            Vérifiez dans l'ordre : votre estimation de pension, vos droits déjà acquis (RAFP,
            Agirc-Arrco, épargne salariale, contrat obligatoire), votre plafond de déduction
            disponible, les frais et les conditions de sortie des contrats envisagés. Tout figure sur un
            document officiel ou dans une notice.
          </Reponse>
          <ol>
            <li>Consultez votre relevé de carrière et votre estimation sur <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>.</li>
            <li>Listez ce que vous avez déjà (RAFP, PEE, PER collectif, contrat obligatoire, Madelin).</li>
            <li>Chiffrez l'écart avec le taux de remplacement que vous visez, en euros d'aujourd'hui.</li>
            <li>Vérifiez le plafond de déduction du PER et les reports disponibles sur votre avis d'imposition.</li>
            <li>Comparez les frais, les supports et les modalités de sortie de chaque contrat.</li>
            <li>Testez plusieurs rendements avant de fixer un versement mensuel.</li>
          </ol>
          <p>
            Pour estimer votre pension selon votre statut, voir{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">préparer sa retraite : le guide complet</a>.
          </p>

          <h2 id="incertitudes">Les limites de ces calculs</h2>
          <Reponse>
            Les chiffres de ce guide portent sur des profils fictifs. Ils ne tiennent compte ni de
            votre carrière réelle, ni de vos droits exacts au RAFP ou à l'Agirc-Arrco, ni des règles
            qui s'appliqueront le jour de votre départ. Votre relevé de carrière et une étude
            individuelle donnent une réponse plus précise.
          </Reponse>
          <p>
            Les paramètres des régimes évoluent chaque année (valeur du point, plafond de la
            sécurité sociale) et les règles peuvent changer. Les conditions du RAFP, des contrats réservés
            aux agents publics, des contrats Madelin et des PER obligatoires varient selon le contrat et l'entreprise : reportez-vous
            aux notices. Enfin, le taux de remplacement visé de {cible} % sert d'illustration. Le
            vôtre peut être plus haut ou plus bas.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Par où commencer ?</h2>
          <p>
            L'ordre est le même pour les trois statuts : estimez votre écart, recensez ce que vous avez
            déjà, puis choisissez un placement selon la fiscalité, les frais et la date à laquelle vous
            aurez besoin de l'argent. Pour parler de vos propres chiffres, vous pouvez
            demander un <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/retraite-fonctionnaires-completer", "Compléter la retraite d'un fonctionnaire"],
              ["/guide/retraite-independants-per-ou-madelin", "Retraite des indépendants : PER ou Madelin"],
              ["/guide/retraite-cadre-ou-fonctionnaire-comparaison", "Retraite de cadre ou de fonctionnaire : comparaison"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension et son taux de remplacement"],
              ["/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea", "Fiscalité de la retraite par capitalisation"],
              ["/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu", "Combien capitaliser selon l'âge et le revenu"],
            ]}
          />

          <Sources sources={sources} />

          <p>
            Nous avons aussi des guides par métier, pour les <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Mesurez votre écart de retraite à partir de votre relevé de carrière" />
    </>
  );
}
