import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FISCALITE, HYPOTHESES_MAJ, pct } from "../components/hypotheses.js";

// Taux global appliqué aux gains lors d'un déblocage pour résidence principale :
// PFU part IR + prélèvements sociaux applicables au PER. Jamais écrit en dur.
const pfuGlobalPer = FISCALITE.pfuIR + FISCALITE.prelevementsSociaux.per;

const CAS = [
  {
    cas: "Décès du conjoint ou du partenaire de Pacs",
    nature: "Accident de la vie",
    capital: "Exonéré d'impôt sur le revenu",
    gains: "Exonérés d'impôt sur le revenu, soumis aux prélèvements sociaux",
  },
  {
    cas: "Invalidité (titulaire, conjoint, partenaire de Pacs ou enfant)",
    nature: "Accident de la vie",
    capital: "Exonéré d'impôt sur le revenu",
    gains: "Exonérés d'impôt sur le revenu, soumis aux prélèvements sociaux",
  },
  {
    cas: "Affection grave, handicap ou accident d'une particulière gravité d'un enfant à charge",
    nature: "Accident de la vie",
    capital: "Exonéré d'impôt sur le revenu",
    gains: "Exonérés d'impôt sur le revenu, soumis aux prélèvements sociaux",
  },
  {
    cas: "Situation de surendettement",
    nature: "Accident de la vie",
    capital: "Exonéré d'impôt sur le revenu",
    gains: "Exonérés d'impôt sur le revenu, soumis aux prélèvements sociaux",
  },
  {
    cas: "Expiration des droits à l'assurance chômage",
    nature: "Accident de la vie",
    capital: "Exonéré d'impôt sur le revenu",
    gains: "Exonérés d'impôt sur le revenu, soumis aux prélèvements sociaux",
  },
  {
    cas: "Cessation d'activité non salariée après liquidation judiciaire",
    nature: "Accident de la vie",
    capital: "Exonéré d'impôt sur le revenu",
    gains: "Exonérés d'impôt sur le revenu, soumis aux prélèvements sociaux",
  },
  {
    cas: "Acquisition de la résidence principale",
    nature: "Projet",
    capital: "Réintégré au revenu imposable si les versements ont été déduits",
    gains: "Imposés au prélèvement forfaitaire unique",
  },
];

export default function GuideDeblocageAnticipePer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide PER</span>
          <h1>Déblocage anticipé du PER : les 7 cas, la fiscalité et les pièges</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> la loi prévoit sept situations dans lesquelles un PER
              peut être débloqué avant la retraite. Six sont des accidents de la vie (décès du
              conjoint ou du partenaire de Pacs, invalidité, maladie grave,
              handicap ou accident grave d'un enfant à charge, surendettement, fin des droits au
              chômage, liquidation judiciaire d'une activité non salariée) : le capital sort alors sans impôt sur le revenu, et seuls les gains supportent les prélèvements sociaux. La septième est l'achat de la résidence principale, et c'est la seule qui peut coûter cher : les versements déduits à l'entrée reviennent dans votre revenu imposable l'année du retrait, en plus de l'impôt sur les gains, et peuvent vous faire changer de tranche. À savoir aussi : les versements obligatoires d'un PER d'entreprise ne sont jamais débloquables pour un achat immobilier.
            </p>
          </div>

          <p>
            « Mon argent est bloqué jusqu'à la retraite. » C'est la première objection au PER (plan d'épargne retraite, créé par la loi Pacte), et elle n'est vraie qu'en partie. Le blocage est la contrepartie de la déduction fiscale, mais l'article L224-4 du Code monétaire et financier prévoit sept exceptions.
          </p>
          <p>
            Avant de demander un déblocage, regardez surtout l'impôt que vous paierez ensuite. Six cas bénéficient d'un traitement clément. Le septième, celui que les épargnants envisagent le plus souvent de leur plein gré, est le seul qui peut coûter cher. Le calendrier compte aussi, et nous y revenons plus bas.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#tableau">Les 7 cas et leur fiscalité, en un tableau</a></li>
              <li><a href="#accidents">Les 6 accidents de la vie : une sortie protégée</a></li>
              <li><a href="#residence">L'achat de la résidence principale : le cas à part</a></li>
              <li><a href="#compartiments">Premier piège : tous les compartiments ne se débloquent pas</a></li>
              <li><a href="#tmi">Second piège : le retrait qui fait monter votre tranche</a></li>
              <li><a href="#demarches">Les démarches et les délais</a></li>
              <li><a href="#anticiper">Ce qu'il faut en déduire avant d'ouvrir un PER</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">À vérifier avant de débloquer</a></li>
            </ol>
          </div>

          <h2 id="tableau">Les 7 cas de déblocage anticipé et leur fiscalité, en un tableau</h2>
          <p>
            Deux régimes coexistent. La différence se lit dans la colonne « capital ».
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Cas de déblocage</th>
                  <th>Nature</th>
                  <th>Traitement du capital (versements déduits)</th>
                  <th>Traitement des gains</th>
                </tr>
              </thead>
              <tbody>
                {CAS.map((ligne) => (
                  <tr key={ligne.cas}>
                    <td>{ligne.cas}</td>
                    <td>{ligne.nature}</td>
                    <td>{ligne.capital}</td>
                    <td>{ligne.gains}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Le décès du titulaire est un cas à part. Le plan est alors dénoué au profit des bénéficiaires désignés, avec ses propres règles fiscales, que nous détaillons dans les questions fréquentes.
          </p>

          <h2 id="accidents">Les 6 accidents de la vie : une sortie protégée</h2>
          <p>
            Décès du conjoint ou du partenaire de Pacs, invalidité (celle du titulaire, de son
            conjoint ou partenaire de Pacs, ou d'un enfant), affection grave, handicap ou accident
            d'une particulière gravité chez un enfant à charge, situation de surendettement, expiration
            des droits à l'assurance chômage, cessation d'une activité non salariée à la suite d'une
            liquidation judiciaire : dans ces six situations, le législateur a voulu éviter d'ajouter un impôt à un coup dur.
          </p>
          <p>
            Les sommes correspondant à vos versements sortent sans être réintégrées à
            votre revenu imposable, y compris si ces versements avaient été déduits à l'entrée. Les
            gains accumulés, eux, échappent à l'impôt sur le revenu mais restent soumis aux
            prélèvements sociaux, au taux applicable au PER, soit{" "}
            {pct(FISCALITE.prelevementsSociaux.per)} (barème {HYPOTHESES_MAJ} ;{" "}
{FISCALITE.prelevementsSociaux.source}).
          </p>
          <div className="note">
            <p>
              On vend le PER pour la déduction, mais il protège aussi la famille. Au décès de son conjoint, le survivant peut retirer l'argent de son propre plan tout de suite, sans impôt sur le revenu, au moment où la trésorerie du foyer est la plus tendue. Nous développons ce point dans notre guide{" "}
              <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER</a>.
            </p>
          </div>
          <p>
            L'invalidité doit correspondre aux 2ᵉ ou 3ᵉ catégories
            de la Sécurité sociale, c'est-à-dire une invalidité empêchant l'exercice d'une activité
            professionnelle. Une invalidité de 1ʳᵉ catégorie n'ouvre pas ce droit. Les effets sur la pension sont expliqués dans <a href="/guide/invalidite-longue-maladie-avant-retraite">invalidité et retraite</a>. En revanche, l'invalidité d'un enfant est aussi couverte. Et la liste officielle comprend désormais l'affection grave, le handicap ou l'accident d'une particulière gravité chez un enfant à charge. Ce cas est récent : si la notice de votre contrat n'en parle pas, demandez au gestionnaire en citant la <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" target="_blank" rel="noopener noreferrer">fiche de service-public.gouv.fr</a>.
          </p>
          <p>
            Trois autres points prêtent souvent à confusion. Le décès n'ouvre ce droit qu'au conjoint marié ou au partenaire de Pacs : un concubin, même après de
            nombreuses années de vie commune, n'y a pas droit. Le cas « chômage » suppose que vos droits à l'assurance chômage soient entièrement épuisés ; si vous demandez dès la perte de votre emploi, le gestionnaire refusera. Enfin, seule une
            liquidation judiciaire de l'activité non salariée ouvre ce droit ; une procédure de
            sauvegarde ou de redressement judiciaire, tant qu'elle n'a pas abouti à une liquidation,
            ne le permet pas.
          </p>

          <h2 id="residence">L'achat de la résidence principale : le seul cas où la facture peut être lourde</h2>
          <p>
            Un achat immobilier se choisit, et le fisc n'a pas prévu la même clémence. Les versements déduits à
            l'entrée sont réintégrés à votre revenu imposable l'année du retrait, imposés au barème
            progressif ; les gains sont imposés au prélèvement forfaitaire unique, soit{" "}
            {pct(FISCALITE.pfuIR)} d'impôt sur le revenu et{" "}
            {pct(FISCALITE.prelevementsSociaux.per)} de prélèvements sociaux, {pct(pfuGlobalPer)} au total (barème {HYPOTHESES_MAJ}).
          </p>
          <p>
            Vous n'avez pas besoin d'être primo-accédant : un propriétaire qui change de résidence principale peut aussi débloquer son PER. Trois limites sont strictes, en revanche. Le bien doit devenir votre résidence principale, ce qui exclut la résidence secondaire et l'investissement locatif. L'argent doit financer l'acquisition ; il ne peut pas servir à rembourser un crédit en cours sur un bien que vous détenez. Et l'opération ne se répète pas : les contrats prévoient
            généralement une seule opération de ce type par plan, un point à faire confirmer par
            écrit à votre assureur avant d'engager quoi que ce soit.
          </p>
          <p>
            Vous voulez plutôt investir pour toucher des loyers ? Le déblocage n'est pas possible. Nos guides{" "}
            <a href="/guide/immobilier-locatif-ou-assurance-vie">immobilier locatif ou assurance-vie</a>{" "}
            et{" "}
            <a href="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</a> comparent les options pour la retraite ; pour choisir entre locatif direct, SCPI et sociétés foncières, voyez nos sites partenaires{" "}
            <a href="https://immobilierpassif.com" target="_blank" rel="noopener noreferrer">
              immobilierpassif.com
            </a>{" "}
            et{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">
              scpirentable.fr
            </a>.
          </p>

          <h2 id="compartiments">Premier piège : tous les compartiments d'un PER ne se débloquent pas</h2>
          <p>
            Ce piège guette surtout les cadres qui cumulent un PER individuel et un PER d'entreprise. Un PER se divise en trois compartiments, selon l'origine des sommes, et ils
            n'obéissent pas aux mêmes règles de sortie anticipée.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Compartiment</th>
                  <th>Origine des sommes</th>
                  <th>Débloquable pour la résidence principale ?</th>
                  <th>Débloquable pour un accident de la vie ?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>C1 : versements volontaires</td>
                  <td>Vos versements personnels, déduits ou non</td>
                  <td>Oui</td>
                  <td>Oui</td>
                </tr>
                <tr>
                  <td>C2 : épargne salariale</td>
                  <td>Participation, intéressement, abondement, jours de CET</td>
                  <td>Oui</td>
                  <td>Oui</td>
                </tr>
                <tr>
                  <td>C3 : versements obligatoires</td>
                  <td>Cotisations obligatoires salarié et employeur d'un PER d'entreprise</td>
                  <td><strong>Non, jamais</strong></td>
                  <td>Oui</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Si l'essentiel de votre épargne vient de cotisations obligatoires d'entreprise, la part disponible pour un achat sera donc bien inférieure au total affiché sur votre relevé. Regardez la répartition par compartiment sur ce relevé avant de bâtir votre plan de financement, et en tout cas avant de signer un compromis.
          </p>

          <h2 id="tmi">Second piège : le retrait qui fait monter votre tranche marginale</h2>
          <p>
            Ce piège ne concerne que le déblocage pour résidence principale. Les versements déduits qui ressortent s'ajoutent à vos revenus de l'année.
            Un retrait significatif peut donc faire franchir une tranche du barème progressif à une
            partie de vos revenus . Vous rendez alors en une seule année une partie des économies d'impôt de dix ou quinze ans.
          </p>
          <p>
            Le mécanisme est le même que pour une sortie en capital prise en une fois à la retraite, expliquée dans notre guide{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de sortie du PER</a>. Vous avez donc intérêt à choisir le montant et l'année. Un déblocage partiel, ou décalé sur une année de revenus plus faibles (changement de poste, activité réduite), coûte moins d'impôt qu'un retrait total l'année d'une prime exceptionnelle.
          </p>
          <p>
            Si le PER n'est qu'une des sources d'apport possibles, comparez aussi l'impôt du déblocage au coût d'un crédit un peu plus élevé. Selon votre tranche et les taux du moment, l'un peut coûter sensiblement plus que l'autre, dans un sens comme dans l'autre. Faites le calcul avec les deux devis en main.
          </p>

          <h2 id="demarches">Les démarches et les délais</h2>
          <p>
            La demande se fait auprès du gestionnaire du plan (assureur ou teneur de compte), jamais
            auprès de l'administration fiscale. Le dossier comprend toujours un formulaire de
            demande de déblocage anticipé fourni par l'établissement, une pièce d'identité, un relevé
            d'identité bancaire, et le justificatif propre au cas invoqué : compromis ou acte
            authentique de vente pour la résidence principale, notification de la Sécurité sociale
            pour une invalidité, décision de la commission de surendettement, attestation de fin de
            droits France Travail, ou jugement de liquidation judiciaire selon la situation.
          </p>
          <p>
            Les délais de traitement varient fortement d'un établissement à l'autre, de quelques
            jours à plusieurs semaines une fois le dossier complet. Pour un achat immobilier, prenez de l'avance : si l'apport attendu chez le notaire dépend d'un déblocage demandé trop tard, la signature peut être retardée. Demandez son délai par écrit à votre gestionnaire dès que le projet se précise.
          </p>

          <h2 id="anticiper">Ce qu'il faut en déduire avant d'ouvrir un PER</h2>
          <p>
            Ces sept cas vous protègent des imprévus les plus graves. Ils ne font pas du PER une épargne disponible.
          </p>
          <p>
            Ne vous servez donc jamais d'un PER comme épargne de précaution, et n'y versez pas l'argent dont vous pourriez avoir besoin à moyen terme. Nos guides{" "}
            <a href="/guide/a-quel-age-commencer-per">à quel âge ouvrir un PER</a> et{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a> traitent les deux autres points à regarder, la durée et les frais. Notre page{" "}
            <a href="/strategies/per">stratégie PER</a> donne la vue d'ensemble.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Peut-on débloquer un PER pour financer les études de ses enfants ou un mariage ?</h3>
          <p>
            Non. La liste des sept cas est limitative : ni les dépenses d'éducation, ni un mariage, ni
            un projet professionnel, ni des travaux ne figurent parmi les motifs légaux de déblocage
            anticipé. Pour ces dépenses, gardez une épargne disponible, sur une assurance-vie par exemple.
          </p>
          <h3>Faut-il débloquer la totalité du PER, ou peut-on retirer une partie seulement ?</h3>
          <p>
            Un déblocage partiel est possible dans la plupart des contrats. Pour une résidence principale, c'est souvent le meilleur choix fiscal, car il limite la somme ajoutée à votre revenu imposable de l'année. Demandez à votre gestionnaire le montant minimum et le nombre d'opérations autorisées.
          </p>
          <h3>Que se passe-t-il si le titulaire décède avant la retraite ?</h3>
          <p>
            Le plan est dénoué au profit des bénéficiaires désignés, selon des règles propres au type de PER, assurantiel ou compte-titres. Ce n'est pas un déblocage anticipé au sens de
            l'article L224-4 : les sommes déduites à l'entrée ne sont pas réintégrées au revenu
            imposable du défunt. C'est l'un des atouts les moins connus du PER assurantiel, détaillé
            dans notre guide{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER</a>.
          </p>
          <h3>Un fonctionnaire dispose-t-il des mêmes cas de déblocage ?</h3>
          <p>
            Oui, dès lors qu'il s'agit d'un PER relevant de la loi Pacte : les sept cas de l'article
            L224-4 s'appliquent quel que soit le statut professionnel du titulaire. Les régimes
            spécifiques à la fonction publique obéissent en revanche à leurs propres règles, que nous
            abordons dans notre guide{" "}
            <a href="/guide/retraite-fonctionnaires-completer">retraite des fonctionnaires</a>.
          </p>
          <h3>Le déblocage pour résidence principale est-il possible plusieurs fois ?</h3>
          <p>
            En pratique, les contrats limitent généralement cette opération à une fois par plan. Faites-le confirmer par écrit par votre gestionnaire avant de compter dessus.
          </p>
          <h3>Un concubin peut-il débloquer le PER au décès de son partenaire ?</h3>
          <p>
            Non. Le cas « décès » vise uniquement le conjoint marié ou le partenaire de Pacs du
            titulaire. Le concubinage n'ouvre pas ce droit, même après de longues années de vie commune.
          </p>
          <h3>Les sommes débloquées pour un accident de la vie sont-elles totalement exonérées ?</h3>
          <p>
            Pas tout à fait. Ni le capital ni les gains ne supportent d'impôt sur le revenu, mais les gains restent soumis aux prélèvements sociaux, au taux applicable au PER l'année du retrait.
          </p>

          <p>
            Pour replacer le PER dans l'ensemble des solutions de{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, ou estimer
            l'effet d'un versement sur votre future pension, vous pouvez utiliser notre{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a>. Les professions libérales,
            les indépendants et les salariés disposent chacun d'un espace dédié :{" "}
            <a href="/professions-liberales">professions libérales</a>,{" "}
            <a href="/independants">indépendants</a>, <a href="/salaries">salariés</a>.
          </p>

          <h2 id="synthese">À vérifier avant de débloquer</h2>
          <p>
            Après un accident de la vie, la sortie du PER est protégée : pas d'impôt sur le revenu, seulement les prélèvements sociaux sur les gains. Pour acheter votre résidence principale, comptez l'impôt sur les versements déduits avant de vous décider. Il peut reprendre une bonne part de l'avantage obtenu à l'entrée, et il dépend du montant que vous retirez et de l'année choisie.
          </p>
          <p>
            Avant de signer un compromis, vérifiez deux choses : la répartition de votre épargne par compartiment, puisque les versements obligatoires ne financeront jamais un achat immobilier, et l'effet du retrait sur votre tranche marginale de l'année. Nous pouvons les regarder avec vous dans un{" "}
            <a href="/bilan-retraite">bilan retraite</a> , et chercher une autre solution si le déblocage coûte plus cher qu'un crédit.
          </p>
          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil en investissement
              personnalisé : chaque situation doit faire l'objet d'une étude individuelle, et les
              modalités précises de déblocage varient d'un contrat à l'autre. Les taux cités sont
              ceux en vigueur en {HYPOTHESES_MAJ}, susceptibles d'évoluer à chaque loi de finances ou
              de financement de la Sécurité sociale, et restent à vérifier avant toute décision. Ne
              confondez pas supports garantis et unités de compte : sur ces dernières, la valeur de
              l'épargne débloquée dépend des marchés au jour du retrait, et les performances passées
              ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner
        title="Vous pensez débloquer votre PER ? Parlons-en avant."
        button="Réserver mon bilan retraite gratuit"
        to="/bilan-retraite"
      />
    </>
  );
}
