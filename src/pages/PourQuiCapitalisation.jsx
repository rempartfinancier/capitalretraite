import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";

const questions = [
  "Ai-je vérifié mon relevé de carrière, et corrigé les éventuelles erreurs ?",
  "Ai-je assez d'épargne de précaution pour faire face à un imprévu sans toucher à mes placements ?",
  "Ai-je des dettes coûteuses qu'il serait plus utile de rembourser en premier ?",
  "Quelle part de mon épargne puis-je laisser immobilisée plusieurs années sans en avoir besoin ?",
  "Comment réagirais-je si mon épargne perdait temporairement de la valeur ?",
  "Combien me manquerait-il chaque mois à la retraite, et à partir de quand ?",
  "Ai-je assez d'années devant moi pour laisser passer une baisse des marchés ?",
  "Mon conjoint et moi avons-nous coordonné nos efforts d'épargne et notre protection ?",
  "Ai-je comparé avec d'autres solutions, comme racheter des trimestres ou travailler plus longtemps ?",
  "Ai-je compris les frais, les conditions de sortie et la fiscalité de chaque contrat envisagé ?",
];

export default function PourQuiCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Pour qui</span>
          <h1>Pour qui la retraite par capitalisation est-elle adaptée, et pour qui pas ?</h1>
          <p className="sub">
            Épargner pour sa retraite n'est pas une obligation, et tout le monde n'y a pas intérêt tout de suite. À qui cela convient, et dans quels cas d'autres priorités passent avant.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <p>
            La retraite par capitalisation consiste à épargner pendant la vie active pour disposer d'un capital, puis d'un revenu qui s'ajoute à la pension. La pension par répartition reste la base de vos revenus. Si vous avez de quoi épargner régulièrement et plusieurs années devant vous, elle peut être utile. Sans réserve pour les imprévus ou avec un crédit cher à rembourser, elle peut attendre, et s'y lancer trop tôt est même risqué. Pour une vue d'ensemble, lisez d'abord la page{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link>.
          </p>

          <h2>À qui la capitalisation peut convenir</h2>
          <ul>
            <li>
              <strong>Le cadre du privé.</strong> Plus le salaire est élevé, plus la part couverte par les régimes obligatoires tend à diminuer. L'écart à combler peut justifier une épargne dédiée. Voir{" "}
              <Link to="/guide/retraite-complementaire-agirc-arrco-cadres-calcul">
                la retraite complémentaire des cadres
              </Link>
              .
            </li>
            <li>
              <strong>Le fonctionnaire.</strong> La pension est calculée sur le traitement
              indiciaire, en laissant de côté la plus grande partie des primes. Si elles pèsent dans votre rémunération, l'écart peut être sensible. Voir{" "}
              <Link to="/guide/retraite-fonctionnaires-completer">
                compléter la retraite d'un fonctionnaire
              </Link>
              .
            </li>
            <li>
              <strong>L'indépendant.</strong> Ses régimes obligatoires et ses possibilités de déduction ne sont pas ceux d'un salarié. Voir{" "}
              <Link to="/guide/retraite-independants-per-ou-madelin">
                PER ou Madelin pour les indépendants
              </Link>
              .
            </li>
            <li>
              <strong>Le couple.</strong> Deux carrières, deux dates de départ, parfois deux tranches d'imposition : mieux vaut décider ensemble qui épargne quoi, et où. Voir{" "}
              <Link to="/guide/epargne-retraite-en-couple-et-transmission">
                épargne retraite en couple
              </Link>
              .
            </li>
          </ul>
          <p>
            Quel que soit votre statut, il vous faut plusieurs années devant vous, de quoi épargner chaque mois sans mettre votre budget en difficulté, et assez de sang-froid pour ne pas tout vendre à la première baisse. Une tranche marginale d'imposition élevée rend en plus certains avantages fiscaux intéressants.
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
                    Certains placements sont bloqués, ou plus imposés si vous sortez trop tôt.
                  </td>
                </tr>
                <tr>
                  <td>Aversion à toute fluctuation</td>
                  <td>
                    Si vous ne supportez pas l'idée d'une baisse, même temporaire, évitez les supports exposés aux marchés. Le rendement attendu sera plus faible.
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
                    Tant qu'il peut contenir des erreurs, impossible de chiffrer l'écart, donc l'objectif d'épargne. Commencez par là.
                  </td>
                </tr>
                <tr>
                  <td>Une autre solution plus efficace</td>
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
            compare les deux. Vous pouvez aussi consulter{" "}
            <Link to="/guide/surcote-decote-retraite">surcote et décote</Link> ou{" "}
            <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">le cumul emploi-retraite</Link>
            .
          </p>

          <h2>Les risques à connaître avant de commencer</h2>
          <ul>
            <li>
              <strong>Perte en capital :</strong> selon les supports, la valeur peut baisser,
              parfois durablement.
            </li>
            <li>
              <strong>Inflation :</strong> si votre capital progresse moins vite que les prix, il perd du pouvoir d'achat.
            </li>
            <li>
              <strong>Longévité :</strong> si la retraite dure plus longtemps que prévu, le capital peut s'épuiser avant vous.
            </li>
            <li>
              <strong>Illiquidité :</strong> certains placements sont bloqués, comme le PER, ou longs à revendre, comme l'immobilier.
            </li>
            <li>
              <strong>Frais :</strong> prélevés chaque année, ils finissent par peser lourd sur le résultat final.
            </li>
            <li>
              <strong>Changement de règles fiscales :</strong> les avantages d'aujourd'hui peuvent
              évoluer.
            </li>
          </ul>

          <h2>Dix questions à vous poser</h2>
          <p>
            Si vous hésitez sur plusieurs d'entre elles, réglez ces points avant de verser quoi que
            ce soit.
          </p>
          <ol>
            {questions.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ol>
          {/* À COMPLÉTER : critères éventuels d'accompagnement (montant minimal d'épargne, profils non pris en charge) à communiquer au visiteur */}
          <p>
            Les critères d'accompagnement, le cas échéant, sont précisés par écrit avant tout
            engagement. Pour en savoir plus, voyez{" "}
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
