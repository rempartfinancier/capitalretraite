import { AuthorBox, RiskNotice } from "../components/Layout.jsx";
import {
  PER_DECES,
  TRANSMISSION,
  V3_AVA_CLAUSE,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const maj = PER_DECES.maj;
const capital = PER_DECES.capitalExemple;
const nb = PER_DECES.nombreBeneficiairesExemple;
const abattement = TRANSMISSION.abattementSuccessionAvParBeneficiaire;
const abattementApres70 = TRANSMISSION.abattementSuccessionAvApres70Collectif;
const taux1 = V3_AVA_CLAUSE.prelevement990ITaux1;
const taux2 = V3_AVA_CLAUSE.prelevement990ITaux2;
const seuil = V3_AVA_CLAUSE.prelevement990ISeuil;

const r2 = (n) => Math.round(n * 100) / 100;
const partParBeneficiaire = r2(capital / nb);
const baseTaxable = Math.max(0, partParBeneficiaire - abattement);
const prelevement = r2((Math.min(baseTaxable, seuil) * taux1) / 100);
const netParBeneficiaire = r2(partParBeneficiaire - prelevement);

const sources = [
  {
    label: "Service-Public.gouv.fr — Plan d'épargne retraite (PER), fiche F34982",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34982",
  },
  {
    label: "Service-Public.gouv.fr — Assurance-vie : fiscalité en cas de décès, fiche F22414",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22414",
  },
  {
    label: "Légifrance — Code général des impôts, articles 990 I, 757 B et 796-0 bis",
    url: "https://www.legifrance.gouv.fr",
  },
  {
    label: "Légifrance — Code monétaire et financier, articles L. 224-1 et suivants (plan d'épargne retraite)",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuidePerDeces() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · PER et transmission</span>
          <h1>PER au décès : que deviennent les capitaux, et qui les reçoit ?</h1>
          <p className="sub">
            Clause bénéficiaire, PER assurantiel ou bancaire, âge au décès, rente de réversion :
            ce qui est transmis, à qui, et avec quelle fiscalité. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> si le titulaire d'un PER décède avant d'avoir
              liquidé son plan, les capitaux ne disparaissent pas : ils vont aux bénéficiaires
              désignés dans un PER assurantiel, ou entrent dans la succession dans un PER
              bancaire. Dans le cas assurantiel, le traitement fiscal dépend en principe de
              l'âge du titulaire au décès (abattement de {euros(abattement)} par bénéficiaire
              avant 70 ans, {euros(abattementApres70)} pour l'ensemble des bénéficiaires
              ensuite) et de la qualité du bénéficiaire (le conjoint ou le partenaire de Pacs
              est exonéré). Dans l'exemple de ce guide, un capital de {euros(capital)} réparti
              entre {nb} enfants donne {euros(prelevement)} de prélèvement par bénéficiaire.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#principe">Que devient un PER au décès du titulaire ?</a></li>
              <li><a href="#assurantiel-bancaire">PER assurantiel ou PER bancaire : deux logiques</a></li>
              <li><a href="#clause">La clause bénéficiaire, point de départ de tout</a></li>
              <li><a href="#fiscalite">Quelle fiscalité selon l'âge au décès ?</a></li>
              <li><a href="#exemple">Un exemple chiffré</a></li>
              <li><a href="#reversion">Et si le PER est déjà en rente ?</a></li>
              <li><a href="#pieges">Les pièges fréquents</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            On parle beaucoup de ce que rapporte un PER à la sortie, rarement de ce qu'il devient
            si son titulaire n'est plus là pour le liquider. La question concerne pourtant
            directement le conjoint et les enfants, et la réponse dépend de deux paramètres que
            l'on choisit de son vivant : le type de plan et la clause bénéficiaire.
          </p>

          <h2 id="principe">Que devient un PER au décès du titulaire ?</h2>
          <p>
            Le PER n'est pas « perdu » au décès : l'épargne qu'il contient est transmise. La
            mécanique diffère selon que le plan est un contrat d'assurance ou un compte-titres.
            Les sommes déduites du revenu imposable à l'entrée ne sont, en principe, pas
            réintégrées au revenu du défunt à ce titre : le report d'imposition devient
            définitivement acquis. Pour le détail des règles qui s'appliquent à une sortie de son
            vivant, voir{" "}
            <a href="/guide/fiscalite-sortie-per">notre guide sur la fiscalité de la sortie du PER</a>.
          </p>

          <h2 id="assurantiel-bancaire">PER assurantiel ou PER bancaire : deux logiques</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Type de PER</th>
                  <th>Au décès avant liquidation</th>
                  <th>Point d'attention</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>PER assurantiel (contrat d'assurance)</td>
                  <td>Capital versé aux bénéficiaires désignés dans la clause, hors succession civile</td>
                  <td>Régime fiscal proche de celui de l'assurance-vie, selon l'âge au décès</td>
                </tr>
                <tr>
                  <td>PER bancaire (compte-titres)</td>
                  <td>Solde intégré à la succession, partagé selon les règles de dévolution ou le testament</td>
                  <td>Droits de succession selon le lien de parenté, sans le régime propre à l'assurance-vie</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            C'est l'une des différences concrètes entre les deux familles de PER, rarement mise
            en avant au moment de l'ouverture. Elle vient s'ajouter à la comparaison des frais
            détaillée dans <a href="/guide/per-bancaire-frais-gestion-horizon">notre guide sur le
            PER bancaire</a>.
          </p>

          <h2 id="clause">La clause bénéficiaire, point de départ de tout</h2>
          <p>
            Dans un PER assurantiel, la clause bénéficiaire désigne qui reçoit le capital. À
            défaut de désignation précise, c'est la clause type du contrat qui joue, souvent en
            faveur du conjoint puis des enfants : elle ne correspond pas toujours à votre
            situation (famille recomposée, concubin, enfants d'un premier lit). Une clause
            ambiguë est une source classique de contentieux. Les principes de rédaction sont les
            mêmes que pour l'assurance-vie ; ils sont détaillés dans{" "}
            <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">
              notre guide sur la rédaction de la clause bénéficiaire
            </a>{" "}
            et, pour la modification, dans{" "}
            <a href="/guide/modifier-clause-beneficiaire-assurance-vie-demarche">
              celui sur la modification de la clause
            </a>
            . Relisez la clause du PER comme celle de l'assurance-vie : ce sont deux documents
            distincts, souvent oubliés l'un après l'autre.
          </p>

          <h2 id="fiscalite">Quelle fiscalité selon l'âge au décès ?</h2>
          <p>
            Pour un PER assurantiel, notre analyse, à confirmer auprès de l'organisme ou d'un
            notaire, est que l'âge du titulaire au moment du décès structure le traitement
            fiscal des capitaux transmis :
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Âge au décès</th>
                  <th>Régime applicable en principe</th>
                  <th>Ordre de grandeur (barèmes {maj})</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Avant 70 ans</td>
                  <td>Art. 990 I du CGI : abattement par bénéficiaire, puis prélèvement</td>
                  <td>
                    {euros(abattement)} d'abattement par bénéficiaire ; {pct(taux1)} jusqu'à{" "}
                    {euros(seuil)} de part taxable, {pct(taux2)} au-delà
                  </td>
                </tr>
                <tr>
                  <td>À partir de 70 ans</td>
                  <td>Art. 757 B du CGI : droits de succession sur les primes versées, au-delà d'un abattement collectif</td>
                  <td>{euros(abattementApres70)} d'abattement pour l'ensemble des bénéficiaires</td>
                </tr>
                <tr>
                  <td>Conjoint ou partenaire de Pacs, quel que soit l'âge</td>
                  <td>Exonération (art. 796-0 bis du CGI)</td>
                  <td>Pas de droits à ce titre</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Deux nuances à retenir. L'abattement avant 70 ans s'apprécie par bénéficiaire, tous
            contrats d'assurance concernés confondus : un enfant qui reçoit à la fois une
            assurance-vie et un PER ne dispose pas de deux abattements. Et la comparaison avec
            l'assurance-vie, où c'est la date des versements qui compte, est trompeuse : voir{" "}
            <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">
              notre guide sur l'assurance-vie après 70 ans
            </a>
            . Pour un comparatif d'ensemble des véhicules de transmission, voyez{" "}
            <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a>.
          </p>

          <h2 id="exemple">Un exemple chiffré</h2>
          <div className="note">
            <p>
              Exemple illustratif, composite pédagogique : un PER assurantiel de {euros(capital)}
              au décès du titulaire avant 70 ans, avec {nb} enfants bénéficiaires à parts
              égales, sans autre contrat d'assurance. Les barèmes sont ceux de {maj} ; ils
              peuvent évoluer avec les prochaines lois de finances.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Par bénéficiaire</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Capital reçu</td>
                  <td>{euros(capital)} ÷ {nb} = {euros(partParBeneficiaire)}</td>
                </tr>
                <tr>
                  <td>Abattement</td>
                  <td>{euros(abattement)}</td>
                </tr>
                <tr>
                  <td>Part taxable</td>
                  <td>{euros(baseTaxable)}</td>
                </tr>
                <tr>
                  <td>Prélèvement à {pct(taux1)}</td>
                  <td>{euros(prelevement)}</td>
                </tr>
                <tr>
                  <td>Somme nette perçue</td>
                  <td>{euros(netParBeneficiaire)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Dans cet exemple, l'abattement couvre l'essentiel de la somme reçue ; le même capital
            réparti sur un seul bénéficiaire aurait été plus lourdement taxé, ce qui illustre
            l'intérêt de relire sa clause. Un exemple n'est pas une prévision : la fiscalité
            réelle dépend du contrat, de l'âge, des autres contrats d'assurance et des
            bénéficiaires.
          </p>

          <h2 id="reversion">Et si le PER est déjà en rente ?</h2>
          <p>
            Une fois la liquidation effectuée, la situation change. Si la sortie s'est faite en
            capital, les sommes déjà perçues font partie du patrimoine du défunt et suivent la
            succession ordinaire. Si elle s'est faite en rente, le sort de la rente au décès
            dépend des options choisies à la mise en service (réversion au conjoint, annuités
            garanties) ; sans option, la rente s'éteint en général avec le titulaire. Le choix
            d'une option de réversion est une piste de réflexion à examiner avec ses coûts, au cas
            par cas : voir{" "}
            <a href="/guide/liquider-son-per-a-la-retraite-demarche">
              notre guide sur la liquidation du PER
            </a>{" "}
            et, pour la situation du conjoint survivant,{" "}
            <a href="/guide/pension-de-reversion-conditions-demarche">celui sur la pension de réversion</a>.
          </p>

          <h2 id="pieges">Les pièges fréquents</h2>
          <ul>
            <li>
              <strong>Clause jamais relue</strong> : divorce, remariage, naissance ou décès d'un
              bénéficiaire ne modifient pas automatiquement une clause nominative.
            </li>
            <li>
              <strong>Confondre PER et assurance-vie</strong> : l'âge qui compte n'est pas le même,
              et les abattements ne se cumulent pas par contrat.
            </li>
            <li>
              <strong>Oublier le PER bancaire</strong> : sans clause, l'épargne suit la
              succession, avec les droits afférents.
            </li>
            <li>
              <strong>Concubin non protégé</strong> : sans désignation expresse, il n'est pas
              bénéficiaire, et n'est pas exonéré comme un conjoint ou un partenaire de Pacs.
            </li>
            <li>
              <strong>Raisonner sans l'ensemble du patrimoine</strong> : le PER n'est qu'une
              pièce de la transmission, à lire avec l'assurance-vie, la résidence principale et
              les donations : voir{" "}
              <a href="/guide/epargne-retraite-en-couple-et-transmission">
                notre guide sur l'épargne retraite en couple et la transmission
              </a>
              .
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Que devient mon PER si je décède avant la retraite ?</h3>
          <p>
            Les capitaux sont transmis : aux bénéficiaires désignés dans un PER assurantiel, à la
            succession dans un PER bancaire. Les règles fiscales dépendent du type de plan, de
            votre âge au décès et du lien avec les bénéficiaires.
          </p>

          <h3>Mon conjoint paie-t-il des droits sur mon PER ?</h3>
          <p>
            En principe non : le conjoint marié et le partenaire de Pacs sont exonérés de droits de
            succession. Le concubin ne l'est pas.
          </p>

          <h3>Les enfants paient-ils des impôts sur un PER reçu en héritage ?</h3>
          <p>
            Cela dépend de l'âge du titulaire au décès et du montant reçu : un abattement de{" "}
            {euros(abattement)} par bénéficiaire s'applique avant 70 ans, puis un prélèvement au-delà.
            Après 70 ans, un abattement collectif de {euros(abattementApres70)} s'applique, à confirmer au cas par cas.
          </p>

          <h3>Un PER fait-il partie de la succession ?</h3>
          <p>
            Un PER assurantiel désigne en principe ses bénéficiaires par la clause, hors
            succession civile. Un PER bancaire, lui, est un compte-titres et suit la succession.
          </p>

          <h3>Peut-on changer le bénéficiaire d'un PER ?</h3>
          <p>
            Oui, tant que la clause n'a pas été acceptée par le bénéficiaire, par un écrit adressé
            à l'organisme. Voir{" "}
            <a href="/guide/modifier-clause-beneficiaire-assurance-vie-demarche">
              notre guide sur la modification de la clause
            </a>
            .
          </p>

          <h3>Que se passe-t-il si mon PER est déjà en rente au décès ?</h3>
          <p>
            Tout dépend des options choisies à la liquidation : réversion au conjoint,
            annuités garanties ou aucune option, auquel cas la rente s'arrête en général.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le PER est présenté comme un outil de préparation de sa propre retraite ; il est aussi,
            dans notre analyse, une enveloppe qui se transmet. La fiscalité varie du tout au tout
            selon le type de plan, l'âge au décès et le lien avec le bénéficiaire, et la clause
            bénéficiaire est le seul levier que l'on tienne vraiment en main. La relire est une
            démarche de quelques minutes.
          </p>
          <p>
            Pour examiner votre situation avec un interlocuteur,{" "}
            <a href="/bilan-retraite">le bilan retraite gratuit de 15 minutes</a> est un point de
            départ. Pour replacer le PER dans l'ensemble de votre capitalisation, voir{" "}
            <a href="/guide/faut-il-ouvrir-un-per">faut-il ouvrir un PER ?</a>, la{" "}
            <a href="/strategies/per">stratégie PER</a> et la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/fiscalite-sortie-per">Fiscalité de la sortie du PER</a></li>
            <li><a href="/guide/liquider-son-per-a-la-retraite-demarche">Liquider son PER à la retraite</a></li>
            <li><a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">Rédiger sa clause bénéficiaire</a></li>
            <li><a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">Assurance-vie après 70 ans</a></li>
            <li><a href="/guide/donation-ou-assurance-vie-transmission">Donation ou assurance-vie</a></li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en {maj} :</p>
          <ul>
            {sources.map((s) => (
              <li key={s.label}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas, avec l'organisme gestionnaire
              ou un notaire. Les règles fiscales et les taux cités sont ceux connus en {maj} ; la
              loi de finances pour 2027 n'étant pas adoptée à cette date, ils peuvent évoluer. Les
              exemples chiffrés sont des illustrations composites, sans promesse de rendement. Les
              supports en unités de compte présentent un risque de perte en capital, et les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
    </>
  );
}
