// Consentement à la mesure d'audience : Google Tag Manager (qui déclenche Google Analytics
// et le pixel Meta) n'est chargé qu'après un accord explicite. Le choix est gardé 6 mois.
const CLE = "capitalretraite_consentement";
const GTM_ID = "GTM-5TFZ445H";
const DUREE_MS = 182 * 24 * 3600 * 1000;
export const EVENEMENT_REOUVRIR = "capitalretraite:cookies";

export function lireChoix() {
  try {
    const { choix, date } = JSON.parse(window.localStorage.getItem(CLE));
    return Date.now() - date < DUREE_MS ? choix : null;
  } catch {
    return null;
  }
}

export function enregistrerChoix(choix) {
  try {
    window.localStorage.setItem(CLE, JSON.stringify({ choix, date: Date.now() }));
  } catch {
    /* stockage indisponible : le bandeau sera reproposé */
  }
}

export function chargerGTM() {
  if (window.__gtmCharge) return;
  window.__gtmCharge = true;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}
