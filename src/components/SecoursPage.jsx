import { Component, useEffect } from "react";
import { pageAffichee } from "../lib/rechargement.js";

// Rendu à côté de la page, dans la même frontière d'attente : son effet ne part que page affichée.
export function PageAffichee() {
  useEffect(pageAffichee, []);
  return null;
}

// Page de secours quand le contenu ne peut pas se charger : évite l'écran blanc.
export default class SecoursPage extends Component {
  state = { erreur: false };

  static getDerivedStateFromError() {
    return { erreur: true };
  }

  componentDidUpdate(avant) {
    if (this.state.erreur && avant.chemin !== this.props.chemin) this.setState({ erreur: false });
  }

  render() {
    if (!this.state.erreur) return this.props.children;
    return (
      <div className="container prose" role="alert">
        <h1>Cette page n'a pas pu se charger</h1>
        <p>
          <a href={this.props.chemin}>Recharger la page</a> ou{" "}
          <a href="/">revenir à l'accueil</a>. Vous pouvez aussi nous appeler au{" "}
          <a href="tel:+33184163791">01 84 16 37 91</a>.
        </p>
      </div>
    );
  }
}
