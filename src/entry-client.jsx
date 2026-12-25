import { hydrateRoot, createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./styles.css";
import { demarrerRejeu } from "./lib/envoi-fiable.js";
import { surveillerFichiersManquants } from "./lib/rechargement.js";

surveillerFichiersManquants();

const container = document.getElementById("root");
// v7_startTransition : pendant le chargement du fichier d'une page (voir
// scripts/vite-pages-paresseuses.mjs), la page en cours reste affichée.
const app = (
  <BrowserRouter future={{ v7_startTransition: true }}>
    <App />
  </BrowserRouter>
);

// Hydrate le HTML prerendu ; fallback createRoot en dev (root vide).
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

demarrerRejeu();
