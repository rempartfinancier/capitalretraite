import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { IMMO, IMMO_EXEMPLES, FISCALITE, euros, pct } from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const F = IMMO.scpiFiscalite;
const E = IMMO_EXEMPLES.scpiFiscalite;
const PS_FONCIER = FISCALITE.prelevementsSociaux.immobilier;

const eurosPrecis = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";
const pct2 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " %";

// ---- (a) Revenu foncier France : barème (TMI) + prélèvements sociaux ----
const irFoncier = (E.revenuFoncierFrance * E.tmi) / 100;
const psFoncier = (E.revenuFoncierFrance * PS_FONCIER) / 100;
const totalFoncier = irFoncier + psFoncier;
const csgDeductible = (E.revenuFoncierFrance * F.csgDeductibleFoncier) / 100;
const economieCsg = (csgDeductible * E.tmi) / 100;
const partFiscaleFonciere = (totalFoncier / E.revenuFoncierFrance) * 100;

// Revenu de source étrangère : impôt français « théorique » au TMI (illustration du crédit d'impôt)
const impotTheoriqueEtranger = (E.revenuFoncierEtranger * E.tmi) / 100;

// ---- (b) Plus-value sur parts, simplifiée ----
// Les 5 premières années de détention n'ouvrent aucun abattement : années d'abattement = durée − 5.
const ANNEES_SANS_ABATTEMENT = F.pvAnneesSansAbattement;
const abattementIR = (duree) => {
  if (duree >= F.pvExonerationIRAnnees) return 100;
  const annees = Math.max(duree - ANNEES_SANS_ABATTEMENT, 0);
  return annees * F.pvAbattementIRParAn;
};
const abattementPS = (duree) => {
  if (duree >= F.pvExonerationPSAnnees) return 100;
  const annees = Math.max(duree - ANNEES_SANS_ABATTEMENT, 0);
  const derniereAnneeLineaire = F.pvExonerationIRAnnees - 1;
  if (duree <= derniereAnneeLineaire) return annees * F.pvAbattementPSParAn;
  const cumul21 = (derniereAnneeLineaire - ANNEES_SANS_ABATTEMENT) * F.pvAbattementPSParAn;
  if (duree === F.pvExonerationIRAnnees) return cumul21 + F.pvAbattementPS22e;
  return cumul21 + F.pvAbattementPS22e + (duree - F.pvExonerationIRAnnees) * F.pvAbattementPSParAn23a30;
};

const pv = E.plusValue;
const gainBrut = pv.prixCession - pv.prixAcquisition;
const anneesAbattement = pv.anneesDetention - ANNEES_SANS_ABATTEMENT;
const tauxAbattIR = abattementIR(pv.anneesDetention);
const tauxAbattPS = abattementPS(pv.anneesDetention);
const baseIR = gainBrut * (1 - tauxAbattIR / 100);
const basePS = gainBrut * (1 - tauxAbattPS / 100);
const impotPV = (baseIR * F.pvIR) / 100;
const psPV = (basePS * PS_FONCIER) / 100;
const totalPV = impotPV + psPV;
const netPV = gainBrut - totalPV;
const sousSeuilSurtaxe = baseIR <= F.pvSurtaxeSeuil;

const derniereAnneeLineaire = F.pvExonerationIRAnnees - 1;

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Prélèvements sociaux sur les revenus du patrimoine, fiche F2329 (taux 2026)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label:
      "Service-Public.gouv.fr — Plus-values immobilières, fiche F10864, vérifiée le 15 avril 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10864",
  },
  {
    label: "impots.gouv.fr — Imposition des revenus de source étrangère",
    url: "https://www.impots.gouv.fr/international-particulier/imposition-des-revenus-de-source-etrangere",
  },
  {
    label: "impots.gouv.fr — Calcul de l'IFI",
    url: "https://www.impots.gouv.fr/particulier/calcul-de-lifi",
  },
  {
    label: "impots.gouv.fr — Les revenus mobiliers",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label: "impots.gouv.fr — Les régimes d'imposition",
    url: "https://www.impots.gouv.fr/particulier/les-regimes-dimposition",
  },
  {
    label:
      "BOFiP — Revenus fonciers, déficits et charges (BOI-RFPI-BASE-30-20, version du 16 septembre 2025)",
    url: "https://bofip.impots.gouv.fr/bofip/4142-PGP.html/identifiant=BOI-RFPI-BASE-30-20-20250916",
  },
  {
    label:
      "BOFiP — IFI, actif imposable : valorisation des parts de sociétés (BOI-PAT-IFI-20-20-30-10, version du 8 juin 2018)",
    url: "https://bofip.impots.gouv.fr/bofip/11310-PGP.html/identifiant=BOI-PAT-IFI-20-20-30-10-20180608",
  },
  {
    label: "Légifrance — Loi de financement de la sécurité sociale pour 2026",
    url: "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000053226384",
  },
  {
    label: "AMF — Guide « Investir dans une SCPI » (2023)",
    url: "https://www.amf-france.org/sites/institutionnel/files/private/2023-12/2023_investir_dans_une_scpi.pdf",
  },
];

export default function GuideScpiFiscalite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">SCPI</span>
          <h1>Fiscalité des SCPI : revenus fonciers, revenus étrangers, plus-values et IFI</h1>
          <p className="sub">
            Ce qui se déclare, à quel taux et à quel moment quand on détient des parts de SCPI en
            direct. Mis à jour le {IMMO.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> les loyers distribués par une SCPI détenue en direct
              s'ajoutent à vos autres revenus, imposés au barème de l'impôt sur le revenu, avec{" "}
              {pct(PS_FONCIER)} de prélèvements sociaux ; selon la situation du foyer, ils
              relèvent du micro-foncier ou du régime réel (déclaration 2044). Une partie peut venir de l'étranger (formulaire 2047),
              et la trésorerie de la SCPI produit parfois des revenus financiers, taxés à part. À
              la revente, la plus-value suit le régime des plus-values immobilières :{" "}
              {pct(F.pvIR)} d'impôt, moins des abattements qui conduisent à l'exonération d'impôt
              après {F.pvExonerationIRAnnees} ans et de prélèvements sociaux après{" "}
              {F.pvExonerationPSAnnees} ans. Les parts comptent aussi dans l'IFI si votre patrimoine
              immobilier net dépasse {euros(F.ifiSeuilAssujettissement)}.
            </p>
          </div>

          <p>
            La fiscalité des SCPI se découvre souvent au moment de la première déclaration : un relevé de
            plusieurs pages, des lignes « France » et « étranger », des cases à reporter. Mieux vaut
            la comprendre avant de souscrire, parce qu'elle fait la différence entre le revenu
            annoncé et celui qui vous reste.
          </p>
          <p>
            Prenons un exemple fictif. Marc et Hélène, 58 ans, imposés dans la tranche à {E.tmi} %,
            détiennent des parts de SCPI en direct, achetées il y a plusieurs années. Chaque
            printemps, leur société de gestion leur envoie un relevé fiscal. Ils veulent savoir quoi
            en faire, ce qu'il leur reste après impôt et ce qu'ils paieraient s'ils revendaient.
          </p>
          <p>
            Nous ne parlons ici que d'impôt. Pour le fonctionnement des SCPI, leurs frais et leurs
            risques, lisez notre guide{" "}
            <a href="/guide/scpi-preparer-sa-retraite">SCPI pour préparer sa retraite</a>. Pour
            choisir entre détention directe, assurance-vie et PER, voyez{" "}
            <a href="/guide/scpi-assurance-vie-ou-per">SCPI en direct, en assurance-vie ou en PER</a>.
            Nous avons aussi un guide de la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> et des espaces
            pour les <a href="/professions-liberales">professions libérales</a>, les{" "}
            <a href="/independants">indépendants</a> et les <a href="/salaries">salariés</a>.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#revenus-fonciers">Comment sont imposés les revenus fonciers d'une SCPI ?</a></li>
              <li><a href="#deficit">Peut-on créer un déficit foncier avec des parts de SCPI ?</a></li>
              <li><a href="#etranger">Et les revenus de source étrangère ?</a></li>
              <li><a href="#tresorerie">Que deviennent les produits financiers de la trésorerie ?</a></li>
              <li><a href="#exemple-revenus">Combien reste-t-il d'un revenu foncier de {euros(E.revenuFoncierFrance)} ?</a></li>
              <li><a href="#plus-value">Comment est imposée la plus-value à la revente des parts ?</a></li>
              <li><a href="#exemple-pv">Quel impôt sur une plus-value après {pv.anneesDetention} ans ?</a></li>
              <li><a href="#ifi">Les SCPI entrent-elles dans l'IFI ?</a></li>
              <li><a href="#declaration">Que déclarer, quand et sur quels formulaires ?</a></li>
              <li><a href="#synthese-tableau">Tableau de synthèse : type de revenu, régime, taux</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Ce qu'il faut en retenir avant de souscrire</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="revenus-fonciers">Comment sont imposés les revenus fonciers d'une SCPI ?</h2>
          <p>
            Une SCPI (société civile de placement immobilier) est fiscalement transparente. L'impôt est
            à la charge des associés, donc à la vôtre, sur la quote-part de revenus correspondant à
            vos parts, qu'elle soit ou non distribuée en totalité. La partie issue des loyers
            français est un revenu foncier. Elle s'ajoute à vos autres revenus et suit le barème
            progressif de l'impôt sur le revenu, plus les prélèvements sociaux, au taux de {pct(PS_FONCIER)} d'après la fiche F2329 de Service-Public.
          </p>
          <p>
            Le micro-foncier (abattement forfaitaire de {pct(F.microFoncierAbattement)}{" "}
            pour des recettes brutes inférieures à {euros(F.microFoncierPlafond)}) n'est pas
            ouvert à tous : il est exclu notamment si le foyer détient des parts de SCPI ouvrant
            droit à la déduction d'amortissement de l'article 31 bis du CGI (SCPI « Robien » ou
            « Borloo »), et le simulateur officiel l'écarte lorsque les seuls revenus fonciers
            proviennent de sociétés immobilières. Beaucoup de souscripteurs sont donc au régime réel :
            le revenu net est calculé par la société de gestion et reporté sur la
            déclaration 2044. Si vous louez aussi un bien en direct, demandez à l'administration quel
            régime s'applique à l'ensemble.
            {/* À VÉRIFIER : applicabilité du micro-foncier aux revenus de parts de SCPI seules (BOI-RFPI-DECLA-10 et DECLA-20) ; sources divergentes. */}
          </p>
          <p>
            La CSG a été relevée en 2026 pour la plupart des produits de placement, mais la loi de
            financement de la sécurité sociale pour 2026 en exclut les revenus fonciers : le taux
            global reste {pct(PS_FONCIER)}. Une fraction de cette CSG est déductible du revenu de
            l'année suivante ({pct(F.csgDeductibleFoncier)} selon les sources consultées), ce qui
            allège un peu la note.
          </p>
          <p>
            Ces revenus augmentent aussi votre revenu fiscal de référence. Or c'est lui qui détermine,
            entre autres, le taux de CSG sur votre pension et certaines exonérations. Notre guide{" "}
            <a href="/guide/immobilier-a-la-retraite-revenus-transmission">
              immobilier à la retraite : revenus et transmission
            </a>{" "}
            revient sur cet effet.
          </p>

          <h2 id="deficit">Peut-on créer un déficit foncier avec des parts de SCPI ?</h2>
          <p>
            Un déficit foncier apparaît lorsque les charges déductibles
            (travaux, intérêts d'emprunt, taxes) dépassent les loyers. Il est imputable sur le
            revenu global dans la limite de {euros(F.deficitFoncierPlafondRevenuGlobal)} par an
            pour les charges hors intérêts d'emprunt. Les intérêts d'emprunt ne s'imputent jamais
            sur le revenu global : ils se reportent sur les revenus fonciers des {F.deficitFoncierReportAnnees}{" "}
            années suivantes.
          </p>
          <p>
            Avec une SCPI, vous n'avez pas la main : la société décide des travaux, et vous déclarez
            votre quote-part du résultat. Un relevé peut faire apparaître un déficit certaines
            années, selon la politique de travaux, mais vous ne pouvez pas le programmer. Le cas du
            crédit est étudié dans{" "}
            <a href="/guide/scpi-a-credit-ou-comptant">SCPI à crédit ou comptant</a>.
          </p>

          <h2 id="etranger">Et les revenus de source étrangère ?</h2>
          <p>
            Certaines SCPI détiennent des immeubles hors de France. La part de revenu correspondante se
            déclare sur le formulaire 2047, puis se reporte sur la déclaration de revenus. Son
            imposition dépend de la convention fiscale signée avec le pays concerné. Selon les
            sources consultées, il existe deux mécanismes principaux :
          </p>
          <ul>
            <li>
              <strong>Imposition en France avec crédit d'impôt</strong> : le revenu est imposé en
              France, mais un crédit d'impôt égal à l'impôt français correspondant évite la double
              imposition. Vous ne supportez alors, en principe, que l'impôt payé sur place.
            </li>
            <li>
              <strong>Exonération avec taux effectif</strong> : le revenu n'est pas imposé en
              France, mais il compte dans le calcul du taux appliqué à vos autres revenus, et peut donc
              le faire monter.
            </li>
          </ul>
          <p>
            Les prélèvements sociaux sont en principe dus sur ces revenus, à un taux à confirmer
            auprès de l'administration. Le détail par pays figure sur le relevé fiscal annuel de la
            société de gestion ; en cas de doute, interrogez votre centre des impôts. Notre exemple
            chiffré plus bas montre seulement le mécanisme du crédit d'impôt : le résultat peut
            changer selon le pays, la convention et le type de revenu.
          </p>

          <h2 id="tresorerie">Que deviennent les produits financiers de la trésorerie ?</h2>
          <p>
            Une SCPI place parfois sa trésorerie disponible. Les intérêts qu'elle en tire sont des
            revenus de capitaux mobiliers, en principe taxés au
            prélèvement forfaitaire unique, soit {pct(FISCALITE.pfuIR)} d'impôt et{" "}
            {pct(F.psProduitsPlacement)} de prélèvements sociaux, {pct(F.pfuTotal)} au total
            (règle générale, à confirmer pour les SCPI sur votre relevé). Ces montants sont
            généralement faibles, mais ils ont leur propre ligne sur le relevé fiscal. Ne reportez donc
            pas tout en revenus fonciers.
          </p>

          <h2 id="exemple-revenus">Combien reste-t-il d'un revenu foncier de {euros(E.revenuFoncierFrance)} ?</h2>
          <p>
            Hypothèses de l'exemple : revenu foncier net
            imposable en France de {euros(E.revenuFoncierFrance)}, tranche marginale d'imposition de{" "}
            {E.tmi} %, prélèvements sociaux à {pct(PS_FONCIER)}.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Élément</th>
                  <th>Calcul</th>
                  <th>Montant</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Revenu foncier France</td>
                  <td>donnée de l'exemple</td>
                  <td>{euros(E.revenuFoncierFrance)}</td>
                </tr>
                <tr>
                  <td>Impôt sur le revenu</td>
                  <td>
                    {euros(E.revenuFoncierFrance)} × {E.tmi} %
                  </td>
                  <td>{euros(irFoncier)}</td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux</td>
                  <td>
                    {euros(E.revenuFoncierFrance)} × {pct(PS_FONCIER)}
                  </td>
                  <td>{euros(psFoncier)}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Total prélevé</strong>
                  </td>
                  <td>soit {pct2(partFiscaleFonciere)} du revenu</td>
                  <td>
                    <strong>{euros(totalFoncier)}</strong>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Reste après impôt et prélèvements</strong>
                  </td>
                  <td>avant éventuelle économie de CSG déductible</td>
                  <td>
                    <strong>{euros(E.revenuFoncierFrance - totalFoncier)}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La CSG déductible n'est pas retranchée ici. Elle réduit le revenu imposable de l'année
            suivante, pour une économie modeste (de l'ordre de {euros(economieCsg)} dans l'exemple).
            Le calcul suppose aussi que les {euros(E.revenuFoncierFrance)}{" "}
            soient imposés en totalité à la tranche indiquée, ce qui dépend des autres revenus du
            foyer.
          </p>
          <p>
            Ajoutons {euros(E.revenuFoncierEtranger)} de revenus étrangers. Au même taux marginal,
            l'impôt français correspondant serait de {euros(impotTheoriqueEtranger)}, mais un crédit
            d'impôt équivalent l'annule lorsque la convention le prévoit. Avec l'exonération à taux
            effectif, aucun impôt n'est dû sur ce revenu, mais il peut majorer le taux appliqué aux
            autres. Les prélèvements sociaux se calculent séparément.
          </p>
          <div className="note">
            <p>
              Ce calcul simplifié ignore les autres revenus, le quotient familial, les charges
              déductibles et la décote éventuelle. Pour comparer l'immobilier à un autre placement
              une fois l'impôt payé, voir{" "}
              <a href="/guide/immobilier-locatif-ou-assurance-vie">
                immobilier locatif ou assurance-vie
              </a>
              .
            </p>
          </div>

          <h2 id="plus-value">Comment est imposée la plus-value à la revente des parts ?</h2>
          <p>
            La revente de parts de SCPI relève du régime des plus-values immobilières des
            particuliers. La plus-value est la différence entre le prix de cession et le prix
            d'acquisition (avant les ajustements propres à chaque dossier). Elle est taxée à{" "}
            {pct(F.pvIR)} d'impôt sur le revenu, auxquels s'ajoutent {pct(PS_FONCIER)} de
            prélèvements sociaux. Des abattements pour durée de détention réduisent la base :
          </p>
          <ul>
            <li>
              <strong>Impôt sur le revenu</strong> : pas d'abattement les {F.pvAnneesSansAbattement}{" "}
              premières années ;
              ensuite {pct(F.pvAbattementIRParAn)} par an jusqu'à la {derniereAnneeLineaire}e
              année, {pct(F.pvAbattementIR22e)} la {F.pvExonerationIRAnnees}e année, d'où
              l'exonération totale d'impôt après {F.pvExonerationIRAnnees} ans de détention.
            </li>
            <li>
              <strong>Prélèvements sociaux</strong> : {pct2(F.pvAbattementPSParAn)} par an jusqu'à
              la {derniereAnneeLineaire}e année, {pct2(F.pvAbattementPS22e)} la {F.pvExonerationIRAnnees}e,
              puis {pct(F.pvAbattementPSParAn23a30)} par an jusqu'à la {F.pvExonerationPSAnnees}e :
              l'exonération totale n'est acquise qu'après {F.pvExonerationPSAnnees} ans.
            </li>
          </ul>
          <p>
            Une surtaxe progressive s'ajoute lorsque la plus-value imposable à l'impôt sur le revenu
            dépasse {euros(F.pvSurtaxeSeuil)}. Pour un bien détenu en direct, une cession dont le prix
            est inférieur ou égal à {euros(F.pvExonerationPrixCession)} est exonérée ; son
            application à une cession de parts de SCPI est à confirmer. Des exonérations existent aussi,
            notamment pour certains retraités sous conditions de revenu et de non-assujettissement à
            l'IFI : voir la fiche F10864 de Service-Public.
          </p>
          <p>
            En pratique, la société de gestion ou le notaire fait le calcul ; demandez-leur confirmation.
            La durée de détention se compte depuis la souscription. Vous ne pourrez pas toujours
            revendre au prix espéré : voir{" "}
            <a href="/guide/scpi-preparer-sa-retraite">les risques de liquidité des SCPI</a>.
          </p>

          <h2 id="exemple-pv">Quel impôt sur une plus-value après {pv.anneesDetention} ans ?</h2>
          <p>
            Hypothèses de l'exemple : parts achetées {euros(pv.prixAcquisition)}, revendues{" "}
            {euros(pv.prixCession)} après {pv.anneesDetention} ans, soit {anneesAbattement} années
            d'abattement ({pv.anneesDetention} − {F.pvAnneesSansAbattement}).
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Étape</th>
                  <th>Impôt sur le revenu</th>
                  <th>Prélèvements sociaux</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Plus-value brute</td>
                  <td>{euros(gainBrut)}</td>
                  <td>{euros(gainBrut)}</td>
                </tr>
                <tr>
                  <td>Abattement ({anneesAbattement} années)</td>
                  <td>
                    {anneesAbattement} × {pct(F.pvAbattementIRParAn)} = {pct2(tauxAbattIR)}
                  </td>
                  <td>
                    {anneesAbattement} × {pct2(F.pvAbattementPSParAn)} = {pct2(tauxAbattPS)}
                  </td>
                </tr>
                <tr>
                  <td>Plus-value imposable</td>
                  <td>{euros(baseIR)}</td>
                  <td>{euros(basePS)}</td>
                </tr>
                <tr>
                  <td>Taux</td>
                  <td>{pct(F.pvIR)}</td>
                  <td>{pct(PS_FONCIER)}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Impôt et prélèvements</strong>
                  </td>
                  <td>
                    <strong>{eurosPrecis(impotPV)}</strong>
                  </td>
                  <td>
                    <strong>{eurosPrecis(psPV)}</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Il y a donc {eurosPrecis(totalPV)} à payer. Sur {euros(gainBrut)} de plus-value brute, il
            reste {eurosPrecis(netPV)}. La plus-value imposable à l'impôt sur le revenu
            ({euros(baseIR)}) {sousSeuilSurtaxe ? "reste" : "ne reste pas"} en dessous du seuil de
            surtaxe de {euros(F.pvSurtaxeSeuil)} : aucune surtaxe n'entre donc dans ce calcul.
          </p>
          <div className="note">
            <p>
              Ce calcul simplifié ignore le forfait de frais d'acquisition, les éventuels forfaits de
              travaux et les règles propres à chaque cession. Le résultat réel dépend aussi des
              conditions de la revente (prix obtenu, délai, frais). Et le prix d'une part peut
              baisser : vous subissez alors une perte en capital, sans gain à imposer.
            </p>
          </div>

          <h2 id="ifi">Les SCPI entrent-elles dans l'IFI ?</h2>
          <p>
            L'impôt sur la fortune immobilière (IFI) concerne les foyers dont le patrimoine
            immobilier net taxable dépasse {euros(F.ifiSeuilAssujettissement)} au 1er janvier. Le
            barème commence à {pct(F.ifiTauxPremiereTranche)} entre {euros(F.ifiSeuilBareme)} et ce
            seuil. Les parts de SCPI relèvent de l'IFI, pour la fraction de leur valeur qui
            représente des immeubles ; le mode de valorisation (prix de retrait, valeur de
            réalisation ou autre) est à confirmer auprès de la société de gestion et de
            l'administration. Les dettes liées à l'acquisition sont, sous conditions, déductibles.
          </p>
          <p>
            La plupart des épargnants ne sont pas concernés, car il faut déjà un patrimoine immobilier
            élevé. Mais le calcul inclut la résidence principale (avec abattement), les
            biens locatifs et les parts de sociétés immobilières : le total monte parfois plus vite
            qu'on ne le croit. Si vous approchez du seuil, faites évaluer chaque bien par un
            professionnel du patrimoine.
          </p>

          <h2 id="declaration">Que déclarer, quand et sur quels formulaires ?</h2>
          <p>
            La société de gestion envoie chaque année un relevé fiscal ou un document équivalent,
            généralement au printemps, avant l'échéance de la déclaration de revenus. Il distingue
            les revenus fonciers français, les revenus de source étrangère, les produits
            financiers et, le cas échéant, la valeur des parts pour l'IFI. Comparez-le à vos relevés
            bancaires et gardez-le avec vos justificatifs.
          </p>
          <ul>
            <li>
              <strong>Formulaire 2044</strong> : revenus fonciers au régime réel, dont ceux des
              SCPI. Le total se reporte ensuite sur la déclaration principale (2042).
            </li>
            <li>
              <strong>Formulaire 2047</strong> : revenus de source étrangère, avec les montants
              par pays, reportés ensuite sur la déclaration de revenus.
            </li>
            <li>
              <strong>Déclaration principale (2042)</strong> : report des totaux issus des
              annexes, et des produits financiers de la trésorerie le cas échéant. Les numéros
              de cases changent d'une année à l'autre : suivez le service en ligne et la notice de
              l'année.
            </li>
            <li>
              <strong>IFI</strong> : pour les foyers concernés, annexe spécifique jointe à la
              déclaration de revenus.
            </li>
          </ul>
          <p>
            Pour l'immobilier en direct, notre guide{" "}
            <a href="/guide/combien-coute-un-investissement-locatif">
              combien coûte un investissement locatif</a>{" "}
            montre aussi l'écart entre le revenu annoncé et le net d'impôt. Une fois à la retraite,
            la fiscalité de chaque placement compte dans{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>

          <h2 id="synthese-tableau">Tableau de synthèse : type de revenu, régime, taux</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type de revenu</th>
                  <th>Régime et formulaire</th>
                  <th>Taux (règle générale)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Loyers français distribués</td>
                  <td>Revenus fonciers, le plus souvent régime réel, 2044</td>
                  <td>Barème de l'IR + {pct(PS_FONCIER)} de prélèvements sociaux</td>
                </tr>
                <tr>
                  <td>Revenus de source étrangère</td>
                  <td>Formulaire 2047 ; selon la convention : crédit d'impôt ou taux effectif</td>
                  <td>Selon la convention ; prélèvements sociaux en principe dus (taux à confirmer)</td>
                </tr>
                <tr>
                  <td>Produits financiers de la trésorerie</td>
                  <td>Revenus de capitaux mobiliers, 2042</td>
                  <td>
                    {pct(FISCALITE.pfuIR)} + {pct(F.psProduitsPlacement)} = {pct(F.pfuTotal)}{" "}
                    (à confirmer pour les SCPI)
                  </td>
                </tr>
                <tr>
                  <td>Plus-value à la revente</td>
                  <td>Plus-values immobilières des particuliers</td>
                  <td>
                    {pct(F.pvIR)} + {pct(PS_FONCIER)}, après abattements ; surtaxe au-delà de{" "}
                    {euros(F.pvSurtaxeSeuil)} de plus-value imposable
                  </td>
                </tr>
                <tr>
                  <td>Patrimoine immobilier (parts)</td>
                  <td>IFI, au 1er janvier</td>
                  <td>
                    Au-delà de {euros(F.ifiSeuilAssujettissement)} ; barème dès {pct(F.ifiTauxPremiereTranche)}{" "}
                    au-dessus de {euros(F.ifiSeuilBareme)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le tableau donne la règle générale, sans les cas particuliers. Pour comparer avec une
            assurance-vie ou un PER, voir{" "}
            <a href="/guide/scpi-assurance-vie-ou-per">SCPI en direct, en assurance-vie ou en PER</a>{" "}
            et <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a>.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Les revenus de SCPI relèvent-ils du micro-foncier ?</h3>
          <p>
            Pas toujours. Le micro-foncier est exclu si le foyer détient des parts de SCPI avec
            déduction d'amortissement (article 31 bis du CGI), et le simulateur officiel l'écarte
            lorsque les seuls revenus fonciers viennent de sociétés immobilières. Beaucoup de
            souscripteurs sont donc au régime réel (déclaration 2044). Si vous avez à la fois des
            SCPI et un bien en direct, faites confirmer votre régime par l'administration.
          </p>
          <h3>Les prélèvements sociaux des SCPI ont-ils augmenté en 2026 ?</h3>
          <p>
            Non pour les revenus fonciers : le taux global reste {pct(PS_FONCIER)} selon la fiche F2329. La
            hausse de CSG de la loi de financement de la sécurité sociale pour 2026 vise d'autres
            revenus du capital et exclut les revenus fonciers, les plus-values immobilières et
            l'assurance-vie.
          </p>
          <h3>Dois-je déclarer les revenus de SCPI étrangères moi-même ?</h3>
          <p>
            Oui, si une partie de vos revenus est de source étrangère. Vous reprenez les montants
            indiqués sur le relevé de la société de gestion et vous les déclarez sur le formulaire
            2047. La convention fiscale détermine s'il y a crédit d'impôt ou taux effectif ; en cas
            de doute, demandez à votre centre des impôts.
          </p>
          <h3>Après combien d'années la plus-value sur parts est-elle exonérée ?</h3>
          <p>
            D'impôt sur le revenu après {F.pvExonerationIRAnnees} ans de détention, des prélèvements
            sociaux après {F.pvExonerationPSAnnees} ans. Entre les deux, l'abattement est progressif.
          </p>
          <h3>Une moins-value est-elle déductible ?</h3>
          <p>
            En règle générale, non : une moins-value immobilière des particuliers ne s'impute pas
            sur le revenu global ni sur d'autres plus-values immobilières. Elle ne fait donc
            normalement pas baisser votre impôt. Pour les cas particuliers, consultez la fiche F10864
            de Service-Public ou un conseiller.
          </p>
          <h3>La SCPI en assurance-vie ou en PER change-t-elle ces règles ?</h3>
          <p>
            Oui, largement. Les revenus ne sont pas déclarés chaque année, et c'est la fiscalité de
            l'assurance-vie ou du PER qui s'applique. Les différences sont détaillées dans{" "}
            <a href="/guide/scpi-assurance-vie-ou-per">SCPI en direct, en assurance-vie ou en PER</a>.
          </p>

          <h2 id="synthese">Ce qu'il faut en retenir avant de souscrire</h2>
          <p>
            En direct, les SCPI sont lourdement taxées dès que votre tranche est élevée : le barème et
            les prélèvements sociaux s'appliquent chaque année aux revenus, puis la plus-value est
            imposée à la revente, et les patrimoines élevés paient l'IFI. Ce qui vous reste dépend de
            votre tranche d'imposition, du pays d'où viennent les loyers et de la durée pendant
            laquelle vous gardez les parts.
          </p>
          <p>
            Dans notre exemple, un revenu foncier de {euros(E.revenuFoncierFrance)} en
            laisse {euros(E.revenuFoncierFrance - totalFoncier)} après impôt et prélèvements
            sociaux ; une plus-value de {euros(gainBrut)} après {pv.anneesDetention} ans en laisse{" "}
            {euros(netPV)}. Regardez tout de même d'abord la qualité de la SCPI et la facilité à
            revendre ses parts ; l'impôt vient après. Pour comparer avec d'autres façons d'investir
            dans la pierre, voir notre page{" "}
            <a href="/strategies/immobilier-retraite">immobilier et retraite</a>.
          </p>
          <p>
            Pour sélectionner une SCPI avec un accompagnement dédié, on peut consulter{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">
              scpirentable.fr
            </a>
            , ou comparer des offres sur{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">
              immobilierpassif.com
            </a>
            . Le capital et les revenus d'une SCPI ne sont pas garantis, et la revente peut prendre du
            temps. Lisez le document d'informations clés (DIC) remis avant toute souscription : il
            détaille ces risques.
          </p>
          <p>
            Pour estimer votre future pension, utilisez notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Et pour en parler avec nous,
            prenez votre avis d'impôt et réservez un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit</a>.
          </p>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées le {IMMO.maj} :</p>
          <ul>
            {sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : la
              fiscalité varie selon la situation de chaque foyer, et l'administration fiscale ou un
              professionnel qualifié peut seul confirmer votre cas. Les règles citées sont celles
              publiées au {IMMO.maj} et peuvent évoluer ; les exemples chiffrés sont fictifs et reposent
              sur les hypothèses affichées.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Que vous restera-t-il après impôt à la retraite ?" />
    </>
  );
}
