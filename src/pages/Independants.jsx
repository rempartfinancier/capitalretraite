import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { EnBref, FaqSection } from "../components/Contenu.jsx";
import { FAQ_IND_HUB } from "../lib/ind-hub-faq.js";
import { IND_FAMILLES, IND_TYPES } from "../lib/ind-plan.js";
import { indPublies } from "../lib/ind-registry.js";

// La liste des contenus est générée depuis le registre : seuls les contenus dont
// les fichiers existent apparaissent (voir src/lib/pl-registry.js).
export default function Independants() {
  const groupes = IND_FAMILLES.map((f) => ({
    ...f,
    items: indPublies.filter((e) => (e.plan?.famille || (e.type === "offre" ? "offre" : e.type === "comparatif" ? "comparatif" : "transverse")) === f.id),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Indépendants</span>
          <h1>Retraite des indépendants : régimes, PER, Madelin et épargne</h1>
          <p className="sub">
            Artisan, commerçant, micro-entrepreneur, gérant majoritaire ou dirigeant assimilé salarié : votre statut décide de votre régime, de vos cotisations et, au bout du compte, de votre pension. Commencez par le guide qui correspond au vôtre.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite d'un indépendant dépend de son statut : régime des indépendants pour un
            travailleur non salarié, régime général pour un dirigeant assimilé salarié. Le montant
            de la pension dépend des revenus déclarés, de la durée d'activité et du statut choisi.
            Un PER, une assurance-vie ou de l'immobilier peuvent compléter ces droits. Chacun a ses défauts : argent bloqué sur le PER, perte possible sur les supports investis en Bourse, revente parfois lente pour l'immobilier.
          </EnBref>

          <h2>Des libéraux aux autres indépendants</h2>
          <p>
            Les <Link to="/professions-liberales">professions libérales</Link> restent notre cœur de
            métier historique. Après les libéraux, notre accompagnement s'est étendu aux autres
            travailleurs indépendants (artisans, commerçants, micro-entrepreneurs et dirigeants de
            société), puis aux <Link to="/salaries">salariés</Link>. Comme les libéraux, les
            indépendants ont des revenus variables, aucun employeur pour cotiser à leur place et,
            souvent, une entreprise à céder en fin de carrière.
          </p>
          <p>
            Pour comprendre comment se construit une épargne retraite, voyez la page{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link>. Pour chiffrer
            votre besoin, utilisez le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2>Statuts et sujets couverts</h2>
          <p>
            Artisans, commerçants, micro-entrepreneurs, gérants majoritaires de SARL ou d'EURL,
            présidents de SASU ou de SAS, conjoints collaborateurs. D'autres guides valent pour tous : le régime des
            indépendants, le PER et le Madelin, la déduction fiscale, le rachat de trimestres, la
            cession d'entreprise, le cumul emploi-retraite et la rémunération du dirigeant.
          </p>

          {groupes.length === 0 ? (
            <p>Les premiers guides de cet espace sont en cours de publication.</p>
          ) : (
            groupes.map((g) => (
              <section key={g.id} aria-labelledby={`ind-${g.id}`}>
                <h2 id={`ind-${g.id}`}>{g.titre}</h2>
                <p>{g.intro}</p>
                <div className="card-grid">
                  {g.items.map((e) => (
                    <Link key={e.slug} to={e.meta.path} className="card">
                      <span className="featured-badge">{IND_TYPES[e.type] || "Guide"}</span>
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
            Rassemblez d'abord votre relevé de carrière et vos relevés de points auprès de votre
            régime, puis estimez votre pension (
            <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">méthode d'estimation</Link>
            ). La différence avec le revenu que vous souhaitez vous dira combien épargner. Si vous voulez en
            parler, le <Link to="/bilan-retraite">bilan retraite de 15 minutes</Link> est gratuit.
          </p>

          <FaqSection items={FAQ_IND_HUB} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>

      <CtaBanner title="Indépendant, où en est votre retraite ? Parlons-en 15 minutes." />
    </>
  );
}
