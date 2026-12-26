import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  RENDEMENTS,
  FRAIS_TYPES,
  FISCALITE,
  HYPOTHESES_MAJ,
  pct,
} from "../components/hypotheses.js";

export default function GuideCoutInvestissementLocatif() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Grille de coûts</span>
          <h1>Combien coûte réellement un investissement locatif ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> un rendement brut affiché de l'ordre de{" "}
              {pct(RENDEMENTS.locatifDirect.max)} se traduit souvent, une fois le crédit, les
              charges, la gestion, la vacance locative et la fiscalité déduits, par un rendement
              net de l'ordre de {pct(RENDEMENTS.locatifDirect.min)} à{" "}
              {pct(RENDEMENTS.locatifDirect.moyen - 1)} seulement. L'écart vient d'une dizaine de coûts,
              payés une fois ou chaque année. Nous les passons en revue pour que vous puissiez
              chiffrer votre propre projet au lieu de vous fier au pourcentage d'une annonce.
            </p>
          </div>
          <p>
            Une annonce affichant {pct(RENDEMENTS.locatifDirect.max - 1.5)} à{" "}
            {pct(RENDEMENTS.locatifDirect.max)} de rendement brut attire l'œil. Le chiffre peut être exact, mais il ne mesure presque jamais
            ce que le propriétaire touchera. Entre le loyer annoncé et l'argent qui arrive sur votre compte, il y a toute une série de
            dépenses. Certaines se voient dès l'achat, d'autres
            n'apparaissent qu'à l'usage, une fois le logement loué. En les déduisant une à une, on
            obtient une idée plus juste du rendement perçu.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#achat">Les coûts à l'achat</a></li>
              <li><a href="#credit">Le crédit et son assurance</a></li>
              <li><a href="#charges">Les charges récurrentes</a></li>
              <li><a href="#gestion">La gestion locative</a></li>
              <li><a href="#vacance">La vacance locative</a></li>
              <li><a href="#fiscalite">La fiscalité des loyers</a></li>
              <li><a href="#exemple">Un exemple chiffré, du brut au net</a></li>
              <li><a href="#tableau">Tableau récapitulatif</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#conclusion">Ce qu'il faut regarder avant d'acheter</a></li>
            </ol>
          </div>

          <h2 id="achat">Les coûts à l'achat</h2>
          <p>
            Vous payez avant d'avoir touché un seul loyer. Dans l'ancien, les frais dits « de notaire »
            représentent environ{" "}
            {pct(FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.min)}-
            {pct(FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.max)} du prix du bien (usages
            de marché en vigueur en {HYPOTHESES_MAJ}, variables selon la localisation). Ils sont
            surtout composés de droits d'enregistrement reversés au département et à l'État ; la
            rémunération du notaire n'en est qu'une fraction. Sur un achat à 200 000 €, cela fait
            déjà 14 000 à 16 000 € dépensés le jour de la signature.
          </p>
          <p>
            Si vous passez par un intermédiaire, ajoutez les frais d'agence. Ils varient trop d'un
            mandat et d'une région à l'autre pour que nous donnions une moyenne nationale : le
            montant exact figure dans le mandat de vente et se négocie parfois. Comptez-les dans la
            rentabilité au même titre que le prix du bien.
          </p>

          <h2 id="credit">Le crédit et son assurance</h2>
          <p>
            Un achat à crédit ajoute deux dépenses. D'abord les intérêts, qui dépendent du taux négocié
            et de la durée. Allonger le prêt fait baisser la mensualité mais augmente le coût total
            du crédit ; il faut donc choisir entre plus de trésorerie chaque mois et moins
            d'intérêts au bout du compte.
          </p>
          <p>
            Ensuite l'assurance emprunteur, exigée par la banque pour garantir le remboursement en
            cas de décès ou d'invalidité (la garantie ADI, pour assurance décès-invalidité). Son
            taux varie selon l'âge, l'état de santé et la quotité assurée, c'est pourquoi seul un
            devis à votre nom permet de la chiffrer. Elle protège d'abord la famille de
            l'emprunteur, et son coût doit figurer dans le calcul du rendement net.
          </p>

          <h2 id="charges">Les charges récurrentes</h2>
          <p>
            Une fois le bien loué, trois dépenses reviennent. La taxe foncière d'abord : selon les taux
            votés localement, un même bien peut supporter une taxe deux à trois fois supérieure d'une
            ville à l'autre. Demandez l'avis d'imposition du bien visé, ou à défaut celui d'un bien
            comparable dans le même secteur.
          </p>
          <p>
            Les charges de copropriété ensuite, si le logement est en immeuble collectif. Une partie,
            dite récupérable, peut être refacturée au locataire ; le reste est définitivement pour
            vous.
          </p>
          <p>
            L'entretien et les travaux enfin : remise en état entre deux locataires, mise aux normes,
            rénovation énergétique. Leur montant est irrégulier, mais il n'est jamais nul sur la durée
            de détention. Un bien qui n'a rien coûté pendant dix ans finit presque toujours par
            réclamer un rattrapage.
          </p>

          <h2 id="gestion">La gestion locative</h2>
          <p>
            Une agence peut s'occuper de tout : recherche du locataire, état des lieux, encaissement des
            loyers, suivi des travaux, impayés. Elle prend en général{" "}
            {pct(FRAIS_TYPES.immobilierLocatif.fraisGestionLocative.min)}-
            {pct(FRAIS_TYPES.immobilierLocatif.fraisGestionLocative.max)} des loyers encaissés
            (usages de marché en vigueur en {HYPOTHESES_MAJ}, variables selon le prestataire). En
            gérant vous-même, vous économisez ces frais et vous payez en temps : répondre à un dégât
            des eaux un dimanche soir, relancer un loyer en retard, trouver un nouvel occupant.
            Estimez ce que vaut ce temps avant de choisir.
          </p>

          <h2 id="vacance">La vacance locative</h2>
          <p>
            Entre le départ d'un locataire et l'entrée du suivant, le bien ne rapporte rien alors
            que la taxe foncière, d'éventuelles charges de copropriété et, le cas échéant, le
            crédit continuent de courir. Beaucoup de simulations en ligne l'ignorent et supposent un
            logement occupé à 100 %, ce qui ne se vérifie presque jamais sur toute la durée d'une
            détention. Même un bien recherché, bien situé et bien entretenu reste vide un jour ou
            l'autre. Prévoyez cette perte de loyer dès le départ.
          </p>

          <h2 id="fiscalite">La fiscalité des loyers</h2>
          <p>
            Les loyers perçus sont imposés soit dans la catégorie des revenus fonciers (location
            nue), soit dans celle des bénéfices industriels et commerciaux ou BIC (location
            meublée), selon le régime choisi et ses règles propres d'abattement ou de charges
            déductibles. Notre guide <a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a> compare
            les deux. Dans les deux cas, les prélèvements sociaux s'ajoutent à l'impôt sur le revenu,
            au taux de{" "}
            {pct(FISCALITE.prelevementsSociaux.immobilier)} sur les revenus immobiliers (barème
            en vigueur en {HYPOTHESES_MAJ}). Pour un propriétaire déjà fortement imposé, la fiscalité
            peut absorber une part très importante du loyer. C'est souvent la dépense la plus
            sous-estimée par les simulateurs grand public, qui raisonnent en rendement brut et ne
            tiennent compte de l'impôt qu'à la fin, quand ils le font.
          </p>

          <h2 id="exemple">Un exemple chiffré, du brut au net</h2>
          <p>
            Prenons un bien ancien qui affiche un rendement locatif brut nu de l'ordre de{" "}
            {pct(RENDEMENTS.locatifDirect.max)}, soit le haut de la fourchette{" "}
            {pct(RENDEMENTS.locatifDirect.min)}-{pct(RENDEMENTS.locatifDirect.max)} observée sur
            {" "}{RENDEMENTS.locatifDirect.periode} selon les villes ({RENDEMENTS.locatifDirect.source}
            ). Dans l'ordre du tableau récapitulatif, ce rendement diminue ainsi :
          </p>
          <ol>
            <li>
              <strong>Point de départ : {pct(RENDEMENTS.locatifDirect.max)} de rendement brut</strong>,
              calculé sur le seul prix du bien, avant tout frais et avant tout impôt.
            </li>
            <li>
              <strong>Frais de notaire, amortis sur la durée de détention.</strong> Les{" "}
              {pct(FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.min)}-
              {pct(FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.max)} du prix payés à l'achat ne
              sont jamais récupérés. Répartis sur une détention longue, ils retirent chaque année un peu
              de rendement.
            </li>
            <li>
              <strong>Intérêts d'emprunt et assurance emprunteur, si le bien est financé à crédit.</strong>{" "}
              Leur montant varie selon le taux, la durée et le profil de l'emprunteur. Ils réduisent
              chaque mois ce qui reste du loyer, avant même les charges et l'impôt.
            </li>
            <li>
              <strong>Charges récurrentes non récupérables.</strong> La taxe foncière, la part des charges
              de copropriété que le locataire ne rembourse pas et l'entretien courant reviennent
              chaque année, même quand il ne se passe rien.
            </li>
            <li>
              <strong>Gestion locative, déléguée ou assumée en direct.</strong> Une agence coûte environ{" "}
              {pct(FRAIS_TYPES.immobilierLocatif.fraisGestionLocative.min)}-
              {pct(FRAIS_TYPES.immobilierLocatif.fraisGestionLocative.max)} des loyers encaissés ; en
              gérant vous-même, vous y passez du temps.
            </li>
            <li>
              <strong>Vacance locative</strong>, même réduite. Chaque mois sans occupant est un loyer en
              moins, alors que la taxe foncière et le crédit restent dus.
            </li>
            <li>
              <strong>Impôt sur le revenu, selon la TMI et le régime fiscal choisi</strong> (fonciers
              ou BIC), puis les prélèvements sociaux au taux de{" "}
              {pct(FISCALITE.prelevementsSociaux.immobilier)} sur les revenus immobiliers (barème en
              vigueur en {HYPOTHESES_MAJ}). Plus votre tranche est élevée, plus cette déduction pèse.
            </li>
            <li>
              <strong>
                Arrivée : un rendement net de l'ordre de {pct(RENDEMENTS.locatifDirect.min)} à{" "}
                {pct(RENDEMENTS.locatifDirect.moyen - 1)}
              </strong>{" "}
              une fois l'ensemble de ces postes déduits.
            </li>
          </ol>
          <p>
            Aucune de ces dépenses n'est exceptionnelle prise isolément. C'est leur addition qui fait
            passer du rendement de l'annonce au rendement net.
          </p>
          <div className="note">
            <p>
              Cet exemple illustre une méthode, avec des hypothèses fixées. L'écart réel entre brut et
              net varie fortement selon la ville, le régime fiscal retenu, le montant du crédit, la
              qualité de la gestion et la durée de détention. Refaites le calcul avec les chiffres du
              bien que vous visez : la taxe foncière de l'avis d'imposition, les charges de
              copropriété réelles, le taux et l'assurance proposés par votre banque.
            </p>
          </div>

          <h2 id="tableau">Tableau récapitulatif</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Qui le paie</th>
                  <th>Ordre de grandeur</th>
                  <th>Au moment de quoi</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Frais de notaire (ancien)</td>
                  <td>Acquéreur</td>
                  <td>
                    {pct(FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.min)}-
                    {pct(FRAIS_TYPES.immobilierLocatif.fraisNotaireAncien.max)} du prix
                  </td>
                  <td>À la signature de l'achat</td>
                </tr>
                <tr>
                  <td>Frais d'agence</td>
                  <td>Acquéreur ou vendeur selon mandat</td>
                  <td>Variable, non chiffrable nationalement</td>
                  <td>À la signature de l'achat</td>
                </tr>
                <tr>
                  <td>Intérêts d'emprunt</td>
                  <td>Emprunteur</td>
                  <td>Fonction du taux et de la durée négociés</td>
                  <td>Chaque mensualité, sur la durée du crédit</td>
                </tr>
                <tr>
                  <td>Assurance emprunteur (ADI)</td>
                  <td>Emprunteur</td>
                  <td>Fonction de l'âge, de la santé, de la quotité</td>
                  <td>Chaque mensualité, sur la durée du crédit</td>
                </tr>
                <tr>
                  <td>Taxe foncière</td>
                  <td>Propriétaire</td>
                  <td>Variable selon la commune</td>
                  <td>Chaque année</td>
                </tr>
                <tr>
                  <td>Charges de copropriété non récupérables</td>
                  <td>Propriétaire</td>
                  <td>Variable selon l'immeuble</td>
                  <td>Chaque année</td>
                </tr>
                <tr>
                  <td>Entretien et travaux</td>
                  <td>Propriétaire</td>
                  <td>Irrégulier, jamais nul dans la durée</td>
                  <td>Selon l'usure et la réglementation (DPE...)</td>
                </tr>
                <tr>
                  <td>Gestion locative déléguée</td>
                  <td>Propriétaire</td>
                  <td>
                    {pct(FRAIS_TYPES.immobilierLocatif.fraisGestionLocative.min)}-
                    {pct(FRAIS_TYPES.immobilierLocatif.fraisGestionLocative.max)} des loyers
                  </td>
                  <td>Chaque mois, si gestion déléguée</td>
                </tr>
                <tr>
                  <td>Gestion locative directe</td>
                  <td>Propriétaire (en temps)</td>
                  <td>Non monétaire, à valoriser</td>
                  <td>En continu</td>
                </tr>
                <tr>
                  <td>Vacance locative</td>
                  <td>Propriétaire (loyer non perçu)</td>
                  <td>Variable, jamais nulle sur la durée</td>
                  <td>Entre deux locataires</td>
                </tr>
                <tr>
                  <td>Impôt sur le revenu (fonciers ou BIC)</td>
                  <td>Propriétaire</td>
                  <td>Fonction de la TMI et du régime choisi</td>
                  <td>Chaque année, à la déclaration</td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux</td>
                  <td>Propriétaire</td>
                  <td>{pct(FISCALITE.prelevementsSociaux.immobilier)} des revenus nets</td>
                  <td>Chaque année, à la déclaration</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Chiffres en vigueur en {HYPOTHESES_MAJ}. Les usages de marché et les barèmes fiscaux
            évoluent : revérifiez chaque ligne au moment de votre projet.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Existe-t-il un rendement net « normal » à viser pour un investissement locatif ?</h3>
          <p>
            Non. Le rendement net dépend de la ville, du régime fiscal retenu, du montant du crédit et
            de la qualité de la gestion. Mieux vaut chiffrer votre projet dépense par dépense que
            viser un pourcentage moyen lu en ligne.
          </p>
          <h3>Les frais de notaire sont-ils vraiment incompressibles ?</h3>
          <p>
            En grande partie, oui. Ils correspondent surtout à des droits d'enregistrement reversés au
            département et à l'État. La rémunération du notaire n'en représente qu'une fraction
            limitée et peu négociable.
          </p>
          <h3>Faut-il privilégier un crédit long pour améliorer le rendement net ?</h3>
          <p>
            Un crédit long réduit la mensualité et peut améliorer votre trésorerie chaque mois. Mais il
            coûte plus cher au total, et ces intérêts supplémentaires viennent en déduction du rendement
            net. Il s'adresse donc plutôt à celui qui cherche à limiter son effort mensuel qu'à celui
            qui veut payer le moins possible au bout du compte.
          </p>
          <h3>La vacance locative est-elle vraiment inévitable sur un bon emplacement ?</h3>
          <p>
            Oui, un bon emplacement la réduit sans la supprimer. Même un bien recherché connaît, tôt ou
            tard, une période entre deux locataires. Intégrez-la au calcul dès le départ, vous
            éviterez une mauvaise surprise.
          </p>
          <h3>Gérer soi-même son bien permet-il d'atteindre le rendement net le plus élevé possible ?</h3>
          <p>
            Vous économisez les frais d'agence, mais vous y passez du temps : chercher un locataire,
            gérer un impayé, intervenir en urgence. Ce temps a une valeur, à compter dans le calcul.
          </p>
          <h3>Le calcul du rendement net change-t-il selon qu'on loue nu ou meublé ?</h3>
          <p>
            Oui, les règles de charges déductibles et d'abattement diffèrent entre revenus fonciers
            et BIC, ce qui modifie la dernière ligne du calcul. Notre guide{" "}
            <a href="/guide/lmnp-ou-locatif-nu">LMNP ou locatif nu</a> compare les deux fiscalités.
          </p>

          <h2 id="conclusion">Ce qu'il faut regarder avant d'acheter</h2>
          <p>
            Le pourcentage d'une annonce ne tient compte ni du notaire, ni du crédit et de son
            assurance, ni des charges annuelles, ni de la gestion, ni des mois sans locataire, ni de
            l'impôt. Jugez plutôt un bien sur ce qu'il vous laisse une fois tout cela payé, sur la
            durée pendant laquelle vous comptez le garder. Se fier au rendement brut fait partie des erreurs les
            plus coûteuses : voir notre guide{" "}
            <a href="/guide/cinq-erreurs-investissement-locatif-retraite">
              les 5 erreurs de l'investissement locatif
            </a>
            . Si vous pensez louer meublé, lisez aussi{" "}
            <a href="/guide/lmnp-risques">les risques du LMNP</a>. Et pour décider de la place de la
            pierre dans votre épargne, voyez notre page{" "}
            <a href="/strategies/immobilier-retraite">immobilier et retraite</a>.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé. Un investissement locatif comporte un risque de perte en capital. Les
              chiffres cités sont des usages de marché ou des barèmes en vigueur en{" "}
              {HYPOTHESES_MAJ}, susceptibles d'évoluer ; les rendements sont des constats passés, qui
              ne préjugent pas des performances futures.
            </p>
          </div>
          <p>
            Pour aller plus loin, consultez le{" "}
            <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a>,
            estimez vos besoins avec le <a href="/simulateur-retraite">simulateur de retraite</a> ou
            faites le point avec le <a href="/bilan-retraite">bilan retraite</a>. Nous avons aussi des
            pages pour les <a href="/salaries">salariés</a>, les{" "}
            <a href="/independants">indépendants</a> et les{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
