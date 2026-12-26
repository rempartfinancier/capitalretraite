import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import BlocLiberaux from "../components/BlocLiberaux.jsx";
import { ParcoursEtapes, ConfianceBloc, PILIER, SITE_MAJ } from "../components/Parcours.jsx";
import { routesMeta } from "../routes.jsx";
import { ETAPES_HUB, PROFILS_HUB, FAQ_HUB } from "../lib/hub-capitalisation.js";

// Libellé court d'une page : dernier élément du fil d'Ariane de routes.jsx.
function libelle(path) {
  const m = routesMeta.find((r) => r.path === path);
  if (m?.breadcrumb) return m.breadcrumb[m.breadcrumb.length - 1][0];
  return m?.title || path;
}

function ListeLiens({ liens }) {
  return (
    <ul className="hub-liens">
      {liens.map((p) => (
        <li key={p}>
          <Link to={p}>{libelle(p)}</Link>
        </li>
      ))}
    </ul>
  );
}

const BRIQUES = [
  ["/strategies/per", "PER", "Les versements peuvent être déduits du revenu imposable, mais le capital est bloqué jusqu'à la retraite."],
  ["/strategies/assurance-vie-retraite", "Assurance-vie", "L'argent reste disponible, l'impôt s'allège après 8 ans et la transmission suit des règles à part."],
  ["/strategies/pea-retraite", "PEA", "Des actions sur longue durée, et une sortie exonérée d'impôt sur le revenu après 5 ans (prélèvements sociaux dus)."],
  ["/strategies/immobilier-retraite", "Immobilier", "SCPI, LMNP, démembrement : des loyers possibles, avec des frais, des périodes vides et une revente parfois lente."],
  ["/strategies/decumulation", "Décumulation", "Tirer un revenu de son capital sans l'épuiser trop tôt."],
];

export default function RetraiteCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Retraite par capitalisation</span>
          <h1>Retraite par capitalisation : la démarche, étape par étape</h1>
          <p className="sub">
            Mesurer ce qui manquera à votre pension, choisir où épargner, ouvrir les contrats, puis en tirer un revenu : tous nos guides, rangés dans l'ordre où les questions se posent. Mise à jour : {SITE_MAJ}.
          </p>
          <nav className="hub-sommaire" aria-label="Sommaire de la page">
            {ETAPES_HUB.map((e) => (
              <a key={e.id} href={`#${e.id}`}>
                {e.num}. {e.titre.split(":")[0].split(" — ")[0]}
              </a>
            ))}
            <a href="#profils">Par profil</a>
          </nav>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Une épargne qui complète la pension</h2>
          <p>
            En France, les régimes obligatoires fonctionnent par répartition : les cotisations
            d'aujourd'hui financent les pensions d'aujourd'hui. Une <strong>retraite par
            capitalisation</strong> consiste à se constituer, par ses propres versements, un capital
            qui sera transformé en revenus à la retraite. Elle ne remplace pas la répartition, qui
            fournit la base : elle finance l'écart que vous souhaitez couvrir.
          </p>
          <p>
            Nous ne prédisons rien sur l'avenir des régimes et ne promettons aucun rendement. Nos guides expliquent le fonctionnement, les coûts et les risques de chaque solution. Pour
            commencer par les bases, lisez{" "}
            <Link to={PILIER}>le guide complet de la retraite par capitalisation</Link>.
          </p>
        </div>
        <div className="container">
          <ParcoursEtapes titre="Le parcours en trois étapes" />
        </div>
      </section>

      <section className="section section-ivoire">
        <div className="container">
          <h2>Les cinq stratégies d'une retraite par capitalisation</h2>
          <p style={{ maxWidth: "640px" }}>
            Votre âge, votre tranche d'imposition, la date de votre départ et l'argent que vous devez pouvoir récupérer rapidement orientent le choix. On en combine souvent plusieurs.
          </p>
          <div className="card-grid">
            {BRIQUES.map(([to, nom, texte], i) => (
              <Link key={to} to={to} className="card">
                <span className="card-kicker">Stratégie {i + 1}</span>
                <h3>{nom}</h3>
                <p>{texte}</p>
                <span className="card-more">Lire la page</span>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: "1.2rem" }}>
            <Link to="/strategies">Comparer les cinq stratégies</Link>
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Les étapes de la décision</h2>
          {ETAPES_HUB.map((e) => (
            <div key={e.id} id={e.id} className="hub-etape">
              <h3>
                <span className="hub-num">{e.num}.</span>
                {e.titre}
              </h3>
              <p style={{ maxWidth: "700px" }}>{e.intro}</p>
              <ListeLiens liens={e.liens} />
            </div>
          ))}
        </div>
      </section>

      <section className="section section-ivoire" id="profils">
        <div className="container">
          <h2>Les guides selon votre profil</h2>
          <p style={{ maxWidth: "640px" }}>
            Un jeune fonctionnaire et un indépendant proche du départ n'ont ni la même pension à attendre, ni le même temps pour la compléter. Choisissez la situation la plus proche de la vôtre.
          </p>
          <div className="card-grid">
            {PROFILS_HUB.map((p) => (
              <div key={p.id} className="card" id={`profil-${p.id}`}>
                <h3>{p.titre}</h3>
                <p>{p.texte}</p>
                <ul style={{ margin: "0.8rem 0 0 1.1rem" }}>
                  {p.liens.map((l) => (
                    <li key={l}>
                      <Link to={l}>{libelle(l)}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Passer à l'action</h2>
          <ul>
            <li>
              <Link to="/simulateur-retraite">Simulateur retraite</Link> : une estimation de l'écart et
              de l'effort d'épargne, avec les hypothèses affichées.
            </li>
            <li>
              <Link to="/bilan-retraite">Bilan retraite capitalisation</Link> : 15 minutes d'échange pour faire le point sur ce que vous avez déjà.
            </li>
            <li>
              <Link to="/accompagnement-retraite-capitalisation">Accompagnement</Link> : les étapes, les documents remis, ce qui est inclus et ce qui ne l'est pas.
            </li>
            <li>
              <Link to="/pour-qui-retraite-capitalisation">Pour qui, pour qui pas</Link> : dans quels cas épargner pour la retraite a du sens, et dans quels cas cela peut attendre.
            </li>
          </ul>

          <h2>Questions fréquentes</h2>
          <div className="faq-liste">
            {FAQ_HUB.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>

          <h2>Qui édite ce site</h2>
          <ConfianceBloc />
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <BlocLiberaux />

      <CtaBanner title="Où en êtes-vous ? Faites le point en 15 minutes, sans engagement." />
    </>
  );
}
