import { Link } from "react-router-dom";

// Bloc de maillage vers l'espace « Professions libérales » (accueil, hubs).
// Positionnement formulé sans chiffre ni superlatif : uniquement qualitatif.
export default function BlocLiberaux({ titre = "Vous êtes profession libérale ?" }) {
  return (
    <section className="section section-ivoire" aria-labelledby="bloc-liberaux-titre">
      <div className="container prose">
        <h2 id="bloc-liberaux-titre">{titre}</h2>
        <p>
          Médecin, avocat, architecte, expert-comptable, infirmier : votre pension dépend de votre
          caisse, et les règles changent de l'une à l'autre. C'est avec des libéraux que nous avons
          commencé, et nous avons écrit un guide pour les principaux métiers.
        </p>
        <p>
          <Link to="/professions-liberales">
            Trouver le guide de votre profession libérale
          </Link>
        </p>
      </div>
    </section>
  );
}
