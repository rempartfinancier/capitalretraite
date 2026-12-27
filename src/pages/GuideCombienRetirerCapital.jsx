import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { RETRAIT_CAPITAL, RENDEMENTS, DECUMULATION, euros, pct } from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const R = RETRAIT_CAPITAL;
const C = R.capitalIllustratif;
const rendement = DECUMULATION.rendementCapitalPendantRetraits; // % par an
const inflation = RENDEMENTS.inflationLongTerme.moyen; // % par an
const fondsEuros = RENDEMENTS.fondsEuros;
const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 1 }) + " %";

// ---- Grille taux de retrait -> revenu ----
const retraitAnnuel = (taux) => (C * taux) / 100;
const retraitMensuel = (taux) => retraitAnnuel(taux) / 12;

// Nombre d'années pendant lesquelles le retrait annuel complet peut être versé
// (retrait en début d'année, puis capital restant placé au rendement d'hypothèse).
// Plafonné à 60 ans pour la lecture.
const PLAFOND_ANNEES = 60;
const anneesDeTenue = (taux, indexe) => {
  let capital = C;
  let retrait = retraitAnnuel(taux);
  let n = 0;
  while (n < PLAFOND_ANNEES && capital >= retrait) {
    capital = (capital - retrait) * (1 + rendement / 100);
    if (indexe) retrait *= 1 + inflation / 100;
    n += 1;
  }
  return n;
};
const libelleAnnees = (n) => (n >= PLAFOND_ANNEES ? `plus de ${PLAFOND_ANNEES} ans` : `${n} ans`);

// ---- Risque de séquence : mêmes rendements, ordre inversé ----
const W = R.retraitAnnuelSequence;
const evolution = (sequence, reductionApresBaisse = 0) => {
  let capital = C;
  let baissePrecedente = false;
  return sequence.map((r) => {
    const retrait = baissePrecedente ? W * (1 - reductionApresBaisse / 100) : W;
    capital = Math.max(capital - retrait, 0) * (1 + r / 100);
    baissePrecedente = r < 0;
    return capital;
  });
};
const moyenne = (s) => s.reduce((a, b) => a + b, 0) / s.length;
const evolDefavorable = evolution(R.sequenceDefavorable);
const evolFavorable = evolution(R.sequenceFavorable);
const dernier = (t) => t[t.length - 1];
const ecartFinal = dernier(evolFavorable) - dernier(evolDefavorable);
const tauxSequence = (W / C) * 100;
const nbAnnees = R.sequenceDefavorable.length;

// ---- Retrait ajusté : réduction l'année qui suit une année négative ----
const REDUCTION_AJUSTEMENT = 10; // % — paramètre pédagogique de l'exemple
const evolDefavorableAjustee = evolution(R.sequenceDefavorable, REDUCTION_AJUSTEMENT);
const gainAjustement = dernier(evolDefavorableAjustee) - dernier(evolDefavorable);
const retraitReduit = (W * (100 - REDUCTION_AJUSTEMENT)) / 100;

// ---- Poche de sécurité : n années de retraits tenues en fonds euros ----
const pocheAnnees = [1, 2, 3];
const poche = (n) => n * W;

const sources = [
  {
    label: "W. Bengen, « Determining Withdrawal Rates Using Historical Data », Journal of Financial Planning, octobre 1994 (étude à l'origine de la « règle des 4 % »)",
  },
  {
    label: "P. Cooley, C. Hubbard et D. Walz, étude dite « Trinity » sur les taux de retrait soutenables, 1998",
  },
  {
    label: "Autorité des marchés financiers (AMF) — Épargner et investir : risques, horizon de placement et diversification",
    url: "https://www.amf-france.org",
  },
  {
    label: "INSEE — Espérance de vie à 65 ans, statistiques démographiques",
    url: "https://www.insee.fr",
  },
  {
    label: "France Assureurs — Rendement des fonds en euros des contrats d'assurance-vie",
    url: "https://www.franceassureurs.fr",
  },
  {
    label: "Service-Public.gouv.fr — Assurance-vie : rachat partiel et fiscalité, rubrique Argent",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits",
  },
];

export default function GuideCombienRetirerCapital() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Décumulation</span>
          <h1>Combien retirer par mois d'un capital retraite ?</h1>
          <p className="sub">
            Le revenu mensuel que donne chaque taux de retrait, le nombre d'années que le capital
            peut tenir, et l'effet d'une baisse des marchés en début de retraite. Mis à jour en{" "}
            {R.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> sur un capital de {euros(C)}, un retrait initial de{" "}
              {pct(R.tauxRegle4Pct)} par an représente {euros(retraitMensuel(R.tauxRegle4Pct))} par
              mois. Cette « règle des {R.tauxRegle4Pct} % » vient d'études américaines portant sur
              environ {R.horizonRegleAnnees} ans ; elle ne se transpose pas telle quelle à une
              épargne française ni à l'avenir. Surveillez surtout les premières années : une baisse
              des marchés en début de retraite entame beaucoup plus le capital que la même baisse à
              la fin.
            </p>
          </div>

          <p>
            Vous avez constitué un capital, sur un PER, une assurance-vie ou un PEA, et vous
            voulez maintenant en tirer un revenu. Si vous retirez trop peu, vous vous privez sans
            raison ; si vous retirez trop, le capital fond avant la fin de la retraite.
          </p>
          <p>
            Prenons un exemple fictif. Hélène, 65 ans, dispose de {euros(C)} répartis entre une
            assurance-vie et un PER. Elle voudrait compléter sa pension chaque mois, sans savoir
            quel montant est raisonnable. Les calculs qui suivent lui donnent une fourchette. Le
            montant à retenir dépendra ensuite de ses autres revenus, de ses dépenses fixes et de
            la part de son capital placée en actions.
          </p>
          <p>
            Il n'est question ici que d'un capital qui reste investi. Pour le comparer à une rente à
            vie, lisez{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">
              notre comparaison entre rente viagère et retraits programmés
            </a>
            .
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#regle-4">D'où vient la règle des 4 % et que dit-elle ?</a></li>
              <li><a href="#limites">Les limites de la règle des 4 % pour un retraité français</a></li>
              <li><a href="#grille">Quel revenu mensuel pour chaque taux de retrait ?</a></li>
              <li><a href="#sequence">Qu'est-ce que le risque de séquence des rendements ?</a></li>
              <li><a href="#poche">À quoi sert une poche de sécurité en fonds euros ?</a></li>
              <li><a href="#ajustes">Pourquoi ajuster ses retraits plutôt que les figer ?</a></li>
              <li><a href="#programmes">Comment mettre en place des retraits réguliers ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="regle-4">D'où vient la règle des 4 % et que dit-elle ?</h2>
          <p>
            La règle des {R.tauxRegle4Pct} % remonte aux travaux du conseiller financier américain
            William Bengen (1994), prolongés par l'étude dite « Trinity » (Cooley, Hubbard et
            Walz, 1998). Ces recherches ont testé, sur des séries historiques de rendements
            américains, quel retrait initial un portefeuille mêlant actions et obligations aurait
            pu soutenir pendant environ {R.horizonRegleAnnees} ans.
          </p>
          <p>
            La première année, on retire {pct(R.tauxRegle4Pct)} du capital de départ. Les années
            suivantes, on revalorise ce montant en fonction de l'inflation,
            sans tenir compte de la valeur du portefeuille. Sur un capital de {euros(C)}, cela donne{" "}
            {euros(retraitAnnuel(R.tauxRegle4Pct))} la première année, soit{" "}
            {euros(retraitMensuel(R.tauxRegle4Pct))} par mois, puis davantage chaque année si les
            prix montent.
          </p>
          <p>
            La règle décrit ce qui a fonctionné à une époque donnée, sur un marché donné. Elle ne
            garantit rien pour la suite, et encore moins pour un portefeuille composé autrement.
          </p>

          <h2 id="limites">Les limites de la règle des 4 % pour un retraité français</h2>
          <p>
            Cinq hypothèses des études d'origine peuvent ne pas correspondre à votre cas :
          </p>
          <ul>
            <li>
              <strong>Un marché particulier.</strong> Les séries utilisées sont américaines et
              couvrent une période très favorable aux actions du pays. Rien n'assure
              que les rendements futurs, en France ou ailleurs, les reproduisent.
            </li>
            <li>
              <strong>Un portefeuille type.</strong> Les études supposent un portefeuille
              diversifié, avec une part significative d'actions. Une épargne placée surtout en
              fonds euros rapporte et risque autre chose.
            </li>
            <li>
              <strong>Un horizon de {R.horizonRegleAnnees} ans.</strong> Selon l'âge de départ,
              l'horizon réel peut être plus court ou plus long. À titre de repère, l'INSEE publie
              une espérance de vie à 65 ans d'environ {DECUMULATION.esperanceVie65.hommes} ans
              pour les hommes et {DECUMULATION.esperanceVie65.femmes} ans pour les femmes. Ce sont
              des moyennes : une partie des retraités vivra bien au-delà.
            </li>
            <li>
              <strong>Des frais et une fiscalité ignorés.</strong> Les frais de gestion, la
              fiscalité des retraits et les prélèvements sociaux réduisent le revenu disponible.
              Ils changent selon que l'argent vient d'un PER, d'une assurance-vie ou d'un PEA : voir{" "}
              <a href="/guide/ordre-de-decaissement-retraite">
                l'ordre de décaissement entre PER, assurance-vie et PEA
              </a>
              .
            </li>
            <li>
              <strong>Un retraité imperturbable.</strong> La règle suppose de ne jamais modifier
              ses retraits, même après une chute des marchés. Peu de gens y arrivent sans
              s'inquiéter.
            </li>
          </ul>
          <div className="note">
            <p>
              Prenez {pct(R.tauxRegle4Pct)} comme un point de départ, sans y voir un taux « sûr ».
              Le taux soutenable peut être sensiblement plus bas ou plus haut selon votre âge, la
              durée à couvrir, la répartition de vos placements et les pertes que vous pouvez
              supporter.
            </p>
          </div>

          <h2 id="grille">Quel revenu mensuel pour chaque taux de retrait ?</h2>
          <p>
            Multipliez le capital par le taux de retrait, puis divisez par 12 : vous avez le revenu
            mensuel. Le tableau ci-dessous fait le calcul pour {euros(C)}. Les deux dernières
            colonnes indiquent pendant combien d'années le retrait complet pourrait être versé si
            le capital restant rapportait{" "}
            {pct1(rendement)} par an (hypothèse illustrative, sans lien avec une
            performance passée ou à venir), d'abord avec un montant fixe, puis avec un montant
            revalorisé de{" "}
            {pct1(inflation)} par an (inflation d'hypothèse, correspondant à l'objectif de la
            Banque centrale européenne).
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Taux de retrait initial</th>
                  <th>Retrait annuel</th>
                  <th>Revenu mensuel</th>
                  <th>Durée de tenue, montant fixe</th>
                  <th>Durée de tenue, montant indexé</th>
                </tr>
              </thead>
              <tbody>
                {R.tauxRetraitGrille.map((taux) => (
                  <tr key={taux}>
                    <td>{pct(taux)}</td>
                    <td>{euros(retraitAnnuel(taux))}</td>
                    <td>{euros(retraitMensuel(taux))}</td>
                    <td>{libelleAnnees(anneesDeTenue(taux, false))}</td>
                    <td>{libelleAnnees(anneesDeTenue(taux, true))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Revaloriser le montant chaque année raccourcit nettement la durée de tenue : un revenu
            qui suit les prix demande davantage au capital qu'un revenu figé, dont le pouvoir
            d'achat s'érode. Ces durées supposent aussi un rendement constant, ce qui n'arrive
            jamais ; la section suivante montre l'effet de rendements irréguliers. Enfin, les
            montants sont bruts de prélèvements. L'impôt dû sur un retrait n'est pas le même pour un
            PER, un PEA ou une assurance-vie ; pour cette dernière, voyez notre guide sur{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">
              le rachat partiel d'assurance-vie
            </a>
            .
          </p>

          <h2 id="sequence">Qu'est-ce que le risque de séquence des rendements ?</h2>
          <p>
            C'est le risque de tomber sur les mauvaises années au mauvais moment, quand on retire de
            l'argent. Pour un capital placé en une fois, sans versement ni retrait, l'ordre des
            rendements n'a pas d'importance : la même suite, mélangée autrement, donne le même
            capital final. Dès qu'on retire des sommes fixes, l'ordre compte. Après une baisse, il
            faut vendre des parts à bas prix, et ces parts ne participent plus au rebond.
          </p>
          <p>
            Prenons {nbAnnees} ans, un capital de départ de {euros(C)} et un retrait fixe de{" "}
            {euros(W)} au début de chaque année, soit {pct1(tauxSequence)} du capital initial. Le
            tableau compare deux séries inventées pour l'exemple. Elles contiennent les mêmes{" "}
            {nbAnnees} rendements annuels (moyenne arithmétique de{" "}
            {pct1(moyenne(R.sequenceDefavorable))}), mais les années négatives arrivent en
            premier dans l'une et en dernier dans l'autre.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Année</th>
                  <th>Rendement, séquence défavorable</th>
                  <th>Capital en fin d'année</th>
                  <th>Rendement, séquence favorable</th>
                  <th>Capital en fin d'année</th>
                </tr>
              </thead>
              <tbody>
                {R.sequenceDefavorable.map((rd, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{pct(rd)}</td>
                    <td>{euros(evolDefavorable[i])}</td>
                    <td>{pct(R.sequenceFavorable[i])}</td>
                    <td>{euros(evolFavorable[i])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Au bout de {nbAnnees} ans, le capital atteint {euros(dernier(evolFavorable))} dans la
            séquence favorable et {euros(dernier(evolDefavorable))} dans la séquence défavorable,
            soit un écart de {euros(ecartFinal)} avec exactement les mêmes rendements annuels et les
            mêmes retraits cumulés ({euros(W * nbAnnees)}). Avec la séquence favorable, le capital
            est au plus haut juste avant les deux dernières années. Avec la défavorable, il tombe à{" "}
            {euros(evolDefavorable[0])} dès la première année et ne retrouve jamais son niveau de
            départ.
          </p>
          <div className="note">
            <p>
              Ces rendements annuels ne représentent ni une prévision ni une performance passée. La
              valeur d'un placement en unités de compte peut baisser comme monter, avec un risque
              de perte en capital.
            </p>
          </div>
          <p>
            Les premières années de retraite comptent donc plus que les suivantes. C'est à ce
            moment-là qu'il faut éviter de dépendre entièrement des marchés pour ses retraits.
          </p>

          <h2 id="poche">À quoi sert une poche de sécurité en fonds euros ?</h2>
          <p>
            À ne pas vendre au plus bas. On met de côté une réserve sur un support peu volatil,
            comme le fonds en euros d'un contrat d'assurance-vie, et on y prend ses retraits
            pendant que la partie investie en actifs plus risqués se redresse.
          </p>
          <p>
            Cette réserve se compte en années de retraits. Avec les {euros(W)} par an de
            l'exemple :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poche exprimée en</th>
                  <th>Montant à mettre de côté</th>
                  <th>En part du capital de {euros(C)}</th>
                </tr>
              </thead>
              <tbody>
                {pocheAnnees.map((n) => (
                  <tr key={n}>
                    <td>{n} an{n > 1 ? "s" : ""} de retraits</td>
                    <td>{euros(poche(n))}</td>
                    <td>{pct1((poche(n) / C) * 100)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            L'argent mis en réserve rapporte moins que ce qu'on peut espérer des actions sur longue
            durée. Le rendement moyen des fonds en euros a été
            de {pct1(fondsEuros.moyen)} en {fondsEuros.periode} (moyenne de marché, net de frais de
            gestion, avant prélèvements sociaux), avec des écarts importants d'un contrat à
            l'autre, de {pct1(fondsEuros.min)} à {pct1(fondsEuros.max)}. Une pension qui couvre déjà
            vos dépenses fixes permet de garder une réserve plus petite ; si vous vivez surtout de
            vos retraits, ou si une baisse vous empêche de dormir, prévoyez-la plus grande. Nos
            pages sur <a href="/strategies/decumulation">la décumulation</a> et sur{" "}
            <a href="/strategies/assurance-vie-retraite">l'assurance-vie pour la retraite</a>{" "}
            reviennent sur cette organisation en deux poches.
          </p>

          <h2 id="ajustes">Pourquoi ajuster ses retraits plutôt que les figer ?</h2>
          <p>
            La règle des {R.tauxRegle4Pct} % applique le même retrait quoi qu'il arrive. Beaucoup
            de retraités peuvent pourtant faire varier leurs dépenses : retirer un peu moins l'année
            qui suit une forte baisse, sauter une revalorisation, puis reprendre quand les marchés
            remontent. Ces « retraits ajustés » réduisent le risque de séquence. En échange, le
            revenu est moins prévisible.
          </p>
          <p>
            Dans la séquence défavorable de l'exemple, supposons que le retrait soit réduit de{" "}
            {REDUCTION_AJUSTEMENT} % (soit {euros(retraitReduit)} au lieu de {euros(W)}) l'année qui
            suit une année négative. Le capital final passe de {euros(dernier(evolDefavorable))} à{" "}
            {euros(dernier(evolDefavorableAjustee))}, soit {euros(gainAjustement)} de plus. L'effet
            reste limité sur cet exemple, mais il s'amplifie quand la période difficile se
            prolonge. Se priver de {REDUCTION_AJUSTEMENT} % pendant un an est plus facile quand la
            pension paie déjà les dépenses contraintes.
          </p>

          <h2 id="programmes">Comment mettre en place des retraits réguliers ?</h2>
          <p>
            Sur une assurance-vie, demandez des{" "}
            <a href="/guide/rachats-programmes-assurance-vie-retraite">rachats programmés</a> : le
            contrat verse automatiquement un montant à la fréquence choisie, pendant que sa valeur
            continue de varier avec les supports. Chaque retrait contient une part de capital et une
            part de gains, et seule la seconde est imposée. Le calcul figure dans notre page sur{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">
              l'imposition du rachat partiel
            </a>
            .
          </p>
          <p>
            Le PER et le PEA suivent d'autres règles : voyez{" "}
            <a href="/guide/fiscalite-sortie-per">la fiscalité de la sortie du PER</a> et{" "}
            <a href="/strategies/pea-retraite">le PEA pour la retraite</a>. Si vous préférez un
            revenu garanti à vie à un capital à gérer, lisez d'abord{" "}
            <a href="/guide/inconvenients-rente-viagere">les inconvénients de la rente viagère</a>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Combien puis-je retirer par mois avec 300 000 € ?</h3>
          <p>
            Entre {euros(retraitMensuel(R.tauxRetraitGrille[0]))} par mois, avec un taux de retrait
            de {pct(R.tauxRetraitGrille[0])}, et{" "}
            {euros(retraitMensuel(R.tauxRetraitGrille[R.tauxRetraitGrille.length - 1]))} avec un
            taux de {pct(R.tauxRetraitGrille[R.tauxRetraitGrille.length - 1])}. Plus le taux est
            élevé, plus le capital s'épuise vite. Votre âge et vos autres revenus indiquent de quel
            côté de la fourchette vous placer.
          </p>
          <h3>La règle des 4 % est-elle fiable en France ?</h3>
          <p>
            Elle n'a pas été établie sur des données françaises et ne constitue pas une garantie.
            Servez-vous-en pour situer un premier montant, puis corrigez-le selon la durée à
            couvrir, la répartition de vos placements et vos autres revenus.
          </p>
          <h3>Quel taux de retrait pour une retraite de 30 ans ?</h3>
          <p>
            Les études à l'origine de la règle des {R.tauxRegle4Pct} % portent justement sur{" "}
            {R.horizonRegleAnnees} ans. Le taux soutenable varie selon la période étudiée et la
            répartition des placements. Plus la durée à couvrir est longue, plus le taux prudent est
            bas.
          </p>
          <h3>Qu'est-ce que le risque de séquence ?</h3>
          <p>
            C'est le risque que les mauvais rendements arrivent au début des retraits. Quand on
            retire régulièrement de l'argent, les mêmes rendements dans un ordre différent ne
            laissent pas le même capital final.
          </p>
          <h3>Faut-il garder une partie en fonds euros à la retraite ?</h3>
          <p>
            C'est utile si le reste est investi en actions : la réserve peut financer les retraits
            quelques années et éviter de vendre des supports risqués après une baisse. Plus elle est
            grosse, plus elle réduit le rendement potentiel de l'ensemble.
          </p>
          <h3>Un retrait indexé sur l'inflation est-il préférable à un retrait fixe ?</h3>
          <p>
            Un montant indexé protège le pouvoir d'achat, mais consomme le capital plus vite, comme
            le montre la grille. Un montant fixe fait durer le capital plus longtemps, mais il
            achète un peu moins chaque année.
          </p>
          <h3>Mon capital peut-il être épuisé avant la fin de ma retraite ?</h3>
          <p>
            Oui, notamment si le taux de retrait est élevé, si les marchés baissent au début de la
            période ou si vous vivez plus longtemps que la moyenne. Pour limiter ce risque, vous
            pouvez retirer moins, ajuster vos retraits après une baisse ou convertir une partie du
            capital en rente.
          </p>
          <h3>Vaut-il mieux une rente viagère ou des retraits ?</h3>
          <p>
            La rente est versée jusqu'au décès, mais elle immobilise le capital. Avec des retraits,
            vous gardez la main sur l'argent, et le risque d'en manquer. Notre{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">comparaison détaillée</a> aide à
            choisir.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Partez de la règle des {R.tauxRegle4Pct} % pour avoir un premier chiffre, puis
            choisissez un taux prudent, gardez une réserve pour ne pas vendre au plus bas et
            acceptez de retirer un peu moins après une baisse. Le montage que nous évitons est un
            retrait élevé, jamais révisé, sur un capital entièrement exposé aux marchés : une seule
            mauvaise période au départ peut suffire à le compromettre.
          </p>
          <p>
            Vous pouvez refaire les calculs avec vos montants dans notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>, ou les reprendre avec nous
            lors du <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>, en tenant
            compte de vos autres revenus et de votre patrimoine.
          </p>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources et références consultées en {R.maj} :</p>
          <ul>
            {sources.map((src) => (
              <li key={src.label}>
                {src.url ? (
                  <a href={src.url} target="_blank" rel="noopener noreferrer">
                    {src.label}
                  </a>
                ) : (
                  src.label
                )}
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les exemples
              reposent sur les hypothèses affichées (capital, rendements, retraits), avant impôt.
              Les rendements passés ne préjugent pas des rendements futurs, et les supports en
              unités de compte présentent un risque de perte en capital. Avant de décider, faites
              vérifier votre cas par un professionnel.
            </p>
          </div>
          <p>
            À lire aussi : nos guides sur la <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, et ceux écrits pour les <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Calculez vos retraits avant de commencer à puiser dans le capital" />
    </>
  );
}
