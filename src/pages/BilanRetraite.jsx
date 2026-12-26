import { Link } from "react-router-dom";
import { FormBilan } from "../components/Forms.jsx";
import { AuthorBox, RiskNotice } from "../components/Layout.jsx";

export default function BilanRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <h1>Bilan retraite : 15 minutes pour y voir plus clair</h1>
          <p className="sub">
            En visio, nous regardons ce que vous devriez toucher, ce qu'il pourrait manquer et ce que
            vous avez déjà mis de côté. C'est gratuit et sans engagement.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Ce que nous regardons ensemble</h2>
          <ul>
            <li>
              <strong>Ce qu'il pourrait manquer.</strong> La différence entre ce dont vous aurez besoin
              et ce que vos régimes devraient verser, en ordre de grandeur.
            </li>
            <li>
              <strong>Ce que vous avez déjà.</strong> PER, assurance-vie, PEA, épargne salariale,
              immobilier.
            </li>
            <li>
              <strong>Ce qu'il faut vérifier en premier.</strong> Souvent un relevé de carrière, une
              clause bénéficiaire ou des frais.
            </li>
          </ul>

          <h2>Ce que vous ne trouverez pas</h2>
          <ul>
            <li>Un conseil personnalisé en investissement : ce premier échange sert à faire le point.</li>
            <li>Une promesse de rendement ou de résultat.</li>
            <li>Une obligation de continuer avec nous.</li>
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
            À lire avant de réserver, si vous le souhaitez :{" "}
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
