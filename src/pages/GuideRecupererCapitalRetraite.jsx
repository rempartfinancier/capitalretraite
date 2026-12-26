import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { FISCALITE, AV_RACHAT, PER_PLAFOND, euros } from "../components/hypotheses.js";

// ---- Paramètres : tout vient de hypotheses.js ----
const dureeAv = AV_RACHAT.dureeTauxReduitAnnees;
const peaAnnees = FISCALITE.peaExonerationIRApres;
const abattementSeul = FISCALITE.avAbattementAnnuelSeul;
const abattementCouple = FISCALITE.avAbattementAnnuelCouple;
const maj = "novembre 2026";

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982, vérifiée le 12 octobre 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : comment sont imposés les revenus d'un contrat d'assurance-vie ? Fiche F22414, vérifiée le 15 avril 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label:
      "Légifrance — Code monétaire et financier, partie législative : plan d'épargne retraite (articles L. 224-1 et suivants) et plan d'épargne en actions (article L. 221-30 et suivants)",
    url: "https://www.legifrance.gouv.fr",
  },
  {
    label:
      "impots.gouv.fr — Les revenus mobiliers (mise à jour du 8 avril 2026) : régime des produits d'assurance-vie et des plus-values de PEA",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label: "AMF — Épargnants : plan d'épargne en actions et assurance-vie (rubrique grand public)",
    url: "https://www.amf-france.org",
  },
];

export default function GuideRecupererCapitalRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">À la retraite</span>
          <h1>À quel âge peut-on récupérer son capital retraite ? PER, assurance-vie, PEA</h1>
          <p className="sub">
            L'assurance-vie et le PEA se retirent quand vous voulez, le PER attend en principe la
            retraite. Les conditions et les délais pour chacun. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> seul le PER vous fait en principe attendre la retraite.
              L'assurance-vie est disponible à tout moment, avec une fiscalité plus
              douce après {dureeAv} ans. Le PEA se retire à tout moment, mais un retrait avant{" "}
              {peaAnnees} ans entraîne en principe la clôture du plan. Le PER est en principe
              bloqué jusqu'à la liquidation de la retraite ou, si elle intervient avant, jusqu'à
              l'âge légal de départ, sauf cas de déblocage anticipé prévus par la loi.
            </p>
          </div>

          <p>
            Prenons Sylvie, 61 ans, un personnage fictif. Elle a constitué au fil des années un PER, une
            assurance-vie et un PEA. Elle envisage d'arrêter de travailler dans quelques années et se
            demande de quelles sommes elle pourra disposer, quand, et à quelles conditions. Les règles
            ne sont pas les mêmes pour ses trois placements.
          </p>
          <p>
            Nous passons en revue les trois, puis la façon de faire la demande et le choix entre tout
            retirer d'un coup ou étaler. Pour le détail de l'impôt, chaque section renvoie vers le
            guide correspondant.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#tableau">Quand peut-on retirer son argent ? Le tableau</a></li>
              <li><a href="#assurance-vie">Assurance-vie : disponible à tout moment ?</a></li>
              <li><a href="#pea">PEA : que se passe-t-il si l'on retire avant {peaAnnees} ans ?</a></li>
              <li><a href="#per">PER : à quel âge peut-on débloquer son épargne ?</a></li>
              <li><a href="#autres">Et l'épargne salariale, l'assurance-vie luxembourgeoise ?</a></li>
              <li><a href="#demande">Comment faire la demande ?</a></li>
              <li><a href="#une-fois-ou-etaler">Tout récupérer d'un coup ou étaler les retraits ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Préparer votre propre calendrier</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="tableau">Quand peut-on retirer son argent ? Le tableau</h2>
          <p>
            Le tableau donne les règles générales. Le règlement de votre plan ou les conditions
            générales de votre contrat peuvent comporter des particularités.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Placement</th>
                  <th>Disponibilité</th>
                  <th>Ce qui change avec le temps</th>
                  <th>Forme de la sortie</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Assurance-vie</td>
                  <td>À tout moment, par rachat partiel ou total</td>
                  <td>Après {dureeAv} ans : taux d'impôt réduit et abattement annuel de {euros(abattementSeul)} (personne seule) ou {euros(abattementCouple)} (couple)</td>
                  <td>Capital, par rachats libres ou programmés ; rente possible sur option</td>
                </tr>
                <tr>
                  <td>PEA</td>
                  <td>À tout moment ; retrait avant {peaAnnees} ans : clôture en principe</td>
                  <td>Après {peaAnnees} ans : retraits sans clôture et exonération d'impôt sur le revenu des gains (prélèvements sociaux dus)</td>
                  <td>Capital ; rente viagère possible après {peaAnnees} ans</td>
                </tr>
                <tr>
                  <td>PER</td>
                  <td>Au plus tôt à la liquidation de la retraite ou à l'âge légal de départ ; déblocage anticipé dans des cas prévus par la loi</td>
                  <td>Disponible dès le premier de ces deux événements, même si l'on continue à travailler après l'âge légal</td>
                  <td>Capital et/ou rente, selon l'origine des sommes (compartiments)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="assurance-vie">Assurance-vie : disponible à tout moment ?</h2>
          <p>
            Oui. Vous pouvez racheter un contrat d'assurance-vie sans condition d'âge ni de départ à la
            retraite. La date compte seulement pour l'impôt, qui porte sur la seule part de gains
            comprise dans le rachat. Après {dureeAv} ans de
            contrat, un abattement annuel de {euros(abattementSeul)} pour une personne seule ou{" "}
            {euros(abattementCouple)} pour un couple soumis à imposition commune s'applique à cette
            part (fiche F22414 de Service-Public). Les prélèvements sociaux restent dus.
          </p>
          <p>
            Le délai de versement varie d'un assureur à l'autre. Certains contrats comportent aussi des
            supports moins liquides ou des frais de sortie : vérifiez-le avant de compter sur la
            somme. Notre guide sur{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">l'imposition d'un rachat partiel</a>{" "}
            détaille le calcul, et la page{" "}
            <a href="/strategies/assurance-vie-retraite">assurance-vie et retraite</a> explique à quoi
            sert ce contrat une fois à la retraite.
          </p>

          <h2 id="pea">PEA : que se passe-t-il si l'on retire avant {peaAnnees} ans ?</h2>
          <p>
            L'argent du PEA est lui aussi disponible à tout moment, mais un
            retrait avant {peaAnnees} ans entraîne en principe la fermeture du plan, qui perd alors
            ses avantages fiscaux. Après {peaAnnees} ans, les retraits partiels sont possibles sans
            clôture, et les gains échappent à l'impôt sur le revenu, les prélèvements sociaux
            restant dus. D'autres conditions (versements après retrait, rente viagère) varient selon
            l'ancienneté du plan : demandez-les à votre établissement teneur de compte.
          </p>
          <p>
            Si vous n'avez pas encore de PEA, notre page{" "}
            <a href="/strategies/pea-retraite">PEA et retraite</a> explique à qui il convient, et
            l'article sur <a href="/guide/inconvenients-du-pea">les inconvénients du PEA</a> en
            montre les limites.
          </p>

          <h2 id="per">PER : à quel âge peut-on débloquer son épargne ?</h2>
          <p>
            Selon la fiche F34982 de Service-Public, les sommes sont disponibles au plus tôt à la date de liquidation de la
            pension de retraite ou à l'âge légal de départ à la retraite, sous forme de capital ou
            de rente selon l'origine des versements. Le premier de ces deux événements suffit : un
            départ anticipé (carrière longue, par exemple) ouvre la sortie avant l'âge légal, et un
            épargnant qui continue à travailler au-delà de l'âge légal peut déjà débloquer son plan.
            Si vous versez encore, sachez que les versements effectués à partir de{" "}
            {PER_PLAFOND.ageFinDeduction} ans ne sont plus déductibles. Avant cet âge, la limite est expliquée dans notre
            guide sur le{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER</a>.
          </p>
          <p>
            Un PER est divisé en compartiments, selon l'origine de l'argent. Certaines sommes peuvent
            sortir en capital, d'autres en rente seulement. Le contrat et le règlement du plan
            précisent ce qui s'applique à vous : faites-le confirmer avant de prévoir vos retraits.
            Pour l'impôt, lisez notre guide sur la{" "}
            <a href="/guide/fiscalite-sortie-per">fiscalité de la sortie du PER</a>.
          </p>
          <p>
            La loi prévoit aussi des cas où le PER peut être débloqué avant la retraite. Vous les
            trouverez, avec leurs conditions et leur fiscalité, dans notre guide sur le{" "}
            <a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a>. Si vous hésitez
            encore à en ouvrir un, commencez par la page <a href="/strategies/per">stratégie PER</a>.
          </p>

          <h2 id="autres">Et l'épargne salariale, l'assurance-vie luxembourgeoise ?</h2>
          <p>
            L'épargne salariale (plans d'épargne d'entreprise) a ses propres périodes de blocage,
            fixées par le plan ou l'accord d'entreprise. Vous trouverez leur durée dans les documents
            remis par votre employeur ou votre teneur de compte. Si une partie a été versée sur un
            PER d'entreprise, les règles du PER s'appliquent.
          </p>
          <p>
            L'assurance-vie luxembourgeoise a son propre site, qui explique son fonctionnement et sa
            fiscalité : <a href="https://assurancevie.lu" target="_blank" rel="noopener noreferrer">assurancevie.lu</a>.
          </p>

          <h2 id="demande">Comment faire la demande ?</h2>
          <p>
            Les démarches se ressemblent d'un placement à l'autre, à quelques pièces près.
          </p>
          <ol>
            <li>
              <strong>Contacter l'assureur ou le teneur de compte</strong> (espace en ligne, courrier
              ou conseiller) pour demander la procédure de rachat, de retrait ou de liquidation.
            </li>
            <li>
              <strong>Rassembler les pièces</strong> habituelles : formulaire de demande, pièce
              d'identité, relevé d'identité bancaire. Pour un PER, un justificatif de la liquidation
              de la retraite, de l'âge atteint ou de l'événement invoqué peut être exigé.
            </li>
            <li>
              <strong>Préciser la forme de la sortie</strong> : total ou partiel, capital ou rente,
              et le cas échéant le choix fiscal proposé (par exemple pour un PER).
            </li>
            <li>
              <strong>Prévoir de la marge.</strong> Les délais varient selon l'établissement, les
              supports vendus et l'état du dossier. Faites la demande à l'avance et ne programmez pas
              une dépense le jour où l'argent est censé arriver.
            </li>
            <li>
              <strong>Déclarer ce qui doit l'être</strong> : les sommes retirées figurent sur les
              documents fiscaux transmis par l'établissement, à vérifier lors de la déclaration de
              revenus.
            </li>
          </ol>

          <h2 id="une-fois-ou-etaler">Tout récupérer d'un coup ou étaler les retraits ?</h2>
          <p>
            Rien ne vous oblige à tout récupérer d'un coup, et l'impôt plaide souvent pour l'étalement.
            Un retrait unique concentre l'imposition sur une seule année. Des retraits étalés
            répartissent les gains et, pour l'assurance-vie, permettent d'utiliser l'abattement
            chaque année. En contrepartie, l'argent qui reste investi sur les marchés peut perdre de
            la valeur. Pour trancher, regardez votre tranche d'imposition, vos autres revenus et la
            date à laquelle vous avez besoin de la somme.
          </p>
          <p>
            Pour organiser des retraits réguliers depuis un contrat, voir{" "}
            <a href="/guide/rachats-programmes-assurance-vie-retraite">les rachats programmés d'assurance-vie</a>
            . Pour savoir où puiser d'abord, lisez notre guide sur l'
            <a href="/guide/ordre-de-decaissement-retraite">ordre de décaissement</a> et la page{" "}
            <a href="/strategies/decumulation">décumulation</a>. Si vous tenez surtout à un revenu à
            vie, comparez{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">rente viagère et retraits programmés</a>
            .
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>À quel âge peut-on récupérer son capital retraite ?</h3>
          <p>
            À tout âge pour l'assurance-vie et le PEA, avec des conséquences différentes : la fiscalité
            pour l'une, la clôture avant {peaAnnees} ans pour l'autre. Le PER n'est en principe disponible qu'à la liquidation de la retraite ou à
            l'âge légal de départ, hors cas de déblocage anticipé.
          </p>
          <h3>Peut-on retirer son assurance-vie avant {dureeAv} ans ?</h3>
          <p>
            Oui, à tout moment. Mais le taux d'impôt réduit et l'abattement annuel sur les gains ne
            s'appliquent qu'à partir de {dureeAv} ans.
          </p>
          <h3>Que se passe-t-il si je retire de l'argent de mon PEA avant {peaAnnees} ans ?</h3>
          <p>
            En principe, le plan est clôturé et ses avantages fiscaux sont perdus. Après{" "}
            {peaAnnees} ans, un retrait partiel est possible sans clôture. À confirmer auprès de
            votre établissement.
          </p>
          <h3>Peut-on récupérer son PER avant la retraite ?</h3>
          <p>
            Oui, mais seulement dans les cas de déblocage anticipé prévus par la loi, présentés dans
            notre guide sur le <a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a>.
          </p>
          <h3>Le PER sort-il forcément en rente ?</h3>
          <p>
            Non. Selon leur origine (compartiments) et le règlement du plan, certaines sommes sortent en
            capital, d'autres en rente. Vérifiez-le dans les documents du plan avant de prévoir vos
            retraits.
          </p>
          <h3>Faut-il attendre l'âge légal de la retraite pour sortir son PER ?</h3>
          <p>
            Non. La sortie est possible dès la liquidation de la retraite, qui peut intervenir
            avant l'âge légal (carrière longue, par exemple), ou dès l'âge légal, même si l'on n'a
            pas encore pris sa retraite. Pour comprendre l'âge de départ lui-même, voir notre guide sur la{" "}
            <a href="/guide/surcote-decote-retraite">surcote et la décote</a>.
          </p>
          <h3>Combien de temps faut-il pour récupérer son argent après la demande ?</h3>
          <p>
            Il n'y a pas de durée unique : le délai varie selon l'assureur ou l'établissement et selon
            les supports vendus. Demandez-le à votre gestionnaire avant d'envoyer le dossier.
          </p>

          <h2 id="synthese">Préparer votre propre calendrier</h2>
          <p>
            Faites la liste de ce que vous détenez, avec les dates d'ouverture et l'origine des
            sommes, puis demandez à chaque gestionnaire les conditions de sortie par écrit.
            L'ancienneté de chaque contrat, l'année du retrait et votre tranche marginale vous
            diront ensuite dans quel ordre retirer. Gardez une marge : la valeur d'une épargne
            investie peut être inférieure aux sommes versées le jour où vous en avez besoin.
          </p>
          <p>
            Notre <a href="/simulateur-retraite">simulateur de retraite</a> aide à chiffrer le revenu
            à compléter. Vous pouvez aussi apporter vos relevés au{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> pour établir ce
            calendrier avec nous.
          </p>
          <p>
            Vous trouverez nos autres guides sur la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>. Les espaces{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> détaillent les dispositifs
            propres à chaque statut (épargne salariale, contrats dédiés, caisses spécifiques).
          </p>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en {maj} :</p>
          <ul>
            {sources.map((src) => (
              <li key={src.url}>
                <a href={src.url} target="_blank" rel="noopener noreferrer">
                  {src.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les placements
              en unités de compte, en actions ou via un PER comportent un risque de perte en capital. Les
              règles citées sont celles publiées en {maj} et peuvent évoluer ; la situation exacte de
              chaque plan ou contrat se vérifie dans ses documents contractuels.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Quand pourrez-vous retirer votre épargne ? Faisons le point." />
    </>
  );
}
