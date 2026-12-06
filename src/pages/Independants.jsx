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
            Artisans, commerçants, micro-entrepreneurs, gérants majoritaires, dirigeants
            assimilés salariés : chaque statut a son régime, ses cotisations et ses règles. Cet
            espace rassemble des guides par statut, des guides communs et des comparatifs pour
            préparer sa retraite en complétant ses pensions par la capitalisation.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite d'un indépendant dépend de son statut : régime des indépendants pour un
            travailleur non salarié, régime général pour un dirigeant assimilé salarié. Le montant
            de la pension dépend des revenus déclarés, de la durée d'activité et du statut choisi.
            L'épargne retraite (PER, assurance-vie, immobilier) peut compléter ces droits, avec
            des avantages et des contreparties qu'il faut mesurer avant de choisir.
          </EnBref>

          <h2>Après les libéraux, un accompagnement étendu aux indépendants</h2>
          <p>
            Notre cœur de métier historique reste l'accompagnement des{" "}
            <Link to="/professions-liberales">professions libérales</Link>. Après les libéraux,
            notre accompagnement s'étend aux autres travailleurs indépendants : artisans,
            commerçants, micro-entrepreneurs et dirigeants de société, puis aux <Link to="/salaries">salariés</Link>. Ils partagent avec les
            libéraux des revenus variables, l'absence d'employeur pour cotiser à leur place et,
            souvent, une entreprise dont la cession entre dans la réflexion de fin de carrière.
          </p>
          <p>
            Ces contenus sont pédagogiques et généraux. Ils ne promettent aucun rendement et ne
            constituent pas un conseil personnalisé. Pour une vue d'ensemble de la démarche, voyez
            la page <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link> ; pour
            chiffrer votre besoin, utilisez le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2>Statuts et sujets couverts</h2>
          <p>
            Artisans, commerçants, micro-entrepreneurs, gérants majoritaires de SARL ou d'EURL,
            présidents de SASU ou de SAS, conjoints collaborateurs ; et, pour tous, le régime des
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
                      <span className="card-more">Lire →</span>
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
            ). L'écart avec le revenu souhaité fixe l'effort d'épargne à envisager. Un{" "}
            <Link to="/bilan-retraite">bilan retraite gratuit de 15 minutes</Link> permet d'en
            discuter.
          </p>

          <FaqSection items={FAQ_IND_HUB} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>

      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de indépendant." />
    </>
  );
}
