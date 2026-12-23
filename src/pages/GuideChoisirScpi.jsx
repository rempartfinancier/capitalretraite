import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  IMMO,
  V3_IMM_CHOISIR_SCPI,
  V3_IMM_SCPI_COUT_DETENTION,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const M = IMMO.scpiMarche;
const E = V3_IMM_CHOISIR_SCPI;

const r2 = (n) => Math.round(n * 100) / 100;
const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " %";
const eur = (n) =>
  Number.isInteger(r2(n))
    ? euros(n)
    : new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(r2(n));

// ---- Exemple d'une part fictive ----
const tauxDistribution = r2((E.distributionParPart / E.prixPart) * 100);
const fraisEuros = r2((E.prixPart * E.fraisSouscriptionPct) / 100);
const valeurHorsFrais = r2(E.prixPart - fraisEuros);
const anneesPourCouvrirFrais = r2(fraisEuros / E.distributionParPart);
const distributionReport = r2((E.distributionParPart * E.partIssueDuReportANouveauPct) / 100);
const distributionRecurrente = r2(E.distributionParPart - distributionReport);
const tauxRecurrent = r2((distributionRecurrente / E.prixPart) * 100);
// Même part, prix de part en baisse du pourcentage moyen observé en 2025 (ASPIM).
const baisse2025 = Math.abs(M.variationPrixPart2025);
const prixApresBaisse = r2(E.prixPart * (1 - baisse2025 / 100));
const rendementGlobalIllustratif = r2(
  ((E.distributionParPart + (prixApresBaisse - E.prixPart)) / E.prixPart) * 100
);

// ---- Coût cumulé illustratif selon le mode de détention (hypothèses d'école) ----
const C = V3_IMM_SCPI_COUT_DETENTION;
const coutEntree = r2((C.montant * E.fraisSouscriptionPct) / 100);
const coutContrat = r2(((C.montant * C.fraisGestionContratPct) / 100) * C.dureeAns);
const loyersAnnuels = r2((C.montant * tauxDistribution) / 100);
const loyersConserves = r2(((loyersAnnuels * C.partLoyersConserveeAssureurPct) / 100) * C.dureeAns);
const coutDirect = coutEntree;
const coutEnveloppe = r2(coutEntree + coutContrat + loyersConserves);
const pctDuMontant = (n) => pct1(r2((n / C.montant) * 100));

const sources = [
  {
    label:
      "AMF — Guide « Investir dans une SCPI » (décembre 2023) : fonctionnement, document d'informations clés, frais, risques, liquidité",
    url: "https://www.amf-france.org/sites/institutionnel/files/private/2023-12/2023_investir_dans_une_scpi.pdf",
  },
  {
    label:
      "AMF — Espace épargnants : informations pour les épargnants, réclamation et médiation",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
  {
    label:
      "ASPIM — Communiqué du 1er semestre 2026 (5 août 2026) : taux de distribution, prix de part, capitalisation, parts en attente de retrait",
    url: "https://www.aspim.fr/content/uploads/2026/08/ASPIM_CP-1S-2026_V7-def.pdf",
  },
  {
    label:
      "ASPIM — Communiqué du 4e trimestre 2025 (10 février 2026) : résultats annuels 2025 du marché des SCPI",
    url: "https://www.aspim.fr/content/uploads/2026/02/ASPIM_CP-4T-2025_V4.pdf",
  },
  {
    label:
      "Légifrance — Code monétaire et financier : régime des SCPI (art. L214-86 et suivants, dont le prix de souscription et la valeur de reconstitution) et démarchage financier (art. L341-16)",
    url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006072026/",
  },
  {
    label:
      "Légifrance — Code des assurances : faculté de renonciation de trente jours à un contrat d'assurance-vie (art. L132-5-1)",
    url: "https://www.legifrance.gouv.fr/codes/texte_lc/LEGITEXT000006073984/",
  },
  {
    label:
      "Service-Public.gouv.fr — Prélèvements sociaux (CSG, CRDS) sur les revenus du patrimoine et de placements, fiche F2329",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label:
      "impots.gouv.fr — Les régimes d'imposition : revenus fonciers et déclaration",
    url: "https://www.impots.gouv.fr/particulier/les-regimes-dimposition",
  },
];

export default function GuideChoisirScpi() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide d'achat · SCPI et retraite</span>
          <h1>Comment choisir une SCPI : la check-list avant de souscrire</h1>
          <p className="sub">
            Il n'existe pas de « meilleure SCPI » valable pour tous : il existe une méthode pour
            juger celle qu'on vous propose. Dix points à vérifier, les différences entre SCPI et
            entre modes de détention, les alternatives, le coût réel et les étapes de souscription.
            Par Alexandre Pollet. Mis à jour le 22 décembre 2026.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> avant de souscrire une SCPI, lisez le document
              d'informations clés et vérifiez dix points : indicateur de risque, taux de
              distribution et taux d'occupation, frais, stratégie, endettement, délai de
              jouissance, prix de part, liquidité, label. Ne comparez jamais un taux de
              distribution isolé : en 2025, le taux de distribution moyen du marché était de{" "}
              {pct1(M.tauxDistribution2025)}, mais le prix de part moyen reculait de{" "}
              {pct1(Math.abs(M.variationPrixPart2025))} (ASPIM). Ce guide ne classe aucune SCPI et
              ne désigne aucun produit.
            </p>
            <p>
              Pour la retraite, la question décisive est souvent moins « quelle SCPI ? » que
              « dans quel cadre la détenir ? ». En direct, les loyers sont imposés chaque année ;
              dans une assurance-vie ou un plan d'épargne retraite (PER), ils restent dans le
              contrat, au prix de frais supplémentaires. Et dans plusieurs situations décrites
              plus bas, le bon choix est de ne pas souscrire.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#meilleure">Quelle est la meilleure SCPI pour préparer sa retraite ?</a></li>
              <li><a href="#checklist">Comment choisir une SCPI ? Les dix points à vérifier</a></li>
              <li><a href="#distribution">Taux de distribution, TOF, performance : que comparer vraiment ?</a></li>
              <li><a href="#exemple">Un exemple chiffré : une part fictive pas à pas</a></li>
              <li><a href="#frais">Comment lire les frais, et combien coûte une SCPI sur dix ans ?</a></li>
              <li><a href="#differences">Quelle est la différence entre les SCPI, et entre les façons de les détenir ?</a></li>
              <li><a href="#alternatives">Quelles sont les alternatives à la SCPI ?</a></li>
              <li><a href="#souscription">Quelles sont les solutions du marché et comment souscrire ?</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#tableau">Quand souscrire, quand attendre</a></li>
              <li><a href="#prudence">Quels risques garder en tête en 2026 ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#aller-plus-loin">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            La requête « meilleure SCPI » est l'une des plus tapées par les épargnants qui préparent
            leur retraite. Elle appelle un classement : trois ou cinq noms, un taux, une étoile.
            C'est précisément ce que ce guide ne fera pas, parce que ce classement n'existe pas de
            façon honnête : un taux passé ne prédit rien, et la SCPI qui convient à un investisseur
            peut ne pas convenir à un autre.
          </p>
          <p>
            Prenons un profil illustratif, sans lien avec un cas réel : un salarié de 59 ans
            hésite à placer une partie de son capital en SCPI. Il a reçu trois plaquettes, chacune
            avec un taux différent, et ne sait pas lesquelles comparer. Ce qu'il lui faut n'est pas
            un nom, mais une grille de lecture. Pour comprendre le placement lui-même, voyez d'abord{" "}
            <a href="/guide/scpi-preparer-sa-retraite">notre guide sur les SCPI pour la retraite</a>.
          </p>

          <h2 id="meilleure">Quelle est la meilleure SCPI pour préparer sa retraite ?</h2>
          <p>
            Aucune en particulier : il n'existe pas de meilleure SCPI en soi, seulement des SCPI plus ou moins
            adaptées à un objectif, un horizon, une fiscalité et une tolérance au risque. Les
            performances passées ne préjugent pas des performances futures, et une SCPI en tête
            d'un classement une année peut reculer l'année suivante.
          </p>
          <p>
            Ce que l'on peut faire, c'est une méthode : définir ce que l'on attend (revenu, capital,
            fiscalité), lire les documents réglementaires, vérifier dix points précis, puis comparer
            deux ou trois SCPI sur ces points, jamais sur le taux seul. C'est l'objet de la
            check-list qui suit. Elle ne remplace pas l'avis d'un conseiller en investissements
            financiers, qui peut adapter l'analyse à votre situation.
          </p>

          <h3>Que valent les classements de SCPI ?</h3>
          <p>
            La plupart des palmarès classent les SCPI sur le taux de distribution de la dernière
            année. Ce critère a trois défauts. Il ignore le prix de part, qui a baissé en moyenne
            en 2025 et au premier semestre 2026. Il favorise les SCPI récentes, qui ont acheté
            leurs immeubles après la baisse des prix et affichent des taux élevés, mais sur un
            historique de deux ou trois ans seulement. Enfin, il ne dit rien de la part de la
            distribution prélevée sur les réserves. Beaucoup de ces classements sont en outre
            publiés par des distributeurs rémunérés sur les souscriptions : ce n'est pas
            illégitime, mais il faut le savoir en les lisant.
          </p>
          <p>
            Un classement sérieux pondérerait plusieurs critères, dans cet ordre d'importance pour
            un épargnant qui prépare sa retraite :
          </p>
          <ol>
            <li>
              <strong>La performance globale sur cinq à dix ans</strong> (distribution et variation
              du prix de part), plutôt que le taux d'une seule année.
            </li>
            <li>
              <strong>La liquidité constatée</strong> : parts en attente de retrait, délai moyen
              d'exécution, existence d'un fonds de remboursement.
            </li>
            <li>
              <strong>L'écart entre le prix de part et la valeur de reconstitution</strong>, qui
              indique si la part se paie plus cher ou moins cher que le patrimoine qu'elle
              représente.
            </li>
            <li>
              <strong>La solidité des loyers</strong> : taux d'occupation financier, durée
              restante des baux, poids des principaux locataires.
            </li>
            <li>
              <strong>Le coût total sur la durée de détention</strong>, frais du contrat compris
              si la SCPI est logée dans une assurance-vie ou un PER.
            </li>
            <li>
              <strong>Le niveau de dette et les réserves</strong> (report à nouveau exprimé en
              mois de distribution).
            </li>
          </ol>

          <h3>Quelle SCPI pour quel profil ?</h3>
          <p>
            Les profils ci-dessous sont des cas d'école, sans lien avec des personnes réelles. Ils
            montrent que la réponse change avec l'âge, la fiscalité et l'usage attendu du capital ;
            ils ne constituent pas une recommandation.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Profil type</th>
                  <th>Ce qui compte le plus</th>
                  <th>Piste à étudier</th>
                  <th>Point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Actif de 45 à 55 ans, fortement imposé, sans besoin de revenu avant quinze ans</td>
                  <td>Ne pas alourdir l'impôt pendant la vie active ; coût total sur la durée</td>
                  <td>
                    SCPI de rendement diversifiée logée dans une assurance-vie ou un PER, ou
                    nue-propriété de parts
                  </td>
                  <td>Frais du contrat ; blocage du PER jusqu'à la retraite, sauf cas prévus par la loi</td>
                </tr>
                <tr>
                  <td>Salarié de 58 à 62 ans qui voudra un revenu dans trois à cinq ans</td>
                  <td>Horizon plus court que la durée recommandée ; amortissement des frais d'entrée</td>
                  <td>Part limitée du patrimoine, versements étalés, comparaison avec une SCPI sans frais d'entrée</td>
                  <td>Une baisse du prix de part peu avant le départ ne se rattrape pas</td>
                </tr>
                <tr>
                  <td>Retraité faiblement imposé, qui cherche un complément de revenu immédiat</td>
                  <td>Régularité de la distribution, taux d'occupation, réserves</td>
                  <td>Détention en direct, au comptant, répartie sur plusieurs SCPI</td>
                  <td>Liquidité : garder une épargne de précaution hors SCPI</td>
                </tr>
                <tr>
                  <td>Épargnant dont le patrimoine est déjà surtout immobilier</td>
                  <td>Diversification de l'ensemble</td>
                  <td>Secteurs ou pays absents du patrimoine actuel, ou une autre classe d'actifs</td>
                  <td>Ajouter de l'immobilier à de l'immobilier concentre le risque ; l'IFI peut s'appliquer</td>
                </tr>
                <tr>
                  <td>Épargnant qui peut avoir besoin du capital dans les deux ou trois ans</td>
                  <td>Disponibilité des fonds</td>
                  <td>Aucune SCPI : voir les alternatives plus bas</td>
                  <td>Frais d'entrée non amortis et sortie non garantie</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Retenez la logique plutôt que les cases : on choisit d'abord l'usage (revenu immédiat
            ou capital pour plus tard), puis le cadre de détention, et seulement ensuite la ou les
            SCPI. Faire l'inverse, c'est partir d'un taux et lui chercher une justification.
          </p>

          <h2 id="checklist">Comment choisir une SCPI ? Les dix points à vérifier avant de souscrire</h2>
          <p>
            On choisit une SCPI en trois temps : on vérifie d'abord qu'elle correspond à son
            horizon et à son besoin de liquidité, on examine ensuite la qualité du patrimoine et
            des loyers, on compare enfin les frais et le prix payé. Les dix points ci-dessous
            suivent cet ordre de lecture des documents. Tous ne pèsent pas autant : si le temps
            vous manque, regardez en priorité la durée de placement recommandée, la liquidité,
            la part de la distribution issue des loyers et le coût total.
          </p>
          <ol>
            <li>
              <strong>Le document d'informations clés (DIC ou KID).</strong> Document réglementaire
              de quelques pages : objectifs, risques, coûts, durée de placement recommandée (
              {E.dureePlacementRecommandee} selon les cas). Demandez-le avant toute souscription et
              lisez-le avant la plaquette commerciale.
            </li>
            <li>
              <strong>L'indicateur synthétique de risque (SRI).</strong> Échelle de 1 à{" "}
              {M.dicIndicateurRisqueEchelle}. Une SCPI n'est pas un livret : même au bas de
              l'échelle, le capital n'est pas garanti.
            </li>
            <li>
              <strong>Le taux de distribution.</strong> Revenu distribué rapporté au prix de part.
              Comparez-le avec le taux d'occupation et le prix de part, pas seul (voir plus bas).
            </li>
            <li>
              <strong>Le taux d'occupation financier (TOF).</strong> Part des loyers facturés par rapport aux loyers facturables si tout le patrimoine était loué : un TOF bas annonce des distributions
              plus faibles.
            </li>
            <li>
              <strong>Les frais de souscription.</strong> Fourchette citée par l'AMF : de{" "}
              {M.fraisSouscriptionAmfMin} à {M.fraisSouscriptionAmfMax} % du prix de part, à
              vérifier SCPI par SCPI. Ils pèsent dès le premier jour.
            </li>
            <li>
              <strong>Les frais de gestion.</strong> Prélevés chaque année sur les loyers : ils
              expliquent une partie de l'écart entre loyers bruts et distribution.
            </li>
            <li>
              <strong>La stratégie.</strong> Bureaux, commerces, santé, logistique, résidentiel,
              Europe ou France : chaque segment réagit différemment au cycle. Une SCPI diversifiée
              n'est pas forcément plus sûre, mais son risque est différent.
            </li>
            <li>
              <strong>L'endettement.</strong> Certaines SCPI empruntent pour acheter. Vérifiez le
              niveau autorisé par l'assemblée générale et le niveau réel : l'effet de levier amplifie
              les gains comme les pertes.
            </li>
            <li>
              <strong>Le délai de jouissance.</strong> Les parts souscrites ne rapportent qu'après
              un délai (de l'ordre de quelques mois, variable selon la SCPI) : pendant ce temps, le
              capital est immobilisé sans revenu.
            </li>
            <li>
              <strong>La liquidité et le label.</strong> Fonctionnement du retrait ou du marché
              secondaire, parts en attente, et, si cela compte pour vous, le label ISR (qui ne
              garantit pas la performance financière).
            </li>
          </ol>

          <h3>Trois vérifications que les plaquettes ne mettent pas en avant</h3>
          <ul>
            <li>
              <strong>Le prix de part comparé à la valeur de reconstitution.</strong> La valeur de
              reconstitution est ce qu'il en coûterait de reconstituer le patrimoine de la SCPI,
              frais compris ; elle est publiée chaque année. Le Code monétaire et financier
              encadre l'écart : au-delà de 10 % entre le prix de souscription et cette valeur,
              la société de gestion doit le justifier et le notifier à l'AMF. Une part dont le
              prix dépasse nettement la valeur de reconstitution se paie plus cher que les
              immeubles qu'elle représente ; l'inverse laisse une marge, sans rien garantir.
            </li>
            <li>
              <strong>Le report à nouveau.</strong> Ce sont les résultats mis en réserve les
              années précédentes. Exprimé en mois de distribution, il indique pendant combien de
              temps la SCPI pourrait lisser une baisse de loyers. Un report à nouveau qui fond
              d'année en année signale une distribution supérieure au résultat courant.
            </li>
            <li>
              <strong>La durée restante des baux et la concentration des locataires.</strong> Le
              rapport annuel indique la durée moyenne ferme des baux et le poids des premiers
              locataires. Des baux courts ou un locataire qui pèse lourd rendent le revenu plus
              fragile, même avec un taux d'occupation élevé aujourd'hui.
            </li>
          </ul>
          <p>
            Ces informations se trouvent dans le rapport annuel et les bulletins périodiques,
            disponibles sur le site de chaque société de gestion. Si un distributeur ne peut pas
            vous les fournir ou vous les commenter, c'est en soi une information.
          </p>

          <h2 id="distribution">Taux de distribution, TOF, performance : que comparer vraiment ?</h2>
          <p>
            Trois notions voisines sont souvent confondues. Le taux de distribution mesure le revenu
            versé ; le taux d'occupation, la santé locative ; la performance globale, l'ensemble
            des gains et pertes, prix de part compris.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Indicateur</th>
                  <th>Ce qu'il mesure</th>
                  <th>Ce qu'il ne dit pas</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Taux de distribution</td>
                  <td>Revenu distribué ÷ prix de souscription</td>
                  <td>L'évolution du prix de part, ni la part prise sur les réserves</td>
                </tr>
                <tr>
                  <td>Taux d'occupation financier</td>
                  <td>Loyers facturés ÷ loyers facturables si tout était loué</td>
                  <td>La valeur du patrimoine ni la dette</td>
                </tr>
                <tr>
                  <td>Performance globale</td>
                  <td>Distribution + variation du prix de part</td>
                  <td>Les frais d'entrée si l'on achète au prix de souscription</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ordre de grandeur de marché, repris des communiqués de l'ASPIM : en 2025, taux de
            distribution moyen pondéré de {pct1(M.tauxDistribution2025)}, variation du prix de part
            moyen de {pct1(M.variationPrixPart2025)}, taux de rendement global de{" "}
            {pct1(M.performanceGlobale2025)}. Ce sont des moyennes de marché, pas la situation d'une
            SCPI donnée : l'écart entre le taux de distribution et la performance globale illustre
            simplement pourquoi un taux affiché ne suffit pas.
          </p>

          <h2 id="exemple">Un exemple chiffré : une part fictive pas à pas</h2>
          <div className="note">
            <p>
              Part purement fictive, sans lien avec une SCPI réelle ni projection. La part
              prélevée sur les réserves est une hypothèse d'école, utilisée pour montrer l'effet
              possible d'une distribution non entièrement issue des loyers.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Étape</th>
                  <th>Calcul</th>
                  <th>Résultat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Prix de souscription</td>
                  <td>Donnée de la plaquette</td>
                  <td>{euros(E.prixPart)}</td>
                </tr>
                <tr>
                  <td>Taux de distribution affiché</td>
                  <td>{euros(E.distributionParPart)} ÷ {euros(E.prixPart)}</td>
                  <td>{pct1(tauxDistribution)}</td>
                </tr>
                <tr>
                  <td>Frais de souscription</td>
                  <td>{euros(E.prixPart)} × {pct1(E.fraisSouscriptionPct)}</td>
                  <td>{eur(fraisEuros)}, soit {eur(valeurHorsFrais)} réellement investis</td>
                </tr>
                <tr>
                  <td>Années de distribution pour couvrir ces frais</td>
                  <td>{eur(fraisEuros)} ÷ {euros(E.distributionParPart)}</td>
                  <td>Environ {anneesPourCouvrirFrais.toLocaleString("fr-FR")} ans</td>
                </tr>
                <tr>
                  <td>Si {pct1(E.partIssueDuReportANouveauPct)} de la distribution vient des réserves</td>
                  <td>{euros(E.distributionParPart)} − {eur(distributionReport)}</td>
                  <td>
                    {eur(distributionRecurrente)} issus des loyers, soit un taux « récurrent » de{" "}
                    {pct1(tauxRecurrent)}
                  </td>
                </tr>
                <tr>
                  <td>Si le prix de part recule de {pct1(baisse2025)} (moyenne 2025)</td>
                  <td>{euros(E.prixPart)} × (1 − {pct1(baisse2025)})</td>
                  <td>
                    Part à {eur(prixApresBaisse)} ; performance de l'année : {pct1(rendementGlobalIllustratif)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Trois enseignements, sans qu'aucun ne soit une prévision. Le taux affiché inclut les
            frais d'entrée dans son dénominateur, donc la base réellement investie est plus
            petite. La qualité d'un taux dépend de la part issue des loyers, ce que le bulletin
            trimestriel et le rapport annuel permettent de vérifier. Et le prix de part peut faire
            plus que contrebalancer la distribution une année donnée.
          </p>

          <h2 id="frais">Comment lire les frais, et combien coûte une SCPI sur dix ans ?</h2>
          <p>
            Les frais se lisent en deux temps : ceux de l'entrée, payés une fois, et ceux de la vie
            de la part, prélevés chaque année. Les premiers pèsent sur l'horizon court, les seconds
            sur le long terme.
          </p>
          <ul>
            <li>
              <strong>Frais de souscription.</strong> Ils réduisent d'emblée la valeur de retrait.
              Certaines SCPI récentes n'en affichent pas à l'entrée, mais prélèvent davantage à la
              gestion ou à la sortie : comparez le coût total sur votre durée de détention, pas
              une ligne isolée.
            </li>
            <li>
              <strong>Frais de gestion.</strong> Exprimés en pourcentage des loyers, ils figurent
              dans le DIC. Plus ils sont élevés, plus la distribution est réduite pour un même
              parc.
            </li>
            <li>
              <strong>Frais de cession.</strong> Au retrait ou en cas de vente sur le marché
              secondaire, des frais peuvent s'ajouter.
            </li>
          </ul>
          <p>
            Si vous envisagez une détention via un contrat d'assurance-vie ou un PER, les frais du
            contrat s'ajoutent : voir <a href="/guide/scpi-assurance-vie-ou-per">SCPI en assurance-vie ou PER</a>,
            qui détaille ce que chaque enveloppe change pour l'impôt et pour la disponibilité des
            fonds.
          </p>

          <h3>Combien coûte réellement une SCPI sur {C.dureeAns} ans ?</h3>
          <div className="note">
            <p>
              Hypothèses fictives, choisies pour rendre le calcul lisible et non pour décrire un
              contrat ou une SCPI réels : {euros(C.montant)} investis pendant {C.dureeAns} ans,
              frais de souscription de {pct1(E.fraisSouscriptionPct)}, frais de gestion du contrat
              de {pct1(C.fraisGestionContratPct)} par an, {pct1(C.partLoyersConserveeAssureurPct)}{" "}
              des loyers conservés par l'assureur, distribution de {pct1(tauxDistribution)} par an,
              valeur de la part supposée constante. Ni l'impôt ni l'évolution du prix de part ne
              sont pris en compte. Ce n'est pas une projection.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste de coût sur {C.dureeAns} ans</th>
                  <th>En direct</th>
                  <th>En assurance-vie ou PER</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais de souscription de la SCPI (compris dans le prix de part)</td>
                  <td>{eur(coutEntree)}</td>
                  <td>{eur(coutEntree)} (parfois réduits selon le contrat)</td>
                </tr>
                <tr>
                  <td>Frais de gestion annuels du contrat</td>
                  <td>Aucun</td>
                  <td>{eur(coutContrat)}</td>
                </tr>
                <tr>
                  <td>Part des loyers conservée par l'assureur</td>
                  <td>Aucune</td>
                  <td>{eur(loyersConserves)}</td>
                </tr>
                <tr>
                  <td>Frais de gestion de la SCPI</td>
                  <td colSpan={2}>
                    Prélevés sur les loyers avant distribution : déjà déduits du taux affiché,
                    identiques dans les deux cas
                  </td>
                </tr>
                <tr>
                  <td><strong>Total illustratif</strong></td>
                  <td>
                    <strong>{eur(coutDirect)}</strong>, soit {pctDuMontant(coutDirect)} du montant investi
                  </td>
                  <td>
                    <strong>{eur(coutEnveloppe)}</strong>, soit {pctDuMontant(coutEnveloppe)} du montant investi
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ce tableau ne dit pas que la détention en direct est préférable. Il dit que l'enveloppe
            a un prix, qu'il faut mettre en regard de ce qu'elle apporte : en direct, les loyers
            sont imposés chaque année à votre taux marginal, auquel s'ajoutent les prélèvements
            sociaux ; dans un contrat, ils ne le sont pas tant que vous ne retirez rien. Pour un
            contribuable fortement imposé, l'économie d'impôt peut dépasser le surcoût ; pour un
            retraité peu imposé, c'est moins sûr. Le calcul se fait avec vos chiffres, pas avec
            ceux d'un exemple. Sur l'effet des frais dans le temps, voyez{" "}
            <a href="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite">
              ce que coûtent les frais de gestion sur vingt ans
            </a>.
          </p>

          <h2 id="differences">Quelle est la différence entre les SCPI, et entre les façons de les détenir ?</h2>
          <p>
            Deux SCPI peuvent n'avoir en commun que leur nom. Avant de comparer des taux, vérifiez
            que vous comparez des produits de même nature : même objectif, même mode de sortie,
            même structure de frais.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type de SCPI</th>
                  <th>Principe</th>
                  <th>Intérêt possible pour la retraite</th>
                  <th>Limite principale</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>SCPI de rendement</td>
                  <td>Immobilier d'entreprise loué ; les loyers sont distribués, en général chaque trimestre</td>
                  <td>Complément de revenu, ou capitalisation si elle est logée dans un contrat</td>
                  <td>Revenus imposés chaque année en direct ; prix de part non garanti</td>
                </tr>
                <tr>
                  <td>SCPI fiscale (Malraux, déficit foncier, anciens dispositifs de logement)</td>
                  <td>Immobilier résidentiel ouvrant droit à un avantage fiscal, en contrepartie d'un blocage long</td>
                  <td>Réduire l'impôt pendant la vie active</td>
                  <td>Revenu faible, revente très difficile avant la dissolution, souvent quinze ans ou plus</td>
                </tr>
                <tr>
                  <td>SCPI de plus-value</td>
                  <td>Peu ou pas de distribution ; l'objectif est la valorisation du patrimoine</td>
                  <td>Capitaliser sans revenu imposable intermédiaire</td>
                  <td>Offre restreinte ; gain incertain et constaté seulement à la sortie</td>
                </tr>
                <tr>
                  <td>SCPI à capital variable</td>
                  <td>La société émet et rachète des parts en continu, à un prix fixé par la société de gestion</td>
                  <td>Souscription simple, par fractions ou par versements programmés</td>
                  <td>Le retrait n'est exécuté que s'il existe des souscriptions en face, ou un fonds de remboursement</td>
                </tr>
                <tr>
                  <td>SCPI à capital fixe</td>
                  <td>Nombre de parts fixe ; achat et vente sur un marché secondaire organisé par la société de gestion</td>
                  <td>Possibilité d'acheter avec une décote en période de tension</td>
                  <td>Prix variable selon l'offre et la demande ; droits d'enregistrement à l'achat</td>
                </tr>
                <tr>
                  <td>SCPI sans frais de souscription</td>
                  <td>Pas de frais à l'entrée ; frais de gestion plus élevés, et souvent des frais en cas de sortie avant quelques années</td>
                  <td>Capital investi en totalité dès le premier jour ; horizon plus souple</td>
                  <td>Plus coûteuse que le modèle classique sur une détention très longue</td>
                </tr>
                <tr>
                  <td>SCPI investie hors de France</td>
                  <td>Immeubles situés dans d'autres pays, surtout européens</td>
                  <td>Diversification géographique ; fiscalité des loyers étrangers différente</td>
                  <td>Risques propres à chaque marché, parfois risque de change</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La question des frais d'entrée mérite un mot. Avec {pct1(E.fraisSouscriptionPct)} de
            frais de souscription, notre part fictive demandait environ{" "}
            {anneesPourCouvrirFrais.toLocaleString("fr-FR")} ans de distribution pour les couvrir.
            Une SCPI sans frais d'entrée supprime cet obstacle, mais prélève davantage chaque
            année. Le point d'équilibre dépend de votre durée de détention : plus elle est longue,
            plus le modèle classique redevient compétitif. Demandez au distributeur le coût total
            des deux formules sur votre horizon, en euros.
          </p>

          <h3>En direct, en assurance-vie ou dans un PER : qu'est-ce qui change ?</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>En direct</th>
                  <th>En assurance-vie</th>
                  <th>Dans un PER</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Ce que vous détenez</td>
                  <td>Des parts, à votre nom</td>
                  <td>Des unités de compte adossées à la SCPI ; l'assureur détient les parts</td>
                  <td>Des unités de compte, comme en assurance-vie</td>
                </tr>
                <tr>
                  <td>Revenus</td>
                  <td>Versés sur votre compte</td>
                  <td>Réinvestis dans le contrat</td>
                  <td>Réinvestis dans le plan</td>
                </tr>
                <tr>
                  <td>Imposition courante</td>
                  <td>Revenus fonciers : barème de l'impôt et prélèvements sociaux, chaque année</td>
                  <td>Aucune tant qu'il n'y a pas de rachat ; régime de l'assurance-vie ensuite</td>
                  <td>Versements déductibles dans la limite d'un plafond ; imposition à la sortie</td>
                </tr>
                <tr>
                  <td>Disponibilité</td>
                  <td>Retrait ou revente, sans garantie de délai ni de prix</td>
                  <td>Rachat possible à tout moment selon les conditions du contrat</td>
                  <td>Bloqué jusqu'à la retraite, sauf cas de déblocage anticipé</td>
                </tr>
                <tr>
                  <td>Choix de SCPI</td>
                  <td>Tout le marché</td>
                  <td>La liste référencée par l'assureur, souvent plafonnée en part du contrat</td>
                  <td>Liste en général plus courte encore</td>
                </tr>
                <tr>
                  <td>Frais supplémentaires</td>
                  <td>Aucun</td>
                  <td>Frais de gestion du contrat ; parfois une partie des loyers conservée</td>
                  <td>Comme en assurance-vie</td>
                </tr>
                <tr>
                  <td>Achat à crédit, démembrement</td>
                  <td>Possibles</td>
                  <td>Non</td>
                  <td>Non</td>
                </tr>
                <tr>
                  <td>Transmission</td>
                  <td>Les parts entrent dans la succession</td>
                  <td>Régime propre à l'assurance-vie, selon l'âge aux versements</td>
                  <td>Régime propre au PER, selon l'âge au décès</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Deux précisions. La disponibilité en assurance-vie est assurée par l'assureur dans des
            conditions normales de marché ; les conditions générales et la loi prévoient des
            mécanismes de limitation des rachats en cas de crise. Et l'assureur applique ses
            propres règles : délai de jouissance, part des loyers reversée, valeur retenue pour
            l'achat et la revente des unités de compte. Ces règles figurent dans l'annexe
            financière du contrat ; elles varient d'un assureur à l'autre pour une même SCPI. Le
            détail est traité dans <a href="/guide/scpi-assurance-vie-ou-per">SCPI en assurance-vie ou PER</a>,
            et l'impôt en direct dans{" "}
            <a href="/guide/scpi-fiscalite-revenus-plus-values">la fiscalité des SCPI</a>.
          </p>

          <h2 id="alternatives">Quelles sont les alternatives à la SCPI ?</h2>
          <p>
            La SCPI n'est qu'une façon parmi d'autres d'obtenir un revenu complémentaire ou de
            détenir de l'immobilier sans le gérer. Avant de souscrire, comparez-la au moins à
            deux autres solutions : c'est souvent ainsi qu'on découvre ce qu'on attend vraiment
            d'un placement.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Alternative</th>
                  <th>Ce qu'elle apporte</th>
                  <th>Ses limites</th>
                  <th>Pour aller plus loin</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Société civile immobilière (SCI) ou OPCI en unités de compte</td>
                  <td>
                    Immobilier diversifié dans une assurance-vie ou un PER, valorisé plus
                    fréquemment, frais d'entrée souvent plus faibles
                  </td>
                  <td>
                    Valeur qui peut baisser rapidement ; l'OPCI contient une poche financière ;
                    disponible seulement dans un contrat
                  </td>
                  <td><a href="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque">Fonds en euros ou unités de compte</a></td>
                </tr>
                <tr>
                  <td>Foncières cotées et fonds indiciels immobiliers</td>
                  <td>Liquidité quotidienne, frais faibles, ticket d'entrée très bas</td>
                  <td>Volatilité d'une action ; le cours peut s'écarter longtemps de la valeur des immeubles</td>
                  <td><a href="/guide/etf-ou-fonds-actifs">ETF ou fonds actifs</a></td>
                </tr>
                <tr>
                  <td>Immobilier locatif en direct, nu ou meublé</td>
                  <td>Maîtrise du bien, recours au crédit, régime du meublé</td>
                  <td>Gestion, vacance, travaux, concentration sur un seul bien et un seul locataire</td>
                  <td><a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</a></td>
                </tr>
                <tr>
                  <td>Fonds en euros</td>
                  <td>Capital garanti par l'assureur, net des frais de gestion selon les contrats ; disponibilité</td>
                  <td>Rendement en général inférieur sur longue période ; aucun revenu distribué sans rachat</td>
                  <td><a href="/guide/avis-fonds-euros-etf-monde-scpi-retraite">Fonds en euros, ETF monde ou SCPI</a></td>
                </tr>
                <tr>
                  <td>Fonds d'actions diversifiés dans une assurance-vie, un PER ou un PEA</td>
                  <td>Diversification mondiale, liquidité, frais faibles pour les fonds indiciels</td>
                  <td>Fortes variations ; pas de revenu régulier sans organiser des rachats</td>
                  <td>
                    <a href="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision">
                      PER, assurance-vie, PEA ou SCPI : la matrice de décision
                    </a>
                  </td>
                </tr>
                <tr>
                  <td>Nue-propriété de parts de SCPI</td>
                  <td>Achat avec une décote, aucun revenu imposable pendant le démembrement</td>
                  <td>Aucun revenu pendant cinq à quinze ans ; revente difficile avant le terme</td>
                  <td><a href="/guide/scpi-demembrement-temporaire-retraite">Le démembrement temporaire de SCPI</a></td>
                </tr>
                <tr>
                  <td>Rente viagère ou rachats programmés sur un contrat existant</td>
                  <td>Transforme un capital déjà constitué en revenu, sans nouvel investissement</td>
                  <td>La rente est irréversible ; les rachats entament le capital si les marchés baissent</td>
                  <td><a href="/guide/immobilier-locatif-ou-assurance-vie">Immobilier locatif ou assurance-vie</a></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Aucune de ces solutions ne domine les autres. Les foncières cotées et la SCPI portent
            toutes deux sur de l'immobilier, mais la première se revend en une journée à un prix
            qui varie fortement, la seconde affiche un prix stable et se revend sans garantie de
            délai. Les deux risques existent ; ils ne se voient pas au même endroit.
          </p>

          <h3>Dans quels cas vaut-il mieux ne pas souscrire de SCPI ?</h3>
          <ul>
            <li>
              <strong>Vous n'avez pas d'épargne de précaution.</strong> Une SCPI ne remplace ni un
              livret ni un fonds en euros : elle ne se débloque pas en quelques jours.
            </li>
            <li>
              <strong>Votre horizon est inférieur à huit ans.</strong> Les frais d'entrée et le
              risque de baisse du prix de part rendent l'opération défavorable sur une durée
              courte.
            </li>
            <li>
              <strong>Vous êtes fortement imposé et vous souscrivez en direct pour capitaliser.</strong>{" "}
              Des revenus dont vous n'avez pas besoin, imposés chaque année au taux marginal,
              sont un mauvais calcul ; une enveloppe ou la nue-propriété se discutent d'abord.
            </li>
            <li>
              <strong>Votre patrimoine est déjà concentré sur l'immobilier.</strong> Résidence
              principale, locatif, parts de SCI : en ajouter accroît la dépendance à un seul
              marché.
            </li>
            <li>
              <strong>Vous empruntez à un âge où l'assurance emprunteur coûte cher</strong>, ou
              avec un effort d'épargne qui ne supporterait pas une baisse de la distribution.
            </li>
            <li>
              <strong>Vous ne comprenez pas d'où vient le rendement annoncé.</strong> C'est une
              raison suffisante pour attendre.
            </li>
          </ul>
          <p>
            Nous préférons vous le dire avant un rendez-vous qu'après : dans ces situations, la
            SCPI n'est pas la réponse, quelle que soit sa qualité.
          </p>

          <h2 id="souscription">Quelles sont les solutions du marché et comment souscrire ?</h2>
          <p>
            Une même SCPI peut s'acheter par plusieurs canaux. Le prix de la part est identique
            partout, puisqu'il est fixé par la société de gestion ; ce qui change, c'est le
            conseil reçu, le choix proposé et, dans un contrat, les frais de l'enveloppe.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Canal</th>
                  <th>Ce qu'il propose</th>
                  <th>Comment il est rémunéré</th>
                  <th>À vérifier</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Société de gestion, en direct</td>
                  <td>Ses propres SCPI uniquement</td>
                  <td>Frais de souscription et de gestion de la SCPI</td>
                  <td>Aucune comparaison avec les SCPI concurrentes</td>
                </tr>
                <tr>
                  <td>Banque de réseau</td>
                  <td>Le plus souvent les SCPI de la société de gestion du groupe</td>
                  <td>Rétrocession d'une partie des frais de souscription</td>
                  <td>Étendue réelle de la gamme ; possibilité de crédit</td>
                </tr>
                <tr>
                  <td>Plateforme en ligne spécialisée</td>
                  <td>Large choix, parcours dématérialisé, parfois une remise sur les frais</td>
                  <td>Rétrocession des frais de souscription</td>
                  <td>Niveau d'accompagnement ; statut réglementaire (immatriculation ORIAS)</td>
                </tr>
                <tr>
                  <td>Conseiller en investissements financiers</td>
                  <td>Sélection de SCPI en direct, après étude de votre situation</td>
                  <td>Rétrocessions ou honoraires, à indiquer par écrit</td>
                  <td>Immatriculation ORIAS ; document d'entrée en relation ; nombre de sociétés de gestion suivies</td>
                </tr>
                <tr>
                  <td>Intermédiaire en assurance (courtier ou mandataire)</td>
                  <td>SCPI sous forme d'unités de compte dans une assurance-vie, un contrat de capitalisation ou un PER</td>
                  <td>Commissions sur les frais du contrat, parfois honoraires</td>
                  <td>Liste des SCPI du contrat, frais de l'enveloppe, règles de l'assureur sur les loyers</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Un distributeur est presque toujours rémunéré par une part des frais que vous payez.
            Cela ne rend pas son conseil mauvais, mais vous avez le droit de connaître le montant
            de cette rémunération : demandez-le. Tout intermédiaire doit être immatriculé à
            l'ORIAS, ce que vous pouvez vérifier vous-même sur orias.fr. Pour notre part, EXP
            Capital est mandataire d'intermédiaire d'assurance (ORIAS n° 25005915) : nous
            intervenons sur l'assurance-vie, le contrat de capitalisation et le PER, et c'est dans
            ce cadre que nous pouvons étudier la place d'unités de compte immobilières. Sur le
            prix d'un accompagnement, voyez{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">
              combien coûte un conseiller en gestion de patrimoine
            </a>.
          </p>

          <h3>Les étapes d'une souscription</h3>
          <ol>
            <li>
              <strong>Cadrer votre projet.</strong> Montant, horizon, mode de détention (direct,
              assurance-vie, PER), fiscalité, tolérance à une baisse de capital.
            </li>
            <li>
              <strong>Demander les documents.</strong> DIC, statuts, note d'information, dernier
              bulletin trimestriel et rapport annuel de chaque SCPI envisagée.
            </li>
            <li>
              <strong>Remplir le questionnaire d'adéquation.</strong> Le distributeur doit
              apprécier si le produit correspond à votre profil ; répondez avec exactitude.
            </li>
            <li>
              <strong>Souscrire.</strong> Bulletin de souscription, pièce d'identité, justificatif
              de domicile et virement ; en direct, un justificatif d'origine des fonds peut être
              demandé.
            </li>
            <li>
              <strong>Suivre le délai de jouissance.</strong> Les revenus ne commencent qu'après un
              délai, en général de quelques mois : notez la date exacte.
            </li>
            <li>
              <strong>Déclarer les revenus.</strong> La société de gestion vous adresse chaque
              année un relevé fiscal : reportez-en les montants dans votre déclaration (revenus
              fonciers, en général sur la déclaration annexe n° 2044) et vérifiez-les.
            </li>
          </ol>

          <h3>Quels délais prévoir ?</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Étape</th>
                  <th>En direct</th>
                  <th>En assurance-vie ou PER</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Constitution du dossier</td>
                  <td>Quelques jours, selon les justificatifs demandés</td>
                  <td>Quelques jours si le contrat existe déjà ; davantage s'il faut l'ouvrir</td>
                </tr>
                <tr>
                  <td>Enregistrement de la souscription</td>
                  <td>De quelques jours à quelques semaines après réception des fonds</td>
                  <td>À la date de valeur prévue par le contrat pour l'arbitrage ou le versement</td>
                </tr>
                <tr>
                  <td>Délai de jouissance</td>
                  <td>Souvent de trois à six mois, selon la note d'information</td>
                  <td>Fixé par l'assureur ; il peut différer de celui de la SCPI</td>
                </tr>
                <tr>
                  <td>Premier revenu</td>
                  <td>À la première distribution qui suit l'entrée en jouissance</td>
                  <td>Crédité sur le contrat, selon la périodicité de l'assureur</td>
                </tr>
                <tr>
                  <td>Sortie</td>
                  <td>Délai non garanti : retrait ou marché secondaire</td>
                  <td>Rachat ou arbitrage, dans les délais contractuels de l'assureur</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces délais sont des ordres de grandeur ; seuls ceux de la note d'information et des
            conditions du contrat vous engagent.
          </p>

          <h3>Peut-on se rétracter après avoir souscrit ?</h3>
          <p>
            Cela dépend du cadre. Pour une assurance-vie ou un contrat de capitalisation, vous
            disposez de trente jours calendaires à compter du moment où vous êtes informé de la
            conclusion du contrat pour y renoncer, par lettre recommandée, et être remboursé des
            sommes versées (article L132-5-1 du Code des assurances). Ce droit porte sur le
            contrat à son ouverture, pas sur chaque arbitrage ultérieur vers une SCPI. Un droit
            de renonciation existe aussi à l'ouverture d'un PER assurantiel.
          </p>
          <p>
            Pour des parts achetées en direct, il n'existe pas de droit général comparable : une
            fois la souscription enregistrée, on ne revient en arrière qu'en revendant. Si vous
            avez été démarché, le Code monétaire et financier prévoit des délais de réflexion ou
            de rétractation ; leur durée et leurs conditions figurent sur le bulletin de
            souscription, et il faut les vérifier avant de signer. Si l'achat est financé par un
            crédit, les règles du crédit s'appliquent en plus. Dans tous les cas, la meilleure
            protection reste de ne rien signer le jour de la présentation.
          </p>

          <h3>Où demander un avis avant de décider ?</h3>
          <p>
            Trois démarches sont utiles et gratuites. Lisez le guide de l'AMF cité en sources.
            Demandez à deux distributeurs différents leur avis sur la même SCPI, et comparez ce
            que chacun vous dit des risques. Enfin, replacez la décision dans votre trajectoire de
            retraite : quel revenu vous manquera, à partir de quand, et quelle part de votre
            patrimoine peut rester immobilisée. C'est l'objet de notre{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>, qui ne porte pas
            sur un produit mais sur ce cadrage ; vous pouvez aussi nous écrire depuis la page{" "}
            <a href="/contact">contact</a>. Si une SCPI en assurance-vie ou en PER s'avère
            cohérente avec votre situation, nous pourrons l'étudier ensemble ; sinon, nous vous
            le dirons.
          </p>
          <p>
            Pour approfondir une souscription accompagnée, vous pouvez consulter{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="sponsored noopener noreferrer">scpirentable.fr</a>
            , lien vers un site partenaire du réseau auquel est affilié notre site : cette mention
            n'est ni un classement ni une recommandation d'achat, et n'a pas d'incidence sur le contenu
            de ce guide. L'adéquation d'un produit à votre situation relève d'un conseil
            personnalisé.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Choisir sur le taux le plus élevé.</strong> Un taux élevé peut refléter un
              risque plus grand, des réserves consommées ou un prix de part déjà en baisse.
            </li>
            <li>
              <strong>Ignorer le prix de part.</strong> Il peut baisser : le capital n'est pas
              garanti.
            </li>
            <li>
              <strong>Confondre TOF et taux de distribution.</strong> Le premier mesure la santé
              locative, le second le revenu versé.
            </li>
            <li>
              <strong>Sous-estimer la liquidité.</strong> Un retrait n'est pas garanti : en 2026,
              l'ASPIM relevait {M.partsEnAttenteS12026Pct.toLocaleString("fr-FR")} % de la capitalisation
              en attente de retrait au 30 juin.
            </li>
            <li>
              <strong>Mettre tout son capital dans une seule SCPI.</strong> Un portefeuille
              concentré expose à un seul gestionnaire et à une seule stratégie.
            </li>
            <li>
              <strong>Emprunter sans test de résistance.</strong> Voir{" "}
              <a href="/guide/scpi-a-credit-ou-comptant">SCPI à crédit ou comptant</a>.
            </li>
            <li>
              <strong>Oublier la fiscalité.</strong> Les revenus sont imposés à votre tranche
              marginale : <a href="/guide/scpi-fiscalite-revenus-plus-values">fiscalité des SCPI</a>.
            </li>
          </ul>

          <h2 id="tableau">Quand souscrire, quand attendre</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Piste de réflexion</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Horizon long, capital qui n'est pas nécessaire à court terme, réserve déjà constituée</td>
                  <td>Une souscription progressive peut se discuter, après lecture du DIC.</td>
                </tr>
                <tr>
                  <td>Besoin possible du capital dans les prochaines années</td>
                  <td>Attendre : la sortie n'est pas garantie.</td>
                </tr>
                <tr>
                  <td>Le seul argument est un taux de distribution élevé</td>
                  <td>Attendre et comparer les dix points de la check-list.</td>
                </tr>
                <tr>
                  <td>Déjà beaucoup d'immobilier dans le patrimoine</td>
                  <td>Réfléchir à la diversification avant d'en ajouter.</td>
                </tr>
                <tr>
                  <td>Imposition élevée</td>
                  <td>Étudier la détention en assurance-vie ou PER, qui change la fiscalité.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="prudence">Quels risques garder en tête en 2026 ?</h2>
          <p>
            Une SCPI comporte cinq risques, que le document d'informations clés décrit et qu'il
            faut avoir acceptés avant de signer :
          </p>
          <ul>
            <li>
              <strong>La perte en capital.</strong> Le prix de part peut baisser, et il l'a fait
              pour une partie du marché depuis 2023.
            </li>
            <li>
              <strong>La baisse des revenus.</strong> La distribution dépend des loyers encaissés ;
              elle n'est ni fixe ni garantie.
            </li>
            <li>
              <strong>La liquidité.</strong> La revente des parts peut prendre des mois, voire
              davantage, si les demandes de retrait dépassent les souscriptions.
            </li>
            <li>
              <strong>La concentration.</strong> Un secteur, un pays ou quelques locataires
              peuvent peser lourd dans le patrimoine.
            </li>
            <li>
              <strong>Le levier.</strong> La dette de la SCPI, et le crédit que vous souscririez
              vous-même, amplifient les pertes comme les gains.
            </li>
          </ul>
          <p>
            Le marché des SCPI a traversé une phase de tension : selon l'ASPIM, le prix de part
            moyen a reculé de {pct1(Math.abs(M.variationPrixPart2025))} en 2025 et de{" "}
            {pct1(Math.abs(M.variationPrixPartS12026))} au premier semestre 2026, et{" "}
            {M.partsEnAttenteS12026Pct.toLocaleString("fr-FR")} % de la capitalisation attendait un
            retrait au 30 juin 2026 ({M.partsEnAttenteS12026Md.toLocaleString("fr-FR")} milliards
            d'euros). D'après les reprises par la presse spécialisée des statistiques ASPIM-IEIF
            publiées en novembre 2026, le montant des parts en attente restait de l'ordre de deux
            milliards d'euros au 30 septembre ; nous n'avons pas pu consulter le communiqué
            lui-même, et ce chiffre reste à vérifier à la source. Ces données évoluent à chaque
            publication ; elles ne disent rien de l'avenir.
            La fiscalité peut aussi évoluer avec la loi de finances pour 2027 : vérifiez les
            règles en vigueur au moment de souscrire.
          </p>
          <p>
            Prudence ne veut pas dire abstention : elle veut dire ne pas souscrire sous la pression,
            lire les documents et mesurer ce que l'on peut perdre.
          </p>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Quelle est la meilleure SCPI en 2026 ?</h3>
          <p>
            Aucune réponse honnête ne peut désigner un nom : la meilleure SCPI dépend de votre
            objectif, de votre horizon et de votre fiscalité, et les performances passées ne
            préjugent pas des performances futures. Utilisez la check-list ci-dessus pour comparer
            deux ou trois SCPI sur des critères objectifs.
          </p>

          <h3>Quelle est la SCPI la plus rentable ?</h3>
          <p>
            Le rendement d'une année ne dit rien de la suivante, et un taux élevé peut cacher un
            risque plus grand. Comparez la performance globale sur plusieurs années, le TOF, le
            prix de part et la part de distribution issue des loyers.
          </p>

          <h3>Quels sont les risques d'une SCPI ?</h3>
          <p>
            Perte en capital (baisse du prix de part), revenus variables, liquidité limitée, risque
            lié à la stratégie et à l'endettement éventuel. Le DIC les décrit : lisez-le avant
            souscription.
          </p>

          <h3>Quel est le montant minimum pour investir en SCPI ?</h3>
          <p>
            Il varie selon la SCPI, le plus souvent le prix d'une part ou d'un petit nombre de
            parts, avec parfois un minimum de souscription. L'information figure dans la note
            d'information.
          </p>

          <h3>Qu'est-ce que le délai de jouissance ?</h3>
          <p>
            Période entre la souscription et le début de perception des revenus, généralement de
            quelques mois et propre à chaque SCPI. Elle réduit le rendement la première année.
          </p>

          <h3>Que signifie le label ISR pour une SCPI ?</h3>
          <p>
            Il atteste une démarche d'investissement socialement responsable, définie par un
            cahier des charges. Il ne garantit ni un meilleur rendement ni une moindre
            volatilité : c'est un critère de choix parmi d'autres.
          </p>

          <h3>Peut-on vendre ses parts de SCPI quand on veut ?</h3>
          <p>
            Non : selon le type de SCPI, la sortie passe par le retrait ou par le marché
            secondaire, sans garantie de délai ni de prix. Voir la section « Quels risques garder en tête en 2026 ? ».
          </p>

          <h3>Vaut-il mieux acheter une SCPI en direct ou dans une assurance-vie ?</h3>
          <p>
            En direct, vous percevez les loyers et vous payez l'impôt chaque année ; dans une
            assurance-vie, les loyers restent dans le contrat et l'impôt est reporté au rachat,
            mais vous payez les frais du contrat. Plus votre taux d'imposition est élevé et moins
            vous avez besoin du revenu tout de suite, plus l'assurance-vie se justifie.
          </p>

          <h3>Combien faut-il de SCPI différentes ?</h3>
          <p>
            Il n'existe pas de règle. Répartir une somme entre trois à cinq SCPI de sociétés de
            gestion et de stratégies différentes réduit le risque lié à un seul gestionnaire,
            sans supprimer le risque du marché immobilier lui-même. Au-delà, le suivi devient
            lourd pour un bénéfice limité.
          </p>

          <h3>Quelle part de son épargne peut-on placer en SCPI ?</h3>
          <p>
            Cela dépend du reste de votre patrimoine. Comptez d'abord l'immobilier que vous
            possédez déjà, résidence principale comprise, puis l'épargne dont vous pourriez avoir
            besoin dans les prochaines années : la SCPI ne devrait porter que sur ce qui peut
            rester immobilisé huit à dix ans. Voir{" "}
            <a href="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition">
              comment répartir son épargne
            </a>.
          </p>

          <h3>Une SCPI sans frais d'entrée est-elle plus intéressante ?</h3>
          <p>
            Pas forcément. Elle évite de perdre une partie du capital à la souscription, ce qui
            compte si vous revendez tôt. En contrepartie, ses frais annuels sont plus élevés, et
            des frais de sortie s'appliquent souvent les premières années. Sur une détention
            longue, l'avantage peut s'inverser.
          </p>

          <h3>Peut-on acheter des parts de SCPI par versements mensuels ?</h3>
          <p>
            Oui, de nombreuses SCPI à capital variable acceptent des versements programmés, y
            compris par fractions de part, et la plupart des contrats d'assurance-vie permettent
            des versements réguliers sur leurs unités de compte immobilières. Chaque versement
            supporte les frais d'entrée et son propre délai de jouissance.
          </p>

          <h3>Que se passe-t-il si la société de gestion fait faillite ?</h3>
          <p>
            Les immeubles appartiennent à la SCPI, donc aux associés, et non à la société de
            gestion ; un dépositaire contrôle les actifs. Les associés peuvent désigner une autre
            société de gestion. Le risque principal d'une SCPI reste la valeur des immeubles et
            des loyers, pas la solvabilité du gérant.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Choisir une SCPI revient moins à désigner la gagnante qu'à éliminer les mauvaises
            raisons de souscrire : un taux isolé, une plaquette, la pression d'un conseiller. La
            check-list de ce guide force à regarder le risque, les frais, la liquidité et ce que
            contient réellement la distribution.
          </p>
          <p>
            Ne pas faire ce travail a un coût précis : des frais d'entrée absorbés pendant des
            années, un capital bloqué au mauvais moment, ou une distribution qui baisse quand on
            comptait dessus.
          </p>
          <p>
            La suite logique tient en trois décisions, dans cet ordre : l'usage que vous attendez
            de ce capital, le cadre de détention, puis deux ou trois SCPI comparées sur les dix
            points de la check-list. Notre rôle, comme intermédiaire en assurance, se limite à
            l'assurance-vie, au contrat de capitalisation et au PER : nous pouvons vous aider à
            juger si des unités de compte immobilières y ont leur place, et dans quelle
            proportion.
          </p>
          <p>
            Si vous hésitez encore entre SCPI et un bien meublé, voyez{" "}
            <a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</a>.
            Pour replacer l'immobilier dans votre trajectoire globale, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> sert à poser le
            cadre.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li>
              <a href="/guide/scpi-preparer-sa-retraite">SCPI pour préparer sa retraite</a> : le
              fonctionnement du placement et sa place dans un budget de retraite, à lire si vous
              découvrez le sujet.
            </li>
            <li>
              <a href="/guide/scpi-assurance-vie-ou-per">SCPI en assurance-vie ou PER</a> : pour
              trancher la question de l'enveloppe une fois la SCPI jugée.
            </li>
            <li>
              <a href="/guide/meilleure-assurance-vie-retraite">Quelle assurance-vie pour la retraite ?</a>{" "}
              et <a href="/guide/quel-est-le-meilleur-per">quel est le meilleur PER ?</a> : pour
              choisir le contrat qui accueillera les unités de compte.
            </li>
            <li>
              <a href="/guide/scpi-a-credit-ou-comptant">SCPI à crédit ou comptant</a>
            </li>
            <li>
              <a href="/guide/scpi-fiscalite-revenus-plus-values">Fiscalité des SCPI : revenus et plus-values</a>
            </li>
            <li>
              <a href="/guide/scpi-ou-lmnp-pour-completer-sa-retraite">SCPI ou LMNP pour compléter sa retraite</a>
            </li>
            <li>
              <a href="/guide/investir-100000-euros-pour-la-retraite">Investir 100 000 € pour la retraite</a>
            </li>
            <li>
              <a href="/guide/immobilier-et-retraite-guide-complet">Immobilier et retraite : le guide complet</a>
            </li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre et décembre 2026, sauf date contraire indiquée :</p>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé ni une
              recommandation d'investissement. Les données de marché citées proviennent de
              communiqués de l'ASPIM et peuvent évoluer. L'exemple chiffré est une illustration
              pédagogique sans valeur de promesse. Un investissement en SCPI présente un risque de
              perte en capital et une liquidité limitée ; les performances passées ne préjugent pas
              des performances futures.
            </p>
          </div>
          <p>
            Pour prolonger cette lecture : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour chiffrer un ordre de grandeur selon vos propres hypothèses et les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Une SCPI se vérifie. Sa place dans votre retraite se construit." />
    </>
  );
}
