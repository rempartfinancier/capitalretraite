// PAGE TÉMOIN — voir GuideTemoin.meta.js. À supprimer ou remplacer.
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { FaqSection } from "../../components/Contenu.jsx";
import { EnTetePL, LienPL, LiensPL } from "../../components/PL.jsx";
import meta from "./GuideTemoin.meta.js";

export default function GuideTemoin() {
  return (
    <>
      <EnTetePL h1="Page témoin : guide de l'espace professions libérales" />
      <section className="section">
        <div className="container prose">
          <p>
            Page technique de test, non indexée. Lien vers un contenu du plan (rendu en texte
            simple tant que la cible n'existe pas) : <LienPL slug="per-madelin-liberaux" />.
          </p>
          <LiensPL slugs={["medecins-retraite-carmf"]} autres={[["/simulateur-retraite", "Simulateur retraite"]]} />
          <FaqSection items={meta.faq} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
