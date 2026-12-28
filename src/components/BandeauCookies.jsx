import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { EVENEMENT_REOUVRIR, chargerGTM, effacerCookiesMesure, enregistrerChoix, lireChoix } from "../lib/consentement.js";

// Rien n'est rendu au prérendu : le bandeau n'apparaît qu'une fois le choix lu dans le navigateur.
export default function BandeauCookies() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const choix = lireChoix();
    if (choix === "accepte") chargerGTM();
    else effacerCookiesMesure();
    if (!choix) setVisible(true);
    const rouvrir = () => setVisible(true);
    window.addEventListener(EVENEMENT_REOUVRIR, rouvrir);
    return () => window.removeEventListener(EVENEMENT_REOUVRIR, rouvrir);
  }, []);

  if (!visible) return null;

  const choisir = (choix) => {
    enregistrerChoix(choix);
    setVisible(false);
    if (choix === "accepte") {
      chargerGTM();
      return;
    }
    effacerCookiesMesure();
    // Retrait après un accord : on recharge pour arrêter les outils déjà lancés.
    if (window.__gtmCharge) window.location.reload();
  };

  return (
    <div className="bandeau-cookies" role="dialog" aria-label="Choix sur les cookies">
      <p>
        Avec votre accord, nous mesurons l'audience et l'effet de nos publicités (Google, Meta).{" "}
        <Link to="/confidentialite">En savoir plus</Link>.
      </p>
      <div>
        <button type="button" className="btn btn-secondary" onClick={() => choisir("refuse")}>
          Refuser
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => choisir("accepte")}>
          Accepter
        </button>
      </div>
    </div>
  );
}
