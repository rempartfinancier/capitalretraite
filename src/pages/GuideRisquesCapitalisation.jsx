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
          <span className="eyebrow">Guide · Retraite par capitalisation · Risques</span>
          <h1>Risques de la retraite par capitalisation : inflation, krach, longévité</h1>
          <p className="sub">
            Risques de la retraite par capitalisation : marché, inflation, longévité, frais, règles
            fiscales, blocage et défaillance. Mis à jour le {V5_MAJ}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite par capitalisation expose l'épargnant à sept risques : marché (krach et ordre
            des rendements), inflation, longévité, frais, changement de règles fiscales, blocage de
            l'épargne et défaillance d'un établissement. Deux séquences de rendements de même moyenne (
            {pct(CALCULS_RISQUES.moyenne)} par an) laissent {euros(finDefav)} ou {euros(finFav)} après dix ans de
            retraits de {euros(RETRAIT)} par an sur {euros(CAP)}, selon que les baisses surviennent au
            début ou à la fin. À {pct(INFL)} d'inflation, {euros(GRAND)} par mois ne valent plus que{" "}
            {euros(CALCULS_RISQUES.valeur1000Reelle)} d'aujourd'hui après {DUREE} ans. Chaque risque se réduit, aucun ne
            disparaît, et aucun résultat n'est garanti.
          </EnBref>

          <p>
            Un futur retraité de 63 ans a constitué un capital sur un PER et une assurance-vie. À deux ans
            du départ, il lit que les marchés ont reculé de {pct(Math.abs(pire))} en une année. Il s'interroge
            aussi sur l'inflation et sur la durée de sa retraite. Il se demande ce qu'il peut faire et ce qui lui échappe. Ce guide présente les risques en clair, avec
            des ordres de grandeur calculés sur hypothèses affichées. Il complète le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>{" "}
            et la page sur{" "}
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
              ["tableau", "Tableau : risque, réponse, limite"],
              ["pour-qui", "Pour qui ces risques sont plus ou moins supportables"],
              ["erreurs", "Erreurs fréquentes et check-list"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="panorama">Quels sont les risques d'une retraite par capitalisation ?</h2>
          <Reponse>
            Sept risques principaux : la baisse des marchés et son moment, l'inflation, la longévité,
            les frais, les changements de règles fiscales ou de plafonds, le blocage de l'épargne,
            et la défaillance d'un établissement ou d'une gestion. Ils se cumulent rarement tous, mais
            chacun peut se réaliser, d'où l'intérêt de les connaître avant de choisir.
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
            Pour chaque risque, nous donnons le mécanisme, un ordre de grandeur, ce que l'on peut faire
            et ce que l'on ne peut pas éliminer. Les scénarios de référence sont ceux de nos autres pages :
            rendement réel de {pct(D.rendementReelPct)} (défavorable), {pct(M.rendementReelPct)} (médian) et{" "}
            {pct(F.rendementReelPct)} (favorable), à titre d'illustration et sans promesse. Le scénario défavorable
            n'est pas un plancher : un rendement réel négatif reste possible.
          </p>

          <h2 id="marche">Que se passe-t-il en cas de krach, et pourquoi l'ordre des rendements compte-t-il ?</h2>
          <Reponse>
            Une baisse des marchés réduit la valeur du capital, et elle fait d'autant plus mal qu'elle
            intervient au moment où l'on commence à retirer de l'argent. Avec des rendements de même
            moyenne, mais dans un ordre inversé, le capital final peut passer de {euros(finDefav)} à{" "}
            {euros(finFav)} dans notre exemple. Il s'agit du risque de séquence.
          </Reponse>
          <p>
            <strong>Mécanisme.</strong> Une perte de {pct(Math.abs(pire))} demande un gain d'environ{" "}
            {pct(r1(rebond(Math.abs(pire))))} pour revenir au point de départ (le calcul est
            asymétrique). Si l'on retire de l'argent pendant la baisse, on vend des parts à bas prix : elles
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
            écart de {euros(finFav - finDefav)} pour des rendements annuels moyens identiques. Pendant la phase
            d'épargne, au contraire, un krach précoce est moins pénalisant : les versements suivants
            achètent à bas prix. C'est pourquoi le risque est maximal autour du départ.
          </p>
          <h3>Ce qu'on peut faire</h3>
          <ul>
            <li><strong>Diversifier</strong> entre classes d'actifs, zones géographiques et supports pour ne pas dépendre d'un seul marché.</li>
            <li><strong>Allonger l'horizon :</strong> sur de longues durées, les baisses ont été en moyenne en partie compensées par des hausses, sans garantie.</li>
            <li><strong>Désensibiliser progressivement :</strong> réduire la part d'actions à l'approche du départ, comme le prévoient les gestions « à horizon ».</li>
            <li><strong>Mixer fonds en euros et unités de compte :</strong> le capital du fonds en euros est garanti par l'assureur, mais son rendement, qui dépend lui aussi des marchés (obligataires surtout), est plus faible et varie chaque année (de l'ordre de {pct(RENDEMENTS.fondsEuros.moyen)} en moyenne en {RENDEMENTS.fondsEuros.periode}).</li>
            <li><strong>Garder de la liquidité :</strong> une réserve couvrant quelques années de retraits évite de vendre en période de baisse.</li>
            <li><strong>Retirer de façon flexible :</strong> réduire les retraits après une mauvaise année diminue l'effet de séquence.</li>
          </ul>
          <h3>Ce qu'on ne peut pas éliminer</h3>
          <p>
            Réduire le risque de marché réduit aussi, en général, le rendement attendu. La désensibilisation
            peut faire rater une reprise. Les fonds en euros peuvent eux aussi rapporter peu, et leur
            capital garanti par l'assureur n'est pas protégé contre l'inflation. Voir{" "}
            <a href="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans">fonds en euros ou unités de compte à 55 ans</a>{" "}
            et <a href="/guide/risques-assurance-vie">les risques de l'assurance-vie</a>.
          </p>

          <h2 id="inflation">L'inflation peut-elle réduire le pouvoir d'achat d'une retraite par capitalisation ?</h2>
          <Reponse>
            Oui. L'inflation rogne le pouvoir d'achat de tout revenu qui n'est pas revalorisé. À {pct(INFL)}
            {" "}par an, {euros(GRAND)} versés chaque mois pendant {DUREE} ans ne valent plus que{" "}
            {euros(CALCULS_RISQUES.valeur1000Reelle)} d'aujourd'hui à la fin. Les placements qui suivent les prix limitent
            cet effet sans le supprimer.
          </Reponse>
          <p>
            <strong>Ordre de grandeur.</strong> Selon l'INSEE, l'inflation moyenne annuelle en France a été de{" "}
            {pct(V5_RISQUES.inflationAnnuelleFrancePct[2022])} en 2022, {pct(V5_RISQUES.inflationAnnuelleFrancePct[2023])} en
            2023, {pct(V5_RISQUES.inflationAnnuelleFrancePct[2024])} en 2024 et{" "}
            {pct(V5_RISQUES.inflationAnnuelleFrancePct[2025])} en 2025. Enchaînées, ces moyennes annuelles représentent
            une hausse des prix d'environ {pct(r1(cumulInflation))} entre {premiereAnnee} et {derniereAnnee}{" "}
            (ordre de grandeur calculé à partir des moyennes, non une mesure officielle de cumul). Une
            inflation variable est un risque pour qui vit d'un capital ou d'une rente fixe.
          </p>
          <p>
            <strong>Ce qu'on peut faire.</strong> Détenir une part d'actifs dont les revenus ou la valeur
            suivent à terme les prix (actions, immobilier), prévoir des retraits revalorisés plutôt que
            fixes, envisager une rente indexée pour une partie du capital, ajuster ses dépenses les mauvaises
            années. Voir <a href="/guide/inconvenients-rente-viagere">les inconvénients d'une rente viagère</a>.
          </p>
          <p>
            <strong>Ce qu'on ne peut pas éliminer.</strong> Les actifs « réels » ne protègent pas l'inflation à
            chaque période ; un fonds en euros peut rapporter moins que l'inflation ; une rente indexée démarre
            souvent plus bas qu'une rente fixe. Nos tableaux utilisent des euros constants pour cette raison.
          </p>

          <h2 id="longevite">Et si je vis plus longtemps que prévu ?</h2>
          <Reponse>
            C'est le risque de longévité : épuiser le capital avant la fin de sa vie. Selon l'INSEE,
            l'espérance de vie à 60 ans était en 2025 de {dec(V5_RISQUES.esperanceVie60Hommes2025)} ans pour les
            hommes et de {dec(V5_RISQUES.esperanceVie60Femmes2025)} ans pour les femmes (données provisoires) : il
            s'agit de moyennes du moment : une part importante des retraités vit plus longtemps.
          </Reponse>
          <p>
            Prévoir {DUREE} ans de retraite, jusqu'à {AGE_DEP + DUREE} ans, est un choix de planification, pas une
            limite de vie. Le tableau montre l'effet d'une durée plus longue sur le capital nécessaire pour
            {" "}{euros(GRAND)} par mois en euros constants.
          </p>
          <Tableau
            legende={`Capital nécessaire à ${AGE_DEP} ans pour ${euros(GRAND)} par mois, selon la durée de retraite financée`}
            colonnes={["Durée financée", `Défavorable (${pct(D.rendementReelPct)})`, `Médian (${pct(M.rendementReelPct)})`, `Favorable (${pct(F.rendementReelPct)})`]}
            lignes={lignesLongevite}
          />
          <p>
            <strong>Ce qu'on peut faire.</strong> Convertir une partie du capital en rente viagère (elle est versée
            tant que l'on vit : le risque est mutualisé), décaler son départ, garder une marge pour les dépenses
            tardives, retirer de façon flexible. Voir{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>{" "}
            et <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>
          <p>
            <strong>Ce qu'on ne peut pas éliminer.</strong> Une rente viagère est en général non indexée et son capital
            n'est pas transmissible sans option coûteuse ; aucun dispositif ne supprime l'incertitude sur la
            durée de vie ni sur les dépenses de santé ou de dépendance.
          </p>

          <h2 id="frais">Combien les frais coûtent-ils sur 25 ans ?</h2>
          <Reponse>
            Les frais réduisent le rendement chaque année, et l'effet se cumule. Dans notre illustration,
            {" "}{euros(REF)} par mois pendant {DUREE} ans à {pct(BRUT)} de rendement brut avant inflation donnent {euros(fraisFaibles.capital)} avec{" "}
            {pct(fraisFaibles.frais)} de frais annuels, mais {euros(fraisEleves.capital)} avec {pct(fraisEleves.frais)}, en euros constants.
            Les frais sont soustraits du rendement réel.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Hypothèses : versement de{" "}
            {euros(REF)} par mois pendant {DUREE} ans (total versé : {euros(totalVerse)}), rendement brut de {pct(BRUT)} par
            an avant inflation, inflation de {pct(INFL)}, soit environ {pct(r1(((1 + BRUT / 100) / (1 + INFL / 100) - 1) * 100))} de
            rendement réel avant frais, et trois niveaux de frais annuels totaux (contrat, supports, mandat éventuel). On
            soustrait simplement les frais de ce rendement réel : l'approximation est additive et pédagogique.
          </p>
          <Tableau
            legende={`Effet des frais sur le capital constitué après ${DUREE} ans (euros constants)`}
            colonnes={["Frais annuels totaux", "Rendement réel net", "Capital après " + DUREE + " ans", "Écart avec les frais faibles"]}
            lignes={lignesFrais}
          />
          <p>
            L'écart entre frais faibles et frais élevés est de {euros(fraisFaibles.capital - fraisEleves.capital)} sur{" "}
            {euros(totalVerse)} versés. À titre de repère, nos hypothèses (ordres de grandeur, à confirmer contrat par
            contrat) situent les frais courants d'un ETF actions entre {pct(FRAIS_TYPES.etf.fraisCourants.min)} et{" "}
            {pct(FRAIS_TYPES.etf.fraisCourants.max)} par an, ceux de fonds actions de gestion active entre{" "}
            {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} et {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)},
            auxquels s'ajoutent les frais de gestion du contrat ({pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
            {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} par an selon les contrats).
          </p>
          <p>
            <strong>Ce qu'on peut faire.</strong> Comparer les frais totaux (contrat, supports, éventuel mandat),
            vérifier les frais d'arbitrage, choisir des supports peu coûteux quand ils conviennent. Voir{" "}
            <a href="/guide/combien-coute-un-per">le coût d'un PER</a> et{" "}
            <a href="/guide/combien-coute-une-assurance-vie">le coût d'une assurance-vie</a>.{" "}
            <strong>Ce qu'on ne peut pas éliminer :</strong> un coût nul n'existe pas, et des frais faibles ne
            garantissent ni la performance ni la qualité du service ; un conseil ou une gestion pilotée peuvent
            avoir un coût que chacun juge au regard du service rendu.
          </p>

          <h2 id="regles">Les règles fiscales et les plafonds peuvent-ils changer ?</h2>
          <Reponse>
            Oui. Plafonds de déduction, taux de prélèvements et avantages d'une enveloppe relèvent de la loi
            et peuvent être modifiés, parfois rapidement. Un avantage fiscal d'aujourd'hui n'est donc pas
            acquis pour toute la durée d'épargne, qui se compte en décennies.
          </Reponse>
          <p>
            <strong>Exemple récent.</strong> Selon la loi de financement de la sécurité sociale pour 2026
            (article 12), le taux des prélèvements sociaux sur les revenus du capital est passé de{" "}
            {pct(FISCALITE.prelevementsSociaux.assuranceVie)} à {pct(FISCALITE.prelevementsSociaux.per)} au 1er janvier 2026
            pour le PER, le PEA et le compte-titres, l'assurance-vie et les revenus fonciers restant à{" "}
            {pct(FISCALITE.prelevementsSociaux.assuranceVie)}. Côté régimes obligatoires, la même loi suspend
            temporairement la montée en charge du relèvement de l'âge légal prévue par la loi du 14 avril 2023 :
            l'âge d'ouverture des droits est gelé ({V5_LOI.agelegalGele}). Les règles bougent des deux côtés.
          </p>
          <p>
            <strong>Ce qu'on peut faire.</strong> Répartir l'épargne entre plusieurs enveloppes aux règles
            différentes (PER, assurance-vie, PEA), ne pas bâtir un projet sur un seul avantage fiscal, relire
            ses contrats chaque année. Voir{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">la fiscalité de la retraite par capitalisation</a>{" "}
            et <a href="/guide/fiscalite-sortie-per">la fiscalité à la sortie d'un PER</a>.{" "}
            <strong>Ce qu'on ne peut pas éliminer :</strong> l'incertitude sur les règles futures, y compris à la
            sortie, et sur le niveau des prélèvements.
          </p>

          <h2 id="liquidite">Mon épargne retraite peut-elle être bloquée ?</h2>
          <Reponse>
            Sur un PER, l'épargne est en principe indisponible jusqu'à la retraite, sauf cas de déblocage
            anticipé prévus par la loi, comme l'achat de la résidence principale ou certains accidents de la vie.
            L'assurance-vie et le PEA sont plus souples, avec des conséquences fiscales selon la durée.
          </Reponse>
          <p>
            <strong>Mécanisme.</strong> Le blocage est la contrepartie d'un avantage fiscal à l'entrée. Il devient un
            risque si un besoin de trésorerie survient : changement de situation, projet, aléa de santé non couvert.
            Vendre un actif en urgence, en période de baisse, aggrave le risque de marché.
          </p>
          <p>
            <strong>Ce qu'on peut faire.</strong> Garder une épargne de précaution disponible avant de verser sur
            un PER ; ne verser que ce dont on n'aura pas besoin avant la retraite ; répartir entre enveloppes
            bloquées et disponibles. Voir{" "}
            <a href="/guide/deblocage-anticipe-per">le déblocage anticipé du PER</a>.{" "}
            <strong>Ce qu'on ne peut pas éliminer :</strong> le blocage est inhérent à l'enveloppe ; les cas de
            déblocage ne couvrent pas tous les besoins.
          </p>

          <h2 id="faillite">Que se passe-t-il si l'assureur, la banque ou le gestionnaire fait défaut ?</h2>
          <Reponse>
            Des mécanismes de garantie existent mais ne couvrent pas tout. Pour les contrats d'assurance de
            personnes, le fonds de garantie (FGAP) intervient dans la limite de{" "}
            {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur pour
            l'assurance-vie, selon le FGAP. Il ne protège pas contre les pertes de valeur des
            supports de marché.
          </Reponse>
          <p>
            <strong>Mécanisme.</strong> Le risque de défaillance de l'établissement est faible mais réel ; celui d'une
            gestion inadaptée, d'un produit trop complexe ou d'une fraude l'est parfois davantage. L'AMF et l'ACPR publient
            des alertes et des listes de sites non autorisés.
          </p>
          <p>
            <strong>Ce qu'on peut faire.</strong> Vérifier l'agrément et l'immatriculation de l'intermédiaire, répartir son
            épargne entre plusieurs assureurs ou contrats, ne pas investir dans ce que l'on ne comprend pas, résister
            aux promesses de rendement garanti. Voir{" "}
            <a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">la garantie et la répartition sur plusieurs contrats</a>.{" "}
            <strong>Ce qu'on ne peut pas éliminer :</strong> le risque résiduel de défaillance, et le risque
            comportemental (vendre par peur, acheter par enthousiasme).
          </p>

          <h2 id="repartition">Capitalisation ou répartition : qu'est-ce qui change pour le risque ?</h2>
          <Reponse>
            Les deux systèmes sont exposés à des risques différents, pas à une absence de risque. En
            capitalisation, le risque pèse sur l'épargnant (marché, inflation, longévité, frais). En répartition,
            il dépend de la démographie, de l'économie et des règles, que la collectivité peut ajuster.
          </Reponse>
          <p>
            Selon le COR (rapport de juin 2026), dans le scénario de référence, la pension moyenne représenterait{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} du revenu d'activité moyen en 2070, contre{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} en 2025, avec une productivité de{" "}
            {pct(V5_COR.scenariosProductivite[1])} par an ; les variantes à {pct(V5_COR.scenariosProductivite[0])} et{" "}
            {pct(V5_COR.scenariosProductivite[2])} donnent d'autres résultats. Le système peut évoluer par plusieurs leviers
            (cotisations, âge de départ, indexation, ressources) ; nous ne tranchons pas entre eux. Pour la plupart des ménages,
            les deux coexistent déjà : pension de répartition et, le cas échéant, épargne personnelle. Voir{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences et risques</a>{" "}
            et <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR</a>.
          </p>

          <h2 id="tableau">Tableau récapitulatif : quel risque, quelle réponse, quelle limite ?</h2>
          <Reponse>
            Le tableau ci-dessous résume chaque risque, la réponse la plus courante et la limite de cette
            réponse. Il montre qu'aucune réponse ne supprime un risque : elle le déplace, le réduit ou en
            change le coût, d'où l'importance de choisir en connaissance de cause.
          </Reponse>
          <Tableau
            colonnes={["Risque", "Réponse possible", "Limite de la réponse"]}
            lignes={[
              ["Marché et ordre des rendements", "Diversifier, allonger l'horizon, désensibiliser, mixer fonds en euros et unités de compte, garder de la liquidité", "Rendement attendu plus faible ; une reprise peut être manquée"],
              ["Inflation", "Actifs réels, retraits revalorisés, rente partiellement indexée", "Aucune protection parfaite ; les rentes indexées démarrent plus bas"],
              ["Longévité", "Rente viagère partielle, départ plus tardif, retraits flexibles", "Rente en général non indexée ; capital moins transmissible"],
              ["Frais", "Comparer les frais totaux, supports peu coûteux", "Frais faibles ne garantissent pas la performance ni le service"],
              ["Règles fiscales", "Diversifier les enveloppes, relire chaque année", "Impossible d'anticiper les évolutions futures"],
              ["Blocage de l'épargne", "Épargne de précaution, répartition bloquée et disponible", "Le blocage est inhérent au PER ; tous les besoins ne sont pas couverts"],
              ["Défaillance et gestion", "Plusieurs contrats, vérification des agréments, produits compris", "Garanties plafonnées ; risque comportemental"],
            ]}
          />
          <ARetenir
            points={[
              "Le risque de marché est maximal autour du départ : l'ordre des rendements compte autant que leur moyenne.",
              `L'inflation et la longévité agissent lentement mais sur des décennies : ${euros(GRAND)} nominaux valent ${euros(CALCULS_RISQUES.valeur1000Reelle)} d'aujourd'hui après ${DUREE} ans à ${pct(INFL)}.`,
              `Les frais sont le risque que l'on maîtrise le mieux : entre frais faibles et frais élevés, l'écart atteint ${euros(fraisFaibles.capital - fraisEleves.capital)} dans l'exemple.`,
              "Chaque réponse a une limite : elle réduit un risque en en acceptant un autre.",
            ]}
          />

          <h2 id="pour-qui">Pour qui ces risques sont-ils plus supportables, et pour qui le sont-ils moins ?</h2>
          <p>
            Les risques pèsent surtout sur ceux qui n'ont ni marge ni autre revenu, et moins sur ceux qui ont du temps, une
            réserve et de la diversification. Dans le bloc ci-dessous, la colonne « adapté » désigne les profils pour lesquels
            ces risques sont plus supportables, la colonne « moins adapté » ceux pour lesquels ils le sont moins.
          </p>
          <PourQui
            pour={[
              "Une personne qui dispose d'un horizon d'au moins une dizaine d'années, d'une épargne de précaution et d'autres revenus que le capital.",
              "Quelqu'un qui accepte de voir la valeur de son épargne varier et de ne pas vendre dans la panique.",
              "Un épargnant qui diversifie entre enveloppes, supports et établissements, et vérifie ses frais.",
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
            <li>Supposer que les règles fiscales actuelles sont stables pendant toute la durée d'épargne.</li>
          </ul>
          <h3>Check-list</h3>
          <ol>
            <li>Lister ses enveloppes, leurs frais totaux et leur disponibilité.</li>
            <li>Mesurer sa capacité à supporter une baisse, en euros et en années.</li>
            <li>Prévoir une épargne de précaution hors enveloppes bloquées.</li>
            <li>Définir, avant la baisse, ce que l'on fera en cas de baisse (retraits réduits, réserve).</li>
            <li>Réexaminer chaque année l'allocation, les frais et les règles applicables ; tester ses hypothèses dans le{" "}
              <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
          </ol>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Si, quand et de combien les marchés baisseront, ni l'ordre des rendements de chaque épargnant.</li>
            <li>L'inflation des prochaines décennies et les rendements réels futurs.</li>
            <li>L'évolution des règles fiscales et des plafonds.</li>
            <li>La durée de vie et les dépenses de santé de chacun.</li>
            <li>Les chiffres de nos exemples sont des illustrations ; en particulier, la séquence de rendements n'est pas historique.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La retraite par capitalisation donne le contrôle de son épargne, mais en fait porter les risques à
            l'épargnant. Parmi eux, le risque de séquence autour du départ et la longévité sont les plus difficiles
            à gérer, tandis que les frais et la diversification sont ceux sur lesquels chacun a le plus de prise.
            L'enjeu n'est pas d'éliminer les risques, ce qui est impossible, mais de choisir ceux que l'on accepte,
            d'en connaître le prix et de garder de la marge.
          </p>
          <p>
            Selon votre statut, ces risques ne se posent pas de la même façon : voir les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>, ainsi que la page de
            référence sur <a href="/retraite-par-capitalisation">la retraite par capitalisation</a>.
            Pour situer ces risques dans votre situation, vous pouvez estimer votre effort d'épargne dans notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>, puis, si vous le souhaitez, en discuter lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour la suite du parcours, voir{" "}
            <a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">construire sa retraite par capitalisation pas à pas</a>.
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
      <CtaBanner title="Connaître ses risques avant de choisir : un point de départ pour votre bilan retraite." />
    </>
  );
}
