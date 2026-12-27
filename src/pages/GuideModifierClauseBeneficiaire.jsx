import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  TRANSMISSION,
  V3_AVA_CLAUSE,
  V4_AVA_CLAUSE_MODIF,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const maj = V4_AVA_CLAUSE_MODIF.maj;
const abatt990 = TRANSMISSION.abattementSuccessionAvParBeneficiaire;
const taux1 = V3_AVA_CLAUSE.prelevement990ITaux1;
const seuil = V3_AVA_CLAUSE.prelevement990ISeuil;
const taux2 = V3_AVA_CLAUSE.prelevement990ITaux2;
const capital = V3_AVA_CLAUSE.capitalExempleAvant70;
const nbAvant = V4_AVA_CLAUSE_MODIF.beneficiairesAvant;
const nbApres = V4_AVA_CLAUSE_MODIF.beneficiairesApres;

// Prélèvement de l'article 990 I pour un bénéficiaire recevant `partBenef` (primes avant 70 ans)
const prelevement = (partBenef) => {
  const taxable = Math.max(partBenef - abatt990, 0);
  return Math.round((Math.min(taxable, seuil) * taux1) / 100 + (Math.max(taxable - seuil, 0) * taux2) / 100);
};
const partAvant = capital / nbAvant;
const partApres = capital / nbApres;
const prelevAvant = prelevement(partAvant) * nbAvant;
const prelevApres = prelevement(partApres) * nbApres;

const sources = [
  {
    label: "Service-Public.gouv.fr — Peut-on modifier la clause bénéficiaire d'un contrat d'assurance-vie ? (fiche F2386)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2386",
  },
  {
    label: "Service-Public.gouv.fr — Contrat d'assurance-vie : fonctionnement (fiche F15274)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F15274",
  },
  {
    label: "Service-Public.gouv.fr — Droits de donation : quels droits selon le lien avec le donateur ? (fiche F14203)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14203",
  },
  {
    label: "impots.gouv.fr — Portail des particuliers (succession, assurance-vie)",
    url: "https://www.impots.gouv.fr",
  },
  {
    label: "Légifrance — Code des assurances, art. L132-8 (désignation du bénéficiaire) et L132-9 (acceptation) ; Code général des impôts, art. 990 I",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideModifierClauseBeneficiaire() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Assurance-vie</span>
          <h1>Modifier la clause bénéficiaire d'une assurance-vie : la démarche</h1>
          <p className="sub">
            Courrier, avenant ou espace en ligne : les étapes, les pièces à fournir et ce qui change
            après un divorce, une naissance ou un décès. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> tant que le bénéficiaire désigné n'a pas accepté,
              vous pouvez modifier la clause à tout moment, autant de fois que vous le voulez,
              sans que l'assureur puisse s'y opposer. La modification se fait par avenant ou
              par courrier daté et signé auprès de l'assureur (souvent aussi en ligne), ou par
              testament. Si un bénéficiaire a accepté, il vous faut son accord. Dans l'exemple
              de cette page, passer de {nbAvant} à {nbApres} bénéficiaires à parts égales sur
              un capital de {euros(capital)} fait passer le prélèvement de l'article 990 I
              de {euros(prelevAvant)} à {euros(prelevApres)}, mais réduit aussi la part de
              chacun.
            </p>
          </div>

          <p>
            Prenons un cas fictif. Laurent, 66 ans, a deux enfants et a divorcé il y a quatre
            ans. Il a ouvert son contrat à 45 ans, avec la clause « mon conjoint, à défaut mes
            enfants ». Depuis, une petite-fille est née et l'un de ses enfants est parti vivre
            à l'étranger. Il n'a jamais relu sa clause.
          </p>
          <p>
            Cette page explique comment la modifier : avec quelles pièces, dans quels délais,
            avec quels risques. Pour <em>rédiger</em> la nouvelle clause (standard,
            nominative, démembrée, ordre des bénéficiaires),
            lisez <a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">clause
            bénéficiaire : comment la rédiger</a>.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#quand">Quand faut-il modifier sa clause bénéficiaire ?</a></li>
              <li><a href="#verifier">Que vérifier avant de modifier ?</a></li>
              <li><a href="#etapes">Comment modifier la clause : les étapes</a></li>
              <li><a href="#acceptation">Que change un bénéficiaire acceptant ?</a></li>
              <li><a href="#documents">Quelles pièces, quels délais, quels coûts ?</a></li>
              <li><a href="#checklist">Check-list avant d'envoyer</a></li>
              <li><a href="#exemple">Exemple chiffré : ajouter un bénéficiaire</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#tableau">Quand modifier, quand s'abstenir</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant de vous lancer</a></li>
              <li><a href="#lire-aussi">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="quand">Quand faut-il modifier sa clause bénéficiaire ?</h2>
          <p>
            Relisez votre clause chaque fois que votre famille ou votre patrimoine change, en
            particulier dans ces cas :
          </p>
          <ul>
            <li>
              <strong>Un divorce ou une séparation.</strong> Tout dépend du libellé. Un
              bénéficiaire non nommé (« mon conjoint ») est identifié au jour du décès (Code
              des assurances, art. L132-8), alors qu'un ex-époux désigné par son nom reste
              bénéficiaire tant que la clause n'est pas modifiée.
            </li>
            <li><strong>Un mariage, un Pacs ou une recomposition familiale.</strong></li>
            <li><strong>Une naissance</strong> (enfant, petit-enfant) ou une adoption.</li>
            <li>
              <strong>Un décès</strong> : celui d'un bénéficiaire, qui laisse la clause avec un
              nom devenu sans objet, ou celui d'un proche dont vous héritez.
            </li>
            <li>
              <strong>Un changement de patrimoine</strong> : nouveau contrat, versements importants,
              passage de la retraite.
            </li>
            <li>
              <strong>Un changement d'adresse ou d'état civil d'un bénéficiaire</strong> : l'assureur
              doit pouvoir le retrouver.
            </li>
          </ul>

          <h2 id="verifier">Que vérifier avant de modifier ?</h2>
          <ol>
            <li>
              <strong>La clause actuelle.</strong> Relisez-la mot à mot dans vos conditions
              particulières ou votre dernier avenant. Si vous avez plusieurs contrats, faites-le
              pour chacun : chaque contrat a sa propre clause.
            </li>
            <li>
              <strong>Un bénéficiaire acceptant ?</strong> Cherchez un avenant d'acceptation ou un
              écrit notifié à l'assureur. S'il existe, la modification demande l'accord de la
              personne désignée.
            </li>
            <li>
              <strong>La forme exigée par le contrat.</strong> Formulaire dédié, courrier,
              espace client : les conditions générales indiquent ce que l'assureur accepte.
            </li>
            <li>
              <strong>Qui est le souscripteur et qui est l'assuré ?</strong> Si ce sont deux
              personnes différentes, l'accord de l'assuré est aussi nécessaire.
            </li>
            <li>
              <strong>La situation du souscripteur.</strong> Sous curatelle ou tutelle, des règles
              particulières s'appliquent : renseignez-vous avant d'agir.
            </li>
          </ol>

          <h2 id="etapes">Comment modifier la clause : les étapes</h2>
          <p>
            Trois voies existent, selon le contrat. La loi n'impose pas de forme unique tant
            que la volonté du souscripteur est certaine, mais l'assureur doit pouvoir la
            prouver.
          </p>
          <ol>
            <li>
              <strong>Rassemblez les références.</strong> Numéro de contrat, clause actuelle, état
              civil complet des nouveaux bénéficiaires (nom d'usage et de naissance, prénoms,
              date et lieu de naissance, adresse).
            </li>
            <li>
              <strong>Choisissez la voie.</strong>
              <ul>
                <li>
                  <em>L'espace client ou le formulaire en ligne</em> : rapide, souvent le plus
                  simple, avec confirmation par écrit ou par courriel.
                </li>
                <li>
                  <em>Le courrier daté et signé</em> adressé à l'assureur (la lettre recommandée
                  avec accusé de réception donne une preuve d'envoi et de réception, utile en cas
                  de litige) : il mentionne les références du contrat, l'identité complète des
                  nouveaux bénéficiaires et la répartition du capital.
                </li>
                <li>
                  <em>Le testament</em> : possible, mais prévenez l'assureur de son existence.
                  Sinon, il n'en aura connaissance qu'au décès.
                </li>
              </ul>
            </li>
            <li>
              <strong>Rédigez la clause complète.</strong> Une nouvelle clause remplace la
              précédente en entier. N'écrivez pas « j'ajoute mon petit-fils » : recopiez toute
              la clause telle qu'elle doit s'appliquer, ordre et parts compris.
            </li>
            <li>
              <strong>Envoyez, puis exigez une confirmation.</strong> Conservez l'accusé de
              réception, la copie de l'avenant ou le courriel de l'assureur : ce sont vos
              seules preuves que la modification est enregistrée.
            </li>
            <li>
              <strong>Informez les personnes concernées.</strong> Vous n'avez pas à demander
              leur accord. Mais un bénéficiaire qui ignore que le contrat existe peut ne
              jamais réclamer le capital.
            </li>
            <li>
              <strong>Conservez et relisez.</strong> Rangez la nouvelle clause avec vos
              papiers importants et relisez-la à chaque événement familial.
            </li>
          </ol>

          <h2 id="acceptation">Que change un bénéficiaire acceptant ?</h2>
          <p>
            Un bénéficiaire peut accepter sa désignation, mais seulement avec votre accord. La
            loi prévoit deux procédures : un avenant signé par vous, par le bénéficiaire et par
            l'assureur, ou un écrit signé entre vous et lui, notifié ensuite à l'assureur (Code des
            assurances, art. L132-9). Dès lors, la clause devient irrévocable : vous ne pouvez plus
            changer le nom du bénéficiaire sans son accord, ni faire des opérations qui portent
            atteinte au contrat, comme un rachat ou une avance.
          </p>
          <p>
            Pour modifier un contrat déjà accepté, il faut obtenir l'accord écrit du
            bénéficiaire, puis le notifier à l'assureur par avenant ou courrier. S'il refuse
            ou ne peut plus être joint, la clause reste en l'état. Nous déconseillons donc
            l'acceptation par défaut : réservez-la aux cas où elle a un objet précis, et
            décidez-en avec un notaire.
          </p>

          <h2 id="documents">Quelles pièces, quels délais, quels coûts ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Poste</th>
                  <th>Ce qu'il faut savoir</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Pièces à fournir</td>
                  <td>
                    Références du contrat, nouvelle clause datée et signée, pièce d'identité du
                    souscripteur ; l'assureur peut en demander d'autres (demandez-lui la liste).
                  </td>
                </tr>
                <tr>
                  <td>Bénéficiaire acceptant</td>
                  <td>
                    Accord écrit de la personne désignée, avenant ou notification à l'assureur.
                  </td>
                </tr>
                <tr>
                  <td>Délais</td>
                  <td>
                    La loi ne fixe pas de délai de traitement unique : comptez de quelques jours à
                    quelques semaines selon l'assureur et la voie choisie. Demandez la date
                    d'enregistrement.
                  </td>
                </tr>
                <tr>
                  <td>Coûts</td>
                  <td>
                    Souvent aucun frais de la part de l'assureur, à confirmer dans les
                    conditions générales. Le courrier recommandé coûte quelques euros. Un
                    notaire est facturé si vous le consultez ou lui confiez un testament.
                  </td>
                </tr>
                <tr>
                  <td>Fiscalité</td>
                  <td>
                    Aucune imposition au moment de la modification. La fiscalité s'applique au
                    décès, quand le capital est versé.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="checklist">Check-list avant d'envoyer</h2>
          <ul>
            <li>La clause actuelle est relue, et l'existence d'un bénéficiaire acceptant est contrôlée.</li>
            <li>La nouvelle clause est complète, datée, signée et sans ambiguïté sur l'ordre et les parts.</li>
            <li>L'identité de chaque bénéficiaire est précise (état civil complet, adresse).</li>
            <li>Une clause « à défaut » prévoit le cas où un bénéficiaire serait décédé avant vous.</li>
            <li>La voie choisie (en ligne, courrier recommandé, avenant) correspond au contrat.</li>
            <li>Une confirmation écrite de l'assureur est demandée et conservée.</li>
            <li>Tous les contrats d'assurance-vie sont passés en revue, pas seulement un.</li>
          </ul>

          <h2 id="exemple">Exemple chiffré : ajouter un bénéficiaire</h2>
          <div className="note">
            <p>
              Exemple fictif. Hypothèses : capital décès de {euros(capital)}, primes versées
              avant 70 ans, bénéficiaires à parts égales, régime de l'article 990 I :
              abattement de {euros(abatt990)} par bénéficiaire, puis prélèvement de {taux1} %
              jusqu'à {euros(seuil)} de part taxable et {String(taux2).replace(".", ",")} %
              au-delà. Les règles applicables dépendent de votre contrat et de la date des
              versements.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th></th>
                  <th>Clause d'origine ({nbAvant} bénéficiaires)</th>
                  <th>Clause modifiée ({nbApres} bénéficiaires)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Part de chacun</td>
                  <td>{euros(capital)} ÷ {nbAvant} = {euros(partAvant)}</td>
                  <td>{euros(capital)} ÷ {nbApres} = {euros(partApres)}</td>
                </tr>
                <tr>
                  <td>Part taxable par bénéficiaire</td>
                  <td>{euros(partAvant)} − {euros(abatt990)} = {euros(Math.max(partAvant - abatt990, 0))}</td>
                  <td>{euros(partApres)} − {euros(abatt990)} = {euros(Math.max(partApres - abatt990, 0))}</td>
                </tr>
                <tr>
                  <td>Prélèvement par bénéficiaire</td>
                  <td>{euros(Math.max(partAvant - abatt990, 0))} × {taux1} % = {euros(prelevement(partAvant))}</td>
                  <td>{euros(Math.max(partApres - abatt990, 0))} × {taux1} % = {euros(prelevement(partApres))}</td>
                </tr>
                <tr>
                  <td>Prélèvement total</td>
                  <td><strong>{euros(prelevAvant)}</strong></td>
                  <td><strong>{euros(prelevApres)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'abattement s'applique <em>par bénéficiaire</em>, quel que soit le nombre de
            contrats. Répartir le capital entre plus de personnes peut donc réduire la base
            taxable. Mais chaque bénéficiaire ajouté diminue la part des autres (ici
            de {euros(partAvant)} à {euros(partApres)}). Décidez d'abord qui doit recevoir
            quoi, et ne cherchez pas l'économie d'impôt pour elle-même. Les primes versées
            après 70 ans suivent un autre régime (art. 757 B), expliqué dans notre
            guide <a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">assurance-vie
            après 70 ans</a>.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Croire qu'un courrier suffit sans confirmation.</strong> Tant que l'assureur
              n'a pas enregistré la modification, c'est l'ancienne clause qui s'applique.
            </li>
            <li>
              <strong>Oublier un contrat.</strong> Une modification ne vaut que pour le contrat
              visé ; les autres gardent leur clause d'origine.
            </li>
            <li>
              <strong>Signer un avenant d'acceptation sans y penser.</strong> Il rend la clause
              impossible à modifier sans l'accord du bénéficiaire.
            </li>
            <li>
              <strong>Passer par un testament sans prévenir l'assureur.</strong> S'il verse de
              bonne foi le capital au bénéficiaire qu'il connaît, aucun recours n'est possible
              contre lui.
            </li>
            <li>
              <strong>Désigner par un simple lien (« mes enfants ») sans anticiper un décès ou une
              adoption.</strong> Rédigez les cas « à défaut » et « vivant ou représenté ».
            </li>
            <li>
              <strong>Laisser un nom devenu sans objet</strong> après un décès ou un divorce.
            </li>
            <li>
              <strong>Modifier sous pression.</strong> Une clause modifiée dans un moment de
              fragilité peut être contestée. En cas de doute sur la capacité de décision,
              parlez-en à un notaire.
            </li>
          </ul>

          <h2 id="tableau">Quand modifier, quand s'abstenir</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Modifier ?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Divorce, séparation, remariage</td>
                  <td>Oui, à examiner rapidement, contrat par contrat.</td>
                </tr>
                <tr>
                  <td>Naissance ou adoption dans la famille</td>
                  <td>À examiner si vous souhaitez inclure le nouvel arrivant.</td>
                </tr>
                <tr>
                  <td>Décès d'un bénéficiaire désigné</td>
                  <td>Oui, ou prévoyez un « à défaut » explicite.</td>
                </tr>
                <tr>
                  <td>Un bénéficiaire a accepté</td>
                  <td>Seulement avec son accord ; sinon la clause reste en place.</td>
                </tr>
                <tr>
                  <td>La clause actuelle couvre déjà la famille actuelle</td>
                  <td>Rien à modifier ; relisez-la de temps en temps.</td>
                </tr>
                <tr>
                  <td>Situation familiale ou patrimoniale complexe</td>
                  <td>Consultez un notaire avant de rédiger.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Comment modifier la clause bénéficiaire d'une assurance-vie ?</h3>
          <p>
            Par un avenant ou un courrier daté et signé adressé à l'assureur (souvent aussi via
            l'espace client), avec la clause complète et l'identité des bénéficiaires. Conservez la
            confirmation de l'assureur.
          </p>
          <h3>Peut-on changer une clause bénéficiaire quand on veut ?</h3>
          <p>
            Oui, tant que le bénéficiaire n'a pas accepté : à tout moment, autant de fois que souhaité,
            et l'assureur ne peut pas s'y opposer. Si le souscripteur et l'assuré sont deux
            personnes différentes, l'accord de l'assuré est aussi requis.
          </p>
          <h3>Faut-il une lettre recommandée pour modifier la clause ?</h3>
          <p>
            Pas forcément. La forme dépend du contrat (en ligne, formulaire, courrier) et
            figure dans les conditions générales. La lettre recommandée avec accusé de
            réception vous donne une preuve en cas de litige.
          </p>
          <h3>Y a-t-il une lettre type de modification de clause bénéficiaire ?</h3>
          <p>
            Service-Public décrit le contenu attendu : références du contrat, identité complète
            et adresse des bénéficiaires, répartition du capital, date et signature. Votre assureur
            propose souvent son propre formulaire, à privilégier.
          </p>
          <h3>Que se passe-t-il pour la clause après un divorce ?</h3>
          <p>
            Tout dépend de la rédaction. « Mon conjoint » vise la personne mariée avec vous au
            jour du décès (art. L132-8 du Code des assurances) : l'ex-époux est encore visé
            pendant la procédure, il ne l'est plus une fois le divorce prononcé. S'il est cité
            par son nom, il reste bénéficiaire tant que la clause n'est pas modifiée. Dans les
            deux cas, relisez-la et modifiez-la sans attendre.
          </p>
          <h3>Peut-on modifier la clause bénéficiaire par testament ?</h3>
          <p>
            Oui, en rappelant les références du contrat et en révoquant expressément la clause
            antérieure. Informez-en l'assureur : sinon il peut verser le capital à l'ancien
            bénéficiaire sans recours possible.
          </p>
          <h3>Comment faire si le bénéficiaire a accepté ?</h3>
          <p>
            Il vous faut son accord écrit, notifié à l'assureur. Sans lui, la clause ne change
            pas. Les rachats et les avances demandent aussi son accord.
          </p>
          <h3>La clause bénéficiaire modifiée change-t-elle la fiscalité à mon décès ?</h3>
          <p>
            Elle change la répartition, donc le calcul : l'abattement de {euros(abatt990)} de
            l'article 990 I s'applique par bénéficiaire, sur les primes versées avant 70 ans.
            Le conjoint ou partenaire de Pacs est exonéré de droits de succession. La date de
            vos versements et le nombre de bénéficiaires déterminent le résultat.
          </p>
          <h3>Combien de temps faut-il pour que la modification soit prise en compte ?</h3>
          <p>
            Aucun délai légal unique : de quelques jours à quelques semaines selon l'assureur.
            Demandez la date d'enregistrement et conservez la confirmation.
          </p>

          <h2 id="synthese">Avant de vous lancer</h2>
          <p>
            Si personne n'a accepté la clause, la modification est simple. Les difficultés
            viennent plutôt d'un oubli : un avenant d'acceptation signé il y a longtemps, un
            contrat laissé de côté, un testament non signalé. Faites donc la liste de vos
            contrats avant d'écrire à l'assureur.
          </p>
          <p>
            Dans notre exemple, passer à {nbApres} bénéficiaires réduit le prélèvement
            de {euros(prelevAvant)} à {euros(prelevApres)}. Cette économie ne vaut que si la
            nouvelle répartition est celle que vous voulez.
          </p>
          <p>
            Pour voir la place de ce contrat dans votre retraite, lisez notre page
            sur <a href="/strategies/assurance-vie-retraite">l'assurance-vie pour la
            retraite</a> ou réservez un <a href="/bilan-retraite">bilan retraite gratuit de 15
            minutes</a>.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger">Clause bénéficiaire : comment la rédiger</a></li>
            <li><a href="/guide/assurance-vie-apres-70-ans-fiscalite-succession">Assurance-vie après 70 ans : fiscalité et succession</a></li>
            <li><a href="/guide/donation-ou-assurance-vie-transmission">Donation ou assurance-vie : que choisir pour transmettre ?</a></li>
            <li><a href="/guide/epargne-retraite-en-couple-et-transmission">Épargne retraite en couple et transmission</a></li>
            <li><a href="/guide/assurance-vie-garantie-repartir-plusieurs-contrats">Garantie et répartition entre plusieurs contrats</a></li>
            <li><a href="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</a></li>
            <li><a href="/retraite-par-capitalisation">Retraite par capitalisation : le cadre général</a></li>
            <li><a href="/simulateur-retraite">Simulateur retraite : estimer son écart de revenu</a></li>
          </ul>
          <p>
            Nos autres guides sont classés par
            statut : <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et <a href="/professions-liberales">professions
            libérales</a>.
          </p>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026 :</p>
          <ul>
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : faites
              examiner votre cas par votre assureur ou un notaire. Les règles citées sont
              celles publiées en {maj} et peuvent évoluer. Les contrats d'assurance-vie en
              unités de compte présentent un risque de perte en capital, et les performances
              passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Votre clause date de quelques années ? Relisons-la avec vous." />
    </>
  );
}
