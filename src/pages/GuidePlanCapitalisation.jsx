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
  COUPLE_TRANSMISSION,
  FISCALITE,
  FRAIS_TYPES,
  PER_PLAFOND,
  RENDEMENTS,
  SIMU_DEFAUTS,
  V4_EPARGNE_SALARIALE,
  V5_COR,
  V5_MAJ,
  V5_PLAN_EXEMPLE,
  V5_SCENARIOS,
  AV_RACHAT,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalConstitue, renteDepuisCapital } from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/plan.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const SC = [D, M, F];
const P = V5_PLAN_EXEMPLE;
const V = P.versementsMensuels;
const N = P.horizonAnnees;
const AGE_DEP = V5_SCENARIOS.ageDepart;
const AGE_DEBUT = AGE_DEP - N;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const REF = V5_SCENARIOS.versementMensuelRef;
const TMI = SIMU_DEFAUTS.tmiActuelle;
const PS = FISCALITE.prelevementsSociaux;
const FE = FRAIS_TYPES;
const pc = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " %";
const fourchette = (a, b) => `${a.toLocaleString("fr-FR")} à ${b.toLocaleString("fr-FR")} %`;

// Plan chiffré : trois enveloppes financières. La SCPI est traitée à part (frais d'entrée, loyers imposés chaque année).
const TOTAL_MENSUEL = V.per + V.assuranceVie + V.pea;
const arr = (n) => Math.round(n / 100) * 100;
const TOTAL_VERSE = TOTAL_MENSUEL * 12 * N;
const cap = (v, s) => capitalConstitue(v, s.rendementReelPct, N);
const capTotal = (s) => cap(TOTAL_MENSUEL, s);
const complement = (s) => renteDepuisCapital(capTotal(s), s.rendementReelPct, DUREE);
const economiePerAn = (V.per * 12 * TMI) / 100;
const effortNetPer = V.per * (1 - TMI / 100);
const fraisInternet = {
  min: FE.contratInternet.gestionAnnuelle.min + FE.contratInternet.fraisSupports.min,
  max: FE.contratInternet.gestionAnnuelle.max + FE.contratInternet.fraisSupports.max,
};

// Part des versements dans le capital final (versement de référence), selon la durée d'épargne.
const partVersements = (n, s) => Math.round(((REF * 12 * n) / capitalConstitue(REF, s.rendementReelPct, n)) * 100);

// Couple : un foyer marié ou pacsé n'a qu'une TMI ; deux TMI différentes ne valent que pour des concubins imposés séparément.
const C = COUPLE_TRANSMISSION;
const econFoyer = (C.versementPerExemple * TMI) / 100;
const econHaut = (C.versementPerExemple * C.tmiConjointHaut) / 100;
const econBas = (C.versementPerExemple * C.tmiConjointBas) / 100;

// SCPI détenue en direct, hors plan chiffré : capital avant revenus imposés, après frais d'entrée (majorant).
const scpiApresFrais = (s, fraisPct) => cap(V.immobilier, s) * (1 - fraisPct / 100);

// Effet des frais : même versement de référence, 3 niveaux de frais (cf. V5_SCENARIOS). Convention commune du cluster :
// rendement brut converti en rendement réel (euros constants), dont on soustrait simplement les frais annuels.
const FR = V5_SCENARIOS.fraisAnnuelsComparaisonPct;
const brut = V5_SCENARIOS.rendementBrutFraisPct;
const INFL = V5_SCENARIOS.inflationPct;
const reelAvantFrais = ((1 + brut / 100) / (1 + INFL / 100) - 1) * 100;
const capFrais = (f) => capitalConstitue(REF, reelAvantFrais - f, N);

const sources = pickSources(
  "infoRetraite",
  "assuranceRetraite",
  "cor2026",
  "drees2026Fiche",
  "spPerDeduction",
  "spAvRachat",
  "spPea",
  "spPrelevementsSociaux",
  "amfEpargnants"
);

export default function GuidePlanCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Retraite par capitalisation · Passer à l'action</span>
          <h1>Construire sa retraite par capitalisation : plan pas à pas</h1>
          <p className="sub">
            Publié le {V5_MAJ} · mis à jour le {V5_MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la partie épargne d'une retraite par capitalisation se construit en six étapes : chiffrer l'écart
            à combler, constituer une épargne de précaution, choisir et combiner les enveloppes, choisir
            les supports, automatiser puis réviser, et préparer la sortie. Dans un exemple composite de{" "}
            {euros(TOTAL_MENSUEL)} par mois pendant {N} ans sur trois enveloppes financières, le capital serait
            d'environ {euros(arr(capTotal(D)))}, {euros(arr(capTotal(M)))} ou {euros(arr(capTotal(F)))} selon trois
            scénarios d'illustration, et il pourrait être inférieur aux versements si le rendement réel était
            négatif. Ce sont des hypothèses, pas des prévisions.
          </EnBref>

          <p>
            Vous avez {AGE_DEBUT} ans, une carrière régulière et l'envie de « faire quelque chose » pour
            votre retraite, sans savoir par où commencer : PER, assurance-vie, SCPI, ETF ? Les questions
            tombent dans le désordre. Ce guide les remet dans l'ordre. Il ne dit pas quoi acheter : il
            décrit une méthode, ses coûts réels et ses limites, pour que vous puissiez en discuter
            chiffres en main. Il ne traite que la partie épargne investie. Pour le tableau d'ensemble
            (droits à pension, transmission, protection du conjoint), voyez{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">préparer sa retraite : le guide complet en 7 étapes</a>.
            Le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            en pose le cadre général.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["etapes", "Les six étapes en un coup d'œil"],
              ["etape-1", "Étape 1 : chiffrer l'écart à combler"],
              ["etape-3", "Étape 2 : l'épargne de précaution"],
              ["etape-4", "Étape 3 : choisir et combiner les enveloppes"],
              ["etape-5", "Étape 4 : choisir les supports"],
              ["etape-6", "Étape 5 : automatiser et réviser"],
              ["etape-7", "Étape 6 : préparer la sortie"],
              ["couple", "En couple ou en famille"],
              ["tard-tot", "Commencer tard, tôt, ou jeune"],
              ["exemple", "Exemple d'un plan composite sur 20 ans, SCPI à part"],
              ["erreurs", "Les 10 erreurs fréquentes"],
              ["checklist", "Check-list"],
              ["pour-qui", "Pour qui, pour qui pas"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="etapes">Comment construire sa partie épargne en six étapes ?</h2>
          <Reponse>
            On procède dans l'ordre : chiffrer l'écart entre la pension attendue et le revenu visé,
            sécuriser une réserve disponible, puis seulement choisir enveloppes et
            supports, automatiser les versements, et organiser la sortie. Inverser l'ordre, par exemple
            commencer par un produit, est l'erreur la plus courante.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            mécanisme dans lequel on épargne pendant la vie active et où le capital constitué, avec ses
            gains éventuels, finance un revenu à la retraite. Ici, le revenu futur dépend donc de
            ce que l'on a mis de côté et de ce que ces sommes auront rapporté, non d'un droit acquis.
          </Definition>
          <ol>
            <li><strong>Chiffrer l'écart à combler</strong> : pension estimée, complément visé en euros constants, horizon.</li>
            <li><strong>Constituer une épargne de précaution</strong> avant d'immobiliser quoi que ce soit.</li>
            <li><strong>Choisir et combiner les enveloppes</strong> : PER, assurance-vie, PEA, épargne salariale, immobilier.</li>
            <li><strong>Choisir les supports</strong> : ETF ou fonds actifs, fonds euros, unités de compte, gestion pilotée ou libre.</li>
            <li><strong>Automatiser et réviser</strong> : versement mensuel, revue annuelle, désensibilisation avec l'âge.</li>
            <li><strong>Préparer la sortie</strong> : ordre de retrait, fiscalité, rente ou capital.</li>
          </ol>

          <h2 id="etape-1">Étape 1 : comment chiffrer l'écart à combler ?</h2>
          <Reponse>
            Il faut connaître la pension que vous pouvez raisonnablement attendre des régimes
            obligatoires, puis fixer un complément mensuel en euros constants et un horizon. Le portail officiel info-retraite.fr donne votre relevé de carrière et une
            estimation de pension. Vérifiez qu'aucune période n'y manque : un trimestre oublié modifie
            l'écart à combler.
          </Reponse>
          <p>
            Selon le COR (rapport de juin 2026), la pension moyenne représente {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} du
            revenu d'activité moyen en 2025, et ce rapport descend à {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070
            dans son scénario de référence. Ce sont des moyennes, qui ne disent rien de votre cas :
            votre taux de remplacement dépend de votre carrière et de votre statut. Notre guide sur{" "}
            <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">l'estimation de la pension et du taux de remplacement</a>{" "}
            détaille la méthode, et <a href="/guide/verifier-releve-de-carriere-retraite">la vérification du relevé de carrière</a>{" "}
            explique comment repérer les trimestres manquants.
          </p>
          <ul>
            <li>Téléchargez votre relevé sur info-retraite.fr et vérifiez années, employeurs, trimestres.</li>
            <li>Lancez l'estimation de pension à l'âge visé, puis à un âge plus tardif : la différence est instructive.</li>
            <li>Notez la pension nette estimée : c'est la base du complément à viser.</li>
          </ul>
          <p>
            Le complément se fixe en euros constants, c'est-à-dire en pouvoir d'achat d'aujourd'hui, avec un
            horizon : l'âge de début de l'épargne et l'âge de départ. Ces deux paramètres déterminent
            l'effort mensuel à fournir, bien plus que le choix d'un produit précis. Le raisonnement part de la dépense, pas du capital : de combien de revenu mensuel ai-je
            besoin à la retraite, et que couvre déjà la pension estimée ? L'écart est le complément à
            financer. Raisonner en euros constants évite l'illusion monétaire : {euros(V5_SCENARIOS.complementsMensuelsVisesEur[1])} dans
            vingt ans n'achèteront pas la même chose qu'aujourd'hui, car l'inflation érode le pouvoir
            d'achat. Les montants de capital correspondants, selon l'âge et trois scénarios, figurent dans le guide{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser pour sa retraite</a>{" "}
            ; nous ne les répétons pas ici. Pour tester vos propres chiffres, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="etape-3">Étape 2 : faut-il une épargne de précaution avant de capitaliser ?</h2>
          <Reponse>
            Oui, dans la plupart des situations. Le repère usuel est de {P.precautionMois.min} à{" "}
            {P.precautionMois.max} mois de dépenses courantes disponibles et sans risque de perte en
            capital. Ce n'est pas une règle légale. Sans réserve, un imprévu oblige à retirer des
            placements au mauvais moment, ou à renoncer à un PER bloqué.
          </Reponse>
          <p>
            Cette réserve se place sur des supports immédiatement disponibles, par exemple des livrets
            réglementés ou un fonds en euros d'assurance-vie, selon votre situation. Elle n'est pas
            destinée à rapporter : elle sert à ne pas être contraint de vendre. Elle se module : un
            revenu stable et deux salaires ne demandent pas la même réserve qu'un revenu irrégulier de
            travailleur indépendant. Les enveloppes de capitalisation les plus efficaces fiscalement sont
            souvent les moins disponibles : c'est une raison de plus de constituer la réserve en premier.
          </p>

          <h2 id="etape-4">Étape 3 : quelles enveloppes choisir et comment les combiner ?</h2>
          <Reponse>
            Aucune enveloppe ne fait tout. Le PER sert à épargner jusqu'à la retraite avec une déduction
            fiscale, l'assurance-vie à rester souple et à transmettre, le PEA à investir en actions, l'épargne
            salariale à profiter de l'abondement de l'employeur, l'immobilier à diversifier. On les combine
            selon sa fiscalité, sa liquidité et son horizon.
          </Reponse>
          <Tableau
            legende="Enveloppe, rôle et limite principale"
            colonnes={["Enveloppe", "Rôle dans le plan", "Limite principale"]}
            lignes={[
              [
                "PER",
                `Épargne retraite ; versements volontaires déductibles dans la limite d'un plafond (${PER_PLAFOND.tauxRevenusActivite} % des revenus d'activité, avec plancher)`,
                "Argent bloqué jusqu'à la retraite sauf cas de déblocage anticipé ; imposition à la sortie",
              ],
              [
                "Assurance-vie",
                "Épargne souple, fonds en euros et unités de compte, transmission via la clause bénéficiaire",
                `Fiscalité avantageuse surtout après ${AV_RACHAT.dureeTauxReduitAnnees} ans ; frais du contrat et des supports`,
              ],
              [
                "PEA",
                `Investissement en actions européennes, dont ETF éligibles, avec exonération d'impôt sur le revenu après ${FISCALITE.peaExonerationIRApres} ans`,
                `Univers limité, plafond de versements, pas de fonds euros ; retrait avant ${FISCALITE.peaExonerationIRApres} ans pénalisé`,
              ],
              [
                "Épargne salariale (PEE, PER collectif)",
                "Abondement éventuel de l'employeur, frais souvent pris en charge par l'entreprise",
                `Blocage de ${V4_EPARGNE_SALARIALE.delaiBlocagePeeAnnees} ans pour le PEE ; choix de fonds restreint`,
              ],
              [
                "Immobilier (SCPI, LMNP)",
                "Diversification et revenus complémentaires, en renvoi vers les guides dédiés",
                `Concentration, liquidité faible, frais d'entrée élevés (SCPI : ${fourchette(FE.scpiEntree.min, FE.scpiEntree.max)})`,
              ],
            ]}
          />
          <p>
            Pour comparer deux enveloppes face à face, voyez{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>,{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER</a> et le panorama{" "}
            <a href="/guide/meilleure-enveloppe-retraite">meilleure enveloppe pour sa retraite</a>.
          </p>

          <h3>Un arbre de décision en questions</h3>
          <p>
            Ces questions ne remplacent pas une analyse personnalisée ; elles servent à repérer les
            points à discuter. Répondez dans l'ordre.
          </p>
          <Tableau
            legende="Arbre de décision : questions à se poser"
            colonnes={["Question", "Si oui", "Si non"]}
            lignes={[
              [
                "Ai-je une épargne de précaution disponible ?",
                "Passer à la question suivante",
                "La constituer d'abord (étape 2)",
              ],
              [
                "Mon employeur propose-t-il un abondement en épargne salariale ?",
                "À étudier : l'abondement est un apport supplémentaire, en contrepartie d'un blocage et d'un choix de fonds limité",
                "Passer à la question suivante",
              ],
              [
                `Ma tranche marginale d'imposition (TMI) est-elle élevée (par exemple ${pct(TMI)} ou plus) ?`,
                "Le PER mérite examen : la déduction pèse davantage, mais l'imposition à la sortie reste à anticiper",
                "La déduction est moins déterminante : assurance-vie ou PEA gardent plus de souplesse",
              ],
              [
                "Ai-je besoin de pouvoir récupérer l'argent avant la retraite ?",
                "Privilégier des enveloppes disponibles (assurance-vie, PEA) plutôt qu'un PER",
                "Un PER devient plus cohérent avec l'objectif retraite",
              ],
              [
                "Veux-je transmettre un capital à des proches ?",
                "L'assurance-vie et sa clause bénéficiaire sont à examiner",
                "Pas de contrainte particulière à ce stade",
              ],
              [
                "Suis-je prêt à une forte concentration et à une faible liquidité ?",
                "L'immobilier (SCPI, LMNP) peut s'étudier en complément, en renvoi vers les guides dédiés",
                "Rester sur des supports financiers diversifiés",
              ],
            ]}
          />
          <p>
            Pour l'immobilier, voyez nos guides{" "}
            <a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</a> et{" "}
            <a href="/guide/immobilier-et-retraite-guide-complet">immobilier et retraite</a>. Pour comparer
            des véhicules immobiliers, un lien vers un site partenaire du réseau :{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">immobilierpassif.com</a>
            ; et, pour s'informer sur les SCPI, un autre lien vers un site partenaire du réseau :{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>.
            Ces liens ne constituent ni un classement ni une recommandation de produit.
          </p>

          <h2 id="etape-5">Étape 4 : quels supports choisir (ETF, fonds actifs, fonds euros) ?</h2>
          <Reponse>
            L'enveloppe est un contenant ; le support est ce qu'il contient. Les frais des supports pèsent
            lourd sur vingt ans. Les ETF coûtent en général moins cher que les fonds actifs, les fonds
            en euros limitent le risque mais rapportent moins, les unités de compte exposent à une perte
            en capital.
          </Reponse>
          <Tableau
            legende="Ordres de grandeur de frais annuels (à vérifier contrat par contrat)"
            colonnes={["Poste", "Fourchette indicative"]}
            lignes={[
              ["Frais courants d'un ETF actions de grande taille", `${fourchette(FE.etf.fraisCourants.min, FE.etf.fraisCourants.max)} par an`],
              ["Frais courants d'un fonds actions de gestion active", `${fourchette(FE.fondsActionsClassiques.fraisCourants.min, FE.fondsActionsClassiques.fraisCourants.max)} par an`],
              ["Gestion annuelle d'un contrat d'assurance-vie en ligne", `${fourchette(FE.contratInternet.gestionAnnuelle.min, FE.contratInternet.gestionAnnuelle.max)} par an`],
              ["Gestion annuelle d'un contrat bancaire traditionnel", `${fourchette(FE.contratBancaireTraditionnel.gestionAnnuelle.min, FE.contratBancaireTraditionnel.gestionAnnuelle.max)} par an`],
              ["Surcoût d'une gestion pilotée (mandat)", `${fourchette(FE.gestionPiloteeSurcout.min, FE.gestionPiloteeSurcout.max)} par an, en plus des frais des fonds`],
            ]}
          />
          <p>
            Pour mesurer l'effet, prenons {euros(REF)} par mois pendant {N} ans avec un rendement brut de{" "}
            {pct(brut)} par an avant inflation, soit environ {pc(reelAvantFrais)} en rendement réel avant frais
            (hypothèse d'illustration). On soustrait les frais annuels de ce rendement réel. Avec des frais annuels de{" "}
            {pct(FR.faibles)}, le capital atteint {euros(capFrais(FR.faibles))} en euros constants ; avec {pct(FR.moyens)}, {euros(capFrais(FR.moyens))} ;
            avec {pct(FR.eleves)}, {euros(capFrais(FR.eleves))}. L'écart entre frais faibles et élevés est de{" "}
            {euros(capFrais(FR.faibles) - capFrais(FR.eleves))}, soit environ{" "}
            {pct(Math.round(((capFrais(FR.faibles) - capFrais(FR.eleves)) / capFrais(FR.faibles)) * 100))} du capital. Un fonds actif plus cher peut se
            justifier, mais ne garantit pas de surperformance : comparez à l'avance.
          </p>
          <ul>
            <li>
              <strong>ETF ou fonds actifs</strong> : voyez{" "}
              <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs pour la retraite</a>.
            </li>
            <li>
              <strong>Fonds euros ou unités de compte</strong> : le fonds en euros est présenté comme une
              épargne à capital garanti par l'assureur, avec un rendement indicatif de{" "}
              {pct(RENDEMENTS.fondsEuros.min)} à {pct(RENDEMENTS.fondsEuros.max)} en {RENDEMENTS.fondsEuros.periode} ;
              les unités de compte ne garantissent pas le capital.
            </li>
            <li>
              <strong>Gestion pilotée ou libre</strong> : voyez{" "}
              <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a> ; la
              pilotée délègue les arbitrages contre un surcoût, la libre demande du temps et de la discipline.
            </li>
          </ul>

          <h2 id="etape-6">Étape 5 : comment automatiser et réviser son plan ?</h2>
          <Reponse>
            Mettez en place un virement mensuel programmé, puis faites une revue par an : montant versé,
            frais, répartition, objectif. Avec l'âge, on réduit progressivement la part des supports les
            plus volatils, c'est la désensibilisation. L'automatisation limite le risque de renoncer ou de
            vouloir « jouer » le marché.
          </Reponse>
          <p>
            Verser chaque mois à date fixe a un avantage pratique : on investit sans décider chaque fois.
            Cela ne garantit ni gain ni protection contre la baisse. Une fois par an, relisez : le
            montant versé correspond-il à l'objectif ? Les frais ont-ils changé ? La répartition a-t-elle
            dérivé ? La situation familiale ou professionnelle a-t-elle évolué ?
          </p>
          <Tableau
            legende="Désensibilisation avec l'âge : principe général, non recommandation"
            colonnes={["Horizon avant la retraite", "Priorité du plan", "Orientation générale"]}
            lignes={[
              ["Long (plus de 15 ans)", "Faire croître le capital", "Part plus importante de supports à risque, avec acceptation des fortes variations"],
              ["Moyen (5 à 15 ans)", "Équilibrer croissance et protection", "Réduction progressive de la part des supports les plus volatils"],
              ["Court (moins de 5 ans)", "Protéger ce qui est constitué", "Sécuriser davantage, car une baisse tardive est difficile à rattraper"],
            ]}
          />
          <p>
            La gestion pilotée peut appliquer cette désensibilisation automatiquement ; en gestion libre,
            c'est à vous de la programmer. Dans les deux cas, ce n'est pas une garantie.
          </p>

          <h2 id="etape-7">Étape 6 : comment préparer la sortie ?</h2>
          <Reponse>
            La sortie se prépare avant la retraite : dans quel ordre retirer, avec quelle fiscalité, en
            capital, en rente ou en retraits programmés. Le même capital ne coûte pas le même impôt selon
            l'enveloppe et la date d'ouverture. Planifier l'ordre de retrait évite de payer plus que nécessaire.
          </Reponse>
          <p>
            La fiscalité de sortie diffère selon l'enveloppe : la sortie d'un PER en capital n'est pas
            traitée comme le rachat d'une assurance-vie après {AV_RACHAT.dureeTauxReduitAnnees} ans, ni comme
            un retrait du PEA. Le guide{" "}
            <a href="/guide/ordre-de-decaissement-retraite">ordre de décaissement à la retraite</a> détaille
            la logique, et <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>{" "}
            compare deux façons de transformer un capital en revenu.
          </p>

          <ARetenir
            points={[
              "Un plan se construit dans l'ordre : écart à combler, réserve, enveloppes, supports, automatisation, sortie.",
              "Les frais et la durée comptent davantage que le produit « à la mode ».",
              "La désensibilisation et la revue annuelle font partie du plan, pas d'une option.",
              "Aucun scénario n'est garanti : le capital peut être inférieur aux versements.",
            ]}
          />

          <h2 id="couple">Comment capitaliser en couple ou en famille ?</h2>
          <Reponse>
            À deux, chacun a son propre plafond de déduction (mutualisable entre conjoints mariés ou pacsés),
            et l'on peut organiser la protection du conjoint via la clause bénéficiaire et la réversion. Pour un
            couple marié ou pacsé, une seule tranche d'imposition s'applique au foyer, quel que soit le conjoint qui verse.
            L'équilibre entre conjoints se discute : l'argent d'un PER est personnel.
          </Reponse>
          <p>
            Pour un couple marié ou pacsé, l'économie d'impôt dépend de la tranche d'imposition du foyer, quel
            que soit le conjoint qui verse : {euros(C.versementPerExemple)} versés sur un PER à {pct(TMI)} font
            économiser {euros(econFoyer)} (hypothèse d'illustration, dans les limites des plafonds, qui sont individuels
            mais mutualisables, case 6QR de la déclaration). Pour des concubins, imposés séparément, chacun déduit de
            son propre revenu : {euros(econHaut)} à {pct(C.tmiConjointHaut)} contre {euros(econBas)} à{" "}
            {pct(C.tmiConjointBas)}. Sur l'assurance-vie après {AV_RACHAT.dureeTauxReduitAnnees} ans, l'abattement annuel sur les gains
            est de {euros(FISCALITE.avAbattementAnnuelSeul)} pour une personne seule et {euros(FISCALITE.avAbattementAnnuelCouple)} pour un
            couple soumis à imposition commune. Cela ne dit pas qu'il faut égaliser les patrimoines : l'équité
            entre conjoints, le régime matrimonial et la transmission pèsent aussi.
          </p>
          <ul>
            <li>Vérifier chaque clause bénéficiaire : elle détermine qui reçoit le capital d'une assurance-vie.</li>
            <li>S'informer sur la réversion : les droits du conjoint survivant varient selon les régimes.</li>
            <li>Décider ensemble de l'horizon : un couple peut avoir deux dates de départ différentes.</li>
          </ul>
          <p>
            Voyez le guide dédié{" "}
            <a href="/guide/epargne-retraite-en-couple-et-transmission">épargne retraite en couple et transmission</a>{" "}
            et celui sur <a href="/guide/pension-de-reversion-conditions-demarche">la pension de réversion</a>.
          </p>

          <h2 id="tard-tot">Que faire quand on commence tard (50-55 ans) ou tôt (30 ans) ?</h2>
          <Reponse>
            Commencer tard demande plus d'effort et réduit la marge d'erreur ; commencer tôt rend l'effort mensuel
            plus faible ; en contrepartie, une part plus importante du capital final dépend des rendements, qui ne
            sont pas garantis. Dans les deux cas, on ne rattrape pas le temps par
            la prise de risque : on ajuste le versement, l'âge de départ ou le complément visé.
          </Reponse>
          <p>
            Pour {euros(REF)} versés par mois, la part des versements dans le capital final illustre le rôle
            du temps. Plus l'horizon est long, plus les gains, s'il y en a, pèsent dans le résultat.
          </p>
          <Tableau
            legende={`Part des versements dans le capital final (${euros(REF)} par mois)`}
            colonnes={["Début de l'épargne", ...SC.map((s) => `Scénario ${s.libelle}`)]}
            lignes={[
              [`${AGE_DEP - P.departTotAnnees} ans (${P.departTotAnnees} ans d'épargne)`, ...SC.map((s) => pct(partVersements(P.departTotAnnees, s)))],
              [`${AGE_DEP - P.decouvertTardAnnees} ans (${P.decouvertTardAnnees} ans d'épargne)`, ...SC.map((s) => pct(partVersements(P.decouvertTardAnnees, s)))],
            ]}
          />
          <p>
            Lecture : dans le scénario défavorable (rendement réel de {pct(D.rendementReelPct)}, qui n'est pas un plancher : un rendement négatif reste possible),
            les versements sont tout juste restitués, sans gain ; dans
            le scénario favorable, les gains représentent une part importante du capital après {P.departTotAnnees} ans,
            et une part nettement plus faible après {P.decouvertTardAnnees} ans.
          </p>
          <ul>
            <li>
              <strong>À 50-55 ans</strong> : réviser l'objectif, envisager un départ plus tardif, vérifier la
              pension et d'éventuels trimestres à racheter. Voir{" "}
              <a href="/guide/preparer-sa-retraite-a-50-ans">préparer sa retraite à 50 ans</a> et{" "}
              <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">fonds euros ou unités de compte à 55 ans</a>.
            </li>
            <li>
              <strong>À 30 ans, et pour les jeunes</strong> : de petits versements automatiques, après une réserve,
              sur des enveloppes souples ; la retraite semble lointaine, mais c'est le moment où l'effort est
              le moins lourd. Voir <a href="/guide/preparer-sa-retraite-a-40-ans">préparer sa retraite à 40 ans</a>{" "}
              et <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien épargner selon l'âge</a>.
            </li>
          </ul>

          <h2 id="exemple">À quoi ressemble un plan composite sur 20 ans, avec frais et fiscalité ?</h2>
          <Reponse>
            Voici un plan à trois enveloppes financières de {euros(TOTAL_MENSUEL)} par mois sur {N} ans, avec frais et
            fiscalité de sortie résumés en une ligne chacune. La SCPI, dont les frais d'entrée et la fiscalité
            annuelle diffèrent, est traitée à part. Le résultat varie sensiblement selon
            le scénario : c'est la raison d'être de ces fourchettes. Exemple illustratif, sans lien avec un cas réel.
          </Reponse>
          <p>
            Hypothèses affichées : épargne de {AGE_DEBUT} à {AGE_DEP} ans, versements constants en euros
            constants, rendements réels nets de frais de {pct(D.rendementReelPct)}, {pct(M.rendementReelPct)} et {pct(F.rendementReelPct)} par an
            (les mêmes pour les trois enveloppes financières, par simplification ; un rendement réel de {pct(D.rendementReelPct)} n'est
            pas un plancher), tranche marginale d'imposition de{" "}
            {pct(TMI)}. La répartition ci-dessous est un exemple, pas une recommandation.
          </p>
          <Tableau
            legende="Répartition des versements, frais et fiscalité de sortie (en une ligne)"
            colonnes={["Enveloppe", "Versement mensuel", "Frais courants indicatifs", "Fiscalité (une ligne)"]}
            lignes={[
              [
                "PER",
                euros(V.per),
                `${fourchette(fraisInternet.min, fraisInternet.max)} par an (contrat en ligne, supports ETF)`,
                `Versements déduits du revenu imposable (économie annuelle de ${euros(economiePerAn)} à ${pct(TMI)}) ; à la sortie en capital, versements déduits au barème, gains au prélèvement forfaitaire unique (${pct(FISCALITE.pfuIR)} d'impôt + ${pct(PS.per)} de prélèvements sociaux)`,
              ],
              [
                "Assurance-vie",
                euros(V.assuranceVie),
                `${fourchette(fraisInternet.min, fraisInternet.max)} par an (contrat en ligne, supports ETF)`,
                `Après ${AV_RACHAT.dureeTauxReduitAnnees} ans : gains à ${pct(FISCALITE.avTauxReduitApres8Ans)} pour la part des primes nettes (tous contrats, versées depuis le 27 septembre 2017) ne dépassant pas ${euros(AV_RACHAT.seuilPrimesTauxReduit)}, taux plus élevé au-delà, après abattement, plus ${pct(PS.assuranceVie)} de prélèvements sociaux`,
              ],
              [
                "PEA",
                euros(V.pea),
                `${fourchette(FE.etf.fraisCourants.min, FE.etf.fraisCourants.max)} par an (ETF) plus frais de courtage à vérifier`,
                `Après ${FISCALITE.peaExonerationIRApres} ans : exonération d'impôt sur le revenu des gains, prélèvements sociaux de ${pct(PS.pea)}`,
              ],
              ["Total", euros(TOTAL_MENSUEL), "—", `Total versé en ${N} ans : ${euros(TOTAL_VERSE)}`],
            ]}
          />
          <Tableau
            legende={`Résultat après ${N} ans, en euros constants, avant fiscalité de sortie (trois enveloppes financières)`}
            colonnes={["Enveloppe", ...SC.map((s) => `Scénario ${s.libelle} (${pct(s.rendementReelPct)} réel par an)`)]}
            lignes={[
              ["PER", ...SC.map((s) => euros(cap(V.per, s)))],
              ["Assurance-vie", ...SC.map((s) => euros(cap(V.assuranceVie, s)))],
              ["PEA", ...SC.map((s) => euros(cap(V.pea, s)))],
              ["Capital total (arrondi)", ...SC.map((s) => euros(arr(capTotal(s))))],
              [`Complément mensuel sur ${DUREE} ans à ${AGE_DEP} ans`, ...SC.map((s) => euros(complement(s)))],
            ]}
          />
          <p>
            Lecture : pour {euros(TOTAL_VERSE)} versés, le capital serait d'environ {euros(arr(capTotal(D)))} dans le scénario défavorable,
            {" "}{euros(arr(capTotal(M)))} dans le médian et {euros(arr(capTotal(F)))} dans le favorable ; il pourrait être
            inférieur aux versements si le rendement réel était négatif. Le complément correspondant,
            consommé sur {DUREE} ans, serait d'environ {euros(complement(D))}, {euros(complement(M))} ou {euros(complement(F))} par mois, avant fiscalité de sortie. Le versement
            net d'effort sur le PER est de {euros(effortNetPer)} par mois après économie d'impôt, si le
            plafond de déduction le permet et à condition que l'on soit imposable à {pct(TMI)} ; cette économie sera
            en partie reprise à la sortie. Ces chiffres sont des illustrations, jamais des prévisions.
          </p>
          <h3>La SCPI, hors du plan chiffré</h3>
          <p>
            Prenons {euros(V.immobilier)} par mois de SCPI détenues en direct, pendant {N} ans, soit {euros(V.immobilier * 12 * N)} versés.
            Les frais d'entrée ({fourchette(FE.scpiEntree.min, FE.scpiEntree.max)}) réduisent d'emblée la somme investie, et les revenus
            fonciers sont imposés chaque année au barème ({pct(TMI)} en exemple) plus {pct(PS.immobilier)} de prélèvements sociaux : ils
            ne capitalisent donc pas en franchise d'impôt. Même en appliquant les rendements réels du tableau
            (alors que les loyers distribués ne sont pas réinvestis tels quels) et en ne déduisant que les frais d'entrée, le
            capital serait au plus de {euros(arr(scpiApresFrais(D, FE.scpiEntree.max)))} à {euros(arr(scpiApresFrais(D, FE.scpiEntree.min)))} dans le scénario défavorable,
            de {euros(arr(scpiApresFrais(M, FE.scpiEntree.max)))} à {euros(arr(scpiApresFrais(M, FE.scpiEntree.min)))} dans le médian et
            de {euros(arr(scpiApresFrais(F, FE.scpiEntree.max)))} à {euros(arr(scpiApresFrais(F, FE.scpiEntree.min)))} dans le favorable : ces montants sont des
            majorants, car l'imposition annuelle des loyers n'y figure pas. La valeur de la part peut baisser et la revente n'est
            pas garantie.
          </p>
          <p>
            Un conseiller en gestion de patrimoine facturera des honoraires ou percevra des rétrocessions,
            en échange d'une analyse de la situation globale ; gérer seul coûte moins cher mais demande du
            temps et de la rigueur. Voyez{" "}
            <a href="/guide/conseiller-ou-gerer-seul-sa-retraite">conseiller ou gérer seul sa retraite</a>.
          </p>

          <h2 id="erreurs">Quelles sont les erreurs fréquentes quand on construit sa retraite par capitalisation ?</h2>
          <Reponse>
            Les dix erreurs les plus courantes tiennent à l'ordre des étapes, aux frais, à la liquidité et
            à l'oubli de la sortie. Les éviter ne garantit rien, mais réduit les mauvaises surprises : on
            s'engage avec une vision d'ensemble plutôt que produit par produit.
          </Reponse>
          <ol>
            <li>Choisir un produit avant d'avoir fixé un objectif chiffré.</li>
            <li>Capitaliser sans épargne de précaution, et devoir retirer au pire moment.</li>
            <li>Ignorer les frais (entrée, gestion, supports), qui pèsent sur vingt ans.</li>
            <li>Négliger l'inflation en raisonnant en euros courants.</li>
            <li>Tout placer sur une seule enveloppe ou un seul support.</li>
            <li>Verser dans un PER sans mesurer l'imposition à la sortie ni le blocage.</li>
            <li>Prendre un risque excessif en fin de parcours, sans désensibilisation.</li>
            <li>Arrêter de verser après une baisse des marchés.</li>
            <li>Oublier la clause bénéficiaire ou la réversion pour le conjoint.</li>
            <li>Ne pas relire le plan : frais, situation et règles évoluent.</li>
          </ol>

          <h2 id="checklist">Quelle check-list imprimable pour son plan retraite ?</h2>
          <Reponse>
            Cette check-list reprend les six étapes sous forme de cases à cocher. Imprimez-la, remplissez-la
            avec vos chiffres, et revenez-y chaque année. Elle structure la discussion avec un conseiller ou la
            réflexion personnelle ; elle ne remplace ni l'un ni l'autre.
          </Reponse>
          <ul className="checklist">
            <li>☐ J'ai téléchargé mon relevé de carrière et vérifié les périodes.</li>
            <li>☐ J'ai l'estimation de ma pension nette à l'âge visé.</li>
            <li>☐ J'ai fixé un complément mensuel en euros constants et un horizon.</li>
            <li>☐ J'ai une épargne de précaution de {P.precautionMois.min} à {P.precautionMois.max} mois de dépenses.</li>
            <li>☐ J'ai identifié l'abondement éventuel de mon employeur.</li>
            <li>☐ J'ai choisi mes enveloppes en connaissant leurs limites.</li>
            <li>☐ J'ai relevé les frais de chaque contrat et de chaque support.</li>
            <li>☐ J'ai programmé un versement mensuel automatique.</li>
            <li>☐ J'ai rédigé ou mis à jour mes clauses bénéficiaires.</li>
            <li>☐ J'ai noté la date de ma prochaine revue annuelle.</li>
            <li>☐ J'ai consulté la fiscalité de sortie de chaque enveloppe.</li>
          </ul>

          <h2 id="pour-qui">Cette démarche est-elle adaptée à tout le monde ?</h2>
          <Reponse>
            Non. Un plan par capitalisation suppose une capacité d'épargne régulière, une tolérance à la
            variation de valeur et un horizon suffisant. Si une de ces conditions manque, d'autres leviers, comme
            la carrière, l'âge de départ ou le rachat de trimestres, méritent d'être étudiés en premier.
          </Reponse>
          <PourQui
            pour={[
              "Vous dégagez une capacité d'épargne mensuelle stable après vos dépenses courantes.",
              "Vous disposez déjà d'une épargne de précaution.",
              "Vous avez au moins dix ans devant vous et acceptez des variations de valeur.",
              "Vous voulez un complément à la pension, non un revenu garanti.",
            ]}
            pasPour={[
              "Vous n'avez aucune réserve disponible ou des dettes coûteuses à rembourser.",
              "Vous ne supporteriez pas de voir votre capital baisser temporairement.",
              "Votre départ est très proche et votre capital déjà limité : d'autres leviers (âge de départ, trimestres) comptent davantage.",
              "Vous cherchez une promesse de rendement : aucune n'est possible.",
            ]}
          />

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>L'évolution des plafonds de déduction et des frais futurs de vos contrats, qui modifieront l'effort réel à fournir.</li>
            <li>Ce que sera votre situation dans dix ans (revenus, famille, tranche d'imposition) : un plan se révise.</li>
            <li>Le niveau futur de votre pension : il dépend de votre carrière et de règles qui peuvent évoluer.</li>
            <li>La fiscalité future des enveloppes d'épargne retraite, de l'assurance-vie et du PEA.</li>
            <li>Votre durée de vie : le capital est dimensionné sur {DUREE} ans, sans certitude que ce soit la bonne durée.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Un plan de retraite par capitalisation tient moins au choix d'un produit qu'à une méthode : mesurer
            l'écart, fixer un objectif en euros constants, protéger une réserve, répartir entre enveloppes
            complémentaires, surveiller les frais, automatiser, puis préparer la sortie. Les chiffres de ce guide
            illustrent l'incertitude sans la lever : pour {euros(TOTAL_MENSUEL)} par mois pendant {N} ans sur trois enveloppes financières, le résultat
            serait d'environ {euros(arr(capTotal(D)))}, {euros(arr(capTotal(M)))} ou {euros(arr(capTotal(F)))} selon le scénario, et pourrait
            être inférieur aux versements.
          </p>
          <p>
            Pour tester vos propres hypothèses, utilisez le <a href="/simulateur-retraite">simulateur de retraite</a>.
            Le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> peut ensuite replacer ces ordres
            de grandeur dans votre situation globale.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/preparer-sa-retraite-guide-complet", "Préparer sa retraite : le guide complet en 7 étapes"],
              ["/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu", "Combien capitaliser pour sa retraite selon l'âge et le revenu"],
              ["/guide/retraite-par-capitalisation-en-france-quelles-enveloppes", "La retraite par capitalisation en France : quelles enveloppes"],
              ["/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea", "Fiscalité de la retraite par capitalisation : PER, assurance-vie, PEA"],
              ["/guide/ordre-de-decaissement-retraite", "Ordre de décaissement à la retraite"],
              ["/simulateur-retraite", "Simulateur de retraite gratuit"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte
              de votre situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des
              illustrations pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas
              des résultats futurs. Les rendements passés ne préjugent pas des rendements futurs, et tout placement
              comporte un risque de perte en capital. Les règles citées sont celles connues au {V5_MAJ} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un plan se discute chiffres en main, avec votre pension estimée." />
    </>
  );
}
