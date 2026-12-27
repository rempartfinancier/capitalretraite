import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { RENDEMENTS, HYPOTHESES_MAJ, pct } from "../components/hypotheses.js";

export default function GuideCinqErreursLocatif() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Investissement locatif</span>
          <h1>Les 5 erreurs les plus coûteuses de l'investissement locatif retraite</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le prix au m² ne dit rien du rendement net. Exiger un
              cash-flow positif dès le premier mois pousse souvent vers un bien médiocre et mal situé.
              La vacance et la gestion rognent le rendement affiché. Le plafond d'endettement du HCSF
              peut bloquer le financement du bien suivant. Enfin, un bien acheté sans penser à la
              revente ou à la transmission pose problème au moment de la retraite.
            </p>
          </div>
          <p>
            L'investissement locatif est l'un des rares moyens, pour un particulier, de préparer sa
            retraite avec l'argent de la banque plutôt qu'avec le sien. C'est aussi un placement où
            l'intuition trompe facilement : un rendement lu sur une annonce ou un raisonnement de
            bon sens peuvent suffire à mal engager un projet dès l'achat. Nous avons retenu cinq
            erreurs fréquentes, avec pour chacune ce qu'elle coûte et la façon de l'éviter.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#prix-m2">1. Se fier au prix au m² pour juger un investissement</a></li>
              <li><a href="#cash-flow">2. Viser le « cash-flow positif » à tout prix</a></li>
              <li><a href="#gestion">3. Sous-estimer la gestion et la vacance locative</a></li>
              <li><a href="#endettement">4. Ignorer les règles d'endettement et empiler les crédits</a></li>
              <li><a href="#sortie">5. Négliger la sortie et la transmission</a></li>
              <li><a href="#recapitulatif">Les 5 erreurs en un coup d'œil</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Faut-il quand même investir dans le locatif ?</a></li>
            </ol>
          </div>

          <h2 id="prix-m2">1. Se fier au prix au m² pour juger un investissement</h2>
          <p>
            Presque tout le monde compare deux biens par leur prix au mètre carré et tient le moins
            cher pour la meilleure affaire. À surface et quartier identiques, ce repère a du sens.
            Mais on hésite rarement entre deux biens identiques, et c'est là qu'il devient trompeur.
          </p>
          <p>
            Le prix au m² ne dit rien du loyer que vous toucherez, ni de ce qui viendra s'en
            déduire : charges de copropriété, taxe foncière, travaux à prévoir, qualité du
            diagnostic de performance énergétique. Deux appartements achetés au même prix au m²
            dans la même ville peuvent avoir des rendements nets du simple au double. Le premier
            est loué en continu à un loyer de marché ; le second supporte de lourdes charges de
            copropriété et reste régulièrement vide parce que le quartier attire peu.
          </p>
          <p>
            Servez-vous du prix au m² pour repérer un bien anormalement cher ou bon marché, puis
            passez au vrai calcul : le loyer net que vous encaisserez, après charges, vacance et
            fiscalité, rapporté au prix de revient total, notaire et travaux compris.
          </p>

          <h2 id="cash-flow">2. Viser le « cash-flow positif » à tout prix</h2>
          <p>
            Le cash-flow est la différence, chaque mois, entre les loyers encaissés et l'ensemble
            formé par les charges et la mensualité de crédit. Sur les réseaux et dans certains
            contenus de vulgarisation, il est devenu un but en soi : le loyer devrait couvrir toute
            la mensualité dès le premier jour, pour ne « rien sortir de sa poche ». L'idée est
            séduisante, mais elle fait passer la trésorerie avant la qualité du bien.
          </p>
          <p>
            On obtient presque toujours un cash-flow positif dès l'achat de l'une de ces deux
            manières. La première consiste à viser un rendement brut élevé, ce qui conduit vers des
            biens moins chers, dans des villes ou des quartiers où le risque locatif (impayés,
            vacance, dégradation) est plus fort. La seconde consiste à allonger le crédit au maximum
            pour réduire la mensualité. C'est une bonne pratique, à condition de ne pas compter
            uniquement là-dessus.
          </p>
          <p>
            Le cash-flow sert à vérifier que votre budget supporte l'opération mois après mois. Il
            ne doit pas décider de l'achat. Nous préférons un logement bien situé et correctement
            loué, qui vous demande un effort d'épargne modéré chaque mois, à un bien médiocre choisi
            parce qu'il s'autofinance sur le papier.
          </p>

          <h2 id="gestion">3. Sous-estimer la gestion et la vacance locative</h2>
          <p>
            Beaucoup d'acquéreurs font leurs calculs comme si le bien était loué en continu, sans
            incident, de l'achat à la revente. C'est rare. Un locataire part, il faut en chercher un
            autre, un loyer n'est pas payé, un appartement est à remettre en état entre deux baux.
            Sur toute la durée de détention, la vacance et les impayés ne sont jamais nuls, même là
            où la demande de location est forte.
          </p>
          <p>
            En location nue, les rendements bruts se situent en ordre de grandeur entre{" "}
            {pct(RENDEMENTS.locatifDirect.min)} et{" "}
            {pct(RENDEMENTS.locatifDirect.max)} selon les villes ({RENDEMENTS.locatifDirect.periode},
            constat passé qui ne préjuge pas des loyers futurs). Le chiffre affiché sur une annonce
            ne tient compte d'aucun de ces aléas. Une fois retirés la vacance, les impayés éventuels,
            les frais de gestion ou d'agence et l'entretien, le rendement net est toujours plus bas,
            parfois de plusieurs points.
          </p>
          <p>
            Gérer soi-même économise des honoraires, mais prend du temps : il faut être disponible
            en cas d'incident et accepter une part de risque locatif. Vous trouverez les coûts poste
            par poste dans notre guide{" "}
            <a href="/guide/combien-coute-un-investissement-locatif">
              combien coûte réellement un investissement locatif
            </a>
            .
          </p>

          <h2 id="endettement">4. Ignorer les règles d'endettement et empiler les crédits sans vision d'ensemble</h2>
          <p>
            Acheter un bien, puis un autre, en réempruntant à chaque fois : on a longtemps présenté
            cette méthode comme la meilleure façon de se constituer un patrimoine avec l'argent de la
            banque. Elle existe toujours, mais elle est nettement plus contrainte qu'avant pour un
            épargnant dont l'immobilier n'est pas le métier.
          </p>
          <p>
            Le Haut Conseil de stabilité financière (HCSF), l'autorité chargée de la stabilité du
            système financier français, encadre depuis plusieurs années l'octroi des crédits
            immobiliers. Le taux d'effort, c'est-à-dire la part des revenus mensuels consacrée au
            remboursement de l'ensemble des crédits, est plafonné à 35 %. Et les banques ne
            retiennent dans ce calcul qu'une partie des loyers perçus, généralement entre 70 et 90 %
            selon les établissements (voir la{" "}
            <a
              href="https://www.economie.gouv.fr/hcsf/mesures/mesure-relative-loctroi-de-credits-immobiliers"
              target="_blank"
              rel="noopener noreferrer"
            >
              décision officielle du HCSF sur l'octroi de crédits immobiliers
            </a>
            ).
          </p>
          <p>
            Un investisseur qui rembourse déjà plusieurs crédits atteint donc plus vite
            qu'auparavant le plafond au-delà duquel aucune banque ne lui prêtera davantage, même
            pour une excellente opération. S'il ne l'a pas vu venir, il se retrouve avec un bien
            repéré et aucun financement. La règle du HCSF n'interdit pas de détenir plusieurs
            logements. Elle oblige à calculer sa capacité d'emprunt globale avant chaque projet, et
            à la réserver aux achats qui en valent la peine.
          </p>

          <h2 id="sortie">5. Négliger la sortie et la transmission</h2>
          <p>
            Cette erreur se commet le jour de l'achat et se paie des années plus tard. On pense à
            l'acquisition et au remboursement du crédit, sans se demander ce que deviendra le bien à
            la retraite : faudra-t-il le garder, le vendre, le démembrer, le transmettre ?
          </p>
          <p>
            Pendant la vie active, le bien profite de l'effet de levier du crédit et les loyers en
            remboursent une partie. Une fois le prêt soldé, cet avantage disparaît. Il reste la
            gestion (locataires, travaux, déclarations) et des loyers imposés en plus d'une pension
            qui l'est déjà.
          </p>
          <p>
            Vendre à ce moment-là déclenche l'impôt sur la plus-value immobilière, qu'il vaut mieux
            avoir chiffré à l'avance. Garder le bien pour le transmettre demande aussi de s'y prendre
            tôt, par exemple avec un démembrement. Cette opération sépare la nue-propriété (la
            propriété du bien, sans ses revenus) de l'usufruit (le droit d'en percevoir les revenus
            ou d'en jouir), et s'organise de préférence des années avant la succession.
          </p>
          <p>
            Fixez-vous donc une hypothèse de sortie dès l'achat, même approximative : si vous
            attendez, vous aurez moins d'options. Notre page sur{" "}
            <a href="/strategies/decumulation">la décumulation</a> explique comment organiser les
            retraits et vivre de son patrimoine à la retraite.
          </p>

          <h2 id="recapitulatif">Les 5 erreurs en un coup d'œil</h2>
          <p>
            Ce tableau reprend les cinq erreurs dans l'ordre du guide, avec ce que chacune coûte et la façon de l'éviter. Gardez-le pour relire un projet locatif avant de signer.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Erreur</th>
                  <th>Coût réel</th>
                  <th>Parade</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1. Se fier au prix au m²</td>
                  <td>
                    Deux biens au même prix au m² peuvent afficher des rendements nets du simple au
                    double une fois charges, vacance et fiscalité intégrées
                  </td>
                  <td>
                    Calculer le loyer net encaissable, rapporté au prix total de revient, notaire et
                    travaux compris
                  </td>
                </tr>
                <tr>
                  <td>2. Viser le cash-flow positif à tout prix</td>
                  <td>
                    Conduit vers des biens moins chers, dans des zones où le risque
                    locatif (impayés, vacance, dégradation) est plus élevé
                  </td>
                  <td>
                    S'en servir pour vérifier son budget, et choisir d'abord l'emplacement et la qualité
                    du bien
                  </td>
                </tr>
                <tr>
                  <td>3. Sous-estimer la gestion et la vacance locative</td>
                  <td>
                    Le rendement net réel, une fois vacance, impayés, frais de gestion et travaux
                    déduits, est toujours inférieur au rendement brut affiché
                  </td>
                  <td>
                    Prévoir ces dépenses dans le budget avant d'acheter
                  </td>
                </tr>
                <tr>
                  <td>4. Empiler les crédits sans vision d'ensemble</td>
                  <td>
                    Le plafond de taux d'effort du HCSF peut être atteint plus vite qu'anticipé,
                    bloquant tout financement supplémentaire malgré un bien identifié
                  </td>
                  <td>
                    Recalculer sa capacité d'endettement globale avant chaque nouveau projet
                  </td>
                </tr>
                <tr>
                  <td>5. Négliger la sortie et la transmission</td>
                  <td>
                    Une fiscalité de plus-value non anticipée à la revente, ou des options de
                    transmission plus limitées faute d'avoir organisé le démembrement à temps
                  </td>
                  <td>
                    Choisir dès l'achat une hypothèse de sortie : conserver, vendre ou transmettre
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Le taux d'effort de 35 % du HCSF s'applique-t-il aussi en location meublée (LMNP) ?</h3>
          <p>
            Oui, le plafond de taux d'effort s'applique quel que soit le régime locatif choisi, nu ou
            meublé. Ce qui varie, c'est la part des loyers retenue par la banque dans le calcul du
            ratio : les établissements appliquent généralement la même fourchette de 70 à 90 %, mais
            certains se montrent plus prudents sur les loyers meublés jugés plus variables (locations
            saisonnières ou étudiantes notamment).
          </p>
          <h3>Existe-t-il des exceptions au plafond HCSF de 35 % ?</h3>
          <p>
            Oui. Les banques peuvent dépasser le plafond pour une fraction de leur production
            trimestrielle de nouveaux crédits immobiliers, réservée en priorité à l'achat de la
            résidence principale. Un investisseur locatif ne doit pas compter dessus : chaque banque
            décide de l'usage qu'elle en fait.
          </p>
          <h3>Le rendement brut affiché sur une annonce est-il un mensonge ?</h3>
          <p>
            Non, mais il est incomplet. Il rapporte le loyer annuel théorique au prix d'achat, sans
            déduire la vacance, les impayés, la gestion ou les travaux. Il ne trompe que ceux qui
            décident sans calculer aussi le rendement net.
          </p>
          <h3>Un cash-flow légèrement négatif chaque mois est-il forcément un mauvais signe ?</h3>
          <p>
            Non. Ajouter une somme modérée chaque mois pour un bien correctement loué et bien situé peut
            être un bon choix. Un cash-flow positif obtenu avec un bien médiocre ou mal placé pose
            davantage de problèmes dans la durée.
          </p>
          <h3>Peut-on emprunter pour un investissement locatif une fois à la retraite ?</h3>
          <p>
            C'est possible, mais plus difficile. La durée d'un crédit s'accorde rarement avec l'horizon
            d'un retraité, et les banques regardent de près la pension pour évaluer le taux d'effort.
            Si vous avez un projet de ce type, mieux vaut emprunter avant la fin de la vie active.
          </p>
          <h3>Faut-il forcément vendre son bien locatif au moment de partir à la retraite ?</h3>
          <p>
            Non. Le choix entre conserver, vendre et transmettre dépend de votre impôt, de votre besoin
            de revenus complémentaires et de ce que vous voulez laisser à vos proches. Notre page sur{" "}
            <a href="/strategies/decumulation">la décumulation</a> aide à décider.
          </p>

          <h2 id="synthese">Faut-il quand même investir dans le locatif ?</h2>
          <p>
            Oui, si le projet est bien calculé. L'effet de levier du crédit, avec l'assurance
            décès-invalidité qui l'accompagne, est l'un des rares mécanismes qui permettent à la fois
            de se constituer un patrimoine et de protéger sa famille en cas de coup dur pendant le
            remboursement. Pour éviter ces cinq erreurs, comptez ce qu'il vous reste chaque année,
            net de charges et d'impôt, de l'achat jusqu'à la sortie. Un prix au m², le cash-flow du
            premier mois ou un rendement brut ne permettent pas de savoir si l'opération sera bonne
            sur vingt ou trente ans.
          </p>
          <p>
            Notre page{" "}
            <a href="/strategies/immobilier-retraite">l'immobilier dans la stratégie retraite</a>{" "}
            présente les autres façons d'investir dans la pierre, et notre guide{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a> compare les deux régimes
            fiscaux les plus courants pour qui investit en direct.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : elle ne tient pas compte de votre capacité d'endettement, de votre
              horizon ni de vos projets de transmission. Les rendements cités ont été
              actualisés en {HYPOTHESES_MAJ} ; les performances et loyers passés ne préjugent pas
              des performances futures, et aucun investissement locatif ne garantit ni le revenu ni
              le capital.
            </p>
          </div>
          <p>
            À lire ensuite : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour tester vos propres hypothèses, le <a href="/bilan-retraite">bilan retraite</a> pour faire le point avec nous, et les pages consacrées aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Un projet locatif en tête ? Vérifions-en les chiffres ensemble." button="Bilan retraite gratuit (15 min)" />
    </>
  );
}
