import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FISCALITE, HYPOTHESES_MAJ, euros, pct } from "../components/hypotheses.js";

// ------------------------------------------------------------------
// Scénario chiffré de la section 3 — exemple pédagogique ORIGINAL,
// hypothèses explicites et arrondies, calculé ici (pas de valeur en
// dur ailleurs que ces constantes). Prorata gains/versements supposé
// constant sur les retraits et capital non réinvesti pendant la
// phase de décaissement : deux simplifications volontaires, non
// réalistes en toutes circonstances, assumées comme telles.
// ------------------------------------------------------------------
const SCENARIO = (() => {
  // Phase 1 — PEA, ouvert depuis plus de 5 ans (retraits exonérés d'IR).
  const peaTotal = 96000;
  const peaGainShare = 0.5; // 48 000 € de versements, 48 000 € de plus-values
  const psPea = FISCALITE.prelevementsSociaux.pea / 100;
  const retraitPea = 24000; // rythme de vie visé, années 1 à 4
  const gainsPea = retraitPea * peaGainShare;
  const psPeaMontant = gainsPea * psPea;
  const netPea = retraitPea - psPeaMontant;
  const dureePea = peaTotal / retraitPea; // exactement 4 ans avec ces hypothèses

  // Phase 2 — assurance-vie, contrat de plus de 8 ans.
  const avGainShare = 0.46; // contrat plus ancien et plus performant : 46 % de plus-values
  const psAv = FISCALITE.prelevementsSociaux.assuranceVie / 100;
  const abattementCouple = FISCALITE.avAbattementAnnuelCouple;
  // Retrait plafonné pour que la quote-part de gains colle exactement à l'abattement.
  const retraitAvOptimal = Math.round(abattementCouple / avGainShare);
  const gainsAvOptimal = retraitAvOptimal * avGainShare;
  const psAvOptimal = gainsAvOptimal * psAv;
  const netAvOptimal = retraitAvOptimal - psAvOptimal;

  // Contre-exemple : le couple garde par habitude le rythme de 24 000 € au lieu
  // de le réduire, et dépasse l'abattement.
  const retraitAvHabitude = 24000;
  const gainsAvHabitude = retraitAvHabitude * avGainShare;
  const excedent = gainsAvHabitude - abattementCouple;
  const tauxReduitAv = FISCALITE.avTauxReduitApres8Ans / 100;
  const irExcedent = excedent * tauxReduitAv;
  const psAvHabitude = gainsAvHabitude * psAv;
  const netAvHabitude = retraitAvHabitude - psAvHabitude - irExcedent;

  return {
    peaTotal,
    peaVersements: peaTotal * (1 - peaGainShare),
    peaGains: peaTotal * peaGainShare,
    retraitPea,
    gainsPea,
    psPeaMontant,
    netPea,
    dureePea,
    psPeaTotal4ans: psPeaMontant * dureePea,
    netPeaTotal4ans: netPea * dureePea,
    avGainSharePct: avGainShare * 100,
    abattementCouple,
    retraitAvOptimal,
    gainsAvOptimal,
    psAvOptimal,
    netAvOptimal,
    retraitAvHabitude,
    gainsAvHabitude,
    excedent,
    irExcedent,
    psAvHabitude,
    netAvHabitude,
  };
})();

export default function GuideOrdreDecaissement() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">À la retraite</span>
          <h1>L'ordre de décaissement à la retraite : PEA, assurance-vie ou PER en premier ?</h1>
          <p className="sub">
            L'ordre dans lequel vous videz vos comptes change l'impôt que vous payez chaque année et ce que
            vos héritiers recevront. On y réfléchit pourtant beaucoup moins qu'à la façon d'épargner.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> à situation équivalente, l'ordre dans lequel vous retirez votre
              argent pèse autant que la façon dont vous l'avez épargné. L'ordre qui revient le plus
              souvent est le suivant : puiser d'abord dans le <strong>PEA</strong> (qui ne procure aucun avantage successoral et se clôture
              de toute façon au décès), puis dans l'<strong>assurance-vie</strong> en étalant les
              rachats pour profiter chaque année de l'abattement, et garder le <strong>PER</strong>{" "}
              pour la fin, car sa fiscalité de sortie ne s'améliore pas avec le temps mais disparaît
              s'il est transmis avant liquidation. Cet ordre peut s'inverser si vous
              voulez surtout transmettre, ou si votre tranche d'imposition est basse : voyez{" "}
              <a href="#limites">les cas où cet ordre change</a>.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#pourquoi">Pourquoi l'ordre de retrait compte</a></li>
              <li><a href="#principe">L'ordre habituel : PEA, puis assurance-vie, puis PER</a></li>
              <li><a href="#scenario">Dans quel ordre retirer son épargne à la retraite ? Un scénario chiffré sur cinq ans</a></li>
              <li><a href="#erreurs">Deux erreurs fréquentes</a></li>
              <li><a href="#limites">Quand cet ordre change</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
            </ol>
          </div>

          <h2 id="pourquoi">PEA, assurance-vie, PER : pourquoi l'ordre de retrait compte</h2>
          <p>
            Imaginez deux couples qui arrivent à la retraite avec exactement le même patrimoine : un PEA
            (plan d'épargne en actions), une assurance-vie de plus de huit ans et un PER (plan d'épargne
            retraite). Le premier puise d'abord dans son PER « parce que c'est celui qui a le plus gros
            solde ». Le second commence par son PEA, passe ensuite à l'assurance-vie, et garde son PER
            pour la fin. Sur quinze ou vingt ans de retraite, ils ne paieront pas le même impôt et ne
            transmettront pas la même chose à leurs enfants, alors qu'ils avaient épargné la même somme.
          </p>
          <p>
            Chaque placement a sa fiscalité au retrait et son sort au décès. Commencer par le mauvais peut,
            selon les cas, générer un impôt superflu sur l'ensemble de la retraite (de l'ordre de
            quelques milliers d'euros dans certains profils, estimation indicative à {HYPOTHESES_MAJ}, à
            calculer au cas par cas). Cela peut aussi réduire ce qu'il restera à transmettre. Le couple
            n'y verra rien, puisqu'il aura dépensé la même somme chaque année. C'est pourquoi un
            principe général ne suffit pas : il faut faire le calcul, comme dans l'exemple plus bas.
          </p>

          <h2 id="principe">L'ordre habituel : PEA, puis assurance-vie, puis PER</h2>
          <p>
            Quand on dispose des trois au même moment, cet ordre est souvent le bon point de départ, pour
            une raison propre à chaque placement. Notre page{" "}
            <a href="/strategies/decumulation">décumulation</a> l'explique plus longuement ; en voici ce
            qu'il faut pour suivre l'exemple chiffré.
          </p>
          <p>
            Le <strong>PEA</strong> se clôture obligatoirement au décès de son titulaire, sans abattement successoral particulier (
            <a href="/strategies/pea-retraite">détail sur notre page dédiée</a>) : il vaut donc mieux
            le vider soi-même, tant qu'il est exonéré d'impôt sur le revenu passé{" "}
            {FISCALITE.peaExonerationIRApres} ans. L'<strong>assurance-vie</strong> fonctionne autrement : chaque année civile ouvre un nouveau droit à abattement sur la part de gains
            rachetée ({euros(FISCALITE.avAbattementAnnuelSeul)} seul, {euros(FISCALITE.avAbattementAnnuelCouple)}{" "}
            en couple, barème {HYPOTHESES_MAJ}). Ce droit se perd s'il n'est pas utilisé, d'où l'intérêt de
            rachats réguliers plutôt que d'un seul gros retrait.
          </p>
          <p>
            La sortie du <strong>PER</strong> est imposée au barème à 65 ans comme à 85 : attendre
            n'allège pas l'impôt. En revanche, si le contrat est transmis avant liquidation, cette
            fiscalité de sortie disparaît et laisse place aux avantages successoraux propres au PER
            (<a href="/strategies/per">détail ici</a>). Repousser le PER ne coûte donc rien et peut
            rapporter beaucoup au moment de la transmission.
          </p>
          <div className="note">
            Cet ordre est un point de départ. Nous le chiffrons sur cinq ans, puis nous passons en revue
            les cas où il ne tient plus.
          </div>

          <h2 id="scenario">Dans quel ordre retirer son épargne à la retraite ? Un scénario chiffré sur cinq ans</h2>
          <p>
            En règle générale, on retire d'abord ce qui ne se transmet pas et se fiscalise peu (le PEA),
            puis on étale les rachats d'assurance-vie sous l'abattement annuel, et on garde le PER en
            dernier. Le calcul ci-dessous montre ce que cela donne avec des hypothèses simplifiées.
          </p>
          <div className="note">
            <strong>Exemple fictif.</strong> Ce couple n'existe pas et n'est pas un client. Les montants
            sont ronds pour que le mécanisme fiscal reste facile à suivre.
          </div>
          <p>
            Prenons un couple de retraités dont les pensions couvrent déjà l'essentiel des dépenses. Il
            souhaite un complément régulier pour financer voyages et loisirs pendant les premières
            années de sa retraite : {euros(SCENARIO.retraitPea)} bruts par an. Il détient un PEA ouvert
            depuis plus de {FISCALITE.peaExonerationIRApres} ans et un contrat d'assurance-vie de plus
            de huit ans.
          </p>

          <h3>Années 1 à 4 : puiser dans le PEA</h3>
          <p>
            Le PEA vaut {euros(SCENARIO.peaTotal)}, composé pour moitié de versements (
            {euros(SCENARIO.peaVersements)}, jamais imposés au retrait) et pour moitié de
            plus-values ({euros(SCENARIO.peaGains)}). Pour garder un calcul lisible, nous supposons que cette
            proportion reste constante à chaque retrait et que le capital restant n'est pas réinvesti
            pendant la phase de retraits. Dans la réalité, ces deux hypothèses se vérifient rarement à
            l'identique.
          </p>
          <p>
            Le couple retire {euros(SCENARIO.retraitPea)} bruts chaque année. Le plan ayant plus de
            {" "}{FISCALITE.peaExonerationIRApres} ans, aucun impôt sur le revenu n'est dû : seuls les
            prélèvements sociaux ({pct(FISCALITE.prelevementsSociaux.pea)} depuis la LFSS 2026)
            s'appliquent, et seulement sur la quote-part de plus-value comprise dans le retrait,
            soit {euros(SCENARIO.gainsPea)} par an. Le calcul :
          </p>
          <ul>
            <li>plus-value incluse dans le retrait : {euros(SCENARIO.gainsPea)} ;</li>
            <li>
              prélèvements sociaux dus : {euros(SCENARIO.gainsPea)} ×{" "}
              {pct(FISCALITE.prelevementsSociaux.pea)} = {euros(SCENARIO.psPeaMontant)} ;
            </li>
            <li>
              net perçu par le couple : {euros(SCENARIO.retraitPea)} − {euros(SCENARIO.psPeaMontant)}{" "}
              = {euros(SCENARIO.netPea)} par an.
            </li>
          </ul>
          <p>
            À ce rythme, le PEA est intégralement consommé au bout de {SCENARIO.dureePea} ans :{" "}
            {euros(SCENARIO.peaTotal)} ÷ {euros(SCENARIO.retraitPea)} = {SCENARIO.dureePea} (un chiffre
            rond parce que l'exemple est construit pour). Sur ces
            quatre années, le couple aura perçu {euros(SCENARIO.netPeaTotal4ans)} nets au total, pour{" "}
            {euros(SCENARIO.psPeaTotal4ans)} de prélèvements sociaux cumulés et aucun impôt sur le
            revenu.
          </p>

          <h3>Année 5 et suivantes : basculer sur l'assurance-vie, en étalant les rachats</h3>
          <p>
            Le PEA épuisé, le couple bascule sur son contrat d'assurance-vie, plus ancien et mieux
            valorisé, composé à {pct(SCENARIO.avGainSharePct)} de plus-values (contre 50 % pour le
            PEA de l'exemple ; en pratique, les proportions diffèrent presque toujours d'un contrat à
            l'autre). L'abattement annuel du couple est de {euros(SCENARIO.abattementCouple)} sur la
            part de gains des rachats.
          </p>
          <p>
            Pour rester entièrement sous cet abattement, et donc ne payer aucun impôt sur le revenu, le couple ajuste son rythme de retrait : il passe de {euros(SCENARIO.retraitPea)} (le
            rythme de la phase PEA) à {euros(SCENARIO.retraitAvOptimal)} bruts par an. Le calcul :
          </p>
          <ul>
            <li>
              plus-value incluse dans un retrait de {euros(SCENARIO.retraitAvOptimal)} :{" "}
              {euros(SCENARIO.retraitAvOptimal)} × {pct(SCENARIO.avGainSharePct)} ={" "}
              {euros(SCENARIO.gainsAvOptimal)}, soit exactement l'abattement disponible ;
            </li>
            <li>impôt sur le revenu dû : 0 €, la totalité de la plus-value étant absorbée par l'abattement ;</li>
            <li>
              prélèvements sociaux dus (l'abattement ne joue que sur l'impôt sur le revenu, jamais
              sur les prélèvements sociaux) : {euros(SCENARIO.gainsAvOptimal)} ×{" "}
              {pct(FISCALITE.prelevementsSociaux.assuranceVie)} = {euros(SCENARIO.psAvOptimal)} ;
            </li>
            <li>
              net perçu : {euros(SCENARIO.retraitAvOptimal)} − {euros(SCENARIO.psAvOptimal)} ={" "}
              {euros(SCENARIO.netAvOptimal)} par an.
            </li>
          </ul>
          <p>
            L'abattement se reconstitue au 1er janvier : le couple peut de nouveau racheter{" "}
            {euros(SCENARIO.retraitAvOptimal)} l'année suivante sans payer d'impôt sur le revenu, et
            ainsi de suite. « Étaler ses rachats », c'est cela : ajuster chaque année le montant retiré
            à la part de gains du contrat. Le calcul de cette part de gains, et de l'impôt qui en découle avant et après 8 ans, est détaillé
            dans{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">
              notre guide sur l'imposition d'un rachat partiel d'assurance-vie
            </a>
            .
          </p>
          <div className="note">
            <strong>Sans cet ajustement.</strong> Si le couple avait gardé, par habitude, son rythme de {euros(SCENARIO.retraitAvHabitude)} de la phase PEA, la plus-value incluse
            aurait atteint {euros(SCENARIO.gainsAvHabitude)}, soit {euros(SCENARIO.excedent)}{" "}
            au-dessus de l'abattement de {euros(SCENARIO.abattementCouple)}. Cet excédent aurait été
            imposé au taux réduit de {pct(FISCALITE.avTauxReduitApres8Ans)} applicable aux contrats
            de plus de huit ans (versements inférieurs à 150 000 €), soit {euros(SCENARIO.irExcedent)}{" "}
            d'impôt sur le revenu. La somme est limitée dans cet exemple, mais elle était évitable.
          </div>
          <p>
            L'exemple s'arrête là : deux placements, une part de gains constante, aucune revalorisation du
            capital pendant les retraits. Avec vos propres contrats, le mécanisme reste le même mais les
            montants changent. Notre page <a href="/strategies/assurance-vie-retraite">assurance-vie et retraite</a>{" "}
            revient sur les rachats étalés, et notre page{" "}
            <a href="/strategies/decumulation">décumulation</a> présente les autres façons de tirer un
            revenu de son capital, dont la rente viagère et des retraits programmés (
            <a href="/guide/rente-viagere-ou-retraits-programmes">comment choisir entre les deux</a>).
          </p>

          <h2 id="erreurs">Deux erreurs fréquentes</h2>
          <p>
            Toutes deux reviennent à prendre l'ordre habituel à l'envers.
          </p>
          <p>
            <strong>Consommer le PER en premier.</strong> C'est l'erreur la plus coûteuse, et elle passe
            inaperçue. On puise dans le PER parce qu'il affiche le solde le plus élevé, ou parce qu'on
            veut « s'en débarrasser ». On sacrifie alors son principal atout, la transmission : un PER
            assurantiel non liquidé au décès transmet ses avantages successoraux intacts, un PER déjà
            vidé n'en transmet plus aucun. Commencer par lui peut se justifier pour un besoin de
            trésorerie ponctuel, ou une année où votre TMI (tranche marginale d'imposition : le taux qui
            frappe vos derniers euros de revenu) est exceptionnellement basse. En dehors de ces cas,
            gardez-le pour la fin.
          </p>
          <p>
            <strong>Laisser le PEA intact jusqu'au décès.</strong> C'est l'erreur inverse, fréquente chez
            les épargnants habitués à ne jamais y toucher par prudence. Le PEA se clôture de toute façon
            au décès de son titulaire, sans abattement particulier sur les plus-values. Le garder
            jusqu'au bout ne lui ajoute aucun avantage successoral, et prive le couple d'un argent peu
            imposé pour ses dépenses courantes. Les héritiers, eux, reçoivent le plus souvent un impôt
            latent avec les titres.
          </p>

          <h2 id="limites">Quand cet ordre change</h2>
          <p>
            Trois situations peuvent modifier cet ordre, voire l'inverser. Vérifiez si l'une d'elles est la
            vôtre avant de programmer vos retraits.
          </p>
          <ul>
            <li>
              <strong>Vous voulez surtout transmettre.</strong> Gardez alors les contrats les plus
              avantageux au décès (assurance-vie, PER assurantiel) et dépensez en priorité ce qui
              rapporterait le moins à vos héritiers.
            </li>
            <li>
              <strong>Votre impôt sort de l'ordinaire.</strong> Une TMI durablement basse ou des revenus
              exceptionnels une année donnée peuvent justifier de sortir du PER plus tôt, ou de retarder
              l'usage de l'assurance-vie.
            </li>
            <li>
              <strong>Vous avez soudain besoin d'une grosse somme.</strong> Travaux, accident de la vie,
              soutien à un enfant : prenez l'argent là où il est le plus disponible, quel que soit
              l'ordre prévu.
            </li>
          </ul>
          <div className="note">
            <p>
              L'ordre présenté ici est à vérifier avec vos propres contrats avant de l'appliquer. Cette
              analyse est générale et
              ne constitue pas un conseil en investissement personnalisé. Les montants et taux cités
              sont les barèmes en vigueur en {HYPOTHESES_MAJ}, susceptibles d'évoluer à chaque loi de
              finances ; le scénario chiffré est un exemple pédagogique à hypothèses simplifiées, non
              une projection ou une promesse de résultat.
            </p>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Que faire si je n'ai pas de PEA ?</h3>
          <p>
            Commencez directement par l'assurance-vie, en étalant les rachats sous l'abattement annuel, puis
            gardez le PER pour la fin. Le raisonnement reste le même : on finit par le contrat qu'il
            serait le plus dommage de vider trop tôt. Il y a seulement une étape de moins.
          </p>
          <h3>Cet ordre change-t-il si je suis marié sous le régime de la communauté ?</h3>
          <p>
            Le régime matrimonial influence surtout ce qui se passe au décès d'un des deux époux
            (liquidation de la communauté, part revenant au conjoint survivant) plutôt que l'ordre de
            décaissement du vivant du couple. En revanche, il peut modifier l'intérêt de préserver
            tel ou tel contrat pour la transmission : un couple marié sous la communauté
            universelle avec clause d'attribution intégrale, par exemple, a des enjeux successoraux
            différents d'un couple séparé de biens. Faites vérifier ce point par un professionnel avant de fixer votre
            ordre de retrait.
          </p>
          <h3>Faut-il tout retirer d'une enveloppe avant de passer à la suivante ?</h3>
          <p>
            Non. L'ordre indique une priorité, et vous n'avez pas à épuiser un compte au centime près avant
            de toucher au suivant. Vous pouvez par exemple commencer de petits rachats sur
            l'assurance-vie un peu avant la fin du PEA, pour lisser la transition ou profiter d'une année
            où l'abattement serait autrement perdu.
          </p>
          <h3>Que se passe-t-il si je retire plus que prévu une année, par exemple pour un imprévu ?</h3>
          <p>
            Rien d'irréversible. Un retrait exceptionnel plus élevé une année donnée peut faire dépasser l'abattement disponible sur l'assurance-vie cette année-là, avec un impôt
            correspondant sur le seul excédent (voir le calcul détaillé plus haut), ou consommer plus
            vite le PEA. L'année suivante, vous reprenez le rythme prévu.
          </p>
          <h3>L'ordre est-il le même pour un célibataire et pour un couple ?</h3>
          <p>
            Oui, l'ordre est le même. Seuls les montants d'abattement diffèrent : l'abattement
            annuel sur les gains d'assurance-vie est de {euros(FISCALITE.avAbattementAnnuelSeul)} pour
            une personne seule contre {euros(FISCALITE.avAbattementAnnuelCouple)} pour un couple
            soumis à imposition commune (barèmes {HYPOTHESES_MAJ}). Un célibataire doit donc
            généralement ajuster ses rachats à un montant plus faible pour rester sous l'abattement.
          </p>
          <h3>Le PER doit-il vraiment être consommé en dernier dans tous les cas ?</h3>
          <p>
            Le plus souvent, mais pas toujours. Une TMI durablement basse à la retraite, ou un besoin de
            trésorerie ponctuel sans autre solution disponible, peuvent justifier d'y puiser plus tôt :
            voyez plus haut les situations où cet ordre change.
          </p>
          <h3>Cette hiérarchie s'applique-t-elle aussi à l'immobilier locatif ou aux SCPI ?</h3>
          <p>
            Non. Ce guide ne traite que des trois placements financiers les plus courants à la retraite (PEA,
            assurance-vie, PER). Les revenus fonciers ou de SCPI obéissent à une fiscalité différente
            (revenus fonciers, ou régime des BIC pour le LMNP) et ne suivent pas la même logique de
            rachat par abattement. Il faut les étudier à part.
          </p>

          <h3>Les marchés peuvent-ils perturber cet ordre de retrait ?</h3>
          <p>
            Oui. Le PEA et les unités de compte de l'assurance-vie fluctuent et peuvent perdre de
            la valeur, y compris en capital. Retirer pendant une baisse prolongée fige des pertes ;
            c'est le « risque de séquence ». Garder une réserve de liquidités pour quelques années
            de dépenses limite ce risque, sans le supprimer.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <p>
            Pour estimer le revenu complémentaire à viser, le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a> donne un premier chiffre à partir
            d'hypothèses affichées. Nos autres guides sur la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> traitent des années
            d'épargne, et le <a href="/bilan-retraite">bilan retraite</a> permet d'étudier votre ordre de retrait personnel. Selon votre statut, consultez
            l'<a href="/salaries">espace salariés</a>, l'<a href="/independants">espace
            indépendants</a> ou l'<a href="/professions-liberales">espace professions
            libérales</a>.
          </p>

          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <CtaBanner
        title="Dans quel ordre décaisser votre propre épargne ?"
        button="Bilan retraite gratuit (15 min)"
      />
    </>
  );
}
