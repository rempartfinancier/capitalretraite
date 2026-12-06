import { Link } from "react-router-dom";
import { CtaBanner } from "../components/Layout.jsx";
import { FormLeadMagnet } from "../components/Forms.jsx";
import { ParcoursEtapes, ConfianceBloc, PILIER } from "../components/Parcours.jsx";
import BlocLiberaux from "../components/BlocLiberaux.jsx";

const strategies = [
  {
    to: "/strategies/per",
    kicker: "Brique 01",
    title: "PER",
    text: "Déduire aujourd'hui, percevoir demain : l'avantage fiscal à l'entrée, ses conditions et ses contreparties.",
  },
  {
    to: "/strategies/assurance-vie-retraite",
    kicker: "Brique 02",
    title: "Assurance-vie retraite",
    text: "Souplesse, fiscalité après 8 ans, rachats programmés : l'enveloppe polyvalente au service de la retraite.",
  },
  {
    to: "/strategies/pea-retraite",
    kicker: "Brique 03",
    title: "PEA retraite",
    text: "Capitaliser en actions sur longue durée, puis sortir en rente viagère exonérée d'impôt sur le revenu (prélèvements sociaux dus) : un levier souvent sous-estimé.",
  },
  {
    to: "/strategies/immobilier-retraite",
    kicker: "Brique 04",
    title: "Immobilier retraite",
    text: "SCPI à crédit, LMNP, démembrement : la place de la pierre dans une stratégie retraite équilibrée.",
  },
  {
    to: "/strategies/decumulation",
    kicker: "Brique 05",
    title: "Décumulation",
    text: "Convertir un capital en revenus sans se tromper d'ordre, de timing ni de fiscalité. Le sujet oublié.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <span className="eyebrow">Retraite par capitalisation</span>
          <h1>Construire sa retraite par capitalisation, avec méthode.</h1>
          <p className="sub">
            La retraite par répartition reste la base. La capitalisation sert à financer l'écart
            avec le niveau de vie que vous visez : comprendre, comparer, puis agir — sans promesse
            de rendement et en regardant les risques en face.
          </p>
          <div className="hero-ctas">
            <Link to="/bilan-retraite" className="btn btn-primary">
              Faire mon bilan retraite gratuit
            </Link>
            <Link to="/retraite-par-capitalisation" className="btn btn-secondary">
              Explorer la démarche
            </Link>
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link to="/simulateur-retraite">Ou estimez votre écart de revenus en 3 minutes →</Link>
          </p>
          <div className="lifeline" aria-hidden="true">
            <div className="mark" style={{ left: "8%" }}>
              <strong>45 ans</strong>
              <span>constituer</span>
            </div>
            <div className="mark" style={{ left: "45%" }}>
              <strong>58 ans</strong>
              <span>sécuriser</span>
            </div>
            <div className="mark accent" style={{ left: "72%" }}>
              <strong>64 ans</strong>
              <span>décaisser</span>
            </div>
            <div className="mark accent" style={{ left: "94%" }}>
              <strong>90 ans +</strong>
              <span>durer</span>
            </div>
          </div>
        </div>
      </section>

      {/* PARCOURS 3 ÉTAPES + ENTRÉES */}
      <section className="section section-ivoire">
        <div className="container">
          <ParcoursEtapes />
          <div className="card-grid">
            <Link to={PILIER} className="card">
              <span className="card-kicker">Comprendre</span>
              <h3>Retraite par capitalisation : le guide complet</h3>
              <p>Définition, fonctionnement, limites et risques, et place de la capitalisation à côté de la répartition.</p>
              <span className="card-more">Lire le guide →</span>
            </Link>
            <Link to="/guide/meilleure-enveloppe-retraite" className="card">
              <span className="card-kicker">Comparer</span>
              <h3>Quelle enveloppe pour quel objectif ?</h3>
              <p>PER, assurance-vie, PEA, immobilier : un classement par objectif plutôt qu'un vainqueur unique.</p>
              <span className="card-more">Voir le comparatif →</span>
            </Link>
            <Link to="/simulateur-retraite" className="card">
              <span className="card-kicker">Agir</span>
              <h3>Estimer l'écart à financer</h3>
              <p>Un diagnostic en 3 minutes, hypothèses affichées : l'écart de revenus et l'effort d'épargne correspondant.</p>
              <span className="card-more">Lancer le simulateur →</span>
            </Link>
            <Link to="/retraite-par-capitalisation" className="card">
              <span className="card-kicker">Tout le site</span>
              <h3>La carte de la démarche</h3>
              <p>Les guides classés par étape de la décision et par profil : cadre, fonctionnaire, indépendant, couple.</p>
              <span className="card-more">Ouvrir le hub →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* À LA UNE — articles phares */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">À la une</span>
          <h2>Votre épargne actuelle travaille-t-elle vraiment pour vous ?</h2>
          <p style={{ maxWidth: "640px" }}>
            Trois enquêtes pédagogiques sur ce que coûtent réellement les contrats standards —
            frais, supports imposés, gestion packagée. À lire avant tout rendez-vous, ici ou
            ailleurs.
          </p>
          <div className="card-grid">
            <Link to="/guide/pourquoi-votre-assurance-vie-rapporte-peu" className="card">
              <span className="card-kicker">Article phare — assurance-vie</span>
              <h3>Pourquoi votre assurance-vie rapporte si peu</h3>
              <p>
                Fonds euros, fonds maison, frais d'entrée et de gestion, gestion pilotée : les
                mécanismes qui rognent votre rendement — et comment auditer votre contrat.
              </p>
              <span className="card-more">Lire l'enquête →</span>
            </Link>
            <Link to="/guide/per-bancaire-frais-gestion-horizon" className="card">
              <span className="card-kicker">Article phare — PER</span>
              <h3>PER bancaire : ce qu'il faut vérifier</h3>
              <p>
                Un PER peut être fiscalement brillant et financièrement décevant. Frais, gestion à
                horizon par défaut, supports maison : la grille de lecture complète.
              </p>
              <span className="card-more">Lire l'enquête →</span>
            </Link>
            <Link to="/guide/pea-banque-ou-courtier" className="card">
              <span className="card-kicker">Article phare — PEA</span>
              <h3>PEA : banque ou courtier en ligne ?</h3>
              <p>
                Le même PEA peut coûter nettement plus cher selon l'établissement. Droits de garde,
                courtage, fonds maison : le comparatif pour choisir — ou transférer.
              </p>
              <span className="card-more">Lire l'enquête →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* GUIDE GRATUIT — lead magnet PDF (section additive, indépendante des autres) */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Guide gratuit</span>
          <h2>Assurance-vie : la grille d'audit en 20 points</h2>
          <p style={{ maxWidth: "640px" }}>
            Le PDF à télécharger pour savoir, en 20 minutes et avec votre relevé annuel en main,
            si votre contrat vous coûte cher — un score sur 20 points, pas un argumentaire
            commercial.
          </p>
          <div style={{ maxWidth: "480px", marginTop: "1.5rem" }}>
            <FormLeadMagnet
              pdfUrl="/guides/grille-audit-assurance-vie.pdf"
              pdfNomFichier="grille-audit-assurance-vie.pdf"
              guideTitre="la grille d'audit assurance-vie"
            />
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link to="/guide-audit-assurance-vie">Voir le détail du guide →</Link>
          </p>
        </div>
      </section>

      {/* PROBLÈME — 3 réalités */}
      <section className="section section-ivoire">
        <div className="container">
          <span className="eyebrow">Pourquoi capitaliser : trois constats</span>
          <h2>Trois constats avant de commencer à épargner</h2>
          <div className="realites">
            <div className="realite">
              <span className="num">1</span>
              <h3>Le taux de remplacement réel d'un cadre du privé</h3>
              <p>
                Plus vos revenus d'activité sont élevés, plus la part couverte par les régimes
                obligatoires diminue. Pour un cadre, la pension représente souvent une fraction
                nettement inférieure au dernier salaire — et l'écart, c'est à vous de le financer.
              </p>
            </div>
            <div className="realite">
              <span className="num">2</span>
              <h3>L'impact fiscal selon l'enveloppe choisie</h3>
              <p>
                À effort d'épargne identique, un PER, une assurance-vie et un PEA ne produisent pas
                le même résultat net. La fiscalité à l'entrée, pendant la vie du contrat et à la
                sortie change la donne — avec un écart parfois important sur le revenu réellement perçu.
              </p>
            </div>
            <div className="realite">
              <span className="num">3</span>
              <h3>Capitaliser n'est pas décapitaliser</h3>
              <p>
                Construire un capital et le transformer en revenus sont deux disciplines
                différentes. L'ordre dans lequel on puise dans ses enveloppes, le rythme et le
                timing fiscal des retraits pèsent autant que des années d'épargne.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LES 5 STRATÉGIES */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Les briques d'une retraite par capitalisation</span>
          <h2>Cinq briques, un seul bon ordre : le vôtre</h2>
          <p style={{ maxWidth: "640px" }}>
            Aucune de ces briques n'est bonne ou mauvaise en soi. Ce qui compte, c'est leur
            articulation avec votre âge, votre tranche d'imposition, votre horizon et votre besoin
            de liquidité.
          </p>
          <div className="card-grid">
            {strategies.map((s) => (
              <Link key={s.to} to={s.to} className="card">
                <span className="card-kicker">{s.kicker}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="card-more">Comprendre cette brique →</span>
              </Link>
            ))}
            <Link to="/strategies" className="card">
              <span className="card-kicker">Vue d'ensemble</span>
              <h3>Les 5 briques comparées</h3>
              <p>Comment ces briques s'articulent selon votre profil — et par où commencer.</p>
              <span className="card-more">Voir le panorama →</span>
            </Link>
          </div>
        </div>
      </section>

      <BlocLiberaux />

      {/* TROIS ESPACES PAR SITUATION PROFESSIONNELLE */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Selon votre situation</span>
          <h2>Trois espaces selon votre statut professionnel</h2>
          <p style={{ maxWidth: "640px" }}>
            Les régimes obligatoires, les cotisations et les enveloppes disponibles diffèrent selon
            le statut. Chaque espace rassemble des guides et des comparatifs adaptés.
          </p>
          <div className="card-grid">
            <Link to="/professions-liberales" className="card">
              <span className="card-kicker">Espace 1</span>
              <h3>Professions libérales</h3>
              <p>Caisses autonomes, revenus variables, exercice en société : notre cœur de métier historique.</p>
              <span className="card-more">Ouvrir l'espace →</span>
            </Link>
            <Link to="/independants" className="card">
              <span className="card-kicker">Espace 2</span>
              <h3>Indépendants</h3>
              <p>Artisans, commerçants, micro-entrepreneurs, dirigeants : régime des indépendants, PER et Madelin.</p>
              <span className="card-more">Ouvrir l'espace →</span>
            </Link>
            <Link to="/salaries" className="card">
              <span className="card-kicker">Espace 3</span>
              <h3>Salariés</h3>
              <p>Régime général et Agirc-Arrco, épargne salariale, PER : compléter ses pensions.</p>
              <span className="card-more">Ouvrir l'espace →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* RÉASSURANCE */}
      <section className="section section-ivoire">
        <div className="container">
          <span className="eyebrow">Pourquoi nous faire confiance</span>
          <h2>Un site qui montre son travail</h2>
          <ConfianceBloc />
          <p style={{ marginTop: "1.5rem" }}>
            Ce site s'inscrit dans l'écosystème du cabinet de conseil patrimonial global{" "}
            <a href="https://rempartfinancier.fr" target="_blank" rel="noopener noreferrer">
              Le Rempart Financier
            </a>
            .
          </p>
        </div>
      </section>

      {/* ASSIGNMENT SELLING */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Avant notre rendez-vous, lisez ça</span>
          <h2>Trois lectures pour arriver préparé</h2>
          <p style={{ maxWidth: "640px" }}>
            Un bon entretien commence par un client informé. Ces trois guides répondent aux
            questions qu'on nous pose le plus souvent — franchement, chiffres datés et limites
            comprises.
          </p>
          <div className="card-grid">
            <Link to="/guide/combien-faut-il-epargner-pour-la-retraite" className="card">
              <span className="card-kicker">Guide</span>
              <h3>Combien faut-il vraiment épargner pour la retraite ?</h3>
              <p>Une question très fréquente — avec des ordres de grandeur honnêtes, pas un chiffre magique.</p>
              <span className="card-more">Lire le guide →</span>
            </Link>
            <Link to="/guide/per-vs-assurance-vie-retraite" className="card">
              <span className="card-kicker">Guide</span>
              <h3>PER ou assurance-vie : le vrai comparatif</h3>
              <p>Fiscalité à l'entrée contre fiscalité à la sortie — et pourquoi votre TMI décide.</p>
              <span className="card-more">Lire le guide →</span>
            </Link>
            <Link to="/strategies/decumulation" className="card">
              <span className="card-kicker">Guide</span>
              <h3>La décumulation expliquée simplement</h3>
              <p>Convertir son capital en revenus : l'étape que presque personne ne prépare.</p>
              <span className="card-more">Lire le guide →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <CtaBanner />
    </>
  );
}
