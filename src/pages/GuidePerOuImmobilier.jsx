import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FISCALITE, HYPOTHESES_MAJ, euros, pct } from "../components/hypotheses.js";

export default function GuidePerOuImmobilier() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Comparatif</span>
          <h1>PER ou immobilier locatif : lequel privilégier pour transmettre ?</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> pour transmettre simplement, le PER assurantiel a l'avantage. La loi prévoit un abattement propre à chaque bénéficiaire, sans indivision ni acte notarié. L'immobilier à crédit permet de se constituer un patrimoine avec l'argent de la banque, et l'assurance emprunteur solde tout ou partie du prêt en cas de décès. Mais il se transmet moins facilement : indivision entre héritiers, vente lente, droits de succession classiques. Dans la plupart des cas, les deux se complètent.
            </p>
          </div>

          <p>
            « Je peux ouvrir un PER ou investir dans un bien locatif : qu'est-ce qui protège le mieux ma famille ? » Les deux servent, entre autres, à transmettre, mais par des voies presque opposées. Le PER (plan d'épargne retraite) s'appuie sur un cadre fiscal fixé par la loi, l'immobilier locatif sur le crédit bancaire. Nous les prenons l'un après l'autre avant de les comparer dans un tableau.
          </p>
          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#per-transmission">Transmettre avec un PER assurantiel</a></li>
              <li><a href="#immo-transmission">Transmettre un bien immobilier</a></li>
              <li><a href="#tableau">Le comparatif en un tableau</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#analyse">Notre avis : l'immobilier et le PER se complètent</a></li>
            </ol>
          </div>

          <h2 id="per-transmission">Transmettre avec un PER assurantiel</h2>
          <p>
            Le PER sert d'abord à préparer un revenu pour la retraite. Peu d'épargnants savent ce qu'il devient si le titulaire meurt avant d'avoir liquidé son plan. C'est pourtant l'un de ses points les plus favorables.
          </p>
          <p>
            Trois règles s'appliquent, uniquement au PER <strong>assurantiel</strong>{" "}
            (souscrit auprès d'un assureur, comme la majorité des PER individuels). D'abord, si le titulaire décède avant d'avoir liquidé son PER, la déduction fiscale obtenue sur ses versements est définitivement acquise. Ces sommes ne reviennent jamais dans le revenu imposable, contrairement à une sortie classique à la retraite. Ensuite, les capitaux transmis bénéficient d'un
            abattement de cent cinquante-deux mille cinq cents euros par bénéficiaire si le
            titulaire décède avant ses soixante-dix ans (barème en vigueur en{" "}
            {HYPOTHESES_MAJ}). C'est l'âge <strong>au moment du décès</strong> qui compte, quelle que soit la date des versements. Passé ce seuil, l'abattement tombe à trente mille cinq cents euros pour l'ensemble des bénéficiaires (même référence). Enfin, les gains transmis échappent aux
            prélèvements sociaux (l'ensemble CSG-CRDS appliqué aux revenus du capital), avant
            comme après soixante-dix ans.
          </p>
          <div className="note">
            <p>
              Un PER bancaire, comme la plupart des PER collectifs d'entreprise, fonctionne comme un compte-titres : au décès, tout entre dans la succession, sans abattement dédié. Commencez donc par vérifier quel type de plan vous avez.
            </p>
          </div>
          <p>
            Il n'y a rien de compliqué à mettre en place. Vous versez sur le contrat, vous désignez vos bénéficiaires dans la clause prévue pour cela, et l'assureur applique le barème légal au moment du décès. Pas d'acte notarié, pas de société à créer, pas de partage à négocier entre héritiers. Notre page{" "}
            <a href="/strategies/per">la stratégie PER</a> explique le reste, des versements à la sortie.
          </p>
          <p>
            La contrepartie, c'est le blocage. Vous ne pouvez pas reprendre cet argent avant la retraite, hors cas prévus par la loi (accidents de la vie, achat de la résidence principale). Le guide <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a> vous aide à voir si vous pouvez l'accepter.
          </p>

          <h2 id="immo-transmission">Transmettre un bien immobilier</h2>
          <p>
            Avec un bien financé à crédit, c'est l'assurance emprunteur qui protège la famille. L'investisseur en souscrit presque toujours une, et elle solde tout ou partie du capital restant dû en cas de décès. Tout se joue sur la quotité assurée choisie à la souscription, qui peut être inférieure à 100 % du capital emprunté, notamment entre coemprunteurs. Selon ce choix, les héritiers reçoivent un bien partiellement ou intégralement financé. La protection joue pendant que vous remboursez, c'est-à-dire quand votre famille en a le plus besoin, et c'est à nos yeux l'atout le plus sous-estimé de l'immobilier à crédit. Elle a ses limites : questionnaire médical, exclusions possibles selon l'état de santé ou l'âge à la souscription, plafonds de capital assurable au-delà desquels une surprime ou un refus peuvent s'appliquer. Lisez votre contrat avant de compter dessus. Notre page{" "}
            <a href="/strategies/immobilier-retraite">l'immobilier dans la stratégie retraite</a>{" "}
            revient en détail sur l'effet de levier du crédit.
          </p>
          <p>
            On peut aussi transmettre de son vivant grâce au démembrement de propriété, qui sépare la nue-propriété (le droit de
            disposer du bien, sans en percevoir les revenus) de l'usufruit (le droit d'en percevoir
            les loyers ou de l'occuper). Vous donnez la nue-propriété à vos enfants et gardez l'usufruit, donc l'usage du bien ou ses loyers. Le montage est courant, mais son coût fiscal dépend du barème de l'usufruit selon l'âge et des abattements de donation déjà utilisés. Le calcul se fait avec un notaire. Les fiches de{" "}
            <a href="https://www.notaires.fr/fr/donation-succession/succession/le-demembrement-de-propriete" target="_blank" rel="noopener noreferrer">
              notaires.fr sur le démembrement de propriété
            </a>{" "} en posent les bases.
          </p>
          <p>
            L'immobilier en direct pose trois difficultés que le PER n'a pas. La première est le partage. Plusieurs enfants qui héritent d'un même bien se retrouvent en indivision : ils le détiennent ensemble, sans qu'aucune part ne soit physiquement délimitée. De la vente au ravalement de façade, chaque décision demande un accord entre eux, et un désaccord peut geler la situation pendant des années. La fiche{" "}
            <a href="https://www.service-public.fr/particuliers/vosdroits/F32744" target="_blank" rel="noopener noreferrer">
              service-public.fr sur l'indivision
            </a>{" "} détaille les règles de majorité. La deuxième est le délai de vente : un logement ne se vend pas en quelques jours, ce qui gêne quand la succession a besoin d'argent rapidement, pour régler des droits par exemple. La troisième est l'impôt : le bien suit le régime classique des droits de succession, avec les seuls abattements généraux en ligne directe. Loger le bien dans une SCI (société civile immobilière, dont on transmet les parts) ou le démembrer peut améliorer les choses, mais ces montages se préparent avec un professionnel.
          </p>

          <h2 id="tableau">Le comparatif en un tableau</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>PER assurantiel</th>
                  <th>Immobilier locatif</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Simplicité de mise en place</td>
                  <td>Verser et désigner des bénéficiaires suffit</td>
                  <td>Financement, sélection du bien, gestion locative ; démembrement ou SCI si structuration recherchée</td>
                </tr>
                <tr>
                  <td>Montant transmissible</td>
                  <td>Plafonné par l'abattement (152 500 € par bénéficiaire, ou 30 500 € à partager entre tous, selon l'âge au décès) puis droits classiques au-delà</td>
                  <td>Valeur du bien au jour du décès, potentiellement démultipliée par le crédit soldé par l'assurance emprunteur</td>
                </tr>
                <tr>
                  <td>Fiscalité successorale</td>
                  <td>Abattement dédié ; gains exonérés de prélèvements sociaux</td>
                  <td>Droits de succession classiques, sans abattement dédié (hors structuration spécifique)</td>
                </tr>
                <tr>
                  <td>Disponibilité pour le titulaire de son vivant</td>
                  <td>Capital bloqué jusqu'à la retraite, hors déblocages légaux</td>
                  <td>Bien disponible à la vente, mais liquidité faible et délais de cession longs</td>
                </tr>
                <tr>
                  <td>Complexité de gestion pour les héritiers</td>
                  <td>Faible : un capital se répartit sans indivision</td>
                  <td>Potentiellement élevée : indivision entre héritiers, décisions à l'unanimité ou à la majorité selon les actes</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Montants et taux en vigueur en {HYPOTHESES_MAJ}. De votre vivant, les prélèvements sociaux sont de {pct(FISCALITE.prelevementsSociaux.per)} sur les gains du PER en sortie standard et de {pct(FISCALITE.prelevementsSociaux.immobilier)} sur les revenus fonciers. Aucun de ces deux taux ne s'applique aux gains transmis par décès dans le cadre décrit plus haut.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>L'assurance emprunteur couvre-t-elle toujours 100 % du capital restant dû ?</h3>
          <p>
            Pas nécessairement. La quotité assurée — la part du capital couverte par
            l'assurance — se choisit à la souscription, notamment entre coemprunteurs, où il est
            fréquent de répartir la couverture (par exemple 50 % chacun ou 100 % chacun selon les
            revenus respectifs). Une quotité inférieure à 100 % laisse une part du capital restant
            dû à la charge de la succession en cas de décès. Regardez ce que prévoit votre contrat.
          </p>
          <h3>Peut-on se voir refuser une assurance emprunteur, ou payer plus cher ?</h3>
          <p>
            Oui. Le questionnaire médical préalable peut conduire à des exclusions de garantie
            ciblées, une surprime, ou plus rarement un refus, selon l'état de santé et l'âge à la
            souscription. Des plafonds de capital assurable existent également au-delà d'un
            certain montant ou d'un certain âge. Le droit à l'oubli et la convention AERAS
            encadrent une partie de ces situations pour certaines pathologies, mais ne les
            suppriment pas toutes.
          </p>
          <h3>Un PER bancaire bénéficie-t-il du même abattement successoral qu'un PER assurantiel ?</h3>
          <p>
            Non, l'abattement est réservé au PER assurantiel. Le capital d'un PER bancaire, ou de la plupart des PER collectifs d'entreprise, entre dans la succession classique.
          </p>
          <h3>L'indivision entre héritiers peut-elle bloquer la vente d'un bien transmis ?</h3>
          <p>
            Oui. Certains actes de disposition (vente du bien, par exemple)
            requièrent l'accord d'une majorité qualifiée des indivisaires, voire l'unanimité selon
            les cas, ce qui peut geler une décision pendant des années en cas de désaccord entre
            héritiers.
          </p>
          <h3>Le démembrement de propriété évite-t-il totalement les droits de succession ?</h3>
          <p>
            Non, mais il peut les réduire. En donnant la nue-propriété de votre vivant et en gardant l'usufruit, vous payez des droits calculés sur la valeur de la nue-propriété, inférieure à celle de la pleine propriété. Le barème dépend de l'âge de l'usufruitier.
          </p>
          <h3>Faut-il choisir entre PER et immobilier, ou peut-on faire les deux ?</h3>
          <p>
            Vous pouvez faire les deux, et c'est souvent logique : l'immobilier à crédit pendant la vie active, le PER pour constituer un capital facile à transmettre.
          </p>

          <h2 id="analyse">Notre avis : l'immobilier et le PER se complètent</h2>
          <p>
            Le PER convient mieux pour transmettre un montant défini, dans un cadre fiscal simple, sans rien laisser à gérer aux héritiers. L'immobilier convient mieux pour se constituer un patrimoine pendant la vie active : le crédit en finance une grande partie, votre effort d'épargne reste modéré, et l'assurance emprunteur prend le relais en cas de coup dur.
          </p>
          <p>
            Les deux vont bien ensemble : l'immobilier à crédit pendant les années d'activité, quand la banque prête le plus facilement, et le PER en parallèle pour un capital dont la transmission sera simple. Le premier protège la famille par l'assurance emprunteur, le second par l'abattement et par la déduction fiscale définitivement acquise en cas de décès avant liquidation.
          </p>
          <p>
            Pour doser entre les deux, regardez votre âge et le temps qui vous reste avant la retraite, le patrimoine que vous avez déjà, et surtout votre famille : le nombre de bénéficiaires et leur lien de parenté déterminent les abattements disponibles. Notre guide{" "}
            <a href="/guide/meilleure-enveloppe-retraite">
              quelle est la meilleure enveloppe pour préparer sa retraite ?
            </a>{" "} compare tous les placements, objectif par objectif. Pour situer le PER dans une
            logique de <a href="/retraite-par-capitalisation">retraite par capitalisation</a>,
            vous pouvez estimer votre besoin avec le{" "}
            <a href="/simulateur-retraite">simulateur retraite</a> (estimation indicative) ou
            demander un <a href="/bilan-retraite">bilan retraite</a>. Les enjeux diffèrent selon
            que l'on est <a href="/salaries">salarié</a>,{" "}
            <a href="/independants">indépendant</a> ou{" "}
            <a href="/professions-liberales">profession libérale</a>. Ni le PER ni l'immobilier locatif ne garantissent de rendement : l'immobilier expose à la vacance
            locative, aux impayés, aux travaux et à la variation des prix, et le capital investi en
            unités de compte peut fluctuer à la baisse.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement ou en
              gestion de patrimoine personnalisé : la pertinence d'une stratégie de transmission
              dépend fortement de la situation familiale, patrimoniale et fiscale de chacun, et
              chaque situation doit faire l'objet d'une étude individuelle. Les montants et
              abattements cités sont les barèmes en vigueur en {HYPOTHESES_MAJ}, susceptibles
              d'évoluer à chaque loi de finances.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner />
    </>
  );
}
