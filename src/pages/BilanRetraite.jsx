import { Link } from "react-router-dom";
import { FormBilan } from "../components/Forms.jsx";
import { AuthorBox, RiskNotice } from "../components/Layout.jsx";

export default function BilanRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Bilan retraite capitalisation — sans engagement</span>
          <h1>Bilan retraite capitalisation : situer votre démarche en 15 minutes</h1>
          <p className="sub">
            Un échange en visio pour faire le point : ce que vos régimes obligatoires devraient
            couvrir, l'écart à financer, et la place que peut y prendre une retraite par
            capitalisation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Ce que nous regardons ensemble</h2>
          <ul>
            <li>
              <strong>L'écart à financer</strong> — la différence entre le niveau de vie visé et ce
              que vos régimes obligatoires devraient couvrir, en ordre de grandeur et avec les
              hypothèses affichées.
            </li>
            <li>
              <strong>Vos enveloppes existantes</strong> — PER, assurance-vie, PEA, épargne
              salariale, immobilier : ce que vous avez déjà, ce qui manque, et pourquoi.
            </li>
            <li>
              <strong>Les premières pistes</strong> — versements, clauses, arbitrages simples à
              examiner, sans tout bouleverser.
            </li>
          </ul>

          <h2>Ce que ce bilan n'est pas</h2>
          <ul>
            <li>Ce n'est pas un conseil personnalisé en investissement : il situe votre démarche et vous oriente.</li>
            <li>Ce n'est pas une promesse de rendement ni de résultat.</li>
            <li>Il ne vous engage à rien : vous restez libre de poursuivre avec nous ou non.</li>
          </ul>

          <h2>Pour que l'échange soit utile</h2>
          <p>
            Avoir sous la main votre relevé de carrière et, si possible, vos derniers relevés
            d'épargne. Pas de relevé de carrière ? Notre guide{" "}
            <Link to="/guide/verifier-releve-de-carriere-retraite">vérifier son relevé de carrière</Link>{" "}
            explique comment l'obtenir. Vous pouvez aussi commencer par le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>
          <p>
            Pour comprendre la démarche avant de réserver :{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link>,{" "}
            <Link to="/pour-qui-retraite-capitalisation">pour qui, pour qui pas</Link>,{" "}
            <Link to="/comment-nous-travaillons">comment nous travaillons</Link> et{" "}
            <Link to="/accompagnement-retraite-capitalisation">l'accompagnement</Link>.
          </p>
        </div>
        <div className="container">
          <h2 style={{ marginTop: "2.5rem" }}>Demander mon bilan</h2>
          <FormBilan />
        </div>
        <div className="container prose">
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
    </>
  );
}
