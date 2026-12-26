import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  AV_RACHAT,
  CAPITAL_RETRAITE_NOV2026,
  DECUMULATION,
  EPARGNE_RETRAITE_EXEMPLES,
  FISCALITE,
  RENDEMENTS,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const EX = EPARGNE_RETRAITE_EXEMPLES;
const grilleCapitaux = EX.capitauxCiblesGrille;
const duree = EX.dureeRetraiteAnnees;
const tauxRetrait = EX.regleRetraitAnnuel;
const rendDecaissement = EX.rendementDecaissementNet;
const inflation = EX.inflationAnnuelle;
const ageDepart = EX.ageDepart;
const convMin = DECUMULATION.tauxConversionRente65.min;
const convMax = DECUMULATION.tauxConversionRente65.max;
const horizons = CAPITAL_RETRAITE_NOV2026.horizonsTrajectoireAnnees;
const rendements = EX.rendementsEpargneNets;
const psPer = FISCALITE.prelevementsSociaux.per;
const psAv = FISCALITE.prelevementsSociaux.assuranceVie;

// Montant mensuel arrondi à l'euro.
const mensuel = (annuel) => Math.round(annuel / 12);

// Annuité constante sur `n` années à un taux annuel `t` (%) : A = C × t / (1 − (1 + t)^−n).
const annuite = (capital, t, n) => {
  const i = t / 100;
  return i === 0 ? capital / n : (capital * i) / (1 - Math.pow(1 + i, -n));
};

// Taux réel de décaissement (rendement net corrigé de l'inflation), en %.
const tauxReel = ((1 + rendDecaissement / 100) / (1 + inflation / 100) - 1) * 100;

// Versement mensuel pour atteindre `capital` en `n` années à un rendement net annuel `t` (%),
// versements en fin de mois, rendement mensuel équivalent.
const versementMensuel = (capital, t, n) => {
  const m = n * 12;
  const i = Math.pow(1 + t / 100, 1 / 12) - 1;
  return i === 0 ? capital / m : (capital * i) / (Math.pow(1 + i, m) - 1);
};

// Grille « capital → complément mensuel ».
const grille = grilleCapitaux.map((capital) => ({
  capital,
  regle: mensuel((capital * tauxRetrait) / 100),
  annuiteFixe: mensuel(annuite(capital, rendDecaissement, duree)),
  annuiteIndexee: mensuel(annuite(capital, tauxReel, duree)),
  renteMin: mensuel((capital * convMin) / 100),
  renteMax: mensuel((capital * convMax) / 100),
}));
const capitalRef = grilleCapitaux[2];
const gRef = grille[2];

// Capital restant après `duree` ans de retraits d'abord égaux à tauxRetrait % du capital,
// indexés sur l'inflation, le solde rendant `rendDecaissement` % net par an.
const soldeApresRetraitsIndexes = (() => {
  let solde = capitalRef;
  let retrait = (capitalRef * tauxRetrait) / 100;
  for (let a = 0; a < duree; a++) {
    solde = (solde - retrait) * (1 + rendDecaissement / 100);
    retrait *= 1 + inflation / 100;
  }
  return Math.round(solde);
})();

// Trajectoire : versement mensuel pour constituer le plus petit capital de la grille.
const capitalTraj = grilleCapitaux[0];
const trajectoire = horizons.map((h) => ({
  h,
  parRendement: rendements.map((t) => Math.round(versementMensuel(capitalTraj, t, h))),
}));

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : comment sont imposés les revenus d'un contrat d'assurance-vie ? Fiche F22414, vérifiée le 15 avril 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label:
      "impots.gouv.fr — Les revenus mobiliers (mise à jour du 8 avril 2026) : prélèvements sociaux à 18,6 % depuis le 1er janvier 2026, produits d'assurance-vie restant à 17,2 %",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label: "Service-Public.gouv.fr — Plan d'épargne en actions (PEA), fiche F2385",
    url: "https://www.service-public.fr/particuliers/vosdroits/F2385",
  },
  {
    label:
      "ACPR (Banque de France) — autorité de contrôle prudentiel et de résolution, contrôle des assureurs et des banques",
    url: "https://acpr.banque-france.fr/",
  },
];

export default function GuideCapitalRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide</span>
          <h1>Capital retraite : quel objectif viser et comment le construire ?</h1>
          <p className="sub">
            Ce que {euros(capitalRef)} peuvent financer chaque mois, combien épargner pour y arriver,
            et ce qu'apportent le PER, l'assurance-vie et le PEA. Hypothèses de {EX.maj}.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le capital retraite est le patrimoine financier qui
              complète vos pensions. Pour une durée de retraits de {duree} ans, un capital de{" "}
              {euros(capitalRef)} finance, selon la méthode retenue, entre{" "}
              {euros(Math.min(gRef.regle, gRef.annuiteFixe, gRef.annuiteIndexee))} et{" "}
              {euros(Math.max(gRef.regle, gRef.annuiteFixe, gRef.annuiteIndexee))} par mois
              (repère des {pct(tauxRetrait)} ou annuité), et de l'ordre de {euros(gRef.renteMin)} à{" "}
              {euros(gRef.renteMax)} par mois si on le convertit en rente viagère à 65 ans.
              Ces montants ne sont pas garantis : ils varient avec les marchés, l'inflation, la durée de
              vie et la fiscalité.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#definition">Qu'appelle-t-on capital retraite ?</a></li>
              <li><a href="#grille">Quel complément mensuel pour quel capital ?</a></li>
              <li><a href="#regle-4">La règle des {pct(tauxRetrait)} et ses limites</a></li>
              <li><a href="#rente">Et si l'on convertit le capital en rente viagère ?</a></li>
              <li><a href="#enveloppes">Comment construire ce capital : PER, assurance-vie, PEA</a></li>
              <li><a href="#trajectoire">Combien verser chaque mois pour y arriver ?</a></li>
              <li><a href="#erreurs">Les erreurs qui faussent l'objectif</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Par où commencer ?</a></li>
              <li><a href="#sources">Sources</a></li>
            </ol>
          </div>

          <p>
            « Combien me faut-il de capital pour ma retraite ? » La réponse est souvent un chiffre
            rond, {euros(grilleCapitaux[2])} ou {euros(grilleCapitaux[3])}, repris de forum en
            forum. Pour savoir ce qu'il vaut, il faut regarder le revenu mensuel qu'il peut
            financer, pendant combien d'années, et sur quel type de contrat l'argent est placé.
            Nous commençons par convertir le capital en revenu, puis nous voyons comment le
            constituer.
          </p>
          <p>
            Si vous préférez partir de votre revenu cible et de vos pensions estimées, lisez plutôt{" "}
            <a href="/guide/combien-faut-il-epargner-pour-la-retraite">
              combien faut-il épargner pour la retraite
            </a>
            , qui détaille cette méthode.
          </p>

          <h2 id="definition">Qu'appelle-t-on capital retraite ?</h2>
          <p>
            Le capital retraite désigne l'ensemble du patrimoine financier que vous affectez à
            votre retraite, en plus des pensions des régimes obligatoires (base et
            complémentaires). Il peut être placé sur un plan d'épargne retraite (PER), un contrat
            d'assurance-vie, un plan d'épargne en actions (PEA), parfois un compte-titres ou de
            l'immobilier locatif. Il ne comprend ni la résidence principale que vous occupez, ni
            l'épargne de précaution, qui répondent à d'autres besoins.
          </p>
          <p>
            Il sert à combler l'écart entre le revenu que vous souhaitez et les pensions que vous
            toucherez. Plus cet écart est large et plus la retraite est longue, plus le capital
            nécessaire est élevé.
          </p>

          <h2 id="grille">Quel complément mensuel pour quel capital ?</h2>
          <p>
            Le tableau ci-dessous convertit quatre capitaux en complément mensuel brut, de trois
            façons. La première applique le repère des{" "}
            {pct(tauxRetrait)} (retrait initial annuel, voir plus bas). Les deux autres
            répartissent le capital en versements réguliers sur {duree} ans, avec un rendement net
            de {pct(rendDecaissement)} par an pendant les retraits. À la fin, il ne reste rien. Le
            versement est soit fixe en euros courants, soit indexé sur une inflation de{" "}
            {pct(inflation)} par an (calculé au taux réel de{" "}
            {pct(Math.round(tauxReel * 100) / 100)}).
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Capital</th>
                  <th>Repère des {pct(tauxRetrait)}</th>
                  <th>Annuité fixe sur {duree} ans</th>
                  <th>Annuité indexée sur l'inflation</th>
                </tr>
              </thead>
              <tbody>
                {grille.map((g) => (
                  <tr key={g.capital}>
                    <td>{euros(g.capital)}</td>
                    <td>{euros(g.regle)} / mois</td>
                    <td>{euros(g.annuiteFixe)} / mois</td>
                    <td>{euros(g.annuiteIndexee)} / mois</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Avec {euros(capitalRef)}, vous disposez de {euros(gRef.annuiteIndexee)} par mois si vous
            voulez un revenu qui suit l'inflation, et de {euros(gRef.annuiteFixe)} si vous acceptez
            qu'il reste fixe. Le repère des {pct(tauxRetrait)} donne {euros(gRef.regle)}. Ces
            montants sont bruts, avant l'impôt sur le revenu et les prélèvements sociaux, qui ne
            sont pas les mêmes pour un PER, une assurance-vie ou un PEA (voir plus bas). Si vous
            doublez le capital, vous doublez le complément.
          </p>
          <div className="note">
            <p>
              Le calcul ({EX.maj}) suppose un rendement identique chaque année. Les marchés ne
              rapportent jamais {pct(rendDecaissement)} par an en ligne droite, et les unités de
              compte comme les actions peuvent faire perdre une partie du capital.
            </p>
          </div>

          <h2 id="regle-4">La règle des {pct(tauxRetrait)} et ses limites</h2>
          <p>
            La règle dite des {pct(tauxRetrait)} suggère de retirer chaque année{" "}
            {pct(tauxRetrait)} du capital initial, puis de revaloriser ce montant de l'inflation.
            Elle vient d'études menées sur les marchés américains, sur de longues périodes. Rien ne dit
            qu'elle fonctionnera aussi bien pour un épargnant français.
          </p>
          <p>
            Avec les hypothèses de ce guide ({pct(rendDecaissement)} net, inflation de{" "}
            {pct(inflation)}, {duree} ans), des retraits de {pct(tauxRetrait)} du capital initial,
            indexés chaque année, laisseraient environ {euros(soldeApresRetraitsIndexes)} sur{" "}
            {euros(capitalRef)} au bout de {duree} ans. Il reste donc une marge, à condition que le
            rendement soit régulier. La règle a quatre limites :
          </p>
          <ul>
            <li>
              <strong>La durée.</strong> Partir à {ageDepart} ans, c'est parfois financer plus de{" "}
              {duree} ans : l'espérance de vie à 65 ans est de l'ordre de{" "}
              {DECUMULATION.esperanceVie65.hommes} ans pour les hommes et{" "}
              {DECUMULATION.esperanceVie65.femmes} ans pour les femmes, avec une forte dispersion.
            </li>
            <li>
              <strong>La séquence des rendements.</strong> Une forte baisse des marchés dans les
              premières années de retraits pèse bien plus que la même baisse vingt ans plus tard.
            </li>
            <li>
              <strong>L'inflation.</strong> Elle ronge un revenu fixe ; l'indexer coûte du capital.
            </li>
            <li>
              <strong>La fiscalité.</strong> Le repère s'applique à un montant brut. Une part des
              retraits part ensuite en impôt et en prélèvements sociaux, plus ou moins selon le
              placement.
            </li>
          </ul>
          <p>
            Servez-vous des {pct(tauxRetrait)} pour fixer un premier objectif. Ne construisez pas votre
            budget de retraité dessus sans avoir vérifié ces quatre points.
          </p>

          <h2 id="rente">Et si l'on convertit le capital en rente viagère ?</h2>
          <p>
            Avec une rente viagère, vous cédez le capital à un assureur, qui vous verse un revenu tant
            que vous vivez. À 65 ans, les barèmes de conversion se situent à peu près entre{" "}
            {pct(convMin)} et {pct(convMax)} du capital par an, sans réversion. Le taux varie selon
            le contrat, l'âge et les options.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Capital converti</th>
                  <th>Rente mensuelle à {pct(convMin)}</th>
                  <th>Rente mensuelle à {pct(convMax)}</th>
                </tr>
              </thead>
              <tbody>
                {grille.map((g) => (
                  <tr key={g.capital}>
                    <td>{euros(g.capital)}</td>
                    <td>{euros(g.renteMin)} / mois</td>
                    <td>{euros(g.renteMax)} / mois</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Ces montants atteignent ou dépassent ceux du repère des {pct(tauxRetrait)} parce que
            l'assureur mutualise le risque de longévité entre ses clients. En échange de ce revenu
            à vie, le capital converti est en principe perdu pour les héritiers, et la rente n'est
            pas toujours revalorisée. Pour choisir, lisez notre comparatif{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">
              rente viagère ou retraits programmés
            </a>
            .
          </p>

          <h2 id="enveloppes">Comment construire ce capital : PER, assurance-vie, PEA</h2>
          <p>
            Le PER réduit l'impôt à l'entrée, l'assurance-vie laisse l'argent disponible, le PEA permet
            d'investir en actions sur longue durée. Les qualités des uns compensent les défauts des
            autres, et il est courant d'en combiner au moins deux. Notre guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">quelle est la meilleure enveloppe pour préparer sa retraite</a>{" "}
            va plus loin dans la comparaison.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement</th>
                  <th>Ce qu'il apporte</th>
                  <th>Point d'attention</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PER</td>
                  <td>
                    Déduction possible des versements du revenu imposable, si vous êtes imposable ; capital
                    bloqué jusqu'à la retraite, sauf cas de déblocage anticipé, ce qui évite d'y
                    toucher
                  </td>
                  <td>
                    Sortie imposée (capital ou rente) ; prélèvements sociaux de {pct(psPer)} sur les
                    gains. Voir <a href="/strategies/per">la stratégie PER</a>
                  </td>
                </tr>
                <tr>
                  <td>Assurance-vie</td>
                  <td>
                    Épargne disponible : fonds en euros pour la part sécurisée, unités de compte pour la part
                    dynamique ; cadre successoral favorable
                  </td>
                  <td>
                    Fiscalité des gains à la sortie, plus douce après {AV_RACHAT.dureeTauxReduitAnnees}{" "}
                    ans ; prélèvements sociaux de {pct(psAv)}. Voir{" "}
                    <a href="/strategies/assurance-vie-retraite">l'assurance-vie pour la retraite</a>
                  </td>
                </tr>
                <tr>
                  <td>PEA</td>
                  <td>
                    Capital investi en actions européennes, bien adapté à la phase de constitution
                    sur longue durée ; exonération d'impôt sur le revenu des gains après{" "}
                    {FISCALITE.peaExonerationIRApres} ans (prélèvements sociaux dus)
                  </td>
                  <td>
                    Pas de déduction à l'entrée, risque de perte en capital. Voir{" "}
                    <a href="/strategies/pea-retraite">le PEA pour la retraite</a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La répartition se décide selon votre tranche d'imposition, le nombre d'années qui vous
            séparent du départ, votre tolérance au risque et ce que vous voulez transmettre. Pensez
            aussi aux retraits : avec plusieurs comptes, il est plus facile de limiter l'impôt à la
            sortie, parce que vous choisissez où puiser. Voyez{" "}
            <a href="/guide/ordre-de-decaissement-retraite">
              dans quel ordre retirer son épargne à la retraite
            </a>{" "}
            et notre page sur la <a href="/strategies/decumulation">décumulation</a>.
          </p>

          <h2 id="trajectoire">Combien verser chaque mois pour y arriver ?</h2>
          <p>
            Prenons un objectif modeste de {euros(capitalTraj)}. Le tableau donne le versement mensuel
            nécessaire selon la durée d'épargne, avec un rendement net annuel supposé constant.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Durée d'épargne</th>
                  {rendements.map((t) => (
                    <th key={t}>Rendement net {pct(t)}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {trajectoire.map((l) => (
                  <tr key={l.h}>
                    <td>{l.h} ans</td>
                    {l.parRendement.map((v, i) => (
                      <td key={rendements[i]}>{euros(v)} / mois</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            La durée pèse plus lourd que le rendement. Épargner pendant {horizons[1]} ans au lieu de{" "}
            {horizons[0]} divise l'effort par deux environ, voire davantage quand le rendement
            supposé est élevé. Les écarts entre les colonnes de rendement comptent moins qu'on ne
            le croit, et viser la plus élevée a un prix : les actions ont rapporté{" "}
            {pct(RENDEMENTS.ucActionsLongTerme.min)} à{" "}
            {pct(RENDEMENTS.ucActionsLongTerme.max)} par an en moyenne historique, avant frais et
            fiscalité, mais avec des années négatives.
          </p>
          <p>
            Pour un objectif plus élevé, multipliez : les montants sont proportionnels au capital
            visé. Notre guide{" "}
            <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">
              combien épargner par mois selon l'âge
            </a>{" "}
            donne les montants selon l'âge auquel vous commencez, et le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> permet de tester vos propres
            chiffres.
          </p>

          <h2 id="erreurs">Les erreurs qui faussent l'objectif</h2>
          <ul>
            <li>
              <strong>Viser un capital sans revenu cible.</strong> Un montant rond ne dit pas si
              votre écart de pension sera couvert.
            </li>
            <li>
              <strong>Oublier la fiscalité de sortie.</strong> {euros(capitalRef)} dans un PER, une
              assurance-vie ou un PEA ne donnent pas le même revenu net.
            </li>
            <li>
              <strong>Confondre capital et épargne de précaution.</strong> L'argent qui doit
              rester disponible pour les imprévus n'appartient pas au capital retraite.
            </li>
            <li>
              <strong>Tout miser sur un rendement moyen.</strong> Une moyenne ne protège pas d'une
              mauvaise séquence au moment du départ.
            </li>
            <li>
              <strong>Attendre d'avoir un calcul exact.</strong> Vous ne l'aurez pas. Fixez un objectif
              approximatif et révisez-le chaque année.
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Quel capital faut-il avoir à la retraite ?</h3>
          <p>
            Partez du complément annuel que vous visez et multipliez-le par un facteur qui varie selon
            le mode de sortie : environ{" "}
            {Math.round(100 / tauxRetrait)} fois le complément annuel avec le repère des{" "}
            {pct(tauxRetrait)}, et {Math.round(100 / convMax)} à {Math.round(100 / convMin)} fois
            avec une rente viagère. À titre d'exemple, un complément de{" "}
            {euros(EX.complementsMensuelsCibles[1])} par mois, soit{" "}
            {euros(EX.complementsMensuelsCibles[1] * 12)} par an, demande de l'ordre de{" "}
            {euros(EX.complementsMensuelsCibles[1] * 12 * Math.round(100 / tauxRetrait))} avec le
            repère des {pct(tauxRetrait)}.
          </p>

          <h3>La règle des {pct(tauxRetrait)} est-elle fiable en France ?</h3>
          <p>
            Elle donne un ordre de grandeur, sans garantie. Elle a été construite sur les marchés
            américains, et la fiscalité française, l'inflation, la durée de la retraite et les frais
            modifient le résultat. Refaites ensuite le calcul avec vos propres hypothèses.
          </p>

          <h3>Vaut-il mieux une rente ou des retraits sur le capital ?</h3>
          <p>
            La rente garantit un revenu à vie, mais vous ne récupérez plus le capital. Avec des
            retraits, vous gardez la main et pouvez transmettre ce qui reste, en supportant les
            baisses de marché et le risque de vivre plus longtemps que votre épargne. On peut
            combiner les deux : voir{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">notre comparatif</a>.
          </p>

          <h3>Dans quelle enveloppe commencer à construire son capital ?</h3>
          <p>
            Par l'assurance-vie ou le PEA si vous payez peu d'impôt ou si vous risquez d'avoir besoin
            de l'argent avant la retraite. Le PER est surtout utile à ceux qui sont imposés et
            acceptent le blocage. Voir{" "}
            <a href="/guide/meilleure-enveloppe-retraite">notre comparatif des placements retraite</a>.
          </p>

          <h3>Le capital retraite est-il imposé quand je le retire ?</h3>
          <p>
            Oui, au moins en partie. À la sortie en capital du PER, les versements déduits sont soumis
            au barème de l'impôt sur le revenu et les gains au prélèvement forfaitaire (impôt et
            prélèvements sociaux). Les gains d'assurance-vie sont imposés selon l'ancienneté du
            contrat. Ceux du PEA sont exonérés d'impôt sur le revenu après{" "}
            {FISCALITE.peaExonerationIRApres} ans, mais soumis aux prélèvements sociaux. Les taux
            figurent dans les sources ci-dessous.
          </p>

          <h3>À partir de quand ajuster son objectif ?</h3>
          <p>
            Au moins une fois par an, et à chaque changement important (revenu, famille, projet
            immobilier, réforme). À l'approche du départ, vérifiez plus souvent où vous en êtes et
            quelle part du capital est sécurisée.
          </p>

          <h3>Le logement compte-t-il dans le capital retraite ?</h3>
          <p>
            La résidence principale occupée ne produit pas de revenu : elle réduit vos dépenses
            (pas de loyer), sans compléter votre pension. Un bien locatif, lui, peut faire partie du
            capital retraite, avec ses risques propres (vacance, travaux,
            fiscalité). Voir <a href="/strategies/immobilier-retraite">immobilier et retraite</a>.
          </p>

          <h3>Que faire si mon capital cible paraît hors de portée ?</h3>
          <p>
            Vous pouvez décaler le départ, augmenter le versement quand le budget le permet, ou réduire
            le revenu visé. Mieux vaut un objectif plus bas, mais que vous tiendrez.
          </p>

          <h2 id="synthese">Par où commencer ?</h2>
          <p>
            Fixez d'abord le revenu que vous voulez, retirez-en vos pensions estimées, puis calculez
            le capital qui financera la différence, avec une marge de prudence. Le guide{" "}
            <a href="/guide/combien-faut-il-epargner-pour-la-retraite">combien faut-il épargner</a>{" "}
            explique comment faire à partir de vos droits réels. Testez ensuite vos chiffres dans le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Si vous voulez en parler, nous
            proposons un <a href="/bilan-retraite">bilan retraite gratuit</a>.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</a></li>
            <li><a href="/guide/estimer-sa-pension-retraite-taux-de-remplacement">Estimer sa pension de retraite et son taux de remplacement</a></li>
          </ul>

          <h2 id="sources">Sources</h2>
          <p>Sources consultées en novembre 2026, sauf date contraire indiquée :</p>
          <ul>
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les
              montants sont des illustrations pédagogiques ({EX.maj}) et ne garantissent aucun
              rendement. Les règles fiscales citées sont celles en vigueur à cette date et peuvent
              évoluer.
            </p>
          </div>
          <p>
            À lire aussi : nos guides sur la <a href="/retraite-par-capitalisation">retraite par capitalisation</a> et ceux destinés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Quel capital viser dans votre cas ? Faisons le calcul ensemble." />
    </>
  );
}
