import { Link } from "react-router-dom";
import { CtaBanner } from "../components/Layout.jsx";
import { FormLeadMagnet } from "../components/Forms.jsx";
import { ConfianceBloc, PILIER } from "../components/Parcours.jsx";
import BlocLiberaux from "../components/BlocLiberaux.jsx";

const strategies = [
  {
    to: "/strategies/per",
    title: "Le PER",
    text: "Il fait baisser l'impôt l'année du versement. En échange, l'argent est bloqué jusqu'à la retraite, sauf exceptions, et la sortie est imposée.",
  },
  {
    to: "/strategies/assurance-vie-retraite",
    title: "L'assurance-vie",
    text: "L'argent reste disponible et l'impôt s'allège après huit ans. Tout dépend ensuite des frais et des fonds du contrat.",
  },
  {
    to: "/strategies/pea-retraite",
    title: "Le PEA",
    text: "Pour investir en actions sur longue durée. Après cinq ans, les gains échappent à l'impôt sur le revenu, mais pas aux prélèvements sociaux.",
  },
  {
    to: "/strategies/immobilier-retraite",
    title: "L'immobilier",
    text: "SCPI, location meublée, démembrement : des loyers possibles à la retraite, avec des frais, des travaux et une revente parfois lente.",
  },
  {
    to: "/strategies/decumulation",
    title: "Les retraits",
    text: "Une fois à la retraite, dans quel ordre vider ses comptes, et à quel rythme ? On y pense souvent trop tard.",
  },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container">
          <h1>Retraite par capitalisation : combien vous manquera-t-il, et comment le financer ?</h1>
          <p className="sub">
            Votre pension ne remplacera qu'une partie de vos revenus. On vous aide à estimer le
            reste, puis à comparer les façons de l'épargner, frais et risques compris.
          </p>
          <div className="hero-ctas">
            <Link to="/simulateur-retraite" className="btn btn-primary">
              Estimer ce qu'il me manquera
            </Link>
            <Link to="/contact" className="btn btn-secondary">
              Poser une question
            </Link>
          </div>
          <div className="lifeline" aria-hidden="true">
            <div className="mark" style={{ left: "8%" }}>
              <strong>45 ans</strong>
              <span>épargner</span>
            </div>
            <div className="mark" style={{ left: "45%" }}>
              <strong>58 ans</strong>
              <span>sécuriser</span>
            </div>
            <div className="mark accent" style={{ left: "72%" }}>
              <strong>64 ans</strong>
              <span>partir</span>
            </div>
            <div className="mark accent" style={{ left: "94%" }}>
              <strong>90 ans +</strong>
              <span>faire durer</span>
            </div>
          </div>
        </div>
      </section>

      {/* PAR OÙ COMMENCER */}
      <section className="section section-ivoire">
        <div className="container prose">
          <h2>Par où commencer ?</h2>
          <p>
            Si le sujet est nouveau pour vous, lisez d'abord{" "}
            <Link to={PILIER}>le guide complet de la retraite par capitalisation</Link>. Il explique
            ce que couvre la pension, ce qu'elle laisse de côté et ce que vous risquez en épargnant
            par vous-même.
          </p>
          <p>
            Vous savez déjà que vous voulez épargner ? Voyez{" "}
            <Link to="/guide/meilleure-enveloppe-retraite">quel placement convient à quel objectif</Link>
            , ou parcourez{" "}
            <Link to="/retraite-par-capitalisation">tous nos guides classés par profil</Link>.
          </p>
          <p>
            Vous préférez en parler ? Le{" "}
            <Link to="/bilan-retraite">premier échange est gratuit</Link> et se fait en visio.
          </p>
        </div>
      </section>

      {/* À LA UNE — articles phares */}
      <section className="section">
        <div className="container">
          <h2>Ce que coûtent les contrats déjà ouverts</h2>
          <p style={{ maxWidth: "640px" }}>
            Beaucoup de gens ont une assurance-vie, un PER ou un PEA ouvert un jour à la banque et
            jamais relu depuis. Voici ce qu'il faut regarder dessus.
          </p>
          <div className="card-grid">
            <Link to="/guide/pourquoi-votre-assurance-vie-rapporte-peu" className="card">
              <h3>Pourquoi votre assurance-vie rapporte si peu</h3>
              <p>
                Les frais ne sont pas tous sur le relevé. Où les trouver, et comment savoir si votre
                contrat est cher.
              </p>
              <span className="card-more">Lire l'article</span>
            </Link>
            <Link to="/guide/per-bancaire-frais-gestion-horizon" className="card">
              <h3>PER bancaire : ce qu'il faut vérifier</h3>
              <p>
                L'économie d'impôt fait oublier le reste. Regardez aussi les frais, les fonds
                proposés et la gestion choisie par défaut.
              </p>
              <span className="card-more">Lire l'article</span>
            </Link>
            <Link to="/guide/pea-banque-ou-courtier" className="card">
              <h3>PEA : banque ou courtier en ligne ?</h3>
              <p>
                Le même PEA coûte plus ou moins cher selon l'endroit où il est ouvert. On compare, et
                on explique comment le transférer.
              </p>
              <span className="card-more">Lire l'article</span>
            </Link>
          </div>
        </div>
      </section>

      {/* GUIDE GRATUIT — lead magnet PDF (section additive, indépendante des autres) */}
      <section className="section">
        <div className="container">
          <h2>Vérifiez votre assurance-vie en 20 points</h2>
          <p style={{ maxWidth: "640px" }}>
            Un PDF à remplir avec votre dernier relevé annuel sous les yeux. Comptez vingt minutes. À
            la fin, vous savez si votre contrat est cher.
          </p>
          <div style={{ maxWidth: "480px", marginTop: "1.5rem" }}>
            <FormLeadMagnet
              pdfUrl="/guides/grille-audit-assurance-vie.pdf"
              pdfNomFichier="grille-audit-assurance-vie.pdf"
              guideTitre="la grille d'audit assurance-vie"
            />
          </div>
          <p style={{ marginTop: "1rem" }}>
            <Link to="/guide-audit-assurance-vie">Voir ce que contient le PDF</Link>
          </p>
        </div>
      </section>

      {/* PROBLÈME — 3 réalités */}
      <section className="section section-ivoire">
        <div className="container">
          <h2>Ce que l'on découvre souvent trop tard</h2>
          <div className="realites">
            <div className="realite">
              <h3>Plus on gagne, plus la chute est forte</h3>
              <p>
                La part du revenu couverte par la pension diminue quand le salaire monte. Pour un
                cadre, la première pension peut être nettement inférieure au dernier salaire.
              </p>
            </div>
            <div className="realite">
              <h3>À somme égale, il ne reste pas la même chose</h3>
              <p>
                Un PER, une assurance-vie et un PEA ne sont pas imposés de la même façon, ni au même
                moment. Ce qui compte, c'est la somme que vous toucherez une fois l'impôt payé.
              </p>
            </div>
            <div className="realite">
              <h3>Épargner est une chose, retirer en est une autre</h3>
              <p>
                Le compte que vous videz en premier et le rythme de vos retraits changent l'impôt à
                payer et le temps pendant lequel votre argent durera.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* LES 5 STRATÉGIES */}
      <section className="section">
        <div className="container">
          <h2>Où mettre son argent pour la retraite</h2>
          <p style={{ maxWidth: "640px" }}>
            Le choix dépend surtout de votre âge, de votre impôt et de la date à laquelle vous aurez
            besoin de l'argent. On peut très bien en combiner plusieurs.
          </p>
          <div className="card-grid">
            {strategies.map((s) => (
              <Link key={s.to} to={s.to} className="card">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="card-more">En savoir plus</span>
              </Link>
            ))}
            <Link to="/strategies" className="card">
              <h3>Tout comparer</h3>
              <p>Les cinq solutions côte à côte, avec leurs défauts.</p>
              <span className="card-more">Voir la comparaison</span>
            </Link>
          </div>
        </div>
      </section>

      <BlocLiberaux />

      {/* TROIS ESPACES PAR SITUATION PROFESSIONNELLE */}
      <section className="section">
        <div className="container">
          <h2>Selon votre métier</h2>
          <p style={{ maxWidth: "640px" }}>
            Un infirmier libéral, une salariée et un gérant de SARL ne cotisent pas au même endroit et
            ne toucheront pas la même part de leur revenu.
          </p>
          <div className="card-grid">
            <Link to="/professions-liberales" className="card">
              <h3>Professions libérales</h3>
              <p>Votre caisse, vos cotisations, la vente du cabinet. C'est avec les libéraux que nous avons commencé.</p>
              <span className="card-more">Voir les guides</span>
            </Link>
            <Link to="/independants" className="card">
              <h3>Indépendants</h3>
              <p>Artisans, commerçants, micro-entrepreneurs, gérants : ce que vos cotisations vous donneront.</p>
              <span className="card-more">Voir les guides</span>
            </Link>
            <Link to="/salaries" className="card">
              <h3>Salariés</h3>
              <p>Pension de base, points Agirc-Arrco, épargne de l'entreprise : ce que vous avez déjà, ce qui manque.</p>
              <span className="card-more">Voir les guides</span>
            </Link>
          </div>
        </div>
      </section>

      {/* RÉASSURANCE */}
      <section className="section section-ivoire">
        <div className="container">
          <h2>Qui est derrière ce site</h2>
          <ConfianceBloc />
          <p style={{ marginTop: "1.5rem" }}>
            Capital Retraite est un site du{" "}
            <a href="https://rempartfinancier.fr" target="_blank" rel="noopener noreferrer">
              Rempart Financier
            </a>
            .
          </p>
        </div>
      </section>

      {/* ASSIGNMENT SELLING */}
      <section className="section">
        <div className="container">
          <h2>À lire avant de nous appeler</h2>
          <p style={{ maxWidth: "640px" }}>
            Ces trois guides répondent à des questions qui reviennent souvent. Vous n'aurez peut-être
            plus besoin de nous après.
          </p>
          <div className="card-grid">
            <Link to="/guide/combien-faut-il-epargner-pour-la-retraite" className="card">
              <h3>Combien faut-il vraiment épargner pour la retraite ?</h3>
              <p>Des ordres de grandeur selon l'âge où vous commencez et ce que vous visez.</p>
              <span className="card-more">Lire le guide</span>
            </Link>
            <Link to="/guide/per-vs-assurance-vie-retraite" className="card">
              <h3>PER ou assurance-vie ?</h3>
              <p>Payer moins d'impôt maintenant ou plus tard : votre tranche fait souvent la différence.</p>
              <span className="card-more">Lire le guide</span>
            </Link>
            <Link to="/strategies/decumulation" className="card">
              <h3>Retirer son argent sans se tromper d'ordre</h3>
              <p>Ce qui se passe quand on arrête de verser et qu'on commence à vivre dessus.</p>
              <span className="card-more">Lire le guide</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <CtaBanner title="Une question sur votre retraite ? Posez-la." button="Écrire ou prendre rendez-vous" to="/contact" />
    </>
  );
}
