import { useState } from "react";
import { Link } from "react-router-dom";
import QuestionBox from "../components/QuestionBox.jsx";
import { FormLeadMagnet } from "../components/Forms.jsx";
import { ConfianceBloc, PILIER } from "../components/Parcours.jsx";

// Photo d'Alexandre : déposer le fichier dans public/ puis indiquer son chemin ici
// (exemple : "/alexandre-pollet.jpg"). Tant que c'est vide, le bloc s'affiche sans photo.
const PHOTO_ALEXANDRE = null;

const QUESTIONS = [
  {
    q: "Et si la bourse chute juste avant mon départ ?",
    r: [
      "C'est le bon moment pour y penser, avant que ça arrive. Rien n'oblige à garder tout son argent en actions jusqu'au dernier jour : on peut réduire la part risquée pendant les années qui précèdent.",
      "On garde aussi de côté de quoi vivre un certain temps sans rien vendre. Cela limite les dégâts, sans les supprimer.",
    ],
    to: "/guide/krach-avant-la-retraite-que-faire",
    lien: "Lire le guide sur le krach avant la retraite",
  },
  {
    q: "PER ou assurance-vie ?",
    r: [
      "Regardez d'abord deux choses : votre tranche d'impôt, et si vous risquez d'avoir besoin de cet argent avant la retraite.",
      "Le PER fait baisser l'impôt aujourd'hui, mais il est bloqué sauf exceptions et la sortie est taxée. L'assurance-vie reste disponible. On peut aussi avoir les deux.",
    ],
    to: "/guide/per-ou-assurance-vie-selon-age-et-tmi",
    lien: "Lire la comparaison",
  },
  {
    q: "J'ai 58 ans, est-ce trop tard ?",
    r: [
      "Non, mais on ne fait pas la même chose qu'à 40 ans. À 58 ans, vérifier son relevé de carrière et choisir sa date de départ peut compter autant qu'un nouveau placement.",
      "L'argent dont vous aurez besoin dans les premières années n'a pas grand-chose à faire en bourse.",
    ],
    to: "/guide/preparer-sa-retraite-a-50-ans",
    lien: "Voir par où commencer après 50 ans",
  },
  {
    q: "Mon contrat à la banque est-il trop cher ?",
    r: [
      "Prenez votre dernier relevé annuel. Additionnez les frais du contrat et ceux des fonds qu'il contient : c'est ce total qui compte.",
      "Si vous ne trouvez pas les frais des fonds, demandez-les par écrit à votre banque.",
    ],
    to: "/guide-audit-assurance-vie",
    lien: "Faire le calcul avec la grille en 20 points",
  },
  {
    q: "De combien vais-je manquer chaque mois ?",
    r: [
      "Votre pension estimée se trouve sur info-retraite.fr. Comparez-la à ce que vous dépensez réellement aujourd'hui, moins ce qui aura disparu, comme un crédit.",
      "La différence, c'est ce qu'il reste à financer.",
    ],
    to: "/simulateur-retraite",
    lien: "Ouvrir le simulateur",
  },
];

// Chaque page contient la vidéo correspondante.
const VIDEOS = [
  ["/guide/krach-avant-la-retraite-que-faire", "-40 % en Bourse : retraite fichue ?", "24 décembre"],
  ["/guide/8-pour-cent-par-an-en-bourse-realiste", "8 % par an en bourse : une utopie ?", "24 décembre"],
  ["/guide/2-euros-de-retraite-pour-1-euro-cotise", "Retraite : 2 € reçus pour 1 € cotisé, ça vaut quoi ?", "23 décembre"],
  ["/guide/assurance-vie-commune-entre-epoux", "Pas d'assurance-vie commune sans avoir vu ça", "22 décembre"],
  ["/strategies/per", "Le PER n'est pas un placement retraite", "16 décembre"],
];

const METIERS = [
  ["/professions-liberales", "Je suis en profession libérale"],
  ["/independants", "Je suis artisan, commerçant ou gérant"],
  ["/salaries", "Je suis salarié"],
];

const PLACEMENTS = [
  ["/strategies/per", "Le PER", "Moins d'impôt aujourd'hui, argent bloqué jusqu'à la retraite sauf exceptions, sortie imposée."],
  ["/strategies/assurance-vie-retraite", "L'assurance-vie", "L'argent reste disponible. Les frais varient beaucoup d'un contrat à l'autre."],
  ["/strategies/pea-retraite", "Le PEA", "Des actions, sur longue durée. Le capital peut baisser."],
  ["/strategies/immobilier-retraite", "L'immobilier", "Des loyers possibles, avec des travaux, des impôts et une revente parfois lente."],
  ["/strategies/decumulation", "Les retraits", "Dans quel ordre vider ses comptes une fois à la retraite."],
];

const LECTURES = [
  [PILIER, "La retraite par capitalisation, expliquée du début à la fin"],
  ["/guide/combien-faut-il-epargner-pour-la-retraite", "Combien mettre de côté chaque mois"],
  ["/guide/combien-coute-une-assurance-vie", "Ce que coûte vraiment une assurance-vie"],
  ["/guide/combien-coute-rachat-trimestres-retraite", "Racheter des trimestres, ou pas"],
  ["/guide/ordre-de-decaissement-retraite", "Dans quel ordre retirer son argent"],
];

function QuestionsFrequentes() {
  const [choix, setChoix] = useState(0);
  return (
    <section className="bande-bleu-fonce">
      <div className="container">
        <h2>On nous demande souvent</h2>
        <div className="qr">
          {QUESTIONS.map(({ q, r, to, lien }, i) => (
            <div className="qr-item" key={q}>
              <button
                type="button"
                className="qr-question"
                aria-expanded={choix === i}
                aria-controls={`qr-${i}`}
                onClick={() => setChoix(i)}
              >
                {q}
              </button>
              <div className="qr-reponse" id={`qr-${i}`} hidden={choix !== i}>
                <h3>{q}</h3>
                {r.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                <Link to={to}>{lien}</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1>Qu'est-ce qui vous tracasse pour la retraite&nbsp;?</h1>
          <QuestionBox />
          <p className="sub">
            Nous lisons chaque message et répondons par mail. Une phrase suffit, les fautes ne
            dérangent personne.
          </p>
        </div>
      </section>

      <QuestionsFrequentes />

      <section className="section" id="qui">
        <div className={`container${PHOTO_ALEXANDRE ? " deux-colonnes" : ""}`}>
          {PHOTO_ALEXANDRE && (
            <img className="photo-alexandre" src={PHOTO_ALEXANDRE} alt="Alexandre Pollet" width="440" height="550" loading="lazy" />
          )}
          <div className={PHOTO_ALEXANDRE ? undefined : "deux-colonnes"}>
            <h2>C'est moi qui vous réponds.</h2>
            <div className="texte-large">
              <p>
                Alexandre Pollet. J'ai fait l'EDHEC, travaillé dans des cabinets parisiens, passé un
                an en banque, puis je suis redevenu indépendant. Je publie aussi des vidéos sous le
                nom Le Rempart Financier.
              </p>
              <p>
                Lire le site et poser une question ne coûte rien. Si vous voulez aller plus loin, ma
                rémunération vous est précisée par écrit avant tout engagement.
              </p>
              <p>
                <Link to="/bilan-retraite" className="btn btn-secondary">
                  Choisir un horaire pour s'appeler
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bande-jaune" id="videos">
        <div className="container">
          <h2>Vos commentaires, mes réponses en vidéo</h2>
          <ul className="lignes">
            {VIDEOS.map(([to, titre, date]) => (
              <li key={to}>
                <Link to={to}>
                  <span>{titre}</span>
                  <span className="lignes-detail">{date}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container deux-colonnes">
          <div>
            <h2>Votre métier change le calcul</h2>
            <p>
              Un infirmier libéral, une salariée et un gérant de SARL ne cotisent pas au même endroit
              et ne toucheront pas la même part de leur revenu.
            </p>
          </div>
          <ul className="lignes">
            {METIERS.map(([to, t]) => (
              <li key={to}>
                <Link to={to}>{t}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-ivoire">
        <div className="container deux-colonnes">
          <div>
            <h2>Où mettre son argent</h2>
            <p>
              Le choix dépend surtout de votre âge, de votre impôt et de la date à laquelle vous aurez
              besoin de l'argent.
            </p>
            <p>
              <Link to="/strategies">Tout comparer côte à côte</Link>
            </p>
          </div>
          <ul className="lignes">
            {PLACEMENTS.map(([to, t, d]) => (
              <li key={to}>
                <Link to={to} className="lignes-texte">
                  <strong>{t}</strong>
                  <span>{d}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container deux-colonnes">
          <div>
            <h2>Si vous préférez lire avant d'écrire</h2>
            <p>
              <Link to="/guides">Voir tous les guides</Link>
            </p>
          </div>
          <ul className="lignes">
            {LECTURES.map(([to, t]) => (
              <li key={to}>
                <Link to={to}>{t}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section-ivoire">
        <div className="container deux-colonnes">
          <div>
            <h2>Vérifiez votre assurance-vie en 20 points</h2>
            <p>
              Un PDF à remplir avec votre dernier relevé annuel sous les yeux. Comptez vingt minutes.{" "}
              <Link to="/guide-audit-assurance-vie">Voir ce que contient le PDF</Link>
            </p>
          </div>
          <FormLeadMagnet
              pdfUrl="/guides/grille-audit-assurance-vie.pdf"
              pdfNomFichier="grille-audit-assurance-vie.pdf"
              guideTitre="la grille d'audit assurance-vie"
            />
        </div>
      </section>

      <section className="section">
        <div className="container deux-colonnes">
          <h2>Qui est derrière ce site</h2>
          <ConfianceBloc />
        </div>
      </section>
    </>
  );
}
