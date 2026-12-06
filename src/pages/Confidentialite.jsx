import { Link } from "react-router-dom";

export default function Confidentialite() {
  return (
    <section className="section">
      <div className="container prose">
        <h1>Politique de confidentialité</h1>
        <p>
          Cette politique décrit comment capitalretraite.com, édité par EXP Capital (SASU),
          collecte et traite vos données personnelles, conformément au Règlement général sur la
          protection des données (RGPD) et à la loi Informatique et Libertés.
        </p>

        <h2>Données collectées</h2>
        <p>
          Nous collectons uniquement les données que vous nous transmettez volontairement via nos
          formulaires : prénom, adresse email, numéro de téléphone, tranche d'âge, fourchette de
          patrimoine, situation professionnelle et contenu de vos messages.
        </p>

        <h2>Finalités</h2>
        <ul>
          <li>Préparer et organiser l'entretien que vous demandez (bilan retraite, contact) ;</li>
          <li>Répondre à vos messages ;</li>
          <li>
            Vous adresser, avec votre accord, des contenus pédagogiques par email — vous pouvez
            vous désinscrire à tout moment via le lien présent dans chaque envoi.
          </li>
        </ul>
        <p>
          Ces informations sont confidentielles et servent uniquement à préparer votre entretien
          et à répondre à vos demandes. Elles ne sont ni vendues, ni louées, ni cédées à des tiers
          à des fins commerciales.
        </p>

        <h2>Sous-traitants</h2>
        <p>
          Les données de formulaires sont traitées via Brevo (gestion des contacts et emails) et
          la prise de rendez-vous via Cal.com. Ces prestataires agissent en qualité de
          sous-traitants et présentent des garanties de conformité au RGPD.
        </p>

        <h2>Durée de conservation</h2>
        <p>
          Vos données sont conservées pendant la durée de la relation, puis au maximum trois ans
          après le dernier contact pour les prospects, sauf obligation légale de conservation plus
          longue.
        </p>

        <h2>Mesure d'audience</h2>
        <p>
          Ce site peut utiliser Google Analytics 4 à des fins de mesure d'audience. Aucun dispositif
          de publicité ciblée tierce n'est utilisé.
        </p>

        <h2>Vos droits</h2>
        <p>
          Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation,
          d'opposition et de portabilité sur vos données. Pour les exercer, écrivez-nous via la{" "}
          <Link to="/contact">page contact</Link> en précisant l'objet de votre demande, ou par
          courrier à l'adresse du siège indiquée dans les{" "}
          <Link to="/mentions-legales">mentions légales</Link>. Une pièce justificative d'identité
          peut vous être demandée en cas de doute raisonnable. Vous pouvez également introduire
          une réclamation auprès de la CNIL (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>).
        </p>
      </div>
    </section>
  );
}
