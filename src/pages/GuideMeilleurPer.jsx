import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  FRAIS_TYPES,
  FISCALITE,
  GARANTIES,
  HYPOTHESES_MAJ,
  ILLUSTRATIF,
  PER_PLAFOND,
  TRANSMISSION,
  V3_PER_OUVERTURE,
  V3_PER_TRANSFERT,
  euros,
  pct,
} from "../components/hypotheses.js";

// Guide d'achat du PER individuel — mis à jour le 22 décembre 2026.
// Les barèmes et fourchettes de frais sont lus dans hypotheses.js ; les valeurs ci-dessous
// ne servent qu'aux illustrations pédagogiques (hypothèses fictives, jamais des projections).
const MAJ = "22 décembre 2026";

const plancherDeduction = (PER_PLAFOND.pass2025 * PER_PLAFOND.tauxPlancherPass) / 100;
const plafondDeduction =
  (PER_PLAFOND.pass2025 * PER_PLAFOND.multiplePassMaximum * PER_PLAFOND.tauxRevenusActivite) / 100;

const VERSEMENT_EXEMPLE = 5000; // versement annuel fictif de l'illustration fiscale (€)
const TMI_EXEMPLES = FISCALITE.tmiOptions.filter((t) => t > 0);

const CAPITAL_EXEMPLE = 10000; // versement unique fictif de l'illustration de frais (€)
const DUREE_EXEMPLE = 20; // durée fictive (années)
const fraisAnnuelsLigne = FRAIS_TYPES.contratInternet.gestionAnnuelle.max + ILLUSTRATIF.fraisSupportEtf;
const fraisAnnuelsReseau =
  FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max + ILLUSTRATIF.fraisSupportMaison;
const capitalFinal = (entreePct, fraisAnnuelsPct) =>
  Math.round(
    (CAPITAL_EXEMPLE *
      (1 - entreePct / 100) *
      Math.pow(1 + (ILLUSTRATIF.tauxDynamique - fraisAnnuelsPct) / 100, DUREE_EXEMPLE)) /
      100,
  ) * 100;
const capitalLigne = capitalFinal(FRAIS_TYPES.contratInternet.entree.max, fraisAnnuelsLigne);
const capitalReseau = capitalFinal(V3_PER_OUVERTURE.fraisEntreeHautePct, fraisAnnuelsReseau);

const ext = { target: "_blank", rel: "noopener noreferrer" };

export default function GuideMeilleurPer() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide d'achat</span>
          <h1>Quel est le meilleur PER en 2026 ? Le guide pour choisir son contrat</h1>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> il n'existe pas de « meilleur PER » valable pour tout
              le monde. Le bon contrat dépend de votre tranche marginale d'imposition (TMI), du
              nombre d'années qui vous séparent de la retraite et de ce que vous voulez faire de ce
              capital : le consommer ou le transmettre. Un PER se juge sur huit critères
              vérifiables, à commencer par sa nature (assurantiel ou bancaire), ses frais cumulés et
              la qualité de ses supports. Avant de comparer des contrats, il faut encore vérifier
              que le PER est la bonne enveloppe pour vous : à une TMI de{" "}
              {pct(FISCALITE.tmiOptions[1])} ou moins, une assurance-vie ou un PEA font souvent
              mieux.
            </p>
          </div>

          <p>
            Vous êtes sur le point d'ouvrir un plan d'épargne retraite (PER), ou votre banquier vient
            de vous en proposer un avant la fin de l'année. Vous savez que cet argent sera bloqué
            jusqu'à votre départ à la retraite, et vous n'avez pas envie de vous tromper de contrat
            pour vingt ans. Vous avez tapé « meilleur PER 2026 » et vous êtes tombé sur dix
            classements qui ne désignent pas le même vainqueur.
          </p>
          <p>
            C'est normal : beaucoup de ces palmarès sont financés par les contrats qu'ils classent. Nous distribuons nous-mêmes des PER, en tant que mandataire d'intermédiaire
            d'assurance : nous sommes donc juge et partie, et c'est la raison pour laquelle ce guide
            ne cite aucun nom de contrat. Il vous donne la méthode que nous appliquons en
            rendez-vous, pour que vous puissiez juger seul n'importe quelle offre : celle de votre
            banque, celle d'un courtier en ligne ou la nôtre.
          </p>
          <p>
            Le PER est un produit d'épargne de long terme créé par la loi Pacte de 2019. Les
            versements volontaires sont déductibles du revenu imposable dans la limite d'un plafond,
            l'épargne est bloquée jusqu'à la retraite sauf cas prévus par la loi, et la sortie se
            fait en capital, en rente ou en combinant les deux. Ce guide traite du PER individuel,
            celui que vous ouvrez vous-même. Il répond à cinq questions : comment choisir, quel est
            le meilleur, quelles différences entre les variantes, quelles alternatives, et comment
            souscrire. Mis à jour le {MAJ}.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#choisir">Comment choisir un PER ?</a></li>
              <li><a href="#meilleur">Quel est le meilleur PER ?</a></li>
              <li><a href="#differences">Quelle est la différence entre les PER et leurs variantes ?</a></li>
              <li><a href="#alternatives">Quelles sont les alternatives au PER ?</a></li>
              <li><a href="#offres">Quelles sont les offres du marché et comment souscrire ?</a></li>
              <li><a href="#risques">Quels sont les risques d'un PER ?</a></li>
              <li><a href="#position">Pourquoi ne publions-nous pas de classement ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#conclusion">Que retenir avant de signer ?</a></li>
            </ol>
          </div>

          <h2 id="choisir">Comment choisir un PER ?</h2>
          <p>
            On choisit un PER en trois temps, dans cet ordre : vérifier que le PER est la bonne
            enveloppe pour votre situation, choisir la famille de contrat (assurantiel ou bancaire),
            puis comparer les contrats de cette famille sur les frais, les supports et les
            conditions de sortie. La plupart des erreurs viennent d'un ordre inversé : on compare
            des frais de gestion avant de s'être demandé si le PER était utile.
          </p>

          <h3>Première étape : le PER est-il la bonne enveloppe pour vous ?</h3>
          <p>
            L'intérêt du PER tient à un mécanisme simple. Vous déduisez vos versements de votre
            revenu imposable aujourd'hui, et vous payez l'impôt à la sortie, sur le capital retiré.
            L'opération est gagnante si votre taux d'imposition à la retraite est plus faible que
            celui d'aujourd'hui. Elle est à peu près neutre s'il est identique, hors effet de
            placement de l'économie d'impôt. Elle peut être perdante s'il est plus élevé.
          </p>
          <p>
            Trois questions tranchent ce premier point. Quelle est votre TMI aujourd'hui, et quelle
            sera-t-elle probablement à la retraite ? Pouvez-vous vous passer de cet argent jusqu'à
            votre départ ? Avez-vous déjà une épargne de précaution et une épargne disponible à
            moyen terme ? Si vous répondez non aux deux dernières, le PER vient trop tôt. Notre
            page <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a> détaille cet
            arbitrage, à lire avant celle-ci si vous hésitez encore sur le principe.
          </p>
          <p>
            Pour fixer les idées, le tableau ci-dessous montre l'économie d'impôt obtenue l'année
            du versement, selon la TMI. Il s'agit d'un exemple fictif : un versement de{" "}
            {euros(VERSEMENT_EXEMPLE)}, entièrement déductible, pour un foyer dont le revenu reste
            dans la même tranche après déduction.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>TMI du foyer</th>
                  <th>Économie d'impôt l'année du versement</th>
                  <th>Effort d'épargne réel</th>
                  <th>Lecture</th>
                </tr>
              </thead>
              <tbody>
                {TMI_EXEMPLES.map((t) => (
                  <tr key={t}>
                    <td>{pct(t)}</td>
                    <td>{euros((VERSEMENT_EXEMPLE * t) / 100)}</td>
                    <td>{euros(VERSEMENT_EXEMPLE - (VERSEMENT_EXEMPLE * t) / 100)}</td>
                    <td>
                      {t <= 11
                        ? "Avantage faible, souvent repris à la sortie : comparer d'abord avec l'assurance-vie et le PEA."
                        : t === 30
                          ? "Intérêt réel si la TMI de retraite descend d'une tranche ; à chiffrer."
                          : "Intérêt marqué, à condition de préparer la fiscalité de sortie."}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Cette économie n'est pas un gain définitif : c'est un impôt différé. Les versements
            déduits seront imposés au barème à la sortie. Le plafond de déduction, lui, est
            personnel. Pour les versements de 2026, il est égal à{" "}
            {pct(PER_PLAFOND.tauxRevenusActivite)} des revenus d'activité de 2025, avec un minimum
            de {euros(plancherDeduction)} et un maximum de {euros(plafondDeduction)} pour un
            salarié. Il figure sur votre avis d'impôt. Les règles de report ont changé avec la loi
            de finances pour 2026, et les versements effectués après{" "}
            {PER_PLAFOND.ageFinDeduction} ans ne sont plus déductibles : notre guide sur le{" "}
            <a href="/guide/plafond-per-versement-avant-31-decembre-2026">plafond PER 2026</a>{" "}
            reprend le calcul ligne par ligne, utile si vous versez avant le 31 décembre.
          </p>

          <h3>Deuxième étape : PER assurantiel ou PER bancaire ?</h3>
          <p>
            C'est le critère le plus structurant, et celui que les comparateurs passent le plus
            souvent sous silence. Un PER assurantiel est un contrat d'assurance : il donne accès à
            un fonds en euros, à une rente viagère servie par l'assureur et, en cas de décès, au
            régime fiscal de l'assurance-vie. Un PER bancaire est un compte-titres associé à un
            compte espèces : il ne propose pas de fonds en euros, et son capital entre dans la
            succession au décès. Le choix dépend donc de votre besoin de sécurité sur une partie de
            l'épargne et de votre objectif de transmission, avant toute question de frais. La
            section sur les <a href="#differences">différences entre PER</a> détaille ce point.
          </p>

          <h3 id="grille">Troisième étape : les huit critères pour comparer deux contrats</h3>
          <p>
            Une fois la famille choisie, huit critères permettent de juger un contrat, le vôtre ou
            celui qu'on vous propose. Ils sont classés dans l'ordre où nous les vérifions lors d'un
            audit : du plus difficile à corriger après coup au plus facile.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Où le vérifier</th>
                  <th>Pourquoi il compte</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1. Assurantiel ou bancaire ?</td>
                  <td>Auprès de qui le contrat est ouvert (assureur ou établissement bancaire)</td>
                  <td>
                    Conditionne tout le régime successoral : un PER assurantiel ouvre droit, en cas de
                    décès avant 70 ans, à un abattement de {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire désigné (barème
                    en vigueur en {HYPOTHESES_MAJ}), le même principe qu'en assurance-vie ; un PER
                    bancaire fonctionne comme un compte-titres, sans abattement propre à l'enveloppe.
                  </td>
                </tr>
                <tr>
                  <td>2. Frais sur versements</td>
                  <td>Grille tarifaire du contrat, à négocier notamment en réseau</td>
                  <td>
                    Couramment {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)} en réseau traditionnel,
                    contre {pct(FRAIS_TYPES.contratInternet.entree.max)} le plus souvent en ligne
                    (ordres de grandeur révisés en {HYPOTHESES_MAJ}). Ils amputent chaque versement
                    avant tout placement.
                  </td>
                </tr>
                <tr>
                  <td>3. Frais de gestion annuels</td>
                  <td>Document d'informations clés (DIC) ou conditions générales</td>
                  <td>
                    De l'ordre de {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
                    {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)} sur un contrat en ligne
                    compétitif, jusqu'à {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)}{" "}
                    à {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)} en réseau
                    traditionnel (révisé en {HYPOTHESES_MAJ}). Prélevés chaque année sur tout
                    l'encours, ils pèsent lourd sur quinze ou vingt ans.
                  </td>
                </tr>
                <tr>
                  <td>4. Frais et qualité des supports</td>
                  <td>Liste des supports et tableau des frais totaux publié par le distributeur</td>
                  <td>
                    Un ETF (fonds indiciel coté) affiche des frais courants de l'ordre de{" "}
                    {pct(FRAIS_TYPES.etf.fraisCourants.min)} à {pct(FRAIS_TYPES.etf.fraisCourants.max)}{" "}
                    par an, contre {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.min)} à{" "}
                    {pct(FRAIS_TYPES.fondsActionsClassiques.fraisCourants.max)} pour un fonds actions
                    de gestion active (révisé en {HYPOTHESES_MAJ}). Un univers limité à des fonds
                    « maison » chargés ne se corrige que par un transfert.
                  </td>
                </tr>
                <tr>
                  <td>5. Gestion pilotée par défaut et liberté d'en sortir</td>
                  <td>Convention de gestion pilotée annexée au contrat</td>
                  <td>
                    Sauf choix contraire, l'épargne est investie en gestion pilotée à horizon, avec un
                    surcoût de mandat de l'ordre de {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à{" "}
                    {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)} par an (révisé en {HYPOTHESES_MAJ}).
                    La sécurisation progressive est utile ; il faut regarder son coût, sa grille et
                    la possibilité de passer en gestion libre.
                  </td>
                </tr>
                <tr>
                  <td>6. Modalités de sortie</td>
                  <td>Conditions générales, chapitre « dénouement » ou « liquidation »</td>
                  <td>
                    Capital en une fois, capital fractionné sur plusieurs années, rente viagère avec
                    ou sans réversion : la souplesse de fractionnement conditionne votre marge de
                    manœuvre fiscale au moment du déblocage.
                  </td>
                </tr>
                <tr>
                  <td>7. Clause bénéficiaire</td>
                  <td>Formulaire de clause bénéficiaire du contrat assurantiel</td>
                  <td>
                    Rédaction libre ou formule type imposée : une clause figée, jamais adaptée à
                    l'évolution de votre situation familiale, peut neutraliser une partie de l'avantage
                    successoral du premier critère.
                  </td>
                </tr>
                <tr>
                  <td>8. Solidité et service de l'établissement</td>
                  <td>Rapports de solvabilité publics, délais de traitement, outils en ligne</td>
                  <td>
                    Ne se lit sur aucune grille tarifaire, mais conditionne l'expérience réelle du
                    contrat sur plusieurs décennies : délais d'arbitrage, de transfert et de
                    liquidation.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Si votre contrat a été ouvert en agence et que vous voulez creuser les critères 2 à 5,
            notre analyse{" "}
            <a href="/guide/per-bancaire-frais-gestion-horizon">PER bancaire : frais, gestion à horizon, supports maison</a>{" "}
            les applique à ce cas précis. Et pour replacer ce choix dans la construction d'ensemble
            de votre épargne, <a href="/strategies/per">la stratégie PER</a> explique à quel moment
            et pour quels montants cette enveloppe prend sa place.
          </p>

          <h3>La liste de contrôle avant de signer</h3>
          <p>
            Demandez ces dix éléments par écrit à votre interlocuteur. Un professionnel sérieux les
            fournit sans difficulté ; une réponse vague est déjà une information.
          </p>
          <ul>
            <li>Le contrat est-il assurantiel ou bancaire, et qui est l'assureur ou le teneur de compte ?</li>
            <li>Quels sont les frais sur chaque versement, et sont-ils négociables ?</li>
            <li>Quels sont les frais de gestion annuels sur le fonds en euros et sur les unités de compte ?</li>
            <li>Quels sont les frais courants de chacun des supports proposés, rétrocessions comprises ?</li>
            <li>Le contrat donne-t-il accès à des ETF, et à quelles conditions ?</li>
            <li>Quel est le coût de la gestion pilotée, et peut-on en sortir sans frais ?</li>
            <li>Les arbitrages sont-ils facturés, et combien de temps prennent-ils ?</li>
            <li>La sortie en capital peut-elle être fractionnée, sur combien d'années et à quel rythme ?</li>
            <li>Quels sont les frais sur les rentes et les options de réversion ?</li>
            <li>Quels sont les frais et le délai de transfert vers un autre PER ?</li>
          </ul>

          <h3>Les pièges les plus fréquents</h3>
          <ul>
            <li>
              <strong>Souscrire pour l'économie d'impôt seule.</strong> Un versement de décembre
              motivé par la déduction, sur un contrat cher, coûte plus sur vingt ans que l'impôt
              économisé la première année.
            </li>
            <li>
              <strong>Comparer un seul niveau de frais.</strong> Les frais du contrat et ceux des
              supports s'additionnent. Un contrat à frais de gestion modérés rempli de fonds
              chargés coûte plus cher qu'il n'y paraît.
            </li>
            <li>
              <strong>Rester en gestion pilotée sans l'avoir choisie.</strong> C'est le mode par
              défaut. Il convient à beaucoup d'épargnants, à condition d'en connaître le profil et
              le prix. Notre comparaison{" "}
              <a href="/guide/gestion-pilotee-ou-gestion-libre">gestion pilotée ou gestion libre</a>{" "}
              aide à trancher selon le temps que vous voulez y consacrer.
            </li>
            <li>
              <strong>Oublier la sortie.</strong> Un capital important retiré en une seule fois
              peut faire monter votre revenu de deux tranches l'année du retrait.
            </li>
            <li>
              <strong>Verser plus que le plafond.</strong> L'excédent n'est pas déductible l'année
              du versement, mais il reste bloqué comme le reste.
            </li>
            <li>
              <strong>Garder la clause bénéficiaire type.</strong> « Mon conjoint, à défaut mes
              enfants » ne convient pas à toutes les familles, en particulier recomposées.
            </li>
          </ul>

          <h2 id="meilleur">Quel est le meilleur PER ?</h2>
          <p>
            Le meilleur PER est celui qui correspond à votre objectif, pas celui qui arrive en tête
            d'un palmarès. Pour un épargnant qui veut capitaliser à moindre coût et gérer seul, c'est
            en général un contrat sans frais d'entrée donnant accès à des ETF. Pour un épargnant qui
            veut transmettre ou garder une poche sécurisée, c'est un PER assurantiel doté d'un bon
            fonds en euros et d'une clause bénéficiaire libre. Pour un épargnant qui ne veut pas s'en
            occuper, c'est un contrat dont la gestion pilotée est lisible et raisonnablement
            tarifée.
          </p>

          <h3 id="nexiste-pas">Pourquoi la réponse dépend-elle de votre situation ?</h3>
          <p>
            Trois données personnelles changent le résultat. Votre TMI détermine l'ampleur de
            l'avantage fiscal à l'entrée. Votre horizon avant la retraite conditionne le niveau de
            risque que vous pouvez raisonnablement prendre sur les supports. Votre objectif,
            transmettre ce capital ou le consommer, désigne des contrats de nature différente.
          </p>
          <p>
            Un excellent PER pour transmettre, assurantiel et doté d'une clause bénéficiaire rédigée
            avec soin, n'est pas le même contrat qu'un excellent PER pour capitaliser à frais
            réduits en vue d'une consommation personnelle. Un classement unique, qui attribue une
            note globale et désigne un vainqueur, efface cette différence. Il répond à une question
            qui n'est pas la vôtre.
          </p>

          <h3>Quel type de PER pour quel profil ?</h3>
          <p>
            Le tableau suivant relie des profils types à des caractéristiques de contrat. Ce sont
            des repères généraux, pas des recommandations : deux personnes du même âge et du même
            revenu peuvent relever de lignes différentes.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Profil type</th>
                  <th>Ce qui compte le plus</th>
                  <th>Caractéristiques à rechercher</th>
                  <th>Point de vigilance</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Salarié de 35 à 45 ans, TMI de {pct(FISCALITE.tmiOptions[2])}, autonome</td>
                  <td>Les frais cumulés sur vingt ans et plus</td>
                  <td>Pas de frais sur versement, ETF accessibles, gestion libre possible</td>
                  <td>Le blocage : un projet immobilier ou une épargne de précaution passent avant</td>
                </tr>
                <tr>
                  <td>Cadre de 50 à 58 ans, TMI de {pct(FISCALITE.tmiOptions[3])} ou plus</td>
                  <td>La déduction et la préparation de la sortie</td>
                  <td>Fonds en euros ou supports prudents, sortie en capital fractionnable</td>
                  <td>L'horizon court : limiter la part exposée aux marchés d'actions</td>
                </tr>
                <tr>
                  <td>Indépendant ou profession libérale aux revenus irréguliers</td>
                  <td>La souplesse des versements et le plafond propre aux non-salariés</td>
                  <td>Versements libres, pas d'engagement annuel, frais d'entrée nuls ou négociés</td>
                  <td>Ne pas confondre avec un ancien contrat Madelin à cotisation minimale</td>
                </tr>
                <tr>
                  <td>Épargnant de 60 ans et plus qui pense à ses héritiers</td>
                  <td>Le régime successoral</td>
                  <td>PER assurantiel, clause bénéficiaire à rédaction libre</td>
                  <td>Comparer avec l'assurance-vie, souvent plus simple à cet âge</td>
                </tr>
                <tr>
                  <td>Épargnant qui ne veut pas suivre ses placements</td>
                  <td>La qualité de la gestion pilotée</td>
                  <td>Grille de désensibilisation publiée, frais de mandat modérés, supports peu chargés</td>
                  <td>Vérifier ce que contient réellement le profil « équilibré »</td>
                </tr>
                <tr>
                  <td>Foyer à TMI de {pct(FISCALITE.tmiOptions[1])} ou non imposable</td>
                  <td>La disponibilité de l'épargne</td>
                  <td>Le plus souvent, une autre enveloppe que le PER</td>
                  <td>Une déduction faible ne compense pas vingt ans de blocage</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Les plafonds et les règles de versement diffèrent selon le statut. Les espaces dédiés
            aux <a href="/salaries">salariés</a>, aux <a href="/independants">indépendants</a> et
            aux <a href="/professions-liberales">professions libérales</a> les détaillent, avec les
            dispositifs propres à chaque régime.
          </p>

          <h3>Sur quels critères classer deux contrats comparables ?</h3>
          <p>
            Si vous hésitez entre deux PER de la même famille, classez-les ainsi. D'abord le coût
            total annuel, c'est-à-dire les frais de gestion du contrat ajoutés aux frais courants
            des supports que vous utiliserez réellement. Ensuite la qualité de l'univers
            d'investissement : présence d'ETF, d'un fonds en euros sans contrainte excessive, de
            supports immobiliers si vous en voulez. Puis la souplesse de sortie. Enfin le service.
            Les frais sur versement viennent en dernier s'ils sont nuls ou négociables, en premier
            s'ils ne le sont pas.
          </p>
          <p>
            Un contrat plus cher peut rester un bon choix s'il finance un service que vous utilisez :
            un accompagnement, un suivi de la clause bénéficiaire, une préparation de la sortie.
            L'inverse est vrai aussi : un contrat sans frais d'entrée n'a pas d'intérêt si vous n'y
            trouvez que des supports chargés. Pour l'analyse chiffrée de chaque étage de frais, voir{" "}
            <a href="/guide/combien-coute-un-per">combien coûte un PER</a>, qui décompose le
            cumul sur la durée.
          </p>

          <h3 id="fabrication">Comment sont fabriqués les classements « meilleur PER » ?</h3>
          <p>
            Un classement gratuit, accessible en deux clics, se finance rarement tout seul. Le
            modèle le plus répandu est le lien d'affiliation : le site qui publie le palmarès touche
            une commission lorsque vous souscrivez par son intermédiaire. Cela peut coexister avec
            un travail sérieux, mais cela oriente le résultat vers les contrats qui rémunèrent le
            site.
          </p>
          <p>
            Un deuxième mécanisme est le partenariat commercial direct : mise en avant
            contractuelle, encart sponsorisé présenté comme un article, place garantie dans les
            trois premiers. Un troisième biais tient à la méthode : beaucoup de classements
            réduisent la comparaison aux frais affichés, en ignorant la qualité des supports, la
            rigidité de la gestion pilotée ou le régime successoral. Deux PER peuvent afficher les
            mêmes frais de gestion et donner des résultats très différents.
          </p>
          <p>
            Nous ne visons personne : ce fonctionnement est général. Il justifie une règle de
            lecture simple. Avant de vous fier à un classement, demandez comment il est financé et
            sur quels critères il est construit. La même question vaut pour nous. Notre page{" "}
            <a href="/guide/avis-per-retraite-ce-que-disent-les-chiffres">avis sur le PER : ce que disent les chiffres</a>{" "}
            examine le produit lui-même, sans nom de contrat, pour qui veut un jugement d'ensemble
            avant de comparer des offres.
          </p>

          <h2 id="differences">Quelle est la différence entre un PER assurantiel, un PER bancaire et les autres plans de retraite ?</h2>
          <p>
            Le mot « PER » recouvre plusieurs produits. Le PER individuel existe en deux versions,
            assurantielle et bancaire. Les PER d'entreprise, collectif ou obligatoire, sont mis en
            place par l'employeur. Les anciens contrats (PERP, Madelin, PERCO, article 83) ne sont
            plus commercialisés depuis octobre 2020, mais beaucoup d'épargnants en détiennent
            encore. Tous ne se comparent pas sur les mêmes critères.
          </p>

          <h3>PER assurantiel ou PER bancaire : que change la nature du contrat ?</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Point de comparaison</th>
                  <th>PER assurantiel</th>
                  <th>PER bancaire (compte-titres)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Nature juridique</td>
                  <td>Contrat d'assurance de groupe, souscrit par une association d'épargnants</td>
                  <td>Compte-titres associé à un compte espèces</td>
                </tr>
                <tr>
                  <td>Fonds en euros</td>
                  <td>Oui, selon les contrats, parfois avec une part minimale en unités de compte</td>
                  <td>Non ; la poche prudente passe par des fonds monétaires ou obligataires</td>
                </tr>
                <tr>
                  <td>Supports</td>
                  <td>Unités de compte référencées par l'assureur : fonds, ETF, immobilier</td>
                  <td>Fonds, ETF et parfois titres en direct, selon l'établissement</td>
                </tr>
                <tr>
                  <td>Sortie en rente</td>
                  <td>Servie par l'assureur du contrat</td>
                  <td>Suppose un transfert vers un assureur au moment de la liquidation</td>
                </tr>
                <tr>
                  <td>Décès avant la liquidation</td>
                  <td>
                    Capital versé aux bénéficiaires désignés, hors succession, avec la fiscalité de
                    l'assurance-vie : abattement de{" "}
                    {euros(TRANSMISSION.abattementSuccessionAvParBeneficiaire)} par bénéficiaire si
                    le décès survient avant 70 ans, abattement global de{" "}
                    {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} après
                  </td>
                  <td>Capital intégré à la succession, soumis aux droits selon le lien de parenté</td>
                </tr>
                <tr>
                  <td>Garantie en cas de défaillance</td>
                  <td>
                    Fonds de garantie des assurances de personnes, jusqu'à{" "}
                    {euros(GARANTIES.fgapPlafondParAssureParAssureur)} par assuré et par assureur
                  </td>
                  <td>Garantie des titres et garantie des espèces du fonds de garantie des dépôts</td>
                </tr>
                <tr>
                  <td>Délai de renonciation</td>
                  <td>{V3_PER_OUVERTURE.renonciationJoursMax} jours calendaires</td>
                  <td>
                    Pas de délai général ; {V3_PER_OUVERTURE.renonciationJoursMin} jours en cas de
                    démarchage ou de vente à distance, à vérifier au contrat
                  </td>
                </tr>
                <tr>
                  <td>À qui il rend le plus service</td>
                  <td>Épargnant qui veut une poche garantie, une rente ou une transmission organisée</td>
                  <td>Épargnant autonome, investi en fonds et ETF, sans objectif successoral particulier</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Une précision sur le décès après 70 ans : dans un PER assurantiel, l'abattement de{" "}
            {euros(TRANSMISSION.abattementSuccessionAvApres70Collectif)} est commun à l'ensemble
            des contrats d'assurance-vie et de PER du défunt, et les droits portent sur la totalité
            du capital, gains compris. C'est moins favorable que l'assurance-vie, où seules les
            primes versées après 70 ans sont taxées. Le conjoint ou le partenaire de Pacs reste
            exonéré dans tous les cas. Sur la protection en cas de défaillance de l'assureur, notre
            page sur la{" "}
            <a href="/guide/garantie-assurance-vie-fgap-faillite-assureur">garantie FGAP</a>{" "}
            explique ce que couvre réellement ce plafond.
          </p>

          <h3>PER individuel, PER d'entreprise, PERP et Madelin : quelles différences ?</h3>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Produit</th>
                  <th>Qui l'ouvre ?</th>
                  <th>Qui verse ?</th>
                  <th>Sortie</th>
                  <th>Ce qu'il faut savoir</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PER individuel</td>
                  <td>Vous, auprès de l'établissement de votre choix</td>
                  <td>Vous (versements volontaires)</td>
                  <td>Capital, rente ou les deux</td>
                  <td>Seul PER dont vous choisissez le contrat ; peut recevoir les transferts des autres</td>
                </tr>
                <tr>
                  <td>PER d'entreprise collectif</td>
                  <td>L'employeur, pour tous les salariés</td>
                  <td>Vous, et l'employeur par l'abondement, l'intéressement, la participation</td>
                  <td>Capital, rente ou les deux</td>
                  <td>L'abondement est un complément de rémunération qu'aucun PER individuel n'offre</td>
                </tr>
                <tr>
                  <td>PER d'entreprise obligatoire</td>
                  <td>L'employeur, pour tout ou partie des salariés</td>
                  <td>L'employeur et le salarié (cotisations obligatoires)</td>
                  <td>Rente pour les cotisations obligatoires</td>
                  <td>Les versements obligatoires ne peuvent pas servir à l'achat de la résidence principale</td>
                </tr>
                <tr>
                  <td>PERP (ancien)</td>
                  <td>Fermé à la souscription</td>
                  <td>Versements encore possibles sur les contrats existants</td>
                  <td>Rente, avec capital limité à 20 %</td>
                  <td>Transférable vers un PER individuel pour retrouver la sortie en capital</td>
                </tr>
                <tr>
                  <td>Madelin (ancien)</td>
                  <td>Fermé à la souscription</td>
                  <td>Cotisations annuelles, souvent avec un minimum contractuel</td>
                  <td>Rente</td>
                  <td>Vérifier avant transfert le taux garanti ou la table de mortalité garantie, parfois avantageux</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Si votre entreprise propose un PER collectif avec abondement, il passe en général avant
            le PER individuel, au moins jusqu'au plafond d'abondement. Notre comparaison{" "}
            <a href="/guide/per-entreprise-ou-per-individuel">PER d'entreprise ou PER individuel</a>{" "}
            chiffre cet ordre de priorité. Les travailleurs non salariés qui détiennent un ancien
            contrat trouveront dans{" "}
            <a href="/guide/retraite-independants-per-ou-madelin">PER ou Madelin</a> les points à
            contrôler avant de transférer.
          </p>

          <h3>PER ou assurance-vie : en quoi sont-ils différents ?</h3>
          <p>
            Le PER offre un avantage fiscal à l'entrée et bloque l'épargne. L'assurance-vie n'offre
            aucune déduction, mais elle reste disponible à tout moment et bénéficie d'une fiscalité
            allégée sur les gains après huit ans. Les deux se complètent plus qu'ils ne
            s'opposent : le PER pour la fraction de l'épargne que vous êtes certain de ne pas
            toucher avant la retraite, l'assurance-vie pour le reste. Notre comparaison{" "}
            <a href="/guide/per-ou-assurance-vie-selon-age-et-tmi">PER ou assurance-vie selon l'âge et la TMI</a>{" "}
            donne les repères par tranche d'imposition.
          </p>

          <h2 id="alternatives">Quelles sont les alternatives au PER, et dans quels cas vaut-il mieux s'en passer ?</h2>
          <p>
            Le PER n'est pas la seule façon de préparer sa retraite, et pour une part des épargnants
            ce n'est pas la meilleure. Les principales alternatives sont l'assurance-vie, le plan
            d'épargne en actions (PEA), le PER d'entreprise, l'immobilier et le rachat de
            trimestres. Chacune répond à un besoin différent.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Alternative</th>
                  <th>Avantages</th>
                  <th>Limites</th>
                  <th>À préférer au PER quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Assurance-vie</td>
                  <td>
                    Épargne disponible, fonds en euros, abattement annuel sur les gains après huit
                    ans, transmission hors succession, prélèvements sociaux à{" "}
                    {pct(FISCALITE.prelevementsSociaux.assuranceVie)}
                  </td>
                  <td>Aucune déduction à l'entrée ; frais variables selon les contrats</td>
                  <td>votre TMI est faible, ou vous pouvez avoir besoin de l'argent avant la retraite</td>
                </tr>
                <tr>
                  <td>PEA</td>
                  <td>
                    Gains exonérés d'impôt sur le revenu après {FISCALITE.peaExonerationIRApres} ans,
                    frais réduits en ligne, ETF accessibles
                  </td>
                  <td>Actions européennes pour l'essentiel, plafond de versements, pas de fonds garanti</td>
                  <td>vous avez un horizon long, une TMI modeste et vous acceptez le risque actions</td>
                </tr>
                <tr>
                  <td>PER d'entreprise collectif</td>
                  <td>Abondement de l'employeur, frais de tenue de compte pris en charge</td>
                  <td>Choix de supports restreint ; dépend de votre employeur</td>
                  <td>votre entreprise abonde vos versements</td>
                </tr>
                <tr>
                  <td>Immobilier locatif ou SCPI</td>
                  <td>Revenus réguliers, recours possible au crédit</td>
                  <td>Fiscalité des loyers, gestion, liquidité faible, risque de perte en capital</td>
                  <td>vous cherchez des revenus complémentaires et acceptez un actif peu liquide</td>
                </tr>
                <tr>
                  <td>Rachat de trimestres</td>
                  <td>Augmente la pension elle-même, coût déductible du revenu</td>
                  <td>Coût élevé, irréversible, intérêt dépendant de l'âge de départ et des réformes</td>
                  <td>il vous manque quelques trimestres pour éviter une décote</td>
                </tr>
                <tr>
                  <td>Compte-titres ordinaire</td>
                  <td>Aucune contrainte de supports ni de plafond, disponible</td>
                  <td>Aucun avantage fiscal : revenus et plus-values imposés à mesure qu'ils sont perçus ou réalisés</td>
                  <td>vos autres enveloppes sont pleines</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Chaque ligne a sa comparaison détaillée sur ce site :{" "}
            <a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a> pour
            l'arbitrage entre exonération à la sortie et déduction à l'entrée,{" "}
            <a href="/guide/per-ou-immobilier-locatif">PER ou immobilier locatif</a> si vous
            hésitez à emprunter plutôt qu'à épargner, et{" "}
            <a href="/guide/rachat-de-trimestres-ou-per-que-choisir">rachat de trimestres ou PER</a>{" "}
            si votre carrière est incomplète.
          </p>

          <h3>Dans quels cas vaut-il mieux ne pas ouvrir de PER ?</h3>
          <ul>
            <li>
              <strong>Vous n'êtes pas ou peu imposé.</strong> À une TMI nulle ou de{" "}
              {pct(FISCALITE.tmiOptions[1])}, la déduction est faible et le blocage reste entier.
            </li>
            <li>
              <strong>Vous n'avez pas d'épargne de précaution.</strong> Un PER ne se débloque pas
              pour remplacer une voiture ou traverser quelques mois difficiles.
            </li>
            <li>
              <strong>Vous prévoyez d'être plus imposé à la retraite qu'aujourd'hui.</strong> C'est
              le cas de certains débuts de carrière ou d'années de faibles revenus.
            </li>
            <li>
              <strong>Vous avez un projet à moyen terme autre que la résidence principale.</strong>{" "}
              Travaux, études des enfants, création d'entreprise : aucun n'ouvre droit au déblocage.
            </li>
            <li>
              <strong>Vous avez plus de {PER_PLAFOND.ageFinDeduction} ans.</strong> Les versements
              ne sont plus déductibles depuis 2026 ; l'assurance-vie est alors plus adaptée.
            </li>
            <li>
              <strong>Votre objectif principal est la transmission.</strong> L'assurance-vie fait
              en général mieux, plus simplement.
            </li>
          </ul>
          <p>
            Si vous vous reconnaissez dans l'une de ces situations, notre guide{" "}
            <a href="/guide/completer-sa-retraite-sans-per">compléter sa retraite sans PER</a>{" "}
            décrit les combinaisons d'enveloppes qui font le même travail sans blocage.
          </p>

          <h2 id="offres">Quelles sont les offres de PER du marché, combien coûtent-elles et comment souscrire ?</h2>
          <p>
            Le marché du PER individuel se répartit entre cinq types d'acteurs : les banques de
            réseau, les assureurs et mutuelles, les courtiers et banques en ligne, les sociétés de
            gestion qui vendent en direct, et les conseillers en gestion de patrimoine. Les contrats
            ne sont pas les mêmes d'un circuit à l'autre, et les frais non plus.
          </p>

          <h3>Qui distribue des PER, et à quel prix ?</h3>
          <p>
            Les fourchettes ci-dessous sont des ordres de grandeur de marché, révisés en{" "}
            {HYPOTHESES_MAJ}. Elles ne décrivent aucun contrat en particulier et doivent être
            vérifiées sur la grille tarifaire de chaque offre.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type d'acteur</th>
                  <th>Frais sur versement</th>
                  <th>Frais de gestion annuels</th>
                  <th>Supports habituels</th>
                  <th>Ce que vous achetez</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Banque de réseau, assureur traditionnel</td>
                  <td>
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.entree.max)}, négociables
                  </td>
                  <td>
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.gestionAnnuelle.max)}
                  </td>
                  <td>
                    Fonds de la maison, frais courants de{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.min)} à{" "}
                    {pct(FRAIS_TYPES.contratBancaireTraditionnel.fraisSupports.max)}
                  </td>
                  <td>La proximité de l'agence et un interlocuteur connu</td>
                </tr>
                <tr>
                  <td>Courtier ou banque en ligne</td>
                  <td>{pct(FRAIS_TYPES.contratInternet.entree.max)} le plus souvent</td>
                  <td>
                    {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.min)} à{" "}
                    {pct(FRAIS_TYPES.contratInternet.gestionAnnuelle.max)}
                  </td>
                  <td>
                    Large gamme, ETF à {pct(FRAIS_TYPES.contratInternet.fraisSupports.min)} -{" "}
                    {pct(FRAIS_TYPES.contratInternet.fraisSupports.max)}
                  </td>
                  <td>Un prix bas et de l'autonomie ; peu ou pas de conseil personnalisé</td>
                </tr>
                <tr>
                  <td>Gestion pilotée en ligne</td>
                  <td>{pct(FRAIS_TYPES.contratInternet.entree.max)} le plus souvent</td>
                  <td>
                    Frais du contrat, plus un mandat de{" "}
                    {pct(FRAIS_TYPES.gestionPiloteeSurcout.min)} à{" "}
                    {pct(FRAIS_TYPES.gestionPiloteeSurcout.max)}
                  </td>
                  <td>Portefeuilles d'ETF ou de fonds, selon le gérant</td>
                  <td>Une délégation complète de l'allocation</td>
                </tr>
                <tr>
                  <td>Conseiller en gestion de patrimoine, courtier, mandataire</td>
                  <td>Variables, souvent négociables</td>
                  <td>Proches de ceux des assureurs partenaires</td>
                  <td>Architecture ouverte : fonds de plusieurs sociétés, ETF selon les contrats</td>
                  <td>Une étude de votre situation et un suivi, rémunérés par des commissions ou des honoraires</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Depuis 2022, les distributeurs doivent publier un tableau normalisé des frais de chaque
            contrat, support par support, avec le total des frais du contrat et du fonds. C'est le
            document à demander en priorité : il rend les offres comparables entre elles. Quant à la
            rémunération de l'intermédiaire, elle doit vous être communiquée avant la souscription.
            Notre page{" "}
            <a href="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine">combien coûte un conseiller en gestion de patrimoine</a>{" "}
            explique les modes de rémunération et les questions à poser.
          </p>

          <h3>Que représentent ces écarts de frais sur vingt ans ?</h3>
          <p>
            L'exemple qui suit est fictif. Il suppose un versement unique de{" "}
            {euros(CAPITAL_EXEMPLE)}, conservé {DUREE_EXEMPLE} ans, et un rendement brut constant
            de {pct(ILLUSTRATIF.tauxDynamique)} par an avant frais, identique dans les deux cas.
            Ce taux est une hypothèse de calcul, choisie pour isoler l'effet des frais : aucun
            rendement n'est garanti sur des unités de compte, et une performance réelle varie
            d'une année à l'autre. Les frais annuels sont simplement soustraits du rendement.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Hypothèse fictive</th>
                  <th>Frais sur versement</th>
                  <th>Frais annuels cumulés (contrat + support)</th>
                  <th>Capital théorique après {DUREE_EXEMPLE} ans, avant fiscalité</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Contrat à frais réduits investi en ETF</td>
                  <td>{pct(FRAIS_TYPES.contratInternet.entree.max)}</td>
                  <td>{pct(Math.round(fraisAnnuelsLigne * 10) / 10)}</td>
                  <td>environ {euros(capitalLigne)}</td>
                </tr>
                <tr>
                  <td>Contrat de réseau investi en fonds chargés</td>
                  <td>{pct(V3_PER_OUVERTURE.fraisEntreeHautePct)}</td>
                  <td>{pct(Math.round(fraisAnnuelsReseau * 10) / 10)}</td>
                  <td>environ {euros(capitalReseau)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'écart, de l'ordre de {euros(capitalLigne - capitalReseau)} dans cet exemple, ne dit
            pas qu'un contrat est meilleur que l'autre : il dit ce que le service rendu doit valoir
            pour justifier son prix. Un accompagnement qui vous évite une erreur de fiscalité à la
            sortie ou une clause bénéficiaire mal rédigée peut le valoir. Un guichet que vous ne
            sollicitez jamais ne le vaut pas.
          </p>

          <h3>Quelles sont les étapes pour ouvrir un PER ?</h3>
          <ol>
            <li>
              <strong>Chiffrer votre plafond et votre TMI.</strong> Le plafond figure sur votre
              dernier avis d'impôt, rubrique « plafond épargne retraite ».
            </li>
            <li>
              <strong>Choisir la famille de contrat</strong>, assurantielle ou bancaire, selon vos
              objectifs.
            </li>
            <li>
              <strong>Comparer deux ou trois offres</strong> à l'aide de la liste de contrôle et du
              tableau normalisé des frais.
            </li>
            <li>
              <strong>Répondre au questionnaire de connaissance client.</strong> Il porte sur votre
              situation, votre expérience et votre tolérance au risque. Le professionnel doit en
              tirer un conseil écrit adapté.
            </li>
            <li>
              <strong>Choisir le mode de gestion et les supports</strong>, puis l'option fiscale :
              versements déductibles, ou renonciation à la déduction, choix irrévocable pour
              chaque versement.
            </li>
            <li>
              <strong>Rédiger la clause bénéficiaire</strong> si le contrat est assurantiel.
            </li>
            <li>
              <strong>Signer et effectuer le premier versement</strong>, puis conserver les
              conditions générales, le certificat d'adhésion et l'attestation fiscale annuelle.
            </li>
          </ol>
          <p>
            Les pièces demandées sont en général une pièce d'identité en cours de validité, un
            justificatif de domicile de moins de trois mois, un relevé d'identité bancaire à votre
            nom et, selon les montants, un justificatif de l'origine des fonds. Le dernier avis
            d'impôt n'est pas toujours exigé, mais il est utile pour vérifier le plafond.
          </p>
          <p>
            En ligne, l'ouverture prend de quelques jours à deux ou trois semaines entre la
            signature et l'investissement effectif. Pour un versement à déduire des revenus de
            l'année, n'attendez pas les derniers jours de décembre : c'est la date d'encaissement
            par l'établissement qui compte, et chacun fixe sa propre date limite. Notre guide{" "}
            <a href="/guide/ouvrir-un-per-etapes-documents-delais">ouvrir un PER : étapes, documents, délais</a>{" "}
            suit la démarche pas à pas avec un exemple.
          </p>

          <h3>Peut-on revenir sur sa décision après avoir signé ?</h3>
          <p>
            Oui, dans un délai limité. Pour un PER assurantiel, vous disposez de{" "}
            {V3_PER_OUVERTURE.renonciationJoursMax} jours calendaires à compter du moment où vous
            êtes informé de la conclusion du contrat pour y renoncer, par lettre recommandée ou
            envoi recommandé électronique. L'assureur restitue alors l'intégralité des sommes
            versées. Pour un PER bancaire, il n'existe pas de délai général ; un délai de{" "}
            {V3_PER_OUVERTURE.renonciationJoursMin} jours s'applique en cas de démarchage ou de
            vente à distance. Vérifiez ce point dans les documents remis.
          </p>
          <p>
            Passé ce délai, vous n'êtes pas prisonnier du contrat. Le transfert vers un autre PER
            est un droit. Les frais sont plafonnés à {pct(V3_PER_TRANSFERT.fraisMaxPctAvantAnnees)}{" "}
            de l'épargne pendant les {V3_PER_TRANSFERT.anneesFraisNuls} premières années, nuls
            ensuite, et l'établissement dispose de {V3_PER_TRANSFERT.delaiLegalMois} mois pour
            l'exécuter une fois le dossier complet. La marche à suivre est décrite dans{" "}
            <a href="/guide/transferer-son-per-frais-demarche">transférer son PER</a>.
          </p>

          <h3>Où demander un avis avant de souscrire ?</h3>
          <p>
            Trois sources sont utiles et ne se remplacent pas. Les fiches officielles, d'abord :
            la page{" "}
            <a href="https://www.service-public.gouv.fr/particuliers/vosdroits/F34982" {...ext}>PER individuel de service-public.gouv.fr</a>{" "}
            et l'espace épargnants de l'<a href="https://www.amf-france.org/fr/espace-epargnants" {...ext}>Autorité des marchés financiers</a>{" "}
            rappellent les règles sans rien vendre. Le registre de l'<a href="https://www.orias.fr" {...ext}>ORIAS</a>,
            ensuite, permet de vérifier en une minute que l'intermédiaire qui vous conseille est
            bien immatriculé, et à quel titre. Un professionnel, enfin, pour confronter le contrat
            à votre situation.
          </p>
          <p>
            C'est l'objet de notre <a href="/bilan-retraite">bilan retraite</a>, un premier
            échange gratuit de quinze minutes. Nous reprenons votre PER actuel, ou le projet qu'on
            vous soumet, critère par critère. Si le PER n'est pas adapté à votre cas, nous vous le
            disons. EXP Capital est mandataire d'intermédiaire d'assurance, immatriculé à l'ORIAS
            sous le n° 25005915 ; notre méthode et notre cadre d'exercice sont décrits sur la page{" "}
            <a href="/comment-nous-travaillons">comment nous travaillons</a>. Vous pouvez aussi nous
            écrire depuis la page <a href="/contact">contact</a>.
          </p>

          <h2 id="risques">Quels sont les risques d'un PER ?</h2>
          <p>
            Un PER comporte cinq risques, qu'aucun contrat ne supprime. Les connaître avant de
            signer évite la plupart des déceptions.
          </p>
          <ul>
            <li>
              <strong>Le risque de perte en capital.</strong> Les unités de compte ne sont pas
              garanties : leur valeur peut baisser, y compris l'année de votre départ. Seul le
              fonds en euros d'un PER assurantiel bénéficie d'une garantie de l'assureur, pour un
              rendement modeste.
            </li>
            <li>
              <strong>Le blocage.</strong> L'épargne n'est disponible qu'à la retraite. Les cas de
              sortie anticipée sont limités : achat de la résidence principale, invalidité, décès du conjoint ou du partenaire de Pacs, affection grave d'un enfant à charge, surendettement, fin des droits au chômage,
              liquidation judiciaire. Le détail figure dans notre guide sur le{" "}
              <a href="/guide/deblocage-anticipe-per">déblocage anticipé du PER</a>.
            </li>
            <li>
              <strong>Le risque fiscal à la sortie.</strong> Le capital issu de versements déduits
              est imposé au barème, et les gains supportent le prélèvement forfaitaire de{" "}
              {pct(FISCALITE.pfuIR)} ainsi que {pct(FISCALITE.prelevementsSociaux.per)} de
              prélèvements sociaux depuis 2026. Une sortie mal préparée peut reprendre l'avantage
              obtenu à l'entrée. Voir{" "}
              <a href="/guide/fiscalite-sortie-per">la fiscalité de sortie du PER</a> pour les
              calculs en capital et en rente.
            </li>
            <li>
              <strong>Le risque réglementaire.</strong> Les règles ont changé plusieurs fois depuis
              2019 : âge limite de déduction, durée de report des plafonds, taux des prélèvements
              sociaux. Rien ne garantit que la fiscalité de sortie dans vingt ans sera celle
              d'aujourd'hui.
            </li>
            <li>
              <strong>Le risque de frais.</strong> C'est le seul que vous maîtrisez entièrement, au
              moment du choix du contrat puis à chaque arbitrage.
            </li>
          </ul>

          <div className="note">
            <p>
              Un repère valable pour tous les PER : les prélèvements sociaux s'élèvent à{" "}
              {pct(FISCALITE.prelevementsSociaux.per)} sur les gains d'un PER depuis la loi de
              financement de la sécurité sociale pour 2026 (barème en vigueur en {HYPOTHESES_MAJ}).
              Ce taux s'applique à une sortie en capital quel que soit le contrat choisi. Il ne
              départage donc pas deux PER, mais il entre dans toute comparaison avec
              l'assurance-vie, restée à {pct(FISCALITE.prelevementsSociaux.assuranceVie)}.
            </p>
          </div>

          <h2 id="position">Pourquoi ne publions-nous pas de classement des meilleurs PER ?</h2>
          <p>
            Nous ne publions pas de palmarès, pour deux raisons. La première est de méthode : un
            classement générique répond à une question que vous ne posez pas. La vôtre porte sur le
            contrat adapté à votre TMI, à votre horizon et à votre objectif, pas sur une note
            moyenne valable pour tout le monde.
          </p>
          <p>
            La seconde tient à notre métier, qui est réglementé. Recommander un contrat précis à
            une personne précise suppose d'avoir analysé sa situation patrimoniale et fiscale. Un
            article lu par des milliers de personnes dont nous ignorons l'âge, les revenus et le
            patrimoine ne peut pas le faire. S'y ajoute notre position de distributeur : un
            classement signé par quelqu'un qui vend des PER ne vaudrait pas mieux que ceux que nous
            critiquons.
          </p>
          <p>
            Nous préférons donc vous donner la grille et l'appliquer avec vous. Lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite</a>, nous reprenons votre contrat existant, ou
            celui qu'on vous propose, point par point, et nous le confrontons à votre situation
            réelle. Le <a href="/simulateur-retraite">simulateur retraite</a> donne, avant cela, un
            premier ordre de grandeur de l'effort d'épargne à prévoir.
          </p>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Quel est le meilleur PER en 2026 ?</h3>
          <p>
            Aucun contrat n'est le meilleur pour tous. Pour capitaliser à moindre coût, cherchez un
            PER sans frais sur versement donnant accès à des ETF. Pour transmettre ou garder une
            poche garantie, un PER assurantiel avec fonds en euros et clause bénéficiaire libre.
            Dans tous les cas, comparez le total des frais du contrat et des supports, pas un seul
            chiffre.
          </p>
          <h3>Combien faut-il verser au minimum sur un PER ?</h3>
          <p>
            Le minimum dépend du contrat : de quelques dizaines d'euros par mois en versements
            programmés à plusieurs centaines d'euros à l'ouverture. Aucun versement annuel n'est
            obligatoire sur un PER individuel. Vous pouvez suspendre vos versements une année de
            revenus plus faibles.
          </p>
          <h3>Peut-on avoir plusieurs PER ?</h3>
          <p>
            Oui, sans limite de nombre. Le plafond de déduction, lui, est global : il s'apprécie sur
            l'ensemble de vos versements de l'année, tous contrats confondus. Détenir deux PER peut
            avoir un sens, par exemple un PER assurantiel pour le fonds en euros et un PER
            d'entreprise pour l'abondement.
          </p>
          <h3>Peut-on changer de PER si le contrat déçoit ?</h3>
          <p>
            Oui. Le transfert vers un autre PER est possible à tout moment avant la liquidation.
            Les frais sont plafonnés à {pct(V3_PER_TRANSFERT.fraisMaxPctAvantAnnees)} de l'épargne
            pendant les {V3_PER_TRANSFERT.anneesFraisNuls} premières années et nuls ensuite, sous
            réserve des conditions de votre contrat. Le transfert n'entraîne aucune imposition. Il
            ne rembourse pas, en revanche, les frais déjà supportés.
          </p>
          <h3>Un PER en ligne est-il aussi sûr qu'un PER ouvert en agence ?</h3>
          <p>
            La sécurité ne dépend pas du canal de vente, mais de l'assureur ou du teneur de compte
            qui porte le contrat. Un PER vendu en ligne est souvent assuré par une grande
            compagnie. Les mêmes garanties légales s'appliquent. Ce qui change, c'est le niveau de
            conseil et d'accompagnement.
          </p>
          <h3>Faut-il préférer la sortie en capital ou en rente ?</h3>
          <p>
            Vous n'avez pas à le décider à l'ouverture : le choix se fait à la liquidation, et il
            peut être mixte. Le capital donne de la souplesse et se transmet ; la rente protège
            contre le risque de vivre plus longtemps que son épargne. Vérifiez seulement, avant de
            signer, que le contrat permet un capital fractionné. La démarche est expliquée dans{" "}
            <a href="/guide/liquider-son-per-a-la-retraite-demarche">liquider son PER à la retraite</a>.
          </p>
          <h3>Que devient le PER en cas de décès avant la retraite ?</h3>
          <p>
            Le plan est clôturé. Dans un PER assurantiel, le capital est versé aux bénéficiaires
            désignés selon la fiscalité de l'assurance-vie, qui dépend de l'âge du titulaire au
            décès. Dans un PER bancaire, il rejoint la succession. Le conjoint ou le partenaire de
            Pacs est exonéré de droits dans les deux cas.
          </p>
          <h3>Un PER individuel et un PER d'entreprise se jugent-ils avec la même grille ?</h3>
          <p>
            Dans l'ensemble, oui. La différence tient à la marge de choix : le PER d'entreprise est
            négocié par l'employeur, avec un nombre restreint de supports, alors que le PER
            individuel s'ouvre auprès de l'établissement de votre choix. S'ajoute, côté
            entreprise, l'abondement, qui n'a pas d'équivalent.
          </p>
          <h3>Un PER avec des frais de gestion plus élevés peut-il rester un bon choix ?</h3>
          <p>
            Oui, si ce qu'il finance en contrepartie (accompagnement, univers de supports plus
            large, options de sortie plus souples) vous apporte davantage que ce qu'il coûte.
            C'est pour éviter de réduire la décision au seul niveau de frais que la grille comporte
            huit critères.
          </p>
          <h3>Existe-t-il des labels qui garantissent la qualité d'un PER ?</h3>
          <p>
            Des labels et des prix professionnels attestent du respect de certains critères, comme
            la transparence des frais. Aucun ne garantit une performance ni ne remplace l'examen du
            contrat au regard de votre situation. Un label est un indice, pas une conclusion.
          </p>
          <h3>Faut-il se méfier d'un PER qui ne propose que quelques supports ?</h3>
          <p>
            Un catalogue restreint n'est pas disqualifiant si les supports proposés sont de qualité
            et à frais raisonnables. Il mérite toutefois un examen : il limite la diversification
            et signale parfois un univers dominé par des fonds « maison » chargés. Sur ce sujet,{" "}
            <a href="/guide/etf-ou-fonds-actifs">ETF ou fonds de gestion active</a> compare les
            deux approches sans caricature.
          </p>

          <h2 id="conclusion">Que retenir avant de choisir votre PER ?</h2>
          <p>
            Le meilleur PER n'est pas un nom de contrat. C'est celui dont la nature correspond à
            votre objectif, dont les frais cumulés restent proportionnés au service rendu, et dont
            la sortie vous laisse le choix. Trois vérifications suffisent à écarter la plupart des
            mauvais contrats : assurantiel ou bancaire, total des frais du contrat et des supports,
            possibilité de fractionner le capital.
          </p>
          <p>
            Ne pas faire ce travail a un coût. Un point de frais annuels en trop pendant vingt ans
            représente plusieurs milliers d'euros sur un capital modeste, et un PER ouvert à la
            hâte en décembre se garde souvent par inertie jusqu'à la retraite. À l'inverse, renoncer
            au PER par méfiance quand on est imposé à {pct(FISCALITE.tmiOptions[2])} ou plus revient
            à laisser passer une déduction qui ne se rattrape que partiellement.
          </p>
          <p>
            La suite logique dépend d'où vous en êtes. Si vous hésitez encore sur le principe,
            lisez <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a>. Si vous
            comparez déjà des offres, <a href="/guide/combien-coute-un-per">combien coûte un PER</a>{" "}
            vous aidera à lire les grilles tarifaires. Si vous avez un contrat et un doute, apportez
            vos conditions générales à un{" "}
            <a href="/bilan-retraite">bilan retraite</a> : nous le passerons ensemble au crible des
            huit critères, sans engagement de votre part.
          </p>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : chaque
              situation (TMI, horizon, objectifs de transmission ou de consommation) doit faire
              l'objet d'une étude individuelle. Les montants, abattements et taux cités sont les
              barèmes en vigueur en {HYPOTHESES_MAJ}, susceptibles d'évoluer à chaque loi de
              finances ; les frais indiqués sont des ordres de grandeur constatés sur le marché, à
              vérifier contrat par contrat. Les exemples chiffrés reposent sur des hypothèses
              fictives et ne préjugent d'aucun rendement.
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
