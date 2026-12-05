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
  ["/strategies/per", "PER", "Déduction à l'entrée, capital bloqué jusqu'à la retraite."],
  ["/strategies/assurance-vie-retraite", "Assurance-vie", "Souplesse et transmission, fiscalité adoucie après 8 ans."],
  ["/strategies/pea-retraite", "PEA", "Actions sur longue durée, sortie exonérée d'impôt sur le revenu après 5 ans (prélèvements sociaux dus)."],
  ["/strategies/immobilier-retraite", "Immobilier", "SCPI, LMNP, démembrement : des revenus, avec leurs risques."],
  ["/strategies/decumulation", "Décumulation", "Transformer le capital en revenus sans l'épuiser."],
];

export default function RetraiteCapitalisation() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Hub — retraite par capitalisation</span>
          <h1>Retraite par capitalisation : la démarche, étape par étape</h1>
          <p className="sub">
            Construire un capital pour compléter sa pension, c'est une suite de décisions : mesurer
            l'écart, choisir ses enveloppes, mettre en place, puis décaisser. Chaque étape renvoie
            aux guides utiles. Mise à jour : {SITE_MAJ}.
          </p>
          <nav className="hub-sommaire" aria-label="Sommaire du hub">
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
          <h2>La capitalisation complète la répartition, elle ne la remplace pas</h2>
          <p>
            En France, les régimes obligatoires fonctionnent par répartition : les cotisations
            d'aujourd'hui financent les pensions d'aujourd'hui. Une <strong>retraite par
            capitalisation</strong> consiste à se constituer, par ses propres versements, un capital
            qui sera transformé en revenus à la retraite. Les deux se combinent : la répartition
            fournit la base, la capitalisation finance l'écart que vous souhaitez couvrir.
          </p>
          <p>
            Ce site ne prédit rien sur l'avenir des régimes et ne promet aucun rendement. Il explique
            les mécanismes, les coûts et les risques, pour que vous puissiez décider en connaissance
            de cause. Pour la vue d'ensemble,{" "}
            <Link to={PILIER}>le guide complet de la retraite par capitalisation</Link> pose les
            définitions et les limites.
          </p>
        </div>
        <div className="container">
          <ParcoursEtapes titre="Le parcours en trois étapes" />
        </div>
      </section>

      <section className="section section-ivoire">
        <div className="container">
          <h2>Les cinq briques d'une retraite par capitalisation</h2>
          <p style={{ maxWidth: "640px" }}>
            Aucune brique n'est bonne ou mauvaise en soi : tout dépend de votre âge, de votre tranche
            d'imposition, de votre horizon et de votre besoin de liquidité.
          </p>
          <div className="card-grid">
            {BRIQUES.map(([to, nom, texte], i) => (
              <Link key={to} to={to} className="card">
                <span className="card-kicker">Brique {i + 1}</span>
                <h3>{nom}</h3>
                <p>{texte}</p>
                <span className="card-more">Lire la page →</span>
              </Link>
            ))}
          </div>
          <p style={{ marginTop: "1.2rem" }}>
            <Link to="/strategies">Voir le panorama des briques →</Link>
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
            Un même objectif ne se finance pas de la même façon selon le statut et l'âge. Choisissez
            la situation la plus proche de la vôtre.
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
              <Link to="/simulateur-retraite">Simulateur retraite</Link> : ordre de grandeur de
              l'écart et de l'effort d'épargne, hypothèses affichées.
            </li>
            <li>
              <Link to="/bilan-retraite">Bilan retraite capitalisation</Link> : un échange de 15
              minutes pour situer votre dispositif actuel.
            </li>
            <li>
              <Link to="/accompagnement-retraite-capitalisation">Accompagnement</Link> : les étapes,
              les livrables, ce qui est inclus et ce qui ne l'est pas.
            </li>
            <li>
              <Link to="/pour-qui-retraite-capitalisation">Pour qui, pour qui pas</Link> : savoir si
              la démarche est adaptée à votre situation.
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

          <h2>Qui édite ce site, et comment il travaille</h2>
          <ConfianceBloc />
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <BlocLiberaux />

      <CtaBanner title="Situer votre démarche : le bilan retraite, sans engagement." />
    </>
  );
}
