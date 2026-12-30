import { Link } from "react-router-dom";
import { PHOTOS } from "../../scripts/og/photos.mjs";

export default function MentionsLegales() {
  return (
    <section className="section">
      <div className="container prose">
        <h1>Mentions légales</h1>

        <p>
          Éditeur : EXP Capital, SASU au capital de 1 000 €, immatriculée au RCS de Versailles
          sous le n° 987 986 247, siège social 25 bis rue de la Côte, 78220 Viroflay. Inscrite à
          l'ORIAS sous le n° 25005915 (<a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer">www.orias.fr</a>).
          Directeur de la publication : Alexandre Pollet.
          <br />
          Contact : <Link to="/contact">page contact</Link> ou téléphone au{" "}
          <a href="tel:+33184163791">01 84 16 37 91</a>.
          <br />
          Hébergeur : Hostinger International Ltd.
          <br />
          Avertissement : les contenus publiés sur ce site ont une vocation exclusivement
          informative et éducative. Ils ne constituent pas un conseil en investissement financier
          au sens de la réglementation AMF. Tout investissement comporte un risque de perte en
          capital. Les performances passées ne préjugent pas des performances futures.
        </p>
        <p>
          Les statuts exacts, l'association professionnelle, l'assurance de responsabilité civile
          professionnelle et le médiateur sont précisés dans les documents remis avant toute
          mission ; voir aussi <Link to="/comment-nous-travaillons">comment nous travaillons</Link>{" "}
          et la <Link to="/confidentialite">politique de confidentialité</Link>.
        </p>

        <h2>Propriété intellectuelle</h2>
        <p>
          L'ensemble des contenus de ce site (textes, structure, éléments graphiques) est protégé
          par le droit de la propriété intellectuelle. Toute reproduction non autorisée est
          interdite.
        </p>

        <h2 id="credits-photos">Crédits photos</h2>
        <p>
          Images d'aperçu affichées lors du partage d'une page (Wikimedia Commons), recadrées et
          accompagnées d'un titre. Licences :{" "}
          <a href="https://creativecommons.org/publicdomain/zero/1.0/deed.fr" target="_blank" rel="noopener noreferrer">CC0</a>,{" "}
          <a href="https://creativecommons.org/licenses/by/2.0/deed.fr" target="_blank" rel="noopener noreferrer">CC BY 2.0</a>{" "}
          ou domaine public.
        </p>
        <ul>
          {Object.values(PHOTOS).map((p) => (
            <li key={p.source}>
              <a href={p.source} target="_blank" rel="noopener noreferrer">{p.titre}</a>, {p.auteur}, {p.licence}
            </li>
          ))}
        </ul>

        <h2>Réclamations</h2>
        <p>
          Pour toute réclamation, vous pouvez nous écrire via la page contact ou à l'adresse
          postale ci-dessus.
        </p>
      </div>
    </section>
  );
}
