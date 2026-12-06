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
          <span className="eyebrow">Guide pratique · Fiscalité de la retraite</span>
          <h1>CSG sur la retraite : quel taux selon votre revenu fiscal ?</h1>
          <p className="sub">
            Exonéré, {pc(C.reduit.csg)}, {pc(C.median.csg)} ou {pc(C.normal.csg)} : comment le taux
            est choisi, comment le lire sur son avis d'imposition et ce qui se passe quand on
            franchit un seuil. Mis à jour le {C.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le taux de CSG appliqué à votre pension ne dépend pas
              de son montant mais du revenu fiscal de référence (RFR) de votre foyer d'il y a deux
              ans (en 2026, le RFR 2024, qui figure sur l'avis d'imposition reçu en 2025). Quatre niveaux existent : taux zéro, taux
              réduit ({pc(C.reduit.csg)}), taux médian ({pc(C.median.csg)}) et taux normal (
              {pc(C.normal.csg)}), auxquels s'ajoutent la CRDS ({pc(C.median.crds)}) et, selon le
              cas, la Casa ({pc(C.median.casa)}). Pour une personne seule, les seuils de la fiche
              officielle sont de {euros(S.zero)}, {euros(S.reduit)} et {euros(S.median)} (revenu
              fiscal de référence 2024). Le premier réflexe en cas de doute : comparer le RFR de
              votre avis d'imposition avec ces seuils, puis le taux de votre relevé de pension.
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
              <li><a href="#quand">Quand agir, quand attendre ?</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Gérard et Martine, un couple de retraités (cas composite, sans lien avec une situation
            réelle), ouvrent leur relevé de pension de décembre. Le prélèvement a augmenté de
            quelques dizaines d'euros par mois alors que la pension n'a pas bougé. Le courrier de
            la caisse évoque « un changement de taux de CSG ». Ils se demandent si c'est normal, si
            ce taux est définitif, et si leur revenu fiscal de référence, qui a monté après la vente
            d'un bien, y est pour quelque chose.
          </p>
          <p>
            Ce guide répond à cette situation précise : identifier son taux, comprendre pourquoi il
            change et savoir quoi vérifier. Il ne traite pas de la déclaration de la pension
            elle-même, vue dans notre guide sur{" "}
            <a href="/guide/declarer-pension-de-retraite-impots-abattement">la déclaration de la pension de retraite</a>,
            ni de la CSG sur les revenus du patrimoine, qui suit des règles différentes.
          </p>

          <h2 id="taux">Quels sont les taux de CSG, CRDS et Casa sur la retraite ?</h2>
          <p>
            Selon service-public.gouv.fr (fiche F2971, vérifiée le 1er décembre 2026), les
            prélèvements s'appliquent à la totalité de la pension, selon quatre niveaux. La CSG
            comporte une part déductible du revenu imposable, ce qui atténue un peu le coût réel.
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
            Ces seuils sont révisés chaque année : relisez la fiche avant de vous appuyer sur un
            chiffre. Le taux est apprécié pour le foyer fiscal, sur son RFR, et non pour chaque
            retraité pris isolément.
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
            Le revenu fiscal de référence est mentionné dans l'encadré récapitulatif de l'avis,
            avec le nombre de parts. Il ne se confond ni avec le revenu net imposable (après
            abattement sur les pensions) ni avec l'impôt à payer : il réintègre
            certains revenus exonérés ou taxés à un taux forfaitaire. Les plus-values, les revenus
            de placement à taux forfaitaire ou certains rachats peuvent donc le faire monter sans
            que la pension bouge.
          </p>
          <ul>
            <li>
              <strong>Un seul RFR pour le foyer :</strong> en couple, les deux revenus sont
              additionnés ; les deux conjoints partagent le même taux de CSG.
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
            qu'un pic de revenus isolé fasse basculer durablement le retraité. Elle ne joue pas
            à la baisse, et la fiche ne la mentionne pas pour les autres passages (du taux zéro
            au taux réduit, du taux médian au taux normal) : relisez-la pour votre situation.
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
            Cette mécanique incite à regarder le RFR avant une opération qui le gonflerait, comme
            une vente immobilière, un rachat d'assurance-vie ou la sortie d'un PER en capital :
            voir notre guide sur{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a> pour
            comparer les enveloppes.
          </p>

          <h2 id="exemple">Exemple chiffré : l'effet d'un changement de taux</h2>
          <div className="note">
            <p>
              Les montants ci-dessous sont des hypothèses d'illustration, sans lien avec un cas
              réel. Ils ne constituent ni une prévision ni un conseil personnalisé.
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
            Lecture : le passage du taux médian au taux normal coûte {eur2(ecartAnnuel)} par an sur
            cette pension ; le passage du taux réduit au taux médian en coûterait{" "}
            {eur2(ecartReduitMedianAnnuel)}. Ces montants s'appliquent à la pension brute avant
            l'impôt sur le revenu, dont la base est réduite de la part déductible de la CSG. Un
            relèvement du RFR de quelques centaines d'euros au voisinage d'un seuil peut donc
            coûter davantage que l'impôt supplémentaire correspondant, d'où l'intérêt de lisser
            une opération importante sur plusieurs années.
          </p>

          <h2 id="erreur">Que faire si le taux appliqué semble faux ?</h2>
          <p>
            Les caisses reçoivent le niveau de taux de l'administration fiscale ; une erreur
            peut venir d'un avis d'imposition mal pris en compte, d'un changement de situation
            non transmis ou d'un revenu rectifié après coup. Les démarches se font auprès de la
            caisse (Assurance retraite, Agirc-Arrco), avec l'avis d'imposition en main, et auprès du
            centre des impôts en cas de rectification du RFR.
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
              <strong>Confondre revenu imposable et revenu fiscal de référence.</strong> C'est le
              RFR qui compte, pas la pension seule.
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
              un décalage ; ne vous alarmez pas d'un écart de quelques mois.
            </li>
          </ul>

          <h2 id="quand">Quand agir, quand attendre ?</h2>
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
            le niveau de taux transmis par l'administration fiscale. En cas de désaccord persistant,
            la voie de la réclamation puis du médiateur reste ouverte.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le taux de CSG sur une pension est moins une affaire de montant que d'historique de
            revenus : il suit le RFR avec deux ans de décalage, et il se pilote dans une certaine
            mesure. Une vente immobilière ou une sortie de PER en capital, mal calibrée, peut
            coûter bien plus en CSG et en impôt que le gain attendu ; une opération étalée sur
            plusieurs années est parfois plus neutre. C'est au cas par cas que cela se juge.
          </p>
          <p>
            Pour mesurer l'effet global de ces prélèvements sur votre niveau de vie, le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> pose un cadre, et{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">notre guide complet pour préparer sa retraite</a>{" "}
            replace la fiscalité dans l'ensemble. Si vous voulez examiner l'impact d'une sortie
            d'épargne sur votre RFR, le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> permet d'en
            discuter avant d'agir.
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : le taux
              applicable à votre pension est fixé à partir de votre situation fiscale par
              l'administration. Les seuils et taux cités sont ceux de la fiche officielle consultée
              en novembre 2026 ; ils sont révisés chaque année et sont à confirmer avant toute
              décision. Les cas chiffrés sont des illustrations pédagogiques. Les placements
              financiers présentent un risque de perte en capital ; les performances passées ne
              préjugent pas des performances futures.
            </p>
          </div>
          <p>
            Pour prolonger cette lecture : le <a href="/retraite-par-capitalisation">panorama de la retraite par capitalisation</a> et l'<a href="/salaries">espace salariés</a>. Ces outils et pages sont informatifs et ne constituent pas un conseil personnalisé.
          </p>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Le taux de CSG suit votre revenu fiscal : anticipez avant de sortir de l'épargne." />
    </>
  );
}
