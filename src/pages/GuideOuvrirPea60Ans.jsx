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
          <span className="eyebrow">PEA</span>
          <h1>Ouvrir un PEA à 60 ans ou plus : est-ce encore utile ?</h1>
          <p className="sub">
            Oui, si vous pouvez laisser l'argent investi au moins {delai} ans. Nous détaillons les
            règles, les étapes et un exemple chiffré à {H.ageOuverture} ans. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> on peut ouvrir un PEA à tout âge à partir de {ageMin} ans,
              sans âge maximum. Les gains ne sont exonérés d'impôt sur le revenu qu'après {delai} ans,
              et un retrait avant ce seuil clôture en principe le plan. Ouvert à {H.ageOuverture} ans,
              un PEA atteint ce seuil à {H.ageOuverture + delai} ans. Dans notre exemple, un gain de{" "}
              {euros(gainsPlan)} supporte alors {euros(totalPeaApres)} de prélèvements, contre{" "}
              {euros(totalCto)} sur un compte-titres ordinaire. Ouvrez-en un si vous n'aurez pas besoin
              de l'argent avant, si vous acceptez qu'il puisse baisser et si les frais sont bas.
            </p>
          </div>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#age">Y a-t-il un âge limite pour ouvrir un PEA ?</a></li>
              <li><a href="#horizon">Pourquoi faut-il attendre {delai} ans ?</a></li>
              <li><a href="#existant">Et si vous avez déjà un PEA ?</a></li>
              <li><a href="#etapes">Comment ouvrir un PEA, étape par étape ?</a></li>
              <li><a href="#plafonds">Quels plafonds pour le PEA et le PEA-PME ?</a></li>
              <li><a href="#exemple">Un exemple chiffré à 62 ans</a></li>
              <li><a href="#sortie">Retraits, rente, décès : que prévoir ?</a></li>
              <li><a href="#choisir">Comment choisir l'établissement ?</a></li>
              <li><a href="#documents">Documents, délais et points à vérifier</a></li>
              <li><a href="#tableau">Pour qui, et pour qui pas</a></li>
              <li><a href="#pieges">Erreurs fréquentes</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre avis</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <p>
            Imaginons un retraité de {H.ageOuverture} ans qui vient de vendre un bien et se dit que
            « l'âge est passé » pour un PEA. Selon ses projets, il a pourtant plusieurs années
            devant lui, et un compte-titres ordinaire taxe chaque gain à chaque vente. Son âge
            compte moins que la réponse à cette question : peut-il laisser cet argent investi au
            moins {delai} ans, et le voir varier sans s'affoler ?
          </p>
          <p>
            Cette page vous aide à décider s'il faut ouvrir un PEA passé 60 ans. Si c'est déjà
            décidé, passez au choix de l'établissement avec{" "}
            <a href="/guide/pea-en-ligne-comment-choisir-pour-la-retraite">notre guide du PEA en ligne</a>.
            Les retraits et la rente sont traités dans{" "}
            <a href="/guide/sortir-du-pea-a-la-retraite-retrait-rente">le guide sur la sortie du PEA</a>,
            et les défauts du produit dans{" "}
            <a href="/guide/inconvenients-du-pea">les inconvénients du PEA</a>.
          </p>

          <h2 id="age">Y a-t-il un âge limite pour ouvrir un PEA ?</h2>
          <p>
            Non. Il faut être majeur ({ageMin} ans), avoir son domicile fiscal en France, et ne détenir
            qu'un seul PEA classique (un PEA-PME peut s'y ajouter). Aucun âge maximum n'est
            prévu, et être déjà retraité n'empêche pas d'ouvrir un plan. Les règles sont les mêmes à
            60, 65 ou 70 ans. Avec l'âge, il faut surtout regarder de plus près quand vous aurez
            besoin de l'argent, quelle baisse vous pouvez supporter et ce que vous voulez
            transmettre.
          </p>

          <h2 id="horizon">Pourquoi faut-il attendre {delai} ans ?</h2>
          <p>
            Parce que l'avantage fiscal vient avec l'ancienneté du plan. Après {delai} ans, les gains
            supportent seulement les prélèvements sociaux, sans impôt sur le revenu. Avant ce
            seuil, un retrait entraîne en principe la clôture du plan, avec imposition des gains,
            sauf cas de déblocage prévus par la loi (par exemple licenciement, invalidité ou mise à
            la retraite anticipée du titulaire ou de son conjoint). Le
            tableau indique à quel âge vous atteindrez ce seuil.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Âge à l'ouverture</th>
                  <th>Seuil de {delai} ans atteint à</th>
                  <th>Ce que cela implique</th>
                </tr>
              </thead>
              <tbody>
                {H.agesOuvertureGrille.map((a) => (
                  <tr key={a}>
                    <td>{a} ans</td>
                    <td>{a + delai} ans</td>
                    <td>
                      {a + delai <= 70
                        ? "Adapté à une retraite active, si l'argent n'est pas nécessaire avant"
                        : "N'y mettez qu'une partie de votre épargne, et gardez le reste disponible ailleurs"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            L'argent n'est pas bloqué pour autant. Vous pouvez le retirer plus tôt, mais le plan est
            alors clôturé et les gains imposés (exemple chiffré plus bas). Mettez donc dans le PEA
            la somme dont vous n'aurez pas besoin avant {delai} ans, et le reste ailleurs.
          </p>

          <h2 id="existant">Et si vous avez déjà un PEA ?</h2>
          <p>
            Gardez-le. En ouvrir un second est interdit, et vous pouvez continuer à verser sur
            l'ancien dans la limite du plafond. L'ancienneté se compte à partir du premier versement :
            un vieux PEA presque vide a donc de la valeur s'il a déjà plus de {delai} ans. S'il est
            trop cher, changez d'établissement sans perdre cette date grâce au{" "}
            <a href="/guide/transferer-son-pea-procedure-frais">transfert de PEA</a>.
          </p>
          <p>
            Depuis la loi Pacte de 2019, un retrait partiel après {delai} ans ne ferme plus le plan et
            n'empêche plus de nouveaux versements ; seul un retrait total le clôture. Le PEA-PME est
            un plan distinct, avec sa propre date d'ouverture.
          </p>

          <h2 id="etapes">Comment ouvrir un PEA, étape par étape ?</h2>
          <ol>
            <li>
              <strong>Vérifier que vous n'avez pas déjà un PEA</strong> classique : un seul par
              personne.
            </li>
            <li>
              <strong>Fixer le montant</strong> : la somme qui ne servira pas avant{" "}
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

          <h2 id="plafonds">Quels plafonds pour le PEA et le PEA-PME ?</h2>
          <p>
            Le PEA classique est plafonné à {euros(plafond)} de versements, hors gains. Le PEA-PME
            dispose d'un plafond propre, avec un plafond cumulé de {euros(plafondCumule)} pour les
            deux plans, soit au moins {euros(plafondPme)} de capacité supplémentaire une fois le PEA
            classique rempli. Le PEA-PME est investi
            dans des petites et moyennes entreprises : le risque est plus élevé et la liquidité des
            titres plus faible. À 60 ans ou plus, réservez-lui au mieux une petite part de votre
            épargne. Beaucoup peuvent s'en passer.
          </p>

          <h2 id="exemple">Un exemple chiffré à {H.ageOuverture} ans</h2>
          <div className="note">
            <p>
              Exemple fictif : un PEA ouvert à {H.ageOuverture} ans, sur lequel{" "}
              {euros(H.versements)} ont été versés au total. Nous supposons qu'il vaut{" "}
              {euros(H.valeurAvant5Ans)} à 4 ans et {euros(H.valeurApres5Ans)} à {delai} ans, pour les
              besoins du calcul, sans que ce soit un rendement attendu. Les taux sont ceux de{" "}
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
            Le PEA fait économiser {euros(ecartFiscal)} de prélèvements par rapport au compte-titres.
            Les frais peuvent en reprendre l'essentiel. Des droits de garde au plafond légal
            de {pct(gardeMaxPct)} par an sur {euros(H.versements)} coûtent {euros(de(H.versements, gardeMaxPct))} par an,
            soit {euros(gardeCumulMax)} sur {delai} ans à encours constant, et il ne reste que{" "}
            {euros(solde)} d'avantage. Choisissez donc un établissement sans droits de garde si vous
            le pouvez. Avec des gains plus faibles, l'économie se réduit ; si le plan est en perte,
            elle disparaît et vous avez perdu une partie du capital.
          </p>

          <h2 id="sortie">Retraits, rente, décès : que prévoir ?</h2>
          <ul>
            <li>
              <strong>Retraits après {delai} ans</strong> : vous retirez ce que vous voulez, sans
              fermer le plan, et vous pouvez encore verser ensuite (exemple A).
            </li>
            <li>
              <strong>Rente viagère</strong> : seul un PEA ouvert auprès d'un assureur (PEA
              « assurance ») peut être converti en rente viagère. Versée après {delai} ans, elle est
              exonérée d'impôt sur le revenu, mais une fraction de son montant, fixée selon l'âge au
              premier versement ({fractionRente} % si la rente débute {trancheRvto.libelle}), supporte les
              prélèvements sociaux. Avec le
              taux de conversion indicatif de {pct(tauxConversion)} à 65 ans, {euros(H.valeurApres5Ans)} donneraient
              environ {euros(renteAnnuelle)} par an. Le taux n'est pas garanti et le capital ne se
              transmet plus.
            </li>
            <li>
              <strong>Décès</strong> : le PEA est clôturé et sa valeur entre dans la succession ;
              il ne se transmet pas comme une assurance-vie. Pour transmettre, voir{" "}
              <a href="/guide/donation-ou-assurance-vie-transmission">donation ou assurance-vie</a>.
            </li>
          </ul>

          <h2 id="choisir">Comment choisir l'établissement ?</h2>
          <p>
            Demandez la grille tarifaire écrite et regardez d'abord les droits de garde, plafonnés
            par la loi à {pct(gardeMaxPct)} par an de la valeur du plan, plus un forfait selon les
            lignes. Comparez ensuite les frais de courtage par ordre, les frais de transfert et de
            clôture, et le choix de titres proposé. Les frais d'ouverture, de l'ordre
            de {euros(fraisOuvertureMax)} au plus, ne doivent pas décider pour vous. La gestion pilotée
            coûte plus cher ; elle se justifie si vous ne voulez pas choisir vos titres vous-même.
            Pour aller plus loin, lisez{" "}
            <a href="/guide/pea-banque-ou-courtier">PEA : banque ou courtier</a>.
          </p>

          <h2 id="documents">Documents, délais et points à vérifier</h2>
          <p>
            Préparez une pièce d'identité, un justificatif de domicile, un RIB et, selon
            l'établissement, un avis d'imposition pour justifier du domicile fiscal. L'ouverture en
            ligne prend en général de quelques jours à quelques semaines. Avant de signer, vérifiez
            chaque point :
          </p>
          <ul>
            <li>Je n'ai pas déjà de PEA classique.</li>
            <li>J'ai conservé une réserve de précaution à part.</li>
            <li>La somme investie n'est pas nécessaire avant {delai} ans, sinon j'ai accepté la clôture.</li>
            <li>J'ai lu les frais de courtage, de garde et de transfert.</li>
            <li>J'accepte de voir la valeur varier, y compris à la baisse.</li>
            <li>J'ai prévu comment transmettre : le PEA est clôturé au décès.</li>
          </ul>

          <h2 id="tableau">Pour qui, et pour qui pas</h2>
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

          <h2 id="pieges">Erreurs fréquentes</h2>
          <ul>
            <li>
              <strong>Croire qu'il est « trop tard »</strong>, alors qu'aucun âge limite n'existe.
            </li>
            <li>
              <strong>Ouvrir un second PEA</strong> en oubliant celui qui dort dans une autre banque :
              c'est interdit.
            </li>
            <li>
              <strong>Retirer avant {delai} ans</strong> sans mesurer la clôture et l'impôt sur les
              gains.
            </li>
            <li>
              <strong>Choisir sur la publicité</strong> sans lire les frais de garde.
            </li>
            <li>
              <strong>Surestimer l'avantage fiscal</strong> : sans gains, il n'y a rien à exonérer.
            </li>
            <li>
              <strong>Compter sur le PEA pour transmettre</strong> : il est clôturé au décès.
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
            Oui, dans les mêmes conditions. Vous atteindrez le seuil de {delai} ans à{" "}
            {65 + delai} ou {70 + delai} ans. N'y placez que l'argent dont vous n'aurez pas besoin
            d'ici là.
          </p>

          <h3>Un retraité peut-il ouvrir un PEA ?</h3>
          <p>
            Oui, avec les mêmes conditions et les mêmes pièces qu'un actif.
          </p>

          <h3>Quel est l'intérêt d'un PEA à 60 ans ?</h3>
          <p>
            Payer moins d'impôt sur des actions que vous comptez garder. Après {delai} ans, les gains
            supportent seulement les prélèvements sociaux. Encore faut-il qu'il y ait des gains, ce
            que rien ne garantit, et que les frais ne les absorbent pas.
          </p>

          <h3>Que se passe-t-il si je retire de l'argent avant 5 ans ?</h3>
          <p>
            En principe, le plan est clôturé et les gains sont imposés (exemple B ci-dessus), sauf
            cas de déblocage prévus par la loi. Voir{" "}
            <a href="/guide/sortir-du-pea-a-la-retraite-retrait-rente">la sortie du PEA</a>.
          </p>

          <h3>PEA ou assurance-vie à 60 ans : lequel choisir ?</h3>
          <p>
            L'assurance-vie si vous voulez surtout transmettre ou garder une part garantie : elle est
            plus souple. Le PEA si vous voulez investir en actions pour plus de {delai} ans et
            dépenser cet argent vous-même. Beaucoup ont intérêt à détenir les deux : voir{" "}
            <a href="/guide/pea-ou-assurance-vie">PEA ou assurance-vie</a>.
          </p>

          <h3>Quel plafond pour un PEA ?</h3>
          <p>
            {euros(plafond)} de versements pour le PEA classique, {euros(plafondCumule)} cumulés avec
            un PEA-PME. Les gains ne comptent pas dans ce plafond.
          </p>

          <h3>Le PEA peut-il me donner un revenu à la retraite ?</h3>
          <p>
            Oui, par des retraits partiels après {delai} ans, ou par une rente viagère pour un PEA
            « assurance ». Avec des retraits, rien n'est garanti : la durée de votre capital dépend
            des marchés et des sommes que vous retirez.
          </p>

          <h3>Quels sont les risques d'un PEA ouvert à 60 ans ou plus ?</h3>
          <p>
            Le PEA est investi en actions : sa valeur peut baisser, y compris sous le montant versé.
            Un retrait avant {delai} ans clôture en principe le plan. Les frais de garde et de
            courtage réduisent l'avantage fiscal, et le plan est clôturé au décès, sans abattement
            successoral particulier.
          </p>

          <h2 id="synthese">Notre avis</h2>
          <p>
            À {H.ageOuverture} ans, ouvrir un PEA nous paraît utile pour qui détient déjà des
            actions, ou veut en acheter, et peut attendre {H.ageOuverture + delai} ans avant d'y
            toucher. Prenez un établissement sans droits de garde et gardez une assurance-vie à côté
            pour la partie prudente et la transmission. Si l'argent doit servir dans les deux ou
            trois ans, laissez-le hors des actions.
          </p>
          <p>
            Pour situer le PEA parmi les autres placements, voyez{" "}
            <a href="/strategies/pea-retraite">le PEA pour la retraite</a> et{" "}
            <a href="/guide/meilleure-enveloppe-retraite">notre comparatif PER, PEA et assurance-vie</a>.
            Le <a href="/simulateur-retraite">simulateur de retraite</a> estime ce qu'il vous
            manquera, et nous pouvons en parler lors d'un{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a>.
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
            Nous avons aussi des guides par statut :{" "}
            <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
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
              Cette analyse est générale et ne constitue pas un conseil personnalisé. Les règles,
              plafonds et taux cités sont ceux en vigueur en {maj} et peuvent évoluer (en particulier
              le taux des prélèvements sociaux selon la date d'acquisition des gains). Un PEA investi
              en actions présente un risque de perte en capital ; les performances passées ne
              préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="PEA ou assurance-vie après 60 ans ? Posez-nous la question" />
    </>
  );
}
