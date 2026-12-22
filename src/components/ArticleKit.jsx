import { AuthorBox, CtaBanner, RiskNotice } from "./Layout.jsx";

// Squelette commun des articles complémentaires « cas chiffrés » (décembre 2026).
export function Table({ head, rows }) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Article({ h1, resume, toc, faq, ctaTitle, children }) {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Cas chiffrés</span>
          <h1>{h1}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">{resume}</div>
          {children[0]}
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              {toc.map(([id, label]) => (
                <li key={id}>
                  <a href={"#" + id}>{label}</a>
                </li>
              ))}
              <li>
                <a href="#faq">Questions fréquentes</a>
              </li>
              <li>
                <a href="#conclusion">Ce qu'il faut retenir</a>
              </li>
            </ol>
          </div>
          {children.slice(1, -1)}
          <h2 id="faq">Questions fréquentes</h2>
          {faq.map(({ q, a }) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          {children[children.length - 1]}
          <div className="note">
            <p>
              Contenu pédagogique général, mis à jour le 22 décembre 2026 : il ne constitue pas un conseil
              personnalisé. Les barèmes, taux et seuils cités sont ceux que nous avons consultés à cette
              date ; ils changent à chaque loi de finances et doivent être revérifiés avant toute décision.
              Les cas chiffrés sont des exemples fictifs, sans projection de rendement. Capital Retraite est
              édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915).
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title={ctaTitle}
        button="Réserver mon rendez-vous gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
