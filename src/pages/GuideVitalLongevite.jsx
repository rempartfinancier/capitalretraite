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
  DECUMULATION,
  V5_COR,
  V5_LOI,
  V5_RISQUES,
  V5_SCENARIOS,
  V8_LONGEVITE_DUREES,
  V8_REFORMES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { capitalPourRente } from "../lib/capitalisation-calculs.js";
import { CALCULS_LONGEVITE, FAQ } from "../lib/vital-faq/longevite.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const L = V8_LONGEVITE_DUREES;
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const DUREES = L.dureesAnnees;
const RENTE = L.renteMensuelleCibleEur;
const AGE = V5_SCENARIOS.ageDepart;
const INFL = V5_SCENARIOS.inflationPct;
const EVH = V5_RISQUES.esperanceVie60Hommes2025;
const EVF = V5_RISQUES.esperanceVie60Femmes2025;
const { capital, capitalRenteViagere, valeurRenteFixe, ageDepartMoyen, dureeApprocheeHommes, dureeApprocheeFemmes, TAUX_CONV } =
  CALCULS_LONGEVITE;
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const scenarios = [D, M, F];

const lignesCapital = DUREES.map((n) => [
  `${n} ans (jusqu'à ${AGE + n} ans)`,
  ...scenarios.map((s) => euros(capital(n, s.rendementReelPct))),
]);

const lignesSurcout = DUREES.slice(1).map((n, i) => [
  `De ${DUREES[i]} à ${n} ans`,
  ...scenarios.map((s) => euros(capital(n, s.rendementReelPct) - capital(DUREES[i], s.rendementReelPct))),
]);

const lignesErosion = L.horizonsErosionRenteAnnees.map((n) => [
  `Après ${n} ans`,
  euros(valeurRenteFixe(n)),
  pct(Math.round((1 - valeurRenteFixe(n) / RENTE) * 1000) / 10),
]);

const capitalRente25 = capitalPourRente(RENTE, M.rendementReelPct, DUREES[1]);
const ecartRenteRetraits = capitalRenteViagere - capitalRente25;

const sources = pickSources("inseeBilan2025", "cor2026Synthese", "drees2026", "lfss2026", "infoRetraite", "assuranceRetraite");

export default function GuideVitalLongevite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Pourquoi la capitalisation est devenue vitale · Longévité</span>
          <h1>Espérance de vie et retraite : comment financer 25 à 30 ans sans pension complète ?</h1>
          <p className="sub">
            Publié le {V8_REFORMES.maj} · mis à jour le {V8_REFORMES.maj}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            selon l'INSEE (bilan démographique 2025, données provisoires), l'espérance de vie à 60 ans est de {dec(EVH)} ans
            pour les hommes et de {dec(EVF)} ans pour les femmes. Avec un âge moyen de départ de {dec(ageDepartMoyen)} ans
            en 2025 selon le COR (rapport de juin 2026), cela représente en moyenne environ {Math.round(dureeApprocheeHommes)} à{" "}
            {Math.round(dureeApprocheeFemmes)} ans de retraite, et une part des retraités vit plus longtemps. Financer {euros(RENTE)} par
            mois en euros constants pendant {DUREES[1]} ans exige environ {euros(capital(DUREES[1], M.rendementReelPct))} dans notre
            scénario médian ({pct(M.rendementReelPct)} de rendement réel), et {euros(capital(DUREES[2], M.rendementReelPct))} pour{" "}
            {DUREES[2]} ans. Ces montants sont des illustrations, sans promesse de rendement ni de durée de vie.
          </EnBref>

          <p>
            Une salariée de 62 ans prépare son départ. Sa grand-mère a vécu jusqu'à 94 ans, son père est décédé à 71 ans. Elle ne
            sait pas combien de temps sa retraite durera, et elle se demande si sa pension, puis son épargne, tiendront aussi
            longtemps que sa vie. Ce guide traite cette seule question : la durée. Il s'inscrit dans la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>,
            qui rassemble les raisons de compléter sa pension. La longévité est une bonne nouvelle, qui a un coût : plus d'années à
            financer. Pour une vue d'ensemble des risques de l'épargne retraite, voir{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation</a>.
          </p>
          <p>
            Selon votre statut, voir l'espace <a href="/professions-liberales">professions libérales</a>, l'espace{" "}
            <a href="/independants">indépendants</a> ou l'espace <a href="/salaries">salariés</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["duree", "Combien de temps dure une retraite aujourd'hui ?"],
              ["risque", "Qu'est-ce que le risque de longévité ?"],
              ["capital", "Quel capital faut-il pour financer 20, 25, 30 ou 35 ans de retraite ?"],
              ["surcout", "Que coûtent cinq années de plus ?"],
              ["age", "Partir plus tard change-t-il l'équation ?"],
              ["rente", "Une rente viagère couvre-t-elle le risque de longévité ?"],
              ["choix", "Rente, retraits ou combinaison : comment raisonner ?"],
              ["pour-qui", "Pour qui la longévité est-elle un enjeu majeur ?"],
              ["erreurs", "Quelles erreurs éviter, et quelle démarche suivre ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="duree">Combien de temps dure une retraite aujourd'hui ?</h2>
          <Reponse>
            Selon l'INSEE (bilan démographique 2025, données provisoires), un homme de 60 ans a en moyenne {dec(EVH)} ans à vivre et
            une femme {dec(EVF)} ans. Pour un départ vers {dec(ageDepartMoyen)} ans, la retraite dure donc en moyenne environ{" "}
            {Math.round(dureeApprocheeHommes)} à {Math.round(dureeApprocheeFemmes)} ans, avec de fortes différences individuelles.
          </Reponse>
          <Definition terme="Espérance de vie à 60 ans">
            nombre moyen d'années qu'une personne de 60 ans peut espérer vivre si les conditions de mortalité observées une année
            donnée se maintenaient. C'est une moyenne statistique du moment, non une prévision de sa propre durée de vie.
          </Definition>
          <p>
            Le tableau ci-dessous situe les repères publics. L'espérance de vie à la naissance, plus connue, ne dit rien de la durée
            de retraite : elle inclut les décès précoces. À 60 ans, l'horizon se précise.
          </p>
          <Tableau
            legende="Repères de durée : INSEE (bilan démographique 2025, provisoire) et COR (rapport de juin 2026)"
            colonnes={["Repère", "Hommes", "Femmes"]}
            lignes={[
              ["Espérance de vie à la naissance (2025)", `${dec(V5_RISQUES.esperanceVieNaissanceHommes2025)} ans`, `${dec(V5_RISQUES.esperanceVieNaissanceFemmes2025)} ans`],
              ["Espérance de vie à 60 ans (2025)", `${dec(EVH)} ans`, `${dec(EVF)} ans`],
              [`Durée de retraite approchée (départ à ${dec(ageDepartMoyen)} ans)`, `environ ${dec(dureeApprocheeHommes)} ans`, `environ ${dec(dureeApprocheeFemmes)} ans`],
            ]}
          />
          <p>
            La dernière ligne est un ordre de grandeur que nous calculons nous-mêmes : espérance de vie à 60 ans moins l'écart entre
            60 ans et l'âge moyen de départ de {dec(ageDepartMoyen)} ans. Elle sous-estime légèrement la durée, car l'espérance de vie
            d'une personne encore en vie à 63 ans est un peu plus élevée que celle mesurée à 60 ans. Elle ne vaut que pour une moyenne.
            Selon la DREES (édition 2026), l'âge conjoncturel de départ effectif était de {V5_LOI.ageEffectifFin2024} fin 2024 : ces
            ordres de grandeur sont voisins.
          </p>

          <h2 id="risque">Qu'est-ce que le risque de longévité ?</h2>
          <Reponse>
            Le risque de longévité est celui de vivre plus longtemps que la durée financée, et de manquer de ressources en fin de vie.
            Comme l'espérance de vie est une moyenne, une partie des retraités la dépasse. Dans un régime par répartition, il est
            mutualisé ; sur une épargne personnelle, il pèse sur l'épargnant.
          </Reponse>
          <p>
            La pension de base et la retraite complémentaire obligatoires sont versées tant que l'on vit : elles couvrent donc le
            risque de longévité, quel que soit l'âge atteint. Le sujet de ce guide est ce qui ne l'est pas. Selon le COR (rapport de
            juin 2026), la pension moyenne représentait {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} du revenu d'activité moyen
            en 2025 et, dans le scénario de référence, {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070. Le taux de
            remplacement est détaillé dans{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">la page sur le taux de remplacement</a>. Ce qui manque
            entre la pension et le niveau de vie souhaité doit être couvert par un revenu complémentaire, et ce revenu doit lui aussi
            durer.
          </p>
          <p>
            Pour l'épargne, trois paramètres jouent : la durée à financer, le rendement réel obtenu (après frais et inflation) et le
            rythme des retraits. Allonger la durée de cinq ans ne coûte pas autant quand le rendement est élevé que quand il est nul,
            mais personne ne connaît à l'avance le rendement. D'où l'usage de scénarios plutôt que de prévisions.
          </p>

          <h2 id="capital">Quel capital faut-il pour financer 20, 25, 30 ou 35 ans de retraite ?</h2>
          <Reponse>
            Pour {euros(RENTE)} par mois en euros constants, il faut environ {euros(capital(DUREES[1], D.rendementReelPct))} pour{" "}
            {DUREES[1]} ans avec un rendement réel nul, {euros(capital(DUREES[1], M.rendementReelPct))} à {pct(M.rendementReelPct)} et{" "}
            {euros(capital(DUREES[1], F.rendementReelPct))} à {pct(F.rendementReelPct)}. Le montant augmente avec la durée, et
            davantage quand le rendement est faible.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Hypothèses : un capital disponible à {AGE} ans, des
            retraits mensuels de {euros(RENTE)} en euros constants (pouvoir d'achat d'aujourd'hui), un capital restant investi au même
            rendement réel, épuisé à la dernière échéance, sans impôt ni frais d'entrée. Les rendements sont ceux de nos trois scénarios
            de référence : {pct(D.rendementReelPct)} (défavorable), {pct(M.rendementReelPct)} (médian) et {pct(F.rendementReelPct)}{" "}
            (favorable). Le scénario défavorable n'est pas un plancher : un rendement réel négatif reste possible.
          </p>
          <Tableau
            legende={`Capital nécessaire à ${AGE} ans pour ${euros(RENTE)} par mois, selon la durée financée et le scénario (euros constants)`}
            colonnes={["Durée financée", `Défavorable (${pct(D.rendementReelPct)})`, `Médian (${pct(M.rendementReelPct)})`, `Favorable (${pct(F.rendementReelPct)})`]}
            lignes={lignesCapital}
          />
          <p>
            Lecture : avec un rendement réel nul, le capital est simplement {euros(RENTE)} × 12 mois × {DUREES[1]} ans, soit{" "}
            {euros(capital(DUREES[1], D.rendementReelPct))}. Avec un rendement positif, le capital restant investi produit une partie du
            revenu, ce qui réduit le montant nécessaire. Pour vous situer, la page{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser pour sa retraite</a> traduit
            ces capitaux en effort d'épargne mensuel selon l'âge.
          </p>

          <h2 id="surcout">Que coûtent cinq années de retraite supplémentaires ?</h2>
          <Reponse>
            À {pct(M.rendementReelPct)} de rendement réel, passer de {DUREES[1]} à {DUREES[2]} ans de retraite ajoute{" "}
            {euros(capital(DUREES[2], M.rendementReelPct) - capital(DUREES[1], M.rendementReelPct))} au capital nécessaire pour{" "}
            {euros(RENTE)} par mois. Avec un rendement réel nul, le surcoût est de {euros(RENTE * 12 * 5)} : il pèse davantage quand
            le rendement est faible.
          </Reponse>
          <Tableau
            legende={`Capital supplémentaire à prévoir pour ${euros(RENTE)} par mois quand la durée financée s'allonge (euros constants)`}
            colonnes={["Allongement", `Défavorable (${pct(D.rendementReelPct)})`, `Médian (${pct(M.rendementReelPct)})`, `Favorable (${pct(F.rendementReelPct)})`]}
            lignes={lignesSurcout}
          />
          <p>
            Deux enseignements. Le coût de chaque tranche de cinq années décroît avec la durée dans les scénarios à rendement positif,
            car les années lointaines pèsent moins dans le calcul d'un capital placé. Il reste constant ({euros(RENTE * 12 * 5)})
            lorsque le rendement réel est nul. La longévité est donc un risque dont le prix dépend d'une variable que l'on ne
            maîtrise pas : le rendement réel.
          </p>
          <ARetenir
            points={[
              `L'espérance de vie à 60 ans est de ${dec(EVH)} ans (hommes) et ${dec(EVF)} ans (femmes) selon l'INSEE (2025, provisoire) : une moyenne, pas une limite.`,
              `Pour ${euros(RENTE)} par mois en euros constants, le capital va de ${euros(capital(DUREES[1], F.rendementReelPct))} à ${euros(capital(DUREES[1], D.rendementReelPct))} pour ${DUREES[1]} ans selon le scénario.`,
              `Cinq années de plus coûtent ${euros(capital(DUREES[2], M.rendementReelPct) - capital(DUREES[1], M.rendementReelPct))} de capital dans le scénario médian, et ${euros(RENTE * 12 * 5)} si le rendement réel est nul.`,
              "Aucun de ces montants n'est une prévision : ils servent à mesurer l'ampleur du risque.",
            ]}
          />

          <h2 id="age">Partir plus tard change-t-il l'équation ?</h2>
          <Reponse>
            Oui, en partie. Travailler plus longtemps raccourcit la durée à financer, laisse davantage de temps pour épargner et
            augmente en général la pension. Selon le COR (rapport de juin 2026), l'âge moyen de départ est de{" "}
            {dec(V5_COR.ageDepartMoyen[2025])} ans en 2025 et de {dec(V5_COR.ageDepartMoyen.apres2040)} ans à partir des années 2040.
          </Reponse>
          <p>
            L'âge de départ est un levier individuel et collectif. Côté collectif, les règles ont évolué à plusieurs reprises : l'âge
            légal est passé de 60 à 62 ans en 2010, puis la loi du 14 avril 2023 a prévu son relèvement progressif à 64 ans, avant que
            la loi de financement de la sécurité sociale pour 2026 (article {V5_LOI.lfss2026Article}) n'en suspende temporairement la
            montée en charge. Les détails sont dans la page{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">les réformes des retraites depuis 1993</a>. Côté
            individuel, le choix dépend de la santé, de l'emploi, de la durée d'assurance et de la situation familiale ; la page{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ et durée d'assurance</a> en détaille les
            règles.
          </p>
          <p>
            Attention à deux limites. Partir plus tard n'est pas toujours possible : santé, licenciement ou pénibilité du travail
            peuvent l'empêcher. Et gagner quelques années d'activité ne supprime pas le sujet, il le déplace : un départ plus tardif
            diminue la durée à financer mais ne dit rien de la durée de vie réelle.
          </p>

          <h2 id="rente">Une rente viagère couvre-t-elle le risque de longévité ?</h2>
          <Reponse>
            Oui sur la durée : une rente viagère est versée tant que le bénéficiaire vit, et l'assureur mutualise le risque. En
            contrepartie, elle est en général fixe, donc érodée par l'inflation, et le capital converti n'est plus disponible ni, sauf
            option payante, transmissible.
          </Reponse>
          <Definition terme="Rente viagère">
            revenu versé régulièrement, en principe jusqu'au décès du bénéficiaire, en échange d'un capital. Son montant dépend de
            l'âge, des tables de mortalité, des taux, des frais et des options (réversion, indexation, durée minimale garantie).
          </Definition>
          <p>
            À titre d'ordre de grandeur, un taux de conversion de {pct(TAUX_CONV)} par an à {AGE} ans, sans réversion (la fourchette
            de nos hypothèses va de {pct(DECUMULATION.tauxConversionRente65.min)} à {pct(DECUMULATION.tauxConversionRente65.max)}),
            donnerait {euros(RENTE)} par mois pour un capital d'environ {euros(capitalRenteViagere)}. Ce taux varie selon l'assureur,
            l'âge et les options, et ne se retrouve pas à l'identique dans un contrat réel. La page{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">calcul du montant d'une rente viagère</a> détaille le
            mécanisme.
          </p>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Une rente fixe de {euros(RENTE)} par mois, avec une
            inflation de {pct(INFL)} par an, perd de son pouvoir d'achat avec le temps.
          </p>
          <Tableau
            legende={`Pouvoir d'achat d'une rente fixe de ${euros(RENTE)} par mois, avec ${pct(INFL)} d'inflation par an`}
            colonnes={["Horizon", "Valeur en euros d'aujourd'hui", "Perte de pouvoir d'achat"]}
            lignes={lignesErosion}
          />
          <p>
            L'érosion n'est pas une raison d'écarter la rente : elle est la contrepartie d'une couverture à vie. Elle justifie de
            regarder les options d'indexation, qui abaissent le montant de départ, et de ne convertir qu'une partie du capital. Pour
            l'effet de l'inflation sur l'ensemble des revenus, voir{" "}
            <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation et retraite</a>, et pour les limites
            propres à la rente, <a href="/guide/inconvenients-rente-viagere">les inconvénients de la rente viagère</a>.
          </p>

          <h2 id="choix">Rente, retraits ou combinaison : comment raisonner ?</h2>
          <Reponse>
            Chaque formule répond à un risque différent. La rente couvre la durée de vie mais fige le capital ; les retraits gardent la
            liberté, la transmission et l'exposition aux marchés, au prix d'un capital qui peut s'épuiser. Une combinaison partielle est
            une piste de réflexion, à examiner selon votre situation.
          </Reponse>
          <Tableau
            legende="Rente viagère et retraits programmés : ce que chaque formule couvre et ce qu'elle laisse ouvert"
            colonnes={["Critère", "Rente viagère", "Retraits programmés"]}
            lignes={[
              ["Risque de longévité", "Couvert à vie, quelle que soit la durée de vie", "Non couvert : le capital peut être épuisé avant la fin de la vie"],
              ["Inflation", "Rente en général fixe : pouvoir d'achat érodé ; une indexation est possible mais réduit le montant initial", "Retraits ajustables ; le capital investi peut suivre ou non les prix"],
              ["Marchés", "Risque porté par l'assureur, selon les engagements du contrat", "Risque porté par l'épargnant (krach, ordre des rendements)"],
              ["Souplesse", "Faible : conversion en principe irrévocable", "Forte : montants et calendrier modifiables"],
              ["Transmission", "Limitée, sauf options coûteuses", "Le capital restant reste dans le patrimoine"],
              ["Fiscalité", "Régime propre à la rente viagère à titre onéreux", "Selon l'enveloppe (PER, assurance-vie, PEA)"],
            ]}
          />
          <p>
            Pour illustrer l'écart d'ordre de grandeur : à {pct(M.rendementReelPct)} de rendement réel, financer {euros(RENTE)} par mois
            sur {DUREES[1]} ans demande {euros(capitalRente25)}, tandis que la rente viagère illustrée plus haut demande{" "}
            {euros(capitalRenteViagere)} pour la même mensualité, soit {euros(ecartRenteRetraits)} de plus. La comparaison est
            trompeuse si on la lit seule : la rente se poursuit au-delà de {DUREES[1]} ans, tant que l'on vit, alors que les retraits
            s'arrêtent quand le capital est épuisé. Le choix se discute donc en termes de risques, pas de montants. Voir{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a> et{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>
          <p>
            Beaucoup de retraités combinent plusieurs sources : pension de répartition, une part de capital en retraits flexibles et,
            parfois, une rente couvrant un socle de dépenses. Cette articulation fait l'objet de la page{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">répartition et capitalisation : quelle part</a>.
            Pour situer votre propre effort, voir <a href="/retraite-par-capitalisation">la retraite par capitalisation</a> et le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="pour-qui">Pour qui la longévité est-elle un enjeu majeur ?</h2>
          <p>
            Chacun est concerné, mais l'enjeu est plus fort pour ceux dont la pension couvre peu de leurs dépenses, et pour ceux dont
            les revenus complémentaires reposent sur un capital unique. Les femmes, dont l'espérance de vie est plus élevée dans les
            statistiques, et les personnes ayant des carrières courtes sont souvent plus exposées.
          </p>
          <PourQui
            pour={[
              "Une personne dont la pension couvre moins de ses dépenses habituelles, et qui devra financer le reste par un capital.",
              "Quelqu'un dont les parents ou grands-parents ont atteint un âge avancé, sans que cela préjuge de sa propre durée de vie.",
              "Un couple à un seul revenu ou dont l'un des membres a eu une carrière interrompue, qui doit aussi penser à la réversion.",
            ]}
            pasPour={[
              "Une personne dont les dépenses sont intégralement couvertes par une pension et des revenus à vie, pour qui le capital est un complément facultatif.",
              "Quelqu'un qui cherche un nombre d'années « exact » : aucun calcul ne remplace l'incertitude sur la durée de vie.",
              "Une personne qui se fonde sur ce guide pour décider seule d'une conversion en rente irréversible : cette décision mérite un examen de sa situation.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter, et quelle démarche suivre ?</h2>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Confondre espérance de vie et durée certaine de vie : une part importante des retraités la dépasse.</li>
            <li>Planifier avec l'espérance de vie à la naissance, qui sous-estime la durée d'une retraite.</li>
            <li>Dimensionner son capital sur la durée moyenne seule, sans marge pour les années tardives.</li>
            <li>Oublier que les dépenses de santé ou de dépendance peuvent augmenter en fin de vie.</li>
            <li>Convertir tout le capital en rente fixe sans mesurer l'érosion par l'inflation et la perte de disponibilité.</li>
            <li>À l'inverse, retirer un montant fixe élevé sans ajuster après une mauvaise année de marché.</li>
          </ul>
          <h3>Démarche en cinq étapes</h3>
          <ol>
            <li>Estimer sa pension à partir de son relevé de carrière sur info-retraite.fr, pour mesurer l'écart avec les dépenses visées.</li>
            <li>Choisir une durée de planification prudente, par exemple {DUREES[1]} à {DUREES[2]} ans, plutôt que la durée moyenne.</li>
            <li>Chiffrer le capital pour trois scénarios de rendement réel, comme dans le tableau ci-dessus.</li>
            <li>Réfléchir à un socle de dépenses à couvrir à vie (pension, éventuellement rente) et à une part flexible (retraits).</li>
            <li>Réexaminer ses hypothèses tous les ans ou après un événement de vie, notamment dans le{" "}
              <a href="/simulateur-retraite">simulateur de retraite</a>, et faire le point dans un{" "}
              <a href="/bilan-retraite">bilan retraite</a>.</li>
          </ol>
          <p>
            Les différentes tranches d'âge ne se heurtent pas aux mêmes contraintes : la page{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a> propose des repères
            adaptés à chaque horizon.
          </p>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>La durée de vie de chaque lecteur, et l'évolution future de l'espérance de vie : les chiffres INSEE de 2025 sont provisoires.</li>
            <li>Les rendements réels des prochaines décennies : les trois scénarios ne sont pas des prévisions.</li>
            <li>Les taux de conversion en rente que proposeront les assureurs à votre départ.</li>
            <li>L'évolution des règles de la retraite obligatoire et de la fiscalité de l'épargne et des rentes.</li>
            <li>Les dépenses de santé et de dépendance de chacun en fin de vie.</li>
            <li>Les montants de ce guide sont des illustrations sur hypothèses affichées, sans impôt, sans frais d'entrée et sans lien avec un cas réel.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            La longévité est la raison la moins controversée de compléter sa pension : elle ne dépend d'aucune hypothèse sur les règles
            futures, seulement du fait que l'on vit plus longtemps. Elle transforme une retraite de vingt ans en une retraite qui peut en durer
            trente ou plus, et le coût d'une année supplémentaire se paie en capital. Les pensions de répartition couvrent ce risque
            pour la part qu'elles assurent ; le reste de la dépense doit être financé par une épargne dont la durée est incertaine.
          </p>
          <p>
            Il n'existe pas de solution unique : la rente couvre la durée mais fige le capital, les retraits laissent la liberté mais
            exposent au risque d'épuisement. Le plus utile est de raisonner en socle et en flexible, de prévoir une marge, et de revoir
            ses hypothèses régulièrement. Pour mesurer ce qu'il faudrait dans votre situation, vous pouvez utiliser notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> puis, si vous le souhaitez, demander un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour l'incertitude sur vos droits futurs, voir{" "}
            <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">droits à la retraite futurs : que vérifier</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale", "Pourquoi la retraite par capitalisation est devenue vitale"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Risques de la retraite par capitalisation"],
              ["/guide/rente-viagere-ou-retraits-programmes", "Rente viagère ou retraits programmés"],
              ["/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat", "Inflation et retraite : pension et capital"],
              ["/guide/repartition-et-capitalisation-complementaires-quelle-part", "Répartition et capitalisation : quelle part de chaque ?"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs.
              Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
              en capital, d'inflation, de longévité, d'illiquidité, de frais et de changement de règles fiscales. Les règles
              citées sont celles connues au {V8_REFORMES.maj} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Financer une retraite longue : un point de départ pour votre bilan retraite." />
    </>
  );
}
