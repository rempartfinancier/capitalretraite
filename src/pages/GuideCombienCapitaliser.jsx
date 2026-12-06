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
  CAPITAL_COMPLEMENT,
  DECUMULATION,
  RENDEMENTS,
  RETRAIT_CAPITAL,
  V5_COR,
  V5_FRANCE,
  V5_MAJ,
  V5_RISQUES,
  V5_SCENARIOS,
  euros,
  pct,
} from "../components/hypotheses.js";
import {
  capitalConstitue,
  capitalPourRente,
  renteDepuisCapital,
  versementPourCapital,
} from "../lib/capitalisation-calculs.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { FAQ } from "../lib/capitalisation-faq/combien.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const SC = [D, M, F];
const AGES = V5_SCENARIOS.ages;
const AGE_DEP = V5_SCENARIOS.ageDepart;
const DUREE = V5_SCENARIOS.dureeRetraiteAnnees;
const [PETIT, GRAND] = V5_SCENARIOS.complementsMensuelsVisesEur;
const REF = V5_SCENARIOS.versementMensuelRef;
const INFL = V5_SCENARIOS.inflationPct;
const REVENU = CAPITAL_COMPLEMENT.revenuCibleMensuelNet;
const PENSION = CAPITAL_COMPLEMENT.pensionMensuelleNette;
const ECART = REVENU - PENSION;
const TAUX_REMPL = Math.round((PENSION / REVENU) * 100);

// Capitaux affichés arrondis à la centaine (illustrations sur hypothèses : pas de fausse précision).
const k100 = (n) => euros(Math.round(n / 100) * 100);
const dec = (n, d = 1) => n.toLocaleString("fr-FR", { maximumFractionDigits: d });
const capital = (compl, t) => capitalPourRente(compl, t, DUREE);
const versement = (compl, t, age) => versementPourCapital(capital(compl, t), t, AGE_DEP - age);
const annees = (age) => AGE_DEP - age;
const total = (v, age) => v * 12 * annees(age);
const part = (v) => Math.round((v / REVENU) * 100);
// Rendement nominal approché correspondant à un rendement réel (inflation de référence).
const nominal = (r) => ((1 + r / 100) * (1 + INFL / 100) - 1) * 100;
const regle4 = (GRAND * 12) / (RETRAIT_CAPITAL.tauxRegle4Pct / 100);

// Tableau 1 : capital à 65 ans pour chaque complément et chaque scénario.
const lignesCapital = [PETIT, GRAND].map((c) => [
  `${euros(c)} par mois`,
  ...SC.map((s) => k100(capital(c, s.rendementReelPct))),
  euros(c * 12 * DUREE),
]);

// Tableaux 2 et 3 : versement mensuel selon l'âge de départ de l'épargne.
const lignesVersement = (compl) =>
  AGES.map((age) => [
    `${age} ans (${annees(age)} ans d'épargne)`,
    ...SC.map((s) => euros(versement(compl, s.rendementReelPct, age))),
  ]);

// Part du revenu (exemple de l'écart ECART).
const lignesPart = AGES.map((age) => [
  `${age} ans`,
  ...SC.map((s) => {
    const v = versement(ECART, s.rendementReelPct, age);
    return `${euros(v)} (${pct(part(v))})`;
  }),
]);

// Effet du temps : 30 ans contre 50 ans, même objectif (GRAND).
const lignesTemps = SC.map((s) => {
  const v30 = versement(GRAND, s.rendementReelPct, AGES[0]);
  const v50 = versement(GRAND, s.rendementReelPct, AGES[2]);
  return [
    s.libelle,
    `${euros(v30)} (total versé : environ ${k100(total(v30, AGES[0]))})`,
    `${euros(v50)} (total versé : environ ${k100(total(v50, AGES[2]))})`,
    `× ${dec(v50 / v30)}`,
  ];
});

// Versement de référence (REF) : capital constitué et complément qu'il finance.
const lignesRef = AGES.map((age) => [
  `${age} ans (${annees(age)} ans)`,
  ...SC.map((s) => {
    const k = capitalConstitue(REF, s.rendementReelPct, annees(age));
    return `${euros(k)} (${euros(renteDepuisCapital(k, s.rendementReelPct, DUREE))} par mois)`;
  }),
]);

// Cas composites.
const cas = [
  ["Cadre du privé", AGES[1], GRAND],
  ["Travailleur indépendant", AGES[2], PETIT],
  ["Travailleur indépendant (objectif plus élevé)", AGES[2], GRAND],
  ["Fonctionnaire", AGES[1], PETIT],
];
const lignesCas = cas.map(([nom, age, compl]) => [
  nom,
  `${age} ans`,
  `${euros(compl)}`,
  ...SC.map((s) => euros(versement(compl, s.rendementReelPct, age))),
]);

// Vérification croisée : le versement affiché (arrondi à l'euro) reconstitue le capital visé, à l'arrondi près.
const verifV = Math.round(versement(GRAND, M.rendementReelPct, AGES[1]));
const verifK = capitalConstitue(verifV, M.rendementReelPct, annees(AGES[1]));

const sources = pickSources("infoRetraite", "assuranceRetraite", "cor2026", "drees2026Fiche", "spAgeDepart", "amfEpargnants");

export default function GuideCombienCapitaliser() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Retraite par capitalisation · Cas chiffrés</span>
          <h1>Combien capitaliser pour sa retraite : trois scénarios chiffrés</h1>
          <p className="sub">
            Publié le {V5_MAJ} · mis à jour le {V5_MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            le capital à constituer dépend du complément mensuel visé, de la durée d'épargne et du
            rendement réel, sans compter sur la pension : celle-ci s'estime à part, et ne sert ici
            qu'à mesurer l'écart à financer. Dans nos trois scénarios d'illustration
            (rendement réel de {pct(D.rendementReelPct)}, {pct(M.rendementReelPct)} et{" "}
            {pct(F.rendementReelPct)} par an, net de frais et d'inflation), un complément de{" "}
            {euros(GRAND)} par mois pendant {DUREE} ans à partir de {AGE_DEP} ans demande entre{" "}
            {k100(capital(GRAND, F.rendementReelPct))} et {k100(capital(GRAND, D.rendementReelPct))}{" "}
            de capital. Épargner à {AGES[1]} ans correspond alors à {euros(versement(GRAND, F.rendementReelPct, AGES[1]))}
            {" "}à {euros(versement(GRAND, D.rendementReelPct, AGES[1]))} par mois, contre{" "}
            {euros(versement(GRAND, F.rendementReelPct, AGES[3]))} à {euros(versement(GRAND, D.rendementReelPct, AGES[3]))} à {AGES[3]} ans,
            dans ces trois scénarios seulement : un rendement réel négatif exigerait davantage.
            Ces chiffres sont des illustrations sur hypothèses affichées, pas des prévisions.
          </EnBref>

          <p>
            Une salariée de 40 ans consulte son relevé de carrière, voit une pension estimée sensiblement
            inférieure à son revenu actuel et se demande : « Combien dois-je mettre de côté, et
            depuis quand ? ». Ce guide répond par le capital à constituer et l'effort mensuel selon
            l'âge, sans compter sur la pension : pour un complément visé, il chiffre trois scénarios
            de rendement réel, en euros constants, pour encadrer l'incertitude plutôt que pour la
            masquer. Pour une grille mensuelle par âge, voir{" "}
            <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">combien épargner par mois selon l'âge</a>{" "}
            ; pour la méthode générale,{" "}
            <a href="/guide/combien-faut-il-epargner-pour-la-retraite">combien faut-il épargner pour la retraite</a>.
            Ce guide complète le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>

          <Sommaire
            items={[
              ["methode", "Comment calculer combien capitaliser ?"],
              ["capital-1000", "Quel capital pour une rente de 1 000 € par mois ?"],
              ["par-age", "Combien épargner par mois à 30, 40, 50 ou 55 ans ?"],
              ["part-revenu", "Quelle part de son revenu mettre de côté ?"],
              ["temps", "Que change le temps ?"],
              ["cas", "Cadre, indépendant, fonctionnaire : trois cas composites"],
              ["limites", "Ce que le capital ne couvre pas"],
              ["erreurs", "Erreurs fréquentes et check-list"],
              ["pour-qui", "Pour qui ce calcul est-il utile ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
            ]}
          />

          <h2 id="methode">Comment calculer combien capitaliser pour sa retraite ?</h2>
          <Reponse>
            Il faut quatre étapes : fixer le revenu mensuel visé à la retraite, estimer la pension
            que les régimes obligatoires verseront, mesurer l'écart, puis convertir cet écart en
            capital à constituer et en effort d'épargne mensuel selon l'âge de départ et le
            rendement supposé. Chaque étape se chiffre, avec une marge d'incertitude.
          </Reponse>
          <Definition terme="Retraite par capitalisation">
            système dans lequel chacun constitue, par ses versements et leurs rendements, une épargne
            qui financera son revenu à la retraite, par opposition à la retraite par répartition,
            où les cotisations des actifs financent les pensions versées la même année.
          </Definition>
          <Definition terme="Taux de remplacement">
            rapport entre la pension perçue à la retraite et le dernier revenu d'activité (ou un
            revenu de référence). Plus il est bas, plus l'écart à combler est grand.
          </Definition>
          <ol>
            <li>
              <strong>Revenu cible.</strong> Quel revenu mensuel net souhaitez-vous à la retraite ?
              Beaucoup de ménages visent un niveau inférieur au revenu d'activité (moins de charges
              professionnelles, de remboursements ou de frais de garde), d'autres veulent le maintenir.
              C'est un choix de vie, pas un calcul.
            </li>
            <li>
              <strong>Pension estimée.</strong> Le portail officiel{" "}
              <a href="https://www.info-retraite.fr/" target="_blank" rel="noopener noreferrer">info-retraite.fr</a>{" "}
              fournit, à partir de votre relevé de carrière, une estimation de pension tous régimes.
              Notre guide{" "}
              <a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension et son taux de remplacement</a>{" "}
              détaille la lecture de ce résultat, et{" "}
              <a href="/guide/verifier-releve-de-carriere-retraite">la vérification du relevé de carrière</a>{" "}
              évite de partir d'une base erronée. Pour mémoire, la DREES (édition 2026) chiffre la
              pension moyenne de droit direct à {euros(V5_FRANCE.pensionMoyenneBrute)} brut par mois
              en France, mais votre pension dépend de votre carrière.
            </li>
            <li>
              <strong>Écart.</strong> Revenu cible moins pension estimée, en euros d'aujourd'hui.
              C'est le complément mensuel à financer.
            </li>
            <li>
              <strong>Capital et effort.</strong> On calcule le capital nécessaire au départ pour
              verser ce complément pendant {DUREE} ans, puis le versement mensuel qui permet de le
              constituer à partir de l'âge actuel.
            </li>
          </ol>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Revenu visé :{" "}
            {euros(REVENU)} net par mois. Pension estimée : {euros(PENSION)} net par mois, soit un taux de
            remplacement de {pct(TAUX_REMPL)} dans l'exemple. Écart : {euros(ECART)} par mois. Capital
            nécessaire à {AGE_DEP} ans pour {euros(ECART)} pendant {DUREE} ans : {k100(capital(ECART, D.rendementReelPct))} (scénario
            défavorable), {k100(capital(ECART, M.rendementReelPct))} (médian) ou {k100(capital(ECART, F.rendementReelPct))} (favorable).
            À {AGES[1]} ans, l'effort mensuel correspondant est de {euros(versement(ECART, D.rendementReelPct, AGES[1]))},{" "}
            {euros(versement(ECART, M.rendementReelPct, AGES[1]))} ou {euros(versement(ECART, F.rendementReelPct, AGES[1]))}.
          </p>
          <p>
            <strong>Hypothèses communes à tous les tableaux.</strong> Départ à {AGE_DEP} ans, {DUREE} ans
            de retraite financés (jusqu'à {AGE_DEP + DUREE} ans), versements mensuels constants en euros
            constants (c'est-à-dire revalorisés chaque année comme l'inflation), rendement réel
            net de frais (les frais sont soustraits du rendement, comme dans la convention ci-dessous)
            identique pendant l'épargne et pendant la consommation du capital, capital épuisé à la
            dernière échéance. Un rendement réel de {pct(M.rendementReelPct)} correspond, avec une inflation de{" "}
            {pct(INFL)}, à un rendement nominal net de frais d'environ {pct(dec(nominal(M.rendementReelPct)))}{" "}
            : plus que la moyenne observée des fonds en euros ({pct(RENDEMENTS.fondsEuros.moyen)} en{" "}
            {RENDEMENTS.fondsEuros.periode}, ordre de grandeur, avant prélèvements sociaux), mais
            sans garantie. Le scénario favorable ({pct(dec(nominal(F.rendementReelPct)))} nominal
            net) suppose une part importante d'actions et la capacité d'en supporter les baisses.
            Les rendements passés ne préjugent pas des rendements futurs.
          </p>
          <ConventionCalcul />

          <h2 id="capital-1000">Quel capital faut-il pour une rente de 1 000 € par mois ?</h2>
          <Reponse>
            Pour {euros(GRAND)} par mois pendant {DUREE} ans, en euros constants, il faut entre{" "}
            {k100(capital(GRAND, F.rendementReelPct))} et {k100(capital(GRAND, D.rendementReelPct))} de capital
            au départ, soit {k100(capital(GRAND, M.rendementReelPct))} dans le scénario médian, dans
            ces trois scénarios seulement. Il s'agit de retraits programmés sur {DUREE} ans, pas d'une
            rente viagère. Plus le rendement réel est élevé, moins le capital nécessaire est
            important, mais plus le résultat est incertain.
          </Reponse>
          <Tableau
            legende={`Capital nécessaire à ${AGE_DEP} ans pour financer un complément mensuel pendant ${DUREE} ans (euros constants)`}
            colonnes={[
              "Complément visé",
              `Défavorable (${pct(D.rendementReelPct)})`,
              `Médian (${pct(M.rendementReelPct)})`,
              `Favorable (${pct(F.rendementReelPct)})`,
              "Somme des compléments",
            ]}
            lignes={lignesCapital}
          />
          <p>
            Lecture : dans le scénario défavorable, le capital ne rapporte rien en termes réels, il est
            simplement consommé. Ce scénario n'est pas un plancher : un rendement réel négatif reste
            possible (krach, frais, rendement inférieur à l'inflation), et il faudrait alors davantage
            de capital pour le même complément : {euros(GRAND)} × 12 × {DUREE} = {k100(capital(GRAND, D.rendementReelPct))}.
            Dans les deux autres, les rendements financent une partie des retraits. Un complément de{" "}
            {euros(PETIT)} par mois demande exactement la moitié du capital, la relation étant proportionnelle.
          </p>
          <p>
            Le repère américain dit « règle des {RETRAIT_CAPITAL.tauxRegle4Pct} % » (retrait initial de{" "}
            {RETRAIT_CAPITAL.tauxRegle4Pct} % du capital, puis revalorisé de l'inflation, sur environ{" "}
            {RETRAIT_CAPITAL.horizonRegleAnnees} ans) conduirait à {euros(regle4)} pour {euros(GRAND)} par mois. Ce
            repère, issu d'études sur des marchés américains (Bengen, 1994 ; étude dite « Trinity », 1998),
            n'est ni garanti ni transposable tel quel à la France ; notre guide{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois d'un capital retraite</a>{" "}
            en détaille les limites. Pour traduire un capital en revenu mensuel, voir aussi{" "}
            <a href="/guide/capital-necessaire-completer-pension-retraite-65-ans">le capital nécessaire pour compléter sa pension à 65 ans</a>.
          </p>
          <p>
            Une rente viagère, elle, ne consomme pas le capital au sens de ce tableau : elle est versée
            à vie, mais à un taux de conversion qui dépend de l'âge, des tables de mortalité et des
            options. À titre d'ordre de grandeur, nos hypothèses retiennent un taux de conversion de{" "}
            {pct(DECUMULATION.tauxConversionRente65.min)} à {pct(DECUMULATION.tauxConversionRente65.max)} par an à 65 ans
            (soit {euros((GRAND * 12 * 100) / DECUMULATION.tauxConversionRente65.max)} à{" "}
            {euros((GRAND * 12 * 100) / DECUMULATION.tauxConversionRente65.min)} de capital pour {euros(GRAND)} par mois,
            sans réversion ni indexation) — à vérifier contrat par contrat. Voir{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">le calcul du montant d'une rente viagère</a>.
          </p>

          <h2 id="par-age">Combien épargner par mois à 30, 40, 50 ou 55 ans ?</h2>
          <Reponse>
            Pour un complément de {euros(GRAND)} par mois à {AGE_DEP} ans, il faut épargner de{" "}
            {euros(versement(GRAND, F.rendementReelPct, AGES[0]))} à {euros(versement(GRAND, D.rendementReelPct, AGES[0]))} par mois
            à {AGES[0]} ans, et de {euros(versement(GRAND, F.rendementReelPct, AGES[3]))} à{" "}
            {euros(versement(GRAND, D.rendementReelPct, AGES[3]))} à {AGES[3]} ans. L'effort croît vite quand
            la durée d'épargne raccourcit, surtout si le rendement réel est faible.
          </Reponse>
          <Tableau
            legende={`Versement mensuel nécessaire pour un complément de ${euros(GRAND)} par mois pendant ${DUREE} ans à ${AGE_DEP} ans`}
            colonnes={["Âge de début", `Défavorable (${pct(D.rendementReelPct)})`, `Médian (${pct(M.rendementReelPct)})`, `Favorable (${pct(F.rendementReelPct)})`]}
            lignes={lignesVersement(GRAND)}
          />
          <Tableau
            legende={`Versement mensuel nécessaire pour un complément de ${euros(PETIT)} par mois pendant ${DUREE} ans à ${AGE_DEP} ans`}
            colonnes={["Âge de début", `Défavorable (${pct(D.rendementReelPct)})`, `Médian (${pct(M.rendementReelPct)})`, `Favorable (${pct(F.rendementReelPct)})`]}
            lignes={lignesVersement(PETIT)}
          />
          <p>
            Ces versements supposent de partir de zéro. Si vous avez déjà constitué une épargne, elle
            vient en déduction du capital à atteindre ; si vos revenus augmentent, vous pouvez
            moduler l'effort dans le temps. Pour refaire le calcul : à {AGES[1]} ans, verser{" "}
            {euros(verifV)} par mois pendant {annees(AGES[1])} ans au rendement réel de{" "}
            {pct(M.rendementReelPct)} reconstitue environ {k100(verifK)}, ce qui correspond au capital
            visé de {k100(capital(GRAND, M.rendementReelPct))} à l'arrondi du versement près.
          </p>
          <p>
            Pour des repères d'âge plus détaillés, voir{" "}
            <a href="/guide/preparer-sa-retraite-a-40-ans">préparer sa retraite à 40 ans</a> et{" "}
            <a href="/guide/preparer-sa-retraite-a-50-ans">préparer sa retraite à 50 ans</a>.
          </p>

          <h2 id="part-revenu">Quelle part de son revenu faut-il mettre de côté pour la retraite ?</h2>
          <Reponse>
            Il n'existe pas de pourcentage universel. La règle des 10 à 15 % du revenu n'est qu'un
            repère de discussion souvent entendu, non sourcé : nous ne pouvons citer aucune source officielle. Dans notre
            exemple, l'effort médian va d'environ {pct(part(versement(ECART, M.rendementReelPct, AGES[0])))} du
            revenu visé à {AGES[0]} ans à {pct(part(versement(ECART, M.rendementReelPct, AGES[2])))} à {AGES[2]} ans.
          </Reponse>
          <p>
            Pour mettre cette règle en regard du calcul, nous reprenons l'exemple de l'écart de{" "}
            {euros(ECART)} par mois ({euros(REVENU)} visés, {euros(PENSION)} de pension) et rapportons le
            versement au revenu mensuel visé, que nous prenons ici comme approximation du revenu
            actuel.
          </p>
          <Tableau
            legende={`Versement mensuel pour combler un écart de ${euros(ECART)} par mois (part du revenu visé de ${euros(REVENU)})`}
            colonnes={["Âge de début", `Défavorable (${pct(D.rendementReelPct)})`, `Médian (${pct(M.rendementReelPct)})`, `Favorable (${pct(F.rendementReelPct)})`]}
            lignes={lignesPart}
          />
          <p>
            Deux enseignements. D'abord, à titre de repère non sourcé, un effort de 10 à 15 % du
            revenu apparaît suffisant à 30 ans dans un scénario médian ou favorable pour un écart de
            cette taille, mais il est insuffisant à 50 ans ou si le rendement réel est nul. Ensuite, l'écart lui-même change tout :
            un taux de remplacement de {pct(TAUX_REMPL)} laisse un écart bien plus faible qu'un taux de
            moitié moins élevé. D'où l'importance d'estimer la pension avant de fixer un objectif d'épargne.
          </p>
          <ARetenir
            points={[
              `Le capital nécessaire est proportionnel au complément visé : ${euros(PETIT)} par mois demandent la moitié de ce que demandent ${euros(GRAND)}.`,
              `À objectif égal, l'effort mensuel à ${AGES[2]} ans est de ${dec(versement(GRAND, M.rendementReelPct, AGES[2]) / versement(GRAND, M.rendementReelPct, AGES[0]))} fois celui à ${AGES[0]} ans dans le scénario médian.`,
              "Une règle en pourcentage du revenu est un repère de discussion, pas un objectif calculé pour votre situation.",
              "Les trois scénarios encadrent l'incertitude : aucun n'est une prévision.",
            ]}
          />

          <h2 id="temps">Que change le temps : commencer à 30 ans plutôt qu'à 50 ans ?</h2>
          <Reponse>
            Pour atteindre le même objectif de {euros(GRAND)} par mois, commencer à {AGES[0]} ans demande
            {" "}{euros(versement(GRAND, M.rendementReelPct, AGES[0]))} par mois dans le scénario médian, contre{" "}
            {euros(versement(GRAND, M.rendementReelPct, AGES[2]))} à {AGES[2]} ans. Le temps joue sur deux
            leviers : plus de versements possibles, et plus de durée pour que les rendements s'ajoutent.
          </Reponse>
          <Tableau
            legende={`Même objectif (${euros(GRAND)} par mois pendant ${DUREE} ans) : ${AGES[0]} ans contre ${AGES[2]} ans`}
            colonnes={["Scénario", `Début à ${AGES[0]} ans`, `Début à ${AGES[2]} ans`, "Effort relatif"]}
            lignes={lignesTemps}
          />
          <p>
            Dans le scénario défavorable, le rendement réel étant nul, le temps ne joue que sur la
            durée des versements : le total versé est identique ({k100(capital(GRAND, D.rendementReelPct))}).
            Dès que le rendement réel est positif, commencer tôt réduit non seulement l'effort mensuel mais
            aussi le total versé, puisque les rendements financent une partie du capital. En
            contrepartie, une part plus grande du capital final vient alors des rendements : l'écart
            entre scénarios défavorable et favorable est de {dec(versement(GRAND, D.rendementReelPct, AGES[0]) / versement(GRAND, F.rendementReelPct, AGES[0]))} fois à {AGES[0]} ans
            contre {dec(versement(GRAND, D.rendementReelPct, AGES[3]) / versement(GRAND, F.rendementReelPct, AGES[3]))} fois à {AGES[3]} ans. Commencer tôt ne rend donc pas l'effort moins dépendant du
            rendement, qui n'est pas garanti.
          </p>
          <p>
            Autre lecture, en partant d'un versement de {euros(REF)} par mois (valeur par défaut de
            notre simulateur) plutôt que d'un objectif :
          </p>
          <Tableau
            legende={`Capital constitué avec ${euros(REF)} par mois jusqu'à ${AGE_DEP} ans, et complément mensuel finançable pendant ${DUREE} ans`}
            colonnes={["Âge de début", `Défavorable (${pct(D.rendementReelPct)})`, `Médian (${pct(M.rendementReelPct)})`, `Favorable (${pct(F.rendementReelPct)})`]}
            lignes={lignesRef}
          />
          <p>
            Ce tableau se lit à l'envers du précédent : il montre ce que finance un effort donné, quand
            les tableaux précédents montrent l'effort que demande un objectif donné. Pour tester votre
            propre versement, durée et rendement, notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de modifier chaque paramètre.
          </p>

          <h2 id="cas">Cadre, indépendant, fonctionnaire : que donnent trois cas composites ?</h2>
          <Reponse>
            Selon le statut, la pension de base et le taux de remplacement diffèrent, donc l'écart à
            combler aussi. Les trois cas ci-dessous sont des illustrations composites, sans lien avec
            un cas réel : ils appliquent aux âges et objectifs de nos tableaux les mêmes
            hypothèses de calcul, sans préjuger de la pension réelle de chaque statut.
          </Reponse>
          <Tableau
            legende="Cas composites : versement mensuel par scénario (euros constants)"
            colonnes={[
              "Cas",
              "Âge de début",
              "Complément visé",
              `Défavorable (${pct(D.rendementReelPct)})`,
              `Médian (${pct(M.rendementReelPct)})`,
              `Favorable (${pct(F.rendementReelPct)})`,
            ]}
            lignes={lignesCas}
          />
          <h3>Cadre du privé</h3>
          <p>
            Exemple illustratif, sans lien avec un cas réel : un cadre de {AGES[1]} ans dont la pension
            estimée laisse un écart de {euros(GRAND)} par mois. Le taux de remplacement des régimes
            obligatoires tend à baisser quand le revenu s'élève au-delà des plafonds de cotisation,
            ce qui rend l'écart plus sensible au niveau de rémunération. Voir{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">le calcul de la retraite complémentaire des cadres</a>.
          </p>
          <h3>Travailleur indépendant</h3>
          <p>
            Exemple illustratif : un indépendant de {AGES[2]} ans, revenus irréguliers, qui vise d'abord
            {" "}{euros(PETIT)} par mois puis {euros(GRAND)} par mois. L'effort passe de{" "}
            {euros(versement(PETIT, M.rendementReelPct, AGES[2]))} à {euros(versement(GRAND, M.rendementReelPct, AGES[2]))} par mois dans le
            scénario médian. Un versement irrégulier est possible, mais le tableau suppose des
            versements constants : une année creuse doit être rattrapée. Voir{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">PER ou contrat Madelin pour un indépendant</a>.
          </p>
          <h3>Fonctionnaire</h3>
          <p>
            Exemple illustratif : un agent de {AGES[1]} ans. La pension de la fonction publique est
            calculée sur le traitement indiciaire ; les primes n'y comptent qu'en partie, via le régime
            additionnel (RAFP). L'écart peut donc être plus marqué pour les agents dont les primes pèsent
            lourd. Voir{" "}
            <a href="/guide/retraite-fonctionnaires-completer">comment compléter la retraite d'un fonctionnaire</a>{" "}
            et notre page sœur{" "}
            <a href="/guide/capitalisation-retraite-fonctionnaires-independants-cadres">capitalisation pour fonctionnaires, indépendants et cadres</a>.
          </p>

          <h2 id="limites">Que ne couvre pas ce calcul : inflation, longévité, fiscalité ?</h2>
          <Reponse>
            Le calcul est exprimé en euros constants, donc l'inflation y est neutralisée, à condition
            que les rendements réels se réalisent. Il ne couvre pas la longévité au-delà de{" "}
            {AGE_DEP + DUREE} ans, la fiscalité à la sortie, les frais non intégrés au rendement, ni les
            baisses de marché qui interviendraient juste avant le départ.
          </Reponse>
          <p>
            <strong>Inflation.</strong> L'inflation est déjà traitée par le choix d'euros constants :{" "}
            {euros(GRAND)} par mois correspondent au pouvoir d'achat d'aujourd'hui, les versements
            et les retraits étant supposés revalorisés comme les prix. Mais cela suppose que le
            rendement réel du scénario soit atteint, ce qui n'est pas garanti : les cumuls
            d'inflation passés ont été variables (INSEE : {pct(V5_RISQUES.inflationAnnuelleFrancePct[2022])} en 2022,{" "}
            {pct(V5_RISQUES.inflationAnnuelleFrancePct[2025])} en 2025, moyennes annuelles).
          </p>
          <p>
            <strong>Longévité.</strong> L'espérance de vie à 60 ans est en moyenne de{" "}
            {dec(V5_RISQUES.esperanceVie60Femmes2025)} ans pour les femmes et de{" "}
            {dec(V5_RISQUES.esperanceVie60Hommes2025)} ans pour les hommes en 2025 (INSEE, données provisoires),
            soit environ {Math.round(60 + V5_RISQUES.esperanceVie60Hommes2025)} à {Math.round(60 + V5_RISQUES.esperanceVie60Femmes2025)} ans
            en moyenne. Il s'agit d'une moyenne et d'une espérance de vie du moment, qui ne tient pas
            compte des progrès futurs : une part importante des personnes, souvent plus de la moitié,
            vit au-delà de cet âge. Un capital prévu pour {DUREE} ans, jusqu'à{" "}
            {AGE_DEP + DUREE} ans, peut donc être épuisé trop tôt. Prolonger de cinq ans, par exemple
            ({DUREE + 5} ans de retraite), demande {k100(capitalPourRente(GRAND, M.rendementReelPct, DUREE + 5))} dans le scénario médian pour {euros(GRAND)}{" "}
            par mois, au lieu de {k100(capital(GRAND, M.rendementReelPct))}. La page{" "}
            <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">risques de la retraite par capitalisation</a>{" "}
            détaille ce risque et ses parades.
          </p>
          <p>
            <strong>Fiscalité et frais.</strong> Les rendements des scénarios sont réels et nets de frais : les frais sont soustraits du rendement réel, par approximation pédagogique.
            La fiscalité à la sortie (prélèvements sociaux, impôt sur le revenu selon l'enveloppe) vient
            réduire le revenu réellement perçu : voir{" "}
            <a href="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea">la fiscalité de la retraite par capitalisation</a>.
          </p>
          <p>
            <strong>Pension future.</strong> Le calcul part d'une pension estimée aujourd'hui. Selon le COR
            (rapport de juin 2026), la pension moyenne rapportée au revenu d'activité moyen passerait de{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} en 2025 à {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070
            dans le scénario de référence ; ces projections dépendent d'hypothèses (productivité du
            travail de {pct(V5_COR.scenariosProductivite[0])}, {pct(V5_COR.scenariosProductivite[1])} ou{" "}
            {pct(V5_COR.scenariosProductivite[2])} par an) et de règles qui peuvent évoluer. L'estimation
            d'aujourd'hui n'est donc pas une certitude. Voir{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR sur la retraite par répartition</a>.
          </p>

          <h2 id="erreurs">Quelles erreurs éviter, et quelle check-list suivre ?</h2>
          <Reponse>
            Les erreurs fréquentes sont de raisonner en euros courants sans tenir compte de
            l'inflation, de partir d'un rendement unique et optimiste, d'oublier les frais et la
            fiscalité, et de fixer un objectif sans estimer la pension. La check-list ci-dessous les
            évite en cinq étapes.
          </Reponse>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Raisonner avec un seul rendement, souvent le plus favorable, au lieu d'encadrer par trois scénarios.</li>
            <li>Ignorer les frais : un point de frais en plus abaisse sensiblement le capital final sur {DUREE} ans (voir <a href="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite">le comparatif de frais</a>).</li>
            <li>Fixer le revenu visé sans estimer la pension : l'écart n'a alors aucun fondement.</li>
            <li>Confondre versements bruts et effort net : un versement déductible sur un PER coûte moins cher en trésorerie, mais la fiscalité se retrouve à la sortie.</li>
            <li>Arrêter de verser dès qu'un objectif est « atteint » sur le papier, sans le réviser quand la situation change.</li>
            <li>Oublier la durée : un capital prévu pour {DUREE} ans peut ne pas suffire si la retraite dure plus longtemps.</li>
          </ul>
          <h3>Check-list</h3>
          <ol>
            <li>Télécharger son relevé de carrière et son estimation sur info-retraite.fr, vérifier les trimestres.</li>
            <li>Fixer un revenu cible net, en euros d'aujourd'hui.</li>
            <li>Calculer l'écart avec la pension estimée et le taux de remplacement.</li>
            <li>Lire dans les tableaux l'effort correspondant à son âge et à chaque scénario.</li>
            <li>Choisir l'enveloppe selon ses besoins de liquidité et sa fiscalité (voir <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>), puis réviser chaque année.</li>
          </ol>

          <h2 id="pour-qui">Pour qui ce calcul est-il utile, et pour qui l'est-il moins ?</h2>
          <PourQui
            pour={[
              "Une personne qui dispose déjà d'une estimation de pension et veut ordonner son effort d'épargne.",
              "Un actif de 30 à 55 ans qui hésite entre augmenter son épargne maintenant ou plus tard.",
              "Quelqu'un qui souhaite comparer plusieurs hypothèses de rendement sans promesse de résultat.",
            ]}
            pasPour={[
              "Une personne dont la situation est très particulière (carrière à l'étranger, polypensionné, régime spécial) : l'estimation de pension doit d'abord être fiabilisée.",
              "Quelqu'un qui ne pourrait pas supporter une baisse de valeur ou qui a besoin de liquidité à court terme : ces tableaux ne traitent pas la gestion du risque.",
              "Une personne qui cherche un montant garanti : aucun scénario ci-dessus n'en est un.",
            ]}
          />

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>Le rendement réel net de frais des prochaines décennies : les trois scénarios encadrent, ils ne prévoient pas.</li>
            <li>Le niveau futur de votre pension : elle dépend de votre carrière, de l'indexation et de règles qui peuvent évoluer.</li>
            <li>Votre durée de vie : le capital est dimensionné sur {DUREE} ans, rien ne garantit que ce soit la bonne durée.</li>
            <li>La fiscalité future des enveloppes d'épargne retraite.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le bon montant à capitaliser n'est pas un chiffre à retenir mais une fourchette à comprendre.
            Pour {euros(GRAND)} par mois pendant {DUREE} ans, elle va de {k100(capital(GRAND, F.rendementReelPct))} à{" "}
            {k100(capital(GRAND, D.rendementReelPct))} dans nos trois scénarios (un rendement réel négatif
            exigerait davantage), et l'effort mensuel dépend surtout de l'âge de début : plus on
            commence tôt, plus l'effort mensuel est modéré ; en contrepartie, une part plus grande du
            capital final dépend des rendements, qui ne sont pas garantis. Chacun doit
            ensuite choisir son niveau de risque, sa liquidité et son enveloppe.
          </p>
          <p>
            Pour ajuster ces ordres de grandeur à votre situation, commencez par votre estimation de
            pension, puis testez plusieurs hypothèses dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> peut ensuite aider à
            replacer l'ensemble dans votre budget et votre patrimoine.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Risques de la retraite par capitalisation : inflation, krach, longévité"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension et son taux de remplacement"],
              ["/guide/combien-epargner-par-mois-pour-la-retraite-selon-age", "Combien épargner par mois pour la retraite selon l'âge"],
              ["/guide/combien-faut-il-epargner-pour-la-retraite", "Combien faut-il épargner pour la retraite ?"],
              ["/simulateur-retraite", "Simulateur de retraite gratuit"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas
              compte de votre situation, de vos objectifs ni de votre tolérance au risque. Les exemples
              chiffrés sont des illustrations pédagogiques sur hypothèses affichées, sans lien avec un
              cas réel ; ils ne préjugent pas des résultats futurs. Les rendements passés ne préjugent pas
              des rendements futurs, et tout placement comporte un risque de perte en capital. Les règles
              citées sont celles connues au {V5_MAJ} et peuvent évoluer.
            </p>
          </div>
          <p>
            Pour prolonger cette lecture : les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un objectif de capital se discute chiffres en main, avec votre pension estimée." />
    </>
  );
}
