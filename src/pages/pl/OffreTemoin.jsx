// PAGE TÉMOIN (offre) — voir GuideTemoin.meta.js. À supprimer ou remplacer.
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { FaqSection } from "../../components/Contenu.jsx";
import { EnTetePL, LiensPL } from "../../components/PL.jsx";
import meta from "./OffreTemoin.meta.js";

export default function OffreTemoin() {
  return (
    <>
      <EnTetePL eyebrow="Professions libérales — offre" h1="Page témoin : offre de l'espace professions libérales" />
      <section className="section">
        <div className="container prose">
          <p>Page technique de test du format offre, non indexée.</p>
          <LiensPL slugs={["offre-bilan-retraite-professions-liberales"]} autres={[["/accompagnement-retraite-capitalisation", "Accompagnement"]]} />
          <FaqSection items={meta.faq} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
