import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { HYPOTHESES_MAJ } from "../components/hypotheses.js";

export default function CommentNousTravaillons() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Le cabinet</span>
          <h1>Comment nous travaillons</h1>
          <p className="sub">
            Notre méthode, notre rémunération et le cadre légal dans lequel nous exerçons.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Notre méthode</h2>
          <p>
            Vous pouvez utiliser ce site sans jamais nous appeler. Les guides expliquent la{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link>, qui complète
            la pension par répartition, et les comparatifs montrent les défauts de chaque placement
            autant que ses avantages.
          </p>
          <p>Si vous nous confiez votre dossier, nous procédons dans cet ordre :</p>
          <ol>
            <li>vérifier les faits, en commençant par votre relevé de carrière ;</li>
            <li>chiffrer un objectif, avec des hypothèses prudentes que vous pouvez discuter ;</li>
            <li>comparer plusieurs solutions, y compris ne rien changer ;</li>
            <li>mettre en place ce que vous avez décidé ;</li>
            <li>faire le point régulièrement et préparer les retraits.</li>
          </ol>
          <p>
            La page{" "}
            <Link to="/accompagnement-retraite-capitalisation">accompagnement</Link> détaille ces
            étapes.
          </p>

          <h2>Plusieurs solutions comparées</h2>
          <p>
            Le bon choix dépend de votre âge, de votre impôt, de ce que vous possédez déjà et du
            moment où vous aurez besoin de l'argent. La réponse peut être de ne rien souscrire du
            tout. Il vaut parfois mieux racheter des trimestres ou travailler un peu plus longtemps :
            voyez notre comparaison{" "}
            <Link to="/guide/rachat-de-trimestres-ou-per-que-choisir">
              rachat de trimestres ou PER
            </Link>
            .
          </p>

          <h2>Rémunération et conflits d'intérêts</h2>
          <p>
            Un conseiller en gestion de patrimoine peut être rémunéré de plusieurs façons. Il est
            normal que vous le sachiez, car chaque mode comporte ses propres risques de conflit
            d'intérêts.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Mode de rémunération</th>
                  <th>Principe</th>
                  <th>Point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Honoraires</td>
                  <td>Vous payez directement le conseiller pour sa prestation.</td>
                  <td>Le coût est visible, mais il s'ajoute aux frais des produits éventuels.</td>
                </tr>
                <tr>
                  <td>Commissions, rétrocessions</td>
                  <td>Le conseiller perçoit une partie des frais des produits souscrits.</td>
                  <td>
                    Le conseiller peut avoir intérêt à recommander des produits plus rémunérateurs.
                  </td>
                </tr>
                <tr>
                  <td>Mode mixte</td>
                  <td>Combinaison des deux selon les prestations.</td>
                  <td>La lisibilité dépend de la clarté du document remis.</td>
                </tr>
              </tbody>
            </table>
          </div>
          {/* À COMPLÉTER : mode(s) de rémunération réellement appliqué(s) par EXP Capital, mention des rétrocessions éventuelles, barème ou méthode de calcul */}
          <p>
            Le ou les modes de rémunération applicables à votre dossier, ainsi que leur calendrier,
            sont décrits par écrit avant tout engagement. Vous pouvez poser la question à tout
            moment, y compris avant le premier échange.
          </p>
          <p>À lire sur le sujet :</p>
          <ul>
            <li>
              <Link to="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">
                Combien coûte un conseiller en gestion de patrimoine
              </Link>
            </li>
            <li>
              <Link to="/guide/conseiller-ou-gerer-seul-sa-retraite">
                Conseiller ou gérer seul sa retraite
              </Link>
            </li>
          </ul>

          <h2>Cadre réglementaire</h2>
          <p>
            Ce site est édité par EXP Capital, SASU immatriculée au RCS de Versailles sous le
            numéro 987 986 247. EXP Capital est immatriculée à l'ORIAS sous le numéro 25005915 ;
            les catégories d'immatriculation figurent au registre. Cette immatriculation
            est vérifiable sur le registre officiel :{" "}
            <a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer">
              orias.fr
            </a>
            .
          </p>
          {/* À COMPLÉTER : statuts exacts (CIF, courtier en assurance, etc.), association professionnelle agréée, assurance de responsabilité civile professionnelle, médiateur */}
          <p>
            Les statuts exacts, l'association professionnelle, l'assurance de responsabilité civile
            professionnelle et les coordonnées du médiateur sont précisés dans les documents remis
            avant toute mission.
          </p>
          <p>
            En cas de difficulté, vous pouvez adresser une réclamation via la page{" "}
            <Link to="/contact">contact</Link>. Les informations légales sont dans les{" "}
            <Link to="/mentions-legales">mentions légales</Link>, et la gestion de vos données dans
            la <Link to="/confidentialite">politique de confidentialité</Link>.
          </p>

          <h2>Ce que vaut l'information publiée ici</h2>
          <p>
            Les pages du site donnent une information générale. Elles ne constituent ni une
            recommandation personnalisée, ni une offre de souscription : nous ne connaissons ni vos
            revenus, ni vos contrats, ni vos projets quand vous nous lisez. Tout investissement
            comporte des risques : perte partielle ou totale du capital, inflation, longévité,
            illiquidité, frais, évolution de la fiscalité.
          </p>

          <h2>Sources et mises à jour</h2>
          <p>
            Nous travaillons à partir des textes officiels et des publications des organismes de
            référence. Les hypothèses chiffrées du site et du simulateur sont tenues à jour au même
            endroit et datées. Leur dernière révision remonte à <strong>{HYPOTHESES_MAJ}</strong>.
            Elles servent à illustrer un calcul et ne préjugent pas de ce que donnera votre épargne.
          </p>
          <p>
            Vous pouvez modifier chaque paramètre du{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link> pour voir ce que cela change.
            Les règles fiscales et sociales bougent chaque année : si une page a quelques mois,
            recoupez-la avec la source officielle.
          </p>

          <h2>Le Rempart Financier</h2>
          <p>
            Capital Retraite ne traite que de la retraite par capitalisation. Le reste du
            patrimoine relève du cabinet de conseil patrimonial global{" "}
            <a href="https://rempartfinancier.fr" target="_blank" rel="noopener noreferrer">
              Le Rempart Financier
            </a>
            .
          </p>

          <h2>Pour aller plus loin</h2>
          <ul>
            <li>
              <Link to="/pour-qui-retraite-capitalisation">Pour qui, et pour qui pas</Link>
            </li>
            <li>
              <Link to="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</Link>
            </li>
            <li>
              <Link to="/strategies">Les stratégies retraite</Link>
            </li>
          </ul>
        </div>
      </section>

      <AuthorBox />
      <RiskNotice />
      <CtaBanner title="Poser vos questions, sans engagement" />
    </>
  );
}
