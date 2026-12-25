// Un onglet ouvert pendant une mise en ligne cherche des fichiers JavaScript qui n'existent plus.
// Vite le signale (vite:preloadError) : on recharge alors la page demandée, une seule fois.
const CLE = "capitalretraite_rechargement";
let echec = false;

export function surveillerFichiersManquants() {
  window.addEventListener("vite:preloadError", () => {
    echec = true;
    try {
      // Garde-fou contre la boucle : pas de second rechargement pour la même adresse.
      if (sessionStorage.getItem(CLE) === window.location.href) return;
      sessionStorage.setItem(CLE, window.location.href);
    } catch {
      return; // sans stockage, on ne peut pas garantir l'absence de boucle
    }
    window.location.reload();
  });
}

/** La page s'est affichée : le garde-fou est remis à zéro. */
export function pageAffichee() {
  if (!echec) {
    try {
      sessionStorage.removeItem(CLE);
    } catch {
      /* stockage indisponible */
    }
  }
  echec = false;
}
