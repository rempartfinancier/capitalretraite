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
            Cadres, non-cadres, salariés à temps partiel ou en CDD, cadres dirigeants : la retraite
            repose sur le régime général et l'Agirc-Arrco, que l'épargne peut compléter. Cet espace
            rassemble des guides par situation, des guides communs et des comparatifs pour préparer
            sa retraite en complétant ses pensions par la capitalisation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite d'un salarié du privé combine une pension de base du régime général et une
            retraite complémentaire Agirc-Arrco, calculées sur la carrière. Leur montant dépend des
            salaires, de la durée d'assurance et de l'âge de départ. Épargne salariale, PER,
            assurance-vie ou immobilier peuvent compléter ces droits, avec des avantages et des
            contreparties à mesurer avant de choisir.
          </EnBref>

          <h2>Aujourd'hui, notre accompagnement s'étend aux salariés</h2>
          <p>
            Notre cœur de métier historique reste l'accompagnement des{" "}
            <Link to="/professions-liberales">professions libérales</Link>, auquel s'ajoutent les{" "}
            <Link to="/independants">travailleurs indépendants</Link>. Aujourd'hui, notre
            accompagnement s'étend aussi aux salariés, dont la retraite repose sur des régimes
            obligatoires que l'épargne vient compléter. Les fonctionnaires relèvent d'un régime
            distinct, présenté dans notre guide pour{" "}
            <Link to="/guide/retraite-fonctionnaires-completer">compléter sa retraite de fonctionnaire</Link>.
          </p>
          <p>
            Ces contenus sont pédagogiques et généraux. Ils ne promettent aucun rendement et ne
            constituent pas un conseil personnalisé. Pour une vue d'ensemble de la démarche, voyez
            la page <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link> ; pour
            chiffrer votre besoin, utilisez le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link> ; pour revenir à l'ensemble
            du site, rendez-vous sur l'<Link to="/">accueil</Link>.
          </p>

          <h2>Situations et sujets couverts</h2>
          <p>
            Cadres, non-cadres, carrières à temps partiel ou hachées, CDD et intérim, cadres
            dirigeants, salariés proches de la retraite, contrats d'entreprise de type article 83 ;
            et, pour tous, le régime général et l'Agirc-Arrco, le PER individuel et collectif,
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
                      <span className="card-more">Lire →</span>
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
            ). L'écart avec le revenu souhaité fixe l'effort d'épargne à envisager. Un{" "}
            <Link to="/bilan-retraite">bilan retraite gratuit de 15 minutes</Link> permet d'en
            discuter.
          </p>

          <FaqSection items={FAQ_SAL_HUB} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>

      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
