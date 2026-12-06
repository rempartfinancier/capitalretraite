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
          <span className="eyebrow">Guide · Pourquoi la capitalisation est devenue vitale · Inflation</span>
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
            moins. Selon l'INSEE, les prix ont augmenté de {pct(V7_PROTEGER.inflation.octobre2026)} sur un an en octobre
            2026, après une moyenne annuelle de {pct(IPC[2025])} en 2025 et de {pct(IPC[2022])} en 2022. Selon le COR
            (rapport de juin 2026), la pension moyenne progresserait de {pct(V8_INFLATION_INDEXATION.pensionMoyenneReelAnnuelPct)} par
            an en euros constants, contre {pct(V8_INFLATION_INDEXATION.revenuActiviteReelAnnuelPct)} pour le revenu d'activité. Ces
            ordres de grandeur ne sont pas des prévisions : ils expliquent pourquoi une épargne personnelle, elle aussi
            exposée à l'inflation, se pense en euros constants.
          </EnBref>

          <p>
            Une personne de 58 ans consulte son relevé de carrière et constate que sa future pension est exprimée en euros
            d'aujourd'hui. Elle se demande ce que vaudra ce montant dans vingt ans, et ce que vaudra l'épargne qu'elle
            ajoute à côté. Cette page répond à ces deux questions : comment l'inflation agit sur une pension, sur un capital et
            sur une rente, ce que l'on sait de la revalorisation des pensions, et ce que les parades permettent ou non. Elle
            fait partie de la série{" "}
            <a href="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale">pourquoi la retraite par capitalisation est devenue vitale</a>.
            Pour la protection de l'épargne au sens large, voir aussi{" "}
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
              ["parades", "Quelles parades, et quelles en sont les limites ?"],
              ["vital", "Pourquoi l'inflation rend-elle l'épargne personnelle plus nécessaire ?"],
              ["pour-qui", "Pour qui l'inflation est-elle un sujet prioritaire ?"],
              ["erreurs", "Quelles erreurs éviter, et quelle check-list suivre ?"],
              ["incertitudes", "Ce que nous ne savons pas"],
              ["faq", "Questions fréquentes"],
              ["synthese", "Notre analyse, en synthèse"],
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
            {premiereAnnee} et {derniereAnnee} (ordre de grandeur calculé par nos soins à partir des moyennes, et non un cumul
            officiel). Une année calme ne garantit rien pour la suivante : l'inflation de {pct(IPC[2025])} en 2025 a précédé les{" "}
            {pct(V7_PROTEGER.inflation.octobre2026)} d'octobre 2026 (INSEE, indice des prix à la consommation d'octobre 2026). Ce
            qui compte pour une retraite, c'est le cumul sur vingt ou trente ans, pas l'année en cours.
          </p>

          <h2 id="erosion">À quelle vitesse l'inflation réduit-elle le pouvoir d'achat ?</h2>
          <Reponse>
            À {pct(INFL)} d'inflation constante, {euros(GRAND)} ne valent plus que {euros(valeurFinale)} d'aujourd'hui après{" "}
            {DUREE} ans, soit une perte d'environ {pct(Math.round(pertePct))}. À {pct(INFL + 1)}, la valeur tombe à{" "}
            {euros(valeurPlus1)}. L'érosion paraît lente chaque année, mais elle se cumule sur la durée d'une retraite.
          </Reponse>
          <p>
            Le calcul est simple : le pouvoir d'achat futur d'un montant fixe est ce montant divisé par (1 + inflation) élevé à la
            puissance du nombre d'années. Le tableau l'applique à {euros(GRAND)}, pour trois niveaux d'inflation constante. Ce
            sont des illustrations arithmétiques, pas des prévisions : l'inflation réelle variera chaque année.
          </p>
          <Tableau
            legende={`Pouvoir d'achat d'aujourd'hui d'un montant fixe de ${euros(GRAND)}, selon la durée et l'inflation annuelle constante`}
            colonnes={["Durée", ...INFLATIONS.map((i) => `Inflation de ${pct(i)} par an`)]}
            lignes={lignesErosion}
          />
          <p>
            Lecture : après {DUREE} ans, un montant fixe de {euros(GRAND)} équivaut à {euros(valeurReelle(GRAND, INFLATIONS[0], DUREE))} si
            l'inflation reste à {pct(INFLATIONS[0])}, à {euros(valeurFinale)} à {pct(INFL)} et à{" "}
            {euros(valeurReelle(GRAND, INFLATIONS[2], DUREE))} à {pct(INFLATIONS[2])}. Un écart d'un point par an en fait un de{" "}
            {euros(valeurFinale - valeurPlus1)} d'aujourd'hui sur {DUREE} ans. C'est ce qui rend la durée de retraite, que nous
            traitons dans{" "}
            <a href="/guide/esperance-de-vie-retraite-longue-comment-la-financer">le guide sur l'espérance de vie et le financement de 25 à 30 ans de retraite</a>,
            indissociable de l'inflation.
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
            <strong>Ce que nous ne présentons pas.</strong> Le niveau de chaque revalorisation peut s'écarter de la règle
            d'indexation par décision annuelle (loi de financement de la sécurité sociale, partenaires sociaux pour l'Agirc-Arrco) :
            ce que prévoira la prochaine revalorisation, ou ce que décidera une prochaine loi, ne peut pas être affirmé ici.
            Pour votre situation, le montant exact de vos droits et leur mode de revalorisation se vérifient sur{" "}
            <a href="/guide/verifier-releve-de-carriere-retraite">votre relevé de carrière et info-retraite.fr</a>. Le sujet est
            traité plus largement dans notre page sur{" "}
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
            Deux lectures sont possibles et complémentaires. D'une part, la pension moyenne continuerait de progresser légèrement
            en pouvoir d'achat, notamment parce que les nouveaux retraités ont des carrières plus favorables ; une pension déjà
            liquidée et revalorisée sur les prix, elle, garde au mieux son pouvoir d'achat. D'autre part, la pension moyenne
            progresserait moins vite que les revenus d'activité : son niveau relatif baisse. Selon le COR, le niveau de vie
            relatif des retraités par rapport à l'ensemble de la population passerait de {pct(V5_COR.niveauDeVieRelatifRetraitesPct[2023])} en 2023
            à {pct(V5_COR.niveauDeVieRelatifRetraitesPct[2070])} en 2070 dans le même scénario. Ce sont des projections soumises à des
            hypothèses (productivité, démographie, emploi), non des certitudes : nous détaillons les scénarios dans{" "}
            <a href="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor">ce que dit le COR sur la retraite par répartition</a>{" "}
            et dans{" "}
            <a href="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu">la page sur le taux de remplacement</a>.
          </p>
          <ARetenir
            points={[
              `Une pension revalorisée suit l'inflation avec un décalage et selon des règles qui peuvent changer : ${pct(V8_INFLATION_INDEXATION.revalorisationBase1erJanvier2026Pct)} au 1er janvier 2026 pour les pensions de base (COR), ${pct(AGIRC_ARRCO.tauxRevalorisationNovembre2026)} pour le point Agirc-Arrco au 1er novembre 2026.`,
              `À long terme, le COR projette une pension moyenne qui progresse de ${pct(V8_INFLATION_INDEXATION.pensionMoyenneReelAnnuelPct)} par an en euros constants, contre ${pct(V8_INFLATION_INDEXATION.revenuActiviteReelAnnuelPct)} pour le revenu d'activité.`,
              "Ce que l'on peut maîtriser, c'est la part de ses revenus futurs qui ne dépend pas d'une règle de revalorisation décidée par d'autres.",
            ]}
          />

          <h2 id="rente">Que devient une rente ou un capital qui ne sont pas revalorisés ?</h2>
          <Reponse>
            Un montant fixe perd du pouvoir d'achat chaque année. Une rente viagère est en général non indexée : à {pct(INFL)}{" "}
            d'inflation, {euros(GRAND)} par mois n'ont plus, après {DUREE} ans, que le pouvoir d'achat de {euros(valeurFinale)}.
            Un capital non investi subit la même érosion, que l'on puisse ou non l'utiliser.
          </Reponse>
          <p>
            Le tableau ci-dessous compare deux manières de lire une rente fixe de {euros(GRAND)} par mois : son pouvoir d'achat
            réel, et le montant nominal qu'il faudrait toucher pour conserver le pouvoir d'achat de départ, avec {pct(INFL)} d'inflation constante.
          </p>
          <Tableau
            legende={`Rente fixe de ${euros(GRAND)} par mois : pouvoir d'achat et montant nécessaire pour le conserver (inflation de ${pct(INFL)} par an)`}
            colonnes={["Durée écoulée", "Pouvoir d'achat d'aujourd'hui de la rente fixe", "Montant à toucher pour garder le pouvoir d'achat initial"]}
            lignes={lignesRenteFixe}
          />
          <p>
            Pour garder le pouvoir d'achat de {euros(GRAND)} d'aujourd'hui, il faudrait toucher {euros(nominalPourGarder(DUREE))} par mois
            au bout de {DUREE} ans. C'est ce que fait une rente indexée, avec un prix : elle démarre en général plus bas qu'une rente fixe de
            même capital, parce que l'assureur finance par avance la revalorisation. Les avantages et limites des rentes sont détaillés
            dans <a href="/guide/inconvenients-rente-viagere">les inconvénients d'une rente viagère</a> et{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">le choix entre rente viagère et retraits programmés</a>.
          </p>
          <p>
            Le même raisonnement vaut pour les retraits programmés : retirer chaque année un montant nominal identique revient à
            consommer, avec le temps, un capital dont la valeur d'usage baisse. Retirer un montant revalorisé de l'inflation
            protège le niveau de vie, mais épuise le capital plus vite, comme nous le montrons dans{" "}
            <a href="/guide/combien-retirer-par-mois-capital-retraite">combien retirer par mois d'un capital de retraite</a>.
          </p>

          <h2 id="capital-necessaire">Combien de capital faut-il pour garder son pouvoir d'achat ?</h2>
          <Reponse>
            Cela dépend de l'écart entre rendement et inflation. Dans notre illustration, avec un rendement de {pct(NOMINAL)} par
            an avant frais et {DUREE} ans de retraits à {euros(GRAND)} par mois en euros constants, il faut environ{" "}
            {euros(cap0)} à {pct(INFLATIONS[0])} d'inflation et {euros(cap2)} à {pct(INFLATIONS[2])}. L'inflation
            fait augmenter le capital requis.
          </Reponse>
          <p>
            <strong>Hypothèses affichées.</strong> Rendement nominal annuel de {pct(NOMINAL)} avant frais et avant impôts, retenu comme
            hypothèse d'école et non comme prévision ; retraits mensuels revalorisés de l'inflation, pendant {DUREE} ans ; le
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
            durée réelle de la retraite viennent s'ajouter. À titre de repère, selon notre convention, des scénarios de rendement
            réel de {pct(D.rendementReelPct)} (défavorable), {pct(M.rendementReelPct)} (médian) et {pct(F.rendementReelPct)} (favorable)
            encadrent l'incertitude dans nos autres pages. Pour chiffrer votre propre objectif, utilisez le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>.
          </p>

          <h2 id="exemple">Exemple chiffré : que valent 100 000 € placés pendant 20 ans ?</h2>
          <Reponse>
            Un capital de {euros(EX.capital)} placé {EX.annees} ans conserve du pouvoir d'achat seulement si son rendement dépasse
            l'inflation. Avec un rendement nominal de {pct(EX.rendementsNominauxPct[1])} par an et {pct(INFLATIONS[1])} d'inflation, il
            vaut {euros(refExemple)} d'aujourd'hui : un gain réel modeste. Avec {pct(EX.rendementsNominauxPct[0])} et{" "}
            {pct(INFLATIONS[2])}, il vaut {euros(plusBas)}.
          </Reponse>
          <p>
            <strong>Exemple illustratif, sans lien avec un cas réel.</strong> Capital de {euros(EX.capital)}, aucun versement
            ni retrait pendant {EX.annees} ans, rendement nominal constant de {pct(EX.rendementsNominauxPct[0])} ou de{" "}
            {pct(EX.rendementsNominauxPct[1])} par an, net de frais et avant impôts. Les deux taux correspondent à des
            ordres de grandeur de produits prudents : {pct(V7_PROTEGER.livretATaux)} pour le Livret A depuis le 1er août 2026 ; en 2025, le rendement moyen des fonds en euros, net de frais
            de gestion et avant impôts, a été de {pct(V7_PROTEGER.fondsEurosRendement2025)} selon l'ACPR. Les résultats sont ramenés en euros d'aujourd'hui.
          </p>
          <Tableau
            legende={`Valeur, en euros d'aujourd'hui, de ${euros(EX.capital)} après ${EX.annees} ans`}
            colonnes={["Inflation annuelle constante", ...EX.rendementsNominauxPct.map((r) => `Rendement nominal de ${pct(r)}`)]}
            lignes={lignesExemple}
          />
          <p>
            Résultat : entre {euros(plusBas)} et {euros(plusHaut)} d'aujourd'hui selon la combinaison, pour un même capital de départ de{" "}
            {euros(EX.capital)}. La valeur peut donc diminuer ou légèrement augmenter en pouvoir d'achat ; elle n'est jamais garantie. Nous
            détaillons ces mécanismes de placement dans{" "}
            <a href="/guide/proteger-son-epargne-de-l-inflation">protéger son épargne de l'inflation</a>. Ce tableau n'est
            ni une promesse ni une prévision, et les rendements passés ne préjugent pas des rendements futurs.
          </p>

          <h2 id="parades">Quelles parades, et quelles en sont les limites ?</h2>
          <Reponse>
            Aucune parade ne supprime l'effet de l'inflation. On peut détenir des actifs dont la valeur ou les revenus suivent les
            prix à long terme, prévoir des retraits revalorisés, envisager une rente indexée, repousser son départ ou épargner plus.
            Chacune a un coût, un risque ou une limite qu'il faut connaître avant de choisir.
          </Reponse>
          <Tableau
            colonnes={["Parade", "Ce qu'elle apporte", "Limite ou risque"]}
            lignes={[
              ["Actifs de marché (actions, via un PER, une assurance-vie ou un PEA)", "Rendement historiquement supérieur à l'inflation sur longue période, sans garantie pour l'avenir", "Fortes variations, pertes en capital possibles ; rien ne garantit de battre l'inflation sur une période donnée"],
              ["Immobilier locatif (direct ou via des parts de SCPI)", "Loyers souvent révisés selon un indice ; valeur parfois liée aux prix", "Frais, vacance, travaux, fiscalité, illiquidité ; capital non garanti"],
              ["Fonds en euros et livrets", "Capital protégé en euros (fonds en euros) ou disponible (livrets)", "Rendement parfois inférieur à l'inflation ; le capital garanti n'est pas protégé en pouvoir d'achat"],
              ["Retraits revalorisés plutôt que fixes", "Protège le niveau de vie à long terme", "Épuise le capital plus vite si les rendements déçoivent"],
              ["Rente viagère indexée sur une partie du capital", "Revenu à vie qui suit en partie les prix", "Démarre plus bas qu'une rente fixe ; capital en général non transmissible"],
              ["Départ plus tardif ou activité prolongée", "Pension plus élevée et moins d'années à financer", "Dépend de la santé et de l'emploi ; règles de départ susceptibles d'évoluer"],
              ["Épargner davantage ou plus tôt", "Réduit la dépendance au rendement réel", "Effort budgétaire ; ne dispense pas de choisir des supports adaptés"],
            ]}
          />
          <p>
            Les rendements de référence que nous utilisons pour situer ces supports sont présentés comme des ordres de grandeur : par
            exemple, un rendement moyen de {pct(RENDEMENTS.fondsEuros.moyen)} par an pour les fonds en euros en {RENDEMENTS.fondsEuros.periode},
            et une cible d'inflation à moyen terme de {pct(RENDEMENTS.inflationLongTerme.moyen)} fixée par la Banque centrale européenne ;
            ce sont des repères pédagogiques, pas des garanties. Les enveloppes qui permettent ces choix sont présentées dans{" "}
            <a href="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes">les enveloppes de la retraite par capitalisation en France</a>, et
            les compromis entre sécurité et rendement dans{" "}
            <a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">fonds en euros ou unités de compte : où est le risque ?</a>
          </p>

          <h2 id="vital">Pourquoi l'inflation rend-elle l'épargne personnelle plus nécessaire ?</h2>
          <Reponse>
            Parce qu'elle s'ajoute à d'autres facteurs de pression sur le niveau de vie à la retraite : un taux de remplacement
            projeté en baisse par le COR, des règles qui peuvent évoluer et une retraite de plusieurs décennies. L'épargne
            personnelle n'est pas immunisée contre l'inflation, mais elle ajoute une source de revenus dont on choisit la composition.
          </Reponse>
          <p>
            Le raisonnement tient en trois points. Premièrement, l'inflation touche tous les revenus fixes : pension, rente, capital
            en liquidités. Deuxièmement, la pension dépend de règles de revalorisation que l'on ne contrôle pas, alors qu'une
            épargne personnelle peut être orientée vers des actifs plus sensibles aux prix, avec les risques que cela comporte. Troisièmement, plus l'on
            dispose de sources de revenus de nature différente, moins un seul mécanisme d'indexation décide du niveau de vie : c'est
            l'enjeu de la{" "}
            <a href="/guide/repartition-et-capitalisation-complementaires-quelle-part">complémentarité de la répartition et de la capitalisation</a>.
            Il ne s'agit pas d'opposer les deux systèmes ni de prédire leur sort : il s'agit de ne pas faire reposer tout son niveau de vie sur un seul.
          </p>
          <p>
            Selon votre statut, voir l'espace{" "}
            <a href="/professions-liberales">professions libérales</a>, l'espace <a href="/independants">indépendants</a> ou
            l'espace <a href="/salaries">salariés</a> : les régimes obligatoires, et donc leurs règles de revalorisation, diffèrent. Pour
            l'ensemble des enveloppes et la méthode, voir le{" "}
            <a href="/retraite-par-capitalisation">hub retraite par capitalisation</a> et le{" "}
            <a href="/guide/retraite-par-capitalisation-guide-complet">guide complet de la retraite par capitalisation</a>.
          </p>
          <h3>Les étapes d'une démarche proportionnée</h3>
          <ol>
            <li>Rassembler ses droits : relevé de carrière et estimation de pension sur info-retraite.fr, exprimés en euros d'aujourd'hui.</li>
            <li>Mesurer l'écart avec le revenu visé, en euros constants, avec le <a href="/simulateur-retraite">simulateur de retraite</a>.</li>
            <li>Tester la sensibilité à l'inflation : refaire le calcul avec {pct(INFLATIONS[0])}, {pct(INFLATIONS[1])} et {pct(INFLATIONS[2])}.</li>
            <li>Répartir l'épargne entre enveloppes et supports de nature différente, en tenant compte des frais et de la fiscalité.</li>
            <li>Réexaminer chaque année : inflation constatée, rendements, règles applicables.</li>
          </ol>

          <h2 id="pour-qui">Pour qui l'inflation est-elle un sujet prioritaire ?</h2>
          <PourQui
            pour={[
              "Une personne qui a plus de quinze ans devant elle : l'érosion se cumule sur la durée.",
              "Quelqu'un dont la retraite reposera surtout sur des revenus fixes : rente, loyers non indexés, livrets.",
              "Un épargnant qui vise un complément exprimé en euros d'aujourd'hui et veut tester plusieurs scénarios d'inflation.",
            ]}
            pasPour={[
              "Une personne qui cherche une certitude sur le niveau futur de l'inflation ou des revalorisations : personne ne la fournit.",
              "Quelqu'un qui compte sur un placement unique pour « battre l'inflation » à coup sûr : aucun support ne le garantit.",
              "Une personne sans épargne de précaution : avant de chercher à protéger le long terme, la disponibilité à court terme prime.",
            ]}
          />

          <h2 id="erreurs">Quelles erreurs éviter, et quelle check-list suivre ?</h2>
          <h3>Erreurs fréquentes</h3>
          <ul>
            <li>Raisonner en euros nominaux : « 1 000 € par mois » ne signifie rien sans date ni inflation.</li>
            <li>Confondre capital garanti et pouvoir d'achat garanti.</li>
            <li>Supposer que les pensions suivront toujours l'inflation de l'année, sans vérifier les règles de revalorisation.</li>
            <li>Choisir une rente fixe sans mesurer son érosion sur vingt-cinq ans.</li>
            <li>Chercher à supprimer le risque d'inflation par un seul actif, au prix d'autres risques (marché, liquidité, frais).</li>
            <li>Oublier les frais et la fiscalité, qui réduisent le rendement réel.</li>
          </ul>
          <h3>Check-list</h3>
          <ol>
            <li>Mes montants cibles sont-ils exprimés en euros d'aujourd'hui ?</li>
            <li>Ai-je testé au moins trois niveaux d'inflation ?</li>
            <li>Quelle part de mes futurs revenus est fixe, et quelle part est revalorisée ?</li>
            <li>Mes supports sont-ils de nature différente, avec des frais connus ?</li>
            <li>Ai-je prévu une marge si l'inflation est plus forte que prévu ?</li>
          </ol>
          <p>
            Pour faire le point sur votre situation, voir le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="incertitudes">Ce que nous ne savons pas</h2>
          <ul>
            <li>L'inflation des vingt ou trente prochaines années : les tableaux de cette page sont des calculs, pas des prévisions.</li>
            <li>Les règles de revalorisation futures des pensions, que la loi ou les partenaires sociaux peuvent modifier.</li>
            <li>Les rendements réels futurs des placements, qui peuvent être inférieurs à l'inflation sur de longues périodes.</li>
            <li>Votre inflation personnelle, qui diffère de l'indice moyen selon vos dépenses (santé, logement, énergie).</li>
            <li>Les montants de nos exemples sont des illustrations, sans lien avec un cas réel.</li>
          </ul>

          <FaqSection items={FAQ} />

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            L'inflation ne détruit pas une retraite d'un coup : elle la réduit lentement, et c'est pourquoi on la sous-estime. À{" "}
            {pct(INFL)}, un revenu fixe perd environ {pct(Math.round(pertePct))} de son pouvoir d'achat en {DUREE} ans. Les pensions sont
            revalorisées, mais selon des règles que d'autres décident ; l'épargne personnelle, elle, n'est pas protégée par nature, et
            sa protection dépend de choix (supports, retraits, rente) qui ont chacun un prix. La démarche raisonnable consiste à
            raisonner en euros constants, à tester plusieurs inflations et à répartir ses sources de revenus.
          </p>
          <p>
            Pour estimer votre effort d'épargne en euros constants, essayez le <a href="/simulateur-retraite">simulateur de retraite</a>,
            puis, si vous le souhaitez, le <a href="/bilan-retraite">bilan retraite gratuit</a>. Pour passer à l'action selon votre âge, voir{" "}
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle ne tient pas compte de votre
              situation, de vos objectifs ni de votre tolérance au risque. Les exemples chiffrés sont des illustrations
              pédagogiques sur hypothèses affichées, sans lien avec un cas réel ; ils ne sont pas des prévisions d'inflation
              ni de rendement. Les rendements passés ne préjugent pas des rendements futurs, et tout placement comporte un
              risque de perte en capital. Les règles et chiffres cités sont ceux connus au {MAJ} et peuvent évoluer.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Raisonner en euros constants : un point de départ pour votre bilan retraite." />
    </>
  );
}
