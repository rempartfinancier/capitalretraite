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
          <span className="eyebrow">Guide · Capitalisation selon le statut</span>
          <h1>Capitaliser sa retraite : fonctionnaires, indépendants, cadres</h1>
          <p className="sub">
            Publié le {V5_MAJ} · mis à jour le {V5_MAJ}. Où se situe le manque de revenu selon
            votre statut, et quelles enveloppes de retraite par capitalisation s'y adaptent.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            le besoin de retraite par capitalisation ne se pose pas au même endroit selon le statut.
            Le fonctionnaire voit sa pension calculée sur le traitement indiciaire détenu depuis au
            moins {CADRE_FONCTIONNAIRE.moisReferenceFonctionnaire} mois, hors primes (taux
            maximal de {pct(CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire)}) ; le cadre du
            privé voit la part de salaire au-delà de {euros(AGIRC_ARRCO.pass2026)} (plafond de la
            sécurité sociale 2026) ne compter que pour la complémentaire Agirc-Arrco ;
            l'indépendant a ses propres régimes obligatoires (base et complémentaire), mais ni épargne salariale ni abondement. Dans nos exemples composites,
            l'écart avec un taux de remplacement de {cible} % représente environ{" "}
            {euros(arr(Math.min(ecartF, ecartC)))} par mois pour le fonctionnaire comme pour le cadre, avant toute
            épargne. Selon l'ERAFP, le RAFP, par capitalisation et obligatoire depuis{" "}
            {V5_FRANCE.rafpCreation}, couvre une partie des primes des agents publics.
          </EnBref>

          <p>
            Trois collègues de {ageProfil} ans, de statuts différents, se demandent la même chose :
            « Ma retraite me suffira-t-elle ? » Une fonctionnaire reçoit une estimation de pension
            honorable mais calculée sur son seul traitement de base ; un cadre découvre que son
            salaire au-delà du plafond de la sécurité sociale rapporte peu de droits ; un
            indépendant constate l'absence d'épargne d'entreprise et d'abondement. Chacun a un manque
            différent, donc des enveloppes naturelles différentes. Ce guide les passe en revue, en
            complément du{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">
              guide complet de la retraite par capitalisation
            </a>
            .
          </p>

          <Sommaire
            items={[
              ["pourquoi-statut", "Pourquoi le statut change-t-il l'enjeu de la capitalisation ?"],
              ["fonctionnaire", "Fonctionnaire : où est le manque, quelles enveloppes ?"],
              ["independant", "Indépendant : quelle capitalisation sans épargne d'entreprise ?"],
              ["cadre", "Cadre du privé : que faire de la tranche au-delà du plafond ?"],
              ["tableau", "Quelle enveloppe pour quel profil ?"],
              ["cas", "Quel effort d'épargne pour combler l'écart ?"],
              ["erreurs", "Quelles erreurs fréquentes selon le statut ?"],
              ["verifier", "Quels points vérifier avant de choisir ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="pourquoi-statut">Pourquoi le statut change-t-il l'enjeu de la capitalisation ?</h2>
          <Reponse>
            Parce que chaque régime obligatoire calcule la pension sur une assiette différente, et
            laisse donc un manque différent. Fonctionnaire : traitement indiciaire, primes à part.
            Cadre : salaire plafonné pour la base, points pour la complémentaire. Indépendant :
            revenu d'activité, sans épargne d'entreprise. La capitalisation vient combler le
            trou propre à chacun.
          </Reponse>
          <Definition terme="Taux de remplacement">
            rapport entre la pension perçue à la retraite et le dernier revenu d'activité (ou un
            revenu de référence). C'est la mesure du manque à combler. Elle se calcule avec
            précision à partir de votre relevé de carrière, comme l'explique le guide{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">
              estimer sa pension de retraite et son taux de remplacement
            </a>
            .
          </Definition>
          <p>
            La retraite par répartition reste, pour chacun de ces statuts, la base du revenu à la
            retraite. La retraite par capitalisation intervient en complément, de façon facultative
            sauf exceptions (RAFP, PER obligatoire d'entreprise). Selon la DREES (édition 2026), les
            dispositifs supplémentaires représentent environ {V5_FRANCE.partPrestationsSupplementairesPct}{" "}
            % des prestations de retraite en France : le niveau de vie à la retraite repose
            principalement sur les régimes obligatoires. La question du statut est donc d'abord celle
            de l'écart par rapport à ces régimes. Pour la comparaison de deux statuts, voir aussi{" "}
            <a href="/guide/retraite-cadre-ou-fonctionnaire-comparaison">
              retraite de cadre ou de fonctionnaire : comparaison
            </a>
            .
          </p>

          <h2 id="fonctionnaire">Fonctionnaire : où est le manque, quelles enveloppes ?</h2>
          <Reponse>
            La pension d'un fonctionnaire se calcule sur le traitement indiciaire détenu depuis au
            moins {CADRE_FONCTIONNAIRE.moisReferenceFonctionnaire} mois, au taux maximal de{" "}
            {pct(CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire)}, primes exclues. Le manque est
            donc d'autant plus grand que la part de primes est élevée. Les enveloppes naturelles :
            le RAFP (déjà obligatoire) et un PER individuel, éventuellement proposé par une
            association réservée aux agents publics.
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
            Le RAFP vise précisément ce manque : régime obligatoire fonctionnant par points et par
            capitalisation depuis {V5_FRANCE.rafpCreation}, il est alimenté par des cotisations sur
            les primes, dans des limites fixées par ses règles. La prestation est versée en rente à
            partir d'un certain nombre de points acquis, et en capital en dessous de ce seuil. Selon l'ERAFP (rapport annuel 2025),
            son actif net atteignait {nf(V5_FRANCE.rafpActifNetMdEur)} Md€ fin 2025 pour{" "}
            {nf(V5_FRANCE.rafpAgentsCotisantsMillions)} millions d'agents cotisants, et son rendement
            annualisé depuis la création s'établissait à {nf(V5_FRANCE.rafpRendementAnnualiseDepuisCreationPct)} %
            ; ces performances passées ne préjugent pas des résultats futurs. Les droits acquis
            dépendent du niveau de primes perçues : un agent à faibles primes obtiendra peu de
            points.
          </p>
          <p>
            Au-delà du RAFP, la capitalisation facultative passe par un PER individuel, y compris un
            PER réservé aux agents publics (actuels ou anciens) et à leurs conjoints, proposé par
            certaines associations, qui fonctionne souvent en points. Les conditions de versement,
            de déduction, de frais et de sortie (rente ou capital) varient selon le contrat : nous
            n'en généralisons pas les règles, et la notice doit être comparée à celle d'un PER
            classique avant tout choix. Pour approfondir, voir{" "}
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
            Un indépendant cotise à ses régimes obligatoires (base et complémentaire) mais ne bénéficie
            d'aucun abondement employeur, sauf s'il emploie des salariés et met en place un plan
            d'épargne salariale, auquel il peut alors adhérer. Le manque se comble surtout par un PER
            individuel, dont les versements sont déductibles dans un plafond propre aux indépendants.
            Les contrats Madelin existants sont maintenus, mais fermés aux nouvelles adhésions.
          </Reponse>
          <p>
            Les artisans et commerçants cotisent à la retraite complémentaire obligatoire des
            indépendants (RCI) ; les professions libérales relèvent d'une section de la CNAVPL (ou de
            la CNBF pour les avocats). Mais, contrairement au salarié, l'indépendant finance seul
            l'intégralité de son effort d'épargne supplémentaire : pas de PEE avec abondement, pas de participation. En contrepartie, la
            déduction des versements sur un PER s'applique aussi, avec un plafond calculé à partir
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
            Le revenu d'un indépendant fluctue : un point à intégrer dans le choix. Un versement
            régulier modeste, complété par des versements ponctuels les bonnes années, évite d'être
            contraint de verser (ou de racheter) dans une mauvaise année. L'assurance-vie et le PEA,
            sans déduction à l'entrée mais disponibles, apportent une souplesse que le PER n'a pas.
            Pour comparer les enveloppes, voir{" "}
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
            Reprenons un cadre composite de rémunération brute {euros(remuC)} par an, salaire
            supposé constant sur {anneesCarriere} ans (carrière complète). La retraite de base, à
            taux plein de {pct(AGIRC_ARRCO.tauxPleinRetraiteDeBase)}, s'applique sur{" "}
            {euros(t1)} : {euros(baseC)} par an. En tranche 1, {pct(AGIRC_ARRCO.tauxCalculPointsT1)}{" "}
            du salaire (jusqu'à {euros(pass)}) donne des points ; en tranche 2, la part de salaire
            comprise entre {euros(pass)} et {euros(remuC)} ({euros(t2)}) en donne à {pct(AGIRC_ARRCO.tauxCalculPointsT2)}.
            Avec une valeur d'achat du point de {AGIRC_ARRCO.valeurAchatPoint2026.toLocaleString("fr-FR", { maximumFractionDigits: 4 })} € et une valeur
            de service de {AGIRC_ARRCO.valeurServicePoint.toLocaleString("fr-FR", { maximumFractionDigits: 4 })} € (novembre 2026), le cadre acquiert
            environ {nf(Math.round(pointsAn))} points par an, soit une complémentaire d'environ{" "}
            {euros(complC)} par an après {anneesCarriere} ans. La pension totale ressort à{" "}
            {euros(pensionC)}, soit environ {nf(Math.round(trC))} % de la rémunération brute. Ce
            calcul ignore les revalorisations passées, les variations de salaire et les
            minorations éventuelles : il donne un ordre de grandeur, pas une estimation.
          </p>
          <p>
            Une partie des cotisations (contributions d'équilibre) ne crée pas de points : elles
            financent l'équilibre du régime, selon ses règles publiées par l'Agirc-Arrco. Le guide{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">
              retraite complémentaire des cadres : calcul
            </a>{" "}
            décompose le calcul pas à pas.
          </p>
          <p>
            Côté capitalisation, trois pistes à examiner. L'épargne salariale : un PEE bloque en
            principe les sommes {V4_EPARGNE_SALARIALE.delaiBlocagePeeAnnees} ans, et les gains
            supportent {pct(V4_EPARGNE_SALARIALE.psGainsPct)} de prélèvements sociaux (barème 2026).
            Un PER collectif, parfois avec abondement de l'employeur. Et, si l'entreprise en a un,
            un contrat de retraite supplémentaire obligatoire (souvent appelé « article 83 », aujourd'hui
            PER obligatoire) dont les règles de sortie sont dans la notice. Selon la DG Trésor, les PER
            obligatoires représentaient {nf(V5_FRANCE.perObligatoireMdEur)} Md€ d'encours fin 2025. Le
            PER individuel complète l'ensemble, avec le plafond disponible. Voir{" "}
            <a href="/guide/debloquer-pee-perco-depart-retraite">
              débloquer un PEE ou un PER collectif au départ en retraite
            </a>
            .
          </p>

          <h2 id="tableau">Quelle enveloppe pour quel profil ?</h2>
          <Reponse>
            Il n'existe pas d'enveloppe universelle : le fonctionnaire s'appuie d'abord sur le RAFP
            puis un PER ; l'indépendant sur un PER individuel et l'assurance-vie ; le cadre sur
            l'épargne salariale, le PER collectif puis un PER ou une assurance-vie. Les enveloppes
            comptent moins que leur adéquation à votre situation.
          </Reponse>
          <Tableau
            legende="Où est le manque, quelles enveloppes naturelles, quels points de vigilance, selon le statut"
            colonnes={["Profil", "Où est le manque", "Enveloppes naturelles", "Points de vigilance"]}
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
            Pour une vue d'ensemble de ces enveloppes (existence, périmètre, fiscalité), voir{" "}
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
            Dans nos exemples composites, combler un écart de {euros(arr(ecartF))} à {euros(ecartI)} par
            mois pendant {dureeRetraite} ans demande, à {ageProfil} ans, de verser quelques centaines
            d'euros par mois selon le scénario de rendement réel (0, 2 ou 4 %). Plus le rendement
            est faible, plus l'effort grimpe.
          </Reponse>
          <p>
            <strong>Hypothèses (illustratif, sans lien avec un cas réel).</strong> Trois profils de{" "}
            {ageProfil} ans partant à {V5_SCENARIOS.ageDepart} ans, soit {annees} ans de
            versements mensuels constants, puis un revenu complémentaire pendant {dureeRetraite} ans,
            en euros constants (pouvoir d'achat d'aujourd'hui). L'écart à combler est : fonctionnaire,{" "}
            {euros(arr(ecartF))} par mois (écart entre {cible} % de la rémunération et la pension
            civile à taux maximal, avant RAFP) ; cadre, environ {euros(arr(ecartC))} par mois (même cible,
            calcul ci-dessus, valeur calculée arrondie à la dizaine) ; indépendant, {euros(ecartI)} par mois (hypothèse de départ, sans
            calcul de pension). Les rendements réels sont ceux des scénarios défavorable (
            {pct(V5_SCENARIOS.defavorable.rendementReelPct)}), médian (
            {pct(V5_SCENARIOS.median.rendementReelPct)}) et favorable (
            {pct(V5_SCENARIOS.favorable.rendementReelPct)}), nets de frais et d'inflation. Ce ne
            sont pas des prévisions.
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
            <strong>Lecture.</strong> Pour le fonctionnaire du scénario médian, le capital à
            constituer est d'environ {euros(arr(calc(arr(ecartF), V5_SCENARIOS.median.rendementReelPct).capital))}, atteint par
            un versement de {euros(calc(arr(ecartF), V5_SCENARIOS.median.rendementReelPct).versement)} par mois pendant{" "}
            {annees} ans. Dans le scénario défavorable (rendement réel nul), il faut verser{" "}
            {euros(calc(arr(ecartF), V5_SCENARIOS.defavorable.rendementReelPct).versement)} par mois :
            le rendement n'apporte rien, seul l'effort compte ; un rendement réel négatif, qui alourdirait encore l'effort, reste possible, car 0 % n'est pas un plancher. Dans le scénario favorable, l'effort
            tombe à {euros(calc(arr(ecartF), V5_SCENARIOS.favorable.rendementReelPct).versement)}, sans
            que ce rendement soit garanti. Pour affiner selon votre âge, voir{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">
              combien capitaliser pour sa retraite selon l'âge et le revenu
            </a>{" "}
            et <a href="/simulateur-retraite">le simulateur de retraite</a>.
          </p>
          <div className="note">
            <p>
              Ces montants sont des illustrations pédagogiques ({V5_MAJ}), sans promesse de
              rendement. Les placements en unités de compte ou en actions présentent un risque de
              perte en capital. Les calculs ignorent la fiscalité, les frais et la réversion, et
              traitent la pension comme un montant brut.
            </p>
          </div>
          <ARetenir
            points={[
              "Le manque de retraite n'est pas le même selon le statut : primes pour le fonctionnaire, tranche au-delà du plafond pour le cadre, pas d'épargne d'entreprise ni d'abondement pour l'indépendant.",
              "Le RAFP est la capitalisation obligatoire des agents publics, mais ses droits dépendent des primes perçues.",
              "L'écart se chiffre d'abord avec votre relevé de carrière et info-retraite.fr, avant de choisir une enveloppe.",
              "L'effort d'épargne dépend beaucoup du rendement réel, qui n'est pas garanti : tester plusieurs scénarios.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs fréquentes selon le statut ?</h2>
          <Reponse>
            Les erreurs fréquentes : épargner sans connaître son écart de pension, ignorer le RAFP
            ou l'épargne salariale déjà acquis, choisir un contrat réservé à un statut sans
            comparer ses frais, et supposer que le taux de remplacement actuel durera jusqu'à la
            liquidation.
          </Reponse>
          <ol>
            <li>
              <strong>Fonctionnaire : oublier que les primes sont hors assiette.</strong> Un taux de
              remplacement « de 75 % » s'applique au traitement, non à la rémunération totale.
            </li>
            <li>
              <strong>Fonctionnaire : ne pas regarder son relevé RAFP.</strong> Les points acquis
              se consultent ; épargner avant de les connaître peut faire double emploi.
            </li>
            <li>
              <strong>Indépendant : verser sans marge de trésorerie.</strong> Un PER est bloqué en
              principe jusqu'à la retraite ; il vaut mieux garder une épargne disponible.
            </li>
            <li>
              <strong>Indépendant : négliger un Madelin existant.</strong> Il peut être conservé ou
              transféré ; les frais et conditions se comparent contrat par contrat.
            </li>
            <li>
              <strong>Cadre : verser sur l'épargne salariale sans lire les frais.</strong> Les
              fonds d'entreprise ont des frais très variables ; l'abondement de l'employeur peut
              toutefois changer la donne.
            </li>
            <li>
              <strong>Cadre : ignorer le contrat obligatoire.</strong> Un PER obligatoire d'entreprise
              se prend en compte dans l'estimation de l'écart, sinon on épargne deux fois.
            </li>
          </ol>
          <PourQui
            pour={[
              "Agents publics avec une forte part de primes, conscients de l'écart",
              "Indépendants sans épargne d'entreprise, prêts à des versements flexibles",
              "Cadres dont le salaire dépasse nettement le plafond de la sécurité sociale",
            ]}
            pasPour={[
              "Épargnants qui n'ont pas encore estimé leur pension de retraite",
              "Personnes qui auraient besoin de l'argent avant la retraite",
              "Ceux qui cherchent un rendement garanti : aucune enveloppe n'en offre un",
            ]}
          />

          <h2 id="verifier">Quels points vérifier avant de choisir ?</h2>
          <Reponse>
            Vérifiez dans l'ordre : votre estimation de pension, vos droits déjà acquis (RAFP,
            Agirc-Arrco, épargne salariale, contrat obligatoire), votre plafond de déduction
            disponible, les frais et les conditions de sortie des contrats envisagés. Chacun se
            vérifie sur un document officiel ou une notice.
          </Reponse>
          <ol>
            <li>Consulter le relevé de carrière et l'estimation sur <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>.</li>
            <li>Lister les dispositifs déjà en place (RAFP, PEE, PER collectif, contrat obligatoire, Madelin).</li>
            <li>Chiffrer l'écart avec un taux de remplacement visé, en euros d'aujourd'hui.</li>
            <li>Vérifier le plafond de déduction du PER et les reports disponibles sur l'avis d'imposition.</li>
            <li>Comparer frais, supports et modalités de sortie de chaque contrat.</li>
            <li>Tester la sensibilité au rendement (scénarios) avant de fixer un versement mensuel.</li>
          </ol>
          <p>
            L'estimation de pension des statuts est détaillée dans{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">préparer sa retraite : le guide complet</a>.
          </p>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <Reponse>
            Nous ne connaissons ni votre carrière réelle, ni les règles qui s'appliqueront à votre
            départ, ni vos droits exacts au RAFP ou à l'Agirc-Arrco. Les chiffres de ce guide sont
            des ordres de grandeur sur des profils composites ; ils ne remplacent ni un relevé ni une
            étude individuelle.
          </Reponse>
          <p>
            Les paramètres des régimes évoluent chaque année (valeur du point, plafond de la
            sécurité sociale) et les règles peuvent changer. Les conditions du RAFP, des contrats réservés
            aux agents publics, des contrats Madelin et des PER obligatoires varient selon le contrat et l'entreprise : nous
            ne les chiffrons pas ici et renvoyons aux notices. Le rendement du RAFP est passé, et ne
            préjuge pas du futur. Enfin, notre taux de remplacement visé de {cible} % est un repère
            d'illustration, non une norme.
          </p>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le statut décide de l'endroit où la retraite par répartition laisse un manque, et donc
            de la capitalisation utile. Le fonctionnaire a un taux de remplacement qui dépend de sa
            part de primes, le cadre voit la part de salaire au-delà du plafond couverte par la seule complémentaire, et
            l'indépendant finance seul son épargne supplémentaire. Dans les trois cas, l'ordre est le même :
            estimer l'écart, recenser l'existant, puis choisir l'enveloppe selon la fiscalité, les
            frais et la liquidité. Pour passer des moyennes à vos chiffres, le{" "}
            <a href="/bilan-retraite">bilan retraite</a> permet d'en discuter.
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
            Pour prolonger cette lecture : les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Votre écart de retraite se mesure avec votre relevé, pas avec une moyenne." />
    </>
  );
}
