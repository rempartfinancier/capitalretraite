import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { envoyerFiable } from "../lib/envoi-fiable.js";

// Champ « posez votre question », présent sur l'accueil et en bas des pages.
// La question d'abord ; prénom et email ne sont demandés qu'ensuite.
// Même canal que le formulaire de contact (formulaire: "contact").
export default function QuestionBox({ exemple = "J'ai 54 ans, un PER ouvert à la banque et…" }) {
  const id = useId();
  const [etape, setEtape] = useState("question"); // question | coordonnees | envoye
  const [envoi, setEnvoi] = useState(false);
  const [error, setError] = useState(false);
  const prenomRef = useRef(null);

  async function handleSubmit(e) {
    e.preventDefault();
    if (etape === "question") {
      setEtape("coordonnees");
      setTimeout(() => prenomRef.current?.focus(), 0);
      return;
    }
    if (envoi) return; // évite le double envoi
    setError(false);
    setEnvoi(true);
    const data = Object.fromEntries(new FormData(e.target));
    try {
      const ok = await envoyerFiable("/api/send-lead-email", {
        ...data,
        formulaire: "contact",
        pageUrl: window.location.href,
      });
      if (ok) {
        setEtape("envoye");
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: "generate_lead", lead_source: "question" });
      } else {
        setError(true);
      }
    } catch {
      setError(true);
    } finally {
      setEnvoi(false);
    }
  }

  if (etape === "envoye") {
    return (
      <div className="question-box question-envoyee" role="status">
        <p>
          <strong>Votre question est bien partie.</strong> Nous vous répondons par mail, en général
          sous 48 h ouvrées. Si vous préférez en parler,{" "}
          <a href="https://cal.com/rempartfinancier/30min" target="_blank" rel="noopener noreferrer">
            choisissez un horaire
          </a>
          .
        </p>
      </div>
    );
  }

  const suite = etape === "coordonnees";
  return (
    <form className="question-box" onSubmit={handleSubmit}>
      <div className="question-ligne">
        <label className="visually-hidden" htmlFor={`${id}-q`}>Votre question</label>
        <textarea id={`${id}-q`} name="MESSAGE" rows={2} required placeholder={exemple} />
        {!suite && (
          <button type="submit" className="btn btn-jaune">Poser ma question</button>
        )}
      </div>
      {suite && (
        <div className="question-suite">
          <div>
            <label htmlFor={`${id}-p`}>Votre prénom</label>
            <input ref={prenomRef} id={`${id}-p`} name="PRENOM" type="text" required autoComplete="given-name" />
          </div>
          <div>
            <label htmlFor={`${id}-e`}>Où vous répondre (email)</label>
            <input id={`${id}-e`} name="EMAIL" type="email" required autoComplete="email" />
          </div>
          <button type="submit" className="btn btn-jaune" disabled={envoi} aria-busy={envoi}>
            {envoi ? "Envoi…" : "Envoyer"}
          </button>
          <p className="question-note">
            Votre adresse sert uniquement à vous répondre.{" "}
            <Link to="/confidentialite">Confidentialité</Link>
          </p>
        </div>
      )}
      {error && (
        <p role="alert" className="question-note">
          L'envoi n'a pas abouti. Votre question est conservée sur cet appareil et sera renvoyée
          automatiquement. Vous pouvez aussi nous appeler au 01 84 16 37 91.
        </p>
      )}
    </form>
  );
}
