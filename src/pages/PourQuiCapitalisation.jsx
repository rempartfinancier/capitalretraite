import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";

const questions = [
  "Ai-je vérifié mon relevé de carrière, et corrigé les éventuelles erreurs ?",
  "Ai-je une épargne de précaution suffisante pour affronter un imprévu sans toucher à mes placements ?",
  "Ai-je des dettes coûteuses qu'il serait plus utile de rembourser en premier ?",
  "Quelle part de mon épargne puis-je laisser immobilisée plusieurs années sans en avoir besoin ?",
  "Comment réagirais-je si mon épargne perdait temporairement de la valeur ?",
  "Quel revenu complémentaire me manquerait réellement à la retraite, et à partir de quand ?",
  "Mon horizon est-il assez long pour absorber les fluctuations des marchés ?",
  "Mon conjoint et moi avons-nous coordonné nos efforts d'épargne et notre protection ?",
  "Ai-je comparé l'effet d'un autre levier, comme racheter des trimestres ou travailler plus longtemps ?",
  "Ai-je compris les frais, les conditions de sortie et la fiscalité de chaque enveloppe envisagée ?",
];

export default function PourQuiCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comprendre — pour qui</span>
          <h1>Pour qui la retraite par capitalisation est-elle adaptée, et pour qui pas ?</h1>
          <p className="sub">
            Construire une retraite par capitalisation n'est ni une obligation ni une solution
            universelle. Voici les situations où la démarche a du sens, et celles où d'autres
            priorités passent avant.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <p>
            La retraite par capitalisation se construit en complément de la retraite par
            répartition, qui reste le socle de vos revenus. Elle consiste à épargner pendant la
            vie active pour disposer d'un capital, puis d'un revenu complémentaire. Cette démarche
            est utile quand elle correspond à votre situation. Elle est inutile, voire risquée,
            lorsqu'elle est engagée trop tôt dans le désordre. Pour une vue d'ensemble, lisez
            d'abord la page{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link>.
          </p>

          <h2>Les profils pour lesquels la démarche est pertinente</h2>
          <p>
            Les pistes ci-dessous sont des repères généraux, pas une recommandation personnalisée.
          </p>
          <ul>
            <li>
              <strong>Le cadre du privé.</strong> Plus les revenus d'activité sont élevés, plus la
              part couverte par les régimes obligatoires tend à diminuer. L'écart à combler peut
              justifier une épargne dédiée. Voir{" "}
              <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">
                la retraite complémentaire des cadres
              </Link>
              .
            </li>
            <li>
              <strong>Le fonctionnaire.</strong> La pension est calculée sur le traitement
              indiciaire, hors primes pour l'essentiel. Si les primes pèsent dans la rémunération,
              l'écart peut être sensible. Voir{" "}
              <Link to="/guide/retraite-fonctionnaires-completer">
                compléter la retraite d'un fonctionnaire
              </Link>
              .
            </li>
            <li>
              <strong>L'indépendant.</strong> Les régimes obligatoires et les possibilités de
              déduction diffèrent des salariés. Voir{" "}
              <Link to="/guide/retraite-independants-per-ou-madelin">
                PER ou Madelin pour les indépendants
              </Link>
              .
            </li>
            <li>
              <strong>Le couple.</strong> Deux carrières, deux horizons, parfois deux fiscalités :
              l'épargne peut se répartir de façon cohérente. Voir{" "}
              <Link to="/guide/epargne-retraite-en-couple-et-transmission">
                épargne retraite en couple
              </Link>
              .
            </li>
          </ul>
          <p>
            Dans tous les cas, certains traits rendent la démarche plus cohérente : un horizon de
            plusieurs années, une capacité d'épargne régulière qui ne met pas votre budget en
            tension, une tranche marginale d'imposition qui rend certains avantages fiscaux
            intéressants, et la capacité d'accepter des variations de valeur sans vendre dans la
            précipitation.
          </p>

          <h2>Les situations où ce n'est pas adapté, ou pas prioritaire</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Pourquoi la capitalisation peut attendre</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pas d'épargne de précaution</td>
                  <td>
                    Un imprévu vous obligerait à vendre des placements au mauvais moment, voire à
                    payer des pénalités ou des impôts.
                  </td>
                </tr>
                <tr>
                  <td>Dettes coûteuses</td>
                  <td>
                    Rembourser un crédit à taux élevé est souvent plus certain que viser un
                    rendement qui n'est pas garanti.
                  </td>
                </tr>
                <tr>
                  <td>Besoin de liquidité à court terme</td>
                  <td>
                    Certaines enveloppes sont bloquées ou fiscalement pénalisées en cas de sortie
                    anticipée.
                  </td>
                </tr>
                <tr>
                  <td>Aversion à toute fluctuation</td>
                  <td>
                    Si une baisse temporaire vous est insupportable, les supports exposés aux
                    marchés ne vous conviennent pas, et le rendement attendu s'en ressent.
                  </td>
                </tr>
                <tr>
                  <td>Horizon très court</td>
                  <td>
                    Peu de temps pour absorber une baisse des marchés ou pour amortir les frais.
                  </td>
                </tr>
                <tr>
                  <td>Relevé de carrière non vérifié</td>
                  <td>
                    Impossible de chiffrer l'écart réel, donc l'objectif d'épargne. Commencez par
                    cette vérification.
                  </td>
                </tr>
                <tr>
                  <td>Levier plus efficace ailleurs</td>
                  <td>
                    Racheter des trimestres, retarder son départ ou cumuler emploi et retraite peut
                    parfois être plus utile.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Pour ce dernier cas, le guide{" "}
            <Link to="/guide/rachat-de-trimestres-ou-per-que-choisir">
              rachat de trimestres ou PER : que choisir
            </Link>{" "}
            compare les logiques. Vous pouvez aussi consulter{" "}
            <Link to="/guide/surcote-decote-retraite">surcote et décote</Link> ou{" "}
            <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">le cumul emploi-retraite</Link>
            .
          </p>

          <h2>Les risques à avoir en tête avant de commencer</h2>
          <ul>
            <li>
              <strong>Perte en capital :</strong> selon les supports, la valeur peut baisser,
              parfois durablement.
            </li>
            <li>
              <strong>Inflation :</strong> un capital qui ne progresse pas assez perd du pouvoir
              d'achat.
            </li>
            <li>
              <strong>Longévité :</strong> un capital peut s'épuiser si la retraite dure plus
              longtemps que prévu.
            </li>
            <li>
              <strong>Illiquidité :</strong> certaines enveloppes sont bloquées ou difficiles à
              revendre.
            </li>
            <li>
              <strong>Frais :</strong> ils s'accumulent et réduisent le résultat final.
            </li>
            <li>
              <strong>Changement de règles fiscales :</strong> les avantages d'aujourd'hui peuvent
              évoluer.
            </li>
          </ul>

          <h2>Autodiagnostic : dix questions à vous poser</h2>
          <p>
            Ces questions ne remplacent pas une analyse personnalisée. Si vous hésitez sur
            plusieurs d'entre elles, il est probablement préférable de clarifier ces points avant
            d'engager la moindre somme.
          </p>
          <ol>
            {questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
          {/* À COMPLÉTER : critères éventuels d'accompagnement (montant minimal d'épargne, profils non pris en charge) à communiquer au visiteur */}
          <p>
            Les critères d'accompagnement, le cas échéant, sont précisés par écrit avant tout
            engagement. Pour en savoir plus sur la démarche, voyez{" "}
            <Link to="/accompagnement-retraite-capitalisation">l'accompagnement</Link> et{" "}
            <Link to="/comment-nous-travaillons">notre façon de travailler</Link>.
          </p>

          <h2>Guides pour aller plus loin</h2>
          <ul>
            <li>
              <Link to="/guide/combien-faut-il-epargner-pour-la-retraite">
                Combien faut-il épargner pour la retraite
              </Link>
            </li>
            <li>
              <Link to="/guide/preparer-sa-retraite-a-50-ans">Préparer sa retraite à 50 ans</Link>
            </li>
            <li>
              <Link to="/guide/verifier-releve-de-carriere-retraite">
                Vérifier son relevé de carrière
              </Link>
            </li>
            <li>
              <Link to="/simulateur-retraite">Simulateur retraite</Link>
            </li>
          </ul>
        </div>
      </section>

      <AuthorBox />
      <RiskNotice />
      <CtaBanner title="Faire le point avant de décider" />
    </>
  );
}
