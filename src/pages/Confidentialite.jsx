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

        <h2>Cookies, mesure d'audience et publicité</h2>
        <p>
          Aucun outil de mesure n'est chargé sans votre accord. Si vous cliquez sur « Accepter »,
          le site charge Google Tag Manager, qui déclenche Google Analytics 4 (mesure d'audience)
          et le pixel Meta (mesure et ciblage des publicités sur Facebook et Instagram). Ces outils
          de Google et de Meta peuvent déposer des cookies et traiter des données hors de l'Union
          européenne, notamment aux États-Unis. Après votre accord, l'envoi d'un formulaire ou la
          prise d'un rendez-vous est aussi signalé à Meta.
        </p>
        <p>
          Refuser ne change rien à votre accès au site. Votre choix est conservé six mois dans votre
          navigateur et vous pouvez le modifier à tout moment avec le lien « Gérer les cookies » en
          bas de page. Si vous refusez ou retirez votre accord, le site efface les cookies de Google
          Analytics et de Meta (_ga, _fbp, _fbc), puis se recharge si ces outils étaient déjà
          lancés.
        </p>
        <p>
          Les polices de caractères du site sont chargées depuis Google Fonts, qui reçoit à cette
          occasion votre adresse IP.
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
