import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  DECUMULATION,
  ENRICH_EPPEA_PEA,
  ENVELOPPES_NOV2026,
  FISCALITE,
  RENTE_VIAGERE,
  V4_PEA60,
  euros,
  pct,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const H = V4_PEA60;
const maj = H.maj;
const delai = FISCALITE.peaExonerationIRApres; // 5 ans
const plafond = ENVELOPPES_NOV2026.peaPlafondVersements;
const plafondCumule = ENVELOPPES_NOV2026.peaPmePlafondCumule;
const plafondPme = plafondCumule - plafond;
const ageMin = ENVELOPPES_NOV2026.peaAgeMinimumOuverture;
const tauxPS = FISCALITE.prelevementsSociaux.pea;
const tauxIR = FISCALITE.pfuIR;
const tauxCto = FISCALITE.prelevementsSociaux.cto;
const tauxConversion = DECUMULATION.tauxConversionRente65.defaut;
const fraisOuvertureMax = ENRICH_EPPEA_PEA.fraisOuvertureMax;
const gardeMaxPct = ENRICH_EPPEA_PEA.fraisTenueCompteMaxPct;

const r2 = (n) => Math.round(n * 100) / 100;
const fmt = (n) => String(r2(n)).replace(".", ",");
const de = (base, taux) => r2((base * taux) / 100);

// Cas A : retrait partiel après 5 ans
const gainsPlan = H.valeurApres5Ans - H.versements;
const partGains = r2((gainsPlan / H.valeurApres5Ans) * 100);
const gainsRetrait = r2((H.retraitApres5Ans * gainsPlan) / H.valeurApres5Ans);
const psRetrait = de(gainsRetrait, tauxPS);
const netRetrait = r2(H.retraitApres5Ans - psRetrait);
const restePlan = H.valeurApres5Ans - H.retraitApres5Ans;

// Cas B : clôture avant 5 ans
const gainsAvant = H.valeurAvant5Ans - H.versements;
const irAvant = de(gainsAvant, tauxIR);
const psAvant = de(gainsAvant, tauxPS);
const totalAvant = r2(irAvant + psAvant);

// Cas C : même gain total sur un compte-titres ordinaire
const totalPeaApres = de(gainsPlan, tauxPS);
const totalCto = de(gainsPlan, tauxIR + tauxCto);
const ecartFiscal = r2(totalCto - totalPeaApres);

// Frais de garde au plafond sur 5 ans, encours constant
const gardeCumulMax = r2(de(H.versements, gardeMaxPct) * delai);
const solde = r2(ecartFiscal - gardeCumulMax);

// Rente : ordre de grandeur, non garanti
const renteAnnuelle = de(H.valeurApres5Ans, tauxConversion);
// Fraction de la rente soumise aux prélèvements sociaux, à l'âge du seuil de 5 ans de l'exemple
const ageRente = H.ageOuverture + delai;
const trancheRvto = RENTE_VIAGERE.fractionImposableRvto.find((t) => ageRente >= t.ageMin && ageRente <= t.ageMax);
const fractionRente = trancheRvto.partImposable;

const sources = [
  {
    label: "Service-Public.gouv.fr, fiche F2385 : plan d'épargne en actions (PEA), ouverture, retraits, clôture",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2385",
  },
  {
    label: "Service-Public.gouv.fr, fiche F22449 : imposition des gains et revenus du PEA",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F22449",
  },
  {
    label: "impots.gouv.fr, « Les revenus mobiliers » : prélèvements sociaux, PEA, assurance-vie",
    url: "https://www.impots.gouv.fr/particulier/les-revenus-mobiliers",
  },
  {
    label: "AMF, espace épargnants : risques, frais et documents d'information des placements",
    url: "https://www.amf-france.org/fr/espace-epargnants",
  },
  {
    label: "BOFiP-Impôts, base documentaire fiscale (BOI-RPPM-RCM-40-50 : PEA) : accès par la racine du site",
    url: "https://bofip.impots.gouv.fr",
  },
  {
    label: "Légifrance, Code monétaire et financier, articles L. 221-30 et suivants : accès par la racine du site",
    url: "https://www.legifrance.gouv.fr",
  },
];

export default function GuideOuvrirPea60Ans() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide pratique · PEA</span>
          <h1>Ouvrir un PEA à 60 ans ou plus : est-ce encore utile ?</h1>
          <p className="sub">
            Pas d'âge limite, mais un seuil de {delai} ans qui change tout : quand l'ouverture a un
            sens, comment ouvrir, quels plafonds, et un exemple chiffré. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> on peut ouvrir un PEA à tout âge à partir de {ageMin} ans :
              aucun âge maximum n'existe. L'enjeu est ailleurs : l'exonération d'impôt sur le
              revenu sur les gains ne joue qu'après {delai} ans, et un retrait avant ce seuil
              clôture en principe le plan. Ouvert à {H.ageOuverture} ans, un PEA atteint ce seuil à{" "}
              {H.ageOuverture + delai} ans. Dans l'exemple de ce guide, le même gain de{" "}
              {euros(gainsPlan)} supporte {euros(totalPeaApres)} de prélèvements dans un PEA de plus de{" "}
              {delai} ans, contre {euros(totalCto)} sur un compte-titres ordinaire, sans que cela
              préjuge d'aucun rendement. L'intérêt dépend donc de l'horizon, du risque que vous
              acceptez et de vos frais.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#age">Y a-t-il un âge limite pour ouvrir un PEA ?</a></li>
              <li><a href="#horizon">Pourquoi l'horizon de {delai} ans est-il décisif à 60 ans ?</a></li>
              <li><a href="#existant">J'ai déjà un PEA, ou je l'ai ouvert avant : que change la date ?</a></li>
              <li><a href="#etapes">Comment ouvrir un PEA, étape par étape ?</a></li>
              <li><a href="#plafonds">Quels plafonds, et le PEA-PME ?</a></li>
              <li><a href="#exemple">Un exemple chiffré à 62 ans</a></li>
              <li><a href="#sortie">Retraits, rente, décès : que prévoir ?</a></li>
              <li><a href="#choisir">Comment choisir l'établissement ?</a></li>
              <li><a href="#documents">Documents, délais et check-list</a></li>
              <li><a href="#tableau">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#pieges">Pièges fréquents</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Prenons un cas composite, sans lien avec une personne réelle : un retraité de{" "}
            {H.ageOuverture} ans qui a sous la main une somme issue de la vente d'un bien et se dit
            que « l'âge est passé » pour un PEA. Il a pourtant, selon son projet, plusieurs
            années devant lui, et un compte-titres ordinaire taxe chaque gain à chaque vente. La
            question n'est pas « ai-je l'âge ? » mais « puis-je laisser cet argent investi au
            moins {delai} ans, en acceptant les variations ? ».
          </p>
          <p>
            Pour les aspects de choix d'un courtier ou d'une banque, voir{" "}
            <a href="/guide/pea-en-ligne-comment-choisir-pour-la-retraite">notre guide du PEA en ligne</a> ;
            pour les retraits et la rente,{" "}
            <a href="/guide/sortir-du-pea-a-la-retraite-retrait-rente">le guide sur la sortie du PEA</a> ;
            pour les limites de l'enveloppe,{" "}
            <a href="/guide/inconvenients-du-pea">les inconvénients du PEA</a>. Ici, l'angle est
            celui de la décision : ouvrir ou non, passé 60 ans.
          </p>

          <h2 id="age">Y a-t-il un âge limite pour ouvrir un PEA ?</h2>
          <p>
            Non. Il faut être majeur ({ageMin} ans), avoir son domicile fiscal en France, et ne détenir
            qu'un seul PEA classique (un PEA-PME peut s'y ajouter). Aucun âge maximum n'est
            prévu, et être déjà retraité n'empêche pas d'ouvrir un plan. Sur le plan juridique, rien
            ne change à 60, 65 ou 70 ans ; ce sont l'horizon, la tolérance au risque et la
            transmission qui pèsent.
          </p>

          <h2 id="horizon">Pourquoi l'horizon de {delai} ans est-il décisif à 60 ans ?</h2>
          <p>
            L'avantage fiscal du PEA tient à l'ancienneté : après {delai} ans, les gains ne
            supportent plus d'impôt sur le revenu, mais seulement des prélèvements sociaux. Avant ce
            seuil, un retrait entraîne en principe la clôture du plan, avec imposition des gains,
            sauf cas de déblocage prévus par la loi (par exemple licenciement, invalidité ou mise à
            la retraite anticipée du titulaire ou de son conjoint). Le
            tableau montre à quel âge le seuil tombe selon l'âge d'ouverture.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Âge à l'ouverture</th>
                  <th>Seuil de {delai} ans atteint à</th>
                  <th>Lecture</th>
                </tr>
              </thead>
              <tbody>
                {H.agesOuvertureGrille.map((a) => (
                  <tr key={a}>
                    <td>{a} ans</td>
                    <td>{a + delai} ans</td>
                    <td>
                      {a + delai <= 70
                        ? "Horizon cohérent avec une retraite active, si l'argent n'est pas nécessaire avant"
                        : "Horizon plus long : poche à proportionner, sans attendre l'échéance pour la liquidité"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Cela ne dit pas qu'il faut attendre {delai} ans pour utiliser l'argent : on peut
            retirer plus tôt, au prix de la clôture et de la fiscalité des gains (exemple chiffré
            plus bas). Cela dit que la partie des fonds qu'on n'utilisera pas avant {delai} ans est
            celle qui profite pleinement du PEA.
          </p>

          <h2 id="existant">J'ai déjà un PEA, ou je l'ai ouvert avant : que change la date ?</h2>
          <p>
            L'ancienneté se compte à partir de la date du premier versement sur le plan, et
            elle est conservée en cas de transfert vers un autre établissement. Si vous avez déjà un
            PEA de plus de {delai} ans, inutile d'en ouvrir un second : il est interdit, et le plan
            existant permet de nouveaux versements dans la limite du plafond. Si vous n'en avez pas,
            ouvrir maintenant fait démarrer le décompte. Un PEA-PME, plan distinct, a sa propre
            date d'ouverture. Depuis la loi Pacte de 2019, un retrait partiel après {delai} ans ne
            ferme plus le plan et n'empêche plus de nouveaux versements ; seul un retrait total le
            clôture. Voir aussi{" "}
            <a href="/guide/transferer-son-pea-procedure-frais">le transfert de PEA</a>.
          </p>

          <h2 id="etapes">Comment ouvrir un PEA, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Vérifier que vous n'avez pas déjà un PEA</strong> classique : un seul par
              personne.
            </li>
            <li>
              <strong>Définir l'horizon et le montant</strong> : la somme qui ne servira pas avant{" "}
              {delai} ans, en gardant votre réserve de précaution à part.
            </li>
            <li>
              <strong>Choisir l'établissement</strong> (banque, banque en ligne, courtier) en
              comparant les frais (voir plus bas).
            </li>
            <li>
              <strong>Remplir la demande</strong> d'ouverture et fournir les pièces.
            </li>
            <li>
              <strong>Alimenter le plan en espèces</strong> : le premier versement fixe la date
              d'ouverture fiscale.
            </li>
            <li>
              <strong>Investir</strong> en titres éligibles (actions européennes, ETF éligibles),
              progressivement si la somme est importante.
            </li>
            <li>
              <strong>Suivre</strong> chaque année : frais, répartition, plafond de versements.
            </li>
          </ol>

          <h2 id="plafonds">Quels plafonds, et le PEA-PME ?</h2>
          <p>
            Le PEA classique est plafonné à {euros(plafond)} de versements, hors gains. Le PEA-PME
            dispose d'un plafond propre, avec un plafond cumulé de {euros(plafondCumule)} pour les
            deux plans, soit au moins {euros(plafondPme)} de capacité supplémentaire une fois le PEA
            classique rempli. Le PEA-PME est investi
            dans des petites et moyennes entreprises : le risque est plus élevé et la liquidité des
            titres plus faible. À 60 ans ou plus, il ne se justifie, s'il se justifie, que pour une
            petite part de l'ensemble.
          </p>

          <h2 id="exemple">Un exemple chiffré à {H.ageOuverture} ans</h2>
          <div className="note">
            <p>
              Exemple illustratif, composite : un PEA ouvert à {H.ageOuverture} ans, alimenté de{" "}
              {euros(H.versements)} au total. Les valeurs du plan ({euros(H.valeurAvant5Ans)} à 4 ans,{" "}
              {euros(H.valeurApres5Ans)} à {delai} ans) sont des hypothèses de calcul : elles ne
              traduisent ni un rendement attendu ni une projection. Les taux sont ceux de{" "}
              {maj} : {pct(tauxPS)} de prélèvements sociaux et {pct(tauxIR)} d'impôt sur le revenu
              avant {delai} ans.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Situation</th>
                  <th>Calcul</th>
                  <th>Résultat</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>A. Retrait de {euros(H.retraitApres5Ans)} après {delai} ans</td>
                  <td>
                    gains du plan : {euros(H.valeurApres5Ans)} − {euros(H.versements)} = {euros(gainsPlan)}, soit {pct(partGains)} de la valeur ;
                    gains dans le retrait : {euros(H.retraitApres5Ans)} × {pct(partGains)} = {euros(gainsRetrait)} ;
                    prélèvements sociaux : {euros(gainsRetrait)} × {pct(tauxPS)}
                  </td>
                  <td>{euros(psRetrait)} ; net perçu {euros(netRetrait)} ; plan maintenu avec {euros(restePlan)}</td>
                </tr>
                <tr>
                  <td>B. Clôture à 4 ans, valeur {euros(H.valeurAvant5Ans)}</td>
                  <td>
                    gains : {euros(H.valeurAvant5Ans)} − {euros(H.versements)} = {euros(gainsAvant)} ;
                    impôt : {euros(gainsAvant)} × {pct(tauxIR)} = {euros(irAvant)} ;
                    prélèvements sociaux : {euros(gainsAvant)} × {pct(tauxPS)} = {euros(psAvant)}
                  </td>
                  <td>{euros(totalAvant)} ; plan clôturé</td>
                </tr>
                <tr>
                  <td>C. Mêmes gains de {euros(gainsPlan)} réalisés dans un compte-titres</td>
                  <td>{euros(gainsPlan)} × ({pct(tauxIR)} + {pct(tauxCto)})</td>
                  <td>{euros(totalCto)}, contre {euros(totalPeaApres)} dans un PEA de plus de {delai} ans</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'écart fiscal entre C et le PEA est de {euros(ecartFiscal)} dans cet exemple. Il ne
            compte que si les frais ne le grignotent pas : des droits de garde au plafond légal
            de {pct(gardeMaxPct)} par an sur {euros(H.versements)} coûtent {euros(de(H.versements, gardeMaxPct))} par an,
            soit {euros(gardeCumulMax)} sur {delai} ans à encours constant. Le solde tombe alors à{" "}
            {euros(solde)}. Avec des frais de garde nuls, l'écart est entier ; avec des gains plus
            faibles, voire négatifs, l'avantage disparaît et la perte en capital reste possible.
            D'où l'importance de comparer les frais avant d'ouvrir.
          </p>

          <h2 id="sortie">Retraits, rente, décès : que prévoir ?</h2>
          <ul>
            <li>
              <strong>Retraits après {delai} ans</strong> : possibles par fractions, sans clôture,
              avec versements possibles ensuite (exemple A).
            </li>
            <li>
              <strong>Rente viagère</strong> : seul un PEA ouvert auprès d'un assureur (PEA
              « assurance ») peut être converti en rente viagère. Versée après {delai} ans, elle est
              exonérée d'impôt sur le revenu, mais une fraction de son montant, fixée selon l'âge au
              premier versement ({fractionRente} % si la rente débute {trancheRvto.libelle}), supporte les
              prélèvements sociaux. Avec le
              taux de conversion indicatif de {pct(tauxConversion)} à 65 ans, {euros(H.valeurApres5Ans)} donneraient
              environ {euros(renteAnnuelle)} par an, sans garantie et sans capital transmissible.
            </li>
            <li>
              <strong>Décès</strong> : le PEA est clôturé et sa valeur entre dans la succession ;
              il ne se transmet pas comme une assurance-vie. Pour transmettre, voir{" "}
              <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a>.
            </li>
          </ul>

          <h2 id="choisir">Comment choisir l'établissement ?</h2>
          <p>
            Quatre postes comptent : les frais de courtage par ordre, les droits de garde (plafonnés
            par la loi à {pct(gardeMaxPct)} par an de la valeur du plan, plus un forfait selon les
            lignes), les frais de transfert et de clôture, et l'étendue des titres accessibles. Les
            frais d'ouverture sont de l'ordre de {euros(fraisOuvertureMax)} au plus. Comparez la
            grille tarifaire écrite, pas la publicité. Un PEA en gestion pilotée coûte plus cher mais
            évite de choisir soi-même les titres : à peser selon votre goût pour le suivi. Voir{" "}
            <a href="/guide/pea-banque-ou-courtier">banque ou courtier</a>.
          </p>

          <h2 id="documents">Documents, délais et check-list</h2>
          <p>
            Pièce d'identité, justificatif de domicile, RIB, et, selon l'établissement, un avis
            d'imposition pour justifier du domicile fiscal. L'ouverture en ligne prend en général de
            quelques jours à quelques semaines. Avant de signer :
          </p>
          <ul>
            <li>Je n'ai pas déjà de PEA classique.</li>
            <li>J'ai conservé une réserve de précaution à part.</li>
            <li>La somme investie n'est pas nécessaire avant {delai} ans, sinon j'ai accepté la clôture.</li>
            <li>J'ai lu les frais de courtage, de garde et de transfert.</li>
            <li>J'accepte de voir la valeur varier, y compris à la baisse.</li>
            <li>J'ai prévu comment transmettre : le PEA est clôturé au décès.</li>
          </ul>

          <h2 id="tableau">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ouvrir un PEA vaut le coup si…</th>
                  <th>Mieux vaut éviter ou limiter si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>une partie des fonds peut rester investie plus de {delai} ans</td>
                  <td>l'argent peut être nécessaire dans les deux ou trois ans</td>
                </tr>
                <tr>
                  <td>vous acceptez les variations d'un portefeuille en actions</td>
                  <td>une baisse temporaire vous ferait vendre dans la panique</td>
                </tr>
                <tr>
                  <td>le PEA remplace des ventes taxées dans un compte-titres</td>
                  <td>vous n'avez pas de réserve de précaution</td>
                </tr>
                <tr>
                  <td>les frais de garde et de courtage sont bas</td>
                  <td>les frais absorberaient l'essentiel de l'avantage fiscal</td>
                </tr>
                <tr>
                  <td>la transmission est organisée par ailleurs (assurance-vie, donation)</td>
                  <td>l'objectif principal est de transmettre un capital simplement</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="pieges">Pièges fréquents</h2>
          <ul>
            <li>
              <strong>Croire qu'il est « trop tard »</strong> : aucun âge limite n'existe, seul
              l'horizon compte.
            </li>
            <li>
              <strong>Ouvrir un second PEA</strong> : c'est interdit.
            </li>
            <li>
              <strong>Retirer avant {delai} ans</strong> sans mesurer la clôture et l'impôt sur les
              gains.
            </li>
            <li>
              <strong>Choisir sur la publicité</strong> sans lire les frais de garde.
            </li>
            <li>
              <strong>Surestimer l'avantage fiscal</strong> : il ne s'applique qu'aux gains, qui ne
              sont pas garantis.
            </li>
            <li>
              <strong>Oublier le sort au décès</strong> : le plan est clôturé et ne transmet pas.
            </li>
          </ul>

          <h2 id="faq">Questions fréquentes</h2>

          <h3>Peut-on ouvrir un PEA à 60 ans ?</h3>
          <p>
            Oui, aucun âge maximum n'est prévu : il suffit d'être majeur et fiscalement domicilié
            en France, et de ne pas avoir déjà un PEA classique.
          </p>

          <h3>Peut-on ouvrir un PEA à 65 ans ou à 70 ans ?</h3>
          <p>
            Oui, dans les mêmes conditions. Le seuil de {delai} ans tombera alors à{" "}
            {65 + delai} ou {70 + delai} ans : la décision tient à l'horizon, pas à l'âge.
          </p>

          <h3>Un retraité peut-il ouvrir un PEA ?</h3>
          <p>
            Oui, la retraite ne l'empêche pas. L'ouverture se fait dans les mêmes conditions, avec
            les mêmes pièces.
          </p>

          <h3>Quel est l'intérêt d'un PEA à 60 ans ?</h3>
          <p>
            Après {delai} ans, les gains ne supportent plus d'impôt sur le revenu, seulement des
            prélèvements sociaux. L'intérêt dépend des gains réellement réalisés, qui ne sont pas
            garantis, et des frais.
          </p>

          <h3>Que se passe-t-il si je retire de l'argent avant 5 ans ?</h3>
          <p>
            En principe, le plan est clôturé et les gains sont imposés (exemple B ci-dessus), sauf
            cas de déblocage prévus par la loi. Voir{" "}
            <a href="/guide/sortir-du-pea-a-la-retraite-retrait-rente">la sortie du PEA</a>.
          </p>

          <h3>PEA ou assurance-vie à 60 ans : lequel choisir ?</h3>
          <p>
            Ils ne se substituent pas : le PEA suppose des actions et un seuil de {delai} ans,
            l'assurance-vie est plus souple et transmet mieux. Voir{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>.
          </p>

          <h3>Quel plafond pour un PEA ?</h3>
          <p>
            {euros(plafond)} de versements pour le PEA classique, {euros(plafondCumule)} cumulés avec
            un PEA-PME. Les gains ne comptent pas dans ce plafond.
          </p>

          <h3>Le PEA peut-il me donner un revenu à la retraite ?</h3>
          <p>
            Par retraits partiels après {delai} ans, ou par rente viagère pour un PEA « assurance ».
            Aucun revenu n'est garanti
            : tout dépend des marchés et de la durée.
          </p>

          <h3>Quels sont les risques d'un PEA ouvert à 60 ans ou plus ?</h3>
          <p>
            Le PEA est investi en actions : sa valeur peut baisser, y compris sous le montant versé.
            Un retrait avant {delai} ans clôture en principe le plan. Les frais de garde et de
            courtage réduisent l'avantage fiscal, et le plan est clôturé au décès, sans abattement
            successoral propre à l'enveloppe.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Passé 60 ans, un PEA ne se juge pas à l'âge mais à l'horizon, aux frais et à votre
            aptitude à supporter des variations. Dans l'exemple, ouvrir à {H.ageOuverture} ans
            ouvre l'exonération à {H.ageOuverture + delai} ans ; si l'argent est nécessaire plus tôt, ou
            si les frais de garde sont élevés, l'avantage fond. Le PEA gagne à être un étage d'un
            ensemble, pas la seule enveloppe.
          </p>
          <p>
            Pour la vue d'ensemble, voir{" "}
            <a href="/strategies/pea-retraite">la stratégie PEA retraite</a>,{" "}
            <a href="/guide/meilleure-enveloppe-retraite">le comparatif des enveloppes</a> et{" "}
            <a href="/simulateur-retraite">le simulateur de retraite</a>. Pour confronter ces pistes
            à votre situation, le <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>{" "}
            sert à poser le cadre avant de décider.
          </p>

          <h2 id="aller-plus-loin">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/pea-en-ligne-comment-choisir-pour-la-retraite">PEA en ligne : comment choisir pour la retraite</a></li>
            <li><a href="/guide/sortir-du-pea-a-la-retraite-retrait-rente">Sortir du PEA à la retraite : retrait ou rente</a></li>
            <li><a href="/guide/inconvenients-du-pea">Les inconvénients du PEA</a></li>
            <li><a href="/guide/pea-ou-per-pour-la-retraite">PEA ou PER pour la retraite</a></li>
            <li><a href="/guide/preparer-sa-retraite-guide-complet">Préparer sa retraite : le guide complet</a></li>
            <li><a href="/retraite-par-capitalisation">Retraite par capitalisation : le cadre général</a></li>
          </ul>
          <p>
            Selon votre statut, les espaces <a href="/salaries">salariés</a>,{" "}
            <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a> situent le PEA dans une
            préparation de retraite.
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas. Les règles, plafonds et taux
              cités sont ceux en vigueur en {maj} et peuvent évoluer (en particulier le taux des
              prélèvements sociaux selon la date d'acquisition des gains). L'exemple est un
              composite pédagogique : les valeurs du plan sont des hypothèses de calcul, sans
              promesse de rendement. Un PEA investi en actions présente un risque de perte en
              capital ; les performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Ouvrir un PEA après 60 ans se décide selon votre horizon, vos frais et votre transmission." />
    </>
  );
}
