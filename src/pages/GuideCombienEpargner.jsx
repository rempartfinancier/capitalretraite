import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  DECUMULATION,
  EPARGNE_RETRAITE_EXEMPLES,
  ENRICH_EPPEA_EPARGNE,
  ILLUSTRATIF,
  SIMU_DEFAUTS,
  euros,
  pct,
} from "../components/hypotheses.js";

// Bornes du multiple « capital cible / revenu annuel à financer », dérivées
// du taux de conversion en rente viagère à 65 ans (voir hypotheses.js) :
// multiple = 100 / taux de conversion. Bornes arrondies pour un repère lisible.
const multipleBas = Math.round(100 / DECUMULATION.tauxConversionRente65.max);
const multipleHaut = Math.round(100 / DECUMULATION.tauxConversionRente65.min);

// Exemple illustratif fil rouge (purement pédagogique, cf. règle du site).
const revenuCibleMensuelExemple = 4000;
const pensionsEstimeesMensuelExemple = 2800;
const lacuneMensuelleExemple = revenuCibleMensuelExemple - pensionsEstimeesMensuelExemple;
const lacuneAnnuelleExemple = lacuneMensuelleExemple * 12;
const capitalBasExemple = lacuneAnnuelleExemple * multipleBas;
const capitalHautExemple = lacuneAnnuelleExemple * multipleHaut;

// ------------------------------------------------------------------
// Calculs des nouvelles sections — tout vient de hypotheses.js.
// Tous les montants sont exprimés en euros d'aujourd'hui : versements
// et capitaux sont raisonnés en termes réels (rendement net déflaté de
// l'inflation). Illustrations pédagogiques, jamais des projections.
// ------------------------------------------------------------------
const EX = EPARGNE_RETRAITE_EXEMPLES;
const EP = ENRICH_EPPEA_EPARGNE;
const tauxReel = (rNetPct) => (1 + rNetPct / 100) / (1 + EX.inflationAnnuelle / 100) - 1;
const facteurRente = (i, n) => (i === 0 ? n : (1 - Math.pow(1 + i, -n)) / i);
// Capital (à l'âge de départ) finançant un complément mensuel indexé sur la durée de retraite retenue.
const capitalPourComplement = (complementMensuel) =>
  complementMensuel * 12 * facteurRente(tauxReel(EX.rendementDecaissementNet), EX.dureeRetraiteAnnees);
// Versement mensuel constant (versements en fin de mois, même convention que le guide
// « combien épargner par mois selon l'âge ») pour atteindre un capital en euros constants.
const versementPourCapital = (capital, annees, rNetPct) => {
  const m = Math.pow(1 + tauxReel(rNetPct), 1 / 12) - 1;
  const n = annees * 12;
  if (Math.abs(m) < 1e-9) return capital / n; // rendement réel nul
  return capital / ((Math.pow(1 + m, n) - 1) / m);
};
const rendementCentral = EX.rendementsEpargneNets[Math.floor(EX.rendementsEpargneNets.length / 2)];
const rendementBas = EX.rendementsEpargneNets[0];
const rendementHaut = EX.rendementsEpargneNets[EX.rendementsEpargneNets.length - 1];
const complementReference = EX.complementsMensuelsCibles[1];
const grilleAges = EX.agesActuels.map((age) => {
  const annees = EX.ageDepart - age;
  const parComplement = EX.complementsMensuelsCibles.map((c) => ({
    complement: c,
    central: versementPourCapital(capitalPourComplement(c), annees, rendementCentral),
    bas: versementPourCapital(capitalPourComplement(c), annees, rendementBas),
    haut: versementPourCapital(capitalPourComplement(c), annees, rendementHaut),
  }));
  return { age, annees, parComplement };
});
const partRevenu = (v) => Math.round((v / EP.revenuNetMensuelIllustratif) * 100);

// Grille capital -> complément mensuel (trois lectures du même capital).
const grilleCapital = EX.capitauxCiblesGrille.map((capital) => ({
  capital,
  regle4: (capital * EX.regleRetraitAnnuel) / 100 / 12,
  duree: capital / 12 / facteurRente(tauxReel(EX.rendementDecaissementNet), EX.dureeRetraiteAnnees),
  renteBas: (capital * DECUMULATION.tauxConversionRente65.min) / 100 / 12,
  renteHaut: (capital * DECUMULATION.tauxConversionRente65.max) / 100 / 12,
}));

// Effet des frais et de l'inflation sur l'horizon retenu.
const HORIZON = EP.horizonFraisAnnees;
const capitalise = (versement, annees, tauxPct) => {
  const i = Math.pow(1 + tauxPct / 100, 1 / 12) - 1;
  const n = annees * 12;
  return versement * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
};
const FI = (() => {
  const versement = SIMU_DEFAUTS.versementMensuel;
  const brut = SIMU_DEFAUTS.rendementAnnuel;
  const deflateur = Math.pow(1 + EX.inflationAnnuelle / 100, HORIZON);
  const arrondi = (n) => Math.round(n / 100) * 100;
  const calc = (frais) => {
    const nominal = capitalise(versement, HORIZON, brut - frais);
    return { frais, net: brut - frais, nominal: arrondi(nominal), reel: arrondi(nominal / deflateur) };
  };
  const etf = calc(ILLUSTRATIF.fraisSupportEtf);
  const maison = calc(ILLUSTRATIF.fraisSupportMaison);
  return {
    versement,
    brut,
    verse: versement * HORIZON * 12,
    etf,
    maison,
    ecartReel: etf.reel - maison.reel,
    deflateur,
    complementNominal: Math.round(complementReference * deflateur),
    pouvoirAchatPct: Math.round(100 / deflateur),
  };
})();

export default function GuideCombienEpargner() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide · Mis à jour {EX.maj}</span>
          <h1>Combien épargner pour sa retraite ? Par mois, selon l'âge et le revenu</h1>
          <p className="sub">
            L'effort mensuel dépend du complément de revenu que vous visez
            et du temps qu'il vous reste. Dans nos exemples, obtenir {euros(complementReference)} de plus
            par mois à {EX.ageDepart} ans demande de l'ordre de {euros(grilleAges[0].parComplement[1].central)}{" "}
            par mois à {grilleAges[0].age} ans, mais {euros(grilleAges[2].parComplement[1].central)} à{" "}
            {grilleAges[2].age} ans.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> fixez le revenu que vous voulez à la retraite, retirez vos
              pensions estimées, puis calculez le capital qui financera la différence. S'il vous manque{" "}
              {euros(lacuneMensuelleExemple)} par mois, il faut constituer
              entre {euros(capitalBasExemple)} et{" "}
              {euros(capitalHautExemple)} environ. Le versement mensuel dépend ensuite
              presque entièrement de ce que vous avez déjà mis de côté et du temps restant
              avant le départ.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#chiffre-magique">Pourquoi le montant varie d'une personne à l'autre</a></li>
              <li><a href="#methode">Faire le calcul en trois questions</a></li>
              <li><a href="#par-mois">Combien épargner chaque mois ?</a></li>
              <li><a href="#regle-age">Combien épargner par mois selon l'âge et la part du revenu ?</a></li>
              <li><a href="#capital-complement">Quel complément mensuel pour quel capital ?</a></li>
              <li><a href="#frais-inflation">Frais et inflation : que deviennent {euros(FI.versement)} par mois sur {HORIZON} ans ?</a></li>
              <li><a href="#ou-placer">Où placer cette épargne : PER, assurance-vie ou PEA ?</a></li>
              <li><a href="#erreurs">Les erreurs qui faussent tous les calculs</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
            </ol>
          </div>

          <h2 id="chiffre-magique">Pourquoi le montant varie d'une personne à l'autre</h2>
          <p>
            Méfiez-vous des articles qui annoncent « il vous faut X euros pour votre retraite ». Le
            montant dépend du niveau de vie que vous visez, de votre âge de départ, de vos pensions
            et de la durée à financer. Être propriétaire ou locataire à la retraite change aussi
            beaucoup le résultat. À salaire égal, deux voisins de palier peuvent avoir besoin de
            capitaux du simple au triple.
          </p>

          <h2>Le point de départ : le taux de remplacement</h2>
          <p>
            Le taux de remplacement est le rapport entre votre première pension et votre dernier
            revenu d'activité. Plus vos revenus sont élevés, plus ce taux diminue, car les régimes
            complémentaires couvrent proportionnellement moins bien les tranches hautes de salaire.
            Le calcul est détaillé, tranche par tranche, dans{" "}
            <a href="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">
              notre guide sur le calcul de la retraite Agirc-Arrco des cadres
            </a>
            .
            Un cadre supérieur du privé doit donc s'attendre à une baisse de revenus nettement
            plus marquée qu'un salarié au revenu médian. C'est cette baisse que votre
            épargne doit compenser.
          </p>
          <p>
            Commencez par récupérer votre estimation personnalisée sur
            info-retraite.fr (le simulateur officiel M@rel, alimenté par vos droits réels). Un calcul
            qui part d'une moyenne nationale ou d'un pourcentage au hasard ne vous apprendra rien
            sur votre pension.
          </p>

          <h2 id="methode">Faire le calcul en trois questions</h2>
          <h3>1. Quel revenu mensuel voulez-vous à la retraite ?</h3>
          <p>
            Partez de votre budget actuel, retirez ce qui disparaîtra (crédit immobilier soldé,
            enfants autonomes, charges professionnelles), ajoutez ce qui apparaîtra (santé,
            loisirs, éventuellement un loyer). On retient souvent, comme repère de départ, un
            revenu de 70 % à 90 % du revenu net actuel. Votre budget donnera un chiffre plus juste.
          </p>
          <h3>2. Combien vous manquera-t-il chaque mois ?</h3>
          <p>
            Retirez vos pensions estimées du revenu visé. Ce qui reste est la somme que votre capital
            devra financer. Si vous visez{" "}
            {euros(revenuCibleMensuelExemple)} par mois avec {euros(pensionsEstimeesMensuelExemple)}{" "}
            de pensions estimées, il manque {euros(lacuneMensuelleExemple)} par mois, soit{" "}
            {euros(lacuneAnnuelleExemple)} par an.
          </p>
          <h3>3. Quel capital faut-il pour financer ce manque ?</h3>
          <p>
            Pour financer un revenu annuel sur toute une retraite, nous retenons un capital
            de {multipleBas} à {multipleHaut} fois ce revenu. C'est notre repère, et non un standard
            de marché. Il découle d'un taux de conversion en rente
            viagère à 65 ans de l'ordre de {pct(DECUMULATION.tauxConversionRente65.min)} à{" "}
            {pct(DECUMULATION.tauxConversionRente65.max)} (rente annuelle = capital × taux). Les
            barèmes réels varient selon l'assureur, l'âge de départ, la part sécurisée du
            patrimoine et le rendement supposé. Dans notre exemple, un manque de{" "}
            {euros(lacuneAnnuelleExemple)} par an demanderait donc un capital de l'ordre de{" "}
            {euros(capitalBasExemple)} à {euros(capitalHautExemple)}.
          </p>

          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Étape</th>
                  <th>Dans notre exemple</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Revenu mensuel cible à la retraite</td>
                  <td>{euros(revenuCibleMensuelExemple)}</td>
                </tr>
                <tr>
                  <td>Pensions mensuelles estimées (régimes obligatoires)</td>
                  <td>{euros(pensionsEstimeesMensuelExemple)}</td>
                </tr>
                <tr>
                  <td>Manque mensuel à financer par le capital</td>
                  <td>{euros(lacuneMensuelleExemple)}</td>
                </tr>
                <tr>
                  <td>Manque annuel à financer</td>
                  <td>{euros(lacuneAnnuelleExemple)}</td>
                </tr>
                <tr>
                  <td>
                    Capital cible ({multipleBas} à {multipleHaut} fois le manque annuel)
                  </td>
                  <td>
                    {euros(capitalBasExemple)} à {euros(capitalHautExemple)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Refaites ce tableau avec vos propres chiffres : seules les deux premières lignes sont à
            remplir, les autres s'en déduisent.
          </p>

          <h2 id="par-mois">Combien épargner chaque mois ?</h2>
          <p>
            Tout dépend de ce que vous avez déjà et du temps restant. À 45 ans, avec 20 ans devant
            vous, l'effort mensuel est sans commune mesure avec celui qu'il faudrait fournir à 55 ans
            pour le même objectif. Les années comptent bien plus que la recherche de performance.
            Fixez donc l'objectif et le versement d'abord, et choisissez ensuite entre PER,
            assurance-vie et PEA.
          </p>

          <h2 id="regle-age">Combien épargner par mois selon l'âge et la part du revenu ?</h2>
          <p>
            Plus on démarre tard, plus la part du revenu à mettre de côté grimpe, et de plus en plus
            vite. Le tableau ci-dessous indique l'effort mensuel nécessaire pour financer un complément de
            revenu de {euros(EX.complementsMensuelsCibles[0])}, {euros(EX.complementsMensuelsCibles[1])}{" "}
            ou {euros(EX.complementsMensuelsCibles[2])} par mois pendant {EX.dureeRetraiteAnnees} ans
            de retraite à partir de {EX.ageDepart} ans, avec un rendement net de frais de{" "}
            {pct(rendementCentral)} par an. Les montants sont en euros d'aujourd'hui, donc inflation
            incluse ({pct(EX.inflationAnnuelle)} par an), et la part du revenu se rapporte à un
            revenu net de {euros(EP.revenuNetMensuelIllustratif)} par mois.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Âge de départ de l'épargne</th>
                  {EX.complementsMensuelsCibles.map((c) => (
                    <th key={c}>Complément visé : {euros(c)}/mois</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {grilleAges.map((g) => (
                  <tr key={g.age}>
                    <td>
                      {g.age} ans ({g.annees} ans d'épargne)
                    </td>
                    {g.parComplement.map((pc) => (
                      <td key={pc.complement}>
                        {euros(pc.central)}/mois, soit environ {partRevenu(pc.central)} % du revenu
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Le rendement change beaucoup le résultat. Pour un complément de{" "}
            {euros(complementReference)} par mois visé à partir de {grilleAges[1].age} ans, l'effort
            ressort à environ {euros(grilleAges[1].parComplement[1].haut)} par mois avec un
            rendement net hypothétique de {pct(rendementHaut)} et à environ{" "}
            {euros(grilleAges[1].parComplement[1].bas)} avec {pct(rendementBas)}. Aucun de ces rendements
            n'est garanti, et un marché actions peut baisser durablement. Vous pouvez changer les
            hypothèses et estimer votre pension avec notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Pour un détail par tranche
            d'âge, voyez le guide{" "}
            <a href="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age">
              combien épargner par mois pour la retraite selon son âge
            </a>
            .
          </p>

          <h2 id="capital-complement">Quel complément mensuel pour quel capital ?</h2>
          <p>
            On peut aussi partir du capital et chercher le revenu mensuel qu'il procure. Le tableau
            compare trois façons d'utiliser la même somme à l'âge de
            départ, avant impôt. La règle dite des {EX.regleRetraitAnnuel} % consiste à retirer la première
            année {pct(EX.regleRetraitAnnuel)} du capital (ordre de grandeur non garanti). La deuxième
            méthode étale des retraits indexés sur l'inflation sur {EX.dureeRetraiteAnnees} ans, avec un
            rendement net de {pct(EX.rendementDecaissementNet)} pendant les retraits. La troisième
            donne une rente viagère, non indexée, au taux de conversion indicatif de{" "}
            {pct(DECUMULATION.tauxConversionRente65.min)} à {pct(DECUMULATION.tauxConversionRente65.max)}.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Capital à l'âge de départ</th>
                  <th>Règle des {EX.regleRetraitAnnuel} %</th>
                  <th>Retraits indexés sur {EX.dureeRetraiteAnnees} ans</th>
                  <th>Rente viagère indicative</th>
                </tr>
              </thead>
              <tbody>
                {grilleCapital.map((g) => (
                  <tr key={g.capital}>
                    <td>{euros(g.capital)}</td>
                    <td>{euros(g.regle4)}/mois</td>
                    <td>{euros(g.duree)}/mois</td>
                    <td>
                      {euros(g.renteBas)} à {euros(g.renteHaut)}/mois
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Ces montants ne se comparent pas directement. La rente viagère dure toute la vie, mais elle
            n'est pas revalorisée. Les retraits indexés suivent les prix, mais s'arrêtent au bout de{" "}
            {EX.dureeRetraiteAnnees} ans alors que l'on peut vivre bien plus longtemps. L'impôt à la
            sortie, qui varie selon le placement, viendra en déduction dans les trois cas. Pour
            construire un objectif de capital complet, consultez notre guide{" "}
            <a href="/guide/capital-retraite-objectif-et-construction">
              capital retraite : objectif et construction
            </a>
            .
          </p>

          <h2 id="frais-inflation">Frais et inflation : que deviennent {euros(FI.versement)} par mois sur {HORIZON} ans ?</h2>
          <p>
            Les frais et l'inflation réduisent votre épargne chaque année, sans que cela se voie toujours. Prenons{" "}
            {euros(FI.versement)} par mois pendant {HORIZON} ans ({euros(FI.verse)} versés) avec un
            rendement brut hypothétique de {pct(FI.brut)} par an. Avec des frais annuels de{" "}
            {pct(FI.etf.frais)} (type fonds indiciel), le rendement net est de {pct(FI.etf.net)} et
            le capital atteint environ {euros(FI.etf.nominal)}. Avec {pct(FI.maison.frais)} de frais
            (type fonds « maison »), le rendement net tombe à {pct(FI.maison.net)} et le capital à
            environ {euros(FI.maison.nominal)}.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Scénario (même effort, même rendement brut)</th>
                  <th>Capital en euros courants</th>
                  <th>Capital en euros d'aujourd'hui ({pct(EX.inflationAnnuelle)} d'inflation)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais de {pct(FI.etf.frais)} par an</td>
                  <td>{euros(FI.etf.nominal)}</td>
                  <td>{euros(FI.etf.reel)}</td>
                </tr>
                <tr>
                  <td>Frais de {pct(FI.maison.frais)} par an</td>
                  <td>{euros(FI.maison.nominal)}</td>
                  <td>{euros(FI.maison.reel)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'écart dû aux frais atteint environ {euros(FI.ecartReel)} en euros d'aujourd'hui, pour
            exactement le même effort. L'inflation compte aussi : sur {HORIZON} ans, un complément de{" "}
            {euros(complementReference)} par mois d'aujourd'hui devra représenter environ{" "}
            {euros(FI.complementNominal)} par mois en euros courants pour conserver le même pouvoir
            d'achat ; sans revalorisation, {euros(complementReference)} ne vaudraient plus qu'environ{" "}
            {FI.pouvoirAchatPct} % de leur pouvoir d'achat actuel. Vos
            frais réels dépendent du contrat et des fonds choisis : relevez-les avant de refaire le calcul.
          </p>

          <h2 id="ou-placer">Où placer cette épargne : PER, assurance-vie ou PEA ?</h2>
          <p>
            Le PER réduit l'impôt à l'entrée, mais il bloque l'épargne jusqu'à la retraite et la sortie
            est imposée. L'assurance-vie laisse l'argent disponible et avantage la transmission. Le PEA est
            ouvert aux actions européennes, avec une fiscalité allégée après cinq ans. Votre tranche
            d'imposition et la date à laquelle vous aurez besoin de l'argent orientent le choix, et rien
            n'empêche d'en combiner plusieurs. Pour trancher, lisez{" "}
            <a href="/guide/meilleure-enveloppe-retraite">la meilleure enveloppe pour préparer sa retraite</a>,
            puis les comparatifs{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER</a>,{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a> et{" "}
            <a href="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</a>. Si vous
            choisissez des fonds, le guide{" "}
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a> détaille l'effet des frais.
            Pour chiffrer votre cas, utilisez le <a href="/simulateur-retraite">simulateur de retraite</a>{" "}
            ou demandez un <a href="/bilan-retraite">bilan retraite</a>.
          </p>

          <h2 id="erreurs">Les erreurs qui faussent tous les calculs</h2>
          <ul>
            <li>Ignorer l'inflation : un revenu cible défini en euros d'aujourd'hui doit être revalorisé sur la durée.</li>
            <li>Oublier la fiscalité de sortie : 300 000 € dans un PER et 300 000 € dans un PEA ne financent pas le même revenu net.</li>
            <li>Sous-estimer la durée : si votre plan s'arrête à 82 ans et que vous vivez jusqu'à 95, il manquera treize ans de revenus.</li>
            <li>Négliger les frais : un écart de frais annuels, composé sur {HORIZON} ans, pèse plusieurs milliers d'euros (voir le tableau ci-dessus).</li>
            <li>Compter sur un rendement garanti : un marché actions peut décevoir longtemps, y compris juste avant le départ.</li>
            <li>Attendre « d'avoir plus de revenus » pour commencer : retarder l'épargne coûte plus cher que de démarrer petit, comme le montre la progression du tableau selon l'âge.</li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Combien épargner par mois pour sa retraite à 30, 40 ou 50 ans ?</h3>
          <p>
            Avec nos hypothèses (complément de {euros(complementReference)} par mois,
            rendement net de {pct(rendementCentral)}), l'effort ressort à environ{" "}
            {euros(grilleAges[0].parComplement[1].central)} par mois à {grilleAges[0].age} ans,{" "}
            {euros(grilleAges[1].parComplement[1].central)} à {grilleAges[1].age} ans et{" "}
            {euros(grilleAges[2].parComplement[1].central)} à {grilleAges[2].age} ans. L'épargne que vous
            avez déjà et votre âge de départ changeront ces montants.
          </p>
          <h3>Quelle part de son revenu faut-il mettre de côté pour la retraite ?</h3>
          <p>
            Sur un revenu net de {euros(EP.revenuNetMensuelIllustratif)} par mois,
            l'effort représente environ {partRevenu(grilleAges[0].parComplement[1].central)} % à{" "}
            {grilleAges[0].age} ans et {partRevenu(grilleAges[2].parComplement[1].central)} % à{" "}
            {grilleAges[2].age} ans pour le même complément visé. Plus on démarre tôt, plus
            la part du revenu nécessaire est faible.
          </p>
          <h3>Combien faut-il de capital pour toucher {euros(complementReference)} de plus par mois ?</h3>
          <p>
            Selon la méthode de calcul, entre environ {euros(Math.round(capitalPourComplement(complementReference) / 1000) * 1000)}{" "}
            (retraits indexés sur {EX.dureeRetraiteAnnees} ans, rendement net de{" "}
            {pct(EX.rendementDecaissementNet)}) et {euros((complementReference * 12 * 100) / EX.regleRetraitAnnuel)}{" "}
            (règle des {EX.regleRetraitAnnuel} %), avant fiscalité de sortie. L'écart vient de la durée à financer et du rendement supposé pendant les retraits.
          </p>
          <h3>Vaut-il mieux épargner dans un PER, une assurance-vie ou un PEA ?</h3>
          <p>
            Le PER prend de l'intérêt quand votre tranche d'imposition est élevée et que vous pouvez
            bloquer l'argent jusqu'à la retraite. Sinon, regardez d'abord l'assurance-vie ou le PEA, qui
            restent disponibles. Voir le guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">meilleure enveloppe retraite</a> et la
            comparaison <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER</a>.
          </p>
          <h3>Comment tenir compte de l'inflation dans le calcul ?</h3>
          <p>
            Raisonnez en euros d'aujourd'hui, comme dans les tableaux de cette page. Nous retirons du
            rendement une inflation supposée de {pct(EX.inflationAnnuelle)} par an, ce
            qui évite de sous-estimer l'objectif. Un revenu exprimé en euros courants à une
            date lointaine paraît toujours plus confortable qu'il ne le sera.
          </p>
          <h3>Peut-on rattraper son retard en épargnant davantage plus tard ?</h3>
          <p>
            En partie seulement : pour le même objectif, l'effort mensuel à {EX.agesActuels[2]} ans
            représente environ {(grilleAges[2].parComplement[1].central / grilleAges[0].parComplement[1].central).toLocaleString("fr-FR", { maximumFractionDigits: 1 })}{" "}
            fois celui demandé à {EX.agesActuels[0]} ans. Vous pouvez aussi partir plus tard, viser un
            niveau de vie un peu plus bas ou utiliser un capital existant.
          </p>
          <h3>Et si je suis fonctionnaire ?</h3>
          <p>
            Le calcul est le même, mais surveillez vos primes : la pension des
            fonctionnaires se calcule sur le seul traitement indiciaire des six
            derniers mois, primes exclues. Si vos primes sont élevées, il vous manquera souvent plus
            que prévu. Notre guide{" "}
            <a href="/guide/retraite-fonctionnaires-completer">la retraite des fonctionnaires : comment la compléter</a>{" "}
            détaille ce calcul et les solutions propres à la fonction publique.
          </p>
          <h3>Et si je suis indépendant ou TNS ?</h3>
          <p>
            Le calcul est identique, mais les régimes obligatoires
            des travailleurs non salariés donnent en général un taux de remplacement plus faible
            que celui d'un salarié à revenu équivalent. Il faut donc épargner davantage par
            vous-même. Notre guide{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">PER ou Madelin pour les indépendants</a>{" "}
            compare ces deux contrats.
          </p>
          <h3>À partir de quel âge commencer à épargner pour la retraite ?</h3>
          <p>
            Le plus tôt possible. Le temps
            permet de lisser les à-coups des marchés et laisse agir les intérêts composés :
            un effort mensuel modeste démarré tôt peut égaler un effort bien plus lourd
            démarré tard. Si vous avez déjà pris du retard, lisez la réponse suivante.
          </p>
          <h3>Que faire si j'ai commencé à épargner trop tard ?</h3>
          <p>
            Refaites le calcul avec le temps qu'il vous reste vraiment. Vous pouvez ensuite
            augmenter le versement mensuel, décaler votre
            départ de quelques trimestres, revoir le niveau de vie visé à la baisse, ou utiliser
            un capital existant (immobilier, épargne dormante) pour ne pas partir de zéro.
          </p>
          <h3>Faut-il inclure la valeur de sa résidence principale dans le capital cible ?</h3>
          <p>
            Non, pas directement. Le logement que vous occupez ne vous verse aucun
            revenu, sauf à envisager un viager, une vente avec
            réemploi, ou une colocation d'une partie du bien. Il compte dans votre patrimoine, mais
            laissez-le en dehors de ce calcul.
          </p>
          <h3>Le capital cible doit-il être garanti ou peut-il rester investi en actions ?</h3>
          <p>
            Les deux se combinent, selon les années qui vous séparent du départ et les baisses que vous
            pouvez supporter. Plus le départ est proche, plus la part sécurisée
            devrait augmenter, afin de ne pas subir une baisse de marché juste avant d'avoir besoin de
            l'argent. Revoyez cette répartition régulièrement.
          </p>
          <h3>Ce calcul suffit-il, ou faut-il aussi prévoir une épargne de précaution à part ?</h3>
          <p>
            Prévoyez-la à part. Le capital calculé ici finance votre niveau de vie à la retraite.
            L'épargne de précaution sert aux imprévus (santé, dépendance,
            aléas familiaux) et ne doit pas entrer dans ce calcul.
          </p>

          <div className="note">
            Pendant le bilan retraite gratuit, nous faisons ce calcul avec vos chiffres : ce qui vous
            manquera, le capital à viser, le versement mensuel et sa répartition entre vos placements.
          </div>

          <h2>Une fois l'objectif chiffré</h2>
          <p>
            Faites ce calcul maintenant, même approximatif. Au moment du départ, il ne reste plus
            d'années pour corriger un manque. Quand vous connaissez le montant à épargner, il reste à
            choisir où le placer : notre guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">quelle est la meilleure enveloppe pour préparer sa retraite</a>{" "}
            compare les solutions.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu">Combien capitaliser pour sa retraite selon l'âge et le revenu</a></li>
            <li><a href="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</a></li>
            <li><a href="/guide/preparer-sa-retraite-a-40-ans">Préparer sa retraite à 40 ans</a></li>
            <li><a href="/guide/preparer-sa-retraite-a-50-ans">Préparer sa retraite à 50 ans</a></li>
          </ul>

          <p>
            Voir aussi <a href="/retraite-par-capitalisation">tous nos guides sur la retraite par capitalisation</a>, et ceux qui concernent les <a href="/salaries">salariés</a>, les <a href="/independants">indépendants</a> et les <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <CtaBanner title="Calculons ensemble ce qu'il vous manquera à la retraite" />
    </>
  );
}
