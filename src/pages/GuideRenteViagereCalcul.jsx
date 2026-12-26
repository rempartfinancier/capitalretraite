import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { DECUMULATION, RENTE_VIAGERE, euros } from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const D = DECUMULATION;
const R = RENTE_VIAGERE;
const T = D.tauxConversionRente65;
const CAPITAL = R.capitalIllustratif;
const INFLATION = R.tauxInflationIllustratif;

const pct1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 1 }) + " %";
const nombre1 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const eurosPrecis = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

// ---- Rente = capital × taux de conversion ----
const renteAnnuelle = (capital, taux) => (capital * taux) / 100;
const renteMensuelle = (capital, taux) => renteAnnuelle(capital, taux) / 12;
// Années pour récupérer le capital, sans actualisation : 100 / taux.
const anneesRecuperation = (taux) => 100 / taux;
// Pouvoir d'achat d'une rente non indexée après n années : 1 / (1 + i)^n.
const pouvoirAchat = (n) => 1 / Math.pow(1 + INFLATION / 100, n);

const scenarios = [
  { cle: "min", libelle: "Taux bas", taux: T.min },
  { cle: "defaut", libelle: "Taux central", taux: T.defaut },
  { cle: "max", libelle: "Taux haut", taux: T.max },
];

const rente = renteAnnuelle(CAPITAL, T.defaut);
const horizonCentral = R.horizonsErosion[R.horizonsErosion.length - 1];

const sources = [
  {
    label: "Service-Public.gouv.fr — Particuliers, rubrique Retraite (rente viagère, épargne retraite)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits",
  },
  {
    label: "Légifrance — Code des assurances (dispositions relatives aux opérations viagères et aux tables de mortalité)",
    url: "https://www.legifrance.gouv.fr/",
  },
  {
    label: "AMF — Épargnants : assurance-vie et produits d'épargne (Autorité des marchés financiers)",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
  {
    label: "INSEE — Espérance de vie, séries démographiques",
    url: "https://www.insee.fr/",
  },
  {
    label: "Impots.gouv.fr — Particuliers, rentes viagères et épargne retraite",
    url: "https://www.impots.gouv.fr/particulier",
  },
];

export default function GuideRenteViagereCalcul() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Rente viagère</span>
          <h1>Rente viagère : comment est calculé le montant ? Le taux de conversion</h1>
          <p className="sub">
            Le montant est un capital multiplié par un taux. Nous expliquons ce qui fait varier ce taux
            et comment comparer deux offres. Mis à jour en {R.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> rente annuelle ={" "}
              <em>capital converti × taux de conversion</em>. Le taux dépend de
              l'âge au moment de la conversion, des tables de mortalité, du taux technique, des
              frais du contrat et des options choisies. À {R.ageConversionIllustratif} ans et sans
              option, les barèmes vont d'environ {T.min} % à{" "}
              {T.max} % (ordre de grandeur, à confirmer auprès de l'assureur). Sur {euros(CAPITAL)}, cela donne de{" "}
              {euros(renteAnnuelle(CAPITAL, T.min))} à {euros(renteAnnuelle(CAPITAL, T.max))} par
              an. Si la rente n'est pas indexée, l'inflation réduit son pouvoir d'achat au fil des ans.
            </p>
          </div>

          <p>
            Imaginons Martine, une retraitée fictive de 64 ans, qui reçoit les courriers de deux
            assureurs. L'un lui propose une rente de{" "}
            {euros(renteAnnuelle(CAPITAL, T.min))} par an pour un capital de {euros(CAPITAL)}, l'autre
            {" "}
            {euros(renteAnnuelle(CAPITAL, T.max))}. La seconde offre paraît meilleure, mais on ne peut
            pas encore le dire. Il se peut que la première prévoie une réversion ou une indexation, et
            que les frais diffèrent.
          </p>
          <p>
            Ce guide vous donne de quoi lire ces chiffres et comparer des offres entre elles.
            Avant de signer, lisez aussi{" "}
            <a href="/guide/inconvenients-rente-viagere">les inconvénients de la rente viagère</a> :
            la conversion est irréversible.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#formule">Comment calcule-t-on le montant d'une rente viagère ?</a></li>
              <li><a href="#facteurs">Qu'est-ce qui fait varier le taux de conversion ?</a></li>
              <li><a href="#exemple">Quelle rente pour {euros(CAPITAL)} converti à {R.ageConversionIllustratif} ans ?</a></li>
              <li><a href="#annees">En combien d'années récupère-t-on son capital ?</a></li>
              <li><a href="#erosion">Que devient une rente non indexée au fil des années ?</a></li>
              <li><a href="#comparer">Comment comparer deux offres de rente ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Que demander à l'assureur ?</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="formule">Comment calcule-t-on le montant d'une rente viagère ?</h2>
          <p>
            On multiplie le capital converti par le taux de conversion. Un taux de {T.defaut} % appliqué à {euros(CAPITAL)} donne {euros(rente)} par an, soit{" "}
            {eurosPrecis(renteMensuelle(CAPITAL, T.defaut))} par mois. Le capital est le montant
            que vous transformez en rente ; le taux est fixé par l'assureur au jour de la
            conversion, selon un barème propre à chaque contrat.
          </p>
          <p>
            Ne confondez pas ce taux avec un rendement. Une partie de chaque versement vous rend votre
            propre capital, l'autre le rémunère, et le tout est réparti sur une durée inconnue, celle
            de votre vie. L'assureur mutualise ce risque entre tous les rentiers : ceux qui vivent
            longtemps sont en partie financés par ceux qui vivent moins longtemps. C'est ainsi qu'il
            peut garantir une rente à vie. C'est aussi pour cela qu'un décès précoce n'est pas
            compensé, sauf option prévue au contrat.
          </p>
          <div className="note">
            <p>
              Les taux de cette page sont des ordres de grandeur à {R.ageConversionIllustratif}{" "}
              ans, sans option de réversion. Seule l'offre chiffrée que vous recevez fait foi.
            </p>
          </div>

          <h2 id="facteurs">Qu'est-ce qui fait varier le taux de conversion ?</h2>
          <p>
            Cinq éléments entrent dans le barème et expliquent que deux offres affichent des montants
            différents pour un même capital.
          </p>
          <ul>
            <li>
              <strong>L'âge à la conversion.</strong> Plus on convertit tard, plus la durée de
              versement attendue est courte, et plus le taux est élevé. Convertir plus tôt donne
              un taux plus bas, mais une rente servie plus longtemps en moyenne.
            </li>
            <li>
              <strong>Les tables de mortalité.</strong> L'assureur s'appuie sur des tables de
              mortalité réglementaires, qui reflètent la durée de versement attendue. Depuis le
              21 décembre 2012 (arrêt « Test-Achats » de la Cour de justice de l'Union européenne,
              Code des assurances, art. L. 111-7), le sexe ne peut plus servir à différencier les
              tarifs et les prestations des contrats conclus depuis cette date : à capital, âge et
              options égaux, une femme et un homme se voient appliquer le même barème. Seuls
              certains contrats plus anciens peuvent encore comporter des barèmes distincts.
            </li>
            <li>
              <strong>Le taux technique.</strong> C'est le rendement que l'assureur suppose pour
              placer le capital converti. Plus il est élevé, plus la rente de départ est élevée, et
              réciproquement. Il dépend en partie des taux d'intérêt de long terme au moment de la
              conversion.
            </li>
            <li>
              <strong>Les frais.</strong> Les frais de gestion de la rente, les frais à la conversion et la
              marge de l'assureur réduisent le taux net. Cherchez-les dans les conditions
              générales et demandez-les par écrit.
            </li>
            <li>
              <strong>Les options.</strong> Réversion au profit d'un conjoint, annuités garanties
              (le versement est maintenu pendant une durée minimale même en cas de décès précoce),
              indexation de la rente : chacune a un coût, qui se traduit par un taux de départ plus
              bas. Notre guide sur{" "}
              <a href="/guide/inconvenients-rente-viagere">les inconvénients de la rente viagère</a>{" "}
              compare ces options.
            </li>
          </ul>

          <h2 id="exemple">Quelle rente pour {euros(CAPITAL)} converti à {R.ageConversionIllustratif} ans ?</h2>
          <p>
            Prenons un capital de {euros(CAPITAL)} converti à {R.ageConversionIllustratif} ans, sans
            réversion, avec trois taux pris dans la fourchette :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Scénario</th>
                  <th>Taux de conversion</th>
                  <th>Rente annuelle</th>
                  <th>Rente mensuelle</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s) => (
                  <tr key={s.cle}>
                    <td>{s.libelle}</td>
                    <td>{pct1(s.taux)}</td>
                    <td>{euros(renteAnnuelle(CAPITAL, s.taux))}</td>
                    <td>{eurosPrecis(renteMensuelle(CAPITAL, s.taux))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Ces montants sont bruts, avant impôt et prélèvements sociaux. Entre le taux bas et le
            taux haut, l'écart est de {euros(renteAnnuelle(CAPITAL, T.max) - renteAnnuelle(CAPITAL, T.min))}{" "}
            par an pour le même capital, et il dure toute la vie. Faites donc chiffrer plusieurs offres.
            Pour l'impôt à déduire, voir notre guide sur{" "}
            <a href="/guide/fiscalite-rente-viagere-titre-onereux">
              la fiscalité de la rente viagère à titre onéreux
            </a>
            .
          </p>

          <h2 id="annees">En combien d'années récupère-t-on son capital ?</h2>
          <p>
            Divisez 100 par le taux de conversion : vous obtenez le nombre
            d'années de rente nécessaires pour percevoir un total égal au capital converti. À{" "}
            {pct1(T.defaut)}, il faut 100 ÷ {T.defaut} = {nombre1(anneesRecuperation(T.defaut))} ans.
            Ce calcul est « non actualisé » : il ignore l'inflation et le rendement que le capital
            aurait pu produire ailleurs.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Taux de conversion</th>
                  <th>Années pour égaler le capital</th>
                  <th>Âge atteint (conversion à {R.ageConversionIllustratif} ans)</th>
                </tr>
              </thead>
              <tbody>
                {scenarios.map((s) => (
                  <tr key={s.cle}>
                    <td>{pct1(s.taux)}</td>
                    <td>{nombre1(anneesRecuperation(s.taux))} ans</td>
                    <td>{nombre1(R.ageConversionIllustratif + anneesRecuperation(s.taux))} ans</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Pour situer ces durées, l'espérance de vie à {R.ageConversionIllustratif} ans est
            d'environ {D.esperanceVie65.femmes} ans pour les femmes et {D.esperanceVie65.hommes} ans
            pour les hommes (INSEE, données 2023-2024). Avec le taux central, le seuil
            des {nombre1(anneesRecuperation(T.defaut))} ans se situe entre ces deux repères : en
            moyenne, une femme le dépasse et un homme s'en approche. Vous pouvez vivre bien moins ou
            bien plus longtemps, et la rente sert justement à couvrir cette incertitude. Prenez donc
            ce seuil comme une mesure de ce que vous échangez : un capital disponible contre un
            revenu garanti à vie.
          </p>

          <h2 id="erosion">Que devient une rente non indexée au fil des années ?</h2>
          <p>
            Une rente non indexée est versée pour le même montant nominal jusqu'au bout. Son pouvoir
            d'achat, lui, baisse avec la hausse des prix : après n années, il vaut 1 ÷ (1 + i)
            <sup>n</sup>, où i est le taux d'inflation annuel moyen. Avec une inflation supposée
            de {pct1(INFLATION)} par an, la rente de {euros(rente)}{" "}
            par an à taux central évolue ainsi :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Horizon</th>
                  <th>Pouvoir d'achat restant</th>
                  <th>Rente de {euros(rente)} équivalant à, en euros d'aujourd'hui</th>
                </tr>
              </thead>
              <tbody>
                {R.horizonsErosion.map((n) => (
                  <tr key={n}>
                    <td>{n} ans</td>
                    <td>{pct1(pouvoirAchat(n) * 100)}</td>
                    <td>{euros(rente * pouvoirAchat(n))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Au bout de {horizonCentral} ans, la même somme nominale n'achète plus que{" "}
            {pct1(pouvoirAchat(horizonCentral) * 100)} de ce qu'elle achetait au départ. Personne ne
            connaît le rythme réel de l'inflation à venir, et l'érosion peut être plus ou moins forte
            que dans ce tableau. Certains contrats proposent une rente indexée, avec un taux de départ
            plus bas. Faites chiffrer cette option avant de l'écarter ou de la retenir.
          </p>

          <h2 id="comparer">Comment comparer deux offres de rente ?</h2>
          <p>
            Deux taux bruts recouvrent souvent des produits différents. Vérifiez ces cinq points sur
            chaque offre avant de les comparer.
          </p>
          <ol>
            <li>
              <strong>Les options.</strong> Demandez le même capital, le même âge, la même réversion, les
              mêmes annuités garanties et la même indexation. Sinon, l'écart vient peut-être
              seulement des options.
            </li>
            <li>
              <strong>Le montant net de frais.</strong> Demandez le détail des frais de conversion
              et de gestion, et le taux technique retenu.
            </li>
            <li>
              <strong>La rente de départ et son évolution.</strong> Un taux plus bas avec indexation
              peut, selon l'inflation, rattraper une rente plus élevée non indexée ; la comparaison
              dépend de l'horizon retenu, comme le montre le tableau d'érosion ci-dessus.
            </li>
            <li>
              <strong>La solidité de l'assureur et la nature du contrat.</strong> Renseignez-vous
              sur l'organisme, ses garanties et les conditions générales avant de signer.
            </li>
            <li>
              <strong>La part du capital convertie.</strong> Rien ne vous oblige à tout convertir : ce que
              vous gardez reste disponible. Notre comparatif{" "}
              <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère ou retraits programmés</a>{" "}
              aide à fixer le partage, et la page{" "}
              <a href="/strategies/decumulation">décumulation</a> explique dans quel ordre puiser dans
              ses placements.
            </li>
          </ol>
          <p>
            Le <a href="/simulateur-retraite">simulateur de retraite</a> vous donne une première idée du
            revenu à compléter, avant de demander des offres. Si vous n'avez pas encore constitué ce
            capital, la page <a href="/retraite-par-capitalisation">retraite par capitalisation</a>{" "}
            explique comment l'épargner, avec un risque de perte en capital pendant cette phase.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Comment calculer le montant d'une rente viagère à partir d'un capital ?</h3>
          <p>
            Multipliez le capital converti par le taux de conversion proposé par l'assureur. Avec un
            taux de {pct1(T.defaut)}, {euros(CAPITAL)} donnent {euros(rente)} par an. Le taux exact
            figure dans l'offre ou la simulation du contrat.
          </p>
          <h3>Quel est le taux de conversion d'une rente viagère à 65 ans ?</h3>
          <p>
            Sans option, les barèmes à {R.ageConversionIllustratif} ans se
            situent entre {pct1(T.min)} et {pct1(T.max)} environ, selon l'assureur et le contrat
            (estimation, {R.maj}). Le taux exact est celui de l'offre chiffrée que vous recevez.
          </p>
          <h3>La rente d'une femme est-elle différente de celle d'un homme ?</h3>
          <p>
            Non, pour les contrats conclus depuis le 21 décembre 2012 : la réglementation interdit
            de différencier tarifs et prestations selon le sexe (Code des assurances, art. L. 111-7).
            À capital, âge et options égaux, le barème est le même. Des contrats plus anciens peuvent
            encore appliquer des barèmes distincts : demandez-le à l'assureur.
          </p>
          <h3>La réversion fait-elle baisser la rente ?</h3>
          <p>
            Oui, en général : prévoir qu'une partie de la rente continuera d'être versée au
            conjoint survivant rend le versement attendu plus long, donc le taux de départ plus bas.
            Le pourcentage de réversion et l'écart exact se lisent dans l'offre.
          </p>
          <h3>Une rente viagère est-elle indexée sur l'inflation ?</h3>
          <p>
            Pas systématiquement. Beaucoup de rentes sont servies pour un montant nominal fixe ;
            l'indexation, lorsqu'elle existe, est une option prévue au contrat, avec un taux de
            départ plus bas. Le tableau d'érosion, plus haut, montre ce que l'absence d'indexation
            change sur la durée.
          </p>
          <h3>Au bout de combien de temps récupère-t-on son capital en rente viagère ?</h3>
          <p>
            Il faut {nombre1(anneesRecuperation(T.defaut))}{" "}
            ans à {pct1(T.defaut)} (100 ÷ taux). Ce calcul ne tient compte ni de l'inflation ni de ce
            que le capital aurait rapporté ailleurs. Il ne suffit donc pas pour dire si la rente est
            « rentable ».
          </p>
          <h3>Peut-on obtenir une rente plus élevée en attendant ?</h3>
          <p>
            Convertir plus tard donne en général un taux plus élevé, puisque la durée de versement
            attendue est plus courte. Il vous faut d'autres revenus entre-temps, et les taux d'intérêt,
            qui influencent le barème, peuvent baisser d'ici là. Voir aussi{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>

          <h2 id="synthese">Que demander à l'assureur ?</h2>
          <p>
            Demandez à plusieurs assureurs une offre écrite pour le même capital, avec les mêmes
            options, le détail des frais et le taux technique. Faites chiffrer la rente avec et sans
            indexation, puis avec et sans réversion si vous êtes en couple. Vous verrez alors le prix
            de chaque option, et vous pourrez choisir la part du capital à convertir selon les
            dépenses que cette rente doit couvrir.
          </p>
          <p>
            Vous voulez en parler avec vos chiffres sous les yeux ? Le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> est fait pour cela.
            Et si vous ne savez pas encore quelle pension vous toucherez, commencez par les pages
            consacrées aux <a href="/salaries">salariés</a>, aux{" "}
            <a href="/independants">indépendants</a> et aux{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en {R.maj} :</p>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les taux, les
              espérances de vie et les montants cités sont des ordres de grandeur. Les exemples sont
              fictifs et reposent sur les hypothèses affichées, y compris pour l'inflation.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Vous avez reçu une offre de rente ? Regardons-la ensemble." />
    </>
  );
}
