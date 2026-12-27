import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { EnBref, FaqSection } from "../components/Contenu.jsx";
import { FAQ_SAL_HUB } from "../lib/sal-hub-faq.js";
import { SAL_FAMILLES, SAL_TYPES } from "../lib/sal-plan.js";
import { salPublies } from "../lib/sal-registry.js";

// La liste des contenus est générée depuis le registre : seuls les contenus dont
// les fichiers existent apparaissent (voir src/lib/pl-registry.js et sal-registry.js).
export default function Salaries() {
  const groupes = SAL_FAMILLES.map((f) => ({
    ...f,
    items: salPublies.filter((e) => (e.plan?.famille || (e.type === "offre" ? "offre" : e.type === "comparatif" ? "comparatif" : "transverse")) === f.id),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Salariés</span>
          <h1>Retraite des salariés : régimes, PER, épargne salariale et capitalisation</h1>
          <p className="sub">
            Cadre ou non-cadre, à temps partiel, en CDD ou cadre dirigeant, vous relevez du régime général et de l'Agirc-Arrco. Nos guides expliquent ce que ces deux pensions vous donneront et comment les compléter.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite d'un salarié du privé combine une pension de base du régime général et une
            retraite complémentaire Agirc-Arrco, calculées sur la carrière. Leur montant dépend des
            salaires, de la durée d'assurance et de l'âge de départ. L'épargne salariale, un PER, une assurance-vie ou de l'immobilier peuvent compléter ces droits. Chacun a ses défauts : argent bloqué sur le PER, perte possible sur les supports investis en Bourse, revente parfois lente pour l'immobilier.
          </EnBref>

          <h2>Des libéraux aux salariés</h2>
          <p>
            Les <Link to="/professions-liberales">professions libérales</Link> restent notre cœur de
            métier historique. Les <Link to="/independants">travailleurs indépendants</Link> sont
            venus ensuite, et aujourd'hui, notre accompagnement s'étend aussi aux salariés du privé.
            Les fonctionnaires ont un régime distinct : voyez notre guide pour{" "}
            <Link to="/guide/retraite-fonctionnaires-completer">compléter sa retraite de fonctionnaire</Link>.
          </p>
          <p>
            Pour comprendre comment se construit une épargne retraite, voyez la page{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link>. Pour chiffrer
            votre besoin, utilisez le <Link to="/simulateur-retraite">simulateur retraite</Link>. Le
            reste du site est accessible depuis l'<Link to="/">accueil</Link>.
          </p>

          <h2>Situations et sujets couverts</h2>
          <p>
            Cadres, non-cadres, carrières à temps partiel ou hachées, CDD et intérim, cadres
            dirigeants, salariés proches de la retraite, contrats d'entreprise de type article 83. D'autres guides valent pour tous : le régime général et l'Agirc-Arrco, le PER individuel et collectif,
            l'épargne salariale, la déduction fiscale, le rachat de trimestres, la carrière longue
            et le cumul emploi-retraite.
          </p>

          {groupes.length === 0 ? (
            <p>Les premiers guides de cet espace sont en cours de publication.</p>
          ) : (
            groupes.map((g) => (
              <section key={g.id} aria-labelledby={`sal-${g.id}`}>
                <h2 id={`sal-${g.id}`}>{g.titre}</h2>
                <p>{g.intro}</p>
                <div className="card-grid">
                  {g.items.map((e) => (
                    <Link key={e.slug} to={e.meta.path} className="card">
                      <span className="featured-badge">{SAL_TYPES[e.type] || "Guide"}</span>
                      <h3>{e.label}</h3>
                      <p>{e.resume}</p>
                      <span className="card-more">Lire</span>
                    </Link>
                  ))}
                </div>
              </section>
            ))
          )}

          <h2>Par où commencer ?</h2>
          <p>
            Rassemblez d'abord votre relevé de carrière et votre relevé de points Agirc-Arrco, puis
            vérifiez les contrats d'entreprise dont vous bénéficiez (épargne salariale, PER). Estimez ensuite votre pension (
            <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">méthode d'estimation</Link>
            ). La différence avec le revenu que vous souhaitez vous dira combien épargner. Si vous voulez en
            parler, le <Link to="/bilan-retraite">bilan retraite de 15 minutes</Link> est gratuit.
          </p>

          <FaqSection items={FAQ_SAL_HUB} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>

      <CtaBanner title="Salarié, où en est votre retraite ? Parlons-en 15 minutes." />
    </>
  );
}
