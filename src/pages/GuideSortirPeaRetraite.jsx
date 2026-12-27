import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  DECUMULATION,
  ENVELOPPES_NOV2026,
  FISCALITE,
  V3_PEA_RETRAITE,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const R = V3_PEA_RETRAITE;
const tauxPS = FISCALITE.prelevementsSociaux.pea; // 18,6 %
const tauxIR = FISCALITE.pfuIR; // 12,8 % avant 5 ans
const delai = FISCALITE.peaExonerationIRApres; // 5 ans
const plafond = ENVELOPPES_NOV2026.peaPlafondVersements;
const tauxConversion = DECUMULATION.tauxConversionRente65.defaut;
const rendement = DECUMULATION.rendementCapitalPendantRetraits;

const r2 = (n) => Math.round(n * 100) / 100;
const de = (base, taux) => r2((base * taux) / 100);
const eur = (n) =>
  Number.isInteger(r2(n))
    ? euros(n)
    : new Intl.NumberFormat("fr-FR", {
        style: "currency",
        currency: "EUR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(r2(n));

// ---- Cas A : plan de plus de 5 ans, retrait partiel ----
const A = R.planApres5Ans;
const aGainsTotaux = A.valeur - A.versements;
const aPartGainsPct = r2((aGainsTotaux / A.valeur) * 100);
const aGainsRetrait = r2((A.retraitAnnuel * aGainsTotaux) / A.valeur);
const aCapitalRetrait = r2(A.retraitAnnuel - aGainsRetrait);
const aPS = de(aGainsRetrait, tauxPS);
const aNet = r2(A.retraitAnnuel - aPS);
const aPoidsPct = r2((aPS / A.retraitAnnuel) * 100);

// Durée indicative d'un capital soumis à ce retrait annuel (retrait en début d'année,
// rendement net constant) : illustration, pas une prévision.
const dureeCapital = (() => {
  let k = A.valeur;
  let ans = 0;
  while (k > 0 && ans < 60) {
    k = (k - A.retraitAnnuel) * (1 + rendement / 100);
    ans += 1;
    if (k <= 0) break;
  }
  return ans;
})();

// ---- Cas B : retrait avant 5 ans (clôture totale) ----
const B = R.planAvant5Ans;
const bGains = B.valeur - B.versements;
const bIR = de(bGains, tauxIR);
const bPS = de(bGains, tauxPS);
const bTotal = r2(bIR + bPS);
const bNet = r2(B.valeur - bTotal);

// ---- Cas C : conversion du capital en rente ----
const renteAnnuelle = r2((A.valeur * tauxConversion) / 100);
const renteMensuelle = r2(renteAnnuelle / 12);

const sources = [
  {
    label:
      "Service-Public.gouv.fr — Impôt sur le revenu : comment sont imposés les revenus d'un PEA ? Fiche F22449, vérifiée le 15 avril 2026 : retrait avant et après 5 ans, retrait partiel, rente viagère, cas où le plan n'est pas clôturé",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22449",
  },
  {
    label:
      "Service-Public.gouv.fr — Plan d'épargne en actions (PEA), fiche F2385, vérifiée le 22 mai 2026 : plafond de versements, date d'ouverture, titres éligibles",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2385",
  },
  {
    label:
      "Service-Public.gouv.fr — Prélèvements sociaux (CSG, CRDS) sur les revenus du patrimoine et de placements, fiche F2329",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label:
      "impots.gouv.fr — Les revenus mobiliers (mise à jour du 8 avril 2026) : déclaration des gains issus de retraits, imprimé fiscal unique",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label:
      "Légifrance — Code général des impôts, art. 150-0 A et 157 (imposition et exonération des gains du PEA)",
    url: "https://www.legifrance.gouv.fr/",
  },
];

export default function GuideSortirPeaRetraite() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">PEA</span>
          <h1>Sortir du PEA à la retraite : retraits, rente et fiscalité</h1>
          <p className="sub">
            Comment retirer sans fermer le plan, ce que donne une rente viagère, et ce que coûte un
            retrait avant {delai} ans, avec deux cas chiffrés. Mis à jour en novembre 2026.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> après {delai} ans, vous pouvez retirer de l'argent de
              votre PEA petit à petit sans le clôturer, ou le convertir en rente viagère. Les gains
              échappent alors à l'impôt sur le revenu, mais pas aux prélèvements sociaux (
              {pct(tauxPS)} retenu ici, à confirmer selon la date d'acquisition des gains).
              Avant {delai} ans, un retrait clôture en principe le plan et les gains sont imposés
              à {pct(tauxIR)}, prélèvements sociaux en plus. Par exemple, un retrait
              de {euros(A.retraitAnnuel)} sur un plan de {euros(A.valeur)} contient{" "}
              {eur(aGainsRetrait)} de gains et supporte {eur(aPS)} de prélèvements sociaux.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#options">Quelles sont les façons de sortir d'un PEA à la retraite ?</a></li>
              <li><a href="#retrait-partiel">Comment faire un retrait partiel après {delai} ans, étape par étape ?</a></li>
              <li><a href="#exemple">Combien d'impôt sur un retrait partiel ? Un exemple chiffré</a></li>
              <li><a href="#avant-5-ans">Que se passe-t-il si l'on retire avant {delai} ans ?</a></li>
              <li><a href="#rente">Comment fonctionne la rente viagère du PEA ?</a></li>
              <li><a href="#choix">Retraits ou rente : quand préférer l'un ou l'autre ?</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#checklist">Check-list, documents et délais</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#aller-plus-loin">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            On explique souvent comment remplir un PEA, plus rarement comment s'en servir une fois à
            la retraite.
          </p>
          <p>
            Notre exemple, fictif, est celui d'une retraitée de 64 ans. Son PEA, ouvert il y a plus de
            douze ans, vaut {euros(A.valeur)} pour {euros(A.versements)} versés. Elle veut compléter
            sa pension en retirant environ {euros(A.retraitAnnuel / 12)} par mois, sans solder son
            plan. Nous montrons ce qu'elle peut faire et ce que cela lui coûte. La somme à retirer,
            elle, dépend de vos besoins, de vos autres revenus et de la durée à couvrir.
          </p>

          <h2 id="options">Quelles sont les façons de sortir d'un PEA à la retraite ?</h2>
          <p>
            Trois sorties existent après {delai} ans (retrait partiel, retrait total, rente viagère),
            et une seule avant. Elles diffèrent par l'impôt et par ce que devient le plan.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Sortie</th>
                  <th>Le plan est-il clôturé ?</th>
                  <th>Impôt sur le revenu</th>
                  <th>Prélèvements sociaux</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Retrait partiel, plan de plus de {delai} ans</td>
                  <td>Non, il reste ouvert (fiche F22449)</td>
                  <td>Exonéré sur les gains</td>
                  <td>{pct(tauxPS)} sur la part de gains retirée (taux à confirmer)</td>
                </tr>
                <tr>
                  <td>Retrait total, plan de plus de {delai} ans</td>
                  <td>Oui</td>
                  <td>Exonéré sur les gains</td>
                  <td>{pct(tauxPS)} sur l'ensemble des gains</td>
                </tr>
                <tr>
                  <td>Rente viagère, plan de plus de {delai} ans</td>
                  <td>Le plan est dénoué</td>
                  <td>Exonérée</td>
                  {/* À VÉRIFIER : assiette des prélèvements sociaux sur la rente viagère issue d'un PEA (fraction selon l'âge, comme une RVTO ?) et taux applicable — F22449 dit seulement « soumise aux prélèvements sociaux » */}
                  <td>Dues, selon des règles propres à confirmer auprès de l'organisme</td>
                </tr>
                <tr>
                  <td>Retrait, plan de moins de {delai} ans</td>
                  <td>Oui, sauf cas particuliers</td>
                  <td>{pct(tauxIR)} sur le gain net depuis l'ouverture, ou barème sur option</td>
                  <td>{pct(tauxPS)} sur les gains</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Le délai de {delai} ans court depuis le premier versement, et votre âge n'y change rien. Un
            PEA ouvert il y a quatre ans par une personne de 66 ans reste un plan de moins
            de {delai} ans.
          </p>

          <h2 id="retrait-partiel">Comment faire un retrait partiel après {delai} ans, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Vérifier la date d'ouverture.</strong> Elle correspond au premier versement
              (fiche F2385) ; elle figure sur votre relevé ou sur l'avis d'ouverture.
            </li>
            <li>
              <strong>Calculer la part de gains de votre plan.</strong> Gains = valeur du plan −
              versements cumulés. Dans notre exemple, {euros(A.valeur)} − {euros(A.versements)}{" "}
              = {euros(aGainsTotaux)}, soit {pct(aPartGainsPct)} de la valeur.
            </li>
            <li>
              <strong>Prévoir les espèces nécessaires.</strong> Un retrait se paie sur le compte
              espèces du PEA. S'il est à sec, il faut vendre des titres, parfois au mauvais moment.
              Gardez de quoi payer plusieurs retraits.
            </li>
            <li>
              <strong>Faire la demande à l'établissement.</strong> En ligne ou par courrier, en
              précisant « retrait partiel » : si vous demandez la clôture, le plan disparaît.
            </li>
            <li>
              <strong>Conserver l'imprimé fiscal unique.</strong> L'établissement transmet les gains
              à l'administration ; vérifiez le montant prérempli dans votre déclaration au
              printemps suivant.
            </li>
            <li>
              <strong>Continuer à gérer le plan restant.</strong> Après {delai} ans, un retrait
              partiel n'empêche pas de verser de nouveau, dans la limite du plafond de{" "}
              {euros(plafond)} de versements cumulés (vérifier auprès de l'établissement).
            </li>
          </ol>
          <p>
            L'argent arrive en général quelques jours ouvrés après la demande, un peu plus tard s'il
            faut vendre des titres. Le retrait partiel est en principe gratuit, mais vous paierez
            des frais de courtage sur les ventes : regardez la grille de votre établissement.
          </p>

          <h2 id="exemple">Combien d'impôt sur un retrait partiel ? Un exemple chiffré</h2>
          <div className="note">
            <p>
              Exemple fictif, pour un plan de plus de {delai} ans. Nous appliquons {pct(tauxPS)} de
              prélèvements sociaux à toute la part de gains (le taux exact peut dépendre de la date
              d'acquisition des gains) et calculons cette part au prorata du retrait.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Retrait annuel de {euros(A.retraitAnnuel)}</th>
                  <th>Calcul</th>
                  <th>Résultat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gains du plan</td>
                  <td>{euros(A.valeur)} − {euros(A.versements)}</td>
                  <td>{euros(aGainsTotaux)} ({pct(aPartGainsPct)} de la valeur)</td>
                </tr>
                <tr>
                  <td>Part de gains du retrait</td>
                  <td>{euros(A.retraitAnnuel)} × {pct(aPartGainsPct)}</td>
                  <td>{eur(aGainsRetrait)}</td>
                </tr>
                <tr>
                  <td>Part de capital du retrait</td>
                  <td>{euros(A.retraitAnnuel)} − {eur(aGainsRetrait)}</td>
                  <td>{eur(aCapitalRetrait)}, non imposé</td>
                </tr>
                <tr>
                  <td>Impôt sur le revenu</td>
                  <td>Plan de plus de {delai} ans</td>
                  <td>0 €</td>
                </tr>
                <tr>
                  <td>Prélèvements sociaux</td>
                  <td>{eur(aGainsRetrait)} × {pct(tauxPS)}</td>
                  <td>{eur(aPS)}</td>
                </tr>
                <tr>
                  <td>Somme nette perçue</td>
                  <td>{euros(A.retraitAnnuel)} − {eur(aPS)}</td>
                  <td>{eur(aNet)}, soit {pct(aPoidsPct)} de fiscalité</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Plus le plan a progressé, plus chaque euro retiré contient de gains, et plus les
            prélèvements pèsent. C'est aussi le cas en assurance-vie, mais l'impôt s'y calcule
            autrement : voyez{" "}
            <a href="/guide/rachat-partiel-assurance-vie-imposition">notre guide sur le rachat partiel</a>.
          </p>
          <p>
            À raison de {euros(A.retraitAnnuel)} par an, et en supposant un rendement net
            de {pct(rendement)} par an, ce capital de {euros(A.valeur)} durerait environ{" "}
            {dureeCapital} ans. Ce rendement n'est pas acquis : un PEA investi en actions peut perdre
            de la valeur, et une baisse dès les premiers retraits raccourcit nettement cette durée.
          </p>

          <h2 id="avant-5-ans">Que se passe-t-il si l'on retire avant {delai} ans ?</h2>
          <p>
            Un retrait avant {delai} ans entraîne en principe la clôture du plan, et le gain net
            réalisé depuis l'ouverture est imposé à {pct(tauxIR)}, ou au barème sur option
            (fiche F22449). Les prélèvements sociaux s'y ajoutent.
          </p>
          <p>
            Prenons un plan qui vaut {euros(B.valeur)} pour {euros(B.versements)} versés,
            soit {euros(bGains)} de gains. L'impôt de {pct(tauxIR)} s'élève à {eur(bIR)} et les
            prélèvements sociaux de {pct(tauxPS)} à {eur(bPS)}. Au total, {eur(bTotal)} partent en
            fiscalité, soit {pct(r2((bTotal / B.valeur) * 100))} de la valeur du plan et{" "}
            {pct(r2((bTotal / bGains) * 100))} des gains. Il reste {eur(bNet)}, et le plan est fermé.
          </p>
          <p>
            La fiche F22449 prévoit des exceptions, sur justificatif. Les gains sont notamment exonérés
            d'impôt sur le revenu en cas de décès du titulaire, ou si l'argent finance la création
            ou la reprise d'une entreprise. Et le plan n'est pas clôturé en cas de licenciement,
            d'invalidité (2<sup>e</sup> ou 3<sup>e</sup>{" "}
            catégorie) ou de mise à la retraite du titulaire ou de son conjoint.
          </p>

          <h2 id="rente">Comment fonctionne la rente viagère du PEA ?</h2>
          <p>
            Après {delai} ans, le plan peut se dénouer par une rente viagère : le capital est
            converti en revenu versé jusqu'au décès. Cette rente est exonérée d'impôt sur le
            revenu, mais soumise aux prélèvements sociaux (fiche F22449).
          </p>
          <p>
            Encore faut-il la trouver. C'est un produit d'assurance, qui suppose un contrat avec un
            assureur, et peu d'établissements la proposent directement. Demandez au vôtre s'il
            l'offre, à quelles conditions et avec quelles options (réversion, indexation).
            Demandez-lui aussi comment se calculent les prélèvements sociaux sur cette rente : nous
            ne les chiffrons pas ici.
          </p>
          <p>
            Avec un taux de conversion de {pct(tauxConversion)} à 65 ans, un capital de {euros(A.valeur)} donnerait une rente brute d'environ{" "}
            {euros(renteAnnuelle)} par an, soit {eur(renteMensuelle)} par mois. Ce taux varie
            selon l'âge, le sexe, les options et l'assureur ; la rente d'un contrat standard n'est
            en général pas indexée sur l'inflation. La conversion est définitive et vous ne pouvez
            plus toucher au capital. Avant de signer, lisez{" "}
            <a href="/guide/rente-viagere-calcul-montant-taux-de-conversion">notre guide sur le calcul d'une rente viagère</a>{" "}
            et <a href="/guide/inconvenients-rente-viagere">ses inconvénients</a>.
          </p>

          <h2 id="choix">Retraits ou rente : quand préférer l'un ou l'autre ?</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Critère</th>
                  <th>Retraits partiels</th>
                  <th>Rente viagère</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Capital disponible</td>
                  <td>Oui, modulable chaque année</td>
                  <td>Non, converti</td>
                </tr>
                <tr>
                  <td>Revenu garanti à vie</td>
                  <td>Non : dépend de la durée de vie et des marchés</td>
                  <td>Oui, tant que l'assureur tient ses engagements</td>
                </tr>
                <tr>
                  <td>Risque de marché</td>
                  <td>Supporté par vous</td>
                  <td>Supporté par l'assureur</td>
                </tr>
                <tr>
                  <td>Transmission du solde</td>
                  <td>Le solde du plan se transmet à la succession</td>
                  <td>Pas de capital à transmettre, sauf option de réversion</td>
                </tr>
                <tr>
                  <td>Quand y penser</td>
                  <td>Besoin de souplesse, capital que l'on veut laisser ou garder disponible</td>
                  <td>Souhait de sécuriser une part des dépenses fixes, peu d'appétence pour le risque</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Vous pouvez aussi combiner les deux : une rente pour les dépenses fixes, et le reste du
            capital disponible pour des retraits. Notre{" "}
            <a href="/guide/rente-viagere-ou-retraits-programmes">comparatif rente ou retraits programmés</a>{" "}
            aide à fixer la part de chacun. Pour savoir s'il faut puiser dans le PEA avant ou après
            vos autres placements, voyez{" "}
            <a href="/guide/ordre-de-decaissement-retraite">l'ordre de décaissement</a>.
          </p>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Demander la clôture au lieu d'un retrait partiel.</strong> Vous perdriez
              le plan et l'exonération d'impôt sur les gains à venir.
            </li>
            <li>
              <strong>Croire que la retraite dispense du délai.</strong> Même retraité, vérifiez que
              le premier versement date de plus de {delai} ans.
            </li>
            <li>
              <strong>Vendre des actions en baisse pour financer un retrait.</strong> Conserver
              quelques mois d'espèces dans le plan évite de figer une perte.
            </li>
            <li>
              <strong>Croire que « exonéré » veut dire « sans prélèvements ».</strong> Les
              prélèvements sociaux restent dus après {delai} ans.
            </li>
            <li>
              <strong>Oublier l'effet sur le revenu fiscal de référence.</strong> Les gains retirés
              d'un PEA y entrent en principe, ce qui peut vous faire franchir certains seuils.
            </li>
            <li>
              <strong>Convertir en rente sans comparer.</strong> L'opération est irréversible, et le
              taux de conversion varie selon les assureurs et les options.
            </li>
          </ul>

          <h2 id="checklist">Check-list, documents et délais</h2>
          <ol>
            <li>Date d'ouverture du plan (premier versement) : plus ou moins de {delai} ans ?</li>
            <li>Valeur du plan, versements cumulés et espèces disponibles sur le compte.</li>
            <li>Besoin annuel visé, et durée sur laquelle le capital doit tenir.</li>
            <li>Grille des frais de courtage si des ventes de titres sont nécessaires.</li>
            <li>Demande de « retrait partiel » (et non de clôture), à conserver par écrit.</li>
            <li>Imprimé fiscal unique de l'année suivante, à vérifier dans la déclaration.</li>
            <li>Si la rente est envisagée : conditions, options, taux et fiscalité écrits.</li>
          </ol>
          <p>
            Pièces : pièce d'identité, relevé récent du plan et RIB de réception. Pour une rente,
            l'assureur demande en plus des justificatifs d'état civil.
          </p>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Peut-on retirer de l'argent de son PEA sans le clôturer ?</h3>
          <p>
            Oui, à condition que le plan ait plus de {delai} ans. Un retrait partiel ne le clôture
            pas ; seul un retrait total des actifs le ferme (fiche F22449).
          </p>

          <h3>Que se passe-t-il si je retire de l'argent de mon PEA avant 5 ans ?</h3>
          <p>
            Le plan est en principe clos, et le gain net depuis l'ouverture est imposé à{" "}
            {pct(tauxIR)}, plus les prélèvements sociaux. Quelques cas particuliers évitent la
            clôture ou l'impôt (décès, licenciement, invalidité, mise à la retraite, création
            d'entreprise, selon le cas).
          </p>

          <h3>Y a-t-il une rente viagère sur un PEA ?</h3>
          <p>
            Oui, après {delai} ans : le plan peut se dénouer en rente exonérée d'impôt sur le
            revenu et soumise aux prélèvements sociaux. Elle suppose un organisme qui la propose,
            ce qui n'est pas le cas de tous les établissements.
          </p>

          <h3>Quels impôts après 5 ans sur un PEA ?</h3>
          <p>
            Pas d'impôt sur le revenu sur les gains, mais des prélèvements sociaux ({pct(tauxPS)}{" "}
            retenu dans ce guide). Les revenus de titres non cotés dépassant la limite annuelle de
            10 % de leur valeur d'acquisition font exception (fiche F22449).
          </p>

          <h3>Faut-il déclarer un retrait de PEA aux impôts ?</h3>
          <p>
            Oui, pour la part de gains : l'établissement la transmet à l'administration et vous
            adresse un imprimé fiscal unique. Les montants sont en principe préremplis, à vérifier
            lors de la déclaration.
          </p>

          <h3>Peut-on continuer à verser sur un PEA après un retrait ?</h3>
          <p>
            Après {delai} ans et un retrait partiel, c'est en principe possible, dans la limite du
            plafond de {euros(plafond)} de versements cumulés. Faites-le confirmer par votre
            établissement avant de verser.
          </p>

          <h3>Que devient mon PEA au décès ?</h3>
          <p>
            Le plan est clôturé au décès du titulaire et son contenu entre dans la succession. Les
            gains ne sont alors pas imposés à l'impôt sur le revenu dans le cas général, mais la
            transmission obéit aux règles successorales : voir notre guide sur{" "}
            <a href="/guide/epargne-retraite-en-couple-et-transmission">la retraite en couple et la transmission</a>.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            Si votre PEA a plus de {delai} ans et que vous voulez garder la main sur votre capital,
            le retrait partiel est la solution la plus simple. Vous prenez ce dont vous avez besoin,
            le plan reste ouvert, et dans notre exemple les prélèvements ne
            représentent {pct(aPoidsPct)} du montant retiré. Il faut accepter que le reste, investi
            en actions, puisse baisser.
          </p>
          <p>
            La rente s'adresse plutôt à ceux qui veulent un revenu garanti à vie et n'ont pas besoin
            de laisser ce capital à leurs proches. Avant {delai} ans, mieux vaut attendre si vous le
            pouvez, puisque le retrait ferme le plan sauf exception.
          </p>
          <p>
            Si vous avez aussi une assurance-vie ou un PER, commencez par décider{" "}
            <a href="/guide/ordre-de-decaissement-retraite">lequel utiliser en premier</a>. Le{" "}
            <a href="/simulateur-retraite">simulateur de retraite</a> donne une première idée du
            revenu à compléter, et vous pouvez en discuter avec nous lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>. Pour voir ce que le
            PEA apporte à côté des autres placements, lisez notre page sur la{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>, ou celles
            consacrées aux <a href="/salaries">salariés</a>, aux{" "}
            <a href="/independants">indépendants</a> et aux{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li>
              <a href="/guide/ordre-de-decaissement-retraite">Dans quel ordre retirer son épargne à la retraite</a>
            </li>
            <li>
              <a href="/guide/inconvenients-du-pea">Les inconvénients du PEA</a>
            </li>
            <li>
              <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>
            </li>
            <li>
              <a href="/guide/transferer-son-pea-procedure-frais">Transférer son PEA : procédure et frais</a>
            </li>
            <li>
              <a href="/guide/investir-100000-euros-pour-la-retraite">Investir 100 000 € pour la retraite</a>
            </li>
            <li>
              <a href="/strategies/decumulation">Notre page stratégie : la décumulation</a>
            </li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026, sauf date contraire indiquée :</p>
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : seuls les
              montants communiqués par votre établissement et votre avis d'impôt font foi. Les règles
              et taux cités sont ceux en vigueur en novembre 2026, et peuvent évoluer avec les lois
              de finances et de financement de la sécurité sociale pour 2027, non adoptées à cette
              date. Un PEA investi en actions présente un risque de perte en capital.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Combien retirer de votre PEA chaque année ? Parlons-en." />
    </>
  );
}
