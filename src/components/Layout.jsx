import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getMeta } from "../routes.jsx";
import { SITE_MAJ, PILIER } from "./Parcours.jsx";
import QuestionBox from "./QuestionBox.jsx";

const HUB_URL = "https://rempartfinancier.fr";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <Link to="/" className="brand-name" aria-label="Capital Retraite, accueil">
            Capital Retraite
          </Link>
          <span className="brand-sub">
            <a href={HUB_URL} target="_blank" rel="noopener noreferrer">
              Le Rempart Financier
            </a>
          </span>
        </div>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <nav id="main-nav" className={`main-nav${open ? " open" : ""}`} onClick={() => setOpen(false)}>
          <div className="nav-dropdown">
            <Link to="/guides" className="nav-dropdown-toggle">
              Guides
            </Link>
            <div className="nav-submenu">
              <Link to="/guides">Tous les guides</Link>
              <Link to="/retraite-par-capitalisation">Retraite par capitalisation</Link>
              <Link to="/professions-liberales">Professions libérales</Link>
              <Link to="/independants">Indépendants</Link>
              <Link to="/salaries">Salariés</Link>
            </div>
          </div>
          <Link to="/strategies">Placements</Link>
          <Link to="/simulateur-retraite">Simulateur</Link>
          <Link to="/notre-histoire">Qui répond</Link>
          <a href="tel:+33184163791" className="nav-tel">01 84 16 37 91</a>
          <Link to="/contact" className="btn btn-jaune">
            Poser une question
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Breadcrumb() {
  const { pathname } = useLocation();
  const meta = getMeta(pathname);
  if (!meta.breadcrumb) return null;
  return (
    <div className="breadcrumb-bande">
    <nav className="breadcrumb container" aria-label="Fil d'Ariane">
      {meta.breadcrumb.map(([name, href], i) => (
        <span key={href}>
          {i > 0 && <span aria-hidden="true">›</span>}
          {i < meta.breadcrumb.length - 1 ? <Link to={href}>{name}</Link> : <span>{name}</span>}
        </span>
      ))}
    </nav>
    </div>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-cols">
          <nav aria-label="Comprendre">
            <h2>Comprendre</h2>
            <ul>
              <li><Link to="/retraite-par-capitalisation">Retraite par capitalisation</Link></li>
              <li><Link to={PILIER}>Le guide complet</Link></li>
              <li><Link to="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite</Link></li>
              <li><Link to="/proteger-son-epargne">Protéger son épargne</Link></li>
            </ul>
          </nav>
          <nav aria-label="Comparer">
            <h2>Comparer</h2>
            <ul>
              <li><Link to="/strategies">Toutes les solutions</Link></li>
              <li><Link to="/strategies/per">PER</Link></li>
              <li><Link to="/strategies/assurance-vie-retraite">Assurance-vie</Link></li>
              <li><Link to="/strategies/pea-retraite">PEA</Link></li>
              <li><Link to="/strategies/immobilier-retraite">Immobilier</Link></li>
              <li><Link to="/strategies/decumulation">Décumulation</Link></li>
              <li><Link to="/guides">Tous les guides</Link></li>
            </ul>
          </nav>
          <nav aria-label="Agir">
            <h2>Agir</h2>
            <ul>
              <li><Link to="/professions-liberales">Professions libérales</Link></li>
              <li><Link to="/independants">Indépendants</Link></li>
              <li><Link to="/salaries">Salariés</Link></li>
              <li><Link to="/simulateur-retraite">Simulateur retraite</Link></li>
              <li><Link to="/bilan-retraite">Bilan retraite</Link></li>
              <li><Link to="/accompagnement-retraite-capitalisation">Accompagnement</Link></li>
              <li><Link to="/pour-qui-retraite-capitalisation">Pour qui, pour qui pas</Link></li>
              <li><Link to="/comment-nous-travaillons">Comment nous travaillons</Link></li>
              <li><Link to="/notre-histoire">Notre histoire</Link></li>
            </ul>
          </nav>
        </div>
        <p className="footer-brand">
          © {year} capitalretraite.com, un site du{" "}
          <a href={HUB_URL} target="_blank" rel="noopener noreferrer">
            Rempart Financier
          </a>
        </p>
        <p>EXP Capital, SASU au capital de 1 000 €, RCS Versailles 987 986 247. Mandataire d'intermédiaire d'assurance, ORIAS n° 25005915</p>
        <p className="footer-legal">
          Les informations publiées sur ce site ont un caractère pédagogique général. Elles ne
          constituent pas un conseil personnalisé en investissement. Tout investissement comporte
          des risques, dont la perte partielle ou totale du capital investi.
        </p>
        <p>Parcours « retraite par capitalisation » mis à jour le {SITE_MAJ}.</p>
        <p>
          <a href="tel:+33184163791">01 84 16 37 91</a>
        </p>
        <div className="footer-links">
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/confidentialite">Confidentialité</Link>
          <Link to="/contact">Nous contacter</Link>
        </div>
      </div>
    </footer>
  );
}

export function AuthorBox() {
  return (
    <aside className="author-box" aria-label="À propos de l'auteur">
      <strong>Alexandre Pollet</strong>, conseiller en gestion de patrimoine chez EXP
      Capital. <Link to="/contact">Lui poser une question</Link>
    </aside>
  );
}

export function RiskNotice() {
  return (
    <p className="risk-notice">
      Contenu pédagogique général, qui ne constitue pas un conseil personnalisé. Tout investissement
      comporte des risques, dont la perte partielle ou totale du capital investi. Les performances
      passées ne préjugent pas des performances futures.
    </p>
  );
}

// Fin de page : le champ de question d'abord, le bilan en second choix.
export function CtaBanner({ title, button = "Bilan retraite gratuit (15 min)", to = "/bilan-retraite" }) {
  return (
    <section className="cta-banner">
      <div className="container">
        <h2>Il vous reste une question ?</h2>
        <QuestionBox exemple="Écrivez-la comme elle vient" />
        <p className="cta-suite">
          {title ? `${title} ` : "Vous préférez en parler ? "}
          <Link to={to}>{button}</Link>
        </p>
      </div>
    </section>
  );
}

export default function Layout({ children }) {
  return (
    <>
      <Header />
      <Breadcrumb />
      <main>{children}</main>
      <Footer />
    </>
  );
}
