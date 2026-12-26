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
  RENDEMENTS,
  V5_COR,
  V5_RISQUES,
  V5_SCENARIOS,
  V7_PROTEGER,
  V8_INFLATION_INDEXATION,
  V8_REFORMES,
  euros,
  pct,
} from "../components/hypotheses.js";
import { pickSources } from "../lib/capitalisation-sources.js";
import { valeurReelle } from "../lib/capitalisation-calculs.js";
import { CALCULS_INFLATION, FAQ, reelDepuis } from "../lib/vital-faq/inflation.js";

// ---- Paramètres et calculs (aucun chiffre en dur : tout vient de hypotheses.js) ----
const { INFL, DUREE, GRAND, INFLATIONS, NOMINAL, valeurFinale, pertePct, valeurPlus1, cumulIpc, nominalPourGarder, capitalIndexe } =
  CALCULS_INFLATION;
const { defavorable: D, median: M, favorable: F } = V5_SCENARIOS;
const IPC = V5_RISQUES.inflationAnnuelleFrancePct;
const ANNEES_IPC = Object.keys(IPC).map(Number);
const premiereAnnee = Math.min(...ANNEES_IPC);
const derniereAnnee = Math.max(...ANNEES_IPC);
const EX = V7_PROTEGER.exempleInflation;
const HORIZONS = [10, 20, DUREE, 30];
const r1 = (n) => Math.round(n * 10) / 10;
const MAJ = V8_REFORMES.maj;

const lignesIpc = ANNEES_IPC.map((a) => [String(a), pct(IPC[a]), euros(valeurReelle(GRAND, IPC[a], 1))]);

const lignesErosion = HORIZONS.map((n) => [
  `${n} ans`,
  ...INFLATIONS.map((i) => euros(valeurReelle(GRAND, i, n))),
]);

const lignesRenteFixe = HORIZONS.map((n) => [
  `Après ${n} ans`,
  euros(valeurReelle(GRAND, INFL, n)),
  euros(nominalPourGarder(n)),
]);

const lignesCapital = INFLATIONS.map((i) => [
  pct(i),
  pct(Number(reelDepuis(NOMINAL, i).toFixed(2))),
  euros(capitalIndexe(i)),
]);

const finNominal = (r) => EX.capital * Math.pow(1 + r / 100, EX.annees);
const lignesExemple = EX.inflationsPct.map((i) => [
  pct(i),
  ...EX.rendementsNominauxPct.map((r) => euros(valeurReelle(finNominal(r), i, EX.annees))),
]);
const plusBas = valeurReelle(finNominal(EX.rendementsNominauxPct[0]), EX.inflationsPct[2], EX.annees);
const plusHaut = valeurReelle(finNominal(EX.rendementsNominauxPct[1]), EX.inflationsPct[0], EX.annees);
const refExemple = valeurReelle(finNominal(EX.rendementsNominauxPct[1]), EX.inflationsPct[1], EX.annees);

const cap0 = capitalIndexe(INFLATIONS[0]);
const cap2 = capitalIndexe(INFLATIONS[INFLATIONS.length - 1]);

const sources = [
  ...pickSources("inseeInflation", "cor2026Synthese", "cor2026Complet", "agircArrco", "assuranceRetraite", "infoRetraite"),
  V7_PROTEGER.sources.inseeIpc2025,
  V7_PROTEGER.sources.inseeIpcOct2026,
  V7_PROTEGER.sources.inseeIpcNov2026,
  V7_PROTEGER.sources.franceAssureurs,
];

export default function GuideVitalInflation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Inflation et retraite : que devient le pouvoir d'achat de la pension et du capital ?</h1>
          <p className="sub">
            Publié le {MAJ} · mis à jour le {MAJ}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            l'inflation réduit chaque année ce que permet d'acheter un revenu qui n'est pas revalorisé. À{" "}
            {pct(INFL)} par an, {euros(GRAND)} versés dans {DUREE} ans n'achètent plus que ce que{" "}
            {euros(valeurFinale)} achètent aujourd'hui, soit environ {pct(Math.round(pertePct))} de pouvoir d'achat en
            moins. Les pensions sont revalorisées chaque année, sans garantie de suivre exactement les prix. Une rente viagère
            est en général fixe. Votre épargne y est exposée elle aussi : fixez donc votre objectif en euros d'aujourd'hui.
          </EnBref>

          <p>
            Votre estimation de pension est exprimée en euros d'aujourd'hui. Que vaudra ce montant dans vingt ans, et que
            vaudra l'épargne que vous ajoutez à côté ? Cette page explique comment l'inflation agit sur une pension, sur un
            capital et sur une rente, ce que l'on sait de la revalorisation des pensions, et ce que l'on peut faire pour se
            protéger. Elle fait partie de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>.
            Pour l'épargne en général, voir aussi{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>
          <ConventionCalcul />

          <Sommaire
            items={[
              ["inflation-recente", "Quelle inflation la France a-t-elle connue récemment ?"],
              ["erosion", "À quelle vitesse l'inflation réduit-elle le pouvoir d'achat ?"],
              ["pensions", "Les pensions de retraite suivent-elles l'inflation ?"],
              ["cor", "Que dit le COR du pouvoir d'achat des pensions à long terme ?"],
              ["rente", "Que devient une rente ou un capital qui ne sont pas revalorisés ?"],
              ["capital-necessaire", "Combien de capital faut-il pour garder son pouvoir d'achat ?"],
              ["exemple", "Exemple chiffré : 100 000 € placés pendant 20 ans"],
              ["parades", "Comment se protéger, et avec quelles limites ?"],
              ["vital", "Pourquoi l'inflation rend-elle l'épargne personnelle plus nécessaire ?"],
              ["pour-qui", "Pour qui l'inflation est-elle un sujet prioritaire ?"],
              ["erreurs", "Quelles erreurs éviter ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Ce que nous retenons"],
            ]}
          />

          <h2 id="inflation-recente">Quelle inflation la France a-t-elle connue récemment ?</h2>
          <Reponse>
            Selon l'INSEE, l'inflation moyenne annuelle a été de {pct(IPC[2022])} en 2022, {pct(IPC[2023])} en 2023,{" "}
            {pct(IPC[2024])} en 2024 et {pct(IPC[2025])} en 2025. Sur un an, les prix ont augmenté de{" "}
            {pct(V7_PROTEGER.inflation.octobre2026)} en octobre 2026 et de {pct(V7_PROTEGER.inflation.novembre2026Provisoire)} en
            novembre (résultat provisoire). L'inflation varie fortement d'une année à l'autre.
          </Reponse>
          <Definition terme="Inflation">
            hausse générale et durable des prix, mesurée en France par l'indice des prix à la consommation (IPC) de l'INSEE.
            Quand les prix montent de 2 %, un revenu qui reste identique permet d'acheter environ 2 % de biens en moins.
          </Definition>
          <Definition terme="Pouvoir d'achat">
            quantité de biens et de services qu'un montant permet d'acquérir. On parle de « euros constants » pour exprimer un
            montant futur en pouvoir d'achat d'aujourd'hui.
          </Definition>
          <Tableau
            legende={`Inflation moyenne annuelle en France (IPC) et pouvoir d'achat de ${euros(GRAND)} après un an`}
            colonnes={["Année", "Inflation moyenne annuelle", `Pouvoir d'achat d'aujourd'hui de ${euros(GRAND)} un an plus tard`]}
            lignes={lignesIpc}
          />
          <p>
            Enchaînées, ces moyennes annuelles correspondent à une hausse des prix d'environ {pct(r1(cumulIpc))} entre{" "}
            {premiereAnnee} et {derniereAnnee} (notre calcul à partir des moyennes, et non un cumul
            officiel). Une année calme ne garantit rien pour la suivante : l'inflation de {pct(IPC[2025])} en 2025 a précédé les{" "}
            {pct(V7_PROTEGER.inflation.octobre2026)} d'octobre 2026 (INSEE, indice des prix à la consommation d'octobre 2026). Pour
            une retraite, regardez surtout le cumul sur vingt ou trente ans.
          </p>

          <h2 id="erosion">À quelle vitesse l'inflation réduit-elle le pouvoir d'achat ?</h2>
          <Reponse>
            À {pct(INFL)} d'inflation constante, {euros(GRAND)} ne valent plus que {euros(valeurFinale)} d'aujourd'hui après{" "}
            {DUREE} ans, soit une perte d'environ {pct(Math.round(pertePct))}. À {pct(INFL + 1)}, la valeur tombe à{" "}
            {euros(valeurPlus1)}. La perte paraît faible chaque année, mais elle se cumule sur la durée d'une retraite.
          </Reponse>
          <p>
            Pour connaître le pouvoir d'achat futur d'un montant fixe, on le divise par (1 + inflation) élevé à la
            puissance du nombre d'années. Le tableau applique ce calcul à {euros(GRAND)}, pour trois niveaux d'inflation constante.
            Dans les faits, l'inflation variera chaque année.
          </p>
          <Tableau
            legende={`Pouvoir d'achat d'aujourd'hui d'un montant fixe de ${euros(GRAND)}, selon la durée et l'inflation annuelle constante`}
            colonnes={["Durée", ...INFLATIONS.map((i) => `Inflation de ${pct(i)} par an`)]}
            lignes={lignesErosion}
          />
          <p>
            Après {DUREE} ans, un montant fixe de {euros(GRAND)} équivaut à {euros(valeurReelle(GRAND, INFLATIONS[0], DUREE))} si
            l'inflation reste à {pct(INFLATIONS[0])}, à {euros(valeurFinale)} à {pct(INFL)} et à{" "}
            {euros(valeurReelle(GRAND, INFLATIONS[2], DUREE))} à {pct(INFLATIONS[2])}. Entre ces deux derniers cas, un point
            d'inflation de plus par an coûte {euros(valeurFinale - valeurPlus1)} d'aujourd'hui. Plus la retraite est longue, plus
            l'inflation pèse : voir{" "}
            <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">le guide sur l'espérance de vie et le financement de 25 à 30 ans de retraite</a>.
          </p>

          <h2 id="pensions">Les pensions de retraite suivent-elles l'inflation ?</h2>
          <Reponse>
            Les pensions sont revalorisées chaque année selon des règles fixées par la loi et par les partenaires sociaux, qui
            peuvent être modifiées. Selon le COR, les pensions de base ont été revalorisées de{" "}
            {pct(V8_INFLATION_INDEXATION.revalorisationBase1erJanvier2026Pct)} au 1er janvier 2026. Aucune règle ne garantit un suivi
            exact des prix chaque année.
          </Reponse>
          <p>
            <strong>Régimes de base.</strong> Depuis la réforme de 1993, la revalorisation des pensions du régime général est
            indexée sur les prix, selon les repères législatifs que nous rappelons dans{" "}
            <a href="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change">l'historique des réformes depuis 1993</a>. Le niveau
            de chaque revalorisation annuelle est fixé au 1er janvier : {pct(V8_INFLATION_INDEXATION.revalorisationBase1erJanvier2026Pct)}{" "}
            en 2026 selon le COR, à rapprocher de la moyenne annuelle de {pct(IPC[2025])} d'inflation en 2025 selon l'INSEE.
          </p>
          <p>
            <strong>Retraite complémentaire des salariés du privé.</strong> La valeur de service du point Agirc-Arrco est passée de{" "}
            {AGIRC_ARRCO.valeurServicePointPrecedente.toLocaleString("fr-FR", { minimumFractionDigits: 4 })} € à{" "}
            {AGIRC_ARRCO.valeurServicePoint.toLocaleString("fr-FR", { minimumFractionDigits: 4 })} € au 1er novembre 2026, soit{" "}
            {pct(AGIRC_ARRCO.tauxRevalorisationNovembre2026)} de revalorisation décidée le 14 octobre 2026, selon les données
            Agirc-Arrco que nous avons relevées pour notre{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">guide sur le calcul de la retraite complémentaire Agirc-Arrco</a>.
          </p>
          <p>
            <strong>Les prochaines revalorisations.</strong> Une décision annuelle peut s'écarter de la règle
            d'indexation (loi de financement de la sécurité sociale, partenaires sociaux pour l'Agirc-Arrco). Personne ne
            peut donc affirmer aujourd'hui ce que sera la prochaine revalorisation.
            Le montant de vos droits et leur mode de revalorisation se vérifient sur{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">votre relevé de carrière et info-retraite.fr</a>. Nous
            traitons le sujet plus largement dans{" "}
            <a href="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier">les droits futurs : ce qui est acquis et ce qui peut changer</a>.
          </p>

          <h2 id="cor">Que dit le COR du pouvoir d'achat des pensions à long terme ?</h2>
          <Reponse>
            Dans son scénario de référence (rapport de juin 2026), le COR projette une pension moyenne en hausse de{" "}
            {pct(V8_INFLATION_INDEXATION.pensionMoyenneReelAnnuelPct)} par an en euros constants, contre{" "}
            {pct(V8_INFLATION_INDEXATION.revenuActiviteReelAnnuelPct)} pour le revenu d'activité moyen. La pension rapportée
            au revenu d'activité passerait de {pct(V5_COR.pensionRelativeRevenuActivitePct[2025])} en 2025 à{" "}
            {pct(V5_COR.pensionRelativeRevenuActivitePct[2070])} en 2070.
          </Reponse>
          <p>
            La pension moyenne continuerait donc de progresser légèrement
            en pouvoir d'achat, notamment parce que les nouveaux retraités ont des carrières plus favorables. Une pension déjà
            liquidée et revalorisée sur les prix garde, au mieux, son pouvoir d'achat. Et comme la pension moyenne
            progresserait moins vite que les revenus d'activité, son niveau relatif baisse. Selon le COR, le niveau de vie
            relatif des retraités par rapport à l'ensemble de la population passerait de {pct(V5_COR.niveauDeVieRelatifRetraitesPct[2023])} en 2023
            à {pct(V5_COR.niveauDeVieRelatifRetraitesPct[2070])} en 2070 dans le même scénario. Ces projections reposent sur des
            hypothèses de productivité, de démographie et d'emploi. Nous détaillons les scénarios dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR sur la retraite par répartition</a>{" "}
            et dans{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">la page sur le taux de remplacement</a>.
          </p>
          <ARetenir
            points={[
              `Une pension revalorisée suit l'inflation avec un décalage et selon des règles qui peuvent changer : ${pct(V8_INFLATION_INDEXATION.revalorisationBase1erJanvier2026Pct)} au 1er janvier 2026 pour les pensions de base (COR), ${pct(AGIRC_ARRCO.tauxRevalorisationNovembre2026)} pour le point Agirc-Arrco au 1er novembre 2026.`,
              `À long terme, le COR projette une pension moyenne qui progresse de ${pct(V8_INFLATION_INDEXATION.pensionMoyenneReelAnnuelPct)} par an en euros constants, contre ${pct(V8_INFLATION_INDEXATION.revenuActiviteReelAnnuelPct)} pour le revenu d'activité.`,
              "Vous ne décidez pas de la revalorisation de votre pension. Vous pouvez en revanche vous constituer d'autres revenus.",
            ]}
          />

          <h2 id="rente">Que devient une rente ou un capital qui ne sont pas revalorisés ?</h2>
          <Reponse>
            Un montant fixe perd du pouvoir d'achat chaque année. Une rente viagère est en général non indexée : à {pct(INFL)}{" "}
            d'inflation, {euros(GRAND)} par mois n'ont plus, après {DUREE} ans, que le pouvoir d'achat de {euros(valeurFinale)}.
            Un capital laissé sans placement subit la même érosion.
          </Reponse>
          <p>
            Le tableau montre ce que devient une rente fixe de {euros(GRAND)} par mois : son pouvoir d'achat
            réel, puis le montant qu'il faudrait toucher pour conserver le pouvoir d'achat de départ, avec {pct(INFL)} d'inflation constante.
          </p>
          <Tableau
            legende={`Rente fixe de ${euros(GRAND)} par mois : pouvoir d'achat et montant nécessaire pour le conserver (inflation de ${pct(INFL)} par an)`}
            colonnes={["Durée écoulée", "Pouvoir d'achat d'aujourd'hui de la rente fixe", "Montant à toucher pour garder le pouvoir d'achat initial"]}
            lignes={lignesRenteFixe}
          />
          <p>
            Pour garder le pouvoir d'achat de {euros(GRAND)} d'aujourd'hui, il faudrait toucher {euros(nominalPourGarder(DUREE))} par mois
            au bout de {DUREE} ans. Une rente indexée vise ce résultat, mais elle démarre en général plus bas qu'une rente fixe de
            même capital, parce que l'assureur finance par avance la revalorisation. Les avantages et limites des rentes sont détaillés
            dans <a href="/guide/inconvenients-rente-viagere">les inconvénients d'une rente viagère</a> et{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">le choix entre rente viagère et retraits programmés</a>.
          </p>
          <p>
            Les retraits programmés posent le même problème. Si vous retirez chaque année la même somme, elle achète
            de moins en moins de choses. Si vous l'augmentez avec l'inflation, vous
            protégez votre niveau de vie, mais le capital s'épuise plus vite, comme nous le montrons dans{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois d'un capital de retraite</a>.
          </p>

          <h2 id="capital-necessaire">Combien de capital faut-il pour garder son pouvoir d'achat ?</h2>
          <Reponse>
            Tout dépend de l'écart entre rendement et inflation. Avec un rendement supposé de {pct(NOMINAL)} par
            an avant frais et {DUREE} ans de retraits à {euros(GRAND)} par mois en euros constants, il faut environ{" "}
            {euros(cap0)} à {pct(INFLATIONS[0])} d'inflation et {euros(cap2)} à {pct(INFLATIONS[2])}. Plus l'inflation est forte,
            plus le capital requis augmente.
          </Reponse>
          <p>
            <strong>Hypothèses.</strong> Rendement nominal annuel de {pct(NOMINAL)} avant frais et avant impôts, choisi pour
            l'illustration ; retraits mensuels revalorisés de l'inflation, pendant {DUREE} ans ; le
            capital est supposé placé au même rendement pendant la phase de retraits. Le rendement réel est le rendement nominal
            corrigé de l'inflation, ((1 + nominal) / (1 + inflation)) − 1.
          </p>
          <Tableau
            legende={`Capital nécessaire au départ pour ${euros(GRAND)} par mois d'aujourd'hui pendant ${DUREE} ans (rendement nominal ${pct(NOMINAL)})`}
            colonnes={["Inflation annuelle", "Rendement réel approximatif", "Capital nécessaire"]}
            lignes={lignesCapital}
          />
          <p>
            Passer de {pct(INFLATIONS[0])} à {pct(INFLATIONS[2])} d'inflation fait croître le capital nécessaire de{" "}
            {euros(cap2 - cap0)} pour un même objectif de revenu, soit environ {pct(Math.round(((cap2 / cap0) - 1) * 100))}. Les frais, la fiscalité et la
            durée réelle de la retraite viennent s'ajouter. Dans nos autres pages, nous retenons trois rendements
            réels : {pct(D.rendementReelPct)} (défavorable), {pct(M.rendementReelPct)} (médian) et {pct(F.rendementReelPct)} (favorable).
            Pour chiffrer votre propre objectif, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="exemple">Exemple chiffré : que valent 100 000 € placés pendant 20 ans ?</h2>
          <Reponse>
            Un capital de {euros(EX.capital)} placé {EX.annees} ans conserve son pouvoir d'achat seulement si son rendement atteint
            au moins l'inflation. Avec un rendement nominal de {pct(EX.rendementsNominauxPct[1])} par an et {pct(INFLATIONS[1])} d'inflation, il
            vaut {euros(refExemple)} d'aujourd'hui, un gain réel modeste. Avec {pct(EX.rendementsNominauxPct[0])} et{" "}
            {pct(INFLATIONS[2])}, il vaut {euros(plusBas)}.
          </Reponse>
          <p>
            <strong>Hypothèses.</strong> Capital de {euros(EX.capital)}, aucun versement
            ni retrait pendant {EX.annees} ans, rendement nominal constant de {pct(EX.rendementsNominauxPct[0])} ou de{" "}
            {pct(EX.rendementsNominauxPct[1])} par an, net de frais et avant impôts. Ces deux taux sont proches de ceux
            des produits prudents : {pct(V7_PROTEGER.livretATaux)} pour le Livret A depuis le 1er août 2026 ; en 2025, le rendement moyen des fonds en euros, net de frais
            de gestion et avant impôts, a été de {pct(V7_PROTEGER.fondsEurosRendement2025)} selon l'ACPR. Les résultats sont ramenés en euros d'aujourd'hui.
          </p>
          <Tableau
            legende={`Valeur, en euros d'aujourd'hui, de ${euros(EX.capital)} après ${EX.annees} ans`}
            colonnes={["Inflation annuelle constante", ...EX.rendementsNominauxPct.map((r) => `Rendement nominal de ${pct(r)}`)]}
            lignes={lignesExemple}
          />
          <p>
            Selon la combinaison, le capital de {euros(EX.capital)} vaut entre {euros(plusBas)} et {euros(plusHaut)} d'aujourd'hui.
            Avec des placements prudents, votre pouvoir d'achat peut donc diminuer comme augmenter. Nous
            détaillons ces mécanismes dans{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>.
          </p>

          <h2 id="parades">Comment se protéger, et avec quelles limites ?</h2>
          <Reponse>
            Rien ne supprime complètement l'effet de l'inflation. On peut détenir des actifs dont la valeur ou les revenus suivent les
            prix à long terme, prévoir des retraits revalorisés, envisager une rente indexée, repousser son départ ou épargner plus.
            Le tableau indique ce que chaque solution apporte, ce qu'elle coûte et ce qu'elle risque.
          </Reponse>
          <Tableau
            colonnes={["Solution", "Ce qu'elle apporte", "Limite ou risque"]}
            lignes={[
              ["Actifs de marché (actions, via un PER, une assurance-vie ou un PEA)", "Rendement historiquement supérieur à l'inflation sur longue période, sans garantie pour l'avenir", "Fortes variations, pertes en capital possibles ; rien ne garantit de battre l'inflation sur une période donnée"],
              ["Immobilier locatif (direct ou via des parts de SCPI)", "Loyers souvent révisés selon un indice ; valeur parfois liée aux prix", "Frais, vacance, travaux, fiscalité, illiquidité ; capital non garanti"],
              ["Fonds en euros et livrets", "Capital protégé en euros (fonds en euros) ou disponible (livrets)", "Rendement parfois inférieur à l'inflation ; le capital garanti n'est pas protégé en pouvoir d'achat"],
              ["Retraits revalorisés plutôt que fixes", "Protège le niveau de vie à long terme", "Épuise le capital plus vite si les rendements déçoivent"],
              ["Rente viagère indexée sur une partie du capital", "Revenu à vie qui suit en partie les prix", "Démarre plus bas qu'une rente fixe ; capital en général non transmissible"],
              ["Départ plus tardif ou activité prolongée", "Pension plus élevée et moins d'années à financer", "Dépend de la santé et de l'emploi ; règles de départ susceptibles d'évoluer"],
              ["Épargner davantage ou plus tôt", "Réduit la dépendance au rendement réel", "Effort budgétaire ; il faut quand même choisir des placements adaptés"],
            ]}
          />
          <p>
            Deux repères pour situer ces placements :
            un rendement moyen de {pct(RENDEMENTS.fondsEuros.moyen)} par an pour les fonds en euros en {RENDEMENTS.fondsEuros.periode},
            et une cible d'inflation à moyen terme de {pct(RENDEMENTS.inflationLongTerme.moyen)} fixée par la Banque centrale européenne.
            Pour comparer les comptes et contrats disponibles, voir{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">les enveloppes de la retraite par capitalisation en France</a> ; pour
            choisir entre sécurité et rendement, voir{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte : où est le risque ?</a>
          </p>

          <h2 id="vital">Pourquoi l'inflation rend-elle l'épargne personnelle plus nécessaire ?</h2>
          <Reponse>
            Elle s'ajoute à d'autres pressions sur le niveau de vie à la retraite : un taux de remplacement
            projeté en baisse par le COR, des règles qui peuvent évoluer et une retraite de plusieurs décennies. L'épargne
            personnelle subit aussi l'inflation, mais elle ajoute une source de revenus dont vous choisissez la composition.
          </Reponse>
          <p>
            L'inflation touche tous les revenus fixes : pension, rente, capital
            en liquidités. La pension dépend de règles de revalorisation que vous ne contrôlez pas, alors que vous pouvez
            orienter votre épargne vers des actifs plus sensibles aux prix, avec les risques que cela comporte. Et plus vous
            avez de sources de revenus différentes, moins votre niveau de vie dépend d'une seule règle d'indexation. Nous
            développons ce point dans notre guide sur la{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">complémentarité de la répartition et de la capitalisation</a>.
          </p>
          <p>
            Les régimes obligatoires, et donc leurs règles de revalorisation, changent avec le statut : voir l'espace{" "}
            <a href="/professions-liberales">professions libérales</a>, l'espace <a href="/independants">indépendants</a> ou
            l'espace <a href="/salaries">salariés</a>. Pour la méthode complète, voir le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a> et{" "}
            <a href="/retraite-par-capitalisation">tous nos guides sur la capitalisation</a>.
          </p>
          <h3>Par où commencer</h3>
          <ol>
            <li>Rassembler ses droits : relevé de carrière et estimation de pension sur info-retraite.fr, exprimés en euros d'aujourd'hui.</li>
            <li>Mesurer l'écart avec le revenu visé, en euros constants, avec le <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
            <li>Tester la sensibilité à l'inflation : refaire le calcul avec {pct(INFLATIONS[0])}, {pct(INFLATIONS[1])} et {pct(INFLATIONS[2])}.</li>
            <li>Répartir l'épargne entre des placements de nature différente, en tenant compte des frais et de la fiscalité.</li>
            <li>Réexaminer chaque année : inflation constatée, rendements, règles applicables.</li>
          </ol>

          <h2 id="pour-qui">Pour qui l'inflation est-elle un sujet prioritaire ?</h2>
          <PourQui
            pour={[
              "Une personne qui a plus de quinze ans devant elle, car la perte se cumule sur la durée.",
              "Quelqu'un dont la retraite reposera surtout sur des revenus fixes : rente, loyers non indexés, livrets.",
              "Un épargnant qui vise un complément exprimé en euros d'aujourd'hui et veut tester plusieurs scénarios d'inflation.",
            ]}
            pasPour={[
              "Une personne qui cherche une certitude sur le niveau futur de l'inflation ou des revalorisations : personne ne la fournit.",
              "Quelqu'un qui compte sur un placement unique pour « battre l'inflation » à coup sûr : aucun support ne le garantit.",
              "Une personne sans épargne de précaution : mieux vaut d'abord garder de l'argent disponible à court terme.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter ?</h2>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Raisonner en euros nominaux : « 1 000 € par mois » ne signifie rien sans date ni inflation.</li>
            <li>Confondre capital garanti et pouvoir d'achat garanti.</li>
            <li>Supposer que les pensions suivront toujours l'inflation de l'année, sans vérifier les règles de revalorisation.</li>
            <li>Choisir une rente fixe sans mesurer son érosion sur vingt-cinq ans.</li>
            <li>Chercher à supprimer le risque d'inflation par un seul actif, au prix d'autres risques (marché, liquidité, frais).</li>
            <li>Oublier les frais et la fiscalité, qui réduisent le rendement réel.</li>
          </ul>
          <h3>Cinq questions à se poser</h3>
          <ol>
            <li>Mes montants cibles sont-ils exprimés en euros d'aujourd'hui ?</li>
            <li>Ai-je testé au moins trois niveaux d'inflation ?</li>
            <li>Quelle part de mes futurs revenus est fixe, et quelle part est revalorisée ?</li>
            <li>Mes placements sont-ils de nature différente, avec des frais connus ?</li>
            <li>Ai-je prévu une marge si l'inflation est plus forte que prévu ?</li>
          </ol>
          <p>
            Pour en parler avec nous, vous pouvez réserver un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>L'inflation des vingt ou trente prochaines années.</li>
            <li>Les règles de revalorisation futures des pensions, que la loi ou les partenaires sociaux peuvent modifier.</li>
            <li>Les rendements réels futurs des placements, qui peuvent être inférieurs à l'inflation sur de longues périodes.</li>
            <li>Votre inflation personnelle, qui diffère de l'indice moyen selon vos dépenses (santé, logement, énergie).</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Ce que nous retenons</h2>
          <p>
            L'inflation réduit une retraite lentement, et c'est pourquoi on la sous-estime. À{" "}
            {pct(INFL)}, un revenu fixe perd environ {pct(Math.round(pertePct))} de son pouvoir d'achat en {DUREE} ans. Fixez votre
            objectif en euros constants, testez plusieurs niveaux d'inflation, et ne comptez pas uniquement sur des livrets,
            des fonds en euros ou une rente fixe si vous avez vingt ou trente ans à financer. Les actifs de marché peuvent mieux suivre les
            prix à long terme, en échange d'un risque de perte en capital.
          </p>
          <p>
            Pour estimer votre effort d'épargne en euros constants, essayez le <a href="/simulateur-retraite">simulateur de retraite</a>.
            Pour savoir par quoi commencer à votre âge, voir{" "}
            <a href="/guide/retraite-par-capitalisation-que-faire-selon-son-age">que faire selon son âge</a>.
          </p>

          <LiensConnexes
            liens={[
              ["/guide/proteger-son-epargne-de-l-inflation", "Protéger son épargne de l'inflation"],
              ["/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale", "Pourquoi la retraite par capitalisation est devenue vitale"],
              ["/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu", "Taux de remplacement en baisse : quel revenu garder ?"],
              ["/guide/esperance-de-vie-retraite-longue-comment-la-financer", "Espérance de vie et retraite : financer 25 à 30 ans"],
              ["/guide/risques-retraite-par-capitalisation-inflation-krach-longevite", "Risques de la retraite par capitalisation"],
              ["/guide/retraite-par-capitalisation-guide-complet", "Retraite par capitalisation : le guide complet"],
            ]}
          />

          <Sources sources={sources} />

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de vos
              revenus, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés reposent
              sur les hypothèses affichées, sans lien avec un cas réel ; ils ne prévoient ni l'inflation
              ni les rendements. Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un
              risque de perte en capital. Les règles et chiffres cités sont ceux connus au {MAJ} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Que vaudra votre pension dans vingt ans ?" />
    </>
  );
}
