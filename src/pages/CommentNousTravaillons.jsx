import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { HYPOTHESES_MAJ } from "../components/hypotheses.js";

export default function CommentNousTravaillons() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Transparence</span>
          <h1>Comment nous travaillons</h1>
          <p className="sub">
            Méthode, rémunération, cadre réglementaire : ce que vous devez savoir
            avant de faire confiance à un conseiller, et à ce site.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Notre méthode</h2>
          <p>
            Le site suit un parcours en trois temps : comprendre, comparer, agir. Les pages
            pédagogiques expliquent la{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link> comme un
            complément de la retraite par répartition, jamais comme son remplacement. Les
            comparatifs exposent les contreparties de chaque enveloppe. L'accompagnement ne vient
            qu'ensuite.
          </p>
          <p>Quand nous travaillons avec vous, la méthode reste la même :</p>
          <ol>
            <li>vérifier les faits, à commencer par le relevé de carrière ;</li>
            <li>chiffrer un objectif avec des hypothèses prudentes et explicites ;</li>
            <li>comparer plusieurs solutions, y compris ne rien changer ;</li>
            <li>mettre en place ce que vous avez décidé ;</li>
            <li>suivre dans le temps et préparer la sortie en revenus.</li>
          </ol>
          <p>
            Le détail de ces étapes figure dans la page{" "}
            <Link to="/accompagnement-retraite-capitalisation">accompagnement</Link>.
          </p>

          <h2>Plusieurs solutions comparées</h2>
          <p>
            Notre objectif est de présenter des solutions adaptées à votre situation, pas d'écouler
            une gamme. Il n'existe aucune solution universelle : le meilleur choix dépend de votre
            âge, de votre fiscalité, de votre patrimoine existant et de votre besoin de liquidité.
            Il peut aussi consister à ne rien souscrire, ou à privilégier un autre levier, comme
            racheter des trimestres ou prolonger son activité. Le guide{" "}
            <Link to="/guide/rachat-de-trimestres-ou-per-que-choisir">
              rachat de trimestres ou PER
            </Link>{" "}
            en donne un exemple.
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
          <p>Deux guides vous aident à juger par vous-même :</p>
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

          <h2>Des contenus pédagogiques, pas du conseil personnalisé</h2>
          <p>
            Les pages du site sont des contenus d'information générale. Elles ne constituent ni une
            recommandation personnalisée, ni une offre de souscription. Elles proposent des pistes
            de réflexion que seule l'analyse de votre situation permet de transformer en conseil.
            Tout investissement comporte des risques : perte partielle ou totale du capital,
            inflation, longévité, illiquidité, frais, évolution de la fiscalité.
          </p>

          <h2>Sources et mises à jour</h2>
          <p>
            Les contenus s'appuient sur les textes officiels et sur les publications des organismes
            de référence. Les hypothèses chiffrées utilisées par le site et par le simulateur sont
            centralisées dans un fichier unique, datées et présentées comme des ordres de grandeur. Leur
            dernière révision remonte à <strong>{HYPOTHESES_MAJ}</strong>. Elles servent à illustrer
            un raisonnement, jamais à promettre un résultat.
          </p>
          <p>
            Pour estimer l'effet d'hypothèses différentes, utilisez le{" "}
            <Link to="/simulateur-retraite">simulateur retraite</Link>, dont chaque paramètre est
            modifiable. Les règles fiscales et sociales évoluent : un contenu ancien doit toujours
            être recoupé avec la source officielle.
          </p>

          <h2>Un écosystème : Le Rempart Financier</h2>
          <p>
            Ce site mentionne, pour l'écosystème dans lequel il s'inscrit, le cabinet de conseil
            patrimonial global{" "}
            <a href="https://rempartfinancier.fr" target="_blank" rel="noopener noreferrer">
              Le Rempart Financier
            </a>
            . Capital Retraite se concentre sur un sujet précis : construire sa retraite par
            capitalisation, en complément de la retraite par répartition.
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
