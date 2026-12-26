import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { EnBref, FaqSection } from "../components/Contenu.jsx";
import { FAQ_PL_HUB } from "../lib/pl-hub-faq.js";
import { PL_FAMILLES, PL_TYPES } from "../lib/pl-plan.js";
import { plPublies } from "../lib/pl-registry.js";

// La liste des contenus est générée depuis le registre : seuls les contenus dont
// les fichiers existent apparaissent (voir src/lib/pl-registry.js).
export default function ProfessionsLiberales() {
  const groupes = PL_FAMILLES.map((f) => ({
    ...f,
    items: plPublies.filter((e) => (e.plan?.famille || (e.type === "offre" ? "offre" : e.type === "comparatif" ? "comparatif" : "transverse")) === f.id),
  })).filter((g) => g.items.length > 0);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Professions libérales</span>
          <h1>Retraite des professions libérales : caisses, Madelin, PER et épargne</h1>
          <p className="sub">
            Un médecin, un avocat et un architecte ne cotisent pas à la même caisse et n'auront pas la même pension. Trouvez le guide de votre profession, puis ceux qui valent pour toutes.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <EnBref>
            la retraite d'un professionnel libéral repose sur un régime de base et un régime
            complémentaire propres à sa profession, souvent assortis d'un régime invalidité-décès.
            Le montant de la pension dépend de la caisse, des revenus et de la durée d'activité.
            Un PER, une assurance-vie ou de l'immobilier peuvent compléter ces droits. Chacun a ses défauts : argent bloqué sur le PER, perte possible sur les supports investis en Bourse, revente parfois lente pour l'immobilier.
          </EnBref>

          <h2>Notre cœur de métier : les professionnels libéraux</h2>
          <p>
            C'est avec les professions libérales que nous avons commencé, et elles restent notre cœur de métier. Notre expérience s'est ensuite étendue aux{" "}
            <Link to="/independants">autres travailleurs indépendants</Link>, puis aux{" "}
            <Link to="/salaries">salariés</Link>. Les libéraux ont leurs propres caisses, des revenus qui varient d'une année à l'autre et souvent une société d'exercice. En fin de carrière se pose aussi la question du cabinet ou de la patientèle à céder.
          </p>
          <p>
            Pour comprendre comment se construit une épargne retraite, voyez la page{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link>. Pour chiffrer
            votre besoin, utilisez le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link>.
          </p>

          <h2>Professions et sujets couverts</h2>
          <p>
            Médecins, avocats, architectes, experts-comptables, infirmiers et kinésithérapeutes,
            pharmaciens, vétérinaires, notaires et officiers ministériels, chirurgiens-dentistes et
            sages-femmes, consultants et freelances. D'autres guides valent pour tous : le Madelin et le PER, la
            déduction fiscale, le cumul emploi-retraite, la société d'exercice, le rachat de droits
            et la transmission du cabinet.
          </p>

          {groupes.length === 0 ? (
            <p>Les premiers guides de cet espace sont en cours de publication.</p>
          ) : (
            groupes.map((g) => (
              <section key={g.id} aria-labelledby={`pl-${g.id}`}>
                <h2 id={`pl-${g.id}`}>{g.titre}</h2>
                <p>{g.intro}</p>
                <div className="card-grid">
                  {g.items.map((e) => (
                    <Link key={e.slug} to={e.meta.path} className="card">
                      <span className="featured-badge">{PL_TYPES[e.type] || "Guide"}</span>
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
            caisse, puis estimez votre pension (
            <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">méthode d'estimation</Link>
            ). La différence avec le revenu que vous souhaitez vous dira combien épargner. Si vous voulez en
            parler, le <Link to="/bilan-retraite">bilan retraite de 15 minutes</Link> est gratuit.
          </p>

          <FaqSection items={FAQ_PL_HUB} />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>

      <CtaBanner title="Libéral, où en est votre retraite ? Parlons-en 15 minutes." />
    </>
  );
}
