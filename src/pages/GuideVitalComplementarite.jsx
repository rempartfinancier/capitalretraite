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
  V5_COR,
  V5_FRANCE,
  V5_PAYS,
  V5_SCENARIOS,
  V8_COMPLEMENTARITE_MIX as MIX,
  V8_REFORMES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { capitalPourRente, versementPourCapital } from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/vital-faq/complementarite.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const DATE = V8_REFORMES.maj;
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const AGE_DEP = V5_SCENARIOS.ageDepart;
const REV = MIX.revenuNetMensuelEur;
const OBJ = MIX.objectifPartRevenuPct;
const HORIZON = MIX.dureeEpargneAnnees;
const CIBLE = (REV * OBJ) / 100;
const P25 = V5_COR.pensionRelativeRevenuActivitePct[2025];
const P70 = V5_COR.pensionRelativeRevenuActivitePct[2070];
const PENSION_25 = (REV * P25) / 100;
const PENSION_70 = (REV * P70) / 100;
const ECART_25 = CIBLE - PENSION_25;
const ECART_70 = CIBLE - PENSION_70;
const capital = (rente, s) => capitalPourRente(rente, s.rendementReelPct, DUREE);
const effort = (rente, s) => versementPourCapital(capital(rente, s), s.rendementReelPct, HORIZON);
const FRANCE = V5_PAYS.lignes.find((l) => l.pays === "France");
const PAYS_BAS = V5_PAYS.lignes.find((l) => l.pays === "Pays-Bas");
const ALLEMAGNE = V5_PAYS.lignes.find((l) => l.pays === "Allemagne");
const dec = (n) => n.toLocaleString("fr-FR", { maximumFractionDigits: 1 });

const lignesMix = MIX.partsCapitalisationPct.map((p) => {
  const partCapi = (CIBLE * p) / 100;
  return [
    `${pct(p)} du revenu visé`,
    euros(CIBLE - partCapi),
    euros(partCapi),
    euros(capital(partCapi, D)),
    euros(capital(partCapi, M)),
    euros(capital(partCapi, F)),
  ];
});

const lignesEcart = [
  ["Pension à " + pct(P25) + " du revenu d'activité (niveau 2025)", euros(PENSION_25), euros(ECART_25), euros(capital(ECART_25, M)), euros(effort(ECART_25, M))],
  ["Pension à " + pct(P70) + " du revenu d'activité (niveau 2070 du scénario de référence)", euros(PENSION_70), euros(ECART_70), euros(capital(ECART_70, M)), euros(effort(ECART_70, M))],
];

const sources = pickSources(
  "drees2026",
  "cor2026Synthese",
  "ocdePag2025",
  "dgTresorPer",
  "rafp2025",
  "pensionsmyndigheten",
  "govukAutoEnrolment",
  "amfEpargnants"
);

export default function GuideVitalComplementarite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Pourquoi la capitalisation compte · Complémentarité</span>
          <h1>Répartition et capitalisation : deux piliers complémentaires, quelle part pour chacun ?</h1>
          <p className="sub">
            Publié le {DATE} · mis à jour le {DATE}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la répartition et la capitalisation ne s'opposent pas : elles reposent sur des risques différents.
            Selon la DREES (édition 2026, données 2024), la retraite supplémentaire par capitalisation représente
            environ {pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations retraite et{" "}
            {pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations en France. Selon le COR (rapport de juin 2026),
            la pension moyenne rapportée au revenu d'activité moyen passerait de {pct(P25)} en 2025 à {pct(P70)} en
            2070 dans le scénario de référence. Dans l'exemple de cette page, viser {euros(CIBLE)} par mois à
            partir d'une pension de {euros(PENSION_70)} laisse un écart de {euros(ECART_70)} par mois à couvrir
            autrement. Aucun résultat n'est garanti.
          </EnBref>

          <p>
            Un couple de quinquagénaires entend deux discours opposés. Le premier affirme que la pension de
            répartition suffira ; le second, qu'il faut tout capitaliser. Aucun des deux ne décrit la réalité d'un
            ménage ordinaire, qui perçoit une pension de répartition et, le cas échéant, des revenus d'épargne. Ce guide
            explique pourquoi les deux systèmes se complètent, quels risques chacun porte, et comment réfléchir à la part
            de chacun. Il s'inscrit dans la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>{" "}
            et prolonge le comparatif{" "}
            <a href="/guide/capitalisation-ou-repartition-differences-risques">capitalisation ou répartition : différences et risques</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["complementaires", "Répartition et capitalisation sont-elles complémentaires ?"],
              ["risques", "Quels risques différents portent les deux systèmes ?"],
              ["poids", "Quel poids a la capitalisation en France aujourd'hui ?"],
              ["etranger", "Que montre la comparaison internationale ?"],
              ["mix", "À quoi ressemble un mix de revenus à la retraite ?"],
              ["ecart", "Comment chiffrer l'écart à combler ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["pour-qui", "Pour qui un mix est-il adapté ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="complementaires">Répartition et capitalisation sont-elles complémentaires ?</h2>
          <Reponse>
            Oui. Dans la répartition, les cotisations des actifs financent les pensions des retraités de la même
            période ; dans la capitalisation, chacun épargne pour lui-même un capital qu'il transformera en revenus. Les deux
            ne mobilisent pas les mêmes ressources ni les mêmes risques : les associer répartit les sources de revenu plutôt que
            de tout faire reposer sur une seule.
          </Reponse>
          <Definition terme="Retraite par répartition">
            système dans lequel les cotisations versées une année servent à payer les pensions de la même année. Les droits
            acquis sont une créance sur les cotisations futures.
          </Definition>
          <Definition terme="Retraite par capitalisation">
            système dans lequel chacun, ou un groupe, constitue une épargne placée sur des actifs, puis la convertit en rente ou en
            retraits. Le niveau des revenus dépend de l'épargne versée, des frais, des rendements et de l'inflation.
          </Definition>
          <p>
            Opposer les deux est une facilité de langage. Dans les faits, tous les grands pays combinent des degrés
            variables de l'un et de l'autre. En France, les régimes obligatoires fonctionnent par répartition, à l'exception
            du régime additionnel de la fonction publique (RAFP), créé en {V5_FRANCE.rafpCreation} et fonctionnant par capitalisation obligatoire. Les dispositifs supplémentaires, eux, fonctionnent
            pour l'essentiel par capitalisation. Pour un panorama des dispositifs, voir{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">la retraite par capitalisation en France : quelles enveloppes</a>.
          </p>

          <h2 id="risques">Quels risques différents portent les deux systèmes ?</h2>
          <Reponse>
            La répartition porte un risque collectif : démographie, croissance, règles décidées par la collectivité. La capitalisation
            porte un risque individuel : marchés, inflation, frais, durée de vie. Un choc sur l'un n'est pas un choc sur l'autre, ce
            qui est précisément l'intérêt de ne pas dépendre d'une seule source.
          </Reponse>
          <Tableau
            colonnes={["Risque", "Répartition", "Capitalisation"]}
            lignes={[
              ["Démographie", "Directement exposée : le rapport entre actifs et retraités compte", "Peu exposée directement, mais les prix des actifs peuvent dépendre de l'économie"],
              ["Règles et décisions publiques", "Âge, durée, indexation et cotisations peuvent changer", "Fiscalité et plafonds peuvent changer ; le capital reste personnel"],
              ["Marchés financiers", "Indirectement, via la croissance et l'emploi", "Directement : une baisse réduit le capital, surtout près du départ"],
              ["Inflation", "Dépend de l'indexation des pensions décidée par les règles en vigueur", "Érosion d'un capital non investi ou d'une rente non revalorisée"],
              ["Longévité", "Mutualisée : la pension est versée à vie", "Individuelle : le capital peut s'épuiser, sauf rente viagère"],
              ["Frais", "Gestion du régime, peu visible pour l'assuré", "Frais de contrat et de supports, visibles et cumulatifs"],
              ["Transmission", "Limitée (réversion sous conditions)", "Possible, selon l'enveloppe et le mode de sortie"],
            ]}
            legende="Des risques de nature différente, sans hiérarchie. Source : analyse de la rédaction, à partir des textes et rapports cités."
          />
          <p>
            Le COR (rapport de juin 2026) précise que ses projections reposent sur l'hypothèse de structures de patrimoine
            inchangées, et que les assurés pourraient accroître leur effort d'épargne ou repousser leur départ. Sa lecture est
            sobre : le système peut évoluer par plusieurs leviers (cotisations, âge de départ, indexation, ressources), et nous ne
            tranchons pas entre eux. Pour aller plus loin sur les risques propres à la capitalisation, voir{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la retraite par capitalisation : inflation, krach, longévité</a>.
          </p>
          <ARetenir
            points={[
              "Les deux systèmes ne sont pas exposés aux mêmes chocs : c'est la raison principale de les associer.",
              "La longévité est mutualisée en répartition, individuelle en capitalisation.",
              "Aucun système n'est sans risque ; chacun peut décevoir autrement.",
            ]}
          />

          <h2 id="poids">Quel poids a la capitalisation en France aujourd'hui ?</h2>
          <Reponse>
            Un poids encore limité. Selon la DREES (édition 2026, données 2024), les dispositifs supplémentaires par capitalisation
            représentent environ {pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations retraite ({dec(V5_FRANCE.cotisationsSupplementairesMdEur2024)} Md€) et environ{" "}
            {pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations ({dec(V5_FRANCE.prestationsSupplementairesMdEur2024)} Md€). L'essentiel des pensions vient de la répartition.
          </Reponse>
          <p>
            Ces ordres de grandeur ne disent pas que la capitalisation est marginale pour chacun : elle peut peser davantage pour un
            indépendant, un cadre ou un fonctionnaire, selon son statut. Ils montrent que, à l'échelle nationale, la capitalisation
            est encore un complément. Les prestations pèsent moins que les cotisations notamment parce que les dispositifs récents, comme le plan d'épargne retraite
            (PER) commercialisé depuis le {V5_FRANCE.perDateCommercialisation}, sont encore en phase d'accumulation.
          </p>
          <Tableau
            colonnes={["Repère", "Valeur", "Source"]}
            lignes={[
              ["Retraités de droit direct", `${dec(V5_FRANCE.retraitesDroitDirectMillions2024)} millions (fin 2024)`, "DREES, édition 2026"],
              ["Pension moyenne de droit direct (brute, tous régimes)", `${euros(V5_FRANCE.pensionMoyenneBrute)} par mois`, "DREES, édition 2026"],
              ["Encours des PER (31 décembre 2025)", `${dec(V5_FRANCE.perEncoursMdEur)} Md€, ${dec(V5_FRANCE.perTitulairesMillions)} millions de titulaires`, "DG Trésor, 5 juin 2026"],
              ["Actif net du RAFP (fin 2025)", `${dec(V5_FRANCE.rafpActifNetMdEur)} Md€ ; ${dec(V5_FRANCE.rafpAgentsCotisantsMillions)} millions d'agents ayant cotisé`, "ERAFP, rapport annuel 2025"],
            ]}
          />
          <p>
            Le constat tient en une phrase : en France, la répartition reste le socle, et l'épargne retraite en est le complément
            dont le poids progresse. Selon votre statut, voir l'espace{" "}
            <a href="/professions-liberales">professions libérales</a>, l'espace <a href="/independants">indépendants</a> ou l'espace{" "}
            <a href="/salaries">salariés</a>, où les dispositifs disponibles diffèrent.
          </p>

          <h2 id="etranger">Que montre la comparaison internationale ?</h2>
          <Reponse>
            Elle montre des dosages très différents, sans modèle universel. Selon l'OCDE (Pensions at a Glance 2025), les actifs
            des fonds de retraite atteignent {pct(PAYS_BAS.actifsPibPct)} du PIB aux Pays-Bas, {pct(FRANCE.actifsPibPct)} en
            France et {pct(ALLEMAGNE.actifsPibPct)} en Allemagne. Ces chiffres ne se comparent pas directement : périmètres et règles diffèrent.
          </Reponse>
          <Tableau
            colonnes={["Pays", "Actifs de retraite (% du PIB)", "Taux de remplacement net (salaire moyen)", "Âge de pension du modèle"]}
            lignes={[
              ...V5_PAYS.lignes.map((l) => [l.pays, pct(l.actifsPibPct), pct(l.remplacementNetPct), `${l.agePension} ans`]),
              ["Moyenne OCDE", pct(V5_PAYS.moyenneOcdeActifsPibPct), pct(V5_PAYS.moyenneOcdeRemplacementNetPct), "—"],
            ]}
            legende="OCDE, Pensions at a Glance 2025 (tableaux 9.2 et 4.4) : taux de remplacement net, carrière complète, salarié au salaire moyen, régimes obligatoires. Prudence de lecture ci-dessous."
          />
          <p>
            Trois mises en garde. D'abord, une part importante des actifs danois et néerlandais relève de fonds de pension professionnels
            collectifs obligatoires ou quasi obligatoires : on n'y trouve pas une épargne individuelle libre comme en France. Ensuite, le taux
            de remplacement dépend du périmètre, de la carrière type et de l'âge de pension du modèle : un taux de {pct(FRANCE.remplacementNetPct)} pour la
            France ne dit rien du niveau réel de chaque retraité. Enfin, un actif élevé en pourcentage du PIB ne mesure ni le niveau de vie des retraités ni la
            solidité du système.
          </p>
          <p>
            Quelques exemples de dosage, selon les sources officielles de chaque pays. En Suède, la cotisation de{" "}
            {pct(V5_PAYS.suedeCotisationTotalPct)} se partage entre {pct(V5_PAYS.suedeCotisationNotionnellePct)} vers un compte notionnel (répartition) et{" "}
            {pct(V5_PAYS.suedeCotisationPremiumPct)} vers des comptes individuels capitalisés. Au Royaume-Uni, l'inscription automatique à un régime
            d'entreprise représente au minimum {pct(V5_PAYS.royaumeUniAutoEnrolmentTotalPct)} du revenu éligible (dont {pct(V5_PAYS.royaumeUniAutoEnrolmentEmployeurPct)} par l'employeur). En Australie, la cotisation employeur obligatoire
            est de {pct(V5_PAYS.australieSuperGuaranteePct)} depuis le 1er juillet 2025. Le Chili a ajouté en 2025 une cotisation employeur, qui atteindrait {pct(V5_PAYS.chiliCotisationEmployeurTotalPct)} au total
            à terme. Ces pays combinent tous plusieurs piliers, et plusieurs ajustent encore leurs règles. Pour le détail, voir{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">la retraite par capitalisation à l'étranger : enseignements</a>.
          </p>

          <h2 id="mix">À quoi ressemble un mix de revenus à la retraite ?</h2>
          <Reponse>
            Un mix de revenus associe plusieurs sources : pension de base, retraite complémentaire, épargne retraite, patrimoine
            immobilier, éventuel revenu d'activité. Il n'existe pas de proportion idéale. Le dosage dépend de la carrière, du statut, de
            l'âge, de la tolérance au risque et du patrimoine déjà constitué.
          </Reponse>
          <p>
            L'exemple ci-dessous est illustratif, sans lien avec un cas réel. Un ménage dispose d'un revenu d'activité net de {euros(REV)} par mois.
            Il souhaite, à titre d'hypothèse, retrouver {pct(OBJ)} de ce revenu, soit {euros(CIBLE)} par mois en euros constants, pendant {DUREE} ans à
            partir de {AGE_DEP} ans. Le tableau montre trois mix possibles et le capital que la part de capitalisation exigerait selon trois scénarios de
            rendement réel, net de frais et d'inflation ({pct(D.rendementReelPct)}, {pct(M.rendementReelPct)} et {pct(F.rendementReelPct)} par an). Ces scénarios
            encadrent l'incertitude ; ils ne sont pas des prévisions.
          </p>
          <Tableau
            colonnes={["Part issue de la capitalisation", "Revenu issu de la répartition", "Revenu issu de la capitalisation", `Capital requis, scénario ${D.libelle}`, `Capital requis, scénario ${M.libelle}`, `Capital requis, scénario ${F.libelle}`]}
            lignes={lignesMix}
            legende={`Revenu visé : ${euros(CIBLE)} par mois pendant ${DUREE} ans, en euros constants, avant impôts et prélèvements. Capital calculé par la fonction capitalPourRente de capitalisation-calculs.`}
          />
          <p>
            Lecture : plus la part issue de la capitalisation est grande, plus le capital à constituer l'est aussi, et plus l'hypothèse de rendement pèse. Dans le scénario {D.libelle}, le capital requis pour
            la part la plus élevée est de {euros(capital((CIBLE * MIX.partsCapitalisationPct[2]) / 100, D))}, contre {euros(capital((CIBLE * MIX.partsCapitalisationPct[2]) / 100, F))} dans
            le scénario {F.libelle}.
          </p>
          <ol>
            <li>Estimer sa pension de répartition à partir du relevé de carrière, sur le portail officiel info-retraite.fr.</li>
            <li>Fixer un revenu visé, en euros constants, et en déduire l'écart éventuel.</li>
            <li>Lister les autres sources possibles : épargne retraite, patrimoine immobilier, revenu d'activité à temps partiel.</li>
            <li>Tester plusieurs hypothèses de rendement, d'inflation et de durée dans le <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
            <li>Choisir les enveloppes en fonction de leurs frais, de leur fiscalité et de leur disponibilité.</li>
          </ol>

          <h2 id="ecart">Comment chiffrer l'écart à combler ?</h2>
          <Reponse>
            On compare le revenu visé à la pension attendue, puis on calcule le capital et l'effort mensuel que l'écart représente. Dans l'exemple, appliquer
            les taux moyens du COR au cas composite donne un écart de {euros(ECART_25)} à {euros(ECART_70)} par mois. Ce calcul est une illustration, pas
            une estimation de votre pension.
          </Reponse>
          <p>
            Selon le COR (rapport de juin 2026), la pension moyenne représente {pct(P25)} du revenu d'activité moyen en 2025 et
            en représenterait {pct(P70)} en 2070 dans le scénario de référence. Appliquer ce ratio moyen à un cas individuel est une simplification : le taux de
            remplacement d'une personne dépend de sa carrière et de son régime. Le tableau ci-dessous l'utilise pour un cas composite seulement. L'effort
            mensuel suppose {HORIZON} ans d'épargne, au rendement réel du scénario {M.libelle} ({pct(M.rendementReelPct)} par an).
          </p>
          <Tableau
            colonnes={["Hypothèse de pension", "Pension mensuelle", "Écart par rapport à " + euros(CIBLE), `Capital requis (${DUREE} ans, scénario ${M.libelle})`, `Effort mensuel sur ${HORIZON} ans`]}
            lignes={lignesEcart}
            legende="Exemple illustratif, sans lien avec un cas réel. Euros constants, avant impôts et prélèvements. Calcul : capitalPourRente puis versementPourCapital."
          />
          <p>
            Avec un rendement réel nul, le même écart de {euros(ECART_70)} par mois exigerait {euros(capital(ECART_70, D))} de capital et {euros(effort(ECART_70, D))} d'épargne mensuelle
            sur {HORIZON} ans. Avec un rendement réel de {pct(F.rendementReelPct)}, l'effort descendrait à {euros(effort(ECART_70, F))}. Ces écarts ne sont pas un classement de produits : ils montrent la sensibilité du résultat à des hypothèses
            que personne ne connaît à l'avance. Pour des repères par âge, voir{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a> et{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire à 30, 40, 50 ou 60 ans</a>. Pour la lecture du taux de remplacement, voir{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">taux de remplacement en baisse : quel revenu garder ?</a>.
          </p>
          <ARetenir
            points={[
              `Dans l'exemple, l'écart à couvrir va de ${euros(ECART_25)} à ${euros(ECART_70)} par mois selon la pension retenue.`,
              `Le capital requis dépend fortement du rendement réel : de ${euros(capital(ECART_70, F))} à ${euros(capital(ECART_70, D))} pour le même écart.`,
              "La capitalisation ne comble jamais un écart de façon certaine : elle le réduit selon l'effort, les frais, le temps et les marchés.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <Reponse>
            Les deux erreurs symétriques sont d'opposer les systèmes et de tout capitaliser. Une troisième consiste à ignorer ses droits à répartition. Un plan solide part
            des droits connus, mesure l'écart, puis choisit des sources diversifiées en connaissant leurs frais, leur fiscalité et leurs limites.
          </Reponse>
          <ul>
            <li>Opposer les deux systèmes comme s'il fallait choisir un camp : un ménage dépend en général des deux.</li>
            <li>Tout capitaliser : cela concentre le risque de marché, d'inflation et de longévité sur une seule source, sans mutualisation.</li>
            <li>Tout attendre de la pension : cela expose à des évolutions de règles que l'on ne maîtrise pas.</li>
            <li>Ne pas vérifier ses droits : le relevé de carrière peut comporter des erreurs ou des lacunes.</li>
            <li>Ignorer les frais et la fiscalité : ils réduisent le revenu final et diffèrent selon les enveloppes.</li>
          </ul>
          <p>
            Pour vérifier vos droits avant tout calcul, voir{" "}
            <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">vos droits à la retraite futurs : ce qui est connu, ce qui ne l'est pas</a>.
            Pour l'effet de la longévité, voir{" "}
            <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">espérance de vie et retraite : financer 25 à 30 ans</a>. Pour les sorties en capital ou en rente, voir{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>.
          </p>

          <h2 id="pour-qui">Pour qui un mix de revenus est-il adapté ?</h2>
          <Reponse>
            Un mix peut convenir aux ménages qui disposent d'une pension de répartition et d'une capacité d'épargne régulière, même modeste. Il l'est moins pour ceux
            qui n'ont aucune capacité d'épargne, qui ont besoin de liquidité à court terme ou qui ne supporteraient pas la variation de valeur d'un capital.
          </Reponse>
          <PourQui
            pour={[
              "Un ménage qui souhaite réduire sa dépendance à une seule source de revenu à la retraite.",
              "Quelqu'un qui dispose d'un horizon d'au moins une dizaine d'années et d'une épargne de précaution hors enveloppes bloquées.",
              "Un indépendant, un professionnel libéral ou un cadre dont la pension de répartition remplace une part plus faible du revenu.",
            ]}
            pasPour={[
              "Une personne dont le budget ne laisse aucune marge d'épargne : la priorité est alors de sécuriser le présent.",
              "Quelqu'un qui aurait besoin de son épargne à court terme et la bloquerait sur un PER.",
              "Une personne qui attend de la capitalisation un revenu garanti : aucun scénario de cette page n'en est un.",
            ]}
          />

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>La part de capitalisation que le ménage de l'exemple, ou le vôtre, aurait intérêt à retenir : elle dépend de la situation de chacun.</li>
            <li>L'évolution des règles de la répartition (âge, durée, indexation, cotisations) et celle de la fiscalité de l'épargne retraite.</li>
            <li>Les rendements réels, l'inflation et les frais des prochaines décennies : les scénarios de cette page les encadrent sans les prévoir.</li>
            <li>La durée de vie de chacun : le capital requis est calculé sur {DUREE} ans, durée d'illustration.</li>
            <li>Le poids futur de la capitalisation en France : les chiffres de la DREES décrivent 2024, pas l'avenir.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Répartition et capitalisation répondent à des risques différents ; dépendre d'une seule expose à une seule famille de risques. La répartition mutualise la longévité et ne dépend pas
            des marchés, mais elle dépend de règles que la collectivité peut modifier. La capitalisation donne le contrôle de son épargne, mais elle en fait porter les risques à l'épargnant.
            En France, elle ne représente aujourd'hui qu'environ {pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations (DREES). La question utile n'est donc pas « laquelle choisir ? » mais
            « quelle part de mes revenus futurs veux-je faire reposer sur chaque source, et à quel coût ? ».
          </p>
          <p>
            Pour y répondre dans votre situation, vous pouvez tester vos hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>, consulter le{" "}
            <a href="/retraite-par-capitalisation">hub retraite par capitalisation</a> ou le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>, puis, si vous le souhaitez, en discuter lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour ordonner vos démarches, voir{" "}
            <a href="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas">construire sa retraite par capitalisation pas à pas</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale", "Pourquoi la retraite par capitalisation est devenue vitale"],
              ["/guide/capitalisation-ou-repartition-differences-risques", "Capitalisation ou répartition : différences et risques"],
              ["/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor", "Retraite par répartition : ce que dit le COR"],
              ["/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change", "Ratio cotisants/retraités : ce que le vieillissement change"],
              ["/guide/retraite-par-capitalisation-pays-etrangers-enseignements", "La retraite par capitalisation à l'étranger : enseignements"],
              ["/guide/capitalisation-individuelle-collective-fonds-de-pension", "Capitalisation individuelle, collective et fonds de pension"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations pédagogiques
              sur hypothèses affichées, sans lien avec un cas réel ; ils ne préjugent pas des résultats futurs. Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte en
              capital, d'érosion par l'inflation, de frais, d'illiquidité et de changement de règles fiscales. Les règles citées sont celles connues au {DATE} et peuvent évoluer. Selon votre statut, voir l'espace professions
              libérales, indépendants ou salariés.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Mesurer votre écart et choisir vos sources de revenu : un point de départ pour votre bilan retraite." />
    </>
  );
}
