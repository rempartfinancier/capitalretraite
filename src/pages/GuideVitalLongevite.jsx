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
          <span className="eyebrow">Longévité</span>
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
            {DUREES[2]} ans.
          </EnBref>

          <p>
            Imaginons une salariée de 62 ans qui prépare son départ. Sa grand-mère a vécu jusqu'à 94 ans, son père est décédé à
            71 ans. Combien de temps durera sa retraite ? Elle n'en sait rien, et se demande si son épargne tiendra aussi longtemps
            qu'elle. Nous traitons ici cette seule question de la durée. Les autres raisons de compléter sa pension sont dans{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>.
            Pour l'ensemble des risques de l'épargne retraite, voir{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">les risques de la retraite par capitalisation</a>.
          </p>
          <p>
            Des pages sont aussi consacrées à chaque statut : l'espace <a href="/professions-liberales">professions libérales</a>, l'espace{" "}
            <a href="/independants">indépendants</a> ou l'espace <a href="/salaries">salariés</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["duree", "Combien de temps dure une retraite aujourd'hui ?"],
              ["risque", "Qu'est-ce que le risque de longévité ?"],
              ["capital", "Quel capital faut-il pour financer 20, 25, 30 ou 35 ans de retraite ?"],
              ["surcout", "Que coûtent cinq années de plus ?"],
              ["age", "Partir plus tard réduit-il le capital nécessaire ?"],
              ["rente", "Une rente viagère couvre-t-elle le risque de longévité ?"],
              ["choix", "Rente, retraits ou les deux ?"],
              ["pour-qui", "Qui est le plus exposé ?"],
              ["erreurs", "Les erreurs à éviter et les étapes à suivre"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre avis"],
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
            donnée se maintenaient. Cette moyenne statistique ne prédit pas la durée de vie d'une personne en particulier.
          </Definition>
          <p>
            On cite surtout l'espérance de vie à la naissance. Elle inclut les décès précoces et renseigne donc mal sur la durée
            d'une retraite. Mieux vaut partir de l'espérance de vie à 60 ans.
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
            Nous calculons nous-mêmes la dernière ligne : espérance de vie à 60 ans moins l'écart entre
            60 ans et l'âge moyen de départ de {dec(ageDepartMoyen)} ans. Le résultat est légèrement sous-estimé, car une personne
            encore en vie à 63 ans a une espérance de vie un peu plus élevée que celle mesurée à 60 ans. L'âge de départ retenu est
            proche de celui de la DREES (édition 2026), qui donne un âge conjoncturel de départ effectif
            de {V5_LOI.ageEffectifFin2024} fin 2024.
          </p>

          <h2 id="risque">Qu'est-ce que le risque de longévité ?</h2>
          <Reponse>
            Le risque de longévité est celui de vivre plus longtemps que la durée financée, et de manquer de ressources en fin de vie.
            Comme l'espérance de vie est une moyenne, une partie des retraités la dépasse. Un régime par répartition mutualise ce
            risque. Avec une épargne personnelle, c'est l'épargnant qui le porte.
          </Reponse>
          <p>
            La pension de base et la retraite complémentaire obligatoires sont versées tant que l'on vit. De ce côté, vous êtes
            couvert quel que soit l'âge atteint. Le problème vient du reste de vos dépenses. Selon le COR (rapport de
            juin 2026), la pension moyenne représentait {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} du revenu d'activité moyen
            en 2025 et, dans le scénario de référence, {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070. Le taux de
            remplacement est détaillé dans{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">la page sur le taux de remplacement</a>. Si votre
            pension ne suffit pas au niveau de vie que vous souhaitez, il faudra un revenu complémentaire, et ce revenu devra lui
            aussi durer.
          </p>
          <p>
            Le capital nécessaire varie avec la durée à financer, le rendement réel obtenu (après frais et inflation) et le
            rythme des retraits. Cinq ans de plus coûtent moins cher quand le rendement est élevé que quand il est nul. Comme
            personne ne connaît ce rendement à l'avance, nous calculons avec trois scénarios.
          </p>

          <h2 id="capital">Quel capital faut-il pour financer 20, 25, 30 ou 35 ans de retraite ?</h2>
          <Reponse>
            Pour {euros(RENTE)} par mois en euros constants, il faut environ {euros(capital(DUREES[1], D.rendementReelPct))} pour{" "}
            {DUREES[1]} ans avec un rendement réel nul, {euros(capital(DUREES[1], M.rendementReelPct))} à {pct(M.rendementReelPct)} et{" "}
            {euros(capital(DUREES[1], F.rendementReelPct))} à {pct(F.rendementReelPct)}. Le montant augmente avec la durée, et
            davantage quand le rendement est faible.
          </Reponse>
          <p>
            <strong>Nos hypothèses.</strong> Un capital disponible à {AGE} ans, des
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
            Avec un rendement réel nul, le capital est simplement {euros(RENTE)} × 12 mois × {DUREES[1]} ans, soit{" "}
            {euros(capital(DUREES[1], D.rendementReelPct))}. Avec un rendement positif, le capital restant investi produit une partie du
            revenu, et il en faut donc moins au départ. La page{" "}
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
            Si le rendement est positif, chaque tranche de cinq années coûte moins cher que la précédente, car l'argent destiné aux
            années lointaines a plus de temps pour fructifier. Si le rendement réel est nul, chaque tranche coûte la même chose
            ({euros(RENTE * 12 * 5)}). Le prix d'une vie longue dépend donc beaucoup d'un rendement que vous ne maîtrisez pas.
          </p>
          <ARetenir
            points={[
              `L'espérance de vie à 60 ans est de ${dec(EVH)} ans (hommes) et ${dec(EVF)} ans (femmes) selon l'INSEE (2025, provisoire). C'est une moyenne, qu'une partie des retraités dépasse.`,
              `Pour ${euros(RENTE)} par mois en euros constants, le capital va de ${euros(capital(DUREES[1], F.rendementReelPct))} à ${euros(capital(DUREES[1], D.rendementReelPct))} pour ${DUREES[1]} ans selon le scénario.`,
              `Cinq années de plus coûtent ${euros(capital(DUREES[2], M.rendementReelPct) - capital(DUREES[1], M.rendementReelPct))} de capital dans le scénario médian, et ${euros(RENTE * 12 * 5)} si le rendement réel est nul.`,
              "Ces montants mesurent l'ampleur du risque et ne prévoient rien.",
            ]}
          />

          <h2 id="age">Partir plus tard réduit-il le capital nécessaire ?</h2>
          <Reponse>
            Oui, en partie. Travailler plus longtemps raccourcit la durée à financer, laisse davantage de temps pour épargner et
            augmente en général la pension. Selon le COR (rapport de juin 2026), l'âge moyen de départ est de{" "}
            {dec(V5_COR.ageDepartMoyen[2025])} ans en 2025 et de {dec(V5_COR.ageDepartMoyen.apres2040)} ans à partir des années 2040.
          </Reponse>
          <p>
            L'âge de départ dépend d'abord de la loi, qui a changé à plusieurs reprises. L'âge
            légal est passé de 60 à 62 ans en 2010, puis la loi du 14 avril 2023 a prévu son relèvement progressif à 64 ans, avant que
            la loi de financement de la sécurité sociale pour 2026 (article {V5_LOI.lfss2026Article}) n'en suspende temporairement la
            montée en charge. Les détails sont dans la page{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">les réformes des retraites depuis 1993</a>. Dans
            ce cadre, votre choix dépend de votre santé, de votre emploi, de votre durée d'assurance et de votre famille ; la page{" "}
            <a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">âge de départ et durée d'assurance</a> en détaille les
            règles.
          </p>
          <p>
            Partir plus tard n'est pas toujours possible : la santé, un licenciement ou la pénibilité du travail
            peuvent l'empêcher. Et même en travaillant quelques années de plus, vous aurez moins d'années à financer sans savoir
            combien exactement.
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
            Un taux de conversion de {pct(TAUX_CONV)} par an à {AGE} ans, sans réversion (la fourchette
            de nos hypothèses va de {pct(DECUMULATION.tauxConversionRente65.min)} à {pct(DECUMULATION.tauxConversionRente65.max)}),
            donnerait {euros(RENTE)} par mois pour un capital d'environ {euros(capitalRenteViagere)}. Ce taux varie selon l'assureur,
            l'âge et les options, et ne se retrouve pas à l'identique dans un contrat réel. La page{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">calcul du montant d'une rente viagère</a> détaille le
            mécanisme.
          </p>
          <p>
            Une rente fixe perd aussi du pouvoir d'achat avec le temps. Le tableau montre ce que deviennent {euros(RENTE)} par mois
            avec une inflation de {pct(INFL)} par an.
          </p>
          <Tableau
            legende={`Pouvoir d'achat d'une rente fixe de ${euros(RENTE)} par mois, avec ${pct(INFL)} d'inflation par an`}
            colonnes={["Horizon", "Valeur en euros d'aujourd'hui", "Perte de pouvoir d'achat"]}
            lignes={lignesErosion}
          />
          <p>
            Cette perte ne suffit pas à écarter la rente, qui reste versée à vie. Elle justifie en revanche de
            regarder les options d'indexation, même si elles abaissent le montant de départ, et de ne convertir qu'une partie du
            capital. Pour l'effet de l'inflation sur l'ensemble des revenus, voir{" "}
            <a href="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat">inflation et retraite</a>, et pour les limites
            propres à la rente, <a href="/guide/inconvenients-rente-viagere">les inconvénients de la rente viagère</a>.
          </p>

          <h2 id="choix">Rente, retraits ou les deux ?</h2>
          <Reponse>
            La rente couvre toute la durée de vie, mais fige le capital. Avec des retraits, vous gardez la liberté de changer d'avis
            et de transmettre, en restant exposé aux marchés et au risque d'épuiser votre épargne. On peut combiner les deux, par
            exemple avec une rente qui paie les dépenses courantes que la pension ne couvre pas.
          </Reponse>
          <Tableau
            legende="Rente viagère et retraits programmés, critère par critère"
            colonnes={["Critère", "Rente viagère", "Retraits programmés"]}
            lignes={[
              ["Risque de longévité", "Couvert à vie, quelle que soit la durée de vie", "Non couvert : le capital peut être épuisé avant la fin de la vie"],
              ["Inflation", "Rente en général fixe : pouvoir d'achat érodé ; une indexation est possible mais réduit le montant initial", "Retraits ajustables ; le capital investi peut suivre ou non les prix"],
              ["Marchés", "Risque porté par l'assureur, selon les engagements du contrat", "Risque porté par l'épargnant (krach, ordre des rendements)"],
              ["Souplesse", "Faible : conversion en principe irrévocable", "Forte : montants et calendrier modifiables"],
              ["Transmission", "Limitée, sauf options coûteuses", "Le capital restant reste dans le patrimoine"],
              ["Fiscalité", "Régime propre à la rente viagère à titre onéreux", "Selon le placement (PER, assurance-vie, PEA)"],
            ]}
          />
          <p>
            À {pct(M.rendementReelPct)} de rendement réel, financer {euros(RENTE)} par mois
            sur {DUREES[1]} ans demande {euros(capitalRente25)}, tandis que la rente viagère illustrée plus haut demande{" "}
            {euros(capitalRenteViagere)} pour la même mensualité, soit {euros(ecartRenteRetraits)} de plus. La rente
            paraît plus chère, mais elle se poursuit au-delà de {DUREES[1]} ans, tant que l'on vit, alors que les retraits
            s'arrêtent quand le capital est épuisé. Demandez-vous donc quel risque vous préférez garder. Voir{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a> et{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>
          <p>
            On peut aussi réunir plusieurs revenus : la pension de répartition, des retraits que l'on ajuste et,
            parfois, une rente pour les dépenses de base. Le partage entre les deux systèmes est traité dans{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">répartition et capitalisation : quelle part</a>.
            Pour savoir combien épargner, voir <a href="/retraite-par-capitalisation">la retraite par capitalisation</a> et le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="pour-qui">Qui est le plus exposé ?</h2>
          <p>
            Vous l'êtes davantage si votre pension couvre une faible part de vos dépenses, ou si vos
            revenus complémentaires reposent sur un capital unique. Les femmes, dont l'espérance de vie est plus élevée dans les
            statistiques, et les personnes ayant des carrières courtes sont souvent plus exposées.
          </p>
          <PourQui
            pour={[
              "Votre pension ne couvrira pas toutes vos dépenses habituelles et un capital devra financer le reste.",
              "Vos parents ou grands-parents ont atteint un âge avancé, même si cela ne préjuge pas de votre propre durée de vie.",
              "Vous êtes un couple à un seul revenu, ou l'un de vous a eu une carrière interrompue : pensez aussi à la réversion.",
            ]}
            pasPour={[
              "Votre pension et vos autres revenus à vie couvrent toutes vos dépenses : le capital est alors un complément facultatif.",
              "Vous cherchez un nombre d'années « exact » : aucun calcul ne peut le donner.",
              "Vous voulez décider seul, sur la base de ce guide, d'une conversion en rente : elle est irréversible et mérite un examen de votre situation.",
            ]}
          />

          <h2 id="erreurs">Les erreurs à éviter et les étapes à suivre</h2>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Prendre l'espérance de vie pour une durée certaine : une part importante des retraités la dépasse.</li>
            <li>Planifier avec l'espérance de vie à la naissance, qui sous-estime la durée d'une retraite.</li>
            <li>Calculer son capital sur la durée moyenne, sans marge pour les années tardives.</li>
            <li>Oublier que les dépenses de santé ou de dépendance peuvent augmenter en fin de vie.</li>
            <li>Convertir tout le capital en rente fixe sans mesurer l'érosion par l'inflation et la perte de disponibilité.</li>
            <li>À l'inverse, retirer un montant fixe élevé sans ajuster après une mauvaise année de marché.</li>
          </ul>
          <h3>Cinq étapes</h3>
          <ol>
            <li>Estimer sa pension à partir de son relevé de carrière sur info-retraite.fr, pour mesurer l'écart avec les dépenses visées.</li>
            <li>Choisir une durée prudente, par exemple {DUREES[1]} à {DUREES[2]} ans, plutôt que la durée moyenne.</li>
            <li>Chiffrer le capital pour trois scénarios de rendement réel, comme dans le tableau ci-dessus.</li>
            <li>Séparer les dépenses à couvrir à vie (pension, éventuellement rente) de celles que l'on peut ajuster (retraits).</li>
            <li>Réexaminer ses hypothèses tous les ans ou après un événement de vie, notamment dans le{" "}
              <a href="/simulateur-retraite">simulateur de retraite</a>, et faire le point dans un{" "}
              <a href="/bilan-retraite">bilan retraite</a>.</li>
          </ol>
          <p>
            À 35 ans ou à 60 ans, les priorités changent : la page{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a> donne des repères
            pour chaque période.
          </p>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>La durée de vie de chaque lecteur, et l'évolution future de l'espérance de vie : les chiffres INSEE de 2025 sont provisoires.</li>
            <li>Les rendements réels des prochaines décennies.</li>
            <li>Les taux de conversion en rente que proposeront les assureurs à votre départ.</li>
            <li>L'évolution des règles de la retraite obligatoire et de la fiscalité de l'épargne et des rentes.</li>
            <li>Les dépenses de santé et de dépendance de chacun en fin de vie.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre avis</h2>
          <p>
            Quelles que soient les règles futures, le fait de vivre plus longtemps justifie à lui seul de préparer un complément.
            Une retraite que l'on imagine de vingt ans peut en durer trente ou plus, et chaque année supplémentaire demande du capital.
            Ne calculez donc pas sur la durée moyenne : prévoyez {DUREES[1]} à {DUREES[2]} ans.
          </p>
          <p>
            Commencez par compter les dépenses que vous ne pourrez pas réduire, et vérifiez que votre pension les couvre. Si ce n'est
            pas le cas, une rente sur une partie du capital mérite d'être étudiée. Gardez le reste en retraits que vous pourrez
            ajuster, et refaites vos calculs régulièrement. Pour les commencer, vous pouvez utiliser notre{" "}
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
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont fictifs, calculés sans
              impôt ni frais d'entrée, et ne préjugent pas des résultats futurs.
              Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte
              en capital, d'inflation, de longévité, d'illiquidité, de frais et de changement de règles fiscales. Les règles
              citées sont celles connues au {V8_REFORMES.maj} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Calculer ce que demanderait une retraite longue" />
    </>
  );
}
