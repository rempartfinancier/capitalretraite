import { Link } from "react-router-dom";

// Bloc de maillage vers l'espace « Professions libérales » (accueil, hubs).
// Positionnement formulé sans chiffre ni superlatif : uniquement qualitatif.
export default function BlocLiberaux({ titre = "Vous êtes profession libérale ?" }) {
  return (
    <section className="section section-ivoire" aria-labelledby="bloc-liberaux-titre">
      <div className="container prose">
        <span className="eyebrow">Espace professions libérales</span>
        <h2 id="bloc-liberaux-titre">{titre}</h2>
        <p>
          Les professionnels libéraux sont notre cœur de métier historique ; nous accompagnons
          ensuite les indépendants, et aujourd'hui aussi les salariés. Médecins, avocats,
          architectes, experts-comptables, infirmiers, pharmaciens… : chaque profession dépend de
          sa propre caisse de retraite, avec des règles qui lui sont propres.
        </p>
        <p>
          <Link to="/professions-liberales">
            Découvrir l'espace professions libérales : caisses, PER, Madelin, épargne →
          </Link>
        </p>
      </div>
    </section>
  );
}
