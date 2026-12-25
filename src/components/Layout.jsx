import { Suspense, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { getMeta } from "../routes.jsx";
import SecoursPage, { PageAffichee } from "./SecoursPage.jsx";
import { SITE_MAJ, PILIER } from "./Parcours.jsx";
import { plNav } from "../lib/pl-registry.js";
import { indNav } from "../lib/ind-registry.js";
import { salNav } from "../lib/sal-registry.js";
import BandeauCookies from "./BandeauCookies.jsx";
import { EVENEMENT_REOUVRIR } from "../lib/consentement.js";

const HUB_URL = "https://rempartfinancier.fr";

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand">
          <Link to="/" className="brand-name" aria-label="Capital Retraite — accueil">
            Capital<em>Retraite</em>
          </Link>
          <span className="brand-sub">
            Un service{" "}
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
          <Link to="/retraite-par-capitalisation">Capitalisation</Link>
          <div className="nav-dropdown">
            <Link to="/professions-liberales" className="nav-dropdown-toggle">
              Professions libérales
            </Link>
            <div className="nav-submenu">
              <Link to="/professions-liberales">Toutes les professions libérales</Link>
              {plNav.map((e) => (
                <Link key={e.slug} to={e.meta.path}>
                  {e.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="nav-dropdown">
            <Link to="/independants" className="nav-dropdown-toggle">
              Indépendants
            </Link>
            <div className="nav-submenu">
              <Link to="/independants">Tous les indépendants</Link>
              {indNav.map((e) => (
                <Link key={e.slug} to={e.meta.path}>
                  {e.label}
                </Link>
              ))}
            </div>
          </div>
          <div className="nav-dropdown">
            <Link to="/salaries" className="nav-dropdown-toggle">
              Salariés
            </Link>
            <div className="nav-submenu">
              <Link to="/salaries">Tous les salariés</Link>
              {salNav.map((e) => (
                <Link key={e.slug} to={e.meta.path}>
                  {e.label}
                </Link>
              ))}
            </div>
          </div>
          <Link to="/strategies">Stratégies</Link>
          <Link to="/simulateur-retraite">Simulateur</Link>
          <Link to="/guides">Guides</Link>
          <Link to="/comment-nous-travaillons">Notre méthode</Link>
          <Link to="/contact">Contact</Link>
          <Link to="/bilan-retraite" className="btn btn-primary">
            Bilan retraite gratuit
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
    <nav className="breadcrumb container" aria-label="Fil d'Ariane">
      {meta.breadcrumb.map(([name, href], i) => (
        <span key={href}>
          {i > 0 && <span aria-hidden="true">›</span>}
          {i < meta.breadcrumb.length - 1 ? <Link to={href}>{name}</Link> : <span>{name}</span>}
        </span>
      ))}
    </nav>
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
              <li><Link to="/strategies">Les 5 briques</Link></li>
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
          © {year} capitalretraite.com — Un service{" "}
          <a href={HUB_URL} target="_blank" rel="nofollow noopener noreferrer">
            Le Rempart Financier
          </a>
        </p>
        <p>EXP Capital, SASU au capital de 1 000 €, RCS Versailles 987 986 247, ORIAS n° 25005915</p>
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
          <button type="button" className="lien-cookies" onClick={() => window.dispatchEvent(new Event(EVENEMENT_REOUVRIR))}>
            Gérer les cookies
          </button>
        </div>
      </div>
    </footer>
  );
}

export function AuthorBox() {
  return (
    <aside className="author-box" aria-label="À propos de l'auteur">
      <strong>Alexandre Pollet</strong> — Conseiller en gestion de patrimoine, EXP Capital.
    </aside>
  );
}

export function RiskNotice() {
  return (
    <p className="risk-notice">
      Contenu pédagogique général — il ne constitue pas un conseil personnalisé. Tout investissement
      comporte des risques, dont la perte partielle ou totale du capital investi. Les performances
      passées ne préjugent pas des performances futures.
    </p>
  );
}

export function CtaBanner({
  title = "Votre situation est unique. Votre stratégie devrait l'être aussi.",
  button = "Bilan retraite gratuit (15 min)",
  to = "/bilan-retraite",
}) {
  return (
    <section className="section-marine cta-banner">
      <h2>{title}</h2>
      <Link to={to} className="btn btn-light">
        {button}
      </Link>
    </section>
  );
}

export default function Layout({ children }) {
  const { pathname } = useLocation();
  return (
    <>
      <Header />
      <Breadcrumb />
      {/* Frontière d'attente : chaque page a son propre fichier JavaScript. Pendant son
          chargement, React garde le HTML prérendu tel quel. */}
      <main>
        <SecoursPage chemin={pathname}>
          <Suspense fallback={null}>
            {children}
            <PageAffichee key={pathname} />
          </Suspense>
        </SecoursPage>
      </main>
      <Footer />
      <BandeauCookies />
    </>
  );
}
