import { Link } from "react-router-dom";
import { FormLeadMagnet } from "../components/Forms.jsx";
import { CtaBanner } from "../components/Layout.jsx";

const PDF_URL = "/guides/grille-audit-assurance-vie.pdf";
const PDF_NOM_FICHIER = "grille-audit-assurance-vie.pdf";

export default function LeadMagnetAuditAssuranceVie() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide gratuit</span>
          <h1>Assurance-vie : la grille d'audit en 20 points</h1>
          <p className="sub">
            Prenez votre dernier relevé annuel et comptez 20 minutes. À la fin, vous savez si votre contrat vous coûte cher, sans avoir eu à prendre rendez-vous.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Ce que contient le PDF</h2>
          <ul>
            <li>
              Les 4 lignes de frais d'une assurance-vie, et l'endroit où les trouver : sur votre relevé annuel ou dans le DIC (document d'informations clés) de chaque support.
            </li>
            <li>
              Une liste de points à vérifier et à noter, en 4 blocs : frais du contrat, frais des supports et allocation,
              fiscalité de sortie, protection et clause bénéficiaire.
            </li>
            <li>
              Pour chaque type de frais, le seuil « normal » et le seuil « élevé », sur une fiche à garder.
            </li>
            <li>
              Un score sur 20 signaux avec 3 zones (vert, orange, rouge), pour savoir s'il faut regarder votre contrat de plus près.
            </li>
            <li>
              Si le score est orange ou rouge, 5 questions rédigées, à poser telles quelles à votre conseiller ou à votre banque.
            </li>
          </ul>
        </div>

        <div className="container" style={{ maxWidth: "560px" }}>
          <h2 style={{ marginTop: "2.5rem" }}>Recevoir le guide</h2>
          <FormLeadMagnet
            pdfUrl={PDF_URL}
            pdfNomFichier={PDF_NOM_FICHIER}
            guideTitre="la grille d'audit assurance-vie"
          />
        </div>
      </section>

      <section className="section section-ivoire">
        <div className="container prose">
          <h2>Questions fréquentes</h2>
          <h3>Ce guide remplace-t-il un rendez-vous avec un conseiller ?</h3>
          <p>
            Non. Il vous donne un score et les points à surveiller, sans vous dire quoi faire de votre
            contrat. Si le score est orange ou rouge, vous pouvez demander un{" "}
            <Link to="/bilan-retraite">bilan retraite gratuit</Link> pour reprendre le diagnostic
            ligne à ligne avec un conseiller.
          </p>
          <h3>Ai-je besoin de connaissances financières pour l'utiliser ?</h3>
          <p>
            Non. Il vous faut votre relevé de situation annuel, le DIC de chaque support en unités de compte, et 20 minutes pour cocher les cases dans l'ordre.
          </p>
          <h3>Vais-je être démarché après le téléchargement ?</h3>
          <p>
            Non. Vos données restent confidentielles et ne servent qu'à vous envoyer le guide. Vous ne recevrez ni spam, ni appel commercial.
          </p>
        </div>
      </section>

      <CtaBanner
        title="Score orange ou rouge ? Reprenons-le ensemble, ligne à ligne."
        button="Bilan retraite gratuit (15 min)"
        to="/bilan-retraite"
      />
    </>
  );
}
