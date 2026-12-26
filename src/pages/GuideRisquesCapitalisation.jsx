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
  FISCALITE,
  FRAIS_TYPES,
  GARANTIES,
  RENDEMENTS,
  RETRAIT_CAPITAL,
  V5_COR,
  V5_LOI,
  V5_MAJ,
  V5_RISQUES,
  V5_SCENARIOS,
  euros,
  pct,
} from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { CALCULS_RISQUES, FAQ, suiteSequence } from "../lib/capitalisation-faq/risques.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const AGE_DEP = V5_SCENARIOS.ageDepart;
const GRAND = V5_SCENARIOS.complementsMensuelsVisesEur[1];
const REF = V5_SCENARIOS.versementMensuelRef;
const INFL = V5_SCENARIOS.inflationPct;
const BRUT = V5_SCENARIOS.rendementBrutFraisPct;
const CAP = RETRAIT_CAPITAL.capitalIllustratif;
const RETRAIT = RETRAIT_CAPITAL.retraitAnnuelSequence;
const SEQ_D = RETRAIT_CAPITAL.sequenceDefavorable;
const SEQ_F = RETRAIT_CAPITAL.sequenceFavorable;
const soldesD = suiteSequence(SEQ_D);
const soldesF = suiteSequence(SEQ_F);
const { finDefav, finFav, niveauxFrais } = CALCULS_RISQUES;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const r1 = (n) => Math.round(n * 10) / 10;
const signe = (r) => `${r > 0 ? "+" : ""}${dec(r)} %`;
const rebond = (baissePct) => (1 / (1 - baissePct / 100) - 1) * 100;
const pire = Math.min(...SEQ_D);
const cumulInflation =
  (Object.values(V5_RISQUES.inflationAnnuelleFrancePct).reduce((a, x) => a * (1 + x / 100), 1) - 1) * 100;
const premiereAnnee = Math.min(...Object.keys(V5_RISQUES.inflationAnnuelleFrancePct).map(Number));
const derniereAnnee = Math.max(...Object.keys(V5_RISQUES.inflationAnnuelleFrancePct).map(Number));
const fraisFaibles = niveauxFrais[0];
const fraisMoyens = niveauxFrais[1];
const fraisEleves = niveauxFrais[2];
const totalVerse = REF * 12 * DUREE;

const lignesSequence = SEQ_D.map((rd, i) => [
  `Année ${i + 1}`,
  signe(rd),
  euros(soldesD[i]),
  signe(SEQ_F[i]),
  euros(soldesF[i]),
]);

const lignesLongevite = [DUREE, DUREE + 5, DUREE + 10].map((n) => [
  `${n} ans (jusqu'à ${AGE_DEP + n} ans)`,
  ...[D, M, F].map((s) => euros(CALCULS_RISQUES.capitalLongevite(n, s.rendementReelPct))),
]);

const lignesFrais = niveauxFrais.map((n) => [
  `${pct(n.frais)} par an`,
  `${pct(Number(n.tauxReel.toFixed(2)))}`,
  euros(n.capital),
  n === fraisFaibles ? "—" : euros(n.capital - fraisFaibles.capital),
]);

const FGAP = { label: "FGAP — Fonds de garantie des assurances de personnes", url: "https://www.fgap.fr/" };
const sources = [
  ...pickSources("inseeBilan2025", "inseeInflation", "cor2026Synthese", "spPrelevementsSociaux", "amfEpargnants"),
  FGAP,
];

export default function GuideRisquesCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Retraite par capitalisation</span>
          <h1>Risques de la retraite par capitalisation : inflation, krach, longévité</h1>
          <p className="sub">
            Ce qui peut réduire votre capital ou vos revenus, ce que vous pouvez y faire, et ce qui échappe à tout le monde. Mis à jour le {V5_MAJ}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            en épargnant vous-même pour votre retraite, vous prenez sept risques : marché (krach et ordre des rendements), inflation, longévité, frais, changement de règles fiscales, blocage de l'épargne et défaillance d'un établissement. Le plus dangereux près du départ est le krach. Avec {euros(CAP)}, dix ans de retraits de {euros(RETRAIT)} par an et le même rendement moyen ({pct(CALCULS_RISQUES.moyenne)} par an), il reste {euros(finDefav)} si les baisses viennent au début, {euros(finFav)} si elles viennent à la fin. À {pct(INFL)} d'inflation, {euros(GRAND)} par mois ne valent plus que{" "}
            {euros(CALCULS_RISQUES.valeur1000Reelle)} d'aujourd'hui après {DUREE} ans. On peut réduire chacun de ces risques, sans jamais les supprimer.
          </EnBref>

          <p>
            Imaginez : vous avez 63 ans, un PER, une assurance-vie, et les marchés viennent de reculer de {pct(Math.abs(pire))} en un an. Faut-il attendre, vendre, repousser le départ ? Mieux vaut avoir réfléchi à ces questions avant. Nous prenons les risques un par un et nous chiffrons les principaux, avec les hypothèses de calcul sous les yeux. Si vous découvrez le sujet, commencez par le{" "}
<a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>. Pour le montant à viser, voyez{" "}
<a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["panorama", "Quels sont les risques d'une retraite par capitalisation ?"],
              ["marche", "Krach et ordre des rendements"],
              ["inflation", "L'inflation"],
              ["longevite", "La longévité"],
              ["frais", "Les frais"],
              ["regles", "Le changement de règles"],
              ["liquidite", "Le blocage de l'épargne"],
              ["faillite", "La défaillance d'un établissement"],
              ["repartition", "Capitalisation et répartition : ce qui change"],
              ["tableau", "Tableau : que faire face à chaque risque"],
              ["pour-qui", "Pour qui ces risques sont plus ou moins supportables"],
              ["erreurs", "Erreurs fréquentes et check-list"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Par quoi commencer"],
            ]}
          />

          <h2 id="panorama">Quels sont les risques d'une retraite par capitalisation ?</h2>
          <Reponse>
            Il y en a sept : la baisse des marchés et son moment, l'inflation, la longévité,
            les frais, les changements de règles fiscales ou de plafonds, le blocage de l'épargne,
            et la défaillance d'un établissement ou d'une gestion. Ils se cumulent rarement tous, mais chacun peut se réaliser, et votre âge change ceux qui comptent le plus.
          </Reponse>
          <Definition terme="Risque de séquence des rendements">
            risque lié à l'ordre dans lequel les rendements surviennent : une baisse importante au début
            des retraits pèse plus qu'une baisse équivalente à la fin, parce que le capital déjà
            entamé ne bénéficie pas de la reprise.
          </Definition>
          <Definition terme="Rendement réel">
            rendement d'un placement une fois déduits les frais et l'inflation. C'est lui qui mesure
            l'évolution du pouvoir d'achat de l'épargne.
          </Definition>
          <p>
            Nous utilisons les mêmes scénarios que dans nos autres guides : un rendement réel de {pct(D.rendementReelPct)} (défavorable), {pct(M.rendementReelPct)} (médian) et{" "}
            {pct(F.rendementReelPct)} (favorable). On peut faire pire que le scénario défavorable : un rendement réel négatif reste possible.
          </p>

          <h2 id="marche">Que se passe-t-il en cas de krach, et pourquoi l'ordre des rendements compte-t-il ?</h2>
          <Reponse>
            Une baisse des marchés fait d'autant plus mal qu'elle arrive au moment où vous commencez à retirer de l'argent. Dans notre exemple, les mêmes rendements dans un ordre inversé laissent {euros(finDefav)} ou{" "}
{euros(finFav)} au bout de dix ans. Les spécialistes parlent de risque de séquence des rendements.
          </Reponse>
          <p>
            <strong>Mécanisme.</strong> Une perte de {pct(Math.abs(pire))} demande un gain d'environ{" "}
            {pct(r1(rebond(Math.abs(pire))))} pour revenir au point de départ. Si l'on retire de l'argent pendant la baisse, on vend des parts à bas prix : elles
            ne participeront pas au rebond.
          </p>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Un capital de {euros(CAP)}, un
            retrait fixe de {euros(RETRAIT)} par an, non revalorisé, en début d'année, puis le rendement de l'année.
            Deux séquences de dix rendements annuels nominaux, purement illustratives et non historiques : mêmes valeurs,
            ordre inversé, donc même moyenne arithmétique ({pct(CALCULS_RISQUES.moyenne)} par an).
          </p>
          <Tableau
            legende={`Capital restant en fin d'année (départ : ${euros(CAP)}, retrait de ${euros(RETRAIT)} par an)`}
            colonnes={["Année", "Séquence A : baisses au début", "Capital A", "Séquence B : baisses à la fin", "Capital B"]}
            lignes={lignesSequence}
          />
          <p>
            Résultat : {euros(finDefav)} dans la séquence A et {euros(finFav)} dans la séquence B, soit un
            écart de {euros(finFav - finDefav)} pour des rendements annuels moyens identiques. Quand on épargne encore, un krach précoce est moins pénalisant, car les versements suivants achètent à bas prix. Le risque est donc maximal autour du départ.
          </p>
          <h3>Comment réduire ce risque</h3>
          <ul>
            <li><strong>Diversifier</strong> entre types de placements, zones géographiques et supports pour ne pas dépendre d'un seul marché.</li>
<li><strong>Investir longtemps :</strong> sur de longues durées, les baisses ont été en moyenne en partie compensées par des hausses, sans garantie.</li>
            <li><strong>Réduire la part d'actions</strong> à l'approche du départ, comme le prévoient les gestions « à horizon ».</li>
<li><strong>Mêler fonds en euros et unités de compte :</strong> le capital du fonds en euros est garanti par l'assureur, mais son rendement, qui dépend lui aussi des marchés (obligataires surtout), est plus faible et varie chaque année (de l'ordre de {pct(RENDEMENTS.fondsEuros.moyen)} en moyenne en {RENDEMENTS.fondsEuros.periode}).</li>
            <li><strong>Garder de l'argent disponible :</strong> une réserve couvrant quelques années de retraits évite de vendre en période de baisse.</li>
            <li><strong>Adapter ses retraits :</strong> retirer moins après une mauvaise année diminue l'effet de séquence.</li>
          </ul>
          <h3>Ce que cette prudence coûte</h3>
<p>
Prendre moins de risque de marché réduit aussi, en général, le rendement attendu. En vendant des actions avant le départ, on peut rater une reprise. Les fonds en euros peuvent eux aussi rapporter peu, et leur capital garanti par l'assureur n'est pas protégé contre l'inflation. À lire :{" "}
            <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">fonds en euros ou unités de compte à 55 ans</a>{" "}
            et <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
          </p>

          <h2 id="inflation">L'inflation peut-elle réduire le pouvoir d'achat d'une retraite par capitalisation ?</h2>
          <Reponse>
            Oui. L'inflation rogne le pouvoir d'achat de tout revenu qui n'est pas revalorisé. À {pct(INFL)}
            {" "}par an, {euros(GRAND)} versés chaque mois pendant {DUREE} ans ne valent plus que{" "}
            {euros(CALCULS_RISQUES.valeur1000Reelle)} d'aujourd'hui à la fin. Les placements dont la valeur suit les prix limitent cette perte sans la supprimer.
          </Reponse>
          <p>
            <strong>Les dernières années.</strong> Selon l'INSEE, l'inflation moyenne annuelle en France a été de{" "}
            {pct(V5_RISQUES.inflationAnnuelleFrancePct[2022])} en 2022, {pct(V5_RISQUES.inflationAnnuelleFrancePct[2023])} en
            2023, {pct(V5_RISQUES.inflationAnnuelleFrancePct[2024])} en 2024 et{" "}
            {pct(V5_RISQUES.inflationAnnuelleFrancePct[2025])} en 2025. Enchaînées, ces moyennes annuelles représentent
            une hausse des prix d'environ {pct(r1(cumulInflation))} entre {premiereAnnee} et {derniereAnnee}{" "}
            (ordre de grandeur calculé à partir des moyennes, non une mesure officielle de cumul). Une rente fixe, elle, n'aurait pas bougé.
          </p>
          <p>
            <strong>Comment s'en protéger.</strong> Gardez une part de placements dont les revenus ou la valeur suivent à terme les prix (actions, immobilier). Prévoyez dès le départ des retraits qui augmentent chaque année. Une rente indexée peut couvrir une partie du capital. Voyez aussi <a href="/guide/inconvenients-rente-viagere">les inconvénients d'une rente viagère</a>.
          </p>
          <p>
            <strong>Les limites.</strong> Actions et immobilier ne protègent pas de l'inflation à chaque période, un fonds en euros peut rapporter moins qu'elle, et une rente indexée démarre souvent plus bas qu'une rente fixe. Pour ne pas fausser les comparaisons, nos tableaux sont en euros constants.
          </p>

          <h2 id="longevite">Et si je vis plus longtemps que prévu ?</h2>
          <Reponse>
            C'est le risque de longévité : épuiser le capital avant la fin de sa vie. Selon l'INSEE,
            l'espérance de vie à 60 ans était en 2025 de {dec(V5_RISQUES.esperanceVie60Hommes2025)} ans pour les
            hommes et de {dec(V5_RISQUES.esperanceVie60Femmes2025)} ans pour les femmes (données provisoires). Ce sont des moyennes : une part importante des retraités vit plus longtemps.
          </Reponse>
          <p>
            Nos calculs prévoient {DUREE} ans de retraite, jusqu'à {AGE_DEP + DUREE} ans, mais vous pouvez vivre au-delà. Le tableau montre ce qu'une durée plus longue change au capital nécessaire pour
            {" "}{euros(GRAND)} par mois en euros constants.
          </p>
          <Tableau
            legende={`Capital nécessaire à ${AGE_DEP} ans pour ${euros(GRAND)} par mois, selon la durée de retraite financée`}
            colonnes={["Durée financée", `Défavorable (${pct(D.rendementReelPct)})`, `Médian (${pct(M.rendementReelPct)})`, `Favorable (${pct(F.rendementReelPct)})`]}
            lignes={lignesLongevite}
          />
          <p>
            <strong>Comment s'en protéger.</strong> La réponse la plus directe est de convertir une partie du capital en rente viagère, versée tant que vous vivez. Vous pouvez aussi décaler votre départ, garder une marge pour les dépenses tardives ou adapter vos retraits d'année en année. À lire :{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>{" "}
            et <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>
          <p>
            <strong>Les limites.</strong> Une rente viagère est en général non indexée et son capital n'est pas transmissible sans option coûteuse. Les dépenses de santé ou de dépendance, elles, restent impossibles à prévoir.
          </p>

          <h2 id="frais">Combien les frais coûtent-ils sur 25 ans ?</h2>
          <Reponse>
            Les frais réduisent le rendement chaque année, et l'effet se cumule. Dans notre exemple,
            {" "}{euros(REF)} par mois pendant {DUREE} ans à {pct(BRUT)} de rendement brut avant inflation donnent {euros(fraisFaibles.capital)} avec{" "}
            {pct(fraisFaibles.frais)} de frais annuels, mais {euros(fraisEleves.capital)} avec {pct(fraisEleves.frais)}, en euros constants.
            Les frais sont soustraits du rendement réel.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Hypothèses : versement de{" "}
            {euros(REF)} par mois pendant {DUREE} ans (total versé : {euros(totalVerse)}), rendement brut de {pct(BRUT)} par
            an avant inflation, inflation de {pct(INFL)}, soit environ {pct(r1(((1 + BRUT / 100) / (1 + INFL / 100) - 1) * 100))} de
            rendement réel avant frais, et trois niveaux de frais annuels totaux (contrat, supports, mandat éventuel). On soustrait simplement les frais de ce rendement réel, ce qui est une approximation.
          </p>
          <Tableau
            legende={`Effet des frais sur le capital constitué après ${DUREE} ans (euros constants)`}
            colonnes={["Frais annuels totaux", "Rendement réel net", "Capital après " + DUREE + " ans", "Écart avec les frais faibles"]}
            lignes={lignesFrais}
          />
          <p>
            L'écart entre frais faibles et frais élevés est de {euros(fraisFaibles.capital - fraisEleves.capital)} sur{" "}
            {euros(totalVerse)} versés. Pour situer vos contrats, nos hypothèses (à confirmer contrat par contrat) placent les frais courants d'un ETF actions entre {pct(FRAIS_TYPES.etf.fraisCourants.min)} et{" "}
            {pct(FRAIS_TYPES.etf.fraisCourants.max)} par an, ceux de fonds actions de gestion active entre{" "}
            {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} et {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)},
            auxquels s'ajoutent les frais de gestion du contrat ({pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} par an selon les contrats).
          </p>
          <p>
            <strong>Comment les réduire.</strong> Additionnez tous les frais (contrat, supports, éventuel mandat), vérifiez ceux d'arbitrage et choisissez des supports peu coûteux quand ils conviennent. Nos guides détaillent{" "}
            <a href="/guide/combien-coute-un-per">le coût d'un PER</a> et{" "}
            <a href="/guide/combien-coute-une-assurance-vie">le coût d'une assurance-vie</a>.{" "}
            <strong>Les limites.</strong> Aucun contrat n'est gratuit, et des frais faibles ne garantissent ni la performance ni la qualité du service. Un conseil ou une gestion pilotée ont un coût : à vous de juger s'il vaut le service rendu.
          </p>

          <h2 id="regles">Les règles fiscales et les plafonds peuvent-ils changer ?</h2>
          <Reponse>
            Oui. Les plafonds de déduction, les taux de prélèvements et les avantages d'un placement relèvent de la loi et peuvent être modifiés, parfois rapidement. Comme on épargne pour la retraite pendant des décennies, l'avantage fiscal qui vous attire aujourd'hui peut avoir changé le jour où vous retirez l'argent.
          </Reponse>
          <p>
            <strong>Exemple récent.</strong> Selon la loi de financement de la sécurité sociale pour 2026
            (article 12), le taux des prélèvements sociaux sur les revenus du capital est passé de{" "}
            {pct(FISCALITE.prelevementsSociaux.assuranceVie)} à {pct(FISCALITE.prelevementsSociaux.per)} au 1er janvier 2026
            pour le PER, le PEA et le compte-titres, l'assurance-vie et les revenus fonciers restant à{" "}
            {pct(FISCALITE.prelevementsSociaux.assuranceVie)}. Pour les régimes obligatoires, la même loi suspend
            temporairement la montée en charge du relèvement de l'âge légal prévue par la loi du 14 avril 2023 :
            l'âge d'ouverture des droits est gelé ({V5_LOI.agelegalGele}).
          </p>
          <p>
            <strong>Comment s'en protéger.</strong> Répartissez l'épargne entre des placements aux règles différentes (PER, assurance-vie, PEA), ne bâtissez pas un projet sur un seul avantage fiscal et relisez vos contrats chaque année. Nous détaillons{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">la fiscalité de la retraite par capitalisation</a>{" "}
            et <a href="/guide/fiscalite-sortie-per">la fiscalité à la sortie d'un PER</a>.{" "}
            Personne ne connaît en revanche les règles et le niveau des prélèvements qui s'appliqueront à votre sortie.
          </p>

          <h2 id="liquidite">Mon épargne retraite peut-elle être bloquée ?</h2>
          <Reponse>
            Sur un PER, l'épargne est en principe indisponible jusqu'à la retraite, sauf cas de déblocage
            anticipé prévus par la loi, comme l'achat de la résidence principale ou certains accidents de la vie.
            L'assurance-vie et le PEA sont plus souples, avec des conséquences fiscales selon la durée.
          </Reponse>
          <p>
            Le blocage est la contrepartie d'un avantage fiscal à l'entrée. Il devient un problème si vous avez besoin d'argent pour un projet, un changement de vie ou un ennui de santé non couvert. Vous risquez alors de vendre autre chose en urgence, peut-être en pleine baisse des marchés.
          </p>
          <p>
            Constituez donc une épargne de précaution avant de verser sur un PER, n'y mettez que l'argent dont vous n'aurez pas besoin avant la retraite et gardez une partie de votre épargne ailleurs. Les cas de{" "}
<a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a>{" "}
ne couvrent pas tous les besoins.
          </p>

          <h2 id="faillite">Que se passe-t-il si l'assureur, la banque ou le gestionnaire fait défaut ?</h2>
          <Reponse>
            Vous êtes indemnisé, mais dans certaines limites. Pour les contrats d'assurance de
            personnes, le fonds de garantie (FGAP) intervient dans la limite de{" "}
            {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur pour
            l'assurance-vie, selon le FGAP. Il ne protège pas contre les pertes de valeur des
            supports de marché.
          </Reponse>
          <p>
            La défaillance d'un établissement est un risque faible mais réel. Une gestion inadaptée, un produit trop complexe ou une fraude sont parfois plus à craindre. L'AMF et l'ACPR publient
            des alertes et des listes de sites non autorisés.
          </p>
          <p>
            Vérifiez l'agrément et l'immatriculation de l'intermédiaire. Refusez ce que vous ne comprenez pas et tout ce qui promet un rendement garanti. Si vos montants dépassent le plafond, vous pouvez{" "}
<a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">répartir votre assurance-vie entre plusieurs assureurs</a>. Reste un risque qu'aucune garantie ne couvre : vendre par peur ou acheter par enthousiasme.
          </p>

          <h2 id="repartition">Capitalisation ou répartition : qu'est-ce qui change pour le risque ?</h2>
          <Reponse>
            Aucun des deux systèmes n'est sans risque, mais ce ne sont pas les mêmes personnes qui les portent. En capitalisation, le risque pèse sur l'épargnant (marché, inflation, longévité, frais). En répartition,
            il dépend de la démographie, de l'économie et des règles, que la collectivité peut ajuster.
          </Reponse>
          <p>
            Selon le COR (rapport de juin 2026), dans le scénario de référence, la pension moyenne représenterait{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} du revenu d'activité moyen en 2070, contre{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} en 2025, avec une productivité de{" "}
            {pct(V5_COR.scenariosProductivite[1])} par an ; les variantes à {pct(V5_COR.scenariosProductivite[0])} et{" "}
            {pct(V5_COR.scenariosProductivite[2])} donnent d'autres résultats. Les cotisations, l'âge de départ, l'indexation ou les ressources peuvent être modifiés, et nous ne tranchons pas entre ces options. La plupart des ménages combinent déjà les deux : une pension par répartition et, parfois, une épargne personnelle. À lire :{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences et risques</a>{" "}
            et <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR</a>.
          </p>

          <h2 id="tableau">Tableau récapitulatif : quel risque, quelle réponse, quelle limite ?</h2>
          <Reponse>
            Voici, pour chaque risque, la réponse la plus courante et ce qu'elle vous coûte. Se protéger d'un risque en augmente souvent un autre : une rente viagère vous assure un revenu à vie, par exemple, mais elle réduit ce que vous pourrez transmettre et résiste mal à l'inflation.
          </Reponse>
          <Tableau
            colonnes={["Risque", "Réponse possible", "Limite de la réponse"]}
            lignes={[
              ["Marché et ordre des rendements", "Diversifier, investir longtemps, réduire les actions avant le départ, mêler fonds en euros et unités de compte, garder de l'argent disponible", "Rendement attendu plus faible ; une reprise peut être manquée"],
              ["Inflation", "Actions et immobilier, retraits revalorisés, rente partiellement indexée", "Aucune protection parfaite ; les rentes indexées démarrent plus bas"],
              ["Longévité", "Rente viagère partielle, départ plus tardif, retraits flexibles", "Rente en général non indexée ; capital moins transmissible"],
              ["Frais", "Comparer les frais totaux, supports peu coûteux", "Frais faibles ne garantissent pas la performance ni le service"],
              ["Règles fiscales", "Utiliser plusieurs types de contrats, les relire chaque année", "Impossible d'anticiper les évolutions futures"],
              ["Blocage de l'épargne", "Épargne de précaution, partie de l'épargne hors PER", "Le PER reste bloqué ; les cas de déblocage ne couvrent pas tous les besoins"],
              ["Défaillance et gestion", "Plusieurs contrats, vérification des agréments, produits compris", "Garanties plafonnées ; risque comportemental"],
            ]}
          />
          <ARetenir
            points={[
              "Le risque de marché est maximal autour du départ : l'ordre des rendements compte autant que leur moyenne.",
              `L'inflation et la longévité agissent lentement mais sur des décennies : ${euros(GRAND)} nominaux valent ${euros(CALCULS_RISQUES.valeur1000Reelle)} d'aujourd'hui après ${DUREE} ans à ${pct(INFL)}.`,
              `Les frais sont le risque que l'on maîtrise le mieux : entre frais faibles et frais élevés, l'écart atteint ${euros(fraisFaibles.capital - fraisEleves.capital)} dans l'exemple.`,
              "Réduire un risque revient souvent à en accepter un autre.",
            ]}
          />

          <h2 id="pour-qui">Pour qui ces risques sont-ils plus supportables, et pour qui le sont-ils moins ?</h2>
          <p>
            Ces risques pèsent surtout sur ceux qui n'ont ni marge ni autre revenu. Ils se supportent mieux quand on a du temps, une réserve et des placements variés.
          </p>
          <PourQui
            pour={[
              "Une personne qui dispose d'un horizon d'au moins une dizaine d'années, d'une épargne de précaution et d'autres revenus que le capital.",
              "Quelqu'un qui accepte de voir la valeur de son épargne varier et de ne pas vendre dans la panique.",
              "Un épargnant qui répartit son argent entre plusieurs contrats, supports et établissements, et vérifie ses frais.",
            ]}
            pasPour={[
              "Une personne proche du départ, sans autre revenu que son capital, et qui ne supporterait pas une baisse de valeur : le risque de séquence est alors le plus élevé.",
              "Quelqu'un qui a besoin de pouvoir disposer de son épargne à court terme et qui la bloquerait sur un PER.",
              "Une personne qui cherche un revenu garanti : aucun scénario de cette page n'en est un.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter, et quelle check-list suivre ?</h2>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Concentrer l'épargne sur un seul support, un seul marché ou un seul assureur.</li>
            <li>Ne regarder que le rendement moyen sans considérer l'ordre des rendements autour du départ.</li>
            <li>Ignorer les frais totaux, qui se cumulent chaque année.</li>
            <li>Bloquer sur un PER des sommes dont on pourrait avoir besoin.</li>
            <li>Vendre après une baisse, puis racheter après la hausse.</li>
            <li>Compter sur les règles fiscales actuelles pour toute la durée d'épargne.</li>
          </ul>
          <h3>Check-list</h3>
          <ol>
            <li>Lister ses contrats et ses comptes, leurs frais totaux et leur disponibilité.</li>
            <li>Mesurer sa capacité à supporter une baisse, en euros et en années.</li>
            <li>Prévoir une épargne de précaution hors du PER.</li>
            <li>Définir, avant la baisse, ce que l'on fera en cas de baisse (retraits réduits, réserve).</li>
            <li>Réexaminer chaque année la répartition, les frais et les règles applicables ; tester ses hypothèses dans le{" "}
              <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
          </ol>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Si, quand et de combien les marchés baisseront, ni dans quel ordre viendront les rendements.</li>
            <li>L'inflation des prochaines décennies et les rendements réels futurs.</li>
            <li>L'évolution des règles fiscales et des plafonds.</li>
            <li>La durée de vie et les dépenses de santé de chacun.</li>
            
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Par quoi commencer</h2>
<p>
Occupez-vous d'abord des frais et de la diversification : c'est là que vous avez le plus de prise, quel que soit votre âge. Le krach au moment du départ et la longévité sont plus difficiles à gérer. À l'approche de la retraite, réduisez les actions, gardez quelques années de retraits à l'abri et regardez si une rente partielle vous convient.
</p>
          <p>
            Ces risques ne se posent pas de la même façon selon votre statut, que nous traitons dans les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>. Tous nos guides sont réunis sur la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>. Pour passer à l'action, suivez{" "}
<a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">le plan pas à pas</a>, estimez votre effort d'épargne dans le{" "}
<a href="/simulateur-retraite">simulateur de retraite</a> ou parlez-nous-en lors du{" "}
<a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu", "Combien capitaliser pour sa retraite selon l'âge et le revenu"],
              ["/guide/capitalisation-ou-repartition-differences-risques", "Capitalisation ou répartition : différences et risques"],
              ["/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea", "Fiscalité de la retraite par capitalisation"],
              ["/guide/rente-viagere-ou-retraits-programmes", "Rente viagère ou retraits programmés"],
              ["/guide/risques-assurance-vie", "Les risques de l'assurance-vie"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs.
              Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
              en capital. Les règles citées sont celles connues au {V5_MAJ} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Parler de ces risques avec nous, avant de choisir" />
    </>
  );
}
