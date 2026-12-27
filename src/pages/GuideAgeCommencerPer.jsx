import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";

export default function GuideAgeCommencerPer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide PER</span>
          <h1>À quel âge ouvrir un PER ? Tôt, mais pas avant tout le reste</h1>
          <p className="sub">
            À 50 ans, il n'est pas trop tard : la déduction fiscale y rapporte souvent plus qu'en début de carrière. Mais l'argent reste bloqué, et le capital n'est pas garanti.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> vous pouvez ouvrir un PER à tout âge, y compris après 50 ou 60 ans. Deux conditions comptent davantage : une tranche marginale d'imposition (TMI) assez haute pour que la déduction en vaille la peine, et une épargne de précaution déjà constituée, puisque l'argent est bloqué jusqu'à la retraite sauf cas de déblocage anticipé. Avant 35 ans, mieux vaut généralement commencer par cette épargne. Entre 50 et 60 ans, le PER devient souvent particulièrement intéressant. Après 60 ans, c'est encore possible, mais le calcul se fait au cas par cas.
            </p>
          </div>

          <h2>La réponse courte</h2>
          <p>
            Le plus tôt possible <em>dès que deux conditions sont réunies</em> : une tranche
            marginale d'imposition qui rend la déduction significative (30 % et au-delà, la
            question se pose sérieusement), et une épargne de précaution déjà constituée, car les
            sommes versées seront bloquées. Tant que ces deux conditions ne sont pas remplies, un PEA ou une assurance-vie vous rendra souvent de meilleurs services.
          </p>

          <h2>Ce que l'on gagne à commencer tôt</h2>
          <p>
            Votre argent est placé plus longtemps, et vous disposez de plus d'années de déduction : chacune apporte son plafond, et ceux que vous n'avez pas utilisés les trois années précédentes restent disponibles. Commencer à 40 ans plutôt qu'à 50 vous donne dix plafonds annuels de plus, quoi que fassent les marchés. Pour connaître le montant de ce plafond et sa durée de report,{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">
              notre guide sur le plafond du PER et les versements de fin d'année
            </a>{" "}
            détaille le calcul et la ligne à lire sur l'avis d'impôt.
          </p>

          <h2>Pourquoi 50 ans n'est pas trop tard</h2>
          <p>
            Beaucoup d'épargnants renoncent en pensant avoir raté le coche. Trois raisons de refaire le calcul :
          </p>
          <ul>
            <li>
              <strong>Votre TMI est peut-être à son plus haut.</strong> Entre 50 et 62 ans, les revenus atteignent fréquemment leur sommet. Ce n'est ni systématique ni universel : regardez votre propre trajectoire de revenus. Mais si c'est votre cas, chaque euro versé est déduit à la tranche la plus haute de votre vie professionnelle, et c'est là que la déduction rapporte le plus.
            </li>
            <li>
              <strong>L'horizon n'est pas si court.</strong> Un PER ouvert à 52 ans peut vivre 12
              ans avant la retraite, puis rester investi pendant que vous retirez l'argent par fractions. Cela peut faire 20 ans en tout.
            </li>
            <li>
              <strong>Le blocage pèse moins.</strong> Le principal défaut du PER est de bloquer l'argent jusqu'à la retraite. À 55 ans, cette date est proche.
            </li>
          </ul>

          <h2>Trois cas où il faut y regarder à deux fois</h2>
          <h3>À TMI 11 %, rien ne presse</h3>
          <p>
            La déduction rapporte peu, et la fiscalité de sortie peut la neutraliser. À ce niveau d'imposition, une assurance-vie ou un PEA vous laisse plus de liberté pour un résultat net comparable. Vous reviendrez au PER si vos revenus progressent.
          </p>
          <h3>Très tôt (moins de 35 ans) : oui, mais après le reste</h3>
          <p>
            L'épargne de précaution, le projet immobilier et l'ouverture d'un PEA pour prendre date passent généralement avant, sauf si votre TMI est déjà élevée.
          </p>
          <h3>Très tard (au-delà de 60 ans) : au cas par cas</h3>
          <p>
            Verser à 61 ans pour déduire, puis sortir de manière fractionnée à partir de 64, peut rester intéressant à TMI élevée. La fenêtre est courte : comparez l'impôt économisé à l'entrée et celui que vous paierez à la sortie avant de verser.
          </p>

          <h2>Le PER selon votre tranche d'âge</h2>
          <p>
            Ce sont des repères : votre TMI et votre besoin d'argent disponible pèsent toujours plus que votre âge.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Tranche d'âge</th>
                  <th>Avantages</th>
                  <th>Limites</th>
                  <th>Urgence relative</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Moins de 35 ans</td>
                  <td>Maximum d'années de capitalisation ; prend date tôt si la TMI est déjà élevée</td>
                  <td>
                    TMI souvent encore modeste en début de carrière ; blocage long jusqu'à la
                    retraite ; d'autres priorités passent généralement avant (épargne de
                    précaution, projet immobilier, PEA)
                  </td>
                  <td>Faible, sauf TMI déjà élevée dès cet âge</td>
                </tr>
                <tr>
                  <td>35-50 ans</td>
                  <td>
                    La TMI progresse souvent avec la carrière ; encore de nombreuses années de
                    déduction et de capitalisation avant la retraite
                  </td>
                  <td>
                    Le blocage reste long ; l'épargne de précaution et les projets familiaux
                    (immobilier, études des enfants) doivent rester prioritaires
                  </td>
                  <td>Modérée à élevée si la TMI atteint déjà 30 % et au-delà</td>
                </tr>
                <tr>
                  <td>50-60 ans</td>
                  <td>
                    TMI souvent au plus haut de la carrière ; encore du temps devant soi (potentiellement 20 ans en comptant la sortie fractionnée) ; un blocage de plus en plus court
                  </td>
                  <td>
                    Moins d'années restantes pour lisser d'éventuels à-coups de marché avant la
                    retraite
                  </td>
                  <td>Élevée si TMI d'au moins 30 % et pas encore de PER</td>
                </tr>
                <tr>
                  <td>Plus de 60 ans</td>
                  <td>
                    Verser pour déduire, puis sortir de manière fractionnée quelques années plus tard
                  </td>
                  <td>
                    Peu de temps entre l'entrée et la sortie ; fiscalité de sortie à chiffrer avant de verser ; intéressant surtout à TMI élevée
                  </td>
                  <td>Au cas par cas, calcul à l'appui</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Les trois critères à regarder avant l'âge</h2>
          <p>
            Regardez votre TMI actuelle, celle que vous attendez à la retraite et votre besoin d'argent disponible. Un PER se justifie quand la première est élevée, la deuxième plus faible, et que vous avez de quoi faire face aux imprévus ailleurs. Le raisonnement est le même à 38, 50 ou 58 ans.
          </p>

          <div className="note">
            Si vous avez plus de 45 ans, une TMI d'au moins 30 % et pas encore de PER, faites le calcul. Nous pouvons en parler lors d'un bilan de 15 minutes.
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Puis-je ouvrir un PER après 60 ans ?</h3>
          <p>
            Oui, rien ne l'interdit. L'intérêt dépend surtout de votre TMI actuelle, du nombre d'années restantes avant la retraite et de la fiscalité au moment où vous récupérerez l'argent. Chiffrez les trois avant de verser.
          </p>
          <h3>Le PER est-il bloqué jusqu'à quel âge ?</h3>
          <p>
            Par principe, les sommes versées sur un PER sont bloquées jusqu'au départ à la
            retraite, sauf cas de déblocage anticipé prévus par la loi (achat de la résidence
            principale, invalidité, décès du conjoint, maladie ou accident grave d'un enfant à charge, surendettement, expiration des droits au
            chômage, cessation d'activité non salariée à la suite d'une liquidation judiciaire),
            que détaille notre guide{" "}
            <a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a>. Plus vous l'ouvrez tard, plus le blocage est court.
          </p>
          <h3>Est-il trop tard à 55 ans pour ouvrir un PER ?</h3>
          <p>
            Non. Il vous reste généralement plusieurs années de déduction, et la retraite est assez proche pour que le blocage pèse peu. C'est souvent l'un des moments où le calcul est le plus favorable, à condition que votre TMI actuelle justifie la déduction.
          </p>
          <h3>Faut-il attendre d'avoir une TMI élevée pour ouvrir un PER ?</h3>
          <p>
            C'est le plus souvent préférable. À TMI faible (autour de 11 %), la déduction rapporte peu, et une assurance-vie ou un PEA donne un résultat comparable avec plus de souplesse. Le PER devient intéressant quand votre TMI monte, quel que soit votre âge à ce moment-là.
          </p>
          <h3>Un PER ouvert tardivement a-t-il le temps de produire des intérêts ?</h3>
          <p>
            L'argent reste investi pendant la phase de sortie, surtout si vous le retirez en plusieurs années plutôt qu'en une fois. Le contrat vit donc souvent plus longtemps que les seules années qui vous séparent de la retraite. Sa valeur peut monter comme baisser selon les supports choisis.
          </p>
          <h3>Puis-je ouvrir plusieurs PER à des âges différents ?</h3>
          <p>
            Oui. Vous pouvez détenir plusieurs PER (individuel, voire d'anciens PER d'entreprise transférés) et en ouvrir un nouveau à tout âge, dans le respect des plafonds de déduction. Avant de les regrouper, comparez leurs frais et leurs supports.
          </p>
          <h3>À quel âge dois-je commencer à réfléchir à la sortie du PER, plutôt qu'à son ouverture ?</h3>
          <p>
            Quelques années avant le départ. Capital, rente ou sortie fractionnée n'ont pas les mêmes conséquences fiscales, et mieux vaut avoir choisi avant de demander la liquidation.
          </p>

          <p>
            À lire ensuite : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>, le <a href="/simulateur-retraite">simulateur de retraite</a> pour chiffrer un ordre de grandeur selon vos propres hypothèses, le <a href="/bilan-retraite">bilan retraite</a> pour faire le point sur votre situation et les espaces dédiés aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et aux <a href="/professions-liberales">professions libérales</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>

      <CtaBanner title="Le PER vous convient-il à votre âge ?" />
    </>
  );
}
