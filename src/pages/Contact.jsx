import { useState } from "react";
import { Link } from "react-router-dom";
import { FormContact } from "../components/Forms.jsx";
import { CalWidget } from "../components/CalWidget.jsx";

export default function Contact() {
  const [rdvPret, setRdvPret] = useState(false);

  function handleBookingReady() {
    setRdvPret(true);
    // Le calendrier s'affiche tout en haut de page (cf. plus bas) — on y ramène
    // systématiquement le visiteur, où qu'il ait scrollé pendant la saisie,
    // pour qu'il ne puisse pas le manquer.
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "generate_lead" });
    }
  }

  return (
    <>
      {rdvPret && (
        <section className="section">
          <div className="container prose">
            <div className="booking-banner" role="status">
              <span className="eyebrow">Message reçu</span>
              <h2>Choisissez votre créneau</h2>
              <p>
                Votre message est bien parti. Si vous préférez fixer l'échange tout de suite
                plutôt que d'attendre notre retour, réservez directement ci-dessous.
              </p>
              <CalWidget
                containerId="cal-contact"
                minHeight={720}
                onBookingSuccessful={() => {
                  window.dataLayer = window.dataLayer || [];
                  window.dataLayer.push({ event: "generate_lead", lead_source: "cal_booking" });
                }}
              />
              <p style={{ marginTop: "1rem" }}>
                Un souci d'affichage ? Appelez-nous au <a href="tel:+33184163791">01 84 16 37 91</a>.
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <h1>Parlons de votre retraite</h1>
          <p className="sub">
            Un entretien de 15 minutes pour faire le point — sans engagement, sans jargon.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Écrivez-nous</h2>
          <p>
            Vous préférez appeler ? Joignez-nous au{" "}
            <a href="tel:+33184163791">01 84 16 37 91</a>.
          </p>
          <FormContact onSuccess={handleBookingReady} />

          <h2>Ce qui se passe après votre message</h2>
          <p>
            Nous lisons votre message et revenons vers vous pour répondre à votre question ou
            convenir d'un échange. Cet entretien est un point de situation : il ne constitue pas un
            conseil personnalisé et ne vous engage à rien. Vous pouvez aussi commencer par le{" "}
            <Link to="/bilan-retraite">bilan retraite</Link>, estimer votre écart avec le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link> ou voir{" "}
            <Link to="/comment-nous-travaillons">comment nous travaillons</Link>.
          </p>
          <p>
            Vos données sont traitées conformément à notre{" "}
            <Link to="/confidentialite">politique de confidentialité</Link>. Les informations
            légales figurent dans les <Link to="/mentions-legales">mentions légales</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
