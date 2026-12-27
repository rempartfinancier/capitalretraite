import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import { IMMO, V4_CSG_RETRAITE, euros } from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const C = V4_CSG_RETRAITE;
const S = IMMO.demembrement.csgPensionSeuilsRfr2026;
const nb = (n) => n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const pc = (n) => nb(n) + " %";
const eur2 = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " €";

const r2 = (n) => Math.round(n * 100) / 100;
const total = (t) => r2(t.csg + t.crds + t.casa);
const totReduit = total(C.reduit);
const totMedian = total(C.median);
const totNormal = total(C.normal);

// Exemple : pension de 1 800 € par mois, RFR dans la tranche médiane puis au-dessus
const pension = C.pensionMensuelleExemple;
const prel = (taux) => r2((pension * taux) / 100);
const mensuelReduit = prel(totReduit);
const mensuelMedian = prel(totMedian);
const mensuelNormal = prel(totNormal);
const annuelMedian = r2(mensuelMedian * 12);
const annuelNormal = r2(mensuelNormal * 12);
const ecartAnnuel = r2(annuelNormal - annuelMedian);
const ecartReduitMedianAnnuel = r2((mensuelMedian - mensuelReduit) * 12);

const sources = [
  {
    label:
      "Service-Public.gouv.fr — CSG, CRDS et Casa sur les pensions de retraite : taux et seuils de revenu fiscal de référence, fiche F2971 (vérifiée le 1er décembre 2026)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2971",
  },
  {
    label:
      "Impots.gouv.fr — Particuliers : consulter son avis d'imposition et son revenu fiscal de référence",
    url: "https://www.impots.gouv.fr/particulier",
  },
  {
    label:
      "Service-Public.gouv.fr — Prélèvements sociaux sur les revenus du patrimoine et de placement, fiche F2329",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label: "L'Assurance retraite — retraite de base du régime général",
    url: "https://www.lassuranceretraite.fr",
  },
  {
    label: "Agirc-Arrco — retraite complémentaire : avis de paiement et prélèvements",
    url: "https://www.agirc-arrco.fr",
  },
];

export default function GuideCsgRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Fiscalité de la retraite</span>
          <h1>CSG sur la retraite : quel taux selon votre revenu fiscal ?</h1>
          <p className="sub">
            Exonéré, {pc(C.reduit.csg)}, {pc(C.median.csg)} ou {pc(C.normal.csg)} : comment votre taux
            est fixé, où trouver le revenu qui sert de référence et ce qui change quand vous
            franchissez un seuil. Mis à jour en {C.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le taux de CSG appliqué à votre pension est fixé d'après
              le revenu fiscal de référence (RFR) de votre foyer d'il y a deux ans. En 2026, on
              regarde donc le RFR 2024, qui figure sur l'avis d'imposition reçu en 2025. Il existe
              quatre niveaux : taux zéro, taux réduit ({pc(C.reduit.csg)}), taux médian (
              {pc(C.median.csg)}) et taux normal ({pc(C.normal.csg)}). S'y ajoutent la CRDS (
              {pc(C.median.crds)}) et, selon le cas, la Casa ({pc(C.median.casa)}). Pour une
              personne seule, les seuils officiels sont de {euros(S.zero)}, {euros(S.reduit)}{" "}
              et {euros(S.median)}. En cas de doute, comparez-les au RFR de votre avis, puis
              regardez le taux inscrit sur votre relevé de pension.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#taux">Quels sont les taux de CSG, CRDS et Casa sur la retraite ?</a></li>
              <li><a href="#seuils">Quels sont les seuils de revenu fiscal de référence ?</a></li>
              <li><a href="#etapes">Comment vérifier son taux, étape par étape ?</a></li>
              <li><a href="#avis">Comment lire son avis d'imposition ?</a></li>
              <li><a href="#franchissement">Que se passe-t-il quand on franchit un seuil ?</a></li>
              <li><a href="#exemple">Exemple chiffré : l'effet d'un changement de taux</a></li>
              <li><a href="#erreur">Que faire si le taux appliqué semble faux ?</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Faut-il réagir ou attendre ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Avant une vente ou un retrait important</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Gérard et Martine, un couple fictif de retraités, ouvrent leur relevé de pension de
            décembre. Le prélèvement a augmenté de quelques dizaines d'euros par mois alors que la
            pension n'a pas bougé. Le courrier de la caisse évoque « un changement de taux de
            CSG ». Or ils ont vendu un bien, et leur revenu fiscal de référence a monté. Est-ce la
            cause, et ce taux est-il définitif ?
          </p>
          <p>
            Nous expliquons ici comment trouver votre taux, pourquoi il change et quoi vérifier. Pour
            remplir votre déclaration, lisez plutôt notre guide sur{" "}
            <a href="/guide/declarer-pension-de-retraite-impots-abattement">la déclaration de la pension de retraite</a>.
            La CSG sur les revenus du patrimoine suit d'autres règles et n'est pas traitée ici.
          </p>

          <h2 id="taux">Quels sont les taux de CSG, CRDS et Casa sur la retraite ?</h2>
          <p>
            Selon service-public.gouv.fr (fiche F2971, vérifiée le 1er décembre 2026), les
            prélèvements s'appliquent à la totalité de la pension, selon quatre niveaux. La CSG
            comporte une part déductible du revenu imposable, ce qui en réduit un peu le coût.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Niveau</th>
                  <th>CSG</th>
                  <th>dont part déductible</th>
                  <th>CRDS</th>
                  <th>Casa</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Taux zéro</td>
                  <td>0 %</td>
                  <td>0 %</td>
                  <td>0 %</td>
                  <td>0 %</td>
                  <td>0 %</td>
                </tr>
                <tr>
                  <td>Taux réduit</td>
                  <td>{pc(C.reduit.csg)}</td>
                  <td>{pc(C.reduit.csgDeductible)}</td>
                  <td>{pc(C.reduit.crds)}</td>
                  <td>{pc(C.reduit.casa)}</td>
                  <td>{pc(totReduit)}</td>
                </tr>
                <tr>
                  <td>Taux médian</td>
                  <td>{pc(C.median.csg)}</td>
                  <td>{pc(C.median.csgDeductible)}</td>
                  <td>{pc(C.median.crds)}</td>
                  <td>{pc(C.median.casa)}</td>
                  <td>{pc(totMedian)}</td>
                </tr>
                <tr>
                  <td>Taux normal</td>
                  <td>{pc(C.normal.csg)}</td>
                  <td>{pc(C.normal.csgDeductible)}</td>
                  <td>{pc(C.normal.crds)}</td>
                  <td>{pc(C.normal.casa)}</td>
                  <td>{pc(totNormal)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            La Casa (contribution additionnelle de solidarité pour l'autonomie) n'est pas due au
            taux zéro ni au taux réduit. Certaines pensions sont par ailleurs exonérées de CSG et
            de CRDS, comme la retraite du combattant ou la pension militaire d'invalidité ; la
            fiche officielle en donne la liste.
          </p>

          <h2 id="seuils">Quels sont les seuils de revenu fiscal de référence ?</h2>
          <p>
            Pour 2026, la fiche F2971 retient le revenu fiscal de référence 2024, celui de l'avis
            d'imposition reçu en 2025. Les seuils ci-dessous valent pour un foyer d'une part ; ils
            augmentent pour chaque quart de part supplémentaire, selon un tableau que la fiche
            détaille.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Revenu fiscal de référence (1 part)</th>
                  <th>Taux de CSG applicable</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Jusqu'à {euros(S.zero)}</td>
                  <td>Taux zéro</td>
                </tr>
                <tr>
                  <td>De {euros(S.zero + 1)} à {euros(S.reduit)}</td>
                  <td>Taux réduit ({pc(C.reduit.csg)})</td>
                </tr>
                <tr>
                  <td>De {euros(S.reduit + 1)} à {euros(S.median)}</td>
                  <td>Taux médian ({pc(C.median.csg)})</td>
                </tr>
                <tr>
                  <td>Au-dessus de {euros(S.median)}</td>
                  <td>Taux normal ({pc(C.normal.csg)})</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Ces seuils sont révisés chaque année. Le taux est fixé pour tout le foyer fiscal, à partir
            de son RFR : deux conjoints ont donc le même.
          </p>

          <h2 id="etapes">Comment vérifier son taux, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Retrouver l'avis d'imposition</strong> qui sert de référence (pour la
              pension de 2026, l'avis reçu en 2025, qui porte sur les revenus 2024) dans
              l'espace particulier de impots.gouv.fr.
            </li>
            <li>
              <strong>Relever le revenu fiscal de référence</strong> et le nombre de parts du foyer.
            </li>
            <li>
              <strong>Le comparer aux seuils</strong> de la fiche F2971 (tableau par quart de part).
            </li>
            <li>
              <strong>Repérer le taux sur le relevé de pension</strong> de chaque caisse : il
              figure en général sur l'avis de paiement ou dans l'espace personnel.
            </li>
            <li>
              <strong>Comparer.</strong> Si le taux appliqué est plus élevé que celui attendu,
              demandez une explication à la caisse avec une copie de l'avis d'imposition.
            </li>
          </ol>

          <h2 id="avis">Comment lire son avis d'imposition ?</h2>
          <p>
            Cherchez l'encadré récapitulatif : le revenu fiscal de référence y figure avec le nombre
            de parts. Ne le confondez pas avec le revenu net imposable, calculé après abattement
            sur les pensions. Le RFR peut être plus élevé, car il réintègre certains revenus
            exonérés ou taxés à un taux forfaitaire. Une plus-value, des revenus de placement ou
            certains rachats peuvent donc le faire monter sans que la pension bouge.
          </p>
          <ul>
            <li>
              <strong>Un seul RFR pour le foyer :</strong> en couple, les revenus des deux conjoints
              sont additionnés.
            </li>
            <li>
              <strong>Un RFR ancien :</strong> le taux appliqué en 2026 repose sur l'avis de 2025 ;
              un changement de revenus se répercute avec un décalage.
            </li>
            <li>
              <strong>Un revenu exceptionnel :</strong> vente d'un bien, rachat d'assurance-vie ou
              sortie de PER en capital peuvent suffire à faire changer de niveau deux ans plus
              tard (le RFR d'une année sert au taux de CSG de l'année N + 2).
            </li>
          </ul>

          <h2 id="franchissement">Que se passe-t-il quand on franchit un seuil ?</h2>
          <p>
            Selon la fiche F2971, le passage du taux réduit au taux médian ou normal ne s'applique
            que si le revenu fiscal de référence a dépassé le plafond du taux réduit pendant{" "}
            {C.anneesConsecutivesFranchissement} années consécutives. Cette règle de lissage évite
            qu'un seul pic de revenus vous fasse changer de taux. Elle ne joue pas à la baisse, et la
            fiche ne la mentionne pas pour les autres passages (du taux zéro au taux réduit, du
            taux médian au taux normal).
          </p>
          <ul>
            <li>
              <strong>Franchissement ponctuel :</strong> un seul dépassement du plafond du taux
              réduit n'entraîne pas, en principe, de hausse immédiate.
            </li>
            <li>
              <strong>Dépassement répété :</strong> après {C.anneesConsecutivesFranchissement} années
              consécutives, le taux médian ou normal s'applique.
            </li>
            <li>
              <strong>Retour sous le seuil :</strong> le taux repasse au niveau correspondant au
              RFR de référence, avec le décalage habituel d'avis d'imposition.
            </li>
          </ul>
          <p>
            Regardez donc votre RFR avant une vente immobilière, un rachat d'assurance-vie ou la
            sortie d'un PER en capital. Pour savoir sur quel placement prendre l'argent en
            premier, lisez notre guide sur{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>

          <h2 id="exemple">Exemple chiffré : l'effet d'un changement de taux</h2>
          <div className="note">
            <p>
              Exemple fictif, calculé avec les taux et les seuils présentés plus haut.
            </p>
          </div>
          <p>
            Une retraitée perçoit une pension brute de {euros(pension)} par mois ; son RFR de
            référence est de {euros(C.rfrMedianExemple)} pour une part, dans la tranche du taux
            médian. Si le RFR dépasse {euros(S.median)} (par exemple {euros(C.rfrAuDessusExemple)}),
            elle passe au taux normal.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Niveau</th>
                  <th>Calcul mensuel</th>
                  <th>Prélevé par mois</th>
                  <th>Prélevé par an</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Taux réduit ({pc(totReduit)})</td>
                  <td>{euros(pension)} × {pc(totReduit)}</td>
                  <td>{eur2(mensuelReduit)}</td>
                  <td>{eur2(r2(mensuelReduit * 12))}</td>
                </tr>
                <tr>
                  <td>Taux médian ({pc(totMedian)})</td>
                  <td>{euros(pension)} × {pc(totMedian)}</td>
                  <td>{eur2(mensuelMedian)}</td>
                  <td>{eur2(annuelMedian)}</td>
                </tr>
                <tr>
                  <td>Taux normal ({pc(totNormal)})</td>
                  <td>{euros(pension)} × {pc(totNormal)}</td>
                  <td>{eur2(mensuelNormal)}</td>
                  <td>{eur2(annuelNormal)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Sur cette pension, passer du taux médian au taux normal coûte {eur2(ecartAnnuel)} par an.
            Passer du taux réduit au taux médian en coûterait {eur2(ecartReduitMedianAnnuel)}. Ces
            montants sont calculés avant l'impôt sur le revenu, dont la base est réduite de la
            part déductible de la CSG. Près d'un seuil, quelques centaines d'euros de RFR en plus
            peuvent donc coûter davantage que l'impôt supplémentaire correspondant. C'est une
            bonne raison d'étaler une opération importante sur plusieurs années.
          </p>

          <h2 id="erreur">Que faire si le taux appliqué semble faux ?</h2>
          <p>
            C'est l'administration fiscale qui transmet le niveau de taux aux caisses. L'erreur peut
            venir d'un avis d'imposition mal pris en compte, d'un changement de situation non
            transmis ou d'un revenu rectifié après coup. Adressez-vous à votre caisse (Assurance
            retraite, Agirc-Arrco) avec votre avis d'imposition, et au centre des impôts si votre
            RFR a été rectifié.
          </p>
          <ul>
            <li>Joindre l'avis d'imposition et le relevé de pension concerné.</li>
            <li>Demander par écrit le niveau de taux appliqué et la date de sa prise en compte.</li>
            <li>
              Si le taux est confirmé à tort, saisir le service de réclamation de la caisse puis,
              en dernier recours, le médiateur compétent.
            </li>
          </ul>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Confondre revenu imposable et revenu fiscal de référence.</strong> Seul le RFR
              sert à fixer le taux.
            </li>
            <li>
              <strong>Ignorer l'effet d'une opération ponctuelle.</strong> Une plus-value ou un
              rachat peut faire basculer le taux deux ans plus tard.
            </li>
            <li>
              <strong>Oublier les parts supplémentaires.</strong> Les seuils augmentent avec le
              quotient familial : ne comparez pas avec le seuil d'une part si vous êtes en couple.
            </li>
            <li>
              <strong>Utiliser des seuils périmés.</strong> Ils sont révisés chaque année ; les
              tableaux trouvés en ligne datent parfois de plusieurs années.
            </li>
            <li>
              <strong>Attendre un effet immédiat.</strong> Le taux suit l'avis d'imposition avec
              un décalage : un écart de quelques mois est normal.
            </li>
          </ul>

          <h2 id="quand">Faut-il réagir ou attendre ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Agir quand…</th>
                  <th>Attendre quand…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Le taux de votre relevé ne correspond pas à votre RFR et aux seuils officiels</td>
                  <td>Le taux est cohérent avec l'avis d'imposition de référence</td>
                </tr>
                <tr>
                  <td>Vous envisagez une vente ou un rachat qui ferait franchir un seuil</td>
                  <td>Le dépassement est déjà ponctuel et seul le taux réduit était concerné</td>
                </tr>
                <tr>
                  <td>Votre situation de famille a changé (veuvage, divorce, parts)</td>
                  <td>Rien n'a changé depuis le dernier avis</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Quel est le taux de CSG sur les pensions de retraite en 2026 ?</h3>
          <p>
            Quatre niveaux : taux zéro, réduit ({pc(C.reduit.csg)}), médian ({pc(C.median.csg)}) et
            normal ({pc(C.normal.csg)}), selon le revenu fiscal de référence (service-public.gouv.fr,
            F2971). La CRDS ({pc(C.median.crds)}) et la Casa s'y ajoutent selon le niveau.
          </p>

          <h3>Comment calculer son taux de CSG de retraité ?</h3>
          <p>
            Relevez le revenu fiscal de référence de l'avis d'imposition de référence et le nombre
            de parts, puis comparez-les au tableau des seuils de la fiche F2971.
          </p>

          <h3>Quel seuil de revenu pour le taux réduit de CSG retraite ?</h3>
          <p>
            Pour une part, le taux réduit s'applique de {euros(S.zero + 1)} à {euros(S.reduit)} de
            RFR 2024 ; les seuils augmentent par quart de part supplémentaire.
          </p>

          <h3>Pourquoi mon taux de CSG a-t-il augmenté ?</h3>
          <p>
            Le plus souvent parce que votre RFR a franchi un seuil sur l'avis d'imposition de
            référence. Pour le passage du taux réduit au taux médian ou normal, deux années
            consécutives au-dessus du plafond sont nécessaires.
          </p>

          <h3>Les pensions de retraite sont-elles exonérées de CSG ?</h3>
          <p>
            Oui, pour les foyers dont le RFR est sous le seuil du taux zéro, et pour quelques
            pensions particulières (retraite du combattant, pension militaire d'invalidité).
          </p>

          <h3>La CSG sur la retraite est-elle déductible des impôts ?</h3>
          <p>
            En partie : une fraction de la CSG est déductible du revenu imposable ({pc(C.median.csgDeductible)}{" "}
            au taux médian, {pc(C.normal.csgDeductible)} au taux normal).
          </p>

          <h3>Le taux de CSG est-il le même pour un couple ?</h3>
          <p>
            Oui : le taux s'apprécie sur le RFR du foyer, avec ses parts. Les deux conjoints ont donc
            le même niveau, même si leurs pensions diffèrent.
          </p>

          <h3>Comment contester un taux de CSG retraite erroné ?</h3>
          <p>
            Contactez votre caisse avec l'avis d'imposition et le relevé de pension, et demandez
            le niveau de taux transmis par l'administration fiscale. Si le désaccord persiste, vous
            pouvez déposer une réclamation, puis saisir le médiateur.
          </p>

          <h2 id="synthese">Avant une vente ou un retrait important</h2>
          <p>
            Vous avez une certaine prise sur ce taux, puisqu'il suit votre RFR avec deux ans de
            décalage. Une vente immobilière ou une sortie de PER en capital mal calibrée peut
            coûter bien plus en CSG et en impôt que le gain attendu. Si vous êtes proche d'un
            seuil, calculez aussi ce que donnerait la même opération étalée sur plusieurs années :
            elle est parfois moins coûteuse.
          </p>
          <p>
            Le <a href="/simulateur-retraite">simulateur de retraite</a> vous aide à estimer vos
            revenus, et{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">notre guide complet pour préparer sa retraite</a>{" "}
            traite le reste de la fiscalité. Vous prévoyez une sortie d'épargne et vous voulez en
            mesurer l'effet sur votre RFR ? Parlons-en avant, lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/declarer-pension-de-retraite-impots-abattement">Déclarer sa pension de retraite aux impôts</a></li>
            <li><a href="/guide/ordre-de-decaissement-retraite">Ordre de décaissement de l'épargne à la retraite</a></li>
            <li><a href="/guide/fiscalite-sortie-per">Fiscalité de la sortie du PER</a></li>
            <li><a href="/guide/immobilier-a-la-retraite-revenus-transmission">Immobilier à la retraite : revenus et transmission</a></li>
          </ul>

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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : c'est
              l'administration qui fixe le taux applicable à votre pension. Les seuils et taux cités
              sont ceux de la fiche officielle consultée en novembre 2026 ; ils sont révisés chaque
              année, confirmez-les avant toute décision.
            </p>
          </div>
          <p>
            À lire aussi : le <a href="/retraite-par-capitalisation">guide de la retraite par capitalisation</a> et l'<a href="/salaries">espace salariés</a>.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Une vente ou un gros retrait en vue ? Vérifiez d'abord l'effet sur votre CSG." />
    </>
  );
}
