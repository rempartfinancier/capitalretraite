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
          <span className="eyebrow">Guide</span>
          <h1>Répartition et capitalisation : deux piliers complémentaires, quelle part pour chacun ?</h1>
          <p className="sub">
            Publié le {DATE} · mis à jour le {DATE}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la répartition et la capitalisation portent des risques différents, et c'est ce qui rend leur association utile.
            Selon la DREES (édition 2026, données 2024), la retraite supplémentaire par capitalisation représente
            environ {pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations retraite et{" "}
            {pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations en France. Selon le COR (rapport de juin 2026),
            la pension moyenne rapportée au revenu d'activité moyen passerait de {pct(P25)} en 2025 à {pct(P70)} en
            2070 dans le scénario de référence. Dans l'exemple de cette page, viser {euros(CIBLE)} par mois avec
            une pension de {euros(PENSION_70)} laisse {euros(ECART_70)} par mois à trouver ailleurs.
          </EnBref>

          <p>
            On entend souvent deux discours opposés : la pension suffira, ou bien il faut tout capitaliser. La plupart des
            ménages vivront pourtant d'une pension de répartition, complétée ou non par des revenus d'épargne. Ce guide
            explique les risques que porte chaque système et comment réfléchir à la part
            de chacun. Il fait partie de la série{" "}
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
              ["synthese", "Ce que nous retenons"],
            ]}
          />

          <h2 id="complementaires">Répartition et capitalisation sont-elles complémentaires ?</h2>
          <Reponse>
            Oui. Dans la répartition, les cotisations des actifs financent les pensions des retraités de la même
            période ; dans la capitalisation, chacun épargne pour lui-même un capital qu'il transformera en revenus. Les deux
            n'ont ni les mêmes ressources ni les mêmes risques : les associer évite de tout faire reposer sur une seule source
            de revenu.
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
            Tous les grands pays combinent les deux, à des degrés
            variables. En France, les régimes obligatoires fonctionnent par répartition, à l'exception
            du régime additionnel de la fonction publique (RAFP), créé en {V5_FRANCE.rafpCreation} et fonctionnant par capitalisation obligatoire. Les dispositifs supplémentaires fonctionnent
            pour l'essentiel par capitalisation. Pour les passer en revue, voir{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">la retraite par capitalisation en France : quelles enveloppes</a>.
          </p>

          <h2 id="risques">Quels risques différents portent les deux systèmes ?</h2>
          <Reponse>
            La répartition porte un risque collectif : démographie, croissance, règles décidées par la collectivité. La capitalisation
            porte un risque individuel : marchés, inflation, frais, durée de vie. Un choc sur l'une ne frappe pas forcément l'autre,
            d'où l'intérêt de ne pas dépendre d'une seule source.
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
              ["Transmission", "Limitée (réversion sous conditions)", "Possible, selon le placement et le mode de sortie"],
            ]}
            legende="Source : analyse de la rédaction, à partir des textes et rapports cités."
          />
          <p>
            Le COR (rapport de juin 2026) précise que ses projections reposent sur l'hypothèse de structures de patrimoine
            inchangées, et que les assurés pourraient accroître leur effort d'épargne ou repousser leur départ. Le système
            peut évoluer de plusieurs façons (cotisations, âge de départ, indexation, ressources), et nous ne
            tranchons pas entre elles. Pour les risques propres à la capitalisation, voir{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la retraite par capitalisation : inflation, krach, longévité</a>.
          </p>
          <ARetenir
            points={[
              "Les deux systèmes ne sont pas exposés aux mêmes chocs : c'est la raison principale de les associer.",
              "La répartition mutualise le risque de vivre longtemps ; la capitalisation le laisse à chacun.",
              "Les deux comportent des risques.",
            ]}
          />

          <h2 id="poids">Quel poids a la capitalisation en France aujourd'hui ?</h2>
          <Reponse>
            Un poids encore limité. Selon la DREES (édition 2026, données 2024), les dispositifs supplémentaires par capitalisation
            représentent environ {pct(V5_FRANCE.partCotisationsSupplementairesPct)} des cotisations retraite ({dec(V5_FRANCE.cotisationsSupplementairesMdEur2024)} Md€) et environ{" "}
            {pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations ({dec(V5_FRANCE.prestationsSupplementairesMdEur2024)} Md€). La plus grande partie des pensions vient de la répartition.
          </Reponse>
          <p>
            Il s'agit d'une moyenne nationale. La capitalisation peut peser davantage pour un
            indépendant, un cadre ou un fonctionnaire, selon son statut. Les prestations
            pèsent moins que les cotisations notamment parce que les dispositifs récents, comme le plan d'épargne retraite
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
            En France, la répartition reste donc le socle, et l'épargne retraite un complément
            dont le poids progresse. Les dispositifs disponibles changent avec le statut : voir l'espace{" "}
            <a href="/professions-liberales">professions libérales</a>, l'espace <a href="/independants">indépendants</a> ou l'espace{" "}
            <a href="/salaries">salariés</a>.
          </p>

          <h2 id="etranger">Que montre la comparaison internationale ?</h2>
          <Reponse>
            Les dosages varient beaucoup, sans modèle universel. Selon l'OCDE (Pensions at a Glance 2025), les actifs
            des fonds de retraite atteignent {pct(PAYS_BAS.actifsPibPct)} du PIB aux Pays-Bas, {pct(FRANCE.actifsPibPct)} en
            France et {pct(ALLEMAGNE.actifsPibPct)} en Allemagne. Ces chiffres ne se comparent pas directement : périmètres et règles diffèrent.
          </Reponse>
          <Tableau
            colonnes={["Pays", "Actifs de retraite (% du PIB)", "Taux de remplacement net (salaire moyen)", "Âge de pension du modèle"]}
            lignes={[
              ...V5_PAYS.lignes.map((l) => [l.pays, pct(l.actifsPibPct), pct(l.remplacementNetPct), `${l.agePension} ans`]),
              ["Moyenne OCDE", pct(V5_PAYS.moyenneOcdeActifsPibPct), pct(V5_PAYS.moyenneOcdeRemplacementNetPct), "—"],
            ]}
            legende="OCDE, Pensions at a Glance 2025 (tableaux 9.2 et 4.4) : taux de remplacement net, carrière complète, salarié au salaire moyen, régimes obligatoires."
          />
          <p>
            Ce tableau se lit avec prudence. Une part importante des actifs danois et néerlandais relève de fonds de pension professionnels
            collectifs obligatoires ou quasi obligatoires, très différents de l'épargne individuelle libre que l'on connaît en France. Le taux
            de remplacement dépend du périmètre, de la carrière type et de l'âge de pension du modèle : les {pct(FRANCE.remplacementNetPct)} affichés pour la
            France ne disent rien de ce que touche réellement chaque retraité. Enfin, des actifs élevés en pourcentage du PIB ne mesurent ni le niveau de vie des retraités ni la
            solidité du système.
          </p>
          <p>
            Les sources officielles de chaque pays donnent une idée des dosages. En Suède, la cotisation de{" "}
            {pct(V5_PAYS.suedeCotisationTotalPct)} se partage entre {pct(V5_PAYS.suedeCotisationNotionnellePct)} vers un compte notionnel (répartition) et{" "}
            {pct(V5_PAYS.suedeCotisationPremiumPct)} vers des comptes individuels capitalisés. Au Royaume-Uni, l'inscription automatique à un régime
            d'entreprise représente au minimum {pct(V5_PAYS.royaumeUniAutoEnrolmentTotalPct)} du revenu éligible (dont {pct(V5_PAYS.royaumeUniAutoEnrolmentEmployeurPct)} par l'employeur). En Australie, la cotisation employeur obligatoire
            est de {pct(V5_PAYS.australieSuperGuaranteePct)} depuis le 1er juillet 2025. Le Chili a ajouté en 2025 une cotisation employeur, qui atteindrait {pct(V5_PAYS.chiliCotisationEmployeurTotalPct)} au total
            à terme. Plusieurs de ces pays ajustent encore leurs règles. Pour le détail, voir{" "}
            <a href="/guide/retraite-par-capitalisation-pays-etrangers-enseignements">la retraite par capitalisation à l'étranger : enseignements</a>.
          </p>

          <h2 id="mix">À quoi ressemble un mix de revenus à la retraite ?</h2>
          <Reponse>
            Il associe plusieurs sources : pension de base, retraite complémentaire, épargne retraite, patrimoine
            immobilier, éventuel revenu d'activité. Aucune proportion n'est idéale pour tous. Le dosage dépend de la carrière, du statut, de
            l'âge, de la tolérance au risque et du patrimoine déjà constitué.
          </Reponse>
          <p>
            Prenons un ménage dont le revenu d'activité net est de {euros(REV)} par mois.
            Il souhaite retrouver {pct(OBJ)} de ce revenu, soit {euros(CIBLE)} par mois en euros constants, pendant {DUREE} ans à
            partir de {AGE_DEP} ans. Le tableau montre trois mix possibles et le capital que la part de capitalisation exigerait selon trois scénarios de
            rendement réel, net de frais et d'inflation ({pct(D.rendementReelPct)}, {pct(M.rendementReelPct)} et {pct(F.rendementReelPct)} par an).
            Ces taux sont des hypothèses, pas des prévisions.
          </p>
          <Tableau
            colonnes={["Part issue de la capitalisation", "Revenu issu de la répartition", "Revenu issu de la capitalisation", `Capital requis, scénario ${D.libelle}`, `Capital requis, scénario ${M.libelle}`, `Capital requis, scénario ${F.libelle}`]}
            lignes={lignesMix}
            legende={`Revenu visé : ${euros(CIBLE)} par mois pendant ${DUREE} ans, en euros constants, avant impôts et prélèvements. Capital calculé par la fonction capitalPourRente de capitalisation-calculs.`}
          />
          <p>
            Plus la part issue de la capitalisation est grande, plus le capital à constituer l'est aussi, et plus l'hypothèse de rendement pèse. Dans le scénario {D.libelle}, le capital requis pour
            la part la plus élevée est de {euros(capital((CIBLE * MIX.partsCapitalisationPct[2]) / 100, D))}, contre {euros(capital((CIBLE * MIX.partsCapitalisationPct[2]) / 100, F))} dans
            le scénario {F.libelle}.
          </p>
          <p>Pour faire le même exercice avec vos chiffres :</p>
          <ol>
            <li>Estimer sa pension de répartition à partir du relevé de carrière, sur le portail officiel info-retraite.fr.</li>
            <li>Fixer un revenu visé, en euros constants, et en déduire l'écart éventuel.</li>
            <li>Lister les autres sources possibles : épargne retraite, patrimoine immobilier, revenu d'activité à temps partiel.</li>
            <li>Tester plusieurs hypothèses de rendement, d'inflation et de durée dans le <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
            <li>Choisir les placements en fonction de leurs frais, de leur fiscalité et de leur disponibilité.</li>
          </ol>

          <h2 id="ecart">Comment chiffrer l'écart à combler ?</h2>
          <Reponse>
            On compare le revenu visé à la pension attendue, puis on calcule le capital et l'effort mensuel que l'écart représente. Dans l'exemple, appliquer
            les taux moyens du COR donne un écart de {euros(ECART_25)} à {euros(ECART_70)} par mois. Votre propre pension peut s'éloigner nettement
            de cette moyenne.
          </Reponse>
          <p>
            Selon le COR (rapport de juin 2026), la pension moyenne représente {pct(P25)} du revenu d'activité moyen en 2025 et
            en représenterait {pct(P70)} en 2070 dans le scénario de référence. Appliquer ce ratio moyen à un ménage est une simplification, car le taux de
            remplacement d'une personne dépend de sa carrière et de son régime. L'effort
            mensuel suppose {HORIZON} ans d'épargne, au rendement réel du scénario {M.libelle} ({pct(M.rendementReelPct)} par an).
          </p>
          <Tableau
            colonnes={["Hypothèse de pension", "Pension mensuelle", "Écart par rapport à " + euros(CIBLE), `Capital requis (${DUREE} ans, scénario ${M.libelle})`, `Effort mensuel sur ${HORIZON} ans`]}
            lignes={lignesEcart}
            legende="Exemple illustratif, sans lien avec un cas réel. Euros constants, avant impôts et prélèvements. Calcul : capitalPourRente puis versementPourCapital."
          />
          <p>
            Avec un rendement réel nul, le même écart de {euros(ECART_70)} par mois exigerait {euros(capital(ECART_70, D))} de capital et {euros(effort(ECART_70, D))} d'épargne mensuelle
            sur {HORIZON} ans. Avec un rendement réel de {pct(F.rendementReelPct)}, l'effort descendrait à {euros(effort(ECART_70, F))}. Personne ne connaît
            à l'avance le rendement qu'il obtiendra : faites le calcul avec plusieurs taux. Pour des repères par âge, voir{" "}
            <a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">combien capitaliser selon l'âge et le revenu</a> et{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire à 30, 40, 50 ou 60 ans</a>. Pour la lecture du taux de remplacement, voir{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">taux de remplacement en baisse : quel revenu garder ?</a>.
          </p>
          <ARetenir
            points={[
              `Dans l'exemple, l'écart à couvrir va de ${euros(ECART_25)} à ${euros(ECART_70)} par mois selon la pension retenue.`,
              `Le capital requis dépend fortement du rendement réel : de ${euros(capital(ECART_70, F))} à ${euros(capital(ECART_70, D))} pour le même écart.`,
              "La capitalisation réduit l'écart sans garantir de le combler : le résultat dépend de l'effort, des frais, du temps et des marchés.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <Reponse>
            On peut se tromper en attendant tout de la pension, en capitalisant tout, ou en ignorant ses droits à répartition. Partez
            de vos droits connus, mesurez l'écart, puis choisissez des sources diversifiées en connaissant leurs frais, leur fiscalité et leurs limites.
          </Reponse>
          <ul>
            <li>Opposer les deux systèmes comme s'il fallait choisir un camp, alors qu'un ménage dépend en général des deux.</li>
            <li>Tout capitaliser. Les risques de marché, d'inflation et de longévité pèsent alors sur une seule source, sans mutualisation.</li>
            <li>Tout attendre de la pension, dont les règles peuvent changer sans que vous y puissiez rien.</li>
            <li>Ne pas vérifier ses droits : le relevé de carrière peut comporter des erreurs ou des lacunes.</li>
            <li>Ignorer les frais et la fiscalité, qui réduisent le revenu final et varient selon les placements.</li>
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
            Un mix peut convenir aux ménages qui disposent d'une pension de répartition et d'une capacité d'épargne régulière, même modeste. Il convient moins à ceux
            qui ne peuvent pas épargner, qui auront besoin de leur argent à court terme ou qui ne supporteraient pas de voir leur capital varier.
          </Reponse>
          <PourQui
            pour={[
              "Un ménage qui souhaite réduire sa dépendance à une seule source de revenu à la retraite.",
              "Quelqu'un qui dispose d'un horizon d'au moins une dizaine d'années et d'une épargne de précaution hors placements bloqués.",
              "Un indépendant, un professionnel libéral ou un cadre dont la pension de répartition remplace une part plus faible du revenu.",
            ]}
            pasPour={[
              "Une personne dont le budget ne laisse aucune marge d'épargne : mieux vaut d'abord sécuriser le présent.",
              "Quelqu'un qui aurait besoin de son épargne à court terme et la bloquerait sur un PER.",
              "Une personne qui attend de la capitalisation un revenu garanti : aucun scénario de cette page n'en est un.",
            ]}
          />

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>La part de capitalisation que vous auriez intérêt à retenir : elle dépend de votre pension, de votre âge, de votre patrimoine et de votre tolérance au risque.</li>
            <li>L'évolution des règles de la répartition (âge, durée, indexation, cotisations) et celle de la fiscalité de l'épargne retraite.</li>
            <li>Les rendements réels, l'inflation et les frais des prochaines décennies.</li>
            <li>La durée de vie de chacun : le capital requis est calculé sur {DUREE} ans, par hypothèse.</li>
            <li>Le poids futur de la capitalisation en France : les chiffres de la DREES décrivent 2024.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Ce que nous retenons</h2>
          <p>
            La répartition verse une pension à vie et ne dépend pas directement
            des marchés, mais la collectivité peut en modifier les règles. La capitalisation vous laisse la maîtrise de votre épargne et vous en fait porter les risques.
            En France, elle ne représente aujourd'hui qu'environ {pct(V5_FRANCE.partPrestationsSupplementairesPct)} des prestations (DREES). Plutôt que de choisir un camp, partez de votre
            pension estimée, puis décidez quelle part de vos revenus futurs vous voulez tirer de votre épargne, et à quel coût.
          </p>
          <p>
            Vous pouvez tester vos hypothèses dans le <a href="/simulateur-retraite">simulateur de retraite</a>, consulter{" "}
            <a href="/retraite-par-capitalisation">tous nos guides sur la retraite par capitalisation</a> ou commencer par le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>, puis en discuter avec nous lors du{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour savoir dans quel ordre avancer, voir{" "}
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de vos revenus, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés reposent
              sur les hypothèses affichées, sans lien avec un cas réel. Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un risque de perte en
              capital, d'érosion par l'inflation, de frais, d'illiquidité et de changement de règles fiscales. Les règles citées sont celles connues au {DATE} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Quel écart entre votre future pension et vos besoins ?" />
    </>
  );
}
