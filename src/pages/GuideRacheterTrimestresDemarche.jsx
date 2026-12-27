import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  REGIME_GENERAL,
  PER_PLAFOND,
  V4_RACHAT_TRIMESTRES,
  V4_RACHAT_OU_PER,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const G = V4_RACHAT_TRIMESTRES;
const X = V4_RACHAT_OU_PER;
const plafond = REGIME_GENERAL.rachatTrimestresPlafond;
const abattement = PER_PLAFOND.tauxAbattementFraisProfessionnels; // 10 %

// ---- Exemple chiffré : devis FICTIF étalé sur 3 ans ----
// Le rachat se déduit de la rémunération brute (CGI art. 83, 1°), avant l'abattement forfaitaire
// de 10 % : le revenu imposable baisse de 90 % du versement pour un salarié au forfait.
const devis = X.devisHypothetiqueTotal;
const anneesEtalement = G.echelonnement2a8Trimestres[1]; // 3
const mensualite = devis / (anneesEtalement * 12);
const versementAnnuel = devis / anneesEtalement;
const baisseRevenuAnnuelle = (versementAnnuel * (100 - abattement)) / 100;
const economieAnnuelle = (baisseRevenuAnnuelle * X.tmiEntree) / 100;
const economieTotale = economieAnnuelle * anneesEtalement;
const coutNet = devis - economieTotale;

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Retraite du salarié dans le secteur privé : rachat de trimestres. Fiche F32743, vérifiée le 1er janvier 2026 : périodes rachetables, options, délai de réponse, étalement, déduction, plafond",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F32743",
  },
  {
    label:
      "L'Assurance retraite — Racheter des trimestres : simulateur et démarche",
    url: "https://www.lassuranceretraite.fr/portail-info/home/actif/ma-carriere/rachat-trimestres-retraite.html",
  },
  {
    label:
      "Info Retraite — portail officiel inter-régimes : relevé de carrière et estimation de la pension",
    url: "https://www.info-retraite.fr",
  },
  {
    label:
      "BOFiP — BOI-IR-BASE-20-60-10, § 150 à 160 : les rachats de cotisations de retraite sont déductibles de la rémunération brute de l'année du rachat (CGI, art. 83, 1°)",
    url: "https://bofip.impots.gouv.fr/node/4551",
  },
  {
    label: "Impots.gouv.fr — portail de la déclaration de revenus",
    url: "https://www.impots.gouv.fr",
  },
  {
    label:
      "Service-Public.gouv.fr — À partir de quel âge un salarié peut-il partir en retraite ? Fiche F14043, vérifiée le 14 août 2026",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043",
  },
  {
    label: "Légifrance — Code de la sécurité sociale et Code général des impôts (textes en vigueur)",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideRacheterTrimestresDemarche() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Rachat de trimestres</span>
          <h1>Racheter des trimestres : la démarche, l'option à choisir et la déduction fiscale</h1>
          <p className="sub">
            À qui s'adresser, quelle option cocher, comment étaler le paiement et comment déduire la
            somme de vos impôts. Mis à jour en {G.maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> le rachat de trimestres, ou « versement pour la
              retraite », se demande à la Carsat après une simulation sur le site de l'Assurance
              retraite. L'option 1 améliore seulement le taux de la pension ; l'option 2 améliore
              aussi la durée d'assurance. Sans réponse de la caisse dans
              les {G.delaiReponseCaisseMois} mois, la demande est rejetée. Si elle est acceptée, vous
              confirmez puis vous payez, en une fois ou par prélèvements échelonnés
              (de {G.echelonnement2a8Trimestres[0]} à {G.echelonnement2a8Trimestres[1]} ans pour 2 à
              8 trimestres). Les sommes versées sont déductibles du salaire imposable, sans plafond.
              Le total ne peut pas dépasser {plafond} trimestres hors stages.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#conditions">Peut-on racheter ses trimestres ?</a></li>
              <li><a href="#etapes">Comment racheter des trimestres, étape par étape ?</a></li>
              <li><a href="#option">Quelle option choisir : taux seul, ou taux et durée ?</a></li>
              <li><a href="#etalement">Peut-on payer en plusieurs fois ?</a></li>
              <li><a href="#deduction">Le rachat est-il déductible des impôts ?</a></li>
              <li><a href="#exemple">Exemple chiffré : un devis fictif étalé sur 3 ans</a></li>
              <li><a href="#checklist">Check-list et documents</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#quand">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Comment décider</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons un exemple inventé. Nadia, salariée, a 59 ans. Son relevé de carrière affiche des
            années d'études et deux années incomplètes. Elle a entendu parler du rachat de
            trimestres, mais ne sait ni à qui s'adresser, ni quelle option cocher, ni comment
            déclarer la déduction.
          </p>
          <p>
            Nous suivons ici la <strong>procédure</strong>. Le <em>prix</em> d'un trimestre et le
            calcul du seuil de rentabilité sont dans{" "}
            <a href="/guide/combien-coute-rachat-trimestres-retraite">notre guide sur le coût du rachat de trimestres</a>.
            Pour comparer l'opération à un PER, voir{" "}
            <a href="/guide/rachat-de-trimestres-ou-per-que-choisir">rachat de trimestres ou PER</a>.
            Tout ce qui suit concerne les salariés du régime général ; les autres guides qui leur
            sont destinés se trouvent dans l'<a href="/salaries">espace salariés</a>.
          </p>

          <p>Les libéraux relèvent de caisses propres : voir <Link to="/professions-liberales/rachat-trimestres-points-liberaux">racheter des trimestres ou des points quand on est libéral</Link>.</p>
          <h2 id="conditions">Peut-on racheter ses trimestres ?</h2>
          <p>
            Deux sortes de périodes se rachètent en général : les années d'études supérieures ayant
            donné lieu à un diplôme, et les années incomplètes, avec moins de 4 trimestres validés
            (fiche F32743 de service-public.gouv.fr). Dans les deux cas, il faut avoir au
            moins {G.ageMinEtudesEtIncompletes} ans, ne pas encore avoir atteint {G.ageMaxRachat}{" "}
            ans, et ne pas avoir demandé sa pension. Les stages en entreprise obéissent à des règles
            distinctes, avec un plafond séparé de {G.plafondTrimestresStages} trimestres.
          </p>
          <p>
            Le plafond est de {plafond} trimestres au total hors stages, et de{" "}
            {G.trimestresMaxParAnneeCivile} trimestres par année civile concernée.
          </p>
          <p>
            Avant de payer quoi que ce soit, vérifiez que le trimestre manquant ne vient pas d'une
            simple erreur de report. Dans ce cas, la régularisation sur justificatifs est gratuite (voir{" "}
            <a href="/guide/reconstitution-de-carriere-demande-justificatifs">la reconstitution de carrière</a>{" "}
            et <a href="/guide/verifier-releve-de-carriere-retraite">la vérification du relevé</a>).
          </p>

          <h2 id="etapes">Comment racheter des trimestres, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Faire le point sur le relevé.</strong> Téléchargez-le sur info-retraite.fr et
              repérez les trimestres manquants et leur effet sur la{" "}
              <a href="/guide/surcote-decote-retraite">décote</a>. Si vous avez déjà la durée
              d'assurance requise, le rachat n'apporte rien.
            </li>
            <li>
              <strong>Simuler sur le site de l'Assurance retraite.</strong> Le simulateur donne le
              montant à payer selon votre âge, vos revenus récents et l'option retenue. Ne vous fiez
              à aucun autre chiffre.
            </li>
            <li>
              <strong>Choisir l'option</strong> (voir plus bas) et le nombre de trimestres.
            </li>
            <li>
              <strong>Envoyer le formulaire de demande</strong> à la Carsat, avec les justificatifs
              (diplôme pour les études, pièces d'identité). La caisse vous indique s'il faut passer
              par l'espace personnel ou par courrier.
            </li>
            <li>
              <strong>Attendre la réponse.</strong> La Carsat vérifie les conditions. Si elle ne
              répond pas dans les {G.delaiReponseCaisseMois} mois suivant la réception de la demande,
              cela vaut rejet (F32743).
            </li>
            <li>
              <strong>Recevoir l'« évaluation de versement pour la retraite »</strong> puis renvoyer
              le formulaire de confirmation, en choisissant le mode de paiement.
            </li>
            <li>
              <strong>Payer</strong> (comptant ou échelonné) et conserver les justificatifs de
              paiement.
            </li>
            <li>
              <strong>Déclarer la déduction</strong> l'année concernée et vérifier, au relevé
              suivant, que les trimestres sont bien pris en compte.
            </li>
          </ol>

          <h2 id="option">Quelle option choisir : taux seul, ou taux et durée ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Option</th>
                  <th>Les trimestres comptent pour…</th>
                  <th>Plutôt adaptée si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Option 1</td>
                  <td>Le taux de liquidation (limiter la décote)</td>
                  <td>Votre objectif est surtout d'éviter ou de réduire une décote</td>
                </tr>
                <tr>
                  <td>Option 2</td>
                  <td>Le taux de liquidation et la durée d'assurance</td>
                  <td>Vous voulez aussi augmenter votre durée d'assurance ; elle est plus chère</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le choix est définitif une fois la demande confirmée. Si vous cherchez seulement à
            limiter une décote, l'option 1 suffit.
          </p>
          <p>
            N'achetez pas de trimestres pour obtenir un départ anticipé. La fiche officielle précise que les
            trimestres rachetés ne sont pas pris en compte pour ouvrir le droit à une retraite
            anticipée. Pour la{" "}
            <a href="/guide/retraite-anticipee-carriere-longue-conditions">carrière longue</a>, les
            versements au titre des études ou des années incomplètes demandés depuis le{" "}
            {G.dateExclusionCarriereLongue} ne comptent pas comme cotisés.
          </p>
          <p>
            Le rachat au régime général n'ajoute pas non plus de points Agirc-Arrco. Un rachat de
            points distinct, réservé aux périodes rachetées au régime général, se demande à
            l'Agirc-Arrco. En revanche, atteindre le taux plein au régime de base supprime la
            minoration de la complémentaire liée aux trimestres manquants.
          </p>

          <h2 id="etalement">Peut-on payer en plusieurs fois ?</h2>
          <p>
            Oui, par prélèvements mensuels. Pour 2 à 8 trimestres rachetés (études ou années
            incomplètes), l'étalement va de {G.echelonnement2a8Trimestres[0]}{" "}
            à {G.echelonnement2a8Trimestres[1]} ans ; à partir de 9 trimestres, il se fait sur{" "}
            {G.echelonnement9aPlusTrimestres.join(", ")} ans (fiche F32743). Au-delà d'un an, le solde
            restant dû est majoré chaque année selon l'évolution prévisionnelle des prix, et vous
            payez donc plus que le devis initial. Demandez à la caisse le taux applicable et
            le montant total de l'échéancier avant de choisir.
          </p>

          <h2 id="deduction">Le rachat est-il déductible des impôts ?</h2>
          <p>
            Oui, sans plafond. Les sommes versées pour les études, les années incomplètes et les
            stages sont déductibles du revenu imposable (F32743). Pour un salarié, elles se
            déduisent de la rémunération brute de l'année du versement (BOFiP,
            BOI-IR-BASE-20-60-10, § 150), donc avant l'abattement forfaitaire de {abattement} % pour
            frais professionnels. Si vous êtes au forfait, votre revenu imposable baisse
            d'environ {100 - abattement} % du versement ; aux frais réels, de la totalité. Sans
            salaire, la déduction se fait sur les pensions, puis sur le revenu global.
          </p>
          <p>
            Si vous payez en plusieurs fois, vous déduisez chaque année ce que vous avez
            effectivement versé. Gardez les attestations de paiement de la caisse et vérifiez la case
            à remplir dans la notice de la déclaration, sur impots.gouv.fr.
          </p>
          <p>
            L'économie dépend de votre tranche marginale d'imposition, et vous n'en profitez qu'une
            fois. Elle ne suffit pas à rendre le rachat rentable : le reste du gain doit venir de la
            pension (voir{" "}
            <a href="/guide/combien-coute-rachat-trimestres-retraite">le seuil de rentabilité</a>).
          </p>

          <h2 id="exemple">Exemple chiffré : un devis fictif étalé sur 3 ans</h2>
          <div className="note">
            <p>
              Le devis ci-dessous est entièrement fictif. Seul le simulateur officiel donne le tarif
              réel. La majoration de l'échéancier n'est pas prise en compte.
            </p>
          </div>
          <p>
            Nadia reçoit un devis de {euros(devis)} pour {X.trimestresRachetesExemple} trimestres,
            avec une tranche marginale de {X.tmiEntree} % ; elle déclare ses salaires avec
            l'abattement forfaitaire de {abattement} %. Elle choisit un étalement sur{" "}
            {anneesEtalement} ans.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Poste</th><th>Calcul</th><th>Résultat</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Mensualité (hors majoration)</td>
                  <td>{euros(devis)} ÷ ({anneesEtalement} × 12)</td>
                  <td>{euros(mensualite)}</td>
                </tr>
                <tr>
                  <td>Versement annuel déductible</td>
                  <td>{euros(devis)} ÷ {anneesEtalement}</td>
                  <td>{euros(versementAnnuel)}</td>
                </tr>
                <tr>
                  <td>Baisse du revenu imposable (après abattement de {abattement} %)</td>
                  <td>{euros(versementAnnuel)} × {100 - abattement} %</td>
                  <td>{euros(baisseRevenuAnnuelle)}</td>
                </tr>
                <tr>
                  <td>Économie d'impôt annuelle</td>
                  <td>{euros(baisseRevenuAnnuelle)} × {X.tmiEntree} %</td>
                  <td>{euros(economieAnnuelle)}</td>
                </tr>
                <tr>
                  <td>Économie d'impôt sur {anneesEtalement} ans</td>
                  <td>{euros(economieAnnuelle)} × {anneesEtalement}</td>
                  <td>{euros(economieTotale)}</td>
                </tr>
                <tr>
                  <td><strong>Coût net après déduction</strong></td>
                  <td>{euros(devis)} − {euros(economieTotale)}</td>
                  <td><strong>{euros(coutNet)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Nadia doit maintenant comparer ces {euros(coutNet)} à ce que le rachat lui rapportera en
            pension, et pendant combien de temps, avec le chiffre réel du simulateur.
          </p>

          <h2 id="checklist">Check-list et documents</h2>
          <ul>
            <li>Relevé de carrière tous régimes, trimestres manquants identifiés.</li>
            <li>Simulation officielle imprimée pour chaque option envisagée.</li>
            <li>Formulaire de demande adapté à votre cas (études ou années incomplètes).</li>
            <li>Diplôme ou justificatifs de la période, pièce d'identité.</li>
            <li>Évaluation de versement reçue, formulaire de confirmation renvoyé.</li>
            <li>Attestations de paiement, pour la déclaration d'impôts.</li>
          </ul>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Racheter ce qui n'est pas manquant.</strong> Un trimestre absent par erreur se
              rétablit gratuitement sur justificatifs.
            </li>
            <li>
              <strong>Attendre d'avoir demandé sa pension.</strong> Le rachat n'est plus possible
              une fois la pension demandée.
            </li>
            <li>
              <strong>Choisir l'option 2 « par sécurité ».</strong> Elle coûte plus cher. Ne la prenez
              que si vous voulez augmenter votre durée d'assurance.
            </li>
            <li>
              <strong>Oublier la majoration de l'étalement.</strong> Au-delà d'un an, le coût total
              augmente.
            </li>
            <li>
              <strong>Racheter pour la seule déduction.</strong> Elle ne rembourse qu'une partie du
              prix.
            </li>
            <li>
              <strong>Confirmer trop vite.</strong> Le versement est définitif : pas de rétractation
              une fois la demande confirmée, sauf règle contraire de la caisse.
            </li>
          </ul>

          <h2 id="quand">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Ça vaut le coup quand…</th><th>À éviter ou à approfondir quand…</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td>Une décote chiffrée est identifiée et le devis est bas au regard du gain de pension</td>
                  <td>La durée d'assurance est déjà atteinte, ou le trimestre manquant est une erreur à corriger</td>
                </tr>
                <tr>
                  <td>Vous êtes fortement imposé et encore loin de la retraite : vous pouvez étaler</td>
                  <td>Vous partez très prochainement et la pension est déjà demandée</td>
                </tr>
                <tr>
                  <td>Vous avez comparé avec une autre épargne (PER, assurance-vie)</td>
                  <td>Vous cherchez à transmettre un capital : un rachat ne se transmet pas</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Comment racheter des trimestres de retraite ?</h3>
          <p>
            Simulez sur le site de l'Assurance retraite, choisissez l'option, adressez la demande à
            la Carsat, attendez sa réponse (jusqu'à {G.delaiReponseCaisseMois} mois), confirmez puis
            payez.
          </p>

          <h3>À qui s'adresser pour un rachat de trimestres ?</h3>
          <p>
            À la Carsat de votre région pour le régime général. Les autres régimes (fonctionnaires,
            indépendants, professions libérales) ont leurs propres règles : adressez-vous à la caisse
            concernée.
          </p>

          <h3>Quelle option choisir pour le rachat de trimestres ?</h3>
          <p>
            L'option 1 si vous voulez limiter la décote. L'option 2, plus chère, si la durée
            d'assurance compte aussi pour vous. Faites la simulation pour les deux avant de décider.
          </p>

          <h3>Le rachat de trimestres est-il déductible des impôts ?</h3>
          <p>
            Oui, sans plafond, pour les études, les années incomplètes et les stages : pour un
            salarié, du salaire imposable de l'année du versement. Gardez les attestations de la
            caisse.
          </p>

          <h3>Peut-on racheter ses trimestres en plusieurs fois ?</h3>
          <p>
            Oui, par prélèvements mensuels de {G.echelonnement2a8Trimestres[0]} à{" "}
            {G.echelonnement2a8Trimestres[1]} ans pour 2 à 8 trimestres (et jusqu'à{" "}
            {G.echelonnement9aPlusTrimestres[G.echelonnement9aPlusTrimestres.length - 1]} ans à partir
            de 9 trimestres), avec une majoration annuelle du solde au-delà d'un an.
          </p>

          <h3>Rachat de trimestres avant 40 ans, est-ce intéressant ?</h3>
          <p>
            Pas toujours. Le tarif dépend de votre âge au moment de la demande et de la tranche d'âge
            du barème officiel : seul le simulateur donne le montant. À cet âge, la retraite est
            encore loin. Comparez avec ce que la même somme pourrait devenir si vous l'épargniez.
          </p>

          <h3>Le rachat de trimestres compte-t-il pour la carrière longue ?</h3>
          <p>
            En règle générale, non : les trimestres rachetés ne sont pas pris en compte pour ouvrir
            le droit à une retraite anticipée (F32743), et les versements pour études ou années
            incomplètes demandés depuis le {G.dateExclusionCarriereLongue} ne comptent pas comme
            cotisés. Demandez la confirmation écrite à la caisse avant tout paiement.
          </p>

          <h3>Peut-on se faire rembourser un rachat de trimestres ?</h3>
          <p>
            Le versement est en principe définitif. Renseignez-vous auprès de la caisse sur les cas
            particuliers avant de confirmer.
          </p>

          <h2 id="synthese">Comment décider</h2>
          <p>
            Remplir le dossier est la partie facile. Le choix se fait sur deux chiffres : le coût net
            du rachat après déduction, et le supplément de pension attendu.
          </p>
          <p>
            Avec la même somme, vous pourriez aussi épargner, par exemple sur{" "}
            <a href="/strategies/per">un PER</a>. La{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a> ne garantit
            toutefois aucun résultat, et le capital peut être perdu. Le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> et le{" "}
            <a href="/guide/preparer-sa-retraite-guide-complet">guide complet pour préparer sa retraite</a>{" "}
            vous aideront à estimer ce qu'il vous manque. Si vous avez déjà un devis de la Carsat,
            nous pouvons le regarder avec vous lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
          </p>

          <h2 id="lire-aussi">À lire aussi</h2>
          <ul>
            <li><a href="/guide/combien-coute-rachat-trimestres-retraite">Combien coûte le rachat de trimestres ?</a></li>
            <li><a href="/guide/rachat-de-trimestres-ou-per-que-choisir">Rachat de trimestres ou PER : que choisir ?</a></li>
            <li><a href="/guide/surcote-decote-retraite">Surcote et décote</a></li>
            <li><a href="/guide/age-de-depart-retraite-trimestres-duree-assurance">Âge de départ, trimestres et durée d'assurance</a></li>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : votre caisse
              de retraite est seule compétente pour fixer le montant et les conditions d'un rachat.
              Les règles citées sont celles en vigueur en novembre 2026 et peuvent évoluer. Les
              placements en unités de compte présentent un risque de perte en capital ; les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Racheter des trimestres ou épargner autrement : on chiffre les deux avant de décider." />
    </>
  );
}
